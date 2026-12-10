import { afterEach, describe, expect, it, vi } from "vitest";
import { createServer } from "node:http";
import { ConfigSchema } from "@nextclaw/core";
import { LlmProviderManager } from "@kernel/managers/llm-provider.manager.js";
import { estimateInputTokens } from "@nextclaw/core";
import { COMPACTION_RECOVERY_NOTICE, ContextCompactionSummaryGenerationService } from "./context-compaction-summary-generation.service.js";

const params = {
  maxInputTokens: 15_000, maxInstallableSummaryTokens: 4_000, maxTokens: 4_400,
  messages: Array.from({ length: 12 }, (_, index) => ({ role: "user", content: `source ${index} ${"x".repeat(18_000)}`, ncp_message_id: `message-${index}` })),
  model: "selected-model", requestId: "request-1", sessionId: "session-1", targetSummaryTokens: 4_000,
};
const response = (content: string | null, finishReason = "stop") => ({ content, finishReason, usage: { input_tokens: 100, output_tokens: 50 } });
afterEach(() => vi.useRealTimers());

describe("optional incremental compaction summary", () => {
  it("slow: accepts a real HTTP provider response after 90 seconds with the default deadline", async () => {
    vi.useRealTimers();
    let calls = 0;
    const server = createServer((request, reply) => {
      request.resume();
      calls += 1;
      const timer = setTimeout(() => {
        reply.writeHead(200, { "Content-Type": "application/json" });
        reply.end(JSON.stringify({ id: "slow-summary", object: "chat.completion", model: "test-model",
          choices: [{ index: 0, message: { role: "assistant", content: "Verified slow-provider summary with experiment details." }, finish_reason: "stop" }],
          usage: { prompt_tokens: 100, completion_tokens: 20, total_tokens: 120 } }));
      }, 90_000);
      reply.on("close", () => clearTimeout(timer));
    });
    await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
    try {
      const address = server.address();
      if (!address || typeof address === "string") throw new Error("No test HTTP port");
      const provider = new LlmProviderManager();
      provider.load(ConfigSchema.parse({ agents: { defaults: { model: "openai/test-model" } },
        providers: { openai: { apiKey: "local-test", apiBase: `http://127.0.0.1:${address.port}/v1`, wireApi: "chat" } } }));
      const started = Date.now();
      const result = await new ContextCompactionSummaryGenerationService(provider).generate({ ...params, model: "openai/test-model" });
      expect(Date.now() - started).toBeGreaterThanOrEqual(90_000);
      expect(result.diagnostics.recovery).toBe("provider-summary");
      expect(result.summary).toContain("experiment details");
      expect(calls).toBe(1);
    } finally {
      server.closeAllConnections();
      await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    }
  }, 120_000);

  it.each(["Continue the task; preserve the verified constraints.", "# 摘要\n已完成读取，尚未执行付款。", "Summary without an HTML marker."])("accepts naturally completed visible text: %s", async text => {
    const provider = { chat: vi.fn(async () => response(text)) };
    const result = await new ContextCompactionSummaryGenerationService(provider).generate(params);
    expect(result.summary).toBe(text);
    expect(result.diagnostics.recovery).toBe("provider-summary");
    expect(provider.chat).toHaveBeenCalledOnce();
    expect(estimateInputTokens(provider.chat.mock.calls[0]![0].messages)).toBeLessThanOrEqual(params.maxInputTokens);
  });

  it.each([
    response(null), response(""), response("<think>hidden reasoning only</think>"),
    response("partial summary", "length"), response("unfinished", "incomplete"),
    response("ignored", "tool_calls"), response("x".repeat(40_000)),
    { ...response("Unexpected tool"), toolCalls: [{}] },
  ])("discards unusable output with one bounded attempt", async value => {
    const provider = { chat: vi.fn(async () => value) };
    const result = await new ContextCompactionSummaryGenerationService(provider).generate(params);
    expect(provider.chat).toHaveBeenCalledOnce();
    expect(result.summary).toBe(COMPACTION_RECOVERY_NOTICE);
    expect(result.diagnostics).toMatchObject({ attemptCount: 1, degraded: true, sourceBatchCount: 1 });
    expect(result.diagnostics.failure).toBeTruthy();
  });

  it("handles the original many-identities failure without partial batch installation", async () => {
    const provider = { chat: vi.fn(async () => response(null)) };
    const result = await new ContextCompactionSummaryGenerationService(provider).generate({ ...params,
      maxInputTokens: 2_000,
      messages: Array.from({ length: 1_500 }, (_, index) => ({ role: "user", content: "Do not repeat completed actions", ncp_message_id: `history-${index}` })),
    });
    expect(provider.chat).not.toHaveBeenCalled();
    expect(result.summary).toBe(COMPACTION_RECOVERY_NOTICE);
    expect(result.diagnostics.recovery).toBe("deterministic-recent-context");
  });

  it("preserves concrete provider configuration and transport errors", async () => {
    const provider = { chat: vi.fn(async () => { throw new Error("provider authentication failed"); }) };
    await expect(new ContextCompactionSummaryGenerationService(provider).generate(params)).rejects.toThrow("provider authentication failed");
    expect(provider.chat).toHaveBeenCalledOnce();
  });

  it("times out an uncooperative transport without waiting for it to honor abort", async () => {
    vi.useFakeTimers();
    const provider = { chat: vi.fn(() => new Promise<ReturnType<typeof response>>(() => {})) };
    const pending = new ContextCompactionSummaryGenerationService(provider).generate(params);
    await vi.advanceTimersByTimeAsync(300_001);
    expect((await pending).diagnostics.failure).toContain("deadline");
    expect(provider.chat).toHaveBeenCalledOnce();
  });

  it("cancels independently of the summary deadline and never produces a candidate", async () => {
    const controller = new AbortController();
    const provider = { chat: vi.fn(() => new Promise<ReturnType<typeof response>>(() => {})) };
    const pending = new ContextCompactionSummaryGenerationService(provider).generate({ ...params, signal: controller.signal });
    controller.abort(new DOMException("Cancelled", "AbortError"));
    await expect(pending).rejects.toMatchObject({ name: "AbortError" });
  });

  it("honors a shorter configured deadline and aborts the provider", async () => {
    vi.useFakeTimers();
    let signal: AbortSignal | undefined;
    const provider = { chat: vi.fn((input: { signal?: AbortSignal }) => { signal = input.signal; return new Promise<ReturnType<typeof response>>(() => {}); }) };
    const pending = new ContextCompactionSummaryGenerationService(provider).generate({ ...params, timeoutSeconds: 2 });
    await vi.advanceTimersByTimeAsync(2001);
    expect((await pending).diagnostics.failure).toContain("deadline");
    expect(signal?.aborted).toBe(true);
  });
});
