import type { Command } from "commander";
import type { NextclawServiceRuntime } from "@nextclaw/service";

export function registerContextCompactionCommands(program: Command, runtime: NextclawServiceRuntime): void {
  const settings = program.command("context-compaction").description("Manage Native context compaction")
    .command("settings").description("Read and persist compaction preferences");
  for (const action of ["get", "set", "reset"] as const) {
    const command = settings.command(action)
      .description(`${action} global settings or a session's additional instructions`)
      .option("--session <id>", "Target one session (instructions only)")
      .option("--json", "Output JSON", false);
    if (action === "set") command
      .option("--timeout-seconds <seconds>", "Summary deadline, including request retries")
      .option("--retain-recent-ratio <ratio>", "Recent raw context share (0 to 0.35)")
      .option("--summary-max-tokens <tokens|auto>", "Visible summary limit, or auto")
      .option("--instructions <text>", "Additional summary focus; empty text disables extra focus");
    command.action((options) => runtime.commands.contextCompaction.execute(action, options));
  }
}
