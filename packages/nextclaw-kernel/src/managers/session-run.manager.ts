import {
  NcpEventType,
  type NcpAgentConversationStateManager,
  type NcpEndpointEvent,
  type NcpMessage,
} from "@nextclaw/ncp";
import { DefaultNcpAgentConversationStateManager, insertMessageByTimeline } from "@nextclaw/ncp-toolkit";
import { MODEL_ROUND_PART_OFFSETS } from "@nextclaw/ncp-agent-runtime";
import type { AgentRunRequest } from "@kernel/types/agent-run.types.js";
import type { AgentRunSession } from "@kernel/types/session.types.js";
import type {
  ProductActivitySink,
  ProductActivitySource,
} from "@kernel/types/product-activity.types.js";
import {
  recordProductActivityBestEffort,
  resolveHumanProductActivitySource,
} from "@kernel/utils/product-activity.utils.js";
import { AGENT_RUN_MESSAGE_RUN_SPEC_METADATA_KEY } from "@kernel/utils/agent-run-metadata.utils.js";
import { buildContextCompactionModelProjection, CONTEXT_COMPACTION_PART_START, readContextRecoveryState } from "@kernel/features/context-compaction/index.js";
import { buildSessionMessageDescriptor, buildSessionValuePreview, measureSessionJsonBytes, sessionJsonFragments, SESSION_RUN_BYTES } from "@kernel/utils/session-message-chunks.utils.js";
import { isSessionJournalWriteError, SESSION_JOURNAL_WRITE_FAILED, type SessionJournalWriteError } from "@kernel/utils/session-journal-error.utils.js";

import { SessionPendingInputs, type SessionRunQueuedRequest, type SessionRunActiveRequest, type SessionRunPendingRequest } from "./session-pending-inputs.manager.js";
export type { SessionRunQueuedRequest, SessionRunActiveRequest, SessionRunPendingRequest } from "./session-pending-inputs.manager.js";

function isConversationStateEvent(event: NcpEndpointEvent): boolean {
  return event.type !== NcpEventType.ContextWindowUpdated;
}

function findRunSpec(
  messages: readonly NcpMessage[],
  runId: string,
): Record<string, unknown> | null {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const runSpec = messages[index]?.metadata?.[AGENT_RUN_MESSAGE_RUN_SPEC_METADATA_KEY];
    if (
      runSpec &&
      typeof runSpec === "object" &&
      !Array.isArray(runSpec) &&
      (runSpec as Record<string, unknown>).runId === runId
    ) {
      return runSpec as Record<string, unknown>;
    }
  }
  return null;
}

export class SessionRun {
  readonly sessionId: string;
  private readonly statusListeners = new Set<(status: "idle" | "running") => void>();
  private readonly executionReadyListeners = new Set<() => void>();
  private readonly pendingInputs = new SessionPendingInputs();
  private activeRunId: string | null = null;
  private activeRunController: AbortController | null = null;
  private activeProductActivitySource: ProductActivitySource | null = null;
  private eventChain: Promise<void> = Promise.resolve();
  private windowGrowthBytes = 0;
  private persistenceFailure: SessionJournalWriteError | null = null;
  private execution: {
    request: SessionRunQueuedRequest; acknowledged: boolean; runtimeStarted: boolean;
    settled: Promise<void>; resolve: () => void;
  } | null = null;
  private recovery: Promise<void> | null = null;
  private contextCompaction: Promise<unknown> | null = null;
  private contextCompactionController: AbortController | null = null;
  private disposed = false;

  constructor(
    seed: {
      sessionId: string;
      messages: readonly NcpMessage[];
    },
    private readonly stateManager: NcpAgentConversationStateManager = new DefaultNcpAgentConversationStateManager(),
    private readonly productActivitySink?: ProductActivitySink,
    private readonly persistEvent?: (event: NcpEndpointEvent, signal?: AbortSignal) => Promise<void>,
  ) {
    this.sessionId = seed.sessionId;
    this.stateManager.hydrate({
      sessionId: seed.sessionId,
      messages: seed.messages,
    });
    for (const fragment of sessionJsonFragments(seed.messages)) this.windowGrowthBytes += Buffer.byteLength(fragment);
  }

  getSnapshot = (): { messages: readonly NcpMessage[] } => {
    const snapshot = this.stateManager.getSnapshot();
    return {
      messages: snapshot.streamingMessage ? insertMessageByTimeline(snapshot.messages, snapshot.streamingMessage) : snapshot.messages,
    };
  };
  getContextRecoveryState = () => readContextRecoveryState(this.getSnapshot().messages);

  applyEvents = (events: readonly NcpEndpointEvent[], options?: { signal?: AbortSignal }): Promise<void> => {
    const operation = this.eventChain.then(() => this.applyEventsNow(events, options?.signal));
    this.eventChain = operation.catch(() => undefined);
    return operation;
  };

  private applyEventsNow = async (events: readonly NcpEndpointEvent[], signal?: AbortSignal): Promise<void> => {
    if (this.persistenceFailure) throw this.persistenceFailure;
    try {
      for (const event of events) await this.persistEvent?.(event, signal);
    } catch (error) {
      if (isSessionJournalWriteError(error)) this.failPersistence(error);
      throw error;
    }
    this.applyRunEvents(events);
    let archived = false;
    const conversationEvents = events.filter(isConversationStateEvent).map(event => {
      const bytes = measureSessionJsonBytes(event);
      this.windowGrowthBytes += bytes;
      if (bytes <= SESSION_RUN_BYTES) return event;
      archived = true;
      if (event.type === NcpEventType.MessageSent || event.type === NcpEventType.MessageCompleted) {
        return { ...event, payload: { ...event.payload, message: this.archiveMessageView(event.payload.message) } };
      }
      return "payload" in event ? { ...event, payload: buildSessionValuePreview(event.payload) } as NcpEndpointEvent : event;
    });
    if (conversationEvents.length > 0) {
      await this.stateManager.dispatchBatch(conversationEvents);
    }
    const snapshot = this.getSnapshot();
    if (archived || this.windowGrowthBytes > SESSION_RUN_BYTES || snapshot.messages.length > 256
      || snapshot.messages.reduce((count, message) => count + message.parts.length, 0) > 1_024) await this.archiveWindow();
    const compressed = [...events].reverse().find(event => event.type === NcpEventType.MessageSent
      && event.payload.message.metadata?.nextclaw_timeline_kind === "context_compaction"
      && (event.payload.message.metadata.checkpoint as { status?: string } | undefined)?.status === "compressed");
    if (compressed?.type === NcpEventType.MessageSent) await this.retainCompactedView(compressed.payload.message);
  };

  private archiveMessageView = (message: NcpMessage): NcpMessage => {
    const base = Number(message.metadata?.[CONTEXT_COMPACTION_PART_START] ?? 0);
    const start = message.role === "assistant" ? Math.max(0, message.parts.length - 16) : 0;
    const descriptor = buildSessionMessageDescriptor({ ...message, parts: [] }, "runtime");
    descriptor.parts = message.parts.slice(start, start + 16).map(part =>
      buildSessionMessageDescriptor({ ...message, parts: [part] }, "runtime").parts[0]!);
    const offsets = message.metadata?.[MODEL_ROUND_PART_OFFSETS];
    return { ...descriptor, metadata: { ...descriptor.metadata, nextclaw_archived_body: true,
      ...(Array.isArray(offsets) ? { [MODEL_ROUND_PART_OFFSETS]: offsets.map(offset => Number(offset) - start).filter(offset => offset > 0 && offset <= descriptor.parts.length) } : {}),
      ...(message.role === "assistant" ? { nextclaw_partial_projection: true, [CONTEXT_COMPACTION_PART_START]: base + start } : {}),
      nextclaw_source: { messageId: message.id, partCount: base + message.parts.length,
        partIndices: descriptor.parts.map((_, index) => base + start + index) } } };
  };

  private archiveWindow = async (): Promise<void> => {
    const state = this.stateManager.getSnapshot();
    const messages = this.getSnapshot().messages;
    const checkpoint = messages.filter(message => message.metadata?.nextclaw_timeline_kind === "context_compaction").at(-1);
    const regular = messages.filter(message => message.metadata?.nextclaw_timeline_kind !== "context_compaction");
    const tail: NcpMessage[] = [];
    // Reserve room for one source descriptor/checkpoint while keeping recent working results intact.
    let bytes = checkpoint ? measureSessionJsonBytes(checkpoint) : 0;
    let parts = checkpoint?.parts.length ?? 0;
    for (const message of regular.slice(-254).reverse()) {
      const size = measureSessionJsonBytes(message);
      const keepComplete = bytes + size <= SESSION_RUN_BYTES - 64 * 1024 && parts + message.parts.length <= 1_024;
      const view = keepComplete ? message : this.archiveMessageView(message);
      const viewBytes = keepComplete ? size : measureSessionJsonBytes(view);
      if (bytes + viewBytes > SESSION_RUN_BYTES || parts + view.parts.length > 1_024) break;
      tail.unshift(view); bytes += viewBytes; parts += view.parts.length;
    }
    if (regular.length > tail.length && tail.length && !tail.some(message => message.metadata?.nextclaw_archived_body)) {
      tail[0] = this.archiveMessageView(tail[0]!);
    }
    if (checkpoint) tail.push(checkpoint);
    this.stateManager.hydrate({ sessionId: this.sessionId, messages: tail, activeRun: state.activeRun ?? undefined, contextWindow: state.contextWindow ?? undefined });
    // Keep the active message addressable for the next streaming delta without copying source bodies.
    const active = state.streamingMessage && tail.find(message => message.id === state.streamingMessage!.id);
    if (active) await this.stateManager.dispatch({ type: NcpEventType.MessageSent, payload: { sessionId: this.sessionId, message: active } });
    this.windowGrowthBytes = 0;
    for (const fragment of sessionJsonFragments(tail)) this.windowGrowthBytes += Buffer.byteLength(fragment);
  };

  private retainCompactedView = async (marker: NcpMessage): Promise<void> => {
    const state = this.stateManager.getSnapshot();
    const current = this.getSnapshot().messages;
    const byId = new Map(current.map(message => [message.id, message]));
    const view = buildContextCompactionModelProjection({ sessionId: this.sessionId, sessionMessages: current }).messages
      .filter(message => byId.has(message.id)).map(message => {
        const original = byId.get(message.id)!;
        const base = Number(original.metadata?.[CONTEXT_COMPACTION_PART_START] ?? 0);
        const start = Number(message.metadata?.[CONTEXT_COMPACTION_PART_START] ?? base);
        if (message.role !== "assistant" || (start === base && message.parts.length === original.parts.length && !original.metadata?.nextclaw_partial_projection)) return message;
        const physicalEnd = base + original.parts.length;
        return { ...message, metadata: { ...message.metadata, nextclaw_partial_projection: true,
          nextclaw_source: { messageId: message.id, partCount: physicalEnd,
            partIndices: message.parts.map((_, index) => start + index) } } };
      });
    const streaming = state.streamingMessage;
    if (streaming && !view.some(message => message.id === streaming.id)) {
      const end = Number(streaming.metadata?.[CONTEXT_COMPACTION_PART_START] ?? 0) + streaming.parts.length;
      view.push({ ...streaming, parts: [], metadata: { ...streaming.metadata, nextclaw_partial_projection: true,
        [MODEL_ROUND_PART_OFFSETS]: [], [CONTEXT_COMPACTION_PART_START]: end,
        nextclaw_source: { messageId: streaming.id, partCount: end, partIndices: [] } } });
    }
    view.push(marker);
    this.stateManager.hydrate({ sessionId: this.sessionId, messages: view, activeRun: state.activeRun ?? undefined, contextWindow: state.contextWindow ?? undefined });
    const active = streaming ? view.find(message => message.id === streaming.id) : undefined;
    if (active) await this.stateManager.dispatch({ type: NcpEventType.MessageSent, payload: { sessionId: this.sessionId, message: active } });
    this.windowGrowthBytes = 0;
    for (const fragment of sessionJsonFragments(view)) this.windowGrowthBytes += Buffer.byteLength(fragment);
  };

  replaceMessages = (messages: readonly NcpMessage[]): void => {
    if (this.isBusy()) {
      throw new Error(`Cannot replace messages while session is running: ${this.sessionId}`);
    }
    this.stateManager.hydrate({
      sessionId: this.sessionId,
      messages,
    });
  };

  onStatusChange = (
    listener: (status: "idle" | "running") => void,
  ): (() => void) => {
    this.statusListeners.add(listener);
    return () => {
      this.statusListeners.delete(listener);
    };
  };

  enqueueRequest = (
    request: AgentRunRequest,
    session: AgentRunSession,
  ): SessionRunQueuedRequest => {
    if (this.persistenceFailure) throw this.persistenceFailure;
    const wasBusy = this.isBusy();
    const queuedRequest: SessionRunQueuedRequest = {
      id: `queued-input-${crypto.randomUUID()}`,
      runId: `agent-run-${crypto.randomUUID()}`,
      enqueuedAt: new Date().toISOString(),
      request: structuredClone(request),
      session: structuredClone(session),
    };
    this.pendingInputs.enqueueNextRun(queuedRequest);
    this.emitStatusChangeIfNeeded(wasBusy);
    return structuredClone(queuedRequest);
  };

  listQueuedRequests = (): readonly SessionRunQueuedRequest[] =>
    this.pendingInputs.listNextRun();

  listPendingRequests = (): readonly SessionRunPendingRequest[] =>
    this.pendingInputs.list();

  removeQueuedRequest = (queuedRequestId: string): SessionRunQueuedRequest | null => {
    const wasBusy = this.isBusy();
    const removed = this.pendingInputs.removeNextRun(queuedRequestId);
    this.emitStatusChangeIfNeeded(wasBusy);
    return removed;
  };

  moveQueuedRequestToNextStep = (queuedRequestId: string): SessionRunPendingRequest | null => {
    if (!this.activeRunId) return null;
    return this.pendingInputs.moveNextRunToNextStep(
      queuedRequestId,
      this.activeRunId,
      findRunSpec(this.getSnapshot().messages, this.activeRunId),
    );
  };

  claimNextStepRequests = (runId: string): readonly SessionRunPendingRequest[] =>
    this.pendingInputs.claimNextStep(runId).map((request) => ({
      ...request,
      placement: "steering" as const,
      intendedRunId: runId,
    }));

  acknowledgeNextStepRequests = (requestIds: readonly string[]): void => {
    this.pendingInputs.acknowledgeNextStep(requestIds);
  };

  acknowledgeRequest = (requestId: string): void => {
    if (this.execution?.request.id === requestId) this.execution.acknowledged = true;
    else this.pendingInputs.acknowledgeRequest(requestId);
  };

  markRuntimeStarted = (runId: string): void => {
    if (this.execution?.request.runId === runId) this.execution.runtimeStarted = true;
  };

  settleRun = (runId: string): void => {
    const execution = this.execution;
    if (!execution || execution.request.runId !== runId) return;
    const wasBusy = this.isBusy();
    if (this.persistenceFailure && execution.acknowledged && !execution.runtimeStarted) {
      this.pendingInputs.restoreNextRun(execution.request);
    }
    this.execution = null;
    execution.resolve();
    this.emitStatusChangeIfNeeded(wasBusy);
  };

  recoverPersistence = (load: () => Promise<readonly NcpMessage[]>): Promise<void> => {
    if (!this.persistenceFailure) return Promise.resolve();
    if (this.recovery) return this.recovery;
    this.recovery = (async () => {
      await this.execution?.settled;
      await this.eventChain;
      if (this.disposed) throw new Error("Session run was disposed during storage recovery.");
      const messages = await load();
      if (this.disposed) throw new Error("Session run was disposed during storage recovery.");
      this.stateManager.hydrate({ sessionId: this.sessionId, messages });
      this.windowGrowthBytes = 0;
      for (const fragment of sessionJsonFragments(messages)) this.windowGrowthBytes += Buffer.byteLength(fragment);
      this.persistenceFailure = null;
    })().finally(() => { this.recovery = null; });
    return this.recovery;
  };

  getActiveRunId = (): string | null => this.activeRunId;

  beginNextRun = (): SessionRunActiveRequest | null => {
    if (this.persistenceFailure || this.disposed) return null;
    if (this.activeRunId || this.execution || this.contextCompaction) {
      return null;
    }
    const wasBusy = this.isBusy();
    const next = this.pendingInputs.shiftNextRun();
    if (!next) {
      return null;
    }
    const { acknowledged, ...queuedRequest } = next;
    let resolve!: () => void;
    const settled = new Promise<void>(done => { resolve = done; });
    this.execution = { request: queuedRequest, acknowledged, runtimeStarted: false, settled, resolve };
    const controller = new AbortController();
    this.activeRunId = queuedRequest.runId;
    this.activeRunController = controller;
    this.activeProductActivitySource = resolveHumanProductActivitySource(queuedRequest.request);
    if (this.activeProductActivitySource) {
      recordProductActivityBestEffort(this.productActivitySink, {
        kind: "intent_accepted",
        occurredAt: new Date().toISOString(),
        source: this.activeProductActivitySource,
      });
    }
    this.emitStatusChangeIfNeeded(wasBusy);
    return {
      ...structuredClone(queuedRequest),
      signal: controller.signal,
    };
  };

  abortRun = (runId?: string, reason?: unknown): boolean => {
    if (!runId && this.contextCompactionController && !this.activeRunController) {
      this.contextCompactionController.abort(reason);
      return true;
    }
    if (!this.activeRunId || !this.activeRunController) {
      return false;
    }
    if (runId && this.activeRunId !== runId) {
      return false;
    }
    this.activeRunController.abort(reason);
    return true;
  };

  /** A storage fault terminates control state without inventing a durable history event. */
  failPersistence = (error: SessionJournalWriteError | string): void => {
    const wasBusy = this.isBusy();
    this.persistenceFailure ??= typeof error === "string"
      ? Object.assign(new Error(error), { code: SESSION_JOURNAL_WRITE_FAILED } satisfies Pick<SessionJournalWriteError, "code">) : error;
    if (this.activeRunId) this.pendingInputs.restoreNextStep(this.activeRunId);
    this.activeRunController?.abort(this.persistenceFailure);
    this.activeRunController = null;
    this.activeRunId = null;
    this.activeProductActivitySource = null;
    this.emitStatusChangeIfNeeded(wasBusy);
  };

  isRunning = (): boolean => this.activeRunId !== null;

  onExecutionReady = (listener: () => void): (() => void) => {
    this.executionReadyListeners.add(listener);
    return () => { this.executionReadyListeners.delete(listener); };
  };

  isBusy = (): boolean => this.isRunning() || this.execution !== null || this.recovery !== null || this.contextCompaction !== null || this.pendingInputs.hasNextRun;

  /** The same execution owner excludes a new run while an idle compaction installs its checkpoint. */
  runContextCompaction = async <T>(work: (signal: AbortSignal) => Promise<T>): Promise<T> => {
    if (this.isBusy() || this.disposed) throw new Error(`Session is unavailable for context compaction: ${this.sessionId}`);
    const wasBusy = this.isBusy();
    const controller = new AbortController();
    this.contextCompactionController = controller;
    const operation = Promise.resolve().then(() => work(controller.signal));
    this.contextCompaction = operation;
    this.emitStatusChangeIfNeeded(wasBusy);
    try { return await operation; }
    finally {
      const busy = this.isBusy();
      this.contextCompaction = null;
      this.contextCompactionController = null;
      this.emitStatusChangeIfNeeded(busy);
      for (const listener of [...this.executionReadyListeners]) listener();
    }
  };

  dispose = (): void => {
    const wasBusy = this.isBusy();
    this.disposed = true;
    this.executionReadyListeners.clear();
    this.contextCompactionController?.abort(new Error("Session was disposed during context compaction"));
    this.activeRunController?.abort({
      code: "abort-error",
      message: "Session run owner was disposed; the current run was cancelled.",
      details: { source: "session-run-manager" },
    });
    this.activeRunController = null;
    this.activeRunId = null;
    this.activeProductActivitySource = null;
    this.pendingInputs.clear();
    this.execution?.resolve();
    this.execution = null;
    this.emitStatusChangeIfNeeded(wasBusy);
    this.statusListeners.clear();
  };

  private applyRunEvents = (events: readonly NcpEndpointEvent[]): void => {
    const wasBusy = this.isBusy();
    for (const event of events) {
      if (event.type === NcpEventType.RunStarted && event.payload.runId) {
        this.activeRunId = event.payload.runId;
      }
      if (
        (event.type === NcpEventType.MessageAbort ||
          event.type === NcpEventType.RunFinished ||
          event.type === NcpEventType.RunError) &&
        (!event.payload.runId || event.payload.runId === this.activeRunId)
      ) {
        if (
          event.type === NcpEventType.RunFinished
          && this.activeProductActivitySource
        ) {
          recordProductActivityBestEffort(this.productActivitySink, {
            kind: "run_succeeded",
            occurredAt: new Date().toISOString(),
            source: this.activeProductActivitySource,
          });
        }
        if (this.activeRunId) this.pendingInputs.restoreNextStep(this.activeRunId);
        this.activeRunId = null;
        this.activeRunController = null;
        this.activeProductActivitySource = null;
      }
    }
    this.emitStatusChangeIfNeeded(wasBusy);
  };

  private emitStatusChangeIfNeeded = (
    wasBusy: boolean,
  ): void => {
    const busy = this.isBusy();
    if (busy === wasBusy) {
      return;
    }
    for (const listener of [...this.statusListeners]) {
      listener(busy ? "running" : "idle");
    }
  };
}

export { SessionRunManager } from "./session-run-registry.manager.js";
