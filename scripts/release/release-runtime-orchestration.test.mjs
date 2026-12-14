import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { runInNewContext } from "node:vm";

import {
  assertPublishedDesktopRuntimeIdentity,
  resolveDesktopReleaseTarget
} from "./desktop-release-preflight.mjs";
import {
  selectPreparedRuntimeWorkflowRun,
  selectRuntimeWorkflowRun,
} from "./release-beta-runtime.mjs";
import { verifyPublicRuntimeManifests } from "./release-runtime-manifest-verify.mjs";

test("full release cancels only active push Desktop validation for its exact source", async () => {
  const workflow = readFileSync(new URL("../../.github/workflows/release.yml", import.meta.url), "utf8");
  const script = workflow.split("      - name: Let the formal Desktop build own this source\n")[1]
    .split("          script: |\n")[1].split("\n  publish-npm:")[0].replace(/^ {12}/gm, "");
  const cancelled = [];
  const queries = [];
  const base = { event: "push", head_branch: "master", head_sha: "frozen", status: "in_progress" };
  const runs = [{ ...base, id: 1 }, { ...base, id: 2, status: "queued" },
    { ...base, id: 3, head_sha: "other" }, { ...base, id: 4, event: "workflow_dispatch" },
    { ...base, id: 5, status: "completed" }, { ...base, id: 6, head_branch: "feature" }];
  for (const target of ["npm", "product", "all"]) {
    const github = { rest: { actions: {
      listWorkflowRuns: async args => { queries.push(args); return runs; },
      cancelWorkflowRun: async ({ run_id }) => { cancelled.push(run_id); if (run_id === 2) throw Object.assign(new Error("Already completed"), {status: 409}); },
      getWorkflowRun: async () => ({data: {status: "completed"}}),
    } }, paginate: async (fn, args) => fn(args) };
    await runInNewContext(`(async () => { ${script}\n })()`, {
      github, context: { repo: { owner: "owner", repo: "repo" }, sha: "frozen", payload: { inputs: { target } } }, core: { notice: () => {} },
    });
    if (target !== "all") assert.deepEqual(cancelled, []);
  }
  assert.deepEqual(cancelled, [1, 2]);
  assert.equal(queries.length, 1);
  assert.equal(queries[0].workflow_id, "desktop-validate.yml");
  assert.equal(queries[0].head_sha, "frozen");
});

async function runRuntimeRecoveryFixture(dependencyStates, { source = "frozen", failedStep = "Publish and verify stable Runtime channel", failedRun = 2 } = {}) {
  const workflow = readFileSync(new URL("../../.github/workflows/release-recovery.yml", import.meta.url), "utf8");
  const script = workflow.split("          script: |\n")[1].replace(/^ {12}/gm, "");
  const parent = { id: 1, head_repository: { full_name: "owner/repo" }, head_branch: "master", event: "workflow_dispatch",
    path: ".github/workflows/release.yml", head_sha: "frozen", status: "completed", conclusion: "failure", run_attempt: 2 };
  const dependency = { id: 2, head_sha: source, head_branch: "master", updated_at: "2026-12-10T01:33:16Z", run_attempt: 3, ...dependencyStates[0] };
  const reruns = [];
  const waits = [];
  let reads = 1;
  const actions = {
    getWorkflowRun: async ({ run_id }) => ({ data: run_id === 1 ? parent : { ...dependency, ...dependencyStates[Math.min(reads++, dependencyStates.length - 1)] } }),
    listJobsForWorkflowRunAttempt: async () => [{ name: "publish stable Runtime channel", conclusion: "failure", started_at: "2026-12-10T01:32:00Z",
      steps: [{ name: failedStep, conclusion: "failure" }] }],
    listWorkflowRuns: async () => ({ data: { workflow_runs: [dependency] } }),
    downloadJobLogsForWorkflowRun: async () => ({ data: `Command failed: gh run watch ${failedRun} --repo owner/repo --exit-status` }),
    reRunWorkflowFailedJobs: async ({ run_id }) => { reruns.push(run_id); parent.run_attempt++; parent.conclusion = "success"; },
  };
  const github = { rest: { actions, checks: {} }, paginate: async (fn, args) => fn(args) };
  await runInNewContext(`(async () => { ${script}\n })()`, { github,
    context: { repo: { owner: "owner", repo: "repo" }, payload: { workflow_run: { ...parent } } },
    core: { notice() {} }, setTimeout: (callback, ms) => { waits.push(ms); callback(); } });
  return { reruns, waits };
}

test("CI waits for exact-source preparation recovery and resumes only the failed parent stages", async () => {
  const result = await runRuntimeRecoveryFixture([
    { status: "completed", conclusion: "failure", run_attempt: 3 },
    { status: "queued", conclusion: null, run_attempt: 4 },
    { status: "completed", conclusion: "success", run_attempt: 4 },
  ]);
  assert.deepEqual(result.reruns, [1]);
  assert(result.waits.length >= 3);
  assert(result.waits.every(ms => ms === 45_000));
});

test("CI does not resume a parent after an unrecovered preparation failure", async () => {
  const result = await runRuntimeRecoveryFixture([{ status: "completed", conclusion: "failure" }]);
  assert.deepEqual(result.reruns, []);
  assert.equal(result.waits.length, 1);
});

test("CI rejects unrelated source runs and failures outside Runtime publication", async () => {
  for (const options of [{ source: "other-source" }, { failedStep: "Verify upgrade from previous stable" }, { failedRun: 99 }]) {
    const result = await runRuntimeRecoveryFixture([{ status: "completed", conclusion: "success" }], options);
    assert.deepEqual(result.reruns, []);
    assert.equal(result.waits.length, 0);
  }
});

test("beta release plans keep publication branches separate from protected Pages dispatch", { skip: process.platform === "win32" }, () => {
  const fixture = mkdtempSync(join(tmpdir(), "nextclaw-beta-dispatch-"));
  try {
    execFileSync("git", ["init", "-b", "codex/release-fixture"], { cwd: fixture, stdio: "ignore" });
    execFileSync("git", ["-c", "user.name=fixture", "-c", "user.email=fixture@example.test", "commit", "--allow-empty", "-m", "fixture"], { cwd: fixture, stdio: "ignore" });
    mkdirSync(join(fixture, ".changeset"));
    writeFileSync(join(fixture, ".changeset/pre.json"), JSON.stringify({ mode: "pre", tag: "beta" }));
    const bin = join(fixture, "bin");
    mkdirSync(bin);
    for (const command of ["gh", "curl", "npm"]) {
      writeFileSync(join(bin, command), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
    }
    const env = { ...process.env, PATH: `${bin}${delimiter}${process.env.PATH}` };
    delete env.NODE_TEST_CONTEXT;
    const runPlan = (script, args) => execFileSync(process.execPath, [fileURLToPath(new URL(script, import.meta.url)), ...args], {
      cwd: fixture,
      encoding: "utf8",
      env,
    });
    const full = runPlan("./release-beta.mjs", ["--dry-run"]);
    assert.match(full, /- branch: codex\/release-fixture/);
    assert.match(full, /- runtime workflow branch: master/);
    const runtime = runPlan("./release-beta-runtime.mjs", ["--dry-run", "--version", "0.59.0-beta.2"]);
    assert.match(runtime, /- branch: master/);
    assert.match(runtime, /- release tag: nextclaw@0\.59\.0-beta\.2/);
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("desktop recovery isolates packaging fixes from the published runtime identity", () => {
  const resolve = (paths) => resolveDesktopReleaseTarget("published", "current", {
    runCommand: (_command, args) => args[0] === "diff" ? paths : args[0] === "log" ? "desktop-fix" : ""
  });
  assert.equal(resolve("apps/docs/notes.md\n.github/workflows/release.yml"), "current");
  assert.equal(resolve("apps/desktop/package.json\napps/docs/notes.md"), "current");
  assert.equal(resolve("apps/desktop/package.json\ndocs/later.md"), "current");
  assert.equal(resolve("scripts/dev/node/project-node-version-contract.test.mjs"), "current");
  assert.throws(() => resolve("scripts/dev/node/project-node-version-contract.mjs"), /unpublished runtime changes/);
  assert.throws(() => resolve("packages/nextclaw/src/index.ts"), /unpublished runtime changes/);
  assert.throws(() => resolve("pnpm-lock.yaml"), /unpublished runtime changes/);
});

test("desktop first release freezes the validated source including current workflow files", () => {
  const fixture = mkdtempSync(join(tmpdir(), "nextclaw-desktop-source-"));
  const runCommand = (command, args) => execFileSync(command, args, { cwd: fixture, encoding: "utf8" }).trim();
  try {
    runCommand("git", ["init", "-b", "master"]);
    runCommand("git", ["-c", "user.name=fixture", "-c", "user.email=fixture@example.test", "commit", "--allow-empty", "-m", "published"]);
    const published = runCommand("git", ["rev-parse", "HEAD"]);
    mkdirSync(join(fixture, ".github/workflows"), { recursive: true });
    writeFileSync(join(fixture, ".github/workflows/release.yml"), "name: current\n");
    runCommand("git", ["add", "."]);
    runCommand("git", ["-c", "user.name=fixture", "-c", "user.email=fixture@example.test", "commit", "-m", "release control plane"]);
    const current = runCommand("git", ["rev-parse", "HEAD"]);
    const target = resolveDesktopReleaseTarget(published, current, { runCommand });
    assert.equal(target, current);
    assert.equal(runCommand("git", ["diff", "--name-only", target, current, "--", ".github/workflows"]), "");
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("workflow dispatch selectors use unique caller identity instead of mutable branch head", () => {
  const startedAt = Date.parse("2026-08-26T00:00:00Z");
  const runs = [
    {
      createdAt: "2026-08-26T00:00:01Z",
      displayTitle: "other dispatch=other-id",
      event: "workflow_dispatch",
      headSha: "frozen"
    },
    {
      createdAt: "2026-08-26T00:00:02Z",
      displayTitle: "target dispatch=mine",
      event: "workflow_dispatch",
      headSha: "new-master"
    }
  ];
  assert.equal(selectRuntimeWorkflowRun(runs, "mine", startedAt)?.headSha, "new-master");
});

test("stable Runtime promotion prefers successful exact-source preparation and waits for an active match", () => {
  const runs = [
    { headSha: "wanted", status: "in_progress", conclusion: "", databaseId: 1 },
    { headSha: "other", status: "completed", conclusion: "success", databaseId: 2 },
    { headSha: "wanted", status: "completed", conclusion: "success", databaseId: 3 },
  ];
  assert.equal(selectPreparedRuntimeWorkflowRun(runs, "wanted")?.databaseId, 3);
  assert.equal(selectPreparedRuntimeWorkflowRun(runs.slice(0, 2), "wanted")?.databaseId, 1);
  assert.equal(selectPreparedRuntimeWorkflowRun([{ headSha: "wanted", status: "completed", conclusion: "failure", databaseId: 4 }], "wanted"), null);
  assert.equal(selectPreparedRuntimeWorkflowRun(runs, "missing"), null);
});

test("published runtime identity retries unavailable registry reads without calling them missing", () => {
  const calls = new Map();
  assert.doesNotThrow(() =>
    assertPublishedDesktopRuntimeIdentity("stable", "0.43.0", {
      attempts: 3,
      runCommand: (_command, args) => {
        const packageSpec = args[1];
        const count = (calls.get(packageSpec) ?? 0) + 1;
        calls.set(packageSpec, count);
        if (count === 1) throw new Error("registry unavailable");
        return "0.43.0";
      },
      sleep: () => {}
    })
  );
  assert.deepEqual([...calls.values()], [3, 2]);
});

test("published runtime identity waits for a stale dist-tag projection", () => {
  let latestReads = 0;
  assert.doesNotThrow(() =>
    assertPublishedDesktopRuntimeIdentity("stable", "0.43.0", {
      attempts: 3,
      runCommand: (_command, args) => {
        if (args[1] === "nextclaw@0.43.0") return "0.43.0";
        latestReads += 1;
        return latestReads < 3 ? "0.42.0" : "0.43.0";
      },
      sleep: () => {}
    })
  );
  assert.equal(latestReads, 3);
});

test("published runtime identity distinguishes persistent unavailability from a confirmed mismatch", () => {
  assert.throws(
    () =>
      assertPublishedDesktopRuntimeIdentity("stable", "0.43.0", {
        attempts: 2,
        runCommand: () => { throw new Error("registry unavailable"); },
        sleep: () => {}
      }),
    /Could not confirm published NPM identity after 2 attempts/
  );
  assert.throws(
    () =>
      assertPublishedDesktopRuntimeIdentity("stable", "0.43.0", {
        runCommand: () => "0.42.0",
        sleep: () => {}
      }),
    /requires an already published nextclaw stable identity after 6 attempts: exact=0\.42\.0, latest=0\.42\.0/
  );
});

test("release workflows bind dispatch identity and immutable source commits", () => {
  const preflight = readFileSync(new URL("../../.github/workflows/desktop-release-preflight.yml", import.meta.url), "utf8");
  const runtime = readFileSync(new URL("../../.github/workflows/npm-runtime-update-release.yml", import.meta.url), "utf8");
  const release = readFileSync(new URL("../../.github/workflows/release.yml", import.meta.url), "utf8");
  const beta = readFileSync(new URL("./release-beta.mjs", import.meta.url), "utf8");

  assert.match(preflight, /run-name: .*dispatch=\$\{\{ inputs\.dispatch_id \}\}/);
  assert.match(preflight, /ref: \$\{\{ inputs\.target_sha \}\}/);
  assert.match(preflight, /node-version: \$\{\{ inputs\.node_version \}\}/);
  assert.match(runtime, /run-name: .*target=\$\{\{ inputs\.release_target \}\} dispatch=\$\{\{ inputs\.dispatch_id \}\}/);
  assert.equal(runtime.match(/ref: \$\{\{ inputs\.release_target \}\}/g)?.length, 2);
  assert.match(runtime, /prepared_run_id:/);
  assert.match(runtime, /run-id: \$\{\{ inputs\.prepared_run_id \}\}/);
  assert.match(runtime, /Verify prepared Runtime identity and completeness/);
  assert.match(runtime, /name: Restore portable runtime Rust build cache/);
  assert.match(runtime, /key: portable-runtime-rust-\$\{\{ runner\.os \}\}-\$\{\{ matrix\.cargo_target \}\}-/);
  assert.match(release, /--prepared-source-sha "\$\{\{ needs\.publish-npm\.outputs\.prepared_source_sha \|\| github\.sha \}\}"/);
  assert.match(release, /Automatic recovery requires existing structured release notes and a ready surface review/);
  assert.match(release, /node --input-type=module - "\$PREVIOUS_VERSION" "\$TARGET_VERSION"/);
  assert.doesNotMatch(release, /echo "content_ready=false"/);
  assert.match(release, /git merge-base --is-ancestor "\$release_commit" "\$candidate_sha"/);
  assert.match(release, /--source-commit "\$compatibility_source_sha" --target-version "\$target_version"/);
  assert.match(release, /timeout-minutes: 45/);
  assert.match(release, /actions: write/);
  assert.match(beta, /`release_target=\$\{releaseTarget\}`/);
  assert.match(beta, /`dispatch_id=\$\{dispatchId\}`/);
  assert.match(beta, /displayTitle.*dispatch=\$\{dispatchId\}/);
});

test("Runtime preparation preserves immutable recovery and nested deployment permissions", () => {
  const prepare = readFileSync(new URL("../../.github/workflows/npm-release-prepare.yml", import.meta.url), "utf8");
  assert.match(prepare, /group: npm-release-prepare-\$\{\{ inputs\.source_sha \|\| github\.sha \}\}/);
  assert.match(prepare, /cancel-in-progress: false/);
  assert.match(prepare, /name: npm-release-prepared-\$\{\{ env\.NPM_RELEASE_SOURCE_SHA \}\}/);
  assert.match(prepare, /Find an existing immutable NPM artifact[\s\S]*?name=npm-release-prepared-\$NPM_RELEASE_SOURCE_SHA/);
  assert.match(prepare, /Verify and restore the immutable NPM tree[\s\S]*?importPreparedNpmReleaseArtifact/);
  assert.match(prepare, /name: Prepare immutable release tree and tarballs\s+if: \$\{\{ steps\.release-batch\.outputs\.ready == 'true' && steps\.existing-artifact\.outputs\.run_id == '' \}\}/);
  assert.match(prepare, /uses: \.\/\.github\/workflows\/npm-runtime-update-release\.yml/);
  assert.match(prepare, /publish: false/);
  assert.match(prepare, /prepare-runtime:[\s\S]*permissions:[\s\S]*contents: write/);
  assert.match(prepare, /prepare-runtime:[\s\S]*permissions:[\s\S]*pages: write[\s\S]*id-token: write/);
});

test("stable recovery excludes prerelease tags when resolving the previous version", () => {
  const release = readFileSync(new URL("../../.github/workflows/release.yml", import.meta.url), "utf8");
  assert.match(
    release,
    /git tag -l 'nextclaw@\*'[\s\S]*?grep -E '\^\[0-9\]\+\\\.\[0-9\]\+\\\.\[0-9\]\+\$'[\s\S]*?grep -vx "\$target_version"/,
  );
});

test("runtime manifest verification waits through missing and stale gh-pages projections", async () => {
  let ghPagesReads = 0;
  const expected = {
    hostKind: "npm-runtime-bundle",
    latestVersion: "0.43.0",
    releaseNotesUrl: "https://example.test/notes"
  };
  const result = await verifyPublicRuntimeManifests({
    channel: "stable",
    expectedReleaseNotesUrl: expected.releaseNotesUrl,
    expectedVersion: expected.latestVersion,
    readJsonCommand: (command) => command === "gh" ? { status: "built" } : expected,
    repo: "Peiiii/nextclaw",
    run: () => {
      ghPagesReads += 1;
      if (ghPagesReads === 1) throw new Error("not found");
      const manifest = ghPagesReads === 2 ? { ...expected, latestVersion: "0.42.0" } : expected;
      return Buffer.from(JSON.stringify(manifest)).toString("base64");
    },
    sleep: async () => {},
    targets: [{ platform: "linux", arch: "x64" }]
  });
  assert.equal(ghPagesReads, 3);
  assert.deepEqual(result, { pagesStatus: "built", source: "public" });
});

test("runtime manifest verification does not retry a confirmed immutable-field mismatch", async () => {
  let reads = 0;
  await assert.rejects(
    verifyPublicRuntimeManifests({
      channel: "stable",
      expectedReleaseNotesUrl: "https://example.test/notes",
      expectedVersion: "0.43.0",
      readJsonCommand: () => ({ status: "built" }),
      repo: "Peiiii/nextclaw",
      run: () => {
        reads += 1;
        return Buffer.from(JSON.stringify({
          hostKind: "wrong-kind",
          latestVersion: "0.43.0",
          releaseNotesUrl: "https://example.test/notes"
        })).toString("base64");
      },
      sleep: async () => {},
      targets: [{ platform: "linux", arch: "x64" }]
    }),
    /hostKind mismatch/
  );
  assert.equal(reads, 1);
});

test("all-platform Desktop calls pass frozen content separately from the product target", () => {
  const release = readFileSync(
    new URL("../../.github/workflows/release.yml", import.meta.url),
    "utf8",
  );
  for (const stepName of [
    "Create or reuse stable Desktop Draft",
    "Publish and verify stable Desktop release",
  ]) {
    const step = release
      .split(`- name: ${stepName}\n`)[1]
      ?.split("\n      - name:")[0];
    assert.ok(step, `Missing ${stepName}`);
    assert.match(
      step,
      /release-core-notes\.mjs --version "\$TARGET_VERSION" --format notes/,
    );
    assert.match(
      step,
      /release-core-notes\.mjs --version "\$TARGET_VERSION" --format url/,
    );
    assert.match(step, /--notes-file "\$notes_file"/);
    assert.match(step, /--release-notes-url "\$notes_url"/);
    assert.match(
      step,
      /--target "(?:\$DESKTOP_TARGET|\$\{\{ needs\.publish-npm\.outputs\.desktop_target \}\})"/,
    );
  }
});


test("desktop dispatch returns the exact queued run without title discovery", async () => {
  const {dispatchDesktopWorkflowRun} = await import('./desktop-release-github.mjs');
  const request = {repo: 'owner/repo', workflow:'desktop-release-preflight.yml',
    branch:'master', inputs:{target_sha:'frozen',dispatch_id:'unknown-title'}};
  const result = dispatchDesktopWorkflowRun(request, (args, options) => {
    assert.equal(args.includes('--input'), true);
    assert.equal(args[3], 'repos/owner/repo/actions/workflows/desktop-release-preflight.yml/dispatches');
    assert.deepEqual(JSON.parse(options.input), {ref:'master',inputs:request.inputs,return_run_details:true});
    return JSON.stringify({workflow_run_id:43884004514});
  });
  assert.deepEqual(result, {runId:43884004514});
  for (const value of [{}, {workflow_run_id:0}, {workflow_run_id:'42'}]) {
    assert.throws(() => dispatchDesktopWorkflowRun(request, () => JSON.stringify(value)), /do not redispatch/);
  }
});


test("a dispatched queued run does not require the not-yet-created jobs endpoint", async () => {
  const {readDesktopWorkflowRun} = await import('./desktop-release-github.mjs');
  for (const status of ['queued','requested','waiting','pending']) {
    let calls = 0;
    const result = await readDesktopWorkflowRun('owner/repo',42,async (command,args) => {
      calls++;
      assert.equal(args.at(-1).includes('jobs'), false);
      return {databaseId:42,status};
    });
    assert.equal(result.status,status);
    assert.equal(calls,1);
  }
  let calls = 0;
  const result = await readDesktopWorkflowRun('owner/repo',42,async (command,args) => {
    calls++;
    return {databaseId:42,status:'completed',conclusion:'failure',
      ...(args.at(-1).includes('jobs') ? {jobs:[{conclusion:'failure'}]} : {})};
  });
  assert.equal(calls,2);
  assert.equal(result.jobs[0].conclusion,'failure');
});


test("acknowledged workflow IDs tolerate read visibility lag without redispatch", async () => {
  const {readDesktopWorkflowRun}=await import('./desktop-release-github.mjs');
  let reads=0;
  const result=await readDesktopWorkflowRun('owner/repo',43923039596,async()=>{
    if(++reads<3) throw new Error('failed to get run: HTTP 404: Not Found');
    return {databaseId:43923039596,status:'queued'};
  });
  assert.equal(result.databaseId,43923039596);assert.equal(reads,3);
  reads=0;
  await assert.rejects(readDesktopWorkflowRun('owner/repo',42,async()=>{reads++;throw new Error('HTTP 403: Forbidden');}),/403/);
  assert.equal(reads,1);
});

test("a permanently unavailable acknowledged run fails after bounded reads", async () => {
  const {readDesktopWorkflowRun}=await import('./desktop-release-github.mjs');
  let reads=0;
  await assert.rejects(readDesktopWorkflowRun('owner/repo',42,async()=>{
    reads++;
    throw new Error('HTTP 404: Not Found');
  }),/404/);
  assert.equal(reads,5);
});
