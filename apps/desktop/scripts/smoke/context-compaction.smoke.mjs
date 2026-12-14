#!/usr/bin/env node
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { chmod, mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const option = name => { const index = args.indexOf(name); return index < 0 ? undefined : args[index + 1]; };
const workspace = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const artifacts = option("--artifact-dir") ? resolve(option("--artifact-dir")) : await mkdtemp(join(tmpdir(), "nextclaw-compaction-smoke-"));
await mkdir(artifacts, { recursive: true });
const home = await mkdtemp(join(artifacts, "home-"));
process.env.NEXTCLAW_HOME = home;
const fixtureRequire = createRequire(option("--fixture-install")
  ? join(resolve(option("--fixture-install")), "node_modules/nextclaw/package.json")
  : join(workspace, "packages/nextclaw-service/package.json"));
const load = name => import(pathToFileURL(fixtureRequire.resolve(name)).href);
const sessionId = "compaction-busy-case";
const rejectedSessionId = "compaction-rejected-case";
const sourceSessionId = "compaction-source-case";
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function resolveRuntimeEntry() {
  if (option("--runtime-entry")) return resolve(option("--runtime-entry"));
  const version = JSON.parse(await readFile(join(workspace, "packages/nextclaw/package.json"), "utf8")).version;
  const bundle = option("--bundle") ?? (option("--bundle-dir") ? join(resolve(option("--bundle-dir")), `nextclaw-bundle-${process.platform}-${process.arch}-${version}.zip`) : null);
  if (!bundle) throw new Error("Pass --runtime-entry, --bundle, or --bundle-dir for the actual packaged runtime.");
  const JSZip = createRequire(join(workspace, "apps/desktop/package.json"))("jszip");
  const archive = await JSZip.loadAsync(await readFile(resolve(bundle)));
  const output = resolve(artifacts, "unpacked");
  for (const entry of Object.values(archive.files)) {
    const target = resolve(output, entry.name);
    if (!target.startsWith(output + sep)) throw new Error("Bundle entry escapes the extraction directory.");
    if (entry.dir) { await mkdir(target, { recursive: true }); continue; }
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, await entry.async("nodebuffer"));
    if (process.platform !== "win32" && typeof entry.unixPermissions === "number") await chmod(target, entry.unixPermissions & 0o777);
  }
  return join(output, "bundle/runtime/dist/cli/app/index.js");
}

function replyChat(response, content, stream, toolCall) {
  response.writeHead(200, { "Content-Type": stream ? "text/event-stream" : "application/json" });
  const message = { role: "assistant", ...(toolCall ? { tool_calls: [toolCall] } : { content }) };
  const choice = { index: 0, [stream ? "delta" : "message"]: message, finish_reason: toolCall ? "tool_calls" : "stop" };
  const payload = { id: "fixture", object: stream ? "chat.completion.chunk" : "chat.completion", model: "fixture", choices: [choice], usage: { prompt_tokens: 100, completion_tokens: 20, total_tokens: 120 } };
  response.end(stream ? `data: ${JSON.stringify(payload)}\n\ndata: [DONE]\n\n` : JSON.stringify(payload));
}

function observeSummarySource(input) {
  const content = input.messages.find(message => message.role === "user")?.content ?? "";
  const marker = "Messages JSON:\n";
  const source = content.slice(content.indexOf(marker) + marker.length);
  let records; try { records = JSON.parse(source); } catch { return null; }
  const fixture = records.filter(record => record.ncp_message_id?.startsWith(sourceSessionId + "-"));
  const expected = "Diagnostic evidence and verified execution result. ".repeat(70);
  return { serializedSourceChars: source.length, fixtureRecords: fixture.length,
    completeFixtureRecords: fixture.filter(record => JSON.stringify(record).includes(expected)).length };
}

async function createProvider() {
  let entered;
  const state = { entered: new Promise(resolve => { entered = resolve; }), release: () => {}, rounds: 0, summaries: 0, summaryInputs: [], rejection: null, toolReply: false };
  const server = createServer(async (request, response) => {
    if (request.method !== "POST") { response.writeHead(200, { "Content-Type": "application/json" }); response.end(JSON.stringify({ data: [{ id: "fixture", object: "model" }] })); return; }
    let raw = ""; for await (const chunk of request) raw += chunk;
    const input = JSON.parse(raw);
    state.toolReply ||= input.messages.some(message => message.role === "tool");
    if (!input.stream) {
      const summary = JSON.stringify(input.messages).includes("Summarize facts as Markdown");
      if (summary) { state.summaries++; state.summaryInputs.push(observeSummarySource(input)); }
      if (summary && state.rejection) {
        response.writeHead(state.rejection === "rate-limit" ? 429 : 400, { "Content-Type": "application/json" });
        response.end(JSON.stringify({ error: { code: state.rejection === "rate-limit" ? "rate_limit_exceeded" : "content_filter", message: state.rejection === "rate-limit" ? "Channel rate limit reached for model" : "The request contains sensitive content. Please modify your input and try again." } })); return;
      }
      replyChat(response, "Verified earlier work is complete. Continue the pending report without repeating completed actions.", false); return;
    }
    if (++state.rounds > 1) { replyChat(response, "Verified report complete.", true); return; }
    const held = new Promise(resolve => { state.release = resolve; }); entered(); await held;
    const script = `require('node:fs').appendFileSync(${JSON.stringify(join(home, "tool-entered"))},'1');setTimeout(()=>{},12000)`;
    const encoded = Buffer.from(script).toString("base64");
    // The fixture tool uses the CI Node command so the same command works in
    // cmd.exe and PowerShell; the packaged runtime itself runs in Electron.
    const command = `node -e "eval(Buffer.from('${encoded}','base64').toString())"`;
    replyChat(response, null, true, { index: 0, id: "fixture-exec", type: "function", function: { name: "exec", arguments: JSON.stringify({ command }) } });
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  return { server, state, rejectSummaries: rejection => { state.rejection = rejection; }, url: `http://127.0.0.1:${server.address().port}/v1` };
}

async function seedSession(kernel, NcpEventType, buildCheckpoint, id, withCheckpoint, count = 12) {
  await kernel.sessionManager.createAgentRunSession({ sessionId: id, agentRuntimeId: "native", model: "openai/fixture" });
  const messages = Array.from({ length: count }, (_, index) => ({ id: `${id}-${index}`, sessionId: id, role: index === count - 1 ? "user" : "assistant", status: "final",
    timestamp: new Date(Date.UTC(2026, 11, 9, 0, index)).toISOString(), parts: [{ type: "text", text: "Diagnostic evidence and verified execution result. ".repeat(count === 200 ? 70 : 100) }] }));
  for (const message of messages) await kernel.sessionManager.persistSessionEvent({ type: NcpEventType.MessageSent, payload: { sessionId: id, message } });
  if (withCheckpoint) await kernel.sessionManager.persistSessionEvent({ type: NcpEventType.MessageSent, payload: { sessionId: id, message: buildCheckpoint({ sessionId: id, messageId: "known-good-context", checkpoint: {
    version: 1, id: "known-good", status: "compressed", summary: "Keep this previously verified checkpoint.", coveredUntil: messages[3].timestamp,
    coveredMessageCount: 4, coveredSessionMessageCount: 4, originalEstimatedTokens: 100, projectedEstimatedTokens: 20,
    createdAt: "2026-12-09T00:04:00.000Z", updatedAt: "2026-12-09T00:04:00.000Z",
  } }) } });
}

async function prepareFixture(provider) {
  const [{ ConfigSchema, saveConfig }, { createNextclawApplication }, { NcpEventType }, { buildContextCompactionTimelineNcpMessage }] = await Promise.all([
    load("@nextclaw/core"), load("@nextclaw/harness"), load("@nextclaw/ncp"), load("@nextclaw/kernel"),
  ]);
  const configPath = join(home, "config.json");
  saveConfig(ConfigSchema.parse({ agents: { defaults: { model: "openai/fixture", contextTokens: 240000, reservedContextTokens: 50000, workspace: join(home, "workspace") } },
    providers: { openai: { apiKey: "local-fixture", apiBase: provider.url, wireApi: "chat", models: ["fixture"] } }, productAnalytics: { enabled: false } }), configPath);
  const { kernel, harness } = await createNextclawApplication({ homeDir: home, configPath, sessionSearchEnabled: false, sessionTitleEnabled: false });
  try {
    await seedSession(kernel, NcpEventType, buildContextCompactionTimelineNcpMessage, sessionId, false);
    await seedSession(kernel, NcpEventType, buildContextCompactionTimelineNcpMessage, rejectedSessionId, true);
    await seedSession(kernel, NcpEventType, buildContextCompactionTimelineNcpMessage, sourceSessionId, false, 200);
  }
  finally { await harness.dispose(); }
}

async function startRuntime(entry) {
  const picker = createServer(); await new Promise(resolve => picker.listen(0, "127.0.0.1", resolve));
  const port = picker.address().port; await new Promise(resolve => picker.close(resolve));
  const logs = [];
  const child = spawn(process.execPath, [entry, "serve", "--ui-port", String(port)], { env: { ...process.env, NEXTCLAW_HOME: home, ELECTRON_RUN_AS_NODE: "1", NEXTCLAW_DISABLE_UPDATE_CHECK: "1" }, stdio: ["ignore", "pipe", "pipe"] });
  for (const stream of [child.stdout, child.stderr]) stream.on("data", chunk => logs.push(String(chunk)));
  const call = async (path, body) => {
    const response = await fetch(`http://127.0.0.1:${port}${path}`, { ...(body === undefined ? {} : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }), signal: globalThis.AbortSignal.timeout(15000) });
    const raw = await response.text(); let json; try { json = JSON.parse(raw); } catch { /* Keep the actual non-JSON response. */ }
    return { status: response.status, contentType: response.headers.get("content-type"), body: raw, json };
  };
  return { child, logs, call };
}

async function until(runtime, read, predicate, timeout = 60000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (runtime.child.exitCode !== null) throw new Error(`Runtime exited ${runtime.child.exitCode}`);
    try { const result = await read(); if (predicate(result)) return result; } catch (error) { if (runtime.child.exitCode !== null) throw error; }
    await delay(150);
  }
  throw new Error(`Runtime condition timed out after ${timeout}ms`);
}

async function checkRejections(runtime, provider) {
  const results = [];
  for (const rejection of ["rate-limit", "sensitive-content"]) {
    provider.rejectSummaries(rejection);
    const before = provider.state.summaries;
    const earlier = (await runtime.call(`/api/ncp/sessions/${rejectedSessionId}/messages?limit=100`)).json?.data?.messages ?? [];
    const originalParts = new Map(earlier.filter(message => message.id?.startsWith(rejectedSessionId + "-")).map(message => [message.id, JSON.stringify(message.parts)]));
    const response = await runtime.call(`/api/ncp/sessions/${rejectedSessionId}/context/compact`, {});
    const messages = (await runtime.call(`/api/ncp/sessions/${rejectedSessionId}/messages?limit=100`)).json?.data?.messages ?? [];
    results.push({ rejection, status: response.status, code: response.json?.error?.code, message: response.json?.error?.message,
      // The published adapter already makes up to nine HTTP attempts for 429;
      // that is distinct from repeating or shrinking a compaction operation.
      upstreamHttpAttempts: provider.state.summaries - before, baselineHttpAttemptLimit: rejection === "rate-limit" ? 9 : 1,
      failedCheckpointsAdded: messages.filter(message => message.metadata?.checkpoint?.status === "failed").length - earlier.filter(message => message.metadata?.checkpoint?.status === "failed").length,
      oldCheckpointPreserved: messages.some(message => message.metadata?.checkpoint?.id === "known-good" && message.metadata.checkpoint.status === "compressed"),
      rawHistoryPreserved: originalParts.size === 12 && messages.filter(message => message.id?.startsWith(rejectedSessionId + "-")).length === 12
        && messages.filter(message => message.id?.startsWith(rejectedSessionId + "-")).every(message => JSON.stringify(message.parts) === originalParts.get(message.id)) });
  }
  return results;
}

async function checkSourceCapacity(runtime, provider) {
  provider.rejectSummaries(null);
  const sent = await runtime.call("/api/agent-runs/send", { sessionId: sourceSessionId, message: { id: "source-current-user", sessionId: sourceSessionId, role: "user", status: "final", parts: [{ type: "text", text: "Continue the report." }] } });
  if (sent.status < 200 || sent.status >= 300) throw new Error(`Source-case run was not accepted: ${sent.body}`);
  const result = await until(runtime, () => runtime.call(`/api/ncp/sessions/${sourceSessionId}/messages?limit=100`), response => response.json?.data?.messages?.some(message => message.role === "assistant" && message.parts?.some(part => part.type === "text" && part.text?.includes("Verified report complete."))));
  await until(runtime, () => runtime.call(`/api/ncp/sessions/${sourceSessionId}`), response => response.json?.data?.status === "idle");
  const checkpoint = result.json.data.messages.filter(message => message.metadata?.checkpoint?.status === "compressed").at(-1)?.metadata?.checkpoint;
  const source = provider.state.summaryInputs.findLast(input => input?.fixtureRecords > 0);
  return { contextTokens: 240000, reservedContextTokens: 50000, status: checkpoint?.status, covered: checkpoint?.coveredSessionMessageCount,
    ...source };
}

async function exercise(runtime, provider) {
  await until(runtime, () => runtime.call("/api/runtime/bootstrap-status"), r => r.status === 200 && r.json?.data?.phase === "ready");
  const sent = await runtime.call("/api/agent-runs/send", { sessionId, message: { id: "current-user", sessionId, role: "user", status: "final", parts: [{ type: "text", text: "Continue the report." }] } });
  if (sent.status < 200 || sent.status >= 300) throw new Error(`Run was not accepted: ${sent.body}`);
  await Promise.race([provider.state.entered, delay(30000).then(() => { throw new Error("Model request did not start"); })]);
  const compact = body => runtime.call(`/api/ncp/sessions/${sessionId}/context/compact`, body);
  const legacyModel = await compact({});
  const accepted = []; for (let index = 0; index < 3; index++) accepted.push(await compact({ mode: "async" }));
  provider.state.release();
  await until(runtime, async () => existsSync(join(home, "tool-entered")), Boolean, 20000);
  const legacyTool = await compact({});
  const duplicate = await compact({ mode: "async" });
  await until(runtime, () => runtime.call(`/api/ncp/sessions/${sessionId}`), r => r.json?.data?.status === "idle");
  const completed = (await runtime.call(`/api/ncp/sessions/${sessionId}/messages?limit=100`)).json?.data?.messages ?? [];
  const pending = (await runtime.call(`/api/ncp/sessions/${sessionId}`)).json?.data?.metadata?.context_compaction_request;
  const main = { legacyModel, legacyTool, accepted: [...accepted, duplicate], summaries: provider.state.summaries,
    completedCheckpoints: completed.filter(message => message.metadata?.checkpoint?.status === "compressed").length, pending: pending ?? null, toolReply: provider.state.toolReply,
    toolExecutions: (await readFile(join(home, "tool-entered"), "utf8")).length };
  return { main, rejections: await checkRejections(runtime, provider), sourceCapacity: await checkSourceCapacity(runtime, provider) };
}

function passed(result) {
  const { main, rejections, sourceCapacity } = result;
  const ids = main.accepted.map(response => response.json?.data?.requestId);
  return [main.legacyModel, main.legacyTool].every(response => response.status === 409 && response.json?.error?.code === "SESSION_BUSY")
    && main.accepted.every(response => response.status === 202 && response.json?.data?.compacted === false)
    && ids.every(id => typeof id === "string" && id === ids[0]) && main.summaries === 1 && main.completedCheckpoints === 1 && main.pending === null && main.toolReply && main.toolExecutions === 1
    && rejections.every(response => response.status === 409 && response.code === "CONTEXT_COMPACTION_FAILED" && response.upstreamHttpAttempts >= 1 && response.upstreamHttpAttempts <= response.baselineHttpAttemptLimit
      && response.failedCheckpointsAdded === 1 && response.oldCheckpointPreserved && response.rawHistoryPreserved)
    && sourceCapacity.status === "compressed" && sourceCapacity.covered > 0 && sourceCapacity.serializedSourceChars > 512 * 1024
    && sourceCapacity.fixtureRecords > 0 && sourceCapacity.completeFixtureRecords === sourceCapacity.fixtureRecords;
}

async function stopRuntime(runtime) {
  if (runtime.child.exitCode !== null) return;
  await new Promise(resolve => {
    const timer = setTimeout(() => { runtime.child.kill("SIGKILL"); resolve(); }, 3000);
    runtime.child.once("exit", () => { clearTimeout(timer); resolve(); });
    runtime.child.kill("SIGTERM");
  });
}

const started = Date.now();
const entry = await resolveRuntimeEntry();
const provider = await createProvider();
let runtime;
try {
  await prepareFixture(provider);
  runtime = await startRuntime(entry);
  const result = await exercise(runtime, provider);
  const receipt = { caseId: "CC-007", fixtureRevision: 2, entry, platform: process.platform, node: process.version, home, elapsedMs: Date.now() - started, passed: passed(result), ...result };
  await writeFile(join(artifacts, "receipt.json"), JSON.stringify(receipt, null, 2));
  console.log(JSON.stringify(receipt));
  if (!receipt.passed) process.exitCode = 1;
} finally {
  provider.state.release();
  if (runtime) { await stopRuntime(runtime); await writeFile(join(artifacts, "runtime.log"), runtime.logs.join("")); }
  provider.server.closeAllConnections(); await new Promise(resolve => provider.server.close(resolve));
}
