import type { Context } from "hono";
import { isSessionContextCompactionError } from "@nextclaw/kernel";
import type { UiRouterOptions } from "@nextclaw-server/app/types/router-options.types.js";
import { err, ok, readJson } from "@nextclaw-server/shared/utils/http-response.utils.js";

export class ContextCompactionSettingsController {
  constructor(private readonly options: UiRouterOptions) {}

  get = (c: Context) => this.handle(c, "get");
  set = (c: Context) => this.handle(c, "set");
  reset = (c: Context) => this.handle(c, "reset");

  private handle = async (c: Context, action: "get" | "set" | "reset") => {
    const sessionId = c.req.query("sessionId");
    if (sessionId !== undefined && !sessionId.trim()) return c.json(err("INVALID_BODY", "sessionId must not be empty"), 400);
    const manager = this.options.kernel.sessionContextCompactionManager;
    try {
      if (action === "get") return c.json(ok(await manager.getSettings(sessionId)));
      if (action === "reset") return c.json(ok(await manager.resetSettings(sessionId)));
      const body = await readJson<unknown>(c.req.raw);
      if (!body.ok) return c.json(err("INVALID_BODY", "Expected a JSON settings object"), 400);
      return c.json(ok(await manager.setSettings(body.data, sessionId)));
    } catch (error) {
      if (!isSessionContextCompactionError(error)) throw error;
      const status = error.code === "SESSION_NOT_FOUND" ? 404 : error.code === "INVALID_COMPACTION_SETTINGS" ? 400 : 409;
      return c.json(err(error.code, error.message), status);
    }
  };
}
