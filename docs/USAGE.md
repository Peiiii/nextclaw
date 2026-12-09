# NextClaw User Guide

This guide covers installation, configuration, channels, tools, automation, and troubleshooting for NextClaw.

---

## AI Self-Management Contract

When NextClaw AI needs to operate the product itself (version/status/doctor/service/channels/config/agents/apps/cron/remote/update), follow these rules:

1. **Read the built-in self-management guide first**. The packaged runtime copy lives at `packages/nextclaw/resources/USAGE.md`, and this repo page is kept aligned with it.
2. **Use the exact command for the intent**: use `nextclaw --version` for the invoked CLI/runtime version; use `nextclaw status --json` and `runtime.version` for the version of the process currently serving the local API.
3. **Prefer machine-readable output** (`--json`) whenever available.
4. **Query current installation and storage facts** with `nextclaw status --json`; read `instance` and `storage`. Documentation examples and `.nextclaw` defaults are not evidence of the current instance. If status is unavailable, state that the current value cannot be verified.
5. **Discover runtime HTTP addresses from `nextclaw status --json`** before calling local APIs or `/webhook`; use `endpoints.uiUrl` and `endpoints.apiUrl` instead of guessing ports.
6. **Close the loop after changes** with `nextclaw status --json` (and `nextclaw doctor --json` when needed).
7. **Be explicit about restart semantics** (hot-apply, auto-restart, or manual restart required).
8. **Never invent commands**; use documented commands or `nextclaw --help` / `nextclaw <subcommand> --help`.
9. **Desktop-installed AI uses the same command names**. When NextClaw Desktop launches the runtime, it exposes a managed `nextclaw` command surface to AI command tools, so self-management commands keep using `nextclaw ...` without requiring a global NPM install.
10. **Restart live Service App runtimes before live retest**: after modifying a running Service App, use `nextclaw app restart <app-id> --json` before validating through the product UI or panel-to-service action calls.
11. **Manage App data through the product contract**: list data with `nextclaw app data list --json`; delete only a `retained` entry with the returned data id and an exact `--confirm <app-id>`. Never replace this flow with a recursive filesystem deletion.
12. **Manage Mini Apps through the product contract**: use `nextclaw app install <app-id|local-dir|bundle.napp>`, `list`, `operations`, `enable`, `disable`, `update`, `rollback`, and `uninstall`. Do not use or recommend another App runtime command.

---

## Table of contents

- [AI Self-Management Contract](#ai-self-management-contract)
- [Quick Start](#quick-start)
- [Public Server Deployment](#public-server-deployment)
- [HTTP Webhook Ingress](#http-webhook-ingress)
- [Configuration](#configuration)
- [Input context budget](#input-context-budget)
- [Multi-agent routing & session isolation](#multi-agent-routing--session-isolation-openclaw-aligned)
- [Session management (UI)](#session-management-ui)
- [Workspace](#workspace)
- [Publishing Mini Apps](#publishing-mini-apps)
- [Managing Mini Apps](#managing-mini-apps)
- [App data and uninstall](#app-data-and-uninstall)
- [Commands](#commands)
- [Channels](#channels)
- [Tools](#tools)
- [Cron](#cron)
- [Troubleshooting](#troubleshooting)

---

## Quick Start

1. Install with npm:

   ```bash
   npm i -g nextclaw
   ```

2. Start the service (gateway + config UI in the background):

   ```bash
   nextclaw start
   ```

3. Open **http://127.0.0.1:55667** in your browser. Set a provider (e.g. OpenRouter) and model in the UI.

4. Optionally run `nextclaw init` to create a workspace with agent templates, or chat from the CLI:

   ```bash
   nextclaw agent -m "Hello!"
   ```

5. Stop the service when done:

   ```bash
   nextclaw stop
   ```

For internet access on a VPS:

- NextClaw itself serves plain HTTP on port `55667`.
- Direct access is `http://<server-ip>:55667`.
- If you want `https://` or standard `80/443`, put Nginx/Caddy in front and proxy to `http://127.0.0.1:55667`.
- Do not point a reverse proxy upstream to `https://127.0.0.1:55667`; NextClaw does not terminate TLS itself.

---

## Public Server Deployment

NextClaw binds the UI to `0.0.0.0` by default, but the built-in server is still an HTTP server. For a public VPS, use one of these two patterns:

1. Direct HTTP for quick validation:

   ```text
   http://<server-ip>:55667
   ```

2. Recommended: terminate TLS in Nginx/Caddy and proxy to local NextClaw HTTP:

   ```nginx
   server {
     listen 80;
     server_name _;

     location / {
       proxy_pass http://127.0.0.1:55667;
       proxy_http_version 1.1;
       proxy_set_header Host $host;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection "upgrade";
     }
   }
   ```

Important rules:

- NextClaw upstream must stay `http://127.0.0.1:55667`.
- `443` belongs to Nginx/Caddy plus your certificate, not to NextClaw directly.
- If you later add HTTPS, keep TLS termination in the reverse proxy, then forward to `http://127.0.0.1:55667`.

Minimal verification sequence:

```bash
curl http://127.0.0.1:55667/api/health
curl -I http://127.0.0.1:55667/
curl -I http://<server-ip>/
```

If `127.0.0.1:55667` is healthy but the public entry returns `502`, the problem is in your reverse proxy, firewall, or upstream target, not in the NextClaw HTTP server.

---

## HTTP Webhook Ingress

NextClaw exposes a generic webhook ingress for external systems and small local tools that need to trigger NextClaw work:

```text
POST /webhook
```

This section is intentionally only an index. Read the focused guide only when you need to implement or debug a webhook caller:

- [HTTP webhook ingress guide](usage/http-webhook-ingress.md)

For AI or scripts, do not guess the port. Discover the running service first:

```bash
nextclaw status --json
```

Read these fields:

- `endpoints.uiUrl`: base URL for UI and `/webhook`, for example `http://127.0.0.1:55667`.
- `endpoints.apiUrl`: base URL for API routes, for example `http://127.0.0.1:55667/api`.
- `remote.runtime.localOrigin`: local origin used by the service-managed remote connector when remote access is enabled.

Then call:

```text
<endpoints.uiUrl>/webhook
```

Current third-party trigger entry:

```json
{
  "type": "agent-run.send",
  "payload": {
    "content": [
      { "type": "text", "text": "Reply exactly: Webhook smoke received" }
    ]
  }
}
```

Unknown ingress types are rejected instead of being turned into chat messages. Use the focused guide for full payload fields, existing-session calls, verification, and error semantics.

---

## Configuration

Use the UI or the object-level CLI commands below to manage providers, models and search. These commands require a running NextClaw host and return JSON, including with `--json`. Use `NEXTCLAW_HOME` to select a separate data directory when needed.

### Connect a provider and select a model

```bash
nextclaw providers templates --json
nextclaw providers list --json
# MY_PROVIDER_KEY is an environment variable containing your API key.
nextclaw providers add office --type openai --api-key-env MY_PROVIDER_KEY --json
nextclaw providers models discover office --json
nextclaw providers models set office <provider-scoped-model-id> --json
nextclaw providers test office --model <provider-scoped-model-id> --json
nextclaw models set <provider-scoped-model-id> --json
nextclaw models show --json
nextclaw providers show office --json
```

Discovery returns upstream model names. For a provider-scoped model id, prefix the chosen name with the instance id: a discovered `gpt-example` on `office` becomes `office/gpt-example`; an upstream name containing slashes keeps those slashes. Do not add the instance prefix again if it is already present.

Choose a template returned by `providers templates`; use `--type custom --api-base <url>` for a custom endpoint. Use `providers update <id>` for an existing provider. Options include `--name`, `--api-base`, `--wire-api auto|chat|responses`, `--api-key-env`, `--clear-api-key`, `--header name=value` (repeatable, replaces all custom headers), and `--clear-headers`. Read commands do not print API keys or custom header values.

`providers enable|disable|remove <id>` manages availability and removal. `providers models list <id>` shows configured models and capability overrides. `models list` shows the runtime catalog and discovery status. Discovery does not save models. `providers models set <id> [models...]` replaces the complete configured list; no models clears it.

`providers models configure <id>` replaces all capability overrides while leaving the model list unchanged. Supply repeatable `--vision <model=true|false>`, `--thinking <model=off,low,high>`, and `--thinking-default <model=high>`, or `--clear` to remove all overrides. Include every override you want to retain. A default thinking level must be included in that model's supplied supported levels. Vision `false` removes the positive vision override; it does not override built-in model capabilities with a negative capability.

For supported provider authorization, use `providers auth start <id> [--method <method-id>]`, follow the returned verification URI and user code, then `providers auth poll <id> <session-id>`. Respect the returned polling interval; pending is not completion. `providers auth import <id>` imports credentials from a supported provider CLI. Connection failures and denied/expired/error authorization results exit non-zero.

After changes, use the corresponding `show` command to verify saved settings; use `providers test` to verify connectivity. Writes use the same running host API as the UI and await its configuration apply step. A reported apply failure must be investigated even if a subsequent query shows the saved value. These commands do not restart the host.

### Runtime config apply behavior (no restart)

When the gateway is already running, config changes from the UI or `nextclaw config set` are hot-applied for these paths:

- `providers.*`
- `channels.*`
- `agents.defaults.model`
- `agents.context.*`
- `tools.*`
- `companion.enabled`

Restart is still required for:

- UI bind port (`--port` / `--ui-port`)

To confirm hot reload succeeded, check gateway console logs or `${NEXTCLAW_HOME:-~/.nextclaw}/logs/service.log` for messages like `Config reload: channels restarted.`

Runtime logs live under `${NEXTCLAW_HOME:-~/.nextclaw}/logs/`:

- `service.log`: current runtime log
- `crash.log`: fatal / startup / uncaught crash log
- `archive/*.log`: rotated history files with timestamps

Useful commands:

- `nextclaw logs path`
- `nextclaw logs tail`
- `nextclaw logs tail --crash`
- `nextclaw logs query --since 2h --json`
- `nextclaw logs query --since 2h --domain channel.delivery --json`
- `nextclaw logs query --correlation-id <id> --since 2h --json`

`logs query` reads the current service log and matching archived service logs. It can filter by `--since`, `--until`, `--level`, `--scope`, `--domain`, `--event`, `--outcome`, `--reason-code`, and `--correlation-id`. JSON output includes `invalidLines` and `truncated`; check these before treating an empty result as proof that nothing happened.

Structured diagnostic domains cover runtime and extension lifecycle, configuration apply, channel delivery, Agent runs, every kernel-provided tool execution, external transport requests, and automation execution. Terminal outcomes distinguish `succeeded`, `rejected`, `cancelled`, `failed`, `unavailable`, and `suppressed`. Errors are stored as safe categories such as timeout, DNS, connection, TLS, HTTP status/limit, or unexpected error; tool arguments/results, message content, complete URLs, request/response bodies, headers, and credentials are not diagnostic fields.

UI note: **Model** page save persists `agents.defaults.model` only.

### Multi-agent routing & session isolation (OpenClaw-aligned)

For agent identities themselves, do **not** create them through `Routing & Runtime` or direct `agents.list` edits.
Use one of these two entry points instead:

- `Agents` page in the chat workspace
- CLI: `nextclaw agents new <agent-id>`

`Routing & Runtime` is only for routing/runtime policy after agents already exist:

- `bindings`: route inbound messages by `channel + accountId (+peer)` to a target `agentId`
- `session.dmScope`: DM isolation strategy (`main` / `per-peer` / `per-channel-peer` / `per-account-channel-peer`)

> ⚠️ **Strict enum guard (OpenClaw-aligned):** `session.dmScope` accepts **only** these 4 values: `main`, `per-peer`, `per-channel-peer`, `per-account-channel-peer`.
> Any other value (for example `per-account-channel-peer-agent`) is invalid and must not be written.

See full architecture details in [Multi-Agent Architecture](https://docs.nextclaw.io/en/guide/multi-agent).

Example:

```json
{
  "bindings": [
    {
      "agentId": "engineer",
      "match": {
        "channel": "discord",
        "accountId": "zongzhihui",
        "peer": { "kind": "channel", "id": "dev-room" }
      }
    }
  ],
  "session": {
    "dmScope": "per-account-channel-peer"
  }
}
```

CLI equivalents:

```bash
nextclaw agents new engineer --json
nextclaw config set bindings '[{"agentId":"engineer","match":{"channel":"discord","accountId":"zongzhihui"}}]' --json
nextclaw config set session.dmScope '"per-account-channel-peer"' --json
```

### Multi-agent collaboration playbook (recommended)

Use this baseline for predictable team-style collaboration:

1. Keep `main` as the default fallback role.
2. Create specialist agents through the `Agents` page or `nextclaw agents new` (for example `engineer`, `ops`, `support`).
3. Route stable traffic classes with `bindings` (channel/account/peer based).
4. Use `session.dmScope="per-account-channel-peer"` for multi-account + multi-channel isolation.

Suggested role split:

- `main`: default reception, broad Q&A, fallback when no binding matches.
- `engineer`: technical channels / dev rooms.
- `ops`: deployment/monitoring channels.
- `support`: customer-facing groups.

### Binding match semantics (deterministic)

`bindings` are processed in array order, and the **first matching rule wins**.

- `match.channel` is required for a valid match.
- `match.accountId`:
  - omitted/empty => matches only account `default`
  - `"*"` => matches all accounts
  - specific value => matches that normalized account id
- `match.peer` omitted => matches all peers under the selected channel/account scope.
- if no binding matches, routing falls back to the default agent (`agents.list[].default`, otherwise first agent, otherwise `main`).

Example with explicit precedence (more specific rule first):

```json
{
  "bindings": [
    {
      "agentId": "engineer",
      "match": {
        "channel": "discord",
        "accountId": "zongzhihui",
        "peer": { "kind": "channel", "id": "dev-room" }
      }
    },
    {
      "agentId": "support",
      "match": {
        "channel": "discord",
        "accountId": "*"
      }
    }
  ]
}
```

### Collaboration recipes

Recipe A — default + specialist routing:

```bash
nextclaw agents new engineer --json
nextclaw config set bindings '[{"agentId":"engineer","match":{"channel":"discord","accountId":"zongzhihui","peer":{"kind":"channel","id":"dev-room"}}}]' --json
```

Recipe B — multi-account safe isolation:

```bash
nextclaw config set session.dmScope '"per-account-channel-peer"' --json
```

Recipe C — reduce noisy group triggering:

```bash
nextclaw config set channels.discord.requireMention true --json
nextclaw config set channels.discord.groupPolicy '"allowlist"' --json
nextclaw config set channels.discord.groupAllowFrom '["dev-room"]' --json
```

### Multi-agent acceptance checklist

1. Prepare at least two agents (`main` + one specialist).
2. Add at least one binding and verify inbound messages hit the expected role.
3. Verify DM isolation across user/channel/account boundaries under the selected `dmScope`.
4. If Discord/Telegram group collaboration is enabled, verify mention gating (`requireMention` / `mentionPatterns`) behavior.

Pass criteria: stable routing, no cross-session context leakage, predictable group triggering, explainable fallback behavior.

### Multi-agent troubleshooting quick map

- Routed to wrong agent:
  - check binding order (specific rules must be before broad rules)
  - confirm `match.accountId` and `match.peer` actually match inbound metadata
- Always falls back to `main`:
  - verify `bindings` is not empty and `match.channel` is correct
  - verify target `agentId` exists in `nextclaw agents list --json` or the `Agents` page
- Group messages not triggering:
  - check `groupPolicy`, `groupAllowFrom`, and `requireMention`
  - confirm message text matches configured `mentionPatterns` if enabled
- DM context looks mixed:
  - switch to `session.dmScope="per-account-channel-peer"`
  - re-test across two users/channels/accounts and compare outcomes

For internal AI operations (same as other built-in capabilities):

- Prefer object-level CLI commands for providers, models, search, Agents, MCP and other covered tasks. Do not read or edit configuration files, or substitute generic `config set/unset`, for these normal operations.
- The `gateway` config actions and generic `config get/set/unset` remain transitional paths for documented capabilities not yet covered by object-level commands, or explicit manual recovery. They are not the recommended management interface.
- Configuration changes still require user intent; do not silently self-mutate.
- **Only when a transitional config write is necessary:**
  1. run `config.get` to read current config + hash;
  2. run `config.schema` and copy enum values exactly (no invented suffixes/variants);
  3. run `config.patch` with minimal patch;
  4. run `config.get` again to verify persisted value.

---

## Context compaction settings

Native runtime preferences are available in **Settings → Context compaction** and through `nextclaw context-compaction settings get|set|reset --json`. They persist in user data across upgrades and apply to the next compaction; running operations retain their starting settings.

```bash
nextclaw context-compaction settings get --json
nextclaw context-compaction settings set --timeout-seconds 600 --retain-recent-ratio 0.2 --summary-max-tokens 12000 --json
nextclaw context-compaction settings set --summary-max-tokens auto --json
nextclaw context-compaction settings set --session <id> --instructions "Keep experiment parameters and failed trials" --json
nextclaw context-compaction settings reset --session <id> --json
```

The default summary deadline is 300 seconds, including request retries. Recent raw context receives 16% of the available conversation budget (configurable from 0 to 0.35). Automatic summaries target 5% of that budget, capped at 16,000 tokens; an explicit maximum replaces the automatic target but remains bounded by actual space. Context capacity is estimated from the model's configured budget. The session menu's **Compaction instructions** edits additional focus for only that session: empty text disables extra focus, and reset restores global inheritance. These instructions supplement the built-in template and do not regenerate existing summaries. Third-party plugins may use the same commands; other runtimes keep their own compaction behavior.

## Session management (UI)

NextClaw UI now provides an OpenClaw-aligned session operations panel (**Sessions** tab) with additional runtime controls:

- list sessions with search + active window filters
- switch grouping mode: all sessions (no grouping) or grouped by channel
- inspect session history (latest window)
- patch per-session metadata (`label`, `preferredModel`)
- clear one session history
- delete one session
- localized Sessions UI copy (i18n labels for the panel)

### Project and session management (UI, CLI, and AI)

Projects are maintained independently from sessions, so a project can exist before its first conversation. The default workspace remains the fallback working directory and is not registered as an explicit project.

In the Chat sidebar, switch to the project view and choose **New Project**. The dialog supports empty and knowledge-base templates plus an optional target directory. Its server-side directory picker provides address navigation, back/forward, breadcrumbs, search, refresh, and **New Folder**; leaving the target blank creates a same-named folder under the default workspace.

```bash
# List projects and templates
nextclaw projects list --json
nextclaw projects templates --json

# Create an empty project under the default workspace
nextclaw projects create research --template empty --json

# Create a knowledge-base project at an explicit path
nextclaw projects create knowledge --path ~/Projects/knowledge --template knowledge-base --json

# Register an existing non-empty directory without modifying its contents
nextclaw projects register ~/Projects/existing-repository --name existing-repository --json

# Remove a project from the list without deleting its folder, sessions, or work
nextclaw projects remove <project-id> --confirm <project-id> --json

# Rename a session and manage its project binding
nextclaw sessions rename <session-id> "Research session" --json
nextclaw sessions pin <session-id> --json
nextclaw sessions unpin <session-id> --json
nextclaw sessions set-project <session-id> ~/Projects/research --json
nextclaw sessions clear-project <session-id> --json

# Permanently delete a session (the confirmation must match the session ID)
nextclaw sessions delete <session-id> --confirm <session-id> --json
```

The UI, CLI, and built-in AI tools all use the same kernel-owned operations. AI exposes them through `projects_list`, `projects_create`, and `sessions_update`. Project creation never overwrites a non-empty directory. Binding an existing directory registers it as a project; binding the default workspace clears the explicit project binding instead.

This is useful when running multi-agent routing and channel operations long term, because you can clean or retarget problematic sessions without hand-editing files.

## Agent chat in UI

NextClaw UI includes a first-class **Chat** tab so you can talk to your agent directly from browser:

- create, switch, rename, pin, or delete sessions from the left panel; press Enter to confirm a deletion or Escape to cancel
- filter session list by channel in the left panel
- inspect complete session history in the thread panel
- choose target agent before sending message
- send messages with Enter (Shift+Enter for newline)
- keep using the same session for multi-turn context
- stream assistant output in real time through the NCP UI agent endpoints (`/api/ncp/agent/*`)
- render assistant replies as Markdown (tables/code blocks/links)
- show tool calls/results as structured tool cards
- merge each full assistant turn (assistant + tool calls/results + follow-ups before next user input) into one card while preserving chronological order
- keep input editable while AI is streaming, and queue additional sends during busy turns

Notes:

- if provider credentials are missing, chat API will return a clear runtime error telling you to configure provider keys first
- session data is persisted in the same session store used by runtime/channels

---

## Workspace

- **Default path:** `~/.nextclaw/workspace`
- Override in config:

  ```json
  {
    "agents": { "defaults": { "workspace": "~/my-nextclaw" } }
  }
  ```

Initialize the workspace (creates template files if missing):

```bash
nextclaw init
```

Use `nextclaw init --force` to overwrite existing template files.

Created under the workspace:

| File / folder              | Purpose                           |
| -------------------------- | --------------------------------- |
| `AGENTS.md`                | System instructions for the agent |
| `SOUL.md`                  | Personality and values            |
| `USER.md`                  | User profile hints                |
| `IDENTITY.md`              | Identity context                  |
| `TOOLS.md`                 | Tool usage guidelines             |
| `BOOT.md` / `BOOTSTRAP.md` | Boot context                      |
| `memory/MEMORY.md`         | Long-term notes                   |
| `skills/`                  | Custom skills                     |

NextClaw's AI self-management guide is built into the app package and is not written into each workspace anymore.

Skill loading contract:

- NextClaw ships with built-in skills and auto-loads them directly from the app package.
- `<workspace>/skills/` is for custom skills and marketplace-installed skills.
- With the default workspace, the default skill directory is `~/.nextclaw/workspace/skills/`.
- When a session is bound to a project, project-only skills load from `<project>/.agents/skills/`.
- User-wide Agent Skills load from `~/.agents/skills/` and appear in the skill picker under the global source.
- The skill picker and AI context group project, NextClaw workspace, global, and built-in skills by source.
- Use `nextclaw skills installed` / `nextclaw skills info <selector>` for the **installed/local domain**.
- Use `nextclaw marketplace skills search|info|recommend|install|update` for the **marketplace/catalog and installed marketplace lifecycle domain**.
- `nextclaw skills install <slug>` remains available as a compatibility shortcut for marketplace installation into that directory.
- Marketplace-installed skills write a local `.nextclaw-install.json` state file so `update` can compare the installed copy with the marketplace source.
- Built-in marketplace skills are already available by default; marketplace install does not copy them into the workspace when the target skill is built-in.
- Historical copied built-in skills under `<workspace>/skills/` are deprecated artifacts.
- If a built-in skill and another source share the same name, NextClaw uses the built-in definition as the source of truth.
- If you want to install into a specific project workspace, pass `--workdir <workspace>`.
- Upstream commands such as `npx skills add ... -g` remain separate from the NextClaw marketplace lifecycle. If they materialize a skill under `~/.agents/skills/`, NextClaw can select it as a global skill, but it is not installed or managed as a NextClaw workspace skill.

## Publishing Mini Apps

Panel Apps and Service Apps publish through NextClaw's native app commands. A publishable Mini App is a `schemaVersion: 2` package with a root `manifest.json`, a `marketplace.json`, and one or more referenced Panel or Service components.

Check account readiness and validate the package before submitting it:

```bash
nextclaw account status --json
nextclaw app validate-publish <mini-app-dir> --json
```

Native-process Apps may support one target or multiple targets. Declare the exact set in root `manifest.json` under `distribution.targets`, build one self-contained artifact per target, and keep the canonical target key in the filename:

```bash
nextclaw app pack <mini-app-dir> --target linux-x64-gnu --out dist/linux-x64-gnu.napp --json
nextclaw app pack <mini-app-dir> --target darwin-arm64 --out dist/darwin-arm64.napp --json
nextclaw app validate-publish <mini-app-dir> --artifacts dist --json
nextclaw app publish <mini-app-dir> --artifacts dist --json
```

The declared and uploaded target sets must match exactly. A single-platform App declares and uploads one target; a multi-platform App declares and uploads all supported targets. `.napp` is only the artifact file format—the public workflow remains under `nextclaw app ...`.

If the account is not ready, run `nextclaw login`. Personal apps use the account username as the app id scope, for example `alice.notes`. Do not pass marketplace tokens or registry URLs to the app commands.

After validation succeeds, submit the package for review:

```bash
nextclaw app publish <mini-app-dir> --json
```

## Managing Mini Apps

Use the same NextClaw command surface for Marketplace Apps, local App directories, and local `.napp` bundles. The Marketplace keeps an App identifier and registry location; its displayed installation command is derived by NextClaw, not stored per App.

```bash
nextclaw app marketplace search --query notes --json
nextclaw app marketplace info nextclaw.personal-organizer --json
nextclaw app install nextclaw.personal-organizer --json
nextclaw app install ./my-local-app --json
nextclaw app install ./release/my-local-app.napp --json
nextclaw app operations --json
nextclaw app enable nextclaw.personal-organizer --json
```

Install, update, rollback, and uninstall return a background operation receipt. Check `nextclaw app operations --json` or the Apps page for progress. Schema v2 Apps remain disabled after installation until explicitly enabled.

Personal submissions return `publishStatus: pending` and appear in the public App Marketplace only after approval with `catalogVisibility: listed`. Community Panel-only Apps follow normal review. Schema v2 native-process Service components launch host processes with the user's permissions, so they enter high-privilege manual review. Rust/WASI Service components declare `runtime.profile: wasi` and run through the host-mediated Portable Runtime; use the generated WIT contract and capability declarations rather than treating a profile change as automatic sandboxing. An administrator may approve Apps as `listed` or `unlisted`. Installed schema v2 Apps remain disabled until the user explicitly enables them. Pending or rejected submissions can be corrected and submitted again. Updating an already published personal app is intentionally blocked until version-level review is available, so the current public version remains online.

Use `https://platform.nextclaw.io/apps` to review submission status. The built-in `nextclaw-app-publisher` skill lets NextClaw AI assemble a package from existing Panel/Service directories, run the checks, guide login, and submit it with the same native commands.

## App data and uninstall

NextClaw separates installable code from mutable App data. Updating an App replaces versioned code without replacing its data. Uninstalling an App or removing a workspace Service App keeps its managed data by default, so reinstalling the same App can continue from the previous state. Choose **Delete app and data** only when the stored data is no longer needed.

The Apps page shows the exact managed instance path and its usage in six categories: data, config, state, cache, temporary files, and logs. After an App is uninstalled, its entry remains available in **Retained App data**, where it can be reviewed and deleted independently.

Default package App storage uses `NEXTCLAW_APP_HOME`, or `~/.nextclaw/apps` when the environment variable is unset:

```text
~/.nextclaw/apps/
  packages/<app-id>/<version>/
  instances/<app-id>/default/
    metadata.json
    data/
    config/
    state/
    cache/
    tmp/
    logs/
```

A workspace Service App uses the same instance layout under the current workspace:

```text
<workspace>/.nextclaw/app-instances/<app-id>/default/
```

The managed instance is the deletion boundary. Files and directories that the user separately exposes through document permissions are external resources; uninstalling an App or deleting its retained data never deletes those external resources.

To inspect the same inventory from the CLI, first make sure the NextClaw host is running, then request machine-readable output:

```bash
nextclaw status --json
nextclaw app data list --json
```

The list contains both `active` and `retained` entries. Active data must be handled through the corresponding App uninstall or Service App removal flow. Only a retained entry can be deleted independently. Use the opaque data id returned by the latest list response and confirm the exact App id:

```bash
nextclaw app data delete <data-id> --confirm <app-id> --json
nextclaw app data list --json
```

The second list verifies that the retained entry is gone. Do not build a data id manually and do not remove managed directories with `rm -rf`.

Uninstall keeps data unless `--purge-data` is present:

```bash
nextclaw app uninstall <app-id>
nextclaw app uninstall <app-id> --purge-data --confirm <app-id>
```

Service App development gets a separate, deterministic development instance. Resetting it is destructive and therefore requires both the reset flag and an exact manifest id confirmation:

```bash
nextclaw app dev <app-dir> --reset-data --confirm <app-id> --json
```

---

## Commands

### Private problem feedback

Use `nextclaw feedback submit --title <summary> --description <steps>` when the user asks to report a NextClaw problem. GitHub login is not required. Include only relevant reproduction details and redact secrets; do not attach complete conversations or logs by default.

The receipt is saved locally before sending. On an uncertain response, retry using the reported `--request-id` and original arguments. Use `nextclaw feedback list`, `get <id>`, and `reply <id> <message>` to track the original report. Reuse `--operation-id` when retrying a reply.

The CLI associates a server-verified existing NextClaw login when available; expired credentials still allow anonymous submission. `link <id>` associates an existing receipt after login, and `sync` retrieves account reports. Use `export <id> <file>` and `import <file>` for private receipt backups, never disclose their keys. `withdraw <id>` stops new processing. All commands take `--endpoint` for a custom feedback service; platform credentials are never forwarded to custom hosts.

#### Discussion listener and feedback workflow

The reusable transport is `nextclaw discussion`: threads, ordered posts, server-verified actors, and cursor events addressed to a role. `feedback` remains an application on top of it. Processing clients use `nextclaw feedback workflow skill-path` and `workflow list/get/claim/comment/result/triage/recover/authorize-delivery/publish`; administrator approval remains in Platform Admin.

Configure the code-only listener once, then start it with `nextclaw discussion listen start`. The recommended setup is `nextclaw discussion listen configure --workspace /path/to/project --token-file /path/to/token --preset codex-desktop`. It creates a visible Codex task for a new thread and resumes that task for later messages with the same discussion ID. Idle polling invokes no model.

The listener is consumer-neutral. Provide a trusted executable and fixed arguments after `--` to dispatch another Agent, queue, script, or non-AI program. It executes argv directly and passes only generic `NEXTCLAW_DISCUSSION_*` event data plus the packaged `discussion-participant` skill path. The protocol and listener have no Agent, session, project, workspace, or feedback fields. Consumer-specific arguments own those choices. A zero exit confirms event delivery only; platform state proves repair or release. Use `discussion listen status/stop/restart` for lifecycle control.

Events are addressed by the server. A submitted support report first targets administrators; approval of the current input version creates a participant event. New reporter evidence invalidates approval and returns to administrators before another participant event can be emitted. A direct discussion targets participants immediately. The listener never queries or interprets feedback state.

#### Personal queries

When asked about a submitted problem, use feedback list/get to retrieve its current status and maintainer replies. Use reply to add relevant information and withdraw when requested. Perform these operations yourself; do not send the user to a form or ask them to copy credentials. Do not create an AI polling task by default.

Maintenance is performed by an ordinary code polling process: no eligible approved report means no model call. The platform remains the source of truth for approval and progress, and maintainers reply to the original report. A ready repair is awaiting publication, not an available update; query errors and silence do not mean success.

The initial reply should confirm actual submission and explain that the user can ask about progress later. Do not promise proactive notifications unless a separate, verified notification mechanism is configured.

Feedback release status identifies its version and channel. Query it before reporting success, and obtain the user's usual update authorization before upgrading their environment. A local acceptance server does not imply the production endpoint is deployed.

| Command                                                      | Description                                                                                                                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `nextclaw start`                                             | Start gateway + UI in the background                                                                                                                         |
| `nextclaw restart`                                           | Request a controlled restart; running conversations are continued automatically after the replacement process is ready                                      |
| `nextclaw stop`                                              | Stop the background service                                                                                                                                  |
| `nextclaw app create <app-dir> --template rust-wasi`         | Create a standalone Rust/WASI App with WIT, Panel, Service, lockfile, and smoke test                                                                         |
| `nextclaw app doctor --profile wasi`                         | Diagnose Cargo, Rust, and the `wasm32-wasip2` target                                                                                                         |
| `nextclaw app build <app-dir>`                               | Build and place the App's Rust/WASI Components                                                                                                               |
| `nextclaw app check <app-dir>`                               | Check a complete schema v2 App, Panel App, or Service App directory                                                                                          |
| `nextclaw app test <app-dir>`                                | Execute the App's declared Service Action smoke tests                                                                                                        |
| `nextclaw app dev <app-dir>`                                 | Start a Service App from the package in an isolated runtime and inspect its actions                                                                          |
| `nextclaw app dev <app-dir> --reset-data --confirm <app-id>` | Reset that App's isolated development instance before starting                                                                                               |
| `nextclaw app call <app-dir> <action-name>`                  | Call a Service Action from the complete App package                                                                                                          |
| `nextclaw app data list`                                     | List active and retained App data through the running host                                                                                                   |
| `nextclaw app data delete <data-id> --confirm <app-id>`      | Permanently delete one retained App data instance                                                                                                            |
| `nextclaw app pack <mini-app-dir> --out <file>`              | Pack a schema v2 App; pure WASI Apps default to a universal artifact                                                                                         |
| `nextclaw app validate-publish <mini-app-dir>`               | Validate a schema v2 Mini App package before Marketplace submission                                                                                          |
| `nextclaw app publish <mini-app-dir>`                        | Submit a validated Mini App to the App Marketplace for review                                                                                                |
| `nextclaw app restart <app-id>`                              | Restart a live Service App runtime in the running UI before live retest                                                                                      |
| `nextclaw app marketplace search`                            | Search Apps available from the official App Marketplace                                                                                                      |
| `nextclaw app marketplace info <app-id>`                     | Show a Marketplace App and its derived installation command                                                                                                  |
| `nextclaw app list`                                          | List Apps installed in the running NextClaw host                                                                                                             |
| `nextclaw app info <app-id>`                                 | Show the installed App state and versions                                                                                                                    |
| `nextclaw app operations`                                    | List durable App lifecycle operations                                                                                                                        |
| `nextclaw app install <app-id\|local-dir\|bundle.napp>`      | Install an App through the running host                                                                                                                      |
| `nextclaw app enable <app-id>`                               | Enable an installed App                                                                                                                                      |
| `nextclaw app disable <app-id>`                              | Disable an installed App                                                                                                                                     |
| `nextclaw app update <app-id>`                               | Start a background App update                                                                                                                                |
| `nextclaw app rollback <app-id> --version <version>`         | Roll back to an installed version                                                                                                                            |
| `nextclaw app uninstall <app-id>`                            | Start a background uninstall; require exact confirmation to purge data                                                                                       |
| `nextclaw service install-systemd --user`                    | Install a user-level Linux `systemd` service for NextClaw                                                                                                    |
| `sudo nextclaw service install-systemd --system`             | Install a system-wide Linux `systemd` service for NextClaw                                                                                                   |
| `nextclaw service uninstall-systemd --user`                  | Remove a user-level Linux `systemd` service                                                                                                                  |
| `sudo nextclaw service uninstall-systemd --system`           | Remove a system-wide Linux `systemd` service                                                                                                                 |
| `nextclaw service install-launch-agent`                      | Install a managed macOS LaunchAgent for NextClaw                                                                                                             |
| `nextclaw service uninstall-launch-agent`                    | Remove a managed macOS LaunchAgent                                                                                                                           |
| `nextclaw service install-task`                              | Install a managed Windows Scheduled Task for NextClaw                                                                                                        |
| `nextclaw service uninstall-task`                            | Remove a managed Windows Scheduled Task                                                                                                                      |
| `nextclaw service autostart status`                          | Show host autostart status                                                                                                                                   |
| `nextclaw service autostart doctor`                          | Diagnose host autostart setup                                                                                                                                |
| `nextclaw ui`                                                | Start UI and gateway in the foreground                                                                                                                       |
| `nextclaw gateway`                                           | Start gateway only (for channels)                                                                                                                            |
| `nextclaw serve`                                             | Run gateway + UI in the foreground (no background)                                                                                                           |
| `nextclaw --version`                                         | Show the installed NextClaw version                                                                                                                          |
| `nextclaw agent -m "message"`                                | Send a one-off message to the agent                                                                                                                          |
| `nextclaw agent`                                             | Interactive chat in the terminal                                                                                                                             |
| `nextclaw exec "message"`                                    | Run one non-interactive task (text output)                                                                                                                   |
| `nextclaw agent --session <id> --model <model>`              | Use a session-specific model/provider route (sticky for that session)                                                                                        |
| `nextclaw status`                                            | Show runtime process/health/config status (`--json`, `--verbose`, `--fix`)                                                                                   |
| `nextclaw usage`                                             | Show the latest observed LLM usage snapshot; add `--history`, `--stats`, `--limit <n>`, or `--json` for local usage history and prompt cache stats           |
| `nextclaw init`                                              | Initialize workspace and template files                                                                                                                      |
| `nextclaw init --force`                                      | Re-run init and overwrite templates                                                                                                                          |
| `nextclaw agents list`                                       | List built-in and created agents                                                                                                                             |
| `nextclaw agents runtimes`                                   | List installed agent runtimes (`--json`, `--probe`)                                                                                                          |
| `nextclaw agents runtime config <runtime-id>`                | Show or update one runtime's NextClaw context injection setting                                                                                              |
| `nextclaw agents new <agent-id>`                             | Create a new agent with default home/template/avatar                                                                                                         |
| `nextclaw agents update <agent-id>`                          | Update an existing agent's display metadata                                                                                                                  |
| `nextclaw agents remove <agent-id>`                          | Remove an extra agent (built-in `main` cannot be removed)                                                                                                    |
| `nextclaw projects list`                                     | List registered projects, including projects without sessions                                                                                                |
| `nextclaw projects templates`                                | List built-in project templates                                                                                                                              |
| `nextclaw projects create <name>`                            | Create an empty or knowledge-base project                                                                                                                    |
| `nextclaw projects register <directory>`                     | Register an existing directory without modifying its contents; accepts optional `--name`                                                                    |
| `nextclaw projects remove <project-id>`                      | Remove a project from the list while preserving its folder, sessions, and work; requires `--confirm <project-id>`                                            |
| `nextclaw sessions rename <session-id> <label>`              | Rename a session                                                                                                                                             |
| `nextclaw sessions pin <session-id>`                         | Persistently pin a session across clients and restarts                                                                                                        |
| `nextclaw sessions unpin <session-id>`                       | Remove a session pin                                                                                                                                         |
| `nextclaw sessions set-project <session-id> <directory>`     | Bind a session to an existing project directory                                                                                                              |
| `nextclaw sessions clear-project <session-id>`               | Clear a session project binding                                                                                                                              |
| `nextclaw login --api-base <url>`                            | Start browser sign-in for NextClaw Platform and save the platform token locally (`--no-open` for headless servers, `--email/--password` for direct fallback) |
| `nextclaw remote enable`                                     | Enable service-managed remote access                                                                                                                         |
| `nextclaw remote disable`                                    | Disable service-managed remote access                                                                                                                        |
| `nextclaw remote status`                                     | Show remote runtime/config status                                                                                                                            |
| `nextclaw remote doctor`                                     | Diagnose remote readiness                                                                                                                                    |
| `nextclaw remote connect`                                    | Foreground debug mode: register this machine and keep the connector online                                                                                   |
| `nextclaw update`                                            | Self-update the CLI                                                                                                                                          |
| `nextclaw channels list --json`                              | List extension channels for automation and agent channel discovery                                                                                           |
| `nextclaw channels status`                                   | Show enabled channels and status                                                                                                                             |
| `nextclaw doctor`                                            | Run runtime diagnostics (`--json`, `--verbose`, `--fix`)                                                                                                     |
| `nextclaw channels login`                                    | Channel login is handled by the running UI extension auth flow                                                                                               |
| `nextclaw channels add --channel <id> ...`                   | Configure an extension channel                                                                                                                               |
| `nextclaw cron list`                                         | List all scheduled jobs, including disabled ones                                                                                                             |
| `nextclaw cron add ...`                                      | Add a cron job (see [Cron](#cron))                                                                                                                           |
| `nextclaw cron remove <jobId>`                               | Remove a job                                                                                                                                                 |
| `nextclaw cron enable <jobId>`                               | Enable a disabled job                                                                                                                                        |
| `nextclaw cron disable <jobId>`                              | Disable a job without deleting it                                                                                                                            |
| `nextclaw cron run <jobId>`                                  | Run a job once (optionally with `--force` if disabled)                                                                                                       |
| `nextclaw skills installed`                                  | List installed skills from the local runtime (`--json`, `--scope`, `--query`)                                                                                |
| `nextclaw skills info <selector>`                            | Show installed skill details from the local runtime (`--json`)                                                                                               |
| `nextclaw skills install <slug>`                             | Compatibility shortcut: install a marketplace skill into `<workspace>/skills/<slug>`                                                                         |
| `nextclaw skills publish <dir>`                              | Upload/create a skill to marketplace                                                                                                                         |
| `nextclaw skills update <dir>`                               | Update an existing marketplace skill                                                                                                                         |
| `nextclaw marketplace skills search`                         | Search marketplace skills (`--json`, `--query`, `--tag`, `--sort`, `--page`, `--page-size`)                                                                  |
| `nextclaw marketplace skills info <slug>`                    | Show marketplace skill details (`--json`)                                                                                                                    |
| `nextclaw marketplace skills recommend`                      | List recommended marketplace skills (`--json`, `--scene`, `--limit`)                                                                                         |
| `nextclaw marketplace skills install <slug>`                 | Install a marketplace skill using the explicit marketplace domain                                                                                            |
| `nextclaw marketplace skills update <slug>`                  | Update an installed marketplace skill; refuses local file drift unless `--force` is used                                                                     |
| `nextclaw config get <path>`                                 | Get config value by path (use `--json` for structured output)                                                                                                |
| `nextclaw config set <path> <value>`                         | Set config value by path (use `--json` to parse value as JSON)                                                                                               |
| `nextclaw config unset <path>`                               | Remove config value by path                                                                                                                                  |

Autostart notes:

- `npm i -g nextclaw` installs the CLI only. It does not register host autostart by itself.
- On Linux, use `nextclaw service install-systemd --user` for a user-level login autostart path.
- On macOS, use `nextclaw service install-launch-agent` for a LaunchAgent-based login autostart path. The agent runs once at login and does not supervise retries after the runtime exits.
- On Windows, use `nextclaw service install-task` for a Scheduled Task based login autostart path.
- For machine-wide Linux startup after boot, use `sudo nextclaw service install-systemd --system`.
- `nextclaw service autostart status` and `nextclaw service autostart doctor` are read-only inspection commands; add `--user` or `--system` only when you need an explicit Linux `systemd` scope.

Agent management notes:

- `nextclaw agents runtimes` accepts:
  - `--json`
  - `--probe` to actively check runtime readiness instead of only reporting lightweight observations
- `nextclaw agents runtime config <runtime-id>` accepts:
  - `--inject-nextclaw-context <true|false>`
  - `--json`
  - Without the injection option, the command shows the effective setting.
  - NextClaw context injection is enabled by default. It supplies product instructions, workspace/session context, and the available skill manifest to supported agent runtimes.
  - Codex keeps its native base instructions and receives NextClaw context as developer instructions. Claude Code keeps the `claude_code` preset and receives NextClaw context through the preset's append field.
  - Changing this runtime setting is saved immediately. Run `nextclaw restart` in an external terminal before new runtime processes use it.
- `nextclaw agents new <agent-id>` accepts:
  - `--name <display-name>`
  - `--description <description>`
  - `--avatar <http-url-or-local-file>`
  - `--home <path>`
  - `--runtime <runtime-kind>`
  - `--json`
- `nextclaw agents update <agent-id>` accepts:
  - `--name <display-name>`
  - `--description <description>`
  - `--avatar <http-url-or-local-file>`
  - `--runtime <runtime-kind>`
  - `--json`
- `runtime` defaults to `native`.
- Use `nextclaw agents runtimes --json` before setting a non-default `runtime`; it returns the actual installed runtime kinds instead of requiring guesswork.
- Use the dedicated runtime config command instead of editing runtime entry JSON:

  ```bash
  nextclaw agents runtime config codex --json
  nextclaw agents runtime config codex --inject-nextclaw-context false --json
  nextclaw agents runtime config claude-code --inject-nextclaw-context true --json
  ```

- The same runtime kinds are also what NCP `sessions_spawn` expects in its optional `runtime` field.
- `nextclaw agents update` allows updating the built-in `main` agent.
- For `nextclaw agents update`, passing an empty string to `--name`, `--description`, or `--avatar` clears the stored override for that field.
- If `--avatar` is a local file path, NextClaw copies it into the Agent Home Directory and stores it as `home://avatar.<ext>`.
- If `--avatar` is omitted, NextClaw generates a local default `avatar.svg`.
- `nextclaw agents new/update/remove --json` returns machine-readable output with the resulting Agent payload.

### Agent CRUD flow for AI self-management

When NextClaw AI is asked to create, update, or remove an Agent, use this exact flow instead of inventing config edits:

1. Inspect current agents when needed:

   ```bash
   nextclaw agents list --json
   ```

2. If you plan to set a non-default runtime, inspect installed runtime kinds first:

   ```bash
   nextclaw agents runtimes --json
   ```

3. Execute the dedicated command instead of editing config directly:

   ```bash
   nextclaw agents new <agent-id> --json [--name <display-name>] [--description <description>] [--avatar <url-or-local-file>] [--home <path>] [--runtime <runtime-kind>]
   nextclaw agents update <agent-id> --json [--name <display-name>] [--description <description>] [--avatar <url-or-local-file>] [--runtime <runtime-kind>]
   nextclaw agents remove <agent-id> --json
   ```

4. Treat the JSON output as the source of truth:

   - `agent`: created or updated Agent profile
   - `removed` + `agentId`: removal result

5. Close the loop:

   ```bash
   nextclaw agents list --json
   nextclaw status --json
   ```

6. Do not invent a restart step for normal Agent CRUD. Running services hot-apply `agents.list` changes through config reload, and subsequent requests should observe the updated Agent state directly.

Rules:

- Do not try to create or remove the built-in `main` agent. `nextclaw agents update main` is allowed.
- For normal Agent management, prefer `nextclaw agents list|new|update|remove --json` over direct `config.json` or `agents.list` edits.
- For runtime discovery, prefer `nextclaw agents runtimes --json` over guessing enum values from memory or stale examples.
- For runtime context injection, prefer `nextclaw agents runtime config <runtime-id>` over direct config edits. Run `nextclaw restart` in an external terminal after changing the setting.
- Direct `config.json` / `agents.list` edits are recovery-only: use them only for explicit operator-led disaster recovery, or when a documented CLI path still cannot express the requested change.
- Humans should use the `Agents` page or the CLI for Agent identities. `Routing & Runtime` is not the identity-management entry point.
- If the user asked AI to perform Agent CRUD, AI should run the command, not only describe it.
- Avatar guidance for AI-created agents:

  - When AI creates an Agent, prefer passing an explicit `--avatar` instead of relying on the generated fallback.
  - Prefer non-text avatars for long-lived Agent identities; avoid letter-based or initials-based avatar styles as the default recommendation.
  - DiceBear `initials` is a text-based avatar style and should not be the default recommendation for Agents.
  - If you use DiceBear or a similar deterministic service, prefer a non-text style with a stable seed derived from `agent-id` (or display name) so repeated creation yields a predictable identity.
  - Concrete example:

    ```bash
    nextclaw agents new researcher --json --name "Researcher" --avatar "https://api.dicebear.com/9.x/identicon/svg?seed=researcher"
    ```

  - If you want a different stable avatar, keep the same URL pattern but replace the seed with the final `agent-id` or display name.
  - Example providers may change over time; treat DiceBear as a replaceable suggestion rather than a built-in product dependency or a hardcoded runtime rule.
  - If the user prefers local-only assets, offline behavior, or does not want third-party avatar URLs, prefer passing a local image file path with `--avatar`.
  - Omit `--avatar` only as a last-resort fallback. The generated local `avatar.svg` is acceptable as a fallback, but it is not the preferred default for AI-created Agents.

Gateway options (when running `nextclaw gateway` or `nextclaw start`):

- `--ui` — enable the UI server with the gateway
- `--ui-port <port>` — UI port (default 55667 for start)
- `--ui-open` — open the browser when the UI starts

If service is already running, new UI port flags do not hot-apply; use `nextclaw restart ...` to apply them.

Remote access quick start:

1. Login once on that device: `nextclaw login --api-base https://ai-gateway-api.nextclaw.io/v1`.
   On a headless server, add `--no-open` and open the printed link from another device/browser.
2. Enable service-managed remote access: `nextclaw remote enable`.
3. Start your local NextClaw service: `nextclaw start`.
4. Check status if needed: `nextclaw remote status`.
5. Open the same account in NextClaw Platform, find the device under "我的设备", then click `Open`.

Notes:

- `nextclaw remote connect` is now the foreground debug path. It is useful for troubleshooting, but it is no longer the recommended daily workflow.
- `nextclaw status` now includes remote state summary, and `nextclaw remote doctor` focuses on remote-specific checks.

Status/diagnostics tips:

- `nextclaw --version` queries the version of the CLI/runtime selected for that command. It can differ from an already-running service during an update or a legacy supervisor migration.
- `nextclaw status` shows runtime truth (running version + process + health + config summary). In JSON output, `runtime.version` comes from the process answering `/api/app/meta`; `runtime.state` is non-`ok` rather than falling back to a launcher or bundle pointer when that fact cannot be read.
- `nextclaw status --json` outputs machine-readable status and exits `0` when the command itself succeeds; use the JSON `level` field (`healthy` / `degraded` / `stopped`) to interpret runtime state.
- For the current installation and storage layout, read `instance.distribution`, `instance.installationKind`, and `storage`. `storage.portableDataRoot` is the Portable Edition's `<portableRoot>/data`; `storage.runtimeHome` is the runtime data root. Desktop launcher logs (`desktopLogsDirectory`) and Runtime structured logs (`runtimeLogsDirectory`) are separate paths. The status command reports these instance facts even when the managed service is stopped.
- `.nextclaw` is only the ordinary default runtime home when no override or Portable Edition profile applies. Never present it as the current path without checking status.
- Use `nextclaw status --json` as the source of truth for local HTTP addresses. `endpoints.uiUrl` is the base for `/webhook`; `endpoints.apiUrl` is the base for `/api/*` calls.
- `nextclaw status --fix` safely clears stale service state if PID is dead.
- `nextclaw doctor` runs additional checks (state coherence, health, port availability, provider readiness).
- Windows Desktop writes a local host-incident journal, observes unexpected main-process exits, and keeps local Crashpad dumps without uploading them. `nextclaw status --json` and `nextclaw doctor --json` expose the latest unresolved incident at `hostIncident.latest`, including its reason, confidence, recovery result, safe evidence metadata, and evidence gaps.
- When a user says that the Desktop “just disappeared”, “background hung”, “crashed”, or “may have been killed”, NextClaw AI must inspect `hostIncident.latest` itself. Do not ask the user to find logs, run commands, open Event Viewer, or identify a crash category. A suspected external termination is not proof of which process performed it.
- `nextclaw usage` shows the latest observed LLM usage snapshot from recent CLI agent runs or the local UI/NCP runtime.
- `nextclaw usage --history --limit 20` shows recent local usage records in reverse chronological order.
- `nextclaw usage --stats` aggregates the current local usage history into quick CLI-readable totals and cache-hit counts.
- `nextclaw usage --json` is the preferred machine-readable entry when an AI or script needs to inspect prompt cache usage fields such as `*_cached_tokens`; combine it with `--history` or `--stats` when needed.
- The latest snapshot is stored at `${NEXTCLAW_HOME:-~/.nextclaw}/run/llm-usage.json`.
- The local usage history is stored at `${NEXTCLAW_HOME:-~/.nextclaw}/logs/llm-usage.jsonl`.
- Current scope is intentionally lightweight: this local history file is not a full project-wide logging module yet.

Silent reply behavior:

- If the model's entire normalized reply matches `<noreply/>`, NextClaw does not send any channel reply. Mentioning the token inside normal content remains visible.
- If the final normalized reply is empty/whitespace, NextClaw also keeps silent (no fallback text).
- This matches OpenClaw's core no-reply expectation while keeping logic minimal.

---

## Self-update

Use the built-in updater:

```bash
nextclaw update
```

Behavior:

- `nextclaw update` checks the runtime update channel, downloads the latest compatible runtime bundle, and applies it.
- The `stable` channel checks production releases only. The `beta` channel compares preview and production releases, then offers whichever version is newer.
- Use `nextclaw update --check` to check without downloading or applying.
- Use `nextclaw update --download-only` to stage an update without switching the active runtime. `nextclaw update --apply` applies an already staged runtime update.
- If the background service is running, restart it after `nextclaw update` reports that the runtime update was applied.
- With UI authentication enabled, same-machine CLI restart and runtime status use the existing local bridge identity automatically. Keep the same NextClaw data directory; do not copy browser cookies or disable authentication. An update is complete only after `nextclaw status --json` reports the expected `runtime.version`. Custom systemd overrides disabling the bundle launcher require deployment maintenance before bundle updates can take effect.
- `nextclaw restart` and gateway-triggered restarts use the running host's controlled-restart path when available. Before exiting, the host records the exact active runs; the replacement process continues eligible interrupted sessions after channels are ready.
- Recovery currently covers managed services, foreground hosts registered with the local runtime API, and NextClaw systemd services. Use `nextclaw restart` without configuration-changing flags. Explicit port/open/timeout overrides, older hosts returning HTTP 404, desktop/other-supervisor exits, and direct stop/start do not use this recovery handoff. A timeout or other API error is reported without a second destructive fallback restart; inspect `nextclaw status --json` before retrying.
- Recovery starts a new run from the persisted conversation. It does not resume an in-flight tool process or replay its execution stack, so the agent must verify external state before continuing.
- Direct process termination, crashes, machine restarts, expired handoff records, and the first restart from an older runtime without this capability do not trigger automatic continuation. Use `nextclaw status --json` to confirm the replacement process is healthy.

If the gateway is running, you can also ask the agent to update or restart NextClaw. The agent acts only when explicitly requested and uses the same `nextclaw update` and `nextclaw restart` CLI as a human operator; there is no separate agent-only updater. Its current connection can briefly disconnect, then the planned-restart recovery continues the conversation in a new run once the replacement host is ready.

---

## Channels

All message channels use a common **allowFrom** rule:

- **Empty `allowFrom`** (`[]`): allow all senders.
- **Non-empty `allowFrom`**: only messages from the listed user IDs are accepted.

Configure channels in the UI at http://127.0.0.1:55667 or in `~/.nextclaw/config.json` under `channels`.

Use `nextclaw channels list --json` when an automation or AI agent needs exact runtime channel ids, default accounts, and bound user ids before calling messaging tools. Treat returned `channels[].id` values as authoritative; do not guess aliases such as `wechat` for the Weixin channel.

### Discord

1. Create a bot in the [Discord Developer Portal](https://discord.com/developers/applications) and get the bot token.
2. Enable **MESSAGE CONTENT INTENT** for the bot.
3. Invite the bot to your server with permissions to read and send messages.

```json
{
  "channels": {
    "discord": {
      "enabled": true,
      "token": "YOUR_BOT_TOKEN",
      "allowBots": false,
      "allowFrom": [],
      "accountId": "zongzhihui",
      "streaming": "partial",
      "draftChunk": {
        "minChars": 200,
        "maxChars": 800,
        "breakPreference": "paragraph"
      },
      "dmPolicy": "open",
      "groupPolicy": "allowlist",
      "groupAllowFrom": ["dev-room"],
      "requireMention": true,
      "mentionPatterns": ["@工程师", "@engineer"],
      "groups": {
        "dev-room": {
          "requireMention": true,
          "mentionPatterns": ["@engineer"]
        }
      }
    }
  }
}
```

- `allowBots` (default `false`): whether to accept bot-authored messages. Keep it `false` unless you explicitly need bot-to-bot flows.
- `streaming` (default `off`): Discord preview streaming mode (`off` | `partial` | `block` | `progress`). `progress` maps to `partial`.
- `draftChunk`: controls preview streaming chunk size and break style; larger values reduce edit frequency.
- `textChunkLimit` (default `2000`): outbound Discord message max chars per send/edit.

Discord native slash commands (auto-registered):

- `/help` or `/commands`
- `/whoami` or `/id`
- `/status`
- `/reset` or `/new`
- `/model [name|clear]`

### Telegram

1. Create a bot via [@BotFather](https://t.me/BotFather) and get the token.
2. Get your user ID (e.g. from [@userinfobot](https://t.me/userinfobot)).
3. Add your user ID to `allowFrom` to restrict who can use the bot.

```json
{
  "channels": {
    "telegram": {
      "enabled": true,
      "token": "YOUR_BOT_TOKEN",
      "allowFrom": ["YOUR_USER_ID"],
      "ackReaction": "👀",
      "ackReactionScope": "all",
      "accountId": "zongzhihui",
      "dmPolicy": "open",
      "groupPolicy": "allowlist",
      "groupAllowFrom": ["GROUP_ID"],
      "requireMention": true,
      "mentionPatterns": ["@工程师", "@engineer"],
      "groups": {
        "GROUP_ID": {
          "requireMention": true,
          "mentionPatterns": ["@engineer"]
        }
      }
    }
  }
}
```

Optional: set `"proxy": "http://localhost:7890"` (or your proxy URL) for network access.

Telegram ack reaction defaults:

- `ackReaction` default is `"👀"` (set empty string to disable emoji reaction).
- `ackReactionScope` default is `"all"` (`off` | `group-mentions` | `group-all` | `direct` | `all`).

Telegram Bot API behavior note:

- In **groups**, bots generally do **not** receive messages from other bots.
- For bot-to-bot scenarios, prefer **Telegram channels**. NextClaw now processes `channel_post` updates as inbound messages.

### Slack

Socket mode is the typical setup. You need a **Bot Token** and an **App-Level Token** (with `connections:write`).

```json
{
  "channels": {
    "slack": {
      "enabled": true,
      "mode": "socket",
      "botToken": "xoxb-...",
      "appToken": "xapp-...",
      "allowBots": false,
      "dm": { "enabled": true, "allowFrom": [] }
    }
  }
}
```

- `dm.enabled`: allow DMs to the bot.
- `dm.allowFrom`: restrict DMs to these user IDs; empty means allow all.
- `allowBots` (default `false`): whether bot-authored Slack messages can trigger replies.

### Feishu (Lark)

Create an app in the [Feishu open platform](https://open.feishu.com/), obtain App ID, App Secret, and (if using encryption) Encrypt Key and Verification Token.

```json
{
  "channels": {
    "feishu": {
      "enabled": true,
      "appId": "YOUR_APP_ID",
      "appSecret": "YOUR_APP_SECRET",
      "encryptKey": "",
      "verificationToken": "",
      "allowFrom": []
    }
  }
}
```

### DingTalk

Create an app in the [DingTalk open platform](https://open.dingtalk.com/) and get Client ID and Client Secret.

```json
{
  "channels": {
    "dingtalk": {
      "enabled": true,
      "clientId": "YOUR_CLIENT_ID",
      "clientSecret": "YOUR_CLIENT_SECRET",
      "allowFrom": []
    }
  }
}
```

### WeCom (Enterprise WeChat)

Create an internal app in the [WeCom admin console](https://work.weixin.qq.com/), then collect:

- `corpId` (Enterprise ID)
- `agentId` (application Agent ID)
- `secret` (application secret)
- `token` (callback token)

Set the callback URL to `http://<your-host>:<callbackPort><callbackPath>` and keep callback mode in plaintext (the runtime currently skips encrypted callback payloads).

```json
{
  "channels": {
    "wecom": {
      "enabled": true,
      "corpId": "YOUR_CORP_ID",
      "agentId": "1000002",
      "secret": "YOUR_APP_SECRET",
      "token": "YOUR_CALLBACK_TOKEN",
      "callbackPort": 18890,
      "callbackPath": "/wecom/callback",
      "allowFrom": []
    }
  }
}
```

### WhatsApp

WhatsApp typically requires a bridge (e.g. a companion service). Configure the bridge URL and optional allowlist:

```json
{
  "channels": {
    "whatsapp": {
      "enabled": true,
      "bridgeUrl": "ws://localhost:3001",
      "allowFrom": []
    }
  }
}
```

Use the running UI extension auth flow for channel login. `nextclaw channels login` now reports that login has moved to the UI flow.

### Email

Configure IMAP (inbox) and SMTP (sending). The agent can read and reply to emails.

```json
{
  "channels": {
    "email": {
      "enabled": true,
      "consentGranted": true,
      "imapHost": "imap.example.com",
      "imapPort": 993,
      "imapUsername": "you@example.com",
      "imapPassword": "YOUR_PASSWORD",
      "imapMailbox": "INBOX",
      "imapUseSsl": true,
      "smtpHost": "smtp.example.com",
      "smtpPort": 587,
      "smtpUsername": "you@example.com",
      "smtpPassword": "YOUR_PASSWORD",
      "smtpUseTls": true,
      "fromAddress": "you@example.com",
      "autoReplyEnabled": true,
      "pollIntervalSeconds": 30,
      "allowFrom": []
    }
  }
}
```

Set `consentGranted` to `true` after you understand that the agent will read and send mail. Use `allowFrom` to restrict to certain sender addresses if desired.

### QQ

Use the QQ open platform app credentials.

```json
{
  "channels": {
    "qq": {
      "enabled": true,
      "appId": "YOUR_APP_ID",
      "secret": "YOUR_SECRET",
      "markdownSupport": false,
      "allowFrom": []
    }
  }
}
```

After changing channel config, NextClaw hot-reloads channel runtime automatically when the gateway is running.

---

## Tools

### Web search (Bocha default; Tavily, Brave, and Exa optional)

Use `nextclaw search` with a running host. Bocha is the default. Tavily supports retrieval depth and synthesized answers; Exa supports semantic search with extracted content.

```bash
nextclaw search show --json
nextclaw search provider exa --api-key-env MY_EXA_KEY --json
nextclaw search configure --provider exa --enabled-provider exa tavily --max-results 10 --json
nextclaw search provider tavily --api-key-env MY_TAVILY_KEY --search-depth advanced --include-answer true --json
nextclaw search show --json
```

`search configure --enabled-provider` replaces the enabled list; `--clear-enabled-providers` disables all. `--max-results` accepts 1–50. All four providers support `--api-key-env`, `--clear-api-key` and `--base-url`. Bocha additionally supports `--summary true|false`, `--freshness` and `--docs-url`; Tavily supports `--search-depth basic|advanced` and `--include-answer true|false`. Options for another provider are rejected. Use `search show` to confirm saved settings; it does not test the upstream search service.

### Command execution (exec)

Allow the agent to run shell commands:

```json
{
  "tools": {
    "exec": { "timeout": 60 }
  },
  "restrictToWorkspace": false
}
```

- `timeout`: max seconds per command.
- `restrictToWorkspace`: if `true`, commands are restricted to the agent workspace directory; if `false`, the agent can run commands in other paths (use with care).

---

## Cron

### Cron

Schedule one-off or recurring tasks. The agent receives the message at the scheduled time.

List jobs:

```bash
nextclaw cron list
```

Add a one-time job (run at a specific time, ISO format):

```bash
nextclaw cron add -n "reminder" -m "Stand up and stretch" --at "2026-02-15T09:00:00"
```

Add a recurring job (cron expression):

```bash
nextclaw cron add -n "daily-summary" -m "Summarize yesterday" -c "0 9 * * *"
```

Add a job that runs every N seconds:

```bash
nextclaw cron add -n "ping" -m "Ping" -e 3600
```

Optional: run the job in a specific NCP session:

```bash
nextclaw cron add -n "follow-up" -m "Continue the existing work" -e 3600 --session <session-id>
```

Optional: ask the scheduled agent to send through a channel with the `message` tool:

```bash
nextclaw cron add -n "daily" -m "Create a daily briefing, then use the message tool to send it to weixin:<recipient>." -c "0 9 * * *"
```

List all jobs by default, or only enabled ones if needed:

```bash
nextclaw cron list
nextclaw cron list --enabled-only
```

Remove or change a job's enabled state:

```bash
nextclaw cron remove <jobId>
nextclaw cron enable <jobId>
nextclaw cron disable <jobId>
```

Run a job once (e.g. for testing):

```bash
nextclaw cron run <jobId>
```

### Session-Bound Follow-Up

If you want a scheduled task to continue an existing investigation or conversation, pass `--session <session-id>` when creating the job.

Example:

```bash
nextclaw cron add -n "follow-up" -m "Continue the existing work and report only meaningful changes" -e 1800 --session <session-id>
```

---

## UI (optional)

You can tune the UI server in config:

```json
{
  "ui": {
    "enabled": true,
    "host": "0.0.0.0",
    "port": 55667,
    "open": false
  }
}
```

- `enabled`: whether the UI server is started with the gateway (e.g. when using `nextclaw start`).
- `host` / `port`: bind address and port; `ui.host` is read-only in practice (CLI start paths always enforce `0.0.0.0`).
- `open`: open the default browser when the UI starts.

Default URL when using `nextclaw start`: **http://127.0.0.1:55667**.

NextClaw binds UI to `0.0.0.0` by default and attempts to detect/print a public IP-based URL at startup.

---

## Troubleshooting

| Issue                                       | What to check                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| **401 / invalid API key**                   | Verify the provider `apiKey` and `apiBase` in config or UI. Ensure no extra spaces or wrong key.                                                                                                                                                                                                                                                       |
| **Unknown model**                           | Confirm the model ID is supported by your provider (e.g. OpenRouter model list).                                                                                                                                                                                                                                                                       |
| **No replies on a channel**                 | Run `nextclaw status --json`, `nextclaw channels status`, and `nextclaw logs query --since 2h --domain channel.delivery --json`. Use the returned correlation id to query the full operation. If no inbound event exists, local logs cannot prove whether the external platform delivered the message; send a new unique test message and check again. |
| **Port already in use**                     | Change `ui.port` in config or use `--ui-port` when starting. Default UI port is 55667, gateway 18790.                                                                                                                                                                                                                                                  |
| **Port connects but the UI never responds** | This usually means the target port is occupied by a stale or wrong listener instead of a healthy NextClaw HTTP server. Newer `nextclaw start` now preflights the UI port and fails fast with diagnostics. On the server, run `ss -ltnp                                                                                                                 | grep 55667`or`lsof -iTCP:55667 -sTCP:LISTEN -n -P`, then free the port or restart with `--ui-port <port>`. |
| **Public browser access returns 502**       | First verify `curl http://127.0.0.1:55667/api/health` on the server. If it is `200`, your reverse proxy is misconfigured. Make sure it proxies to `http://127.0.0.1:55667` instead of `https://127.0.0.1:55667`, and that `443` is terminated by Nginx/Caddy rather than NextClaw itself.                                                              |
| **Config not loading**                      | Ensure `NEXTCLAW_HOME` (if set) points to the directory that contains `config.json`. Run `nextclaw status` to see which config file is used.                                                                                                                                                                                                           |
| **Agent not responding in CLI**             | Run `nextclaw init` if you have not yet; ensure a provider and model are set and the provider key is valid.                                                                                                                                                                                                                                            |

---

### Headless execution

Use `nextclaw exec` from scripts, CI, or a pipeline. It accepts prompt arguments, piped stdin, `--agent`, `--session`, `--model`, `--timeout <ms>`, and `--format text|json|jsonl`. Without `--session`, each invocation uses a new `exec:<uuid>` session. Text writes only the final reply to stdout; JSON and JSONL are machine-readable, while diagnostics are written to stderr. Exit codes are `0` for success, `2` for invalid input, `130` for cancellation/timeout, and `1` for runtime failures.

```bash
nextclaw exec "Summarize the workspace" > summary.txt
cat context.txt | nextclaw exec --format json "Analyze this context" | jq
nextclaw exec --format jsonl --timeout 30000 "Run the checks"
```

For in-process Node.js use, install the experimental Harness package:

```bash
pnpm add @nextclaw/harness
```

```ts
import { NextclawHarness } from "@nextclaw/harness";

const harness = new NextclawHarness();
await harness.start();
try {
  const result = await harness.runTask({ input: "Summarize the workspace" });
  console.log(result.text);
} finally {
  await harness.dispose();
}
```

## External collaboration / 外部协作

`nextclaw collaboration` connects GitHub, Linear and official discussions to persistent local Codex tasks (Node.js 22.13+). Reuse local platform CLI login with `connect`, verify identity with `check`, then `start`. Invite an issue using `agent:mozhao`; later comments reuse the same task. Use `/agent pause`, `/agent resume`, `/agent cancel` and `/agent status` as standalone comments. `status` and `show` inspect state without model calls. `stop` preserves bindings; `restart` resumes. `migrate-discussion` imports a stopped official listener without replay. See the documentation command catalog and collaboration guide for setup, signed peer trust and recovery. The host owns platform replies; agents return final text or COLLABORATION_QUIET instead of posting a second reply.
