import { describe, expect, it, vi } from "vitest";
import { CONTEXT_COMPACTION_METADATA_KEY, estimateInputTokens, type ContextCompactionCheckpoint } from "@nextclaw/core";
import { MODEL_ROUND_PART_OFFSETS, ncpMessageToOpenAiMessages } from "@nextclaw/ncp-agent-runtime";
import type { NcpMessage } from "@nextclaw/ncp";
import { buildContextCompactionModelProjection, buildContextCompactionTimelineNcpMessage, readContextRecoveryState } from "@kernel/features/context-compaction/utils/context-compaction.utils.js";
import { SessionRun, SessionRunManager } from "@kernel/managers/session-run.manager.js";
import { ContextCompactionPreflightService } from "./context-compaction-preflight.service.js";
import { COMPACTION_RECOVERY_NOTICE, ContextCompactionSummaryGenerationService } from "./context-compaction-summary-generation.service.js";

const summary = (detail = "Previous operations completed.") => ["# Compressed Working Context",
  "## Active Request\n\nFinish the report.", `## Current Work State\n\nDone: ${detail}`,
  "## Safety and User Constraints\n\nRun each migration once.",
  "## Continuation Contract\n\nReport the result.\n<!-- nextclaw-essential-context-complete -->"].join("\n\n");
const response = (content: string) => ({ content, finishReason: "stop", usage: {} });

it.each([false, true])("advances issue #74's 240k/50k source window without the 512 KiB ceiling (prior recovery=%s)", async priorRecovery => {
  const calls: Record<string, unknown>[][] = [];
  const service = new ContextCompactionPreflightService({ resolveAgentProfileForRun: () => ({ contextTokens: 240_000, reservedContextTokens: 50_000 }) }, {
    chat: async input => { calls.push(input.messages); return response(summary("Verified earlier work is complete; the next report remains pending.")); },
  });
  const messages: NcpMessage[] = Array.from({ length: 200 }, (_, index) => ({ id: `issue74-${index}`, sessionId: "issue74",
    role: index === 199 ? "user" : "assistant", status: "final", timestamp: new Date(Date.UTC(2026, 11, 9, 0, index)).toISOString(),
    parts: [{ type: "text", text: index === 199 ? "Continue the verified report." : "Diagnostic evidence and verified execution result. ".repeat(70) }] }));
  if (priorRecovery) messages.unshift(buildContextCompactionTimelineNcpMessage({ sessionId: "issue74", messageId: "prior-recovery", checkpoint: {
    version: 1, id: "old", status: "compressed", summary: "Older evidence remains archived.", coveredMessageCount: 5406, coveredSessionMessageCount: 5406,
    coveredUntil: "2026-12-08T00:00:00.000Z", createdAt: "2026-12-08T00:00:00.000Z", updatedAt: "2026-12-08T00:00:00.000Z",
    originalEstimatedTokens: 100, projectedEstimatedTokens: 20, recovery: { required: true, reason: "unresolved-archive", checkpointId: "old", archiveThrough: "2026-12-08T00:00:00.000Z" },
  } }));
  const input = { sessionId: "issue74", model: "test", inputMessages: [], sessionMessages: messages, requestMetadata: {}, storedMetadata: {} };
  const finished = await service.finish(service.begin(input).pendingCompaction!);
  const checkpoint = finished.timelineMessage!.metadata!.checkpoint as ContextCompactionCheckpoint;
  expect(checkpoint.status).toBe("compressed");
  expect(checkpoint.summaryDiagnostics).toMatchObject({ sourceTruncated: false, recovery: "provider-summary" });
  expect(checkpoint.coveredSessionMessageCount).toBeGreaterThan(priorRecovery ? 5406 : 0);
  expect(JSON.stringify(calls[0]).length).toBeGreaterThan(512 * 1024);
  const installed = [...messages, finished.timelineMessage!];
  for (let index = 0; index < 3; index++) expect(service.begin({ ...input, sessionMessages: installed }).pendingCompaction).toBeNull();
  expect(calls).toHaveLength(1);
  if (priorRecovery) expect(readContextRecoveryState(installed).required).toBe(true);
});

it("advances a usable automatic summary with shortened fields while keeping missing-source provenance", async () => {
  const chat = vi.fn(async () => response(summary()));
  const service = new ContextCompactionPreflightService({ resolveAgentProfileForRun: () => ({ contextTokens: 20_000, reservedContextTokens: 2_000,
    contextCompaction: { timeoutSeconds: 300, retainRecentRatio: 0, summaryMaxTokens: null, instructions: "" } }) }, { chat });
  const messages: NcpMessage[] = Array.from({ length: 20 }, (_, index) => ({ id: `limited-${index}`, sessionId: "limited", role: index === 19 ? "user" : "assistant",
    status: "final", timestamp: new Date(Date.UTC(2026, 11, 9, 0, index)).toISOString(), parts: [{ type: "text", text: index === 19 ? "Continue." : "e".repeat(3200) }] }));
  const finished = await service.finish(service.begin({ sessionId: "limited", model: "test", inputMessages: [], sessionMessages: messages, requestMetadata: {}, storedMetadata: {} }).pendingCompaction!);
  expect(finished.timelineMessage?.metadata?.checkpoint).toMatchObject({ status: "compressed", summaryDiagnostics: { sourceTruncated: true, recovery: "provider-summary" }, recovery: { required: true } });
});

it("advances a manual checkpoint when bounded source fields were shortened without dropping records", async () => {
  const chat = vi.fn(async () => response(summary("Verified work from the bounded source.")));
  const service = new ContextCompactionPreflightService({ resolveAgentProfileForRun: () => ({ contextTokens: 128_000, reservedContextTokens: 4_400 }) }, { chat });
  const messages: NcpMessage[] = Array.from({ length: 12 }, (_, index) => ({
    id: `source-${index}`, sessionId: "manual", role: index === 11 ? "user" : "assistant", status: "final",
    timestamp: new Date(Date.UTC(2026, 10, 17, 10, index)).toISOString(),
    parts: [{ type: "text", text: index === 0 ? "source evidence ".repeat(40_000) : `delta ${index}` }],
  }));
  const start = "2026-11-17T09:59:59.000Z";
  const prior = buildContextCompactionTimelineNcpMessage({ sessionId: "manual", messageId: "recovery-marker", checkpoint: {
    version: 1, id: "recovery", status: "compressed", phase: "pre-run", summary: COMPACTION_RECOVERY_NOTICE,
    coveredUntil: start, coveredMessageCount: 0, coveredSessionMessageCount: 0,
    originalEstimatedTokens: 0, projectedEstimatedTokens: 0, createdAt: start, updatedAt: start,
    recovery: { required: true, reason: "unresolved-archive", archiveThrough: start },
  } });
  const input = { sessionId: "manual", inputMessages: [], sessionMessages: [...messages, prior], model: "test", requestMetadata: {}, storedMetadata: {}, trigger: "manual" as const };
  const completed = await service.finish(service.begin(input).pendingCompaction!);
  const checkpoint = completed.timelineMessage!.metadata!.checkpoint as ContextCompactionCheckpoint;
  expect(checkpoint).toMatchObject({ status: "compressed", recovery: { required: true },
    summaryDiagnostics: { sourceTruncated: true, finishReason: "stop", recovery: "provider-summary" } });
  expect(checkpoint.coveredSessionMessageCount).toBeGreaterThan(0);
  expect(checkpoint.coveredUntil).toBe(messages[0]!.timestamp);
  const fresh: NcpMessage = { ...messages[0]!, id: "fresh", timestamp: "2026-11-17T10:12:00.000Z",
    parts: [{ type: "text", text: "fresh work ".repeat(12_000) }] };
  const latest: NcpMessage = { ...messages[11]!, id: "latest", timestamp: "2026-11-17T10:13:00.000Z" };
  const next = service.begin({ ...input, sessionMessages: [...input.sessionMessages, completed.timelineMessage!, fresh, latest] }).pendingCompaction;
  expect(next).not.toBeNull();
  expect(JSON.stringify(next!.plan.coveredMessages)).not.toContain("source evidence ".repeat(100));
});

describe("compaction continuity boundaries", () => {
  it("keeps an empty active continuation valid through two full compactions and subsequent replies", async () => {
    const run = new SessionRun({ sessionId: "empty", messages: [] });
    await run.applyEvents([{ type: "message.sent", payload: { sessionId: "empty", message: {
      id: "active", sessionId: "empty", role: "assistant", status: "streaming", timestamp: "2026-11-14T00:00:00Z",
      parts: [{ type: "text", text: "completed earlier round" }], metadata: { [MODEL_ROUND_PART_OFFSETS]: [1] },
    } } }]);
    for (let index = 0; index < 2; index++) {
      const now = `2026-11-16T12:00:0${index}Z`;
      const marker = buildContextCompactionTimelineNcpMessage({ sessionId: "empty", messageId: `marker-${index}`, checkpoint: {
        version: 1, id: `ctx-${index}`, status: "compressed", phase: "mid-run", summary: summary(), coveredUntil: now,
        coveredMessageCount: 1, coveredSessionMessageCount: 1, originalEstimatedTokens: 100, projectedEstimatedTokens: 20,
        createdAt: now, updatedAt: now,
      } });
      await run.applyEvents([{ type: "message.sent", payload: { sessionId: "empty", message: marker } }]);
      const active = run.getSnapshot().messages.find(message => message.id === "active")!;
      expect(active.parts).toEqual([]);
      expect(() => ncpMessageToOpenAiMessages(active)).not.toThrow();
      await run.applyEvents([{ type: "message.text-start", payload: { sessionId: "empty", messageId: "active" } },
        { type: "message.text-delta", payload: { sessionId: "empty", messageId: "active", delta: `CONTINUE_${index}` } }]);
      expect(JSON.stringify(ncpMessageToOpenAiMessages(run.getSnapshot().messages.find(message => message.id === "active")!))).toContain(`CONTINUE_${index}`);
    }
    run.dispose();
  });

  it("reads an older partial projection with an empty leading round without modifying its stored metadata", () => {
    const legacy = { id: "old-partial", sessionId: "legacy", role: "assistant" as const, status: "streaming" as const,
      parts: [{ type: "tool-invocation" as const, state: "result" as const, toolCallId: "first", toolName: "exec", args: {}, result: "FIRST_SHA" },
        { type: "tool-invocation" as const, state: "result" as const, toolCallId: "second", toolName: "exec", args: {}, result: "SECOND_SHA" }],
      metadata: { nextclaw_partial_projection: true, [MODEL_ROUND_PART_OFFSETS]: [0, 1, 2] } };
    const view = buildContextCompactionModelProjection({ sessionId: "legacy", sessionMessages: [legacy] });
    expect(() => ncpMessageToOpenAiMessages(view.messages[0]!)).not.toThrow();
    expect(ncpMessageToOpenAiMessages(view.messages[0]!).filter(message => message.role === "tool").map(message => message.content)).toEqual(["FIRST_SHA", "SECOND_SHA"]);
    expect(legacy.metadata[MODEL_ROUND_PART_OFFSETS]).toEqual([0, 1, 2]);
  });

  it("replaces the old persisted code-generated read-only notice without rewriting user history", () => {
    const legacyNotice = [
      "Earlier conversation is archived, not reliably summarized. Its constraints and action outcomes remain unresolved.",
      "Read the original session history before relying on old facts. Do not repeat actions or infer completion.",
      "Only read-only recovery is permitted. If required business conditions cannot be verified, ask a specific clarification.",
    ].join("\n");
    const checkpoint: ContextCompactionCheckpoint = { version: 1, id: "legacy", status: "compressed", phase: "pre-run", summary: legacyNotice,
      coveredUntil: "2026-10-19T00:00:00.000Z", coveredMessageCount: 1, coveredSessionMessageCount: 1,
      originalEstimatedTokens: 100, projectedEstimatedTokens: 30, createdAt: "2026-10-19T00:00:01.000Z", updatedAt: "2026-10-19T00:00:01.000Z",
      recovery: { required: true, reason: "unresolved-archive", archiveThrough: "2026-10-19T00:00:00.000Z" } };
    const marker = buildContextCompactionTimelineNcpMessage({ sessionId: "legacy", messageId: "marker", checkpoint });
    const projected = buildContextCompactionModelProjection({ sessionId: "legacy", sessionMessages: [marker] });
    expect(JSON.stringify(projected.messages)).not.toContain("Only read-only recovery");
    expect(JSON.stringify(projected.messages)).toContain("Continue the user's current request with available tools");
    expect(marker.metadata?.checkpoint).toEqual(checkpoint);
    const acknowledged = { id: "ack", sessionId: "legacy", role: "user" as const, status: "final" as const,
      parts: [{ type: "text" as const, text: "continue" }], metadata: { nextclaw_context_recovery_ack: checkpoint.id } };
    expect(JSON.stringify(buildContextCompactionModelProjection({ sessionId: "legacy", sessionMessages: [marker, acknowledged] }).messages)).not.toContain("Only read-only recovery");
  });

  it("keeps the bounded source guard when recovering an existing failed actor", async () => {
    const publish = vi.fn();
    const manager = new SessionRunManager({
      listSessionMessages: async () => [], loadSessionRunSeed: async () => [], publishSessionEvent: publish,
      recoverSessionRun: async () => [{ id: "tail-only", sessionId: "recover", role: "user", status: "final",
        timestamp: new Date().toISOString(), parts: [{ type: "text", text: "bounded tail" }], metadata: { nextclaw_source: { ordinal: 20 } } }],
    });
    const actor = await manager.getOrCreateSessionRun("recover");
    actor.failPersistence("storage was unavailable");
    await expect(manager.getOrCreateSessionRun("recover")).rejects.toThrow("Cannot verify the source");
    expect(manager.getSessionRun("recover")).toBe(actor);
    expect(actor.beginNextRun()).toBeNull();
    expect(publish).not.toHaveBeenCalled();
    manager.dispose();
  });

  it.each(["messages", "parts"] as const)("installs recovery under %s pressure instead of repeating failed soft compaction", async pressure => {
    const chat = vi.fn(async () => ({ content: null, finishReason: "stop", usage: {} }));
    const service = new ContextCompactionPreflightService({ resolveAgentProfileForRun: () => ({ contextTokens: 20000, reservedContextTokens: 2000 }) }, { chat });
    const messages: NcpMessage[] = Array.from({ length: pressure === "messages" ? 257 : 32 }, (_, index) => ({ id: `short-${index}`, sessionId: "structural",
      role: "assistant", status: "final", timestamp: new Date(Date.UTC(2026, 10, 12, 10, index)).toISOString(),
      parts: Array.from({ length: pressure === "messages" ? 1 : 33 }, () => ({ type: "text" as const, text: pressure === "messages" ? "evidence ".repeat(10) : "ok" })) }));
    const input = { inputMessages: [], model: "test", requestMetadata: {}, sessionId: "structural", sessionMessages: messages, storedMetadata: {} };
    const first = service.begin(input);
    const finished = await service.finish(first.pendingCompaction!);
    expect(finished.timelineMessage?.metadata?.checkpoint).toMatchObject({ status: "compressed", recovery: { required: true } });
    const installed = [...messages, finished.timelineMessage!];
    expect(readContextRecoveryState(installed).required).toBe(true);
    const attempts = chat.mock.calls.length;
    expect(attempts).toBeLessThanOrEqual(1);
    // Repeated boundary checks use the installed projection, not the old source.
    expect(service.begin({ ...input, sessionMessages: installed }).pendingCompaction).toBeNull();
    expect(chat).toHaveBeenCalledTimes(attempts);
  });

  it("defers soft failures until input grows, while allowing explicit retry and overflow recovery", async () => {
    const chat = vi.fn(async () => ({ content: null, finishReason: "stop", usage: {} }));
    const service = new ContextCompactionPreflightService({ resolveAgentProfileForRun: () => ({ contextTokens: 20000, reservedContextTokens: 2000 }) }, { chat });
    const messages: NcpMessage[] = Array.from({ length: 40 }, (_, index) => ({ id: `soft-${index}`, sessionId: "soft",
      role: "assistant", status: "final", timestamp: new Date(Date.UTC(2026, 10, 12, 10, index)).toISOString(), parts: [{ type: "text", text: "x".repeat(1600) }] }));
    const input = { inputMessages: [], model: "test", requestMetadata: {}, sessionId: "soft", sessionMessages: messages, storedMetadata: {} };
    const first = service.begin(input);
    const finished = await service.finish(first.pendingCompaction!);
    expect(finished.timelineMessage?.metadata?.checkpoint).toMatchObject({ status: "failed", summaryDiagnostics: { failure: "Empty visible summary" } });
    expect(service.begin(input).pendingCompaction).toBeNull();
    expect(service.begin({ ...input, trigger: "manual" }).pendingCompaction).not.toBeNull();
    const grown = [...messages, { ...messages[0]!, id: "growth", parts: [{ type: "text" as const, text: "x".repeat(8000) }] }];
    expect(service.begin({ ...input, sessionMessages: grown }).pendingCompaction).not.toBeNull();
    const overflow = service.begin({ ...input, overflow: true });
    expect((await service.finish(overflow.pendingCompaction!)).timelineMessage?.metadata?.checkpoint).toMatchObject({ status: "compressed", recovery: { required: true } });
  });
  it("keeps recovery required when the provider stops normally but its source text was shortened", async () => {
    const chat = vi.fn(async () => response(summary("A partial but normally terminated summary.")));
    const service = new ContextCompactionPreflightService({ resolveAgentProfileForRun: () => ({ contextTokens: 8_000, reservedContextTokens: 1_000 }) }, { chat });
    const messages: NcpMessage[] = [{ id: "large-source", sessionId: "clipped", role: "assistant", status: "final", timestamp: "2026-10-19T00:00:00.000Z",
      parts: [{ type: "text", text: "old constraints and evidence ".repeat(4_000) }] },
      { id: "current", sessionId: "clipped", role: "user", status: "final", timestamp: "2026-10-19T00:00:01.000Z", parts: [{ type: "text", text: "Continue under the original constraints." }] }];
    const pending = service.begin({ sessionId: "clipped", inputMessages: [], sessionMessages: messages, model: "test", requestMetadata: {}, storedMetadata: {} });
    const completed = await service.finish(pending.pendingCompaction!);
    const checkpoint = completed.timelineMessage!.metadata!.checkpoint as ContextCompactionCheckpoint;
    expect(chat).toHaveBeenCalledOnce();
    expect(checkpoint.summaryDiagnostics).toMatchObject({ sourceTruncated: true, degraded: true, recovery: "provider-summary" });
    expect(readContextRecoveryState([...messages, completed.timelineMessage!]).required).toBe(true);
  });
  it("retains human-confirmed recovery across cold loads and creates a fresh boundary for newly missing evidence", async () => {
    const checkpoint: ContextCompactionCheckpoint = { version: 1, id: "recovery-original", status: "compressed", phase: "pre-run", summary: "Earlier evidence remains archived.",
      coveredUntil: "2026-10-19T00:00:01.000Z", coveredMessageCount: 1, coveredSessionMessageCount: 1, retainedMessageIds: ["archived"],
      originalEstimatedTokens: 100, projectedEstimatedTokens: 30, createdAt: "2026-10-19T00:00:02.000Z", updatedAt: "2026-10-19T00:00:02.000Z",
      recovery: { required: true, reason: "unresolved-archive", archiveThrough: "2026-10-19T00:00:02.000Z" } };
    const archived: NcpMessage = { id: "archived", sessionId: "cold", role: "user", status: "final", parts: [{ type: "text", text: "bounded preview" }],
      timestamp: "2026-10-19T00:00:01.000Z", metadata: { nextclaw_archived_body: true } };
    const marker = buildContextCompactionTimelineNcpMessage({ sessionId: "cold", messageId: "marker", checkpoint });
    const answer: NcpMessage = { id: "answer", sessionId: "cold", role: "user", status: "final", parts: [{ type: "text", text: "Continue only a local report under these conditions." }],
      timestamp: "2026-10-19T00:00:03.000Z", metadata: { nextclaw_context_recovery_ack: checkpoint.id } };
    const messages = [archived, marker, answer];
    const publish = vi.fn();
    const manager = new SessionRunManager({ listSessionMessages: async () => { throw new Error("unbounded fallback"); },
      loadSessionRunSeed: async () => messages, publishSessionEvent: publish });
    const run = await manager.getOrCreateSessionRun("cold");
    expect(run.getContextRecoveryState().required).toBe(false); expect(publish).not.toHaveBeenCalled();
    const provider = { chat: vi.fn(async () => response(summary())) };
    const service = new ContextCompactionPreflightService({ resolveAgentProfileForRun: () => ({ contextTokens: 32_000, reservedContextTokens: 4_000 }) }, provider);
    expect(service.begin({ sessionId: "cold", inputMessages: [], sessionMessages: messages, model: "test", requestMetadata: {}, storedMetadata: {} }).pendingCompaction).toBeNull();
    expect(provider.chat).not.toHaveBeenCalled();
    const newlyArchived = { ...archived, id: "new-archive", timestamp: "2026-10-19T00:00:04.000Z" };
    expect(readContextRecoveryState([...messages, newlyArchived]).required).toBe(true);
    const pending = service.begin({ sessionId: "cold", inputMessages: [], sessionMessages: [...messages, newlyArchived], model: "test", requestMetadata: {},
      storedMetadata: { [CONTEXT_COMPACTION_METADATA_KEY]: checkpoint } });
    const completed = await service.finish(pending.pendingCompaction!);
    const installed = completed.timelineMessage!.metadata!.checkpoint as ContextCompactionCheckpoint;
    expect(installed.recovery?.checkpointId).not.toBe(checkpoint.id);
    expect(readContextRecoveryState([...messages, newlyArchived, completed.timelineMessage!]).required).toBe(true);
    manager.dispose();
  });
  it("freezes retained tool rounds and projects appended parts once across repeated compression", async () => {
    const service = new ContextCompactionPreflightService({ resolveAgentProfileForRun: () => ({
      contextTokens: 20_000, reservedContextTokens: 2_000,
    }) }, { chat: async () => response(summary()) });
    const assistant: NcpMessage = { id: "active", sessionId: "continuity", role: "assistant", status: "streaming",
      timestamp: "2026-10-09T01:00:00.000Z", metadata: { [MODEL_ROUND_PART_OFFSETS]: [1, 2] }, parts: [
        { type: "text", text: "Old investigation ".repeat(4_000) },
        { type: "tool-invocation", state: "result", toolCallId: "migrate", toolName: "exec", args: { cmd: "migrate-once" }, result: "Migration completed" },
        { type: "tool-invocation", state: "result", toolCallId: "verify", toolName: "exec", args: { cmd: "verify-migration" }, result: "Verification passed" },
      ] };
    const first = service.begin({ inputMessages: [], model: "test", phase: "mid-run", trigger: "manual",
      requestMetadata: {}, sessionId: "continuity", sessionMessages: [assistant], storedMetadata: {} });
    const completed = await service.finish(first.pendingCompaction!);
    const checkpoint = completed.timelineMessage!.metadata!.checkpoint as ContextCompactionCheckpoint;
    expect(checkpoint.retainedMessagePartStarts).toEqual({ active: 1 });
    expect(checkpoint.retainedMessagePartEnds).toEqual({ active: 3 });
    const before = buildContextCompactionModelProjection({ sessionId: "continuity", sessionMessages: [assistant, completed.timelineMessage!] });
    assistant.parts.push({ type: "text", text: "NEXT_ACTION_REPORT" });
    const after = buildContextCompactionModelProjection({ sessionId: "continuity", sessionMessages: [assistant, completed.timelineMessage!] });
    expect(after.messages.slice(0, after.stablePrefixMessageCount)).toEqual(before.messages);
    const wire = after.messages.flatMap((message) => ncpMessageToOpenAiMessages(message));
    expect(JSON.stringify(wire).match(/migrate-once/g)).toHaveLength(1);
    expect(JSON.stringify(wire).match(/NEXT_ACTION_REPORT/g)).toHaveLength(1);
    expect(JSON.stringify(wire)).not.toContain("Old investigation");
    const second = service.begin({ inputMessages: [], model: "test", phase: "mid-run", trigger: "manual",
      requestMetadata: {}, sessionId: "continuity", sessionMessages: [assistant, completed.timelineMessage!], storedMetadata: {} });
    const recompressed = await service.finish(second.pendingCompaction!);
    const cold = buildContextCompactionModelProjection({ sessionId: "continuity",
      sessionMessages: structuredClone([assistant, completed.timelineMessage!, recompressed.timelineMessage!]) });
    expect(JSON.stringify(cold.messages.flatMap((message) => ncpMessageToOpenAiMessages(message))).match(/migrate-once/g)).toHaveLength(1);
  });

  it("includes every bounded source identity in one summary request", async () => {
    const provider = { chat: vi.fn(async () => response(summary(`batch-${provider.chat.mock.calls.length}`))) };
    const service = new ContextCompactionSummaryGenerationService(provider);
    const messages = Array.from({ length: 400 }, (_, index) => ({ role: "tool", tool_call_id: `op-${index}`, content: `Completed-${index}` }));
    const generated = await service.generate({ messages, maxInputTokens: 30_000, maxInstallableSummaryTokens: 512,
      maxTokens: 768, targetSummaryTokens: 512, model: "test", requestId: "batch", sessionId: "continuity" });
    expect(provider.chat).toHaveBeenCalledTimes(1);
    const inputs = provider.chat.mock.calls.map((call) => JSON.stringify(call[0].messages));
    for (const message of messages) expect(inputs.some((input) => input.includes(message.tool_call_id))).toBe(true);
    for (const call of provider.chat.mock.calls) expect(estimateInputTokens(call[0].messages)).toBeLessThanOrEqual(30_000);
    expect(generated.diagnostics.sourceBatchCount).toBe(provider.chat.mock.calls.length);
  });

  it("uses deterministic recovery when the identity floor cannot fit and honors cancellation", async () => {
    const messages = Array.from({ length: 300 }, (_, index) => ({ role: "tool", tool_call_id: `op-${index}`, content: "completed" }));
    const provider = { chat: vi.fn(async () => response(provider.chat.mock.calls.length === 1 ? summary() : "partial")) };
    const recovered = await new ContextCompactionSummaryGenerationService(provider).generate({ messages, maxInputTokens: 3_000,
      maxInstallableSummaryTokens: 512, maxTokens: 768, targetSummaryTokens: 512, model: "test", requestId: "batch", sessionId: "continuity" });
    expect(recovered.diagnostics.recovery).toBe("deterministic-recent-context");
    expect(provider.chat).not.toHaveBeenCalled();
    const abort = new AbortController(); abort.abort();
    const untouched = { chat: vi.fn(async () => response(summary())) };
    await expect(new ContextCompactionSummaryGenerationService(untouched).generate({ messages, maxInputTokens: 3_000,
      maxInstallableSummaryTokens: 512, maxTokens: 768, targetSummaryTokens: 512, model: "test", requestId: "batch", sessionId: "continuity", signal: abort.signal })).rejects.toMatchObject({ name: "AbortError" });
    expect(untouched.chat).not.toHaveBeenCalled();
  });
});
