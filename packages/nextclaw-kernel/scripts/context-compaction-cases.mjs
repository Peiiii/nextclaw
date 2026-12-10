import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const option = name => { const index = args.indexOf(name); return index < 0 ? undefined : args[index + 1]; };
const caseId = option("--case") ?? "CC-001";
const workspace = fileURLToPath(new URL("../../..", import.meta.url));
const installed = option("--installed-root");
const candidateRequire = installed ? createRequire(join(resolve(installed), "node_modules/nextclaw/package.json")) : null;
const load = (name, entry) => import(pathToFileURL(candidateRequire ? candidateRequire.resolve(name) : join(workspace, entry)).href);
const versionPath = installed ? join(resolve(installed), "node_modules/nextclaw/package.json") : join(workspace, "packages/nextclaw/package.json");
const version = JSON.parse(await readFile(versionPath, "utf8")).version;

async function sourceCap() {
  const { ContextCompactionPreflightService } = await load("@nextclaw/kernel", "packages/nextclaw-kernel/dist/index.js");
  const calls = [];
  const service = new ContextCompactionPreflightService({ resolveAgentProfileForRun: () => ({ contextTokens: 240000, reservedContextTokens: 50000 }) }, {
    chat: async input => {
      calls.push({ serializedRequestChars: JSON.stringify(input.messages).length, requestedOutputTokens: input.maxTokens });
      return { content: "Verified earlier work is complete. Continue the pending report without repeating completed actions.", finishReason: "stop", usage: {} };
    },
  });
  const sessionMessages = Array.from({ length: 200 }, (_, index) => ({ id: `case-${index}`, sessionId: "source-case",
    role: index === 199 ? "user" : "assistant", status: "final", timestamp: new Date(Date.UTC(2026, 11, 9, 0, index)).toISOString(),
    parts: [{ type: "text", text: index === 199 ? "Continue the verified report." : "Diagnostic evidence and verified execution result. ".repeat(70) }] }));
  const input = { sessionId: "source-case", model: "fixture", inputMessages: [], sessionMessages, requestMetadata: {}, storedMetadata: {} };
  const pending = service.begin(input).pendingCompaction;
  assert(pending, "The unchanged fixture must reach automatic compaction");
  const finished = await service.finish(pending);
  const checkpoint = finished.timelineMessage?.metadata?.checkpoint;
  return { input: { contextTokens: 240000, reservedContextTokens: 50000, workingMessages: 200 }, calls,
    actual: { status: checkpoint?.status, sourceTruncated: checkpoint?.summaryDiagnostics?.sourceTruncated,
      covered: checkpoint?.coveredSessionMessageCount, failure: checkpoint?.failure },
    passed: checkpoint?.status === "compressed" && checkpoint.coveredSessionMessageCount > 0 && checkpoint.summaryDiagnostics?.sourceTruncated === false };
}

async function createDelayedProvider() {
  const provider = createServer((request, reply) => {
    request.resume();
    const timer = setTimeout(() => {
      reply.writeHead(200, { "Content-Type": "application/json" });
      reply.end(JSON.stringify({ id: "fixture", object: "chat.completion", model: "fixture", choices: [{ index: 0,
        message: { role: "assistant", content: "Verified work is complete. The next report remains pending." }, finish_reason: "stop" }],
        usage: { prompt_tokens: 100, completion_tokens: 20, total_tokens: 120 } }));
    }, 35000);
    reply.on("close", () => clearTimeout(timer));
  });
  await new Promise(resolve => provider.listen(0, "127.0.0.1", resolve));
  return provider;
}

async function seedHistory(kernel, NcpEventType, sessionId) {
  await kernel.sessionManager.createAgentRunSession({ sessionId, agentRuntimeId: "native", model: "openai/fixture" });
  for (let index = 0; index < 12; index++) await kernel.sessionManager.persistSessionEvent({ type: NcpEventType.MessageSent,
    payload: { sessionId, message: { id: `case-${index}`, sessionId, role: index === 11 ? "user" : "assistant", status: "final",
      timestamp: new Date(Date.UTC(2026, 11, 9, 0, index)).toISOString(), parts: [{ type: "text", text: "Verified fixture observations. ".repeat(100) }] } } });
}

async function observeClient(client, sessionId, completed, kernel) {
  const started = Date.now();
  let accepted;
  let clientError;
  try { accepted = await client.sessions.requestContextCompaction(sessionId); }
  catch (error) { clientError = error.message; }
  const requestElapsedMs = Date.now() - started;
  await completed;
  const record = await kernel.sessionManager.getSessionRecord(sessionId);
  const checkpoint = record.messages.map(message => message.metadata?.checkpoint).filter(Boolean).at(-1);
  return { actual: { accepted, clientError, requestElapsedMs, checkpoint: checkpoint?.status, elapsedMs: Date.now() - started },
    passed: !clientError && accepted?.compacted === false && requestElapsedMs < 30000 && checkpoint?.status === "compressed" };
}

async function closeServer(server) {
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}

async function clientTimeout() {
  const [{ ConfigSchema, saveConfig }, { createNextclawApplication }, { createUiRouter }, { NcpEventType }, { eventKeys }] = await Promise.all([
    load("@nextclaw/core", "packages/nextclaw-core/dist/index.js"), load("@nextclaw/harness", "packages/nextclaw-harness/dist/app/node/index.js"),
    load("@nextclaw/server", "packages/nextclaw-server/dist/index.js"), load("@nextclaw/ncp", "packages/ncp-packages/nextclaw-ncp/dist/index.js"),
    load("@nextclaw/shared", "packages/nextclaw-shared/dist/index.js"),
  ]);
  // The same current SDK, 30s limit and request are used against both candidate backends.
  const { NextClawClient } = await import(pathToFileURL(join(workspace, "packages/nextclaw-client-sdk/dist/index.js")).href);
  const serverRequire = createRequire(candidateRequire ? candidateRequire.resolve("@nextclaw/server") : join(workspace, "packages/nextclaw-server/package.json"));
  const { serve } = await import(pathToFileURL(serverRequire.resolve("@hono/node-server")).href);
  const home = await mkdtemp(join(tmpdir(), "nextclaw-case-003-"));
  process.env.NEXTCLAW_HOME = home;
  const provider = await createDelayedProvider();
  const address = provider.address();
  assert(address && typeof address !== "string");
  const configPath = join(home, "config.json");
  saveConfig(ConfigSchema.parse({ agents: { defaults: { model: "openai/fixture", contextTokens: 240000, reservedContextTokens: 50000, workspace: join(home, "workspace") } },
    providers: { openai: { apiKey: "local-fixture", apiBase: `http://127.0.0.1:${address.port}/v1`, wireApi: "chat" } }, productAnalytics: { enabled: false } }), configPath);
  const { kernel, harness } = await createNextclawApplication({ homeDir: home, configPath, sessionSearchEnabled: false, sessionTitleEnabled: false });
  let httpServer;
  let timeout;
  let unsubscribe;
  try {
    const sessionId = "client-timeout-case";
    await seedHistory(kernel, NcpEventType, sessionId);
    const completed = new Promise((resolve, reject) => {
      unsubscribe = kernel.eventBus.on(eventKeys.ncpEvent, event => {
        if (event.type === NcpEventType.MessageSent && event.payload.sessionId === sessionId
          && event.payload.message.metadata?.checkpoint?.status === "compressed") resolve();
      });
      timeout = setTimeout(() => reject(new Error("No completed checkpoint within 45s")), 45000);
    });
    const router = createUiRouter({ kernel, configPath, appEventBus: kernel.eventBus });
    httpServer = await new Promise(resolve => { const server = serve({ fetch: router.fetch, port: 0, hostname: "127.0.0.1" }, () => resolve(server)); });
    const apiAddress = httpServer.address();
    assert(apiAddress && typeof apiAddress !== "string");
    const client = new NextClawClient({ baseUrl: `http://127.0.0.1:${apiAddress.port}`, requestTimeoutMs: 30000 });
    return { input: { clientTimeoutMs: 30000, providerDelayMs: 35000, home },
      ...await observeClient(client, sessionId, completed, kernel) };
  } finally {
    clearTimeout(timeout); unsubscribe?.();
    if (httpServer) await closeServer(httpServer);
    await harness.dispose(); await closeServer(provider);
  }
}

const started = Date.now();
const result = caseId === "CC-001" ? await sourceCap() : caseId === "CC-003" ? await clientTimeout() : (() => { throw new Error(`Unknown case: ${caseId}`); })();
const receipt = { caseId, fixtureRevision: 1, version, candidate: installed ? resolve(installed) : workspace, node: process.version,
  platform: process.platform, elapsedMs: Date.now() - started, ...result };
if (option("--output")) await writeFile(resolve(option("--output")), JSON.stringify(receipt, null, 2));
console.log(JSON.stringify(receipt));
if (!result.passed) process.exitCode = 1;
