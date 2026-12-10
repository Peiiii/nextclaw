import { describe, expect, it, vi } from "vitest";
import { NcpEventType, type NcpLLMApi, type NcpLLMApiInput, type NcpMessage } from "@nextclaw/ncp";
import { AgentRunContextCompactionManager } from "@kernel/managers/agent-run-context-compaction.manager.js";
import { SessionContextCompactionManager } from "@kernel/managers/session-context-compaction.manager.js";
import { SessionRun } from "@kernel/managers/session-run.manager.js";
import type { AgentRunSession } from "@kernel/types/session.types.js";
import { createNativeAgentRuntimeRegistration } from "./native-agent-runtime.service.js";

describe("shared native runtime composition", () => {
  it.each(["tool", "last-round", "cancel"] as const)("serializes a requested compaction at the %s boundary without replaying tools", async scenario => {
    const session: AgentRunSession = { sessionId: `deferred-${scenario}`, agentRuntimeId: "native", workingDir: "/", metadata: {} };
    const messages: NcpMessage[] = Array.from({ length: 12 }, (_, index) => ({ id: `history-${index}`, sessionId: session.sessionId,
      role: index === 11 ? "user" : "assistant", status: "final", timestamp: new Date(Date.UTC(2026, 11, 9, 0, index)).toISOString(),
      parts: [{ type: "text", text: `Verified observation ${index}. ${"evidence ".repeat(100)}` }] }));
    const sessionRun = new SessionRun({ sessionId: session.sessionId, messages });
    sessionRun.enqueueRequest({ message: messages.at(-1) } as never, session);
    const active = sessionRun.beginNextRun()!;
    let enter!: () => void;
    let release!: () => void;
    const entered = new Promise<void>(resolve => { enter = resolve; });
    const held = new Promise<void>(resolve => { release = resolve; });
    let rounds = 0;
    let toolCalls = 0;
    let summaries = 0;
    const order: string[] = [];
    const sessions = {
      getAgentRunSession: async () => structuredClone(session),
      getSession: async () => ({ sessionId: session.sessionId, metadata: structuredClone(session.metadata) }),
      updateSessionMetadata: async (_id: string, patch: Record<string, unknown>, expected?: Record<string, unknown>) => {
        if (expected && Object.entries(expected).some(([key, value]) => session.metadata[key] !== value)) return false;
        session.metadata = { ...session.metadata, ...structuredClone(patch) };
        return true;
      },
    };
    const agents = { getDefaultAgentId: () => "main", resolveAgentProfile: () => ({ contextTokens: 200_000, reservedContextTokens: 10_000 }),
      resolveAgentProfileForRun: () => ({ contextTokens: 200_000, reservedContextTokens: 10_000 }) };
    const compaction = new AgentRunContextCompactionManager(agents, { chat: async () => {
      summaries++; order.push("compact");
      return { content: "Verified earlier observations and completed read are retained. Finish the pending report.", finishReason: "stop", usage: {} };
    } });
    const models: NcpLLMApi = { generate: async function* () {
      rounds++; order.push(`model-${rounds}`);
      if (scenario !== "last-round" && rounds === 1) {
        yield { id: "reply-tool", choices: [{ index: 0, delta: { role: "assistant", tool_calls: [{ index: 0, id: "read-once", type: "function", function: { name: "read_once", arguments: "{}" } }] }, finish_reason: "tool_calls" }] };
      } else {
        if (scenario === "last-round") { enter(); await held; }
        yield { id: "reply-final", choices: [{ index: 0, delta: { role: "assistant", content: "Report complete." }, finish_reason: "stop" }] };
      }
    } };
    const registration = createNativeAgentRuntimeRegistration({ models, agents, sessions, compaction, config: { getDefaultModel: () => "test" } });
    const runtime = registration.createRuntime({ entry: { id: "native", type: "native", label: "Native" }, session, sessionRun });
    const commands = new SessionContextCompactionManager({ getOrCreate: () => runtime } as never, { emit: () => {} } as never,
      sessions as never, { getSessionRun: () => sessionRun } as never);
    const execution = (async () => {
      try {
        for await (const _event of runtime.run({ agentId: "main", runId: active.runId, runtimeId: "native", model: "test", requestedModel: null }, {
          session, sessionRun, contextBlocks: [], initialMessages: messages, signal: active.signal,
          tools: [{ name: "read_once", description: "Read a fixture once", parameters: { type: "object", properties: {} }, execute: async () => { toolCalls++; enter(); await held; return "Verified read completed."; } }],
        })) { /* Runtime applies every event through the real SessionRun. */ }
      } finally { sessionRun.settleRun(active.runId); }
    })();
    await entered;
    const accepted = await Promise.all([commands.request(session.sessionId), commands.request(session.sessionId)]);
    expect(accepted[0]).toMatchObject({ compacted: false, status: "queued" });
    expect(accepted[1]).toMatchObject({ compacted: false, requestId: accepted[0].compacted ? "unexpected" : accepted[0].requestId });
    expect(summaries).toBe(0);
    if (scenario === "cancel") sessionRun.abortRun(active.runId, { code: "abort-error", message: "User cancelled" });
    release(); await execution;
    expect(summaries).toBe(scenario === "cancel" ? 0 : 1);
    expect(toolCalls).toBe(scenario === "last-round" ? 0 : 1);
    expect(session.metadata.context_compaction_request).toBeNull();
    if (scenario === "tool") expect(order.indexOf("compact")).toBeLessThan(order.indexOf("model-2"));
    if (scenario !== "cancel") expect(sessionRun.getSnapshot().messages.some(message => message.metadata?.checkpoint?.status === "compressed")).toBe(true);
  });
  it.each(["archived-session", "new-session-large-result", "message-count-pressure"] as const)("continues real tool dispatch for %s", async (scenario) => {
    const session: AgentRunSession = { sessionId: "session", agentRuntimeId: "native", workingDir: "/", metadata: {} };
    const sessionRun = new SessionRun({ sessionId: session.sessionId, messages: [
      ...(scenario === "message-count-pressure" ? Array.from({ length: 255 }, (_, index) => ({
        id: `earlier-${index}`, sessionId: session.sessionId, role: "user" as const, status: "final" as const,
        timestamp: new Date(index).toISOString(), parts: [{ type: "text" as const, text: `Earlier constraint ${index}.` }],
      })) : []), {
      id: "user", sessionId: session.sessionId, role: "user", status: "final",
      parts: [{ type: "text", text: "Read the diagnostics, then write the requested report." }],
      metadata: scenario === "archived-session" ? { nextclaw_archived_body: true } : {},
    }] });
    const calls: string[] = [];
    const inputs: NcpLLMApiInput[] = [];
    const models: NcpLLMApi = { generate: async function* (input) {
      inputs.push(input);
      const index = inputs.length;
      if (scenario !== "archived-session" && index >= 2) {
        const observed = input.messages.filter(message => message.role === "tool").map(message => message.content).join("\n");
        expect(observed).toContain("DIAGNOSTIC_END_b63f10b8");
        if (index >= 3) expect(observed).toContain("ISSUE_END_d385f1");
      }
      if (index <= 3) {
        yield { id: `reply-${index}`, choices: [{ index: 0, delta: { role: "assistant", tool_calls: [{
          index: 0, id: `call-${index}`, type: "function", function: { name: index === 1 ? "read_file" : index === 2 ? "fetch_issue" : "write_file", arguments: "{}" },
        }] }, finish_reason: null }] };
        yield { id: `reply-${index}`, choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }] };
      } else {
        yield { id: "done", choices: [{ index: 0, delta: { content: "REPORT_SAVED" }, finish_reason: "stop" }] };
      }
    } };
    const registration = createNativeAgentRuntimeRegistration({
      models, agents: { getDefaultAgentId: () => "main", resolveAgentProfile: () => ({ contextTokens: 200_000, reservedContextTokens: 10_000 }) },
      config: { getDefaultModel: () => "test" }, sessions: { getAgentRunSession: async () => session },
      compaction: { runPreflight: async function* () {}, runManual: async () => [] },
    });
    const runtime = registration.createRuntime({ entry: { id: "native", type: "native", label: "Native" }, session, sessionRun });
    const errors: unknown[] = [];
    for await (const event of runtime.run({ agentId: "main", runId: "run", runtimeId: "native", model: "test", requestedModel: null }, {
      session, sessionRun, contextBlocks: [], initialMessages: sessionRun.getSnapshot().messages,
      tools: ["read_file", "fetch_issue", "write_file"].map(name => ({ name, description: name, parameters: { type: "object", properties: {} },
        execute: async () => { calls.push(name); return name !== "write_file" && scenario !== "archived-session"
          ? [...Array.from({ length: 39 }, (_, index) => `${index}: ${"diagnostic ".repeat(100)}`), name === "read_file" ? "DIAGNOSTIC_END_b63f10b8" : "ISSUE_END_d385f1"] : "ok"; } })),
    })) {
      if (event.type === NcpEventType.RunError) errors.push(event.payload);
      await sessionRun.applyEvents([event]);
    }
    expect(errors).toEqual([]);
    expect(calls).toEqual(["read_file", "fetch_issue", "write_file"]);
    expect(inputs).toHaveLength(4);
    expect(JSON.stringify(sessionRun.getSnapshot().messages)).toContain("REPORT_SAVED");
    sessionRun.dispose();
  });

  it.each([true, false])("preserves context injection=%s and fresh compaction metadata", async (injectNextclawContext) => {
    const inputs: NcpLLMApiInput[] = [];
    const models: NcpLLMApi = { generate: async function* (input) {
      inputs.push(input);
      yield { id: "reply", choices: [{ index: 0, delta: { role: "assistant", content: "answer" }, finish_reason: null }] };
      yield { id: "reply", choices: [{ index: 0, delta: {}, finish_reason: "stop" }] };
    } };
    const session: AgentRunSession = {
      sessionId: "session", agentRuntimeId: "native", workingDir: "/",
      metadata: { checkpoint: "latest" },
    };
    const sessionRun = new SessionRun({ sessionId: "session", messages: [{
      id: "user", sessionId: "session", role: "user", status: "final",
      parts: [{ type: "text", text: "hello" }],
    }] });
    const runPreflight = vi.fn(async function* () {});
    const runManual = vi.fn(async () => []);
    const registration = createNativeAgentRuntimeRegistration({
      models, agents: {
        getDefaultAgentId: () => "main",
        resolveAgentProfile: () => ({ contextTokens: 200_000, reservedContextTokens: 10_000 }),
      },
      config: { getDefaultModel: () => "default-model" },
      sessions: { getAgentRunSession: async () => session },
      compaction: { runPreflight, runManual },
    });
    const runtime = registration.createRuntime({
      entry: { id: "native", type: "native", label: "Native", injectNextclawContext },
      session, sessionRun,
    });
    expect(runtime.capabilities?.nextStepInput).toBe(true);
    for await (const event of runtime.run({
      agentId: "main", runId: "run", runtimeId: "native", model: "test", requestedModel: null,
    }, { session, sessionRun, contextBlocks: ["UNIQUE_CONTEXT"], tools: [],
      initialMessages: sessionRun.getSnapshot().messages })) {
      await sessionRun.applyEvents([event]);
    }
    expect(inputs.length).toBeGreaterThan(0);
    expect(JSON.stringify(inputs[0].messages).includes("UNIQUE_CONTEXT")).toBe(injectNextclawContext);
    expect(runPreflight).toHaveBeenCalledWith(expect.objectContaining({
      metadata: { checkpoint: "latest" }, sessionId: "session", model: "test",
    }));
    await runtime.compactContext?.({ session, sessionRun });
    expect(runManual).toHaveBeenCalledWith(expect.objectContaining({
      agentId: "main", model: "default-model", metadata: { checkpoint: "latest" },
    }));
  });
});
