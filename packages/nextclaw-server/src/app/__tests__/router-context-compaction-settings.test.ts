import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { ConfigSchema, saveConfig } from "@nextclaw/core";
import { EventBus } from "@nextclaw/shared";
import { SessionContextCompactionManager } from "@nextclaw/kernel";
import { createUiRouter } from "@nextclaw-server/app/router.js";
import { createRouterTestKernel } from "@nextclaw-server/app/tests/router-test-kernel.js";

const directories: string[] = [];
afterEach(() => directories.splice(0).forEach(path => rmSync(path, { recursive: true, force: true })));

function app() {
  const path = mkdtempSync(join(tmpdir(), "compaction-settings-http-"));
  directories.push(path);
  const configPath = join(path, "config.json");
  const config = ConfigSchema.parse({});
  saveConfig(config, configPath);
  const metadata: Record<string, unknown> = { unrelated: "preserved" };
  const manager = new SessionContextCompactionManager({} as never, {} as never, {
    getSession: async (id: string) => id === "one" ? { agentRuntimeId: "native", metadata } : null,
    updateSessionMetadata: async (_id: string, patch: Record<string, unknown>) => { Object.assign(metadata, patch); return true; },
  } as never, {} as never, {
    config,
    getConfigSnapshot: () => ({ hash: "http-fixture" }),
    patchRawConfig: async ({ raw }) => {
      Object.assign(config.contextCompaction, JSON.parse(raw).contextCompaction);
      saveConfig(config, configPath);
      return { ok: true };
    },
  });
  return createUiRouter({ appEventBus: new EventBus(), configPath, kernel: createRouterTestKernel({ sessionContextCompactionManager: manager }) });
}

describe("assembled compaction settings HTTP boundary", () => {
  it("saves global and session preferences, clears inheritance and reports validation errors", async () => {
    const router = app();
    const url = "http://localhost/api/context-compaction/settings";
    const put = (path: string, data: unknown) => router.request(path, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    expect(await (await router.request(url)).json()).toMatchObject({ ok: true, data: { settings: { timeoutSeconds: 300, summaryMaxTokens: null }, instructionsSource: "global" } });
    expect(await (await put(url, { timeoutSeconds: 600, instructions: "Global focus" })).json()).toMatchObject({ ok: true, data: { settings: { timeoutSeconds: 600 } } });
    expect(await (await put(`${url}?sessionId=one`, { instructions: "" })).json()).toMatchObject({ ok: true, data: { instructionsSource: "session", settings: { instructions: "" } } });
    expect(await (await router.request(`${url}?sessionId=one`, { method: "DELETE" })).json()).toMatchObject({ ok: true, data: { instructionsSource: "global", settings: { instructions: "Global focus" } } });
    const invalid = await put(`${url}?sessionId=one`, { timeoutSeconds: 20 });
    expect(invalid.status).toBe(400);
    expect(await invalid.json()).toMatchObject({ ok: false, error: { code: "INVALID_COMPACTION_SETTINGS" } });
    expect((await router.request(`${url}?sessionId=missing`)).status).toBe(404);
    expect((await router.request(`${url}?sessionId=`)).status).toBe(400);
  });
});
