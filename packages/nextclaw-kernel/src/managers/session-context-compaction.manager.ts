import type { EventBus } from "@nextclaw/shared";
import { eventKeys } from "@nextclaw/shared";
import type { ContextCompactionCheckpoint } from "@nextclaw/core";
import { NcpEventType } from "@nextclaw/ncp";
import type { AgentRuntimeManager } from "@kernel/managers/agent-runtime.manager.js";
import type { SessionRunManager } from "@kernel/managers/session-run.manager.js";
import type { SessionManager } from "@kernel/managers/session.manager.js";
import { ContextCompactionSettingsSchema, CONTEXT_COMPACTION_INSTRUCTIONS_KEY, type ContextCompactionSettings } from "@nextclaw/core";
import type { ConfigManager } from "./config.manager.js";
import { DEFAULT_AGENT_RUNTIME_ENTRY_ID } from "@kernel/configs/agent-runtime.config.js";

export type SessionContextCompactionErrorCode =
  | "CONTEXT_COMPACTION_UNSUPPORTED"
  | "CONTEXT_COMPACTION_FAILED"
  | "NOTHING_TO_COMPACT"
  | "SESSION_BUSY"
  | "INVALID_COMPACTION_SETTINGS"
  | "SESSION_NOT_FOUND";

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
  return error instanceof SessionContextCompactionError;
}

export type SessionContextCompactionResult = {
  compacted: true;
  sessionId: string;
};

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
    requestedSessionId: string,
  ): Promise<SessionContextCompactionResult> => {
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
    if (sessionRun.isRunning()) {
      throw new SessionContextCompactionError(
        "SESSION_BUSY",
        `Session is running: ${sessionId}`,
      );
    }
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
    const result = await runtime.compactContext({ session, sessionRun });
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
