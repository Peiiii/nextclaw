import {
  classifyDiagnosticError,
  eventKeys,
  ingressKeys,
  type AgentRunContinueIngressPayload,
  type AgentRunEditMessageIngressPayload,
  type AgentRunSendIngressPayload,
  type AgentRunSessionMessageRequestPayload,
  type EventBus,
  type Ingress,
  type IngressEnvelope,
  type IngressContext,
  DIAGNOSTIC_CORRELATION_METADATA_KEY,
} from "@nextclaw/shared";
import {
  type NcpEndpointEvent,
  type NcpMessage,
  type NcpMessageAbortPayload,
  type NcpRunHandle,
} from "@nextclaw/ncp";
import { isSessionJournalWriteError } from "@kernel/utils/session-journal-error.utils.js";
import { PERSISTED_SESSION_EVENT_SOURCE } from "@kernel/services/session-event-ingestion.service.js";
import type {
  DiagnosticRuntime,
} from "@nextclaw/core";
import type {
  AgentRunAgentHost, AgentRunConfigHost, AgentRunRuntimeHost,
  AgentRunSessionHost, AgentRunSessionRunHost, AgentRunSurfaceHost,
  SessionExecutionClaim, SessionExecutionClaims,
} from "@kernel/types/agent-run-host.types.js";
import { AgentRunSessionCommandManager } from "./agent-run-session-command.manager.js";
import type {
  SessionRun,
  SessionRunActiveRequest,
} from "./session-run.manager.js";
import { AgentRunInputDeliveryService } from "@kernel/services/agent-run-input-delivery.service.js";
import { AgentRunAdmissionService } from "@kernel/services/agent-run-admission.service.js";
import { AgentRunRequestIdempotencyService } from "@kernel/services/agent-run-request-idempotency.service.js";
import { CONTEXT_RECOVERY_CHANNEL_CONFIRMATION_PREFIX, createQuestionResolutionMessage, projectUserQuestions } from "@kernel/utils/user-question.utils.js";
import { AgentRuntimeRunObserverService } from "@kernel/services/agent-runtime-run-observer.service.js";
import type {
  AgentRunAbortRequest,
  AgentRunAccepted,
  AgentRunContinueRequest,
  AgentRunRequest,
  AgentRunSpec,
} from "@kernel/types/agent-run.types.js";
import type { AgentRunSession } from "@kernel/types/session.types.js";
import { createUnavailableAiExecutionMetadataEvent } from "@kernel/utils/agent-run-execution-metadata.utils.js";
import {
  attachRunSpecMetadata,
  createMessageSentEvent,
  createSyntheticRunErrorEvent,
  readMessageTask,
  readSessionMaterialization,
  resolveRunSpec,
  toAgentRunRequest,
  toRunHandle,
} from "@kernel/utils/agent-run-request.utils.js";
import {
  createIngressRunTriggerInput,
  createRunTriggerMetadataEvent,
  resolveRunTriggerMetadata,
} from "@kernel/utils/agent-run-trigger.utils.js";

export class AgentRunRequestManager {
  readonly cleanups: Array<() => void> = [];
  private readonly observedSessionRuns = new WeakSet<SessionRun>();
  private readonly sessionCommandManager: AgentRunSessionCommandManager;
  private readonly idempotency: AgentRunRequestIdempotencyService;
  private readonly runtimeRuns: AgentRuntimeRunObserverService;
  readonly pendingInputs: AgentRunInputDeliveryService;
  private started = false;
  readonly admissions = new AgentRunAdmissionService();

  constructor(
    private readonly agentRuntimeManager: AgentRunRuntimeHost,
    private readonly agentManager: AgentRunAgentHost,
    private readonly configManager: AgentRunConfigHost,
    private readonly agentContextWindowManager: AgentRunSurfaceHost,
    private readonly eventBus: EventBus,
    private readonly ingress: Ingress,
    private readonly sessionManager: AgentRunSessionHost,
    private readonly sessionRunManager: AgentRunSessionRunHost,
    private readonly diagnostics?: Pick<DiagnosticRuntime, "record">,
    private readonly executionClaims?: SessionExecutionClaims,
  ) {
    this.pendingInputs = new AgentRunInputDeliveryService(
      agentRuntimeManager,
      sessionManager,
      sessionRunManager,
      this.publishRunQueueUpdated,
    );
    this.idempotency = new AgentRunRequestIdempotencyService(
      sessionManager,
      sessionRunManager,
    );
    this.runtimeRuns = new AgentRuntimeRunObserverService({
      agentRuntimeManager,
      diagnostics,
      eventBus,
    });
    this.sessionCommandManager = new AgentRunSessionCommandManager(
      sessionManager,
      sessionRunManager,
      this.send,
    );
  }

  start = (): void => {
    if (this.started) {
      return;
    }
    this.started = true;
    this.cleanups.push(
      this.ingress.addHandler(
        ingressKeys.agentRun.send,
        (envelope, context) => this.admissions.accept(
          () => this.handleSendRequest(envelope, context),
        ),
      ),
      this.ingress.addHandler(
        ingressKeys.agentRun.abort,
        this.handleAbortRequest,
      ),
      this.ingress.addHandler(
        ingressKeys.agentRun.editMessage,
        (envelope) => this.admissions.accept(
          () => this.handleEditMessageRequest(envelope),
        ),
      ),
      this.ingress.addHandler(
        ingressKeys.agentRun.continue,
        (envelope) => this.admissions.accept(
          () => this.handleContinueRequest(envelope),
        ),
      ),
      this.ingress.addHandler(
        ingressKeys.agentRun.sessionMessageRequest,
        (envelope) => this.admissions.accept(
          () => this.handleSessionMessageRequest(envelope),
        ),
      ),
    );
  };

  dispose = (): void => {
    while (this.cleanups.length > 0) {
      this.cleanups.pop()?.();
    }
    this.idempotency.dispose();
    this.sessionCommandManager.dispose();
    this.admissions.resume();
    this.started = false;
  };

  continueRunIfEligible = async (
    request: AgentRunContinueRequest,
  ): Promise<AgentRunAccepted | null> =>
    await this.admissions.accept(() => this.sessionCommandManager.continueRunIfEligible(request));

  private handleSendRequest = async (
    envelope: IngressEnvelope<AgentRunSendIngressPayload>,
    context: IngressContext,
  ): Promise<NcpRunHandle> => {
    if (!envelope.payload) {
      throw new Error("Invalid agent run send request.");
    }
    const request = toAgentRunRequest(envelope.payload);
    request.trigger = createIngressRunTriggerInput({
      request,
      source: context.source,
    });
    return toRunHandle(await this.send(request));
  };

  private handleAbortRequest = async (
    envelope: IngressEnvelope<NcpMessageAbortPayload>,
  ): Promise<void> => {
    if (!envelope.payload?.sessionId) {
      throw new Error("Invalid agent run abort request.");
    }
    await this.abort({
      sessionId: envelope.payload.sessionId,
      runId: envelope.payload.runId,
      correlationId: envelope.payload.correlationId,
      reason: envelope.payload.reason,
    });
  };

  private handleEditMessageRequest = async (
    envelope: IngressEnvelope<AgentRunEditMessageIngressPayload>,
  ): Promise<NcpRunHandle> => {
    if (!envelope.payload) {
      throw new Error("Invalid agent run edit-message request.");
    }
    return toRunHandle(
      await this.sessionCommandManager.editMessage(envelope.payload),
    );
  };

  private handleContinueRequest = async (
    envelope: IngressEnvelope<AgentRunContinueIngressPayload>,
  ): Promise<NcpRunHandle> => {
    if (!envelope.payload) {
      throw new Error("Invalid agent run continue request.");
    }
    return toRunHandle(
      await this.sessionCommandManager.continueRun(envelope.payload),
    );
  };

  private handleSessionMessageRequest = async (
    envelope: IngressEnvelope<AgentRunSessionMessageRequestPayload>,
  ): Promise<NcpRunHandle> => {
    if (!envelope.payload) {
      throw new Error("Invalid agent run session message request.");
    }
    return toRunHandle(
      await this.send({
        sessionId: envelope.payload.sessionId,
        message: {
          ...envelope.payload.message,
          sessionId: envelope.payload.sessionId,
        },
        correlationId: envelope.payload.requestId,
        trigger: structuredClone(envelope.payload.trigger),
      }),
    );
  };

  private send = async (request: AgentRunRequest): Promise<AgentRunAccepted> =>
    await this.idempotency.accept(request, this.sendOnce);

  private sendOnce = async (
    request: AgentRunRequest,
  ): Promise<AgentRunAccepted> => {
    const session = await this.getOrCreateSessionForRequest(request);
    const sessionRun = await this.sessionRunManager.getOrCreateSessionRun(
      session.sessionId,
    );
    this.observeSessionRun(sessionRun);
    const baseMessage: NcpMessage = {
      ...request.message,
      sessionId: session.sessionId,
    };
    if (request.channel && request.trigger?.actor === "human" && baseMessage.role === "user") {
      const text = baseMessage.parts.flatMap(part => part.type === "text" ? [part.text] : []).join("\n").trim();
      const recovery = sessionRun.getContextRecoveryState();
      const question = recovery.required && recovery.checkpointId ? projectUserQuestions(sessionRun.getSnapshot().messages)
        .filter(item => item.status === "pending" && item.recoveryCheckpointId === recovery.checkpointId).at(-1) : undefined;
      if (question && text.startsWith(CONTEXT_RECOVERY_CHANNEL_CONFIRMATION_PREFIX) && text.slice(CONTEXT_RECOVERY_CHANNEL_CONFIRMATION_PREFIX.length).trim()) {
        const resolution = createQuestionResolutionMessage(session.sessionId, question, "answer", text);
        baseMessage.metadata = { ...baseMessage.metadata, ...resolution.metadata };
      }
    }
    const normalizedRequest: AgentRunRequest = {
      ...request,
      sessionId: session.sessionId,
      message: baseMessage,
    };
    if (request.trigger?.source === "planned-restart-recovery" && sessionRun.isBusy()) {
      throw new Error("Session received new input before planned restart recovery could start.");
    }
    const queuedRequest = sessionRun.enqueueRequest(normalizedRequest, session);
    const steeringRequest =
      request.delivery === "prefer-steer" && sessionRun.isRunning()
        ? this.pendingInputs.promotePreferredSteeringInput(
            sessionRun,
            queuedRequest.id,
            session,
          )
        : null;
    if (steeringRequest) {
      sessionRun.acknowledgeRequest(queuedRequest.id);
      this.publishRunQueueUpdated(session.sessionId);
      return {
        sessionId: session.sessionId,
        userMessageId: steeringRequest.request.message.id,
        runId: steeringRequest.intendedRunId,
        correlationId: request.correlationId,
        delivery: "steered",
      };
    }
    const activeRequest = sessionRun.beginNextRun();
    this.publishRunQueueUpdated(session.sessionId);
    if (activeRequest?.id === queuedRequest.id) {
      await this.startQueuedRun(sessionRun, activeRequest);
    } else if (activeRequest) {
      void this.startQueuedRun(sessionRun, activeRequest).catch(
        () => undefined,
      );
    }

    sessionRun.acknowledgeRequest(queuedRequest.id);
    return {
      sessionId: session.sessionId,
      userMessageId: queuedRequest.request.message.id,
      runId:
        activeRequest?.id === queuedRequest.id ? activeRequest.runId : null,
      correlationId: request.correlationId,
      delivery: activeRequest?.id === queuedRequest.id ? "started" : "queued",
    };
  };

  private startQueuedRun = async (
    sessionRun: SessionRun,
    activeRequest: SessionRunActiveRequest,
  ): Promise<void> => {
    const { request, session } = activeRequest;
    const requestRunStartedAt = new Date().toISOString();
    const { modelSource, spec } = this.resolveQueuedRunSpec(activeRequest);
    const trigger = resolveRunTriggerMetadata({
      request,
      spec,
      startedAt: requestRunStartedAt,
    });
    let executionClaim: SessionExecutionClaim | undefined;
    let releaseCapacity: (() => void) | undefined;
    const message = attachRunSpecMetadata({
      message: {
        ...request.message,
        sessionId: session.sessionId,
        timestamp: requestRunStartedAt,
      },
      modelSource,
      request,
      session,
      spec,
      startedAt: requestRunStartedAt,
      trigger,
    });
    const correlationId = request.correlationId ?? activeRequest.runId;
    const parentCorrelationId =
      typeof request.metadata?.[DIAGNOSTIC_CORRELATION_METADATA_KEY] ===
      "string"
        ? request.metadata[DIAGNOSTIC_CORRELATION_METADATA_KEY]
        : undefined;
    this.diagnostics?.record({
      domain: "agent.run",
      event: "run.started",
      component: "kernel.agent-run-request",
      outcome: "started",
      correlationId,
      parentCorrelationId,
      facts: {
        source: request.channel ? "channel" : "direct",
        ...(request.channel ? { channel: request.channel } : {}),
      },
    });
    const initialEvents = [createMessageSentEvent({
      sessionId: session.sessionId,
      message,
      correlationId: request.correlationId,
    }), createRunTriggerMetadataEvent({
      sessionId: session.sessionId,
      spec,
      trigger,
    })];
    try {
      releaseCapacity = await this.admissions.acquireExecution(activeRequest.signal);
      executionClaim = await this.claimSessionExecutionOrFail({ requestRunStartedAt, sessionRun, spec });
      activeRequest.signal.throwIfAborted();
      await sessionRun.applyEvents(initialEvents);
      initialEvents.forEach(this.publishNcpEvent);
      const runtime = this.agentRuntimeManager.getOrCreate({
        agentRuntimeId: session.agentRuntimeId,
        session,
        sessionRun,
      });
      const { contextBlocks, tools } =
        await this.agentContextWindowManager.resolveRunSurface({ ...request, agentId: spec.agentId, sessionId: session.sessionId, message });
      this.startRuntimeRun({
        options: {
          contextBlocks,
          initialMessages: [message],
          session,
          sessionRun,
          signal: activeRequest.signal,
          tools,
        },
        requestRunStartedAt,
        runtime,
        spec,
        parentCorrelationId,
        executionClaim,
        releaseCapacity,
      });
    } catch (error) {
      executionClaim?.release();
      releaseCapacity?.();
      const classification = classifyDiagnosticError(
        error,
        activeRequest.signal,
      );
      this.diagnostics?.record({
        domain: "agent.run",
        event:
          classification.outcome === "cancelled"
            ? "run.start.cancelled"
            : "run.start.failed",
        component: "kernel.agent-run-request",
        outcome: classification.outcome,
        correlationId,
        parentCorrelationId,
        durationMs: Date.now() - Date.parse(requestRunStartedAt),
        reasonCode: classification.reasonCode,
        providerCode: classification.providerCode,
        facts: classification.facts,
      });
      try {
        await this.publishRunStartupFailure({ error, requestRunStartedAt, sessionRun, spec });
      } finally {
        sessionRun.settleRun(activeRequest.runId);
        this.startNextQueuedRun(sessionRun);
      }
      throw error;
    }
  };

  private resolveQueuedRunSpec = (
    activeRequest: SessionRunActiveRequest,
  ): ReturnType<typeof resolveRunSpec> => {
    const { request, session } = activeRequest;
    const model =
      request.model ?? session.model ?? this.configManager.getDefaultModel();
    const defaultAgentId = this.agentManager.getDefaultAgentId();
    return resolveRunSpec({
      defaultAgentId,
      model,
      modelMaxTokens: this.configManager.getModelMaxTokens(model),
      request,
      runId: activeRequest.runId,
      session,
    });
  };

  private claimSessionExecutionOrFail = async (params: {
    requestRunStartedAt: string;
    sessionRun: SessionRun;
    spec: AgentRunSpec;
  }): Promise<SessionExecutionClaim | undefined> => {
    const { sessionRun } = params;
    const acquired = this.executionClaims?.tryAcquire(
      `session:${sessionRun.sessionId}`,
    );
    if (!acquired || acquired.acquired) {
      return acquired?.claim;
    }
    const error = new Error(
      `Session already has an active run owned by another NextClaw process: ${sessionRun.sessionId}`,
    );
    throw error;
  };

  private startRuntimeRun = (
    params: Omit<
      Parameters<AgentRuntimeRunObserverService["start"]>[0],
      "onSettled"
    > & { executionClaim?: SessionExecutionClaim; releaseCapacity?: () => void },
  ): void => {
    const { executionClaim, releaseCapacity, ...runtimeParams } = params;
    params.options.sessionRun.markRuntimeStarted(params.spec.runId);
    this.runtimeRuns.start({
      ...runtimeParams,
      onSettled: (sessionRun) => {
        executionClaim?.release();
        releaseCapacity?.();
        sessionRun.settleRun(params.spec.runId);
        this.startNextQueuedRun(sessionRun);
      },
    });
  };

  private publishRunStartupFailure = async (params: {
    error: unknown;
    requestRunStartedAt: string;
    sessionRun: SessionRun;
    spec: AgentRunSpec;
  }): Promise<void> => {
    const { error, requestRunStartedAt, sessionRun, spec } = params;
    if (isSessionJournalWriteError(error)) { sessionRun.failPersistence(error); return; }
    const metadataEvent = createUnavailableAiExecutionMetadataEvent({
      spec,
      sessionId: sessionRun.sessionId,
    });
    const errorEvent = createSyntheticRunErrorEvent({
      error,
      runId: spec.runId,
      sessionId: sessionRun.sessionId,
      correlationId: spec.correlationId,
      startedAt: requestRunStartedAt,
    });
    await sessionRun.applyEvents([metadataEvent, errorEvent]);
    this.publishNcpEvent(metadataEvent);
    this.publishNcpEvent(errorEvent);
  };

  private startNextQueuedRun = (sessionRun: SessionRun): void => {
    const nextRequest = sessionRun.beginNextRun();
    if (!nextRequest) {
      return;
    }
    this.publishRunQueueUpdated(sessionRun.sessionId);
    void this.startQueuedRun(sessionRun, nextRequest).catch(() => undefined);
  };

  private observeSessionRun = (sessionRun: SessionRun): void => {
    if (this.observedSessionRuns.has(sessionRun)) {
      return;
    }
    this.observedSessionRuns.add(sessionRun);
    sessionRun.onExecutionReady(() => {
      if (this.started) this.startNextQueuedRun(sessionRun);
    });
    sessionRun.onStatusChange((status) => {
      if (!this.started) return;
      this.eventBus.emit(
        eventKeys.sessionRunStatus,
        {
          sessionKey: sessionRun.sessionId,
          status,
        },
        {
          emittedAt: new Date().toISOString(),
          source: "agent-run-request",
        },
      );
    });
  };

  private publishRunQueueUpdated = (sessionId: string): void => {
    this.eventBus.emit(
      eventKeys.sessionRunQueueUpdated,
      {
        sessionKey: sessionId,
      },
      {
        emittedAt: new Date().toISOString(),
        source: "agent-run-request",
      },
    );
  };

  private publishNcpEvent = (event: NcpEndpointEvent): void => {
    this.eventBus.emit(eventKeys.ncpEvent, event, {
      emittedAt: new Date().toISOString(),
      source: PERSISTED_SESSION_EVENT_SOURCE,
    });
  };

  private getOrCreateSessionForRequest = async (
    request: AgentRunRequest,
  ): Promise<AgentRunSession> => {
    const sessionMaterialization = readSessionMaterialization(
      request.metadata ?? {},
    );
    if (sessionMaterialization && (request.sessionId || request.peerId)) {
      throw new Error(
        "session_materialization requires a new session request.",
      );
    }
    return await this.sessionManager.getOrCreateAgentRunSession({
      sessionId: request.sessionId,
      peerId: request.peerId,
      agentId: request.agentId,
      agentRuntimeId: request.agentRuntimeId,
      channel: request.channel,
      contextInheritance: sessionMaterialization ? {} : undefined,
      metadata: request.metadata,
      model: request.model,
      parentSessionId: sessionMaterialization?.parentSessionId,
      projectRoot: request.projectRoot,
      sourceSessionId: sessionMaterialization?.parentSessionId,
      task: readMessageTask(request.message),
      thinkingEffort: request.thinkingEffort,
    });
  };

  private abort = async (request: AgentRunAbortRequest): Promise<void> => {
    const sessionRun = this.sessionRunManager.getSessionRun(request.sessionId);
    const aborted =
      sessionRun?.abortRun(request.runId, request.reason) ?? false;
    this.diagnostics?.record({
      domain: "agent.run",
      event: "abort.requested",
      component: "kernel.agent-run-request",
      outcome: aborted ? "accepted" : "rejected",
      correlationId: request.runId ?? request.correlationId,
      parentCorrelationId: request.correlationId,
      reasonCode: aborted ? undefined : "active_run_not_found",
    });
  };
}
