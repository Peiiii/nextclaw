import type { EventBus } from "@nextclaw/shared";
import { eventKeys } from "@nextclaw/shared";
import type { ContextCompactionCheckpoint } from "@nextclaw/core";
import { NcpEventType } from "@nextclaw/ncp";
import type { AgentRuntimeManager } from "@kernel/managers/agent-runtime.manager.js";
import type { SessionRun, SessionRunManager } from "@kernel/managers/session-run.manager.js";
import type { SessionManager } from "@kernel/managers/session.manager.js";
import { ContextCompactionSettingsSchema, CONTEXT_COMPACTION_INSTRUCTIONS_KEY, type ContextCompactionSettings } from "@nextclaw/core";
import type { ConfigManager } from "./config.manager.js";
import { DEFAULT_AGENT_RUNTIME_ENTRY_ID } from "@kernel/configs/agent-runtime.config.js";

const SESSION_CONTEXT_COMPACTION_ERROR_CODES = [
  "CONTEXT_COMPACTION_UNSUPPORTED", "CONTEXT_COMPACTION_FAILED", "NOTHING_TO_COMPACT",
  "SESSION_BUSY", "INVALID_COMPACTION_SETTINGS", "SESSION_NOT_FOUND",
] as const;
export type SessionContextCompactionErrorCode = typeof SESSION_CONTEXT_COMPACTION_ERROR_CODES[number];

export class SessionContextCompactionError extends Error {
  constructor(
    readonly code: SessionContextCompactionErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "SessionContextCompactionError";
  }
}

export function isSessionContextCompactionError(
  error: unknown,
): error is SessionContextCompactionError {
  // Desktop bundles can contain distinct copies of this class. Its public error
  // contract remains stable even when constructor identity does not.
  return error instanceof Error && error.name === "SessionContextCompactionError"
    && SESSION_CONTEXT_COMPACTION_ERROR_CODES.includes((error as SessionContextCompactionError).code);
}

export type SessionContextCompactionResult = {
  compacted: true;
  sessionId: string;
};
export type SessionContextCompactionRequestResult = SessionContextCompactionResult
  | { compacted: false; sessionId: string; requestId: string; status: "queued" | "running" };

export const SESSION_COMPACTION_REQUEST = {
  id: "context_compaction_request", status: "context_compaction_status",
  requestedAt: "context_compaction_requested_at", runId: "context_compaction_run_id", failure: "context_compaction_failure",
} as const;

export type PendingSessionCompaction = { id: string; status: "queued" | "running"; runId: string | null };

export function readPendingSessionCompaction(metadata: Record<string, unknown> = {}): PendingSessionCompaction | null {
  const id = metadata[SESSION_COMPACTION_REQUEST.id];
  const status = metadata[SESSION_COMPACTION_REQUEST.status];
  const runId = metadata[SESSION_COMPACTION_REQUEST.runId];
  return typeof id === "string" && (status === "queued" || status === "running")
    ? { id, status, runId: typeof runId === "string" ? runId : null } : null;
}

/** Uses the existing journal's primitive CAS; every consumer claims the same durable slot. */
export function updateSessionCompactionRequest(
  sessions: Pick<SessionManager, "updateSessionMetadata">, sessionId: string,
  request: PendingSessionCompaction, status: "running" | "failed" | null, failure?: string,
): Promise<boolean> {
  return sessions.updateSessionMetadata(sessionId, status === null
    ? Object.fromEntries(Object.values(SESSION_COMPACTION_REQUEST).map(key => [key, null]))
    : { [SESSION_COMPACTION_REQUEST.status]: status, [SESSION_COMPACTION_REQUEST.failure]: failure ?? null },
  { [SESSION_COMPACTION_REQUEST.id]: request.id, [SESSION_COMPACTION_REQUEST.status]: request.status });
}

export type ContextCompactionSettingsView = {
  settings: ContextCompactionSettings;
  instructionsSource: "global" | "session";
  supported: boolean;
  sessionId?: string;
};

export class SessionContextCompactionManager {
  constructor(
    private readonly agentRuntimeManager: AgentRuntimeManager,
    private readonly eventBus: EventBus,
    private readonly sessionManager: SessionManager,
    private readonly sessionRunManager: SessionRunManager,
    private readonly configManager?: Pick<ConfigManager, "config" | "getConfigSnapshot" | "patchRawConfig">,
  ) {}

  getSettings = async (sessionId?: string): Promise<ContextCompactionSettingsView> => {
    const settings = ContextCompactionSettingsSchema.parse(this.configManager?.config.contextCompaction ?? {});
    if (sessionId === undefined) return { settings, instructionsSource: "global", supported: true };
    const session = await this.sessionManager.getSession(sessionId);
    if (!session) throw new SessionContextCompactionError("SESSION_NOT_FOUND", `Session not found: ${sessionId}`);
    const instructions = session.metadata?.[CONTEXT_COMPACTION_INSTRUCTIONS_KEY];
    return {
      settings: { ...settings, ...(typeof instructions === "string" ? { instructions } : {}) },
      instructionsSource: typeof instructions === "string" ? "session" : "global",
      supported: (session.metadata?.agentRuntimeId ?? DEFAULT_AGENT_RUNTIME_ENTRY_ID) === DEFAULT_AGENT_RUNTIME_ENTRY_ID,
      sessionId,
    };
  };

  setSettings = async (input: unknown, sessionId?: string): Promise<ContextCompactionSettingsView> => {
    const schema = sessionId === undefined
      ? ContextCompactionSettingsSchema.partial()
      : ContextCompactionSettingsSchema.pick({ instructions: true }).partial();
    const parsed = schema.safeParse(input);
    if (!parsed.success) throw new SessionContextCompactionError("INVALID_COMPACTION_SETTINGS", parsed.error.message);
    if (sessionId !== undefined) {
      await this.assertSettingsSupported(sessionId);
      if (parsed.data.instructions !== undefined) {
        const updated = await this.sessionManager.updateSessionMetadata(sessionId, {
          [CONTEXT_COMPACTION_INSTRUCTIONS_KEY]: parsed.data.instructions,
        });
        if (!updated) throw new SessionContextCompactionError("SESSION_NOT_FOUND", `Session not found: ${sessionId}`);
      }
    } else {
      await this.persistGlobalSettings(parsed.data);
    }
    return this.getSettings(sessionId);
  };

  resetSettings = async (sessionId?: string): Promise<ContextCompactionSettingsView> => {
    if (sessionId === undefined) {
      await this.persistGlobalSettings(ContextCompactionSettingsSchema.parse({}));
    } else {
      await this.assertSettingsSupported(sessionId);
      const updated = await this.sessionManager.updateSessionMetadata(sessionId, {
        [CONTEXT_COMPACTION_INSTRUCTIONS_KEY]: null,
      });
      if (!updated) throw new SessionContextCompactionError("SESSION_NOT_FOUND", `Session not found: ${sessionId}`);
    }
    return this.getSettings(sessionId);
  };

  private assertSettingsSupported = async (sessionId: string): Promise<void> => {
    if (!(await this.getSettings(sessionId)).supported) {
      throw new SessionContextCompactionError("CONTEXT_COMPACTION_UNSUPPORTED", "This runtime manages its own compaction settings.");
    }
  };

  private persistGlobalSettings = async (settings: Partial<ContextCompactionSettings>): Promise<void> => {
    if (!this.configManager) throw new Error("Compaction configuration persistence is unavailable.");
    const { hash } = this.configManager.getConfigSnapshot();
    const result = await this.configManager.patchRawConfig({
      raw: JSON.stringify({ contextCompaction: settings }),
      baseHash: typeof hash === "string" ? hash : undefined,
    });
    if (!result.ok) throw new Error(result.error ?? "Could not save compaction settings.");
  };

  compact = async (
    requestedSessionId: string, signal?: AbortSignal,
  ): Promise<SessionContextCompactionResult> => {
    const sessionId = requestedSessionId.trim();
    if (!(await this.sessionManager.getSession(sessionId))) throw new SessionContextCompactionError("SESSION_NOT_FOUND", `Session not found: ${sessionId}`);
    const sessionRun = this.sessionRunManager.getSessionRun(sessionId) ?? await this.sessionRunManager.createSessionRun(sessionId);
    if (sessionRun.isBusy()) throw new SessionContextCompactionError("SESSION_BUSY", `Session is running: ${sessionId}`);
    return sessionRun.runContextCompaction(maintenanceSignal => this.compactNow(sessionId, sessionRun,
      signal ? AbortSignal.any([signal, maintenanceSignal]) : maintenanceSignal));
  };

  request = async (
    requestedSessionId: string,
  ): Promise<SessionContextCompactionRequestResult> => {
    const sessionId = requestedSessionId.trim();
    const summary = sessionId
      ? await this.sessionManager.getSession(sessionId)
      : null;
    if (!summary) {
      throw new SessionContextCompactionError(
        "SESSION_NOT_FOUND",
        `Session not found: ${sessionId || requestedSessionId}`,
      );
    }
    const sessionRun =
      this.sessionRunManager.getSessionRun(sessionId) ??
      (await this.sessionRunManager.createSessionRun(sessionId));
    if ((summary.metadata?.agentRuntimeId ?? DEFAULT_AGENT_RUNTIME_ENTRY_ID) !== DEFAULT_AGENT_RUNTIME_ENTRY_ID) {
      if (sessionRun.isBusy()) throw new SessionContextCompactionError(
        "SESSION_BUSY",
        `Session is running: ${sessionId}`,
      );
    }
    const current = readPendingSessionCompaction(summary.metadata);
    const request = current ?? { id: crypto.randomUUID(), status: "queued" as const, runId: sessionRun.getActiveRunId() };
    if (!current) {
      const stored = await this.sessionManager.updateSessionMetadata(sessionId, {
        [SESSION_COMPACTION_REQUEST.id]: request.id, [SESSION_COMPACTION_REQUEST.status]: request.status,
        [SESSION_COMPACTION_REQUEST.requestedAt]: new Date().toISOString(), [SESSION_COMPACTION_REQUEST.runId]: request.runId,
        [SESSION_COMPACTION_REQUEST.failure]: null,
      }, { [SESSION_COMPACTION_REQUEST.id]: summary.metadata?.[SESSION_COMPACTION_REQUEST.id] });
      if (!stored) {
        const latest = readPendingSessionCompaction((await this.sessionManager.getSession(sessionId))?.metadata);
        if (latest) return { compacted: false, sessionId, requestId: latest.id, status: latest.status };
        throw new SessionContextCompactionError("SESSION_BUSY", "Compaction request changed; retry with the current session state.");
      }
      if (sessionRun.isBusy()) { const unsubscribe = sessionRun.onStatusChange(status => {
        if (status !== "idle") return;
        unsubscribe();
        void this.executeRequest(sessionId, sessionRun, request).catch(error => {
          console.warn("Deferred context compaction failed", { sessionId, name: error instanceof Error ? error.name : "UnknownError" });
        });
      }); }
    }
    if (sessionRun.isBusy()) return { compacted: false, sessionId, requestId: request.id, status: request.status };
    // Acceptance ends the HTTP request; the session execution owner owns the work.
    void this.executeRequest(sessionId, sessionRun, request).catch(error => {
      console.warn("Accepted context compaction failed", { sessionId, name: error instanceof Error ? error.name : "UnknownError" });
    });
    return { compacted: false, sessionId, requestId: request.id, status: "running" };
  };

  private executeRequest = async (
    sessionId: string, sessionRun: SessionRun,
    request: PendingSessionCompaction, signal?: AbortSignal,
  ): Promise<SessionContextCompactionRequestResult> => {
    if (sessionRun.isBusy()) return { compacted: false, sessionId, requestId: request.id, status: request.status };
    return sessionRun.runContextCompaction(async maintenanceSignal => {
      const operationSignal = signal ? AbortSignal.any([signal, maintenanceSignal]) : maintenanceSignal;
      if (!(await updateSessionCompactionRequest(this.sessionManager, sessionId, request, "running"))) {
        return { compacted: false, sessionId, requestId: request.id, status: "running" };
      }
      const claimed = { ...request, status: "running" as const };
      try {
        operationSignal.throwIfAborted();
        const result = await this.compactNow(sessionId, sessionRun, operationSignal);
        await updateSessionCompactionRequest(this.sessionManager, sessionId, claimed, null);
        return result;
      } catch (error) {
        await updateSessionCompactionRequest(this.sessionManager, sessionId, claimed, operationSignal.aborted ? null : "failed",
          error instanceof Error ? error.message : "Context compaction failed");
        throw error;
      }
    });
  };

  private compactNow = async (
    sessionId: string, sessionRun: SessionRun, signal?: AbortSignal,
  ): Promise<SessionContextCompactionResult> => {
    const session = await this.sessionManager.getAgentRunSession(sessionId);
    const runtime = this.agentRuntimeManager.getOrCreate({
      agentRuntimeId: session.agentRuntimeId,
      session,
      sessionRun,
    });
    if (!runtime.compactContext) {
      throw new SessionContextCompactionError(
        "CONTEXT_COMPACTION_UNSUPPORTED",
        `Agent runtime does not support context compaction: ${session.agentRuntimeId}`,
      );
    }
    const result = await runtime.compactContext({ session, sessionRun, signal });
    signal?.throwIfAborted();
    if (!result.supported) {
      throw new SessionContextCompactionError(
        "CONTEXT_COMPACTION_UNSUPPORTED",
        `Agent runtime does not support context compaction: ${session.agentRuntimeId}`,
      );
    }
    if (!result.performed) {
      throw new SessionContextCompactionError(
        "NOTHING_TO_COMPACT",
        "There is not enough session history to compact.",
      );
    }
    if (result.events.length > 0) {
      await sessionRun.applyEvents(result.events);
      for (const event of result.events) {
        this.eventBus.emit(eventKeys.ncpEvent, event, {
          emittedAt: new Date().toISOString(),
          source: "session-context-compaction",
        });
      }
    }
    const terminal = [...result.events].reverse().find(event => event.type === NcpEventType.MessageSent
      && event.payload.message.metadata?.nextclaw_timeline_kind === "context_compaction");
    const checkpoint = terminal?.type === NcpEventType.MessageSent
      ? terminal.payload.message.metadata?.checkpoint as ContextCompactionCheckpoint | undefined
      : undefined;
    if (checkpoint?.status === "failed" || checkpoint?.status === "cancelled") {
      throw new SessionContextCompactionError(
        "CONTEXT_COMPACTION_FAILED",
        checkpoint.failure ?? checkpoint.summaryDiagnostics?.failure ?? "Context compaction did not install a checkpoint. The previous checkpoint was kept unchanged.",
      );
    }
    return { compacted: true, sessionId };
  };
}
