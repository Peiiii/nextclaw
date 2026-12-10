import { BUILTIN_MAIN_AGENT_ID, type CreatedSession, type CreateSessionInput, type SessionSearchService } from "@nextclaw/core";
import { NcpEventType } from '@nextclaw/ncp';
import { SessionTitleService } from '@kernel/services/session-title.service.js';
import type { LlmProviderRuntime } from '@kernel/managers/llm-provider.manager.js';
import type {
  ListMessagesOptions,
  ListSessionsOptions,
  NcpMessage,
  NcpEndpointEvent,
  NcpSessionApi,
  NcpSessionPatch,
  NcpSessionSummary,
} from "@nextclaw/ncp";
import type { AgentSessionRecord } from "@nextclaw/ncp-toolkit";
import { DEFAULT_AGENT_RUNTIME_ENTRY_ID } from "@kernel/configs/agent-runtime.config.js";
import type {
  AgentRunSession,
  CreateAgentRunSessionParams,
  SessionMessagePage,
  SessionListPageOptions,
  SessionPersistence,
  SessionSettingsPatch,
  SessionTokenUsageSummary,
} from "@kernel/types/session.types.js";
import { type NcpAgentSessionJournalReplayEvent } from "@kernel/utils/ncp-agent-session-journal.utils.js";
import { SessionMessageCursorError } from "@kernel/types/session.types.js";
import { createAgentPeerSessionIdentity } from "@kernel/utils/agent-peer-session.utils.js";
import {
  applyLimit,
  applySessionProjectMetadataPatch,
  buildSessionId,
  isSessionSummaryRefreshEvent,
  normalizeSessionId,
  publishSessionMetadataChanged,
  readOptionalMetadataString,
  readOptionalString,
} from "@kernel/utils/session-manager.utils.js";
import {
  applySessionOverrides,
  assertCanCreateSessionFromLineage,
  cloneInheritedMetadata,
  DEFAULT_SESSION_LIFECYCLE,
  DEFAULT_SESSION_TYPE,
  mergeMetadataOverrides,
  readAgentRuntimeId,
  readProjectId,
  readProjectRoot,
  readThinkingEffort,
  resolveSessionType,
  summarizeTask,
} from "@kernel/utils/session-creation.utils.js";
import { createSessionContextInheritance } from "@kernel/utils/session-context-inheritance.utils.js";
import type { EventBus } from "@nextclaw/shared";
import type { AgentManager } from "@kernel/managers/agent.manager.js";
import type { AgentContextWindowManager } from "@kernel/managers/agent-context-window.manager.js";
import type { ProjectManager } from "@kernel/features/projects/index.js";
import { buildSessionTokenUsageSummary } from "@kernel/managers/session-token-usage.manager.js";
import { SessionEventCoordinatorService, type PublishSessionEventParams } from "@kernel/services/session-event-coordinator.service.js";
import { SessionSettingsService } from "@kernel/services/session-settings.service.js";
import { SessionSummaryProjectionService } from "@kernel/services/session-summary-projection.service.js";
import { SessionWorkingDirResolver } from "@kernel/services/session-working-dir-resolver.service.js";

type CreateNcpSessionInput = CreateSessionInput & {
  sessionId?: string;
};

export type SessionManagerOptions = {
  providerManager?: LlmProviderRuntime;
  agentContextWindowManager: Pick<AgentContextWindowManager, "previewSession" | "forgetSession">;
  agentManager: Pick<AgentManager, "resolveAgentProfile">;
  resolveProjectContext: ConstructorParameters<typeof SessionWorkingDirResolver>[1];
  eventBus: EventBus;
  journalStore: SessionPersistence;
  projectManager: Pick<ProjectManager, "normalizeSessionProjectContext">;
  sessionSearch: Pick<SessionSearchService, "handleSessionUpdated">;
  beforeDeleteSession?: (sessionId: string) => Promise<void>;
};

export class SessionManager implements NcpSessionApi {
  private readonly titles?: SessionTitleService;
  private readonly sessionEvents: SessionEventCoordinatorService;
  private readonly settings: SessionSettingsService;
  private readonly summaryProjection: SessionSummaryProjectionService;
  private readonly workingDirResolver: SessionWorkingDirResolver;

  constructor(private readonly options: SessionManagerOptions) {
    this.titles = options.providerManager ? new SessionTitleService(this, options.providerManager) : undefined;
    this.sessionEvents = new SessionEventCoordinatorService({
      appendSessionEvent: this.appendSessionEvent,
      getSessionRecord: this.getSessionPreviewRecord,
      listUnfinishedRuns: () => this.options.journalStore.listUnfinishedRuns(),
      eventBus: this.options.eventBus,
      journalStore: this.options.journalStore,
      updateSessionMetadata: this.updateSessionMetadata,
    });
    this.workingDirResolver = new SessionWorkingDirResolver(
      options.agentManager,
      options.resolveProjectContext,
    );
    this.summaryProjection = new SessionSummaryProjectionService({
      agentContextWindowManager: options.agentContextWindowManager,
      eventBus: options.eventBus,
      getSessionRecord: this.getSessionContextRecord,
      journalStore: options.journalStore,
      sessionSearch: options.sessionSearch,
      workingDirResolver: this.workingDirResolver,
    });
    this.settings = new SessionSettingsService({
      createSession: this.createSession,
      getSession: this.getSession,
      normalizeProjectContext: options.projectManager.normalizeSessionProjectContext,
      setSessionMetadata: this.setSessionMetadata,
    });
  }

  start = async (): Promise<void> => await this.sessionEvents.start();

  dispose = (): void => { this.titles?.dispose(); this.sessionEvents.dispose(); };

  close = async (): Promise<void> => { await this.sessionEvents.flush(); this.dispose(); };

  publishSessionEvent = async (params: PublishSessionEventParams): Promise<void> =>
    await this.sessionEvents.publish(params);
  persistSessionEvent = (event: NcpEndpointEvent, signal?: AbortSignal): Promise<void> => this.sessionEvents.persist(event, signal);
  captureCompactionSource = async (sessionId: string, messageIds: readonly string[]) => {
    await this.sessionEvents.flushSession(sessionId);
    if (!this.options.journalStore.captureCompactionSource) throw new Error("Session host does not support verifiable compaction sources.");
    return this.options.journalStore.captureCompactionSource(sessionId, messageIds);
  };

  flushSessionEvents = async (): Promise<void> => await this.sessionEvents.flush();
  findSessionMessageByIngressKey = async (sessionId: string, key: string): Promise<NcpMessage | null> => {
    await this.sessionEvents.flushSession(sessionId);
    const store = this.options.journalStore;
    if (!store.findSessionMessageByIngressKey) throw new Error("Session host does not support indexed ingress verification.");
    await store.prepareSessionHistory?.(sessionId, { wait: true });
    return store.findSessionMessageByIngressKey(sessionId, key);
  };
  flushSession = async (sessionId: string): Promise<void> => await this.sessionEvents.flushSession(sessionId);

  createSession = async (
    params: CreateNcpSessionInput,
  ): Promise<CreatedSession> => {
    const {
      agentId: requestedAgentId,
      contextInheritance,
      metadataOverrides,
      model,
      parentSessionId: rawParentSessionId,
      projectRoot,
      requestId: rawRequestId,
      runtime,
      sessionId: requestedSessionId,
      sessionType: requestedSessionType,
      sourceSessionId,
      sourceSessionMetadata,
      task,
      thinkingLevel,
      title: requestedTitle,
    } = params;
    const sourceRecord = sourceSessionId
      ? await this.getSessionRecord(sourceSessionId)
      : null;
    const metadata = cloneInheritedMetadata(sourceSessionMetadata);
    const title = readOptionalString(requestedTitle) ?? summarizeTask(task);
    const parentSessionId = readOptionalString(rawParentSessionId);
    await assertCanCreateSessionFromLineage(
      parentSessionId, sourceRecord, metadataOverrides, this.getSessionRecord,
    );
    const requestId = readOptionalString(rawRequestId);
    const sessionType = resolveSessionType({
      runtime,
      sessionType: requestedSessionType,
      metadata,
    });
    applySessionOverrides({
      lifecycle: DEFAULT_SESSION_LIFECYCLE,
      metadata,
      model,
      parentSessionId: parentSessionId ?? undefined,
      projectRoot: undefined,
      requestId: requestId ?? undefined,
      sessionType,
      thinkingLevel,
      title,
    });
    const now = new Date().toISOString();
    let nextMetadata = mergeMetadataOverrides(metadata, metadataOverrides);
    nextMetadata.label_source = requestedTitle || metadataOverrides?.label ? 'manual' : 'fallback';
    const requestedProjectRoot =
      projectRoot !== undefined ? projectRoot : readProjectRoot(nextMetadata);
    if (requestedProjectRoot !== undefined) {
      nextMetadata = await applySessionProjectMetadataPatch(
        nextMetadata,
        { projectRoot: requestedProjectRoot },
        this.options.projectManager.normalizeSessionProjectContext,
      );
    }
    const agentId =
      readOptionalString(requestedAgentId) ??
      readOptionalString(sourceRecord?.agentId) ??
      BUILTIN_MAIN_AGENT_ID;
    const sessionId =
      readOptionalString(requestedSessionId) ?? buildSessionId();
    const inheritedContext = createSessionContextInheritance({
      childSessionId: sessionId,
      contextInheritance,
      metadata: nextMetadata,
      parentSessionId,
      sourceRecord,
    });
    const record: AgentSessionRecord = {
      sessionId,
      ...(agentId ? { agentId } : {}),
      messages: inheritedContext.messages,
      createdAt: now,
      updatedAt: now,
      metadata: inheritedContext.metadata,
    };
    await this.options.journalStore.importSessionSnapshot(record);
    await this.publishSessionChange(sessionId);
    return {
      sessionId,
      agentId,
      sessionType,
      runtimeFamily:
        sessionType === DEFAULT_SESSION_TYPE ? "native" : "external",
      ...(parentSessionId ? { parentSessionId } : {}),
      ...(requestId ? { spawnedByRequestId: requestId } : {}),
      lifecycle: DEFAULT_SESSION_LIFECYCLE,
      title,
      metadata: inheritedContext.metadata,
      createdAt: now,
      updatedAt: now,
    };
  };

  appendSessionEvent = async (params: {
    sessionId: string;
    event: NcpAgentSessionJournalReplayEvent;
    signal?: AbortSignal;
  }): Promise<void> => {
    const { event } = params;
    const sessionId = normalizeSessionId(params.sessionId);
    if (!sessionId) {
      return;
    }
    await this.options.journalStore.appendSessionEvent({
      event,
      sessionId,
      signal: params.signal,
    });
    if (isSessionSummaryRefreshEvent(event)) {
      await this.publishSessionChange(sessionId);
    }
    if (event.type === NcpEventType.MessageSent && event.payload.message.role === 'user') {
      void this.titles?.schedule(sessionId, event.payload.message.id);
    }
  };

  applyGeneratedTitle = async (
    sessionId: string, expectedMetadata: Record<string, unknown>, title: string | null, messageId: string,
  ): Promise<boolean> => {
    const updated = await this.options.journalStore.updateSessionMetadata({
      sessionId,
      expectedMetadata,
      metadata: {
        title_attempt_message_id: messageId,
        ...(title ? { label: title, label_source: 'generated' } : {}),
      },
    });
    if (updated) await this.publishSessionChange(sessionId);
    return updated;
  };

  setSessionMetadata = async (sessionId: string, metadata: Record<string, unknown>): Promise<boolean> =>
    this.writeSessionMetadata(sessionId, metadata, "set");

  updateSessionMetadata = async (sessionId: string, metadata: Record<string, unknown>, expectedMetadata?: Record<string, unknown>): Promise<boolean> =>
    this.writeSessionMetadata(sessionId, {
      ...metadata,
      ...(Object.prototype.hasOwnProperty.call(metadata, 'label') ? { label_source: 'manual' } : {}),
    }, "update", expectedMetadata);

  private writeSessionMetadata = async (
    sessionId: string, metadata: Record<string, unknown>, mode: "set" | "update", expectedMetadata?: Record<string, unknown>,
  ): Promise<boolean> => {
    const normalizedSessionId = normalizeSessionId(sessionId);
    if (!normalizedSessionId) return false;
    const store = this.options.journalStore;
    const write = mode === "set" ? store.setSessionMetadata : store.updateSessionMetadata;
    const updated = await write({ sessionId: normalizedSessionId, metadata: structuredClone(metadata), ...(expectedMetadata ? { expectedMetadata } : {}) });
    if (!updated) return false;
    publishSessionMetadataChanged(this.options.eventBus, normalizedSessionId, metadata, mode);
    await this.publishSessionChange(normalizedSessionId);
    return true;
  };

  updateSession = async (
    sessionId: string,
    patch: NcpSessionPatch,
  ): Promise<NcpSessionSummary | null> => {
    if (!Object.prototype.hasOwnProperty.call(patch, "metadata")) {
      return await this.getSession(sessionId);
    }
    const updated =
      patch.metadata === null
        ? await this.setSessionMetadata(sessionId, {})
        : await this.updateSessionMetadata(sessionId, patch.metadata ?? {});
    return updated ? await this.getSession(sessionId) : null;
  };

  patchSessionSettings = async (
    sessionId: string,
    patch: SessionSettingsPatch,
    options: { createIfMissing?: boolean } = {},
  ): Promise<NcpSessionSummary | null> =>
    await this.settings.patch(sessionId, patch, options.createIfMissing);

  deleteSession = async (sessionId: string): Promise<void> => {
    const normalizedSessionId = normalizeSessionId(sessionId);
    if (!normalizedSessionId) {
      return;
    }
    await this.sessionEvents.flushSession(normalizedSessionId);
    await this.options.beforeDeleteSession?.(normalizedSessionId);
    await this.options.journalStore.deleteSession(normalizedSessionId);
    this.options.agentContextWindowManager.forgetSession(normalizedSessionId);
    await this.publishSessionChange(normalizedSessionId);
  };

  getSessionRecord = async (sessionId: string): Promise<AgentSessionRecord | null> => {
    const normalizedSessionId = normalizeSessionId(sessionId);
    if (!normalizedSessionId) {
      return null;
    }
    return await this.options.journalStore.getSession(normalizedSessionId);
  };

  getSessionPreviewRecord = async (sessionId: string): Promise<AgentSessionRecord | null> => {
    const summary = await this.options.journalStore.getSessionSummary(sessionId);
    if (!summary) return null;
    const page = await this.options.journalStore.listSessionMessagePage({ sessionId, limit: 4 });
    return { sessionId, agentId: summary.agentId, createdAt: summary.createdAt, updatedAt: summary.updatedAt,
      metadata: summary.metadata ?? {}, messages: page?.messages ?? [] };
  };

  getSessionContextRecord = async (sessionId: string): Promise<(AgentSessionRecord & { totalMessageCount: number }) | null> => {
    const summary = await this.options.journalStore.getSessionSummary(sessionId);
    if (!summary) return null;
    if (!this.options.journalStore.loadSessionRunSeed) throw new Error("Session host does not support bounded context views.");
    return { sessionId, agentId: summary.agentId, createdAt: summary.createdAt, updatedAt: summary.updatedAt,
      metadata: summary.metadata ?? {}, messages: await this.options.journalStore.loadSessionRunSeed(sessionId), totalMessageCount: summary.messageCount };
  };
  listSessions = async (options?: ListSessionsOptions): Promise<NcpSessionSummary[]> => {
    const { limit, peerId: rawPeerId } = options ?? {};
    const { journalStore } = this.options;
    const peerId = readOptionalString(rawPeerId);
    const summaryReadOptions = !peerId && limit !== undefined ? { limit } : undefined;
    return applyLimit(
      (await journalStore.listSessionSummaries(summaryReadOptions))
        .filter((summary) => !peerId || summary.peerId === peerId)
        .map(this.workingDirResolver.withWorkingDir),
      limit,
    );
  };
  listSessionPage = async (
    options: SessionListPageOptions,
  ): Promise<{ sessions: NcpSessionSummary[]; total: number }> => {
    const result = await this.options.journalStore.listSessionSummaryPage(options);
    return { ...result, sessions: result.sessions.map(this.workingDirResolver.withWorkingDir) };
  };

  listSessionMessages = async (
    sessionId: string,
    options?: ListMessagesOptions,
  ): Promise<NcpMessage[]> => {
    const { cursor, limit } = options ?? {};
    const normalizedSessionId = normalizeSessionId(sessionId);
    if (!normalizedSessionId) {
      return [];
    }
    if (limit !== undefined || cursor) {
      const page = await this.listSessionMessagePage(normalizedSessionId, {
        limit: limit ?? 200,
        ...(cursor ? { cursor } : {}),
      });
      return page?.messages ?? [];
    }
    return await this.options.journalStore.listSessionMessages(
      normalizedSessionId,
    );
  };

  getSessionTokenUsage = async (
    sessionId: string,
  ): Promise<SessionTokenUsageSummary | null> => {
    const record = await this.getSessionRecord(sessionId);
    return record
      ? buildSessionTokenUsageSummary({
          sessionId: record.sessionId,
          messages: record.messages,
        })
      : null;
  };

  listSessionMessagePage = async (
    sessionId: string,
    options: { limit: number; cursor?: string },
  ): Promise<SessionMessagePage | null> => {
    const { cursor, limit } = options;
    const normalizedSessionId = normalizeSessionId(sessionId);
    if (!normalizedSessionId) {
      return null;
    }
    const preparation = await this.options.journalStore.prepareSessionHistory?.(normalizedSessionId);
    if (preparation && preparation.status !== "ready") return {
      messages: [], messageDetailCursors: {}, total: 0, pageInfo: { startCursor: null, hasPreviousPage: false }, contextWindow: null, preparation,
    };
    return await this.options.journalStore.listSessionMessagePage({
      sessionId: normalizedSessionId,
      limit,
      ...(cursor ? { cursor } : {}),
    });
  };

  prepareSessionHistory = (sessionId: string, retry = false) => this.options.journalStore.prepareSessionHistory?.(sessionId, { retry }) ?? Promise.resolve(null);
  cancelSessionHistoryPreparation = (sessionId: string): boolean => this.options.journalStore.cancelSessionHistoryPreparation?.(sessionId) ?? false;
  listSessionQuestionMessages = (sessionId: string, questionId?: string): Promise<NcpMessage[]> => this.options.journalStore.listSessionQuestionMessages
    ? this.options.journalStore.listSessionQuestionMessages(sessionId, questionId) : this.listSessionMessages(sessionId, { limit: 64 });

  readSessionMessagePart = async (params: { sessionId: string; messageId: string; part: number; cursor?: string }) => {
    if (!Number.isSafeInteger(params.part) || params.part < 0) throw new SessionMessageCursorError("Invalid message part index.");
    if (!this.options.journalStore.readSessionMessagePart) throw new Error("This session host does not support exact history reads.");
    return this.options.journalStore.readSessionMessagePart(params);
  };

  loadSessionRunSeed = (sessionId: string): Promise<NcpMessage[]> => this.sessionEvents.loadRunSeed(sessionId);
  recoverSessionRun = (sessionId: string): Promise<NcpMessage[]> => this.sessionEvents.recoverRun(sessionId);

  getSession = async (sessionId: string): Promise<NcpSessionSummary | null> => {
    const normalizedSessionId = normalizeSessionId(sessionId);
    if (!normalizedSessionId) {
      return null;
    }
    const summary =
      await this.options.journalStore.getSessionSummary(normalizedSessionId);
    if (!summary) return null;
    const contextWindow =
      await this.options.journalStore.getSessionMessageProjectionContextWindow(
        normalizedSessionId,
      );
    return this.workingDirResolver.withWorkingDir(
      contextWindow ? { ...summary, contextWindow } : summary,
    );
  };

  getContextWindow = async (
    sessionId: string,
    liveRecord?: AgentSessionRecord | null,
  ): Promise<Record<string, unknown> | null> => {
    const summary = liveRecord
      ? await this.summaryProjection.createWithContextWindow(liveRecord)
      : await this.getSession(sessionId);
    return summary?.contextWindow ?? null;
  };

  getAgentRunSession = async (sessionId: string): Promise<AgentRunSession> => {
    await this.options.journalStore.prepareSessionHistory?.(sessionId, { wait: true });
    const summary =
      await this.options.journalStore.getSessionSummary(sessionId);
    if (!summary) {
      throw new Error(`Session not found: ${sessionId}`);
    }
    return this.toAgentRunSession(summary);
  };

  createAgentRunSession = async (
    params: CreateAgentRunSessionParams,
  ): Promise<AgentRunSession> => {
    const {
      agentId,
      agentRuntimeId: requestedAgentRuntimeId,
      channel,
      contextInheritance,
      metadata,
      model,
      parentSessionId: rawParentSessionId,
      peerId: rawPeerId,
      projectRoot,
      sessionId,
      sourceSessionId: rawSourceSessionId,
      sourceSessionMetadata: requestedSourceSessionMetadata,
      task,
      thinkingEffort,
    } = params;
    const peerId = readOptionalString(rawPeerId);
    const parentSessionId = readOptionalString(rawParentSessionId);
    const sourceSessionId = readOptionalString(rawSourceSessionId);
    const sourceRecord = sourceSessionId
      ? await this.getSessionRecord(sourceSessionId)
      : null;
    const sourceSessionMetadata =
      requestedSourceSessionMetadata ?? sourceRecord?.metadata ?? {};
    const agentRuntimeId =
      requestedAgentRuntimeId ??
      readAgentRuntimeId(sourceSessionMetadata) ??
      DEFAULT_AGENT_RUNTIME_ENTRY_ID;
    const peerIdentity = peerId
      ? createAgentPeerSessionIdentity({ agentId, channel, metadata, peerId })
      : undefined;
    const requestedSessionId = readOptionalString(sessionId);
    const created = await this.createSession({
      contextInheritance,
      parentSessionId: parentSessionId ?? undefined,
      sourceSessionId: sourceSessionId ?? undefined,
      sourceSessionMetadata,
      sessionId: requestedSessionId ?? peerIdentity?.sessionId,
      task: task ?? "Session",
      agentId,
      metadataOverrides: Object.assign(
        structuredClone(metadata ?? {}),
        peerIdentity?.metadata,
        {
          agentRuntimeId,
          channel,
        },
      ),
      model,
      projectRoot,
      runtime: agentRuntimeId,
      sessionType: agentRuntimeId,
      thinkingLevel: thinkingEffort ?? undefined,
    });
    return {
      sessionId: created.sessionId,
      agentId: created.agentId,
      agentRuntimeId,
      metadata: structuredClone(created.metadata ?? {}),
      model:
        model ??
        readOptionalMetadataString(created.metadata?.model) ??
        readOptionalMetadataString(created.metadata?.preferred_model),
      projectRoot: readProjectRoot(created.metadata),
      projectId: readProjectId(created.metadata),
      workingDir: this.workingDirResolver.resolve({
        agentId: created.agentId,
        metadata: created.metadata,
      }),
      thinkingEffort: thinkingEffort ?? readThinkingEffort(created.metadata),
    };
  };

  getOrCreateAgentRunSession = async (
    params: CreateAgentRunSessionParams,
  ): Promise<AgentRunSession> => {
    if (!params.sessionId) {
      return await this.createAgentRunSession(params);
    }
    const summary = await this.options.journalStore.getSessionSummary(
      params.sessionId,
    );
    return summary
      ? this.toAgentRunSession(summary)
      : await this.createAgentRunSession(params);
  };

  private toAgentRunSession = (summary: NcpSessionSummary): AgentRunSession => {
    const metadata = summary.metadata ?? {};
    return {
      sessionId: summary.sessionId,
      agentId: summary.agentId,
      agentRuntimeId:
        readOptionalMetadataString(metadata.agentRuntimeId) ??
        DEFAULT_AGENT_RUNTIME_ENTRY_ID,
      metadata: structuredClone(metadata),
      model: readOptionalMetadataString(metadata.model) ?? readOptionalMetadataString(metadata.preferred_model),
      projectRoot: readProjectRoot(metadata),
      projectId: readProjectId(metadata),
      workingDir: this.workingDirResolver.resolve({
        agentId: summary.agentId,
        metadata,
      }),
      thinkingEffort: readThinkingEffort(metadata),
    };
  };

  patchSessionMetadata = async (
    sessionId: string,
    patch: Record<string, unknown>,
  ): Promise<void> => {
    const updated = await this.updateSessionMetadata(sessionId, patch);
    if (!updated) {
      throw new Error(`Session metadata was not updated: ${sessionId}`);
    }
  };

  clearSessionMessages = async (sessionId: string): Promise<number> => {
    const record = await this.getSessionRecord(sessionId);
    if (!record) {
      await this.createSession({
        sessionId,
        sourceSessionMetadata: {},
        task: "Session",
      });
      return 0;
    }
    const nextRecord: AgentSessionRecord = {
      ...record,
      messages: [],
      updatedAt: new Date().toISOString(),
      metadata: structuredClone(record.metadata ?? {}),
    };
    await this.options.journalStore.importSessionSnapshot(nextRecord);
    await this.publishSessionChange(record.sessionId);
    return record.messages.length;
  };

  rewindSessionBeforeMessage = async (
    sessionId: string,
    messageId: string,
  ): Promise<AgentSessionRecord> => {
    const record = await this.getSessionRecord(sessionId);
    if (!record) {
      throw new Error(`Session not found: ${sessionId}`);
    }
    const anchorIndex = record.messages.findIndex(
      (message) => message.id === messageId,
    );
    if (anchorIndex < 0) {
      throw new Error(`Session message not found: ${messageId}`);
    }
    const nextRecord: AgentSessionRecord = {
      ...record,
      messages: structuredClone(record.messages.slice(0, anchorIndex)),
      updatedAt: new Date().toISOString(),
      metadata: structuredClone(record.metadata ?? {}),
    };
    await this.options.journalStore.importSessionSnapshot(nextRecord);
    await this.publishSessionChange(record.sessionId);
    return structuredClone(nextRecord);
  };

  publishSessionChange = async (sessionKey: string): Promise<void> => {
    const normalizedSessionKey = normalizeSessionId(sessionKey);
    if (!normalizedSessionKey) {
      return;
    }
    await this.summaryProjection.publishChange(normalizedSessionKey);
  };
}
