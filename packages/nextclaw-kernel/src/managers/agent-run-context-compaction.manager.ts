import type { ContextCompactionPhase, ContextCompactionCheckpoint } from "@nextclaw/core/context-compaction";
import type { LocalAssetStore } from "@nextclaw/ncp-agent-runtime";
import {
  buildContextCompactionTimelineNcpMessage,
  ContextCompactionPreflightService,
  type CompactionProfileResolver,
  type CompactionSummaryProvider,
  type ContextCompactionPreflightResult,
} from "@kernel/features/context-compaction/index.js";
import {
  NcpEventType,
  type NcpEndpointEvent,
  type NcpMessage,
  type NcpTool,
} from "@nextclaw/ncp";
import type { SessionManager } from "./session.manager.js";

export type AgentRunContextCompactionInput = {
  sessionId: string;
  agentId: string;
  contextBlocks: readonly string[];
  messages: readonly NcpMessage[];
  metadata: Record<string, unknown>;
  model: string;
  phase?: ContextCompactionPhase;
  signal?: AbortSignal;
  tools?: readonly NcpTool[];
  overflow?: boolean;
  maxOutputTokens?: number;
  trigger?: "automatic" | "manual";
};

export class AgentRunContextCompactionManager {
  private readonly preflightService: ContextCompactionPreflightService;

  constructor(
    agentManager: CompactionProfileResolver,
    providerManager: CompactionSummaryProvider,
    assetStore: LocalAssetStore | null = null,
    private readonly sources?: Pick<SessionManager, "captureCompactionSource">,
  ) {
    this.preflightService = new ContextCompactionPreflightService(
      agentManager,
      providerManager,
      assetStore,
    );
  }

  runPreflight = (
    input: AgentRunContextCompactionInput,
  ): AsyncIterable<NcpEndpointEvent> => {
    return this.run(input, input.trigger ?? "automatic", input.phase ?? "pre-run");
  };

  runManual = async (
    input: AgentRunContextCompactionInput,
  ): Promise<readonly NcpEndpointEvent[]> => {
    const events: NcpEndpointEvent[] = [];
    try {
      for await (const event of this.run(input, "manual", input.phase ?? "pre-run")) {
        events.push(event);
      }
    } catch (error) {
      // The session owner must persist the terminal marker before reporting failure.
      const terminal = events.at(-1);
      if (terminal?.type !== NcpEventType.MessageSent
        || (terminal.payload.message.metadata?.checkpoint as ContextCompactionCheckpoint | undefined)?.status !== "failed") {
        throw error;
      }
    }
    return events;
  };

  private run = async function* (
    this: AgentRunContextCompactionManager,
    input: AgentRunContextCompactionInput,
    trigger: "automatic" | "manual",
    phase: ContextCompactionPhase,
  ): AsyncIterable<NcpEndpointEvent> {
    input.signal?.throwIfAborted();
    const beginResult = this.preflightService.begin({
      contextBlocks: input.contextBlocks,
      inputMessages: [],
      model: input.model,
      phase,
      requestMetadata: input.metadata,
      sessionId: input.sessionId,
      sessionMessages: input.messages,
      storedAgentId: input.agentId,
      storedMetadata: input.metadata,
      tools: input.tools,
      trigger,
      overflow: input.overflow,
      maxOutputTokens: input.maxOutputTokens,
    });
    if (!beginResult.pendingCompaction) {
      return;
    }
    const pending = beginResult.pendingCompaction;
    const sourceIds = new Set(input.messages.map(message => message.id));
    const checkpointMessage = [...input.messages].reverse().find(message =>
      message.metadata?.nextclaw_timeline_kind === "context_compaction" && (message.metadata.checkpoint as { status?: string } | undefined)?.status === "compressed");
    const coveredIds = [...new Set(pending.plan.coveredMessages.flatMap(message => {
      const id = message.ncp_message_id;
      return typeof id === "string" ? sourceIds.has(id) ? [id] : checkpointMessage ? [checkpointMessage.id] : [] : [];
    }))];
    yield this.toEvent(input.sessionId, buildContextCompactionTimelineNcpMessage({
      checkpoint: pending.checkpoint,
      messageId: pending.serviceMessageId,
      sessionId: input.sessionId,
    }));
    let stage = "capture-source";
    try {
      const source = this.sources ? await this.sources.captureCompactionSource(input.sessionId, coveredIds) : undefined;
      stage = "generate-checkpoint";
      const finishResult = await this.preflightService.finish(pending, input.signal);
      if (finishResult.timelineMessage) {
        const checkpoint = finishResult.timelineMessage.metadata?.checkpoint as ContextCompactionCheckpoint;
        if (source && checkpoint.status === "compressed") {
          checkpoint.version = 2;
          checkpoint.source = source;
          if (source.omittedRangeCount > 0) checkpoint.recovery = { required: true, reason: "unresolved-archive", archiveThrough: checkpoint.coveredUntil ?? checkpoint.updatedAt, checkpointId: checkpoint.recovery?.checkpointId ?? checkpoint.id };
        }
        if (checkpoint.status === "failed" || checkpoint.summaryDiagnostics?.sourceTruncated) {
          this.logDiagnostic(pending, stage, checkpoint.status === "failed", checkpoint);
        }
        input.signal?.throwIfAborted();
        yield this.toEvent(input.sessionId, finishResult.timelineMessage);
      }
    } catch (error) {
      if (!input.signal?.aborted) this.logDiagnostic(pending, stage, true, undefined, error);
      yield this.toEvent(input.sessionId, buildContextCompactionTimelineNcpMessage({
        checkpoint: {
          ...pending.checkpoint,
          status: input.signal?.aborted ? "cancelled" : "failed",
          failure: error instanceof Error ? error.message : String(error),
          updatedAt: new Date().toISOString(),
        },
        messageId: pending.serviceMessageId,
        sessionId: input.sessionId,
      }));
      if (input.signal?.aborted) {
        return;
      }
      throw error;
    }
  };

  private logDiagnostic = (
    pending: Parameters<ContextCompactionPreflightService["finish"]>[0],
    stage: string,
    checkpointKept: boolean,
    checkpoint?: ContextCompactionCheckpoint,
    error?: unknown,
  ): void => {
    const diagnostics = checkpoint?.summaryDiagnostics;
    const prior = pending.priorCheckpoint;
    const contextLimit = error instanceof Error
      ? error.message.match(/maximum context length is (\d+) tokens\. However, you requested\s+(\d+) tokens/i)
      : undefined;
    console.warn("Session context compaction diagnostic", {
      event: checkpointKept ? "session.compaction.failed" : "session.compaction.summary_limited",
      stage, sessionId: pending.sessionId, trigger: pending.trigger, phase: pending.phase, model: pending.model,
      checkpointId: pending.checkpoint.id, checkpointKept, priorCheckpointId: prior?.id,
      priorCoveredUntil: prior?.coveredUntil, priorCoveredCount: prior?.coveredSessionMessageCount,
      priorArchiveThrough: prior?.recovery?.archiveThrough,
      sourceRecords: pending.plan.coveredMessages.length, loadedMessages: pending.sessionMessages.length,
      contextTokens: pending.contextTokens, estimatedInputTokens: pending.originalBudget.estimatedTokens,
      omittedSourceRanges: checkpoint?.source?.omittedRangeCount, sourceTruncated: diagnostics?.sourceTruncated,
      summaryOutcome: diagnostics?.recovery, providerInputTokens: diagnostics?.providerInputTokens,
      providerInputTokensSource: "estimate", finishReason: diagnostics?.finishReason,
      providerMaxOutputTokens: diagnostics?.providerMaxOutputTokens, rawSummaryTokens: diagnostics?.rawSummaryTokens,
      installedSummaryTokens: diagnostics?.installedSummaryTokens, sourceMaxChars: diagnostics?.sourceMaxChars,
      serializedSourceChars: diagnostics?.serializedSourceChars, estimatedFixedPromptTokens: diagnostics?.estimatedFixedPromptTokens,
      providerInputTokenLimit: diagnostics?.providerInputTokenLimit, failure: diagnostics?.failure,
      providerReportedInputTokens: diagnostics?.providerUsage.prompt_tokens ?? diagnostics?.providerUsage.input_tokens,
      ...(contextLimit ? { providerContextLimit: Number(contextLimit[1]), providerRequestedTokens: Number(contextLimit[2]) } : {}),
    });
  };

  private toEvent = (
    sessionId: string,
    message: NonNullable<ContextCompactionPreflightResult["timelineMessage"]>,
  ): NcpEndpointEvent => ({
    occurredAt: new Date().toISOString(),
    type: NcpEventType.MessageSent,
    payload: {
      sessionId,
      message,
    },
  });
}
