import { DefaultNcpAgentRuntime, type AgentRunPreflight } from "@nextclaw/ncp-agent-runtime-next";
import { NcpEventType, type NcpLLMApi, type NcpEndpointEvent } from "@nextclaw/ncp";
import type { ContextCompactionCheckpoint } from "@nextclaw/core";
import type { LocalAssetStore } from "@nextclaw/ncp-agent-runtime";
import { DEFAULT_AGENT_RUNTIME_ENTRY_ID } from "@kernel/configs/agent-runtime.config.js";
import type { AgentRuntimeRegistration } from "@kernel/managers/agent-runtime.manager.js";
import type { AgentRunContextCompactionManager } from "@kernel/managers/agent-run-context-compaction.manager.js";
import type { AgentRunSessionHost } from "@kernel/types/agent-run-host.types.js";
import type { RequestContextTailManager } from "@kernel/managers/request-context-tail.manager.js";
import type { SessionManager } from "@kernel/managers/session.manager.js";
import { readPendingSessionCompaction, updateSessionCompactionRequest } from "@kernel/managers/session-context-compaction.manager.js";
import { AgentRunMessageProjector } from "@kernel/services/agent-run-message-projector.service.js";
import { AgentRunModelInputBudgeter, type AgentModelInputBudgetProfileResolver } from "@kernel/services/agent-run-model-input-budgeter.service.js";
import { AgentRunModelInputBuilder } from "@kernel/services/agent-run-model-input-builder.service.js";

export type NativeAgentRuntimeResources = {
  models: NcpLLMApi;
  agents: AgentModelInputBudgetProfileResolver & { getDefaultAgentId(): string };
  config: { getDefaultModel(): string };
  sessions: Pick<AgentRunSessionHost, "getAgentRunSession"> & Pick<SessionManager, "updateSessionMetadata">;
  compaction: Pick<AgentRunContextCompactionManager, "runPreflight" | "runManual">;
  assets?: LocalAssetStore | null;
  contextTail?: Pick<RequestContextTailManager, "build"> | null;
};

/** One native runtime composition for every Kernel platform. */
export function createNativeAgentRuntimeRegistration(resources: NativeAgentRuntimeResources): AgentRuntimeRegistration {
  return new NativeAgentRuntimeService(resources);
}

class NativeAgentRuntimeService implements AgentRuntimeRegistration {
  readonly kind = DEFAULT_AGENT_RUNTIME_ENTRY_ID;
  readonly label = "Native";
  readonly defaultReuseScope = "global" as const;
  private readonly modelInputBuilder: AgentRunModelInputBuilder;

  constructor(private readonly resources: NativeAgentRuntimeResources) {
    this.modelInputBuilder = new AgentRunModelInputBuilder(
      new AgentRunMessageProjector(), new AgentRunModelInputBudgeter(resources.agents),
      resources.assets ?? null, resources.contextTail ?? null,
    );
  }

  private async *runRequestedCompaction(
    input: Parameters<AgentRunPreflight>[0], session: Awaited<ReturnType<AgentRunSessionHost["getAgentRunSession"]>>,
  ): AsyncGenerator<NcpEndpointEvent> {
    const { resources } = this;
    const request = readPendingSessionCompaction(session.metadata);
    if (!request || !(await updateSessionCompactionRequest(resources.sessions, session.sessionId, request, "running"))) return;
    const claimed = { ...request, status: "running" as const };
    let failure: string | undefined;
    let performed = false;
    try {
      for await (const event of resources.compaction.runPreflight({
        agentId: input.spec.agentId, contextBlocks: input.contextBlocks, messages: input.sessionRun.getSnapshot().messages,
        metadata: session.metadata, model: input.spec.model, phase: input.phase, signal: input.signal,
        sessionId: session.sessionId, tools: input.tools, maxOutputTokens: input.spec.maxTokens, trigger: "manual",
      })) {
        if (event.type === NcpEventType.MessageSent && event.payload.message.metadata?.nextclaw_timeline_kind === "context_compaction") {
          performed = true;
          const checkpoint = event.payload.message.metadata.checkpoint as ContextCompactionCheckpoint | undefined;
          if (checkpoint?.status === "failed" || checkpoint?.status === "cancelled") failure = checkpoint.failure ?? "Context compaction failed";
        }
        yield event;
      }
      if (!performed) failure = "There is not enough session history to compact.";
    } catch (error) {
      if (!failure || input.signal?.aborted) throw error;
    } finally {
      await updateSessionCompactionRequest(resources.sessions, session.sessionId, claimed,
        failure && !input.signal?.aborted ? "failed" : null, failure);
    }
  }

  private async *runPreflight(input: Parameters<AgentRunPreflight>[0]): AsyncGenerator<NcpEndpointEvent> {
    const { resources } = this;
    const { contextBlocks, phase, signal, spec, sessionRun, tools } = input;
    const session = await resources.sessions.getAgentRunSession(sessionRun.sessionId);
    if (readPendingSessionCompaction(session.metadata)) {
      yield* this.runRequestedCompaction(input, session);
      return;
    }
    yield* resources.compaction.runPreflight({
      agentId: spec.agentId, contextBlocks, messages: sessionRun.getSnapshot().messages,
      metadata: session.metadata, model: spec.model, phase, signal,
      sessionId: sessionRun.sessionId, tools,
      overflow: input.overflow, maxOutputTokens: spec.maxTokens,
    });
    const latest = await resources.sessions.getAgentRunSession(sessionRun.sessionId);
    if (readPendingSessionCompaction(latest.metadata)) yield* this.runRequestedCompaction(input, latest);
  }

  readonly createRuntime: AgentRuntimeRegistration["createRuntime"] = ({ entry }) => {
      const { resources, modelInputBuilder } = this;
      const runtime = new DefaultNcpAgentRuntime({ llmApi: resources.models, modelInputBuilder, runPreflight: input => this.runPreflight(input) });
      const runRequestedCompaction = this.runRequestedCompaction.bind(this);
      return {
        capabilities: { nextStepInput: true },
        run: async function* (spec, options) {
          const { sessionRun, tools, signal } = options;
          const contextBlocks = entry.injectNextclawContext === false ? [] : options.contextBlocks;
          try {
            for await (const event of runtime.run(spec, { ...options, contextBlocks })) {
              if (event.type === NcpEventType.RunFinished) {
                const session = await resources.sessions.getAgentRunSession(sessionRun.sessionId);
                for await (const compactionEvent of runRequestedCompaction({
                  spec, contextBlocks, sessionRun, tools, signal, phase: "pre-run",
                }, session)) {
                  await sessionRun.applyEvents([compactionEvent]);
                  yield compactionEvent;
                }
              }
              yield event;
            }
          } finally {
            if (signal?.aborted) {
              const session = await resources.sessions.getAgentRunSession(sessionRun.sessionId);
              const request = readPendingSessionCompaction(session.metadata);
              if (request) await updateSessionCompactionRequest(resources.sessions, session.sessionId, request, null);
            }
          }
        },
        compactContext: async ({ session, sessionRun, signal }) => {
          const events = await resources.compaction.runManual({
            agentId: session.agentId ?? resources.agents.getDefaultAgentId(), contextBlocks: [],
            messages: sessionRun.getSnapshot().messages, metadata: session.metadata,
            model: session.model ?? resources.config.getDefaultModel(), sessionId: session.sessionId,
            signal,
          });
          return { events, performed: events.length > 0, supported: true };
        },
      };
  };
}
