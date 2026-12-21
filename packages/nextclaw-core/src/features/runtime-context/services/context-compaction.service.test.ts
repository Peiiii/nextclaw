import { describe, expect, it, vi } from "vitest";
import { ContextCompactionService } from "./context-compaction.service.js";

describe("dynamic compaction budgets", () => {
  it("scales both raw retention and summary targets, while allowing a larger explicit summary", async () => {
    const service = new ContextCompactionService();
    const messages = Array.from({ length: 80 }, (_, index) => ({ role: "assistant", content: "detail ".repeat(500), ncp_message_id: `m-${index}` }));
    const targets: number[] = [];
    const retained: number[] = [];
    for (const contextTokens of [32000, 128000, 1000000]) {
      const plan = service.prepareForModelInput({ messages, contextTokens, projectedTokenLimit: contextTokens - 4000,
        fixedInputTokens: 2000, compactionThresholdTokens: 0, retainRecentRatio: 0.16 });
      expect(plan).not.toBeNull();
      retained.push(plan!.retainedMessages.length);
      await service.compactPreparedForModelInput({ contextTokens, plan: plan!, generateSummary: async input => {
        targets.push(input.targetSummaryTokens);
        expect(input.maxInputTokens + input.maxTokens).toBeLessThanOrEqual(contextTokens);
        return "Verified task context.";
      } });
    }
    expect(targets[0]).toBeLessThan(targets[1]!);
    expect(targets[1]).toBeLessThan(targets[2]!);
    expect(targets[2]).toBe(16000);
    expect(retained[0]).toBeLessThan(retained[1]!);
    expect(retained[1]).toBeLessThan(retained[2]!);
    const plan = service.prepareForModelInput({ messages, contextTokens: 128000, compactionThresholdTokens: 0, retainRecentRatio: 0.16 });
    await service.compactPreparedForModelInput({ contextTokens: 128000, plan: plan!, summaryMaxTokens: 12000,
      generateSummary: async input => { expect(input.targetSummaryTokens).toBe(12000); return "More detailed verified context."; } });
  });
});

function userMessage(id: string, content: string): Record<string, unknown> {
  return {
    role: "user",
    content,
    ncp_message_id: id,
  };
}

function assistantMessage(id: string, content: string): Record<string, unknown> {
  return {
    role: "assistant",
    content,
    ncp_message_id: id,
  };
}

describe("ContextCompactionService model-round retention", () => {
  it("retains a complete recent call/result pair with a bounded snapshot", async () => {
    const service = new ContextCompactionService();
    const messages = [assistantMessage("old", "older evidence ".repeat(2_000)),
      { ...assistantMessage("reply", ""), tool_calls: [{ id: "call-1", function: { name: "exec", arguments: '{"cmd":"migrate"}' } }], ncp_part_start: 0, ncp_part_end: 2 },
      { role: "tool", content: "migration completed", tool_call_id: "call-1", ncp_message_id: "reply", ncp_part_start: 0, ncp_part_end: 2 },
    ];
    const plan = service.prepareForModelInput({ messages, contextTokens: 20_000, compactionThresholdTokens: 0,
      retainLatestMessage: false, retainRecentTokens: 20_000 });
    expect(plan!.retainedMessages.map((message) => message.role)).toEqual(["assistant", "tool"]);
    const result = await service.compactPreparedForModelInput({ contextTokens: 20_000, plan: plan!, generateSummary: async () => "Older work done." });
    expect(result.checkpoint).toMatchObject({ retainedMessagePartStarts: { reply: 0 }, retainedMessagePartEnds: { reply: 2 } });
  });

  it("summarizes an oversized recent round rather than retaining an orphan result", () => {
    const service = new ContextCompactionService();
    const messages = [assistantMessage("old", "older evidence"),
      { ...assistantMessage("reply", ""), tool_calls: [{ id: "call-1" }] },
      { role: "tool", tool_call_id: "call-1", content: "huge ".repeat(20_000) },
    ];
    const plan = service.prepareForModelInput({ messages, contextTokens: 1_000, compactionThresholdTokens: 0,
      retainRecentTokens: 20_000 });
    expect(plan!.retainedMessages).toEqual([]);
    expect(plan!.coveredMessages).toHaveLength(3);
  });

  it("retains a model-round tail by part boundary when rounds share one message id", async () => {
    const service = new ContextCompactionService();
    const messages = [
      { ...assistantMessage("reply", "earlier ".repeat(200)), ncp_part_start: 0 },
      { ...assistantMessage("reply", "final answer"), ncp_part_start: 8 },
    ];
    const plan = service.prepareForModelInput({ messages, contextTokens: 1000, compactionThresholdTokens: 20 });
    const result = await service.compactPreparedForModelInput({
      contextTokens: 1000, plan: plan!, generateSummary: async () => "Earlier work completed.",
    });
    expect(result.checkpoint?.retainedMessagePartStarts).toEqual({ reply: 8 });
  });
});

describe("ContextCompactionService", () => {
  it("keeps the latest raw tail out of the compression source", () => {
    const service = new ContextCompactionService();
    const messages = [
      { role: "system", content: "system prompt" },
      ...Array.from({ length: 12 }, (_, index) => userMessage(`old-${index}`, `old ${index}`)),
      userMessage("current-user", "please continue from here"),
    ];

    const plan = service.prepareForModelInput({
      messages,
      contextTokens: 1_000,
      compactionThresholdTokens: 20,
    });

    expect(plan?.coveredMessages.map((message) => message.ncp_message_id)).not.toContain("current-user");
    expect(plan?.retainedMessages.map((message) => message.ncp_message_id)).toContain("current-user");
    expect(plan?.coveredMessages.map((message) => message.role)).not.toContain("system");
    expect(plan?.messages).toBe(messages);
  });

  it("compacts a short overloaded conversation and covers the previous large reply", () => {
    const service = new ContextCompactionService();
    const messages = [
      { role: "system", content: "context ".repeat(4_000) },
      userMessage("hello", "hello"),
      assistantMessage("intro", "intro"),
      userMessage("write-novel", "write a novel"),
      assistantMessage("large-previous-reply", "chapter ".repeat(3_000)),
      userMessage("current-user", "hello again"),
    ];

    const plan = service.prepareForModelInput({
      messages,
      contextTokens: 10_000,
      compactionThresholdTokens: 8_000,
    });

    expect(plan).not.toBeNull();
    expect(plan?.retainedMessages.map((message) => message.ncp_message_id)).toEqual(["current-user"]);
    expect(plan?.coveredMessages.map((message) => message.ncp_message_id)).toContain("large-previous-reply");
  });

  it("covers the full conversation for a mid-run compaction", () => {
    const service = new ContextCompactionService();
    const messages = [
      { role: "system", content: "system prompt" },
      assistantMessage("active-assistant", "tool result ".repeat(1_000)),
    ];

    const plan = service.prepareForModelInput({
      messages,
      contextTokens: 1_000,
      compactionThresholdTokens: 20,
      retainLatestMessage: false,
    });

    expect(plan?.coveredMessages.map((message) => message.ncp_message_id)).toEqual([
      "active-assistant",
    ]);
    expect(plan?.retainedMessages).toEqual([]);
  });

  it("returns system plus compressed summary and retained tail after compaction", async () => {
    const service = new ContextCompactionService();
    const messages = [
      { role: "system", content: "system prompt" },
      ...Array.from({ length: 12 }, (_, index) => userMessage(`old-${index}`, `old ${index}`)),
      userMessage("current-user", "please continue from here"),
    ];
    const plan = service.prepareForModelInput({
      messages,
      contextTokens: 1_000,
      compactionThresholdTokens: 20,
    });

    const compacted = await service.compactPreparedForModelInput({
      contextTokens: 1_000,
      now: new Date("2026-06-07T00:00:00.000Z"),
      plan: plan!,
      generateSummary: async ({ messages: sourceMessages }) => {
        expect(sourceMessages.map((message) => message.ncp_message_id)).not.toContain("current-user");
        return "# Compressed Working Context\n\nRecent intent: please continue from here.";
      },
    });

    expect(compacted.messages).toEqual([
      { role: "system", content: "system prompt" },
      {
        role: "user",
        content: "# Compressed Working Context\n\nRecent intent: please continue from here.",
      },
      userMessage("current-user", "please continue from here"),
    ]);
    expect(compacted.checkpoint).toMatchObject({
      version: 1,
      status: "compressed",
      coveredUntil: "2026-06-07T00:00:00.000Z",
      retainedMessageIds: ["current-user"],
      summary: "# Compressed Working Context\n\nRecent intent: please continue from here.",
      coveredMessageCount: 12,
      coveredSessionMessageCount: 12,
    });
  });

  it("preserves real user messages alongside the generated summary", async () => {
    const service = new ContextCompactionService();
    const messages = [
      { role: "system", content: "system prompt" },
      userMessage("earlier-user", "keep this exact constraint"),
      assistantMessage("earlier-assistant", "acknowledged ".repeat(100)),
      userMessage("latest-user", "and keep this correction verbatim"),
      assistantMessage("active-assistant", "tool result ".repeat(100)),
    ];
    const plan = service.prepareForModelInput({
      messages,
      contextTokens: 1_000,
      compactionThresholdTokens: 20,
      projectedTokenLimit: 800,
      preservableUserMessageIds: ["earlier-user", "latest-user"],
      retainLatestMessage: false,
    });

    const compacted = await service.compactPreparedForModelInput({
      contextTokens: 1_000,
      now: new Date("2026-08-08T00:00:00.000Z"),
      plan: plan!,
      generateSummary: async () => "# Compressed Working Context\n\nThe task continues.",
    });

    expect(compacted.checkpoint?.preservedUserMessageIds).toEqual([
      "earlier-user",
      "latest-user",
    ]);
    expect(compacted.messages).toEqual([
      { role: "system", content: "system prompt" },
      {
        role: "user",
        content: "# Compressed Working Context\n\nThe task continues.",
      },
      userMessage("earlier-user", "keep this exact constraint"),
      userMessage("latest-user", "and keep this correction verbatim"),
    ]);
  });

  it("selects newest user messages first and truncates the oldest selected boundary", async () => {
    const service = new ContextCompactionService();
    const messages = [
      { role: "system", content: "system" },
      userMessage("oldest-user", `OLDEST_HEAD ${"x".repeat(3_000)} OLDEST_TAIL`),
      assistantMessage("assistant", "ack"),
      userMessage("newest-user", "NEWEST_EXACT_CONSTRAINT"),
    ];
    const plan = service.prepareForModelInput({
      messages,
      contextTokens: 1_000,
      compactionThresholdTokens: 20,
      projectedTokenLimit: 380,
      preservableUserMessageIds: ["oldest-user", "newest-user"],
      retainLatestMessage: false,
    });

    const compacted = await service.compactPreparedForModelInput({
      contextTokens: 1_000,
      now: new Date("2026-08-08T00:00:00.000Z"),
      plan: plan!,
      generateSummary: async () => "SUMMARY",
    });

    expect(compacted.checkpoint?.preservedUserMessageIds).toEqual([
      "oldest-user",
      "newest-user",
    ]);
    expect(compacted.checkpoint?.truncatedPreservedUserMessage).toMatchObject({
      messageId: "oldest-user",
      text: expect.stringContaining("tokens truncated"),
    });
    expect(compacted.checkpoint?.truncatedPreservedUserMessage?.text).toContain("OLDEST_HEAD");
    expect(compacted.checkpoint?.truncatedPreservedUserMessage?.text).toContain("OLDEST_TAIL");
    expect(compacted.messages.at(-1)).toEqual(
      userMessage("newest-user", "NEWEST_EXACT_CONSTRAINT"),
    );
    expect(compacted.checkpoint?.projectedEstimatedTokens).toBeLessThanOrEqual(380);
  });

  it("caps preserved user history at the Codex-aligned 20K token budget", async () => {
    const service = new ContextCompactionService();
    const messages = [
      { role: "system", content: "system" },
      userMessage("oversized-user", `USER_HEAD ${"x".repeat(100_000)} USER_TAIL`),
      assistantMessage("assistant", "ack"),
    ];
    const plan = service.prepareForModelInput({
      messages,
      contextTokens: 100_000,
      compactionThresholdTokens: 20,
      projectedTokenLimit: 80_000,
      preservableUserMessageIds: ["oversized-user"],
      retainLatestMessage: false,
    });

    const compacted = await service.compactPreparedForModelInput({
      contextTokens: 100_000,
      now: new Date("2026-08-08T00:00:00.000Z"),
      plan: plan!,
      generateSummary: async () => "SUMMARY",
    });

    expect(compacted.checkpoint?.preservedUserMessageIds).toEqual(["oversized-user"]);
    expect(compacted.checkpoint?.truncatedPreservedUserMessage?.text).toContain(
      "tokens truncated",
    );
    expect(compacted.checkpoint?.projectedEstimatedTokens).toBeGreaterThan(19_000);
    expect(compacted.checkpoint?.projectedEstimatedTokens).toBeLessThanOrEqual(20_050);
  });

  it("uses the full summary completion headroom for reasoning providers", async () => {
    const service = new ContextCompactionService();
    const plan = service.prepareForModelInput({
      messages: [
        { role: "system", content: "system" },
        assistantMessage("covered-assistant", "tool result ".repeat(12_000)),
      ],
      contextTokens: 35_000,
      compactionThresholdTokens: 20,
      fixedInputTokens: 25_802,
      projectedTokenLimit: 28_000,
      retainLatestMessage: false,
    });

    await service.compactPreparedForModelInput({
      contextTokens: 35_000,
      plan: plan!,
      generateSummary: async ({ maxInputTokens, maxTokens, targetSummaryTokens }) => {
        expect(targetSummaryTokens).toBeGreaterThanOrEqual(256);
        expect(maxTokens).toBeLessThan(targetSummaryTokens + 512);
        expect(maxInputTokens + maxTokens).toBe(35_000);
        return "# Compressed Working Context\n\n## Continuation Contract\nContinue.";
      },
    });
  });

});

describe("ContextCompactionService final-fit failures", () => {
  it("fails before summary generation when fixed input leaves no usable summary budget", async () => {
    const service = new ContextCompactionService();
    const plan = service.prepareForModelInput({
      messages: [
        { role: "system", content: "system" },
        userMessage("old-user", "old request ".repeat(100)),
        userMessage("current-user", "continue"),
      ],
      contextTokens: 1_000,
      compactionThresholdTokens: 20,
      fixedInputTokens: 700,
      projectedTokenLimit: 800,
    });
    const generateSummary = vi.fn(async () => "SUMMARY");

    await expect(service.compactPreparedForModelInput({
      contextTokens: 1_000,
      plan: plan!,
      generateSummary,
    })).rejects.toThrow("cannot fit a usable summary");
    expect(generateSummary).not.toHaveBeenCalled();
  });

  it("rejects an oversized generated summary before installing a checkpoint", async () => {
    const service = new ContextCompactionService();
    const plan = service.prepareForModelInput({
      messages: [
        { role: "system", content: "system" },
        userMessage("old-user", "old request ".repeat(100)),
        userMessage("current-user", "continue"),
      ],
      contextTokens: 1_000,
      compactionThresholdTokens: 20,
      projectedTokenLimit: 600,
    });

    await expect(service.compactPreparedForModelInput({
      contextTokens: 1_000,
      plan: plan!,
      generateSummary: async ({ maxTokens }) => {
        expect(maxTokens).toBeLessThan(600);
        return "oversized ".repeat(1_000);
      },
    })).rejects.toThrow("exceeds its target budget");
  });
});
