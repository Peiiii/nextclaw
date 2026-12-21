import { NcpEventType, type NcpMessage } from "@nextclaw/ncp";
import type { ContextCompactionCheckpoint } from "@nextclaw/core";
import type { AgentRunSessionHost } from "@kernel/types/agent-run-host.types.js";
import type { ProductActivitySink } from "@kernel/types/product-activity.types.js";
import type { SessionManager } from "./session.manager.js";
import { SessionRun } from "./session-run.manager.js";
import { buildContextCompactionTimelineNcpMessage, readLatestContextCompactionCheckpoint, readContextRecoveryState, COMPACTION_RECOVERY_NOTICE } from "@kernel/features/context-compaction/index.js";
import { sessionJsonFragments } from "@kernel/utils/session-message-chunks.utils.js";

export class SessionRunManager {
  private disposed = false;
  private readonly runs = new Map<string, SessionRun>();
  private readonly pendingCreations = new Map<string, Promise<SessionRun>>();
  private coldLoads = 0;
  private readonly coldWaiters: Array<() => void> = [];
  private readonly inactiveBytes = new Map<string, number>();

  constructor(
    private readonly sessionManager: Pick<AgentRunSessionHost, "listSessionMessages"> & Partial<Pick<SessionManager, "loadSessionRunSeed" | "recoverSessionRun" | "publishSessionEvent" | "persistSessionEvent" | "captureCompactionSource">>,
    private readonly productActivitySink?: ProductActivitySink,
  ) {}

  getSessionRun = (sessionId: string): SessionRun | null => {
    const run = this.runs.get(sessionId);
    if (run) { this.runs.delete(sessionId); this.runs.set(sessionId, run); }
    return run ?? null;
  };

  isSessionRunning = (sessionId: string): boolean => this.runs.get(sessionId.trim())?.isBusy() ?? false;

  listActiveRuns = (): ReadonlyArray<{ sessionId: string; runId: string }> =>
    [...this.runs.values()].flatMap((run) => {
      const runId = run.getActiveRunId();
      return runId ? [{ sessionId: run.sessionId, runId }] : [];
    });

  getOrCreateSessionRun = async (sessionId: string): Promise<SessionRun> => {
    if (this.disposed) throw new Error("Session run manager is disposed.");
    const existing = this.getSessionRun(sessionId);
    if (existing) {
      await existing.recoverPersistence(async () => {
        if (!this.sessionManager.recoverSessionRun) throw new Error("This session host cannot recover storage without restarting.");
        const messages = await this.sessionManager.recoverSessionRun(sessionId);
        await this.prepareRunMessages(sessionId, messages);
        return messages;
      });
      return existing;
    }
    const pending = this.pendingCreations.get(sessionId);
    if (pending) {
      return await pending;
    }
    const creation = this.createSessionRun(sessionId).finally(() => {
      this.pendingCreations.delete(sessionId);
    });
    this.pendingCreations.set(sessionId, creation);
    return await creation;
  };

  createSessionRun = async (sessionId: string): Promise<SessionRun> => {
    if (this.coldLoads >= 2) {
      if (this.coldWaiters.length >= 128) throw Object.assign(new Error("Session loading capacity is full; retry shortly."), { code: "SESSION_CAPACITY_EXCEEDED" });
      await new Promise<void>(resolve => this.coldWaiters.push(resolve));
    } else this.coldLoads += 1;
    try { return await this.createSessionRunNow(sessionId); }
    finally {
      const next = this.coldWaiters.shift();
      if (next) next(); else this.coldLoads -= 1;
    }
  };

  private createSessionRunNow = async (sessionId: string): Promise<SessionRun> => {
    if (this.disposed) throw new Error("Session run manager is disposed.");
    if (this.runs.has(sessionId)) {
      throw new Error(`Session run already exists: ${sessionId}`);
    }
    const messages = this.sessionManager.loadSessionRunSeed
      ? await this.sessionManager.loadSessionRunSeed(sessionId)
      : await this.sessionManager.listSessionMessages(sessionId);
    if (this.disposed) throw new Error("Session run manager is disposed.");
    await this.prepareRunMessages(sessionId, messages);
    const seed = { messages, sessionId };
    const run = new SessionRun(seed, undefined, this.productActivitySink, this.sessionManager.persistSessionEvent);
    this.runs.set(sessionId, run);
    run.onStatusChange(status => {
      if (status === "running") this.inactiveBytes.delete(sessionId);
      else this.trimInactive(sessionId);
    });
    this.trimInactive(sessionId);
    return run;
  };

  private prepareRunMessages = async (sessionId: string, messages: NcpMessage[]): Promise<void> => {
    const checkpoint = readLatestContextCompactionCheckpoint(messages);
    const firstOrdinal = messages.reduce((first, message) => {
      const ordinal = Number((message.metadata?.nextclaw_source as { ordinal?: number } | undefined)?.ordinal);
      return Number.isSafeInteger(ordinal) ? Math.min(first, ordinal) : first;
    }, Number.POSITIVE_INFINITY);
    const missingRetained = checkpoint && [...(checkpoint.retainedMessageIds ?? []), ...(checkpoint.preservedUserMessageIds ?? [])]
      .some(id => !messages.some(message => message.id === id));
    if ((!checkpoint && firstOrdinal > 1 && Number.isFinite(firstOrdinal)) || missingRetained
      || readContextRecoveryState(messages, checkpoint).unresolvedArchive) {
      const now = new Date().toISOString();
      const retained = messages.filter(message => message.metadata?.nextclaw_timeline_kind !== "context_compaction");
      const marker = buildContextCompactionTimelineNcpMessage({ sessionId, messageId: `context-compaction-message-${crypto.randomUUID()}`, checkpoint: {
        version: 2, id: `ctx-${crypto.randomUUID()}`, status: "compressed", phase: "pre-run",
        summary: COMPACTION_RECOVERY_NOTICE, coveredUntil: retained[0]?.timestamp ?? now,
        retainedMessageIds: retained.map(message => message.id),
        coveredMessageCount: Math.max(0, firstOrdinal - 1), coveredSessionMessageCount: Math.max(0, firstOrdinal - 1),
        originalEstimatedTokens: 0, projectedEstimatedTokens: 0, createdAt: now, updatedAt: now,
        recovery: { required: true, reason: "unresolved-archive", archiveThrough: retained.reduce((latest, message) => Date.parse(message.timestamp) > Date.parse(latest) ? message.timestamp : latest, now) },
      } });
      if (this.sessionManager.captureCompactionSource) {
        const checkpoint = marker.metadata!.checkpoint as ContextCompactionCheckpoint;
        checkpoint.source = await this.sessionManager.captureCompactionSource(sessionId, messages.map(message => message.id));
      } else throw new Error("Cannot verify the source of the bounded history recovery view.");
      if (!this.sessionManager.publishSessionEvent) throw new Error("Cannot durably install the bounded history recovery view.");
      await this.sessionManager.publishSessionEvent({ sessionId, event: { type: NcpEventType.MessageSent, payload: { sessionId, message: marker } }, source: "bounded-session-run-seed", persistFirst: true });
      messages.push(marker);
    }
  };

  private trimInactive = (protectedId: string): void => {
    const current = this.runs.get(protectedId);
    if (current && !current.isBusy()) {
      let bytes = 0;
      for (const fragment of sessionJsonFragments(current.getSnapshot().messages)) bytes += Buffer.byteLength(fragment);
      this.inactiveBytes.set(protectedId, bytes);
    }
    let total = [...this.inactiveBytes.values()].reduce((sum, bytes) => sum + bytes, 0);
    for (const [id, run] of this.runs) {
      if (total <= 64 * 1024 * 1024) break;
      if (id === protectedId || run.isBusy()) continue;
      total -= this.inactiveBytes.get(id) ?? 0;
      this.deleteSessionRun(id);
    }
  };

  deleteSessionRun = (sessionId: string): boolean => {
    const run = this.runs.get(sessionId);
    if (!run) {
      return false;
    }
    run.dispose();
    this.inactiveBytes.delete(sessionId);
    return this.runs.delete(sessionId);
  };

  dispose = (): void => {
    this.disposed = true;
    for (const run of this.runs.values()) {
      run.dispose();
    }
    this.runs.clear();
    this.inactiveBytes.clear();
    this.pendingCreations.clear();
  };
}
