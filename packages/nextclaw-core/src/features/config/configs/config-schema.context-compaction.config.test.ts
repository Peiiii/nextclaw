import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ConfigSchema, ContextCompactionSettingsSchema } from "./config-schema.config.js";
import { loadConfig, saveConfig } from "@core/features/config/utils/config-loader.utils.js";

describe("persistent compaction settings", () => {
  it("upgrades missing settings and retains explicit preferences across a disk round trip", () => {
    const directory = mkdtempSync(join(tmpdir(), "compaction-settings-"));
    try {
      const config = ConfigSchema.parse({ contextCompaction: { timeoutSeconds: 600, summaryMaxTokens: 12000, instructions: "Keep failed experiments" } });
      const path = join(directory, "config.json");
      saveConfig(config, path);
      expect(loadConfig(path).contextCompaction).toEqual(config.contextCompaction);
      expect(ConfigSchema.parse({}).contextCompaction).toEqual({ timeoutSeconds: 300, retainRecentRatio: 0.16, summaryMaxTokens: null, instructions: "" });
    } finally { rmSync(directory, { recursive: true, force: true }); }
  });

  it.each([{ timeoutSeconds: 0 }, { timeoutSeconds: 2147484 }, { retainRecentRatio: 0.36 }, { summaryMaxTokens: 255 }, { unknown: true }])("rejects invalid settings %j", input => {
    expect(ContextCompactionSettingsSchema.safeParse(input).success).toBe(false);
  });
});
