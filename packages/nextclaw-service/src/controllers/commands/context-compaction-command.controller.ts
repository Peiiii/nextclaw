import type { createNextclawApplication } from "@nextclaw/harness";

export type ContextCompactionCommandOptions = {
  session?: string;
  timeoutSeconds?: string;
  retainRecentRatio?: string;
  summaryMaxTokens?: string;
  instructions?: string;
  json?: boolean;
};

export class ContextCompactionCommands {
  constructor(private readonly createKernel: typeof createNextclawApplication) {}

  execute = async (action: "get" | "set" | "reset", options: ContextCompactionCommandOptions) => {
    const { session, timeoutSeconds, retainRecentRatio, summaryMaxTokens, instructions } = options;
    const patch: Record<string, unknown> = {};
    if (timeoutSeconds !== undefined) patch.timeoutSeconds = Number(timeoutSeconds);
    if (retainRecentRatio !== undefined) patch.retainRecentRatio = Number(retainRecentRatio);
    if (summaryMaxTokens !== undefined) patch.summaryMaxTokens = summaryMaxTokens === "auto" ? null : Number(summaryMaxTokens);
    if (instructions !== undefined) patch.instructions = instructions;
    if (session !== undefined && !session.trim()) throw new Error("session must not be empty");
    if (action === "set" && !Object.keys(patch).length) throw new Error("Provide at least one compaction setting.");
    const { kernel, harness } = await this.createKernel();
    try {
      const owner = kernel.sessionContextCompactionManager;
      const view = action === "get" ? await owner.getSettings(session)
        : action === "reset" ? await owner.resetSettings(session)
          : await owner.setSettings(patch, session);
      console.log(JSON.stringify(view, null, 2));
    } finally {
      await harness.dispose();
    }
  };
}
