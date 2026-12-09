import { describe, expect, it, vi } from "vitest";
import { ConfigSchema, CONTEXT_COMPACTION_INSTRUCTIONS_KEY as KEY } from "@nextclaw/core";
import { SessionContextCompactionManager } from "@kernel/managers/session-context-compaction.manager.js";

function harness() {
  const config = ConfigSchema.parse({});
  const sessions = new Map([
    ["one", { agentRuntimeId: "native", metadata: { unrelated: "keep" } as Record<string, unknown> }],
    ["two", { agentRuntimeId: "native", metadata: {} as Record<string, unknown> }],
    ["codex", { agentRuntimeId: "codex", metadata: { agentRuntimeId: "codex" } as Record<string, unknown> }],
  ]);
  const patchRawConfig = vi.fn(async ({ raw, baseHash }: { raw: string; baseHash?: string }) => {
    expect(baseHash).toBe("fixture-hash");
    config.contextCompaction = { ...config.contextCompaction, ...JSON.parse(raw).contextCompaction };
    return { ok: true };
  });
  const sessionManager = {
    getSession: async (id: string) => sessions.get(id) ?? null,
    updateSessionMetadata: async (id: string, patch: Record<string, unknown>) => {
      const session = sessions.get(id);
      if (!session) return false;
      Object.assign(session.metadata, patch);
      return true;
    },
  };
  const manager = new SessionContextCompactionManager({} as never, {} as never, sessionManager as never, {} as never, { config, getConfigSnapshot: () => ({ hash: "fixture-hash" }), patchRawConfig });
  return { manager, config, sessions, patchRawConfig };
}

describe("compaction preference ownership", () => {
  it("isolates sessions, distinguishes empty from inherited, and resets without losing other metadata", async () => {
    const { manager, sessions } = harness();
    await manager.setSettings({ instructions: "Global focus", timeoutSeconds: 600 });
    expect((await manager.getSettings("one")).settings.instructions).toBe("Global focus");
    await manager.setSettings({ instructions: "" }, "one");
    expect(await manager.getSettings("one")).toMatchObject({ instructionsSource: "session", settings: { instructions: "", timeoutSeconds: 600 } });
    expect((await manager.getSettings("two")).settings.instructions).toBe("Global focus");
    await manager.resetSettings("one");
    expect(sessions.get("one")?.metadata).toEqual({ unrelated: "keep", [KEY]: null });
    expect((await manager.getSettings("one")).instructionsSource).toBe("global");
    await manager.setSettings({ summaryMaxTokens: 12000 });
    await manager.resetSettings();
    expect((await manager.getSettings()).settings).toEqual(ConfigSchema.parse({}).contextCompaction);
  });

  it("rejects unsupported runtimes, unknown sessions and non-instruction session overrides", async () => {
    const { manager, patchRawConfig } = harness();
    expect((await manager.getSettings("codex")).supported).toBe(false);
    await expect(manager.setSettings({ instructions: "focus" }, "codex")).rejects.toMatchObject({ code: "CONTEXT_COMPACTION_UNSUPPORTED" });
    await expect(manager.resetSettings("missing")).rejects.toMatchObject({ code: "SESSION_NOT_FOUND" });
    await expect(manager.setSettings({ timeoutSeconds: 600 }, "one")).rejects.toMatchObject({ code: "INVALID_COMPACTION_SETTINGS" });
    await expect(manager.setSettings({ retainRecentRatio: 1 })).rejects.toMatchObject({ code: "INVALID_COMPACTION_SETTINGS" });
    expect(patchRawConfig).not.toHaveBeenCalled();
  });
});
