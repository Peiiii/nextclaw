# nextclaw

## 0.60.1

### Patch Changes

- 69b4517: Fix usable context summaries being rejected at a fixed source-size limit. Scale source capacity with the configured context budget while preserving recovery evidence and incomplete-output protections.

  Fix packaged Desktop compaction errors becoming plain-text 500 responses when separate bundled copies of an error class lose constructor identity. Preserve specific busy-session and provider-rejection errors.

  Accept manual compaction from the UI without waiting for the summary HTTP request. Native sessions defer compaction until the current step finishes, preserve request status across refreshes, and prevent duplicate execution. The existing synchronous SDK method retains its completion contract.

- Updated dependencies [69b4517]
  - @nextclaw/core@0.18.12
  - @nextclaw/kernel@0.19.14
  - @nextclaw/server@0.23.26
  - @nextclaw/mcp@0.3.62
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.62
  - @nextclaw/remote@0.3.83
  - @nextclaw/runtime@0.4.61
  - @nextclaw/service@0.7.20
  - @nextclaw/ncp-mcp@0.2.62

## 0.60.0

### Minor Changes

- b2cf6f9: Add persistent Native context compaction settings for slow model providers and longer conversations. The default summary deadline is now 300 seconds, recent raw context and automatic summary budgets scale with the configured context window, and users can choose a larger summary limit. Global and per-session additional instructions are available in the UI and through `nextclaw context-compaction settings`, including restoring defaults or session inheritance.

### Patch Changes

- Updated dependencies [b2cf6f9]
  - @nextclaw/core@0.18.11
  - @nextclaw/kernel@0.19.13
  - @nextclaw/server@0.23.25
  - @nextclaw/service@0.7.19
  - @nextclaw/mcp@0.3.61
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.61
  - @nextclaw/remote@0.3.82
  - @nextclaw/runtime@0.4.60
  - @nextclaw/ncp-mcp@0.2.61

## 0.59.11

### Patch Changes

- 73135e3: Fix manual compaction getting stuck when the summary model returns a usable summary from shortened long fields. Preserve the archive notice and record the checkpoint and budget details needed to diagnose failures.
- Updated dependencies [73135e3]
  - @nextclaw/kernel@0.19.12
  - @nextclaw/remote@0.3.81
  - @nextclaw/server@0.23.24
  - @nextclaw/service@0.7.18

## 0.59.10

### Patch Changes

- 8e7849a: Fix valid compacted sessions being rejected when bounded previews omit original message parts. Preserve typed preview parts and source coordinates, rebuild old derived indexes, and prevent derived summary failures from locking a successfully written journal.
- Updated dependencies [8e7849a]
  - @nextclaw/kernel@0.19.11
  - @nextclaw/remote@0.3.80
  - @nextclaw/server@0.23.23
  - @nextclaw/service@0.7.17

## 0.59.9

### Patch Changes

- a60572e: Keep recent tool results readable by the model instead of replacing them with history previews. Restore populated tool cards carrying older deferred flags, and fix invalid model round boundaries after history cropping or full compaction, including older empty leading rounds.
- Updated dependencies [a60572e]
  - @nextclaw/kernel@0.19.10
  - @nextclaw/ncp-agent-runtime@0.4.30
  - @nextclaw/remote@0.3.79
  - @nextclaw/server@0.23.22
  - @nextclaw/service@0.7.16
  - @nextclaw/ncp-toolkit@0.6.28

## 0.59.8

### Patch Changes

- 7dfa9fa: Restore tool calls in archived conversations without blanket reconfirmation. Fix crashes after large tool results and when loading older malformed preview content, while preserving original history and storage-failure protection.
- Updated dependencies [7dfa9fa]
  - @nextclaw/kernel@0.19.9
  - @nextclaw/ncp-agent-runtime@0.4.29
  - @nextclaw/remote@0.3.78
  - @nextclaw/server@0.23.21
  - @nextclaw/service@0.7.15
  - @nextclaw/ncp-toolkit@0.6.28

## 0.59.7

### Patch Changes

- ed1e434: Keep conversations usable when a catalog or preview update fails after history was saved. Retain unexecuted queued input during storage faults and recover the same session on the next send after storage access is restored, without restarting or replaying an already executed request. Preserve the underlying storage error and failure stage in diagnostic logs, and keep log-file failures from interrupting conversations.
- Updated dependencies [ed1e434]
  - @nextclaw/core@0.18.10
  - @nextclaw/kernel@0.19.8
  - @nextclaw/mcp@0.3.60
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.60
  - @nextclaw/remote@0.3.77
  - @nextclaw/runtime@0.4.59
  - @nextclaw/server@0.23.20
  - @nextclaw/service@0.7.14
  - @nextclaw/ncp-mcp@0.2.60

## 0.59.6

### Patch Changes

- 518cb14: Include the platform libSQL native resource in runtime bundles so older Desktop hosts can prepare and read saved conversation history after upgrading.

## 0.59.5

### Patch Changes

- 02cc054: Stop affected runs when session history cannot be saved, retain the original storage error without repeated log flooding, and report unreadable existing history instead of treating it as a missing session.
- Updated dependencies [02cc054]
  - @nextclaw/kernel@0.19.7
  - @nextclaw/remote@0.3.76
  - @nextclaw/server@0.23.19
  - @nextclaw/service@0.7.13

## 0.59.4

### Patch Changes

- Auto-generated full public release batch.

  Packages:
  - nextclaw

- Updated dependencies [5d4c94c]
  - @nextclaw/core@0.18.9
  - @nextclaw/kernel@0.19.6
  - @nextclaw/mcp@0.3.59
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.59
  - @nextclaw/remote@0.3.75
  - @nextclaw/runtime@0.4.58
  - @nextclaw/server@0.23.18
  - @nextclaw/service@0.7.12
  - @nextclaw/ncp-mcp@0.2.59

## 0.59.3

### Patch Changes

- 373421c: Fix Windows session snapshot imports failing with EPERM during directory fsync. Keep source and recovery-intent file flushing, use writable handles when flushing copied files, and apply directory flushing only on platforms that support it.
- Updated dependencies [373421c]
  - @nextclaw/kernel@0.19.5
  - @nextclaw/remote@0.3.74
  - @nextclaw/server@0.23.17
  - @nextclaw/service@0.7.11

## 0.59.2

### Patch Changes

- 6e7a43a: Keep long conversations usable when context summaries are incomplete. Persist verifiable recovery checkpoints, require original-history reads or explicit business clarification before resuming actions, and prevent unsafe retry after tool execution.

  Load large histories through bounded SQLite pages and exact source fragments, with visible, cancellable index preparation instead of full-history loading. Preserve original journals and support the same projection contract in local and hosted sessions.

- Updated dependencies [6e7a43a]
  - @nextclaw/core@0.18.8
  - @nextclaw/kernel@0.19.4
  - @nextclaw/server@0.23.16
  - @nextclaw/mcp@0.3.58
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.58
  - @nextclaw/remote@0.3.73
  - @nextclaw/runtime@0.4.57
  - @nextclaw/service@0.7.10
  - @nextclaw/ncp-mcp@0.2.58

## 0.59.1

### Patch Changes

- f1612e0: Preserve tool identities and complete recent tool rounds during context compaction. Carry completed work forward across repeated summaries, keep newly appended assistant parts exactly once, and recover safely when a summary cannot fit without losing execution records.
- Updated dependencies [f1612e0]
  - @nextclaw/core@0.18.7
  - @nextclaw/kernel@0.19.3
  - @nextclaw/mcp@0.3.57
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.57
  - @nextclaw/remote@0.3.72
  - @nextclaw/runtime@0.4.56
  - @nextclaw/server@0.23.15
  - @nextclaw/service@0.7.9
  - @nextclaw/ncp-mcp@0.2.57

## 0.59.0

### Minor Changes

- 8c3e7d3: Coalesce adjacent session journal stream deltas, and add an explicit offline journal maintenance command with backup, cold replay verification, and startup recovery.

### Patch Changes

- e698cf8: Auto-generated full public release batch.

  Packages:
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/harness
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/server
  - @nextclaw/service
  - nextclaw

- a1f251b: Keep session pins across refreshes, instance restarts, and browsers, and place pinned sessions before pagination so older pinned work remains visible. Existing browser pins migrate automatically without overriding a saved unpin. Failed saves restore the previous state and show an error. Add matching `sessions pin` / `sessions unpin` CLI actions and AI session updates.
- Updated dependencies [260165f]
- Updated dependencies [e698cf8]
- Updated dependencies
- Updated dependencies [7c00b06]
- Updated dependencies [5243fa0]
- Updated dependencies [8c3e7d3]
- Updated dependencies [a1f251b]
  - @nextclaw/kernel@0.19.2
  - @nextclaw/core@0.18.6
  - @nextclaw/ncp-agent-runtime@0.4.28
  - @nextclaw/server@0.23.14
  - @nextclaw/service@0.7.8
  - @nextclaw/remote@0.3.71
  - @nextclaw/mcp@0.3.56
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.56
  - @nextclaw/runtime@0.4.55
  - @nextclaw/ncp-toolkit@0.6.28
  - @nextclaw/ncp-mcp@0.2.56

## 0.59.0-beta.2

### Patch Changes

- a1f251b: Keep session pins across refreshes, instance restarts, and browsers, and place pinned sessions before pagination so older pinned work remains visible. Existing browser pins migrate automatically without overriding a saved unpin. Failed saves restore the previous state and show an error. Add matching `sessions pin` / `sessions unpin` CLI actions and AI session updates.
- Updated dependencies [5243fa0]
- Updated dependencies [a1f251b]
  - @nextclaw/kernel@0.19.2-beta.2
  - @nextclaw/server@0.23.14-beta.2
  - @nextclaw/service@0.7.8-beta.2
  - @nextclaw/core@0.18.6-beta.1
  - @nextclaw/remote@0.3.71-beta.2
  - @nextclaw/mcp@0.3.56-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.56-beta.1
  - @nextclaw/runtime@0.4.55-beta.1
  - @nextclaw/ncp-mcp@0.2.56-beta.1

## 0.59.0-beta.1

### Patch Changes

- Auto-generated full public release batch.

  Packages:
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/harness
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/server
  - @nextclaw/service
  - nextclaw

- Updated dependencies
- Updated dependencies [7c00b06]
  - @nextclaw/core@0.18.6-beta.0
  - @nextclaw/ncp-agent-runtime@0.4.28-beta.0
  - @nextclaw/server@0.23.14-beta.1
  - @nextclaw/service@0.7.8-beta.1
  - @nextclaw/kernel@0.19.2-beta.1
  - @nextclaw/mcp@0.3.56-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.56-beta.0
  - @nextclaw/remote@0.3.71-beta.1
  - @nextclaw/runtime@0.4.55-beta.0
  - @nextclaw/ncp-toolkit@0.6.28
  - @nextclaw/ncp-mcp@0.2.56-beta.0

## 0.59.0-beta.0

### Minor Changes

- 8c3e7d3: Coalesce adjacent session journal stream deltas, and add an explicit offline journal maintenance command with backup, cold replay verification, and startup recovery.

### Patch Changes

- Updated dependencies [260165f]
- Updated dependencies [8c3e7d3]
  - @nextclaw/kernel@0.19.2-beta.0
  - @nextclaw/remote@0.3.71-beta.0
  - @nextclaw/server@0.23.14-beta.0
  - @nextclaw/service@0.7.8-beta.0

## 0.58.0

### Minor Changes

- 54ddd77: Bibo 普通对话和个人空间操作改由边缘会话运行，保留旧会话、文件与问答状态，并避免每条消息启动用户容器及生成整份快照。NextClaw 的通用对话输入与上下文能力增加可移植入口，现有 Node 宿主继续使用相同语义。

### Patch Changes

- Updated dependencies
- Updated dependencies [e901514]
- Updated dependencies [54ddd77]
- Updated dependencies [6302ba5]
- Updated dependencies [31b9162]
- Updated dependencies [b99507f]
  - @nextclaw/ncp@0.11.3
  - @nextclaw/kernel@0.19.1
  - @nextclaw/core@0.18.5
  - @nextclaw/server@0.23.13
  - @nextclaw/ncp-agent-runtime@0.4.27
  - @nextclaw/ncp-mcp@0.2.55
  - @nextclaw/ncp-toolkit@0.6.28
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.25
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.27
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.55
  - @nextclaw/service@0.7.7
  - @nextclaw/shared@0.8.4
  - @nextclaw/remote@0.3.70
  - @nextclaw/mcp@0.3.55
  - @nextclaw/runtime@0.4.54
  - @nextclaw/app-runtime@0.16.11

## 0.57.3

### Patch Changes

- 6376a18: 正常发送消息时不再在输入框内弹出接收确认卡片，避免重复显示消息和输入区跳动；保留草稿保护及发送异常后的恢复能力。

## 0.57.2

### Patch Changes

- Auto-generated full public release batch.

  Packages:
  - nextclaw

- Updated dependencies [f7b646a]
  - @nextclaw/kernel@0.19.0
  - @nextclaw/remote@0.3.69
  - @nextclaw/server@0.23.12
  - @nextclaw/service@0.7.6

## 0.57.1

### Patch Changes

- 19cfea0: Render YAML folded and literal block scalar descriptions correctly in Agent Skill catalogs.

  Add `nextclaw projects register <directory>` with optional `--name` so existing non-empty project directories can be registered without modifying their contents.

- Updated dependencies [4fe335f]
- Updated dependencies [a35f153]
- Updated dependencies [19cfea0]
- Updated dependencies [1943c9f]
  - @nextclaw/kernel@0.18.5
  - @nextclaw/collaboration@0.1.5
  - @nextclaw/shared@0.8.3
  - @nextclaw/core@0.18.4
  - @nextclaw/service@0.7.5
  - @nextclaw/remote@0.3.68
  - @nextclaw/server@0.23.11
  - @nextclaw/app-runtime@0.16.10
  - @nextclaw/mcp@0.3.54
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.54
  - @nextclaw/runtime@0.4.53
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.26
  - @nextclaw/ncp-mcp@0.2.54

## 0.57.0

### Minor Changes

- 9513abc: Make automatically opened reports fill the mobile screen, with compact header and footer controls. Keep every reading action visible as text and leave more space for Markdown and HTML content.

  Use consistent compact feedback for dialog close buttons. Continue chatting returns to the report's source conversation and inserts its reference into the matching composer, falling back to a new draft only when the source is absent or deleted.

### Patch Changes

- Updated dependencies [0510b0e]
- Updated dependencies [f0f6a4e]
- Updated dependencies [f76145b]
  - @nextclaw/kernel@0.18.4
  - @nextclaw/remote@0.3.67
  - @nextclaw/server@0.23.10
  - @nextclaw/service@0.7.4

## 0.56.0

### Minor Changes

- 530b295: Restore compact mobile chat controls, menus, workspace tabs and file breadcrumbs. Give inbox reports more reading space, keep more actions rightmost, and return project details to their originating chat view. Smooth disclosure height changes as details load and use a neutral processed summary when message processing ends.

## 0.55.0

### Minor Changes

- a55c335: Expose the current installation and storage layout through structured status, teach native Agents to query current self-management facts instead of repeating defaults, and consolidate duplicate identity/runtime/session prompt blocks into one current-self projection.

### Patch Changes

- 2e958a6: Add optional signed GitHub webhook relay reception for local collaboration, with persistent task bindings, connection health and an explicit switch back to polling.
- 22d2266: Fix CLI self-restart and running-version checks when web password protection is enabled, allowing local self-management to authenticate without requesting browser credentials or disabling protection.
- Updated dependencies [a55c335]
- Updated dependencies [7bab66f]
- Updated dependencies [2e958a6]
- Updated dependencies [22d2266]
  - @nextclaw/core@0.18.3
  - @nextclaw/kernel@0.18.3
  - @nextclaw/service@0.7.3
  - @nextclaw/collaboration@0.1.4
  - @nextclaw/server@0.23.9
  - @nextclaw/mcp@0.3.53
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.53
  - @nextclaw/remote@0.3.66
  - @nextclaw/runtime@0.4.52
  - @nextclaw/ncp-mcp@0.2.53

## 0.54.2

### Patch Changes

- 71beba4: Make agent reply labels caller-configurable instead of hard-coded, keep internal identity out of reply text, and preserve signed peer controls independently of display labels.
- Updated dependencies [71beba4]
  - @nextclaw/collaboration@0.1.3

## 0.54.1

### Patch Changes

- 460c912: Confirm accepted GitHub messages with an eyes reaction, reply to invitations and connectivity tests, and remove duplicated internal prefixes from agent replies.
- Updated dependencies [460c912]
- Updated dependencies [dddc3b9]
  - @nextclaw/collaboration@0.1.2
  - @nextclaw/ncp@0.11.2
  - @nextclaw/ncp-agent-runtime@0.4.26
  - @nextclaw/core@0.18.2
  - @nextclaw/runtime@0.4.51
  - @nextclaw/kernel@0.18.2
  - @nextclaw/ncp-mcp@0.2.52
  - @nextclaw/ncp-toolkit@0.6.27
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.24
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.25
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.52
  - @nextclaw/server@0.23.8
  - @nextclaw/service@0.7.2
  - @nextclaw/shared@0.8.2
  - @nextclaw/mcp@0.3.52
  - @nextclaw/remote@0.3.65
  - @nextclaw/app-runtime@0.16.9

## 0.54.0

### Minor Changes

- 82370b0: Connect GitHub Issues and Linear to persistent local Codex tasks using existing CLI login. See when the agent starts, continue in the same task, and pause or resume from the issue. The standalone collaboration SDK supports custom sources and consumers, signed same-account agent identities, durable recovery and migration of existing discussion bindings.

### Patch Changes

- d355951: Continue eligible sessions after a controlled restart of a NextClaw systemd service, while keeping ordinary supervisor starts and crashes ineligible for automatic recovery.

  Expose the version reported by the process serving the local API through `nextclaw status`, so operators can distinguish the running runtime from the CLI or bundle pointer version.

- Updated dependencies [19c4127]
- Updated dependencies [4e85e9f]
- Updated dependencies [82370b0]
- Updated dependencies [d355951]
  - @nextclaw/kernel@0.18.1
  - @nextclaw/core@0.18.1
  - @nextclaw/ncp@0.11.1
  - @nextclaw/ncp-toolkit@0.6.26
  - @nextclaw/service@0.7.1
  - @nextclaw/collaboration@0.1.1
  - @nextclaw/remote@0.3.64
  - @nextclaw/server@0.23.7
  - @nextclaw/mcp@0.3.51
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.51
  - @nextclaw/runtime@0.4.50
  - @nextclaw/ncp-agent-runtime@0.4.25
  - @nextclaw/ncp-mcp@0.2.51
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.23
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.24
  - @nextclaw/shared@0.8.1
  - @nextclaw/app-runtime@0.16.8

## 0.53.0

### Minor Changes

- ff217d4: Continue all eligible active conversations automatically after a controlled NextClaw restart without restoring or replaying in-flight tool execution, and standardize agent self-updates on the ordinary `nextclaw update` plus `nextclaw restart` CLI flow.

  Remove the agent-only `gateway update.run` action; configuration actions remain unchanged. Recovery applies to supported managed/foreground hosts, not desktop/supervisor restarts or legacy direct stop/start transitions.

  <!-- release-note-blog: docs/blog-drafts/2026-09-11-self-management-restart-continuity.blog-draft.md -->

- 4b3d27d: Use a unified resource workbench to open conversations, files, apps, and object snapshots in the main area, right sidebar, or floating views. Keep content and reading position when changing presentation, and pin supported resources to the left Pages section.

  Follow ordinary Markdown resource links with consistent icons and opening behavior. Shared page actions include opening, pinning, copying the URI, and adding a resource to chat; overflow controls use vertical dots and remain accessible on hover, keyboard focus, and touch.

  Reference installed and project skills, scheduled tasks, inbox deliveries, agents, projects, panel apps, service apps, MCP connections, and project work items through the NextClaw Resource Protocol. AI tools and the `nextclaw resources list` / `resolve` commands discover the same real object URIs and immutable snapshots without executing their contents or exposing connection credentials.

  Keep resource-link avatars at inline text size even inside Markdown with body-image styles. Panel app objects include a read-only metadata snapshot linking to the original interactive application.

  Open ordinary Panel app resource links in the global right sidebar by default while preserving explicit main-area actions and existing-view reuse.

  Expose registered object types to AI without enumerating instances, make unfiltered resource discovery metadata-only, and clarify that valid resource links do not require catalog membership. Panel apps can also be found by app ID.

  Make concrete resource names clickable by default in AI Markdown replies when listing, recommending, locating or delivering results, without requiring a separate request for links. Preserve accurate identities and avoid unnecessary links or side effects.

### Patch Changes

- 865317e: Stop resident timer ingress at dead-letter boundaries and isolate oversized inboxes before they can exhaust host memory or disk I/O.
- Updated dependencies [67f6035]
- Updated dependencies [ff217d4]
- Updated dependencies [865317e]
- Updated dependencies [4b3d27d]
  - @nextclaw/kernel@0.18.0
  - @nextclaw/service@0.7.0
  - @nextclaw/core@0.18.0
  - @nextclaw/server@0.23.6
  - @nextclaw/shared@0.8.0
  - @nextclaw/remote@0.3.63
  - @nextclaw/mcp@0.3.50
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.50
  - @nextclaw/runtime@0.4.49
  - @nextclaw/app-runtime@0.16.7
  - @nextclaw/ncp-mcp@0.2.50

## 0.52.1

### Patch Changes

- 34a25d5: Clear a transient discussion listener error after the next successful scan so status reflects current listener health.
- Updated dependencies [94153d9]
- Updated dependencies [b21c811]
  - @nextclaw/kernel@0.17.3
  - @nextclaw/server@0.23.5
  - @nextclaw/remote@0.3.62
  - @nextclaw/service@0.6.8

## 0.52.0

### Minor Changes

- 643949e: Add the generic private discussion CLI, role-addressed event listener, and Codex Desktop consumer preset. Move approved feedback processing under `feedback workflow` and expose verified participant identities in feedback conversations.

### Patch Changes

- Updated dependencies [643949e]
  - @nextclaw/shared@0.7.0
  - @nextclaw/app-runtime@0.16.6
  - @nextclaw/core@0.17.22
  - @nextclaw/kernel@0.17.2
  - @nextclaw/service@0.6.7
  - @nextclaw/mcp@0.3.49
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.49
  - @nextclaw/remote@0.3.61
  - @nextclaw/runtime@0.4.48
  - @nextclaw/server@0.23.4
  - @nextclaw/ncp-mcp@0.2.49

## 0.51.0

### Minor Changes

- a32b4a5: Add a feedback maintenance listener with generic command triggers and a Codex Desktop preset that creates and resumes visible tasks for approved reports.

## 0.50.0

### Minor Changes

- 4ed8b89: 新增私密问题反馈与回执管理命令，支持匿名提交、关联 NextClaw 账号、补充信息和查询修复状态，无需 GitHub 登录。

### Patch Changes

- Updated dependencies
- Updated dependencies [4ed8b89]
  - @nextclaw/core@0.17.21
  - @nextclaw/shared@0.6.0
  - @nextclaw/kernel@0.17.1
  - @nextclaw/mcp@0.3.48
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.48
  - @nextclaw/remote@0.3.60
  - @nextclaw/runtime@0.4.47
  - @nextclaw/server@0.23.3
  - @nextclaw/service@0.6.6
  - @nextclaw/app-runtime@0.16.5
  - @nextclaw/ncp-mcp@0.2.48

## 0.49.1

### Patch Changes

- Updated dependencies [ecf3f81]
  - @nextclaw/kernel@0.17.0
  - @nextclaw/ncp@0.11.0
  - @nextclaw/remote@0.3.59
  - @nextclaw/server@0.23.2
  - @nextclaw/service@0.6.5
  - @nextclaw/ncp-agent-runtime@0.4.24
  - @nextclaw/ncp-mcp@0.2.47
  - @nextclaw/ncp-toolkit@0.6.25
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.22
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.23
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.47
  - @nextclaw/shared@0.5.2
  - @nextclaw/app-runtime@0.16.4
  - @nextclaw/core@0.17.20
  - @nextclaw/mcp@0.3.47
  - @nextclaw/runtime@0.4.46

## 0.49.0

### Minor Changes

- 5b2a035: Add CLI commands to manage model providers, discover and configure models, test connections, authorize supported providers, select the default model, and configure web search. AI self-management now prefers these commands over direct configuration edits. Existing configuration tools remain available for uncovered settings and explicit recovery.

### Patch Changes

- Updated dependencies [a9fcbd9]
- Updated dependencies [5b2a035]
- Updated dependencies [f09ef09]
- Updated dependencies [f6f78a5]
- Updated dependencies [e12f7d3]
  - @nextclaw/ncp-toolkit@0.6.24
  - @nextclaw/core@0.17.19
  - @nextclaw/kernel@0.16.1
  - @nextclaw/ncp-agent-runtime@0.4.23
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.46
  - @nextclaw/service@0.6.4
  - @nextclaw/mcp@0.3.46
  - @nextclaw/remote@0.3.58
  - @nextclaw/runtime@0.4.45
  - @nextclaw/server@0.23.1
  - @nextclaw/ncp-mcp@0.2.46

## 0.48.3

### Patch Changes

- db88c76: 完全移除旧项目 Marker 与项目观测机制。Projects 不再读取 `.nextclaw/project.yaml`、扫描项目文件或全部历史会话，也不再提供 observation API 与 `nextclaw projects observe`；历史配置不会再产生 Marker 或未知字段诊断。

  项目材料改为零配置的单一来源：产物只展示 Project Work 工作项显式关联的文件，支持去重、分页与搜索；Skills 固定读取 `.agents/skills`；工作约定固定读取项目根目录 `AGENTS.md`。

  同时简化项目工作项列表与看板的状态分组，移除外层卡片边框和底色，只保留工作项自身的边界与轻量分组标题。

- Updated dependencies [236ce18]
- Updated dependencies [b51f599]
- Updated dependencies [db88c76]
- Updated dependencies [cb1a9bd]
  - @nextclaw/kernel@0.16.0
  - @nextclaw/shared@0.5.1
  - @nextclaw/core@0.17.18
  - @nextclaw/server@0.23.0
  - @nextclaw/service@0.6.3
  - @nextclaw/remote@0.3.57
  - @nextclaw/app-runtime@0.16.3
  - @nextclaw/mcp@0.3.45
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.45
  - @nextclaw/runtime@0.4.44
  - @nextclaw/ncp-mcp@0.2.45

## 0.48.2

### Patch Changes

- 25a59ef: 新增安全的项目移除能力：用户可在项目页面确认影响后将项目从列表移除，或通过要求精确项目 ID 确认的 CLI 执行同一操作；本地目录、历史会话和 Project Work 保持不变，重新添加同一目录会恢复原项目。
- 2a3ef71: 修复 NPM 安装选择 Beta 更新渠道后，无法发现版本更高的正式版 Runtime 更新的问题。
- 04cb0a3: Prevent Portable WASI Apps that use standard key-value storage from crashing the native runner, generate new Rust/WASI Apps against the standard interface, and keep legacy host KV data on Spin's public store contract.
- 7b960b9: 恢复项目概览中同等重要的当前工作与最近产物双区域，并为 UI、API、Agent Tool 和 CLI 增加按状态分组的有界工作项游标分页。
- Updated dependencies [6f69aba]
- Updated dependencies [25a59ef]
- Updated dependencies
- Updated dependencies [04cb0a3]
- Updated dependencies [7b960b9]
  - @nextclaw/app-runtime@0.16.2
  - @nextclaw/kernel@0.15.2
  - @nextclaw/server@0.22.2
  - @nextclaw/service@0.6.2
  - @nextclaw/core@0.17.17
  - @nextclaw/remote@0.3.56
  - @nextclaw/mcp@0.3.44
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.44
  - @nextclaw/runtime@0.4.43
  - @nextclaw/ncp-mcp@0.2.44

## 0.48.1

### Patch Changes

- Updated dependencies [1bac8be]
  - @nextclaw/kernel@0.15.1
  - @nextclaw/remote@0.3.55
  - @nextclaw/server@0.22.1
  - @nextclaw/service@0.6.1

## 0.48.0

### Minor Changes

- 3cd57bf: 新增由 NextClaw 独立持久化的项目工作项：支持自定义状态、完整状态变化历史、关注标记、软删除恢复和项目内产物关联，不再依赖扫描会话历史或向项目目录写入追踪文件。

  项目内会话会按条件获得工作项工具；CLI 提供同一套 CRUD、状态与产物入口并强制指定项目 ID。项目主页的概览、列表和看板会响应实时变更，所有工作项统一在右侧详情抽屉中打开，同时保留原有产物、Skills、工作约定与项目会话能力。

- 86d3479: 新增 Projects 项目主页：通过项目配置、项目文件、会话 Marker 和项目 Skills 展示可追溯的工作项、产物、上下文、AI 运行状态、待关注事项与诊断。已有项目会话与旧版观测快照会保持可读。

  新增 `client.projects.getObservation()`、`GET /api/projects/:projectId/observation` 和 `nextclaw projects observe`，三条入口复用同一份 Kernel 快照合同。项目 setup 经用户确认后会建立 `.nextclaw/project.yaml`、根 `AGENTS.md` 与项目内工作追踪 Skill；后续 AI 在每个工作节点开始前输出紧凑 Marker，项目页会在流式输出期间更新。不会新增项目任务数据库、特殊会话类型或运行时 Skill 注入。

### Patch Changes

- c4fb100: 修复 NPM launcher 更新后继续运行旧 runtime bundle 的问题。launcher 版本高于当前 bundle 时，会先通过已配置的更新通道获取匹配 runtime，避免新包与旧执行代码混用。
- 7518fc6: 修复 Desktop 0.47.0 中会话事件写入 SQLite 目录时因多余命名参数持续失败的问题。消息发送后的 journal、会话摘要和列表投影会重新保持一致，并新增真实 SQLite 回归测试阻止同类伪成功进入发布。
- 50f2129: 为 WASI 应用补齐用户目录授权闭环。用户现在可以在应用页面或 CLI 中查看声明的目录权限，选择运行主机上的文件夹，以只读或读写方式授权，并随时替换或撤销；授权变化会立即淘汰旧的 Runtime 挂载。
- 2da6df0: 显著降低 Portable Rust/WASI Action 的并发内存成本。Spin runner 现在在进程内共享 Runtime、Engine、FactorsExecutor 和已加载 Component，每个调用只创建独立的 Store、Instance 与任务上下文；十个简单 Action 的本机并发 physical footprint 增量由约 113.60 MiB 降至 2.61 MiB，连续 1000 个 Job 不再形成阶梯增长，同时保留权限、数据、取消、超时、Provider 与 Resident 合同。
- Updated dependencies [3cd57bf]
- Updated dependencies [86d3479]
- Updated dependencies [862dbf2]
- Updated dependencies [c4fb100]
- Updated dependencies [7518fc6]
- Updated dependencies [50f2129]
- Updated dependencies [3c17608]
  - @nextclaw/kernel@0.15.0
  - @nextclaw/server@0.22.0
  - @nextclaw/service@0.6.0
  - @nextclaw/shared@0.5.0
  - @nextclaw/core@0.17.16
  - @nextclaw/ncp-agent-runtime@0.4.22
  - @nextclaw/app-runtime@0.16.1
  - @nextclaw/remote@0.3.54
  - @nextclaw/mcp@0.3.43
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.43
  - @nextclaw/runtime@0.4.42
  - @nextclaw/ncp-toolkit@0.6.23
  - @nextclaw/ncp-mcp@0.2.43

## 0.48.0-beta.2

### Minor Changes

- 3cd57bf: 新增由 NextClaw 独立持久化的项目工作项：支持自定义状态、完整状态变化历史、关注标记、软删除恢复和项目内产物关联，不再依赖扫描会话历史或向项目目录写入追踪文件。

  项目内会话会按条件获得工作项工具；CLI 提供同一套 CRUD、状态与产物入口并强制指定项目 ID。项目主页的概览、列表和看板会响应实时变更，所有工作项统一在右侧详情抽屉中打开，同时保留原有产物、Skills、工作约定与项目会话能力。

### Patch Changes

- 50f2129: 为 WASI 应用补齐用户目录授权闭环。用户现在可以在应用页面或 CLI 中查看声明的目录权限，选择运行主机上的文件夹，以只读或读写方式授权，并随时替换或撤销；授权变化会立即淘汰旧的 Runtime 挂载。
- 2da6df0: 显著降低 Portable Rust/WASI Action 的并发内存成本。Spin runner 现在在进程内共享 Runtime、Engine、FactorsExecutor 和已加载 Component，每个调用只创建独立的 Store、Instance 与任务上下文；十个简单 Action 的本机并发 physical footprint 增量由约 113.60 MiB 降至 2.61 MiB，连续 1000 个 Job 不再形成阶梯增长，同时保留权限、数据、取消、超时、Provider 与 Resident 合同。
- Updated dependencies [3cd57bf]
- Updated dependencies [50f2129]
- Updated dependencies [3c17608]
  - @nextclaw/kernel@0.15.0-beta.1
  - @nextclaw/server@0.22.0-beta.1
  - @nextclaw/service@0.6.0-beta.2
  - @nextclaw/shared@0.5.0-beta.0
  - @nextclaw/app-runtime@0.16.1-beta.0
  - @nextclaw/core@0.17.16-beta.1
  - @nextclaw/remote@0.3.54-beta.1
  - @nextclaw/mcp@0.3.43-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.43-beta.1
  - @nextclaw/runtime@0.4.42-beta.1
  - @nextclaw/ncp-mcp@0.2.43-beta.1

## 0.48.0-beta.1

### Patch Changes

- c4fb100: 修复 NPM launcher 更新后继续运行旧 runtime bundle 的问题。launcher 版本高于当前 bundle 时，会先通过已配置的更新通道获取匹配 runtime，避免新包与旧执行代码混用。
- Updated dependencies [c4fb100]
  - @nextclaw/service@0.6.0-beta.1

## 0.48.0-beta.0

### Minor Changes

- 86d3479: 新增 Projects 项目主页：通过项目配置、项目文件、会话 Marker 和项目 Skills 展示可追溯的工作项、产物、上下文、AI 运行状态、待关注事项与诊断。已有项目会话与旧版观测快照会保持可读。

  新增 `client.projects.getObservation()`、`GET /api/projects/:projectId/observation` 和 `nextclaw projects observe`，三条入口复用同一份 Kernel 快照合同。项目 setup 经用户确认后会建立 `.nextclaw/project.yaml`、根 `AGENTS.md` 与项目内工作追踪 Skill；后续 AI 在每个工作节点开始前输出紧凑 Marker，项目页会在流式输出期间更新。不会新增项目任务数据库、特殊会话类型或运行时 Skill 注入。

### Patch Changes

- Updated dependencies [86d3479]
- Updated dependencies
  - @nextclaw/kernel@0.15.0-beta.0
  - @nextclaw/server@0.22.0-beta.0
  - @nextclaw/service@0.6.0-beta.0
  - @nextclaw/core@0.17.16-beta.0
  - @nextclaw/ncp-agent-runtime@0.4.22-beta.0
  - @nextclaw/remote@0.3.54-beta.0
  - @nextclaw/mcp@0.3.43-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.43-beta.0
  - @nextclaw/runtime@0.4.42-beta.0
  - @nextclaw/ncp-toolkit@0.6.23
  - @nextclaw/ncp-mcp@0.2.43-beta.0

## 0.47.0

### Minor Changes

- f38b756: Complete the Portable Capability Runtime with host-mediated files, secrets, networking, SQLite, jobs, streaming, resident events, AI and Agent slots, versioned providers, shared Panel/Agent/CLI invocation, and a current-evidence acceptance contract. Add end-to-end developer commands, real reference apps, cross-platform release gates, and user/developer documentation.

### Patch Changes

- Updated dependencies
- Updated dependencies [f38b756]
  - @nextclaw/core@0.17.15
  - @nextclaw/app-runtime@0.16.0
  - @nextclaw/kernel@0.14.0
  - @nextclaw/server@0.21.0
  - @nextclaw/service@0.5.0
  - @nextclaw/mcp@0.3.42
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.42
  - @nextclaw/remote@0.3.53
  - @nextclaw/runtime@0.4.41
  - @nextclaw/ncp-mcp@0.2.42

## 0.46.0

### Minor Changes

- 99a2f2c: 将 WASM Service App 的共享执行器切换为嵌入式 Spin Runtime Factors，同时保持现有 `.napp`、WIT、Service Action 与 runner 协议不变。

  新增外部依赖就绪状态：默认 App 仍为自包含并可直接启用；显式声明额外 capability 或 resource 的 App 会在 API、CLI 和界面中显示缺失要求，并在依赖未满足时阻止误启用。

  新增独立 Provider App 与资源绑定闭环：Provider 可声明版本化 capability，Consumer 可通过 API、CLI 或 Agent 检查、绑定、验证和解绑；绑定只保存非敏感 Provider 引用，并通过 runner allowlist 执行受控跨 App 调用。

- 9180398: 补齐 Rust WASI Component App 的创建、诊断、构建、校验、测试、调试、打包、安装与运行闭环，并为组件失败提供稳定错误码和运行观测信息。

  同时使 NPM 安装在受支持的 Node.js 20 与 22+ 环境中都能直接使用 SQLite：Node.js 20 自动使用随包提供的 WASM SQLite 实现，无需本机编译原生依赖。

### Patch Changes

- Updated dependencies [99a2f2c]
- Updated dependencies [9180398]
  - @nextclaw/kernel@0.13.0
  - @nextclaw/server@0.20.5
  - @nextclaw/app-runtime@0.15.0
  - @nextclaw/remote@0.3.52
  - @nextclaw/service@0.4.6

## 0.45.5

### Patch Changes

- 2e7db68: 修复正式 NPM 与桌面版的匿名活跃回执被错误归入开发环境的问题，使新版客户端的使用数据能进入管理后台默认的 production/stable 统计。
- 9377757: 修复子 Agent 的运行、等待和通知语义：`sessions_spawn` 现在默认立即启动且不阻塞父 Agent，`notify` 只控制完成通知，`wait` 独立控制同步等待；仅创建空会话改为显式 `start=false`。异步任务结束后，原工具结果会可靠更新并在冷重启后保持终态。
- Updated dependencies [2e7db68]
- Updated dependencies [9377757]
  - @nextclaw/service@0.4.5
  - @nextclaw/core@0.17.14
  - @nextclaw/kernel@0.12.3
  - @nextclaw/mcp@0.3.41
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.41
  - @nextclaw/remote@0.3.51
  - @nextclaw/runtime@0.4.40
  - @nextclaw/server@0.20.4
  - @nextclaw/ncp-mcp@0.2.41

## 0.45.4

### Patch Changes

- Auto-generated full public release batch.

  Packages:
  - nextclaw

- Updated dependencies [824f59e]
  - @nextclaw/server@0.20.3
  - @nextclaw/remote@0.3.50
  - @nextclaw/service@0.4.4

## 0.45.3

### Patch Changes

- 51fac6a: 修复旧实例在第 20 次工具调用后突然中止 Agent 任务的问题：废弃并移除可配置的工具调用上限，旧配置文件中的相关值不再参与运行；NextClaw native runtime 统一使用固定的 1000 次工具调用安全预算，设置页、Agent 详情和 API 也不再暴露该配置。
- Updated dependencies [51fac6a]
  - @nextclaw/core@0.17.13
  - @nextclaw/kernel@0.12.2
  - @nextclaw/server@0.20.2
  - @nextclaw/mcp@0.3.40
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.40
  - @nextclaw/remote@0.3.49
  - @nextclaw/runtime@0.4.39
  - @nextclaw/service@0.4.3
  - @nextclaw/ncp-mcp@0.2.40

## 0.45.2

### Patch Changes

- 60febb5: 修复 NPM 安装缺少当前平台 Portable Runtime runner 时无法自愈的问题；Linux runner 改为静态链接，并确保 runner 启动失败不会带崩 NextClaw 主服务。升级 SQLite 原生依赖并恢复真实安装脚本验证，覆盖 Node 26 安装。发布流程会在 macOS、Linux 与 Windows 上验证真实应用启用、持久组件启动和 Action 调用。
- Updated dependencies [60febb5]
  - @nextclaw/kernel@0.12.1
  - @nextclaw/service@0.4.2
  - @nextclaw/shared@0.4.30
  - @nextclaw/remote@0.3.48
  - @nextclaw/server@0.20.1
  - @nextclaw/app-runtime@0.14.1
  - @nextclaw/core@0.17.12
  - @nextclaw/mcp@0.3.39
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.39
  - @nextclaw/runtime@0.4.38
  - @nextclaw/ncp-mcp@0.2.39

## 0.45.1

### Patch Changes

- 97e3b50: Fix stable runtime bundles so Portable Service Apps include an executable native runner on every published platform.
- Updated dependencies [97e3b50]
  - @nextclaw/service@0.4.1

## 0.45.0

### Minor Changes

- 4066c41: 新增 Rust-first Portable Runtime 产品基础：NextClaw 现在可以从产品资源启动共享 Wasmtime runner，在现有 App Package、Panel App 与 Service Action 体系内运行 Rust/WASM Component，不需要手工配置开发者 runner 路径。

  内置「日常小工具箱」提供今日清单、灵感便签、专注小钟和联系人整理四个真实场景，覆盖持久数据、Resident 后台事件、Provider/Consumer 组合、Panel 授权与 Agent Tool 复用。runner 超时或异常退出后会按依赖顺序恢复持久组件，并保留宿主管理的数据。

  应用安装失败时会清理新建的不可变版本目录，避免发布者或实例校验失败阻塞后续合法安装。`nextclaw app check/dev/call` 已复用同一 Runtime 支持 Portable Service，构建合同和 CI 覆盖 macOS arm64、Linux x64 与 Windows x64，并保留 macOS x64、Linux arm64 目标映射；平台 runner 资源使用原子替换，热构建不会覆盖正在执行的二进制。Secret、Blob、长任务、流式能力和生产级资源隔离仍在整体产品计划中保持为未关闭项。

### Patch Changes

- Updated dependencies [4066c41]
  - @nextclaw/app-runtime@0.14.0
  - @nextclaw/kernel@0.12.0
  - @nextclaw/server@0.20.0
  - @nextclaw/service@0.4.0
  - @nextclaw/remote@0.3.47

## 0.44.2

### Patch Changes

- e0c3bf9: <!-- release-note-image: zh-CN | images/screenshots/nextclaw-inline-engineering-20260827-cn.png | NextClaw 对话内的悬臂梁载荷评估，参数、曲线与安全结论同步变化 -->

  官网首页现在用真实 NextClaw 会话录屏展示消息内 Panel App：拖动工程参数后，图表、读数与安全结论会在同一条回复中同步变化；同时压缩关键图片并优化版本化媒体缓存，减少官网加载等待。

- 882b6e0: Mini Apps 现在统一通过 `nextclaw app` 管理。可从 App Marketplace、本地应用目录或本地 `.napp` 包安装，并可通过命令行查看、启停、更新、回滚、卸载和查询操作结果。应用市场不再为每个应用保存或返回另一套安装命令。
- bad2c8d: 现在可以直接从聊天侧边栏每个会话的更多菜单删除会话，无需先打开目标会话。删除当前会话会回到会话根页；删除其它会话不会中断当前阅读，并会显示成功或失败提示。删除确认弹窗打开后，可按 Enter 确认或 Escape 取消。命令行也新增 `nextclaw sessions delete <session-id> --confirm <session-id> --json`，确认值必须与会话 ID 完全一致。
- Updated dependencies
- Updated dependencies [f80df69]
- Updated dependencies [4a6fc30]
- Updated dependencies [882b6e0]
- Updated dependencies [bad2c8d]
  - @nextclaw/core@0.17.11
  - @nextclaw/kernel@0.11.0
  - @nextclaw/server@0.19.0
  - @nextclaw/app-runtime@0.13.3
  - @nextclaw/shared@0.4.29
  - @nextclaw/service@0.3.49
  - @nextclaw/mcp@0.3.38
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.38
  - @nextclaw/remote@0.3.46
  - @nextclaw/runtime@0.4.37
  - @nextclaw/ncp-mcp@0.2.38

## 0.44.1

### Patch Changes

- 2d292fa: 修复会话搜索索引重复全目录扫描和并发写入造成的全局卡顿；会话列表改为 SQLite 页码分页、后端搜索排序与滚动前预取，在大量会话与重工具调用历史并存时仍能快速出现，并可继续访问全部会话、历史和工具详情。
- 1f61d34: 重做 NextClaw 官网首页产品实证、下载与安装信息架构和微信社群入口，让用户在首屏直接看见真实工作台，并在同一页面完成安装方式选择。
- Updated dependencies
- Updated dependencies [2d292fa]
- Updated dependencies [a5a03e5]
- Updated dependencies [c0523dc]
- Updated dependencies [7d2b9f8]
  - @nextclaw/server@0.18.3
  - @nextclaw/core@0.17.10
  - @nextclaw/kernel@0.10.3
  - @nextclaw/service@0.3.48
  - @nextclaw/remote@0.3.45
  - @nextclaw/mcp@0.3.37
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.37
  - @nextclaw/runtime@0.4.36
  - @nextclaw/ncp-mcp@0.2.37

## 0.44.0

### Minor Changes

- 667c4fd: 产品活跃统计改为默认开启的匿名汇总：每个客户端仅为当日、当周和当月生成相互独立的一次性收据，不再上传或保存稳定安装标识、账号、令牌、IP、User-Agent、消息内容或工具参数；隐私设置新增本机投递状态，管理后台同步展示当前自然日、自然周、自然月活跃与成功使用趋势。

### Patch Changes

- fe65833: 让桌面端 beta 更新渠道同时检查预览版和正式版，并提示版本较新的更新。
- Updated dependencies [667c4fd]
- Updated dependencies [8716fb9]
  - @nextclaw/core@0.17.9
  - @nextclaw/service@0.3.47
  - @nextclaw/server@0.18.2
  - @nextclaw/kernel@0.10.2
  - @nextclaw/mcp@0.3.36
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.36
  - @nextclaw/remote@0.3.44
  - @nextclaw/runtime@0.4.35
  - @nextclaw/ncp-mcp@0.2.36

## 0.43.0

### Minor Changes

- 50f064c: 为所有模型运行记录可查询的触发证据，包括发起者、来源渠道、触发与运行模型、关联会话、消息、请求和工具调用；消息的“更多操作”现在统一提供这些详情。后台完成通知只由人类直接发起的运行触发，代理委派、定时任务、观察和系统运行保持静默。

### Patch Changes

- Updated dependencies [af85fa6]
- Updated dependencies [50f064c]
- Updated dependencies [50f064c]
- Updated dependencies [6e57449]
- Updated dependencies [9ee3a68]
  - @nextclaw/kernel@0.10.1
  - @nextclaw/ncp@0.10.0
  - @nextclaw/ncp-toolkit@0.6.23
  - @nextclaw/core@0.17.8
  - @nextclaw/remote@0.3.43
  - @nextclaw/server@0.18.1
  - @nextclaw/service@0.3.46
  - @nextclaw/ncp-agent-runtime@0.4.21
  - @nextclaw/ncp-mcp@0.2.35
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.21
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.22
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.35
  - @nextclaw/mcp@0.3.35
  - @nextclaw/runtime@0.4.34

## 0.42.3

### Patch Changes

- 70dd515: Add the experimental `@nextclaw/harness` SDK with Agent, Session, Run, and Contribution APIs; expose lifecycle-scoped tools, context, model providers, runtimes, and MCP capabilities; and add the non-interactive `nextclaw exec` command for headless tasks.
- Updated dependencies [2c7ce8c]
- Updated dependencies [5b07b81]
- Updated dependencies [eeac1f6]
- Updated dependencies [5f68b2f]
- Updated dependencies [41cb756]
- Updated dependencies [037d93e]
- Updated dependencies [eabdf41]
- Updated dependencies [ec60bc1]
- Updated dependencies [70dd515]
- Updated dependencies [3817714]
- Updated dependencies [f9c6477]
- Updated dependencies [83c0628]
  - @nextclaw/kernel@0.10.0
  - @nextclaw/ncp@0.9.0
  - @nextclaw/core@0.17.7
  - @nextclaw/service@0.3.45
  - @nextclaw/server@0.18.0
  - @nextclaw/runtime@0.4.33
  - @nextclaw/app-runtime@0.13.2
  - @nextclaw/remote@0.3.42
  - @nextclaw/ncp-agent-runtime@0.4.20
  - @nextclaw/ncp-mcp@0.2.34
  - @nextclaw/ncp-toolkit@0.6.22
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.20
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.21
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.34
  - @nextclaw/mcp@0.3.34

## 0.42.3-beta.0

### Patch Changes

- 70dd515: Add the experimental `@nextclaw/harness` SDK with Agent, Session, Run, and Contribution APIs; expose lifecycle-scoped tools, context, model providers, runtimes, and MCP capabilities; and add the non-interactive `nextclaw exec` command for headless tasks.
- Updated dependencies [2c7ce8c]
- Updated dependencies [5b07b81]
- Updated dependencies [eeac1f6]
- Updated dependencies [5f68b2f]
- Updated dependencies [41cb756]
- Updated dependencies [037d93e]
- Updated dependencies [ec60bc1]
- Updated dependencies [70dd515]
- Updated dependencies [3817714]
- Updated dependencies [f9c6477]
- Updated dependencies [83c0628]
  - @nextclaw/kernel@0.10.0-beta.0
  - @nextclaw/ncp@0.9.0-beta.0
  - @nextclaw/core@0.17.7-beta.0
  - @nextclaw/service@0.3.45-beta.0
  - @nextclaw/server@0.18.0-beta.0
  - @nextclaw/runtime@0.4.33-beta.0
  - @nextclaw/app-runtime@0.13.2-beta.0
  - @nextclaw/remote@0.3.42-beta.0
  - @nextclaw/ncp-agent-runtime@0.4.20-beta.0
  - @nextclaw/ncp-mcp@0.2.34-beta.0
  - @nextclaw/ncp-toolkit@0.6.22-beta.0
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.20-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.21-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.34-beta.0
  - @nextclaw/mcp@0.3.34-beta.0

## 0.42.2

### Patch Changes

- 9816eaf: Fix Windows Desktop Service App requests so packaged runtimes retain classified errors across package boundaries, and verify Favorites and Calendar actions in the real packaged desktop runtime.
- Updated dependencies [9816eaf]
  - @nextclaw/kernel@0.9.2
  - @nextclaw/server@0.17.3
  - @nextclaw/remote@0.3.41
  - @nextclaw/service@0.3.44

## 0.42.1

### Patch Changes

- 82e8b03: Built-in Service Apps now keep a structured error response when a request fails, instead of showing a non-JSON server error. Desktop releases also verify Favorites and Calendar on Linux and Windows without a system Node.js installation.
- Updated dependencies [82e8b03]
  - @nextclaw/server@0.17.2
  - @nextclaw/remote@0.3.40
  - @nextclaw/service@0.3.43

## 0.42.0

### Minor Changes

- 6587602: 新增默认关闭的产品活跃统计与隐私设置：未登录安装使用随机匿名标识，登录后按账号归并，并可将团队和 QA 测试流量从外部 DAU、WAU、MAU 中分开。

### Patch Changes

- 1d63057: 重载工具调用会话现在会先显示受预算保护的最近内容，再自动补齐近期上下文，并减少重复 hydrate 与首屏资源串行等待；发布包同时内置经过校验的预压缩 UI 资产，外部静态服务器升级后不再丢失快速传输路径。真实 VPS 已登录热刷新中位约 1.13 秒，同时保留完整工具详情和更早历史。
- Updated dependencies [1d63057]
- Updated dependencies [3e6da7e]
- Updated dependencies [6587602]
- Updated dependencies [0f0753a]
- Updated dependencies [7cc703c]
  - @nextclaw/server@0.17.1
  - @nextclaw/kernel@0.9.1
  - @nextclaw/core@0.17.6
  - @nextclaw/service@0.3.42
  - @nextclaw/ncp@0.8.1
  - @nextclaw/ncp-toolkit@0.6.21
  - @nextclaw/remote@0.3.39
  - @nextclaw/mcp@0.3.33
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.33
  - @nextclaw/runtime@0.4.32
  - @nextclaw/ncp-agent-runtime@0.4.19
  - @nextclaw/ncp-mcp@0.2.33
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.19
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.20

## 0.40.1

### Patch Changes

- 347e4b7: 统一 Panel App 在列表、右侧运行态和左侧主侧栏中的入口管理：左侧入口悬停后可直接移除，右侧恢复快捷入口也能正确显示添加或移除操作；移除不会中断当前 App 页面。

## 0.40.0

### Minor Changes

- c19ae8f: 大工具调用历史会话改为按预算分级加载：首屏显示真实工具调用数量和类型，只有展开处理过程时才按消息读取完整参数与结果，并对超大工具组分批展示。历史分页与会话摘要改走有界投影读模型，避免打开会话时扫描完整 journal；会话列表先限量并限制 metadata 读取并发，减少首屏请求之间的 I/O 争用。

  <!-- release-note-blog: docs/blog-drafts/2026-08-20-heavy-tool-call-session-performance.blog-draft.md -->

- e8d725a: 支持用户从 Panel Apps 列表或运行中 App 的更多菜单手动添加主侧栏入口，并在主内容区无重复宿主 Header 地完整使用。安装不会自动占用主侧栏；禁用后入口暂时隐藏并可在重新启用后恢复，卸载或删除则会清理入口。添加/移除即时反馈，打开 App 不再等待活动统计写盘；右侧 Panel App 移除重复的“返回应用”动作，统一遵循资源浏览器历史。

### Patch Changes

- c10dcaa: 新增统一的结构化运行诊断事件、安全错误分类和日志查询命令，覆盖 Service、扩展、配置、渠道、Agent、全部 kernel 工具、外部 transport 与定时任务关键链路；取消、网络与未知异常都有独立可查询终态。内置 AI 现在可以按时间窗和关联 ID 从日志证据排查运行故障。QQ 渠道首先接入完整投递链路，并默认不记录消息正文、工具参数/结果、完整 URL、用户身份或凭据。
- Updated dependencies [c19ae8f]
- Updated dependencies [e8d725a]
- Updated dependencies [c10dcaa]
  - @nextclaw/kernel@0.9.0
  - @nextclaw/server@0.17.0
  - @nextclaw/core@0.17.5
  - @nextclaw/service@0.3.41
  - @nextclaw/remote@0.3.38
  - @nextclaw/mcp@0.3.32
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.32
  - @nextclaw/runtime@0.4.31
  - @nextclaw/ncp-mcp@0.2.32

## 0.39.2

### Patch Changes

- Auto-generated full public release batch.

  Packages:
  - nextclaw

- Updated dependencies [ae676ff]
  - @nextclaw/kernel@0.8.7
  - @nextclaw/remote@0.3.37
  - @nextclaw/server@0.16.7
  - @nextclaw/service@0.3.40

## 0.39.1

### Patch Changes

- Updated dependencies [0fa2748]
  - @nextclaw/app-runtime@0.13.1
  - @nextclaw/kernel@0.8.6
  - @nextclaw/remote@0.3.36
  - @nextclaw/server@0.16.6
  - @nextclaw/service@0.3.39

## 0.39.0

### Minor Changes

- 1df4217: Support one or multiple native platform artifacts per Mini App version, select the compatible artifact during install, expose platform-aware NextClaw app publishing commands, and label supported platforms in the App Marketplace.

### Patch Changes

- ef5d9ae: Convert function tools to the Responses API schema before sending model requests.
- ef5d9ae: Keep the universal thinking-off option selected even when a provider only declares active reasoning levels.
- Updated dependencies [7da88a5]
- Updated dependencies [ef5d9ae]
- Updated dependencies [1df4217]
- Updated dependencies [65dc8fb]
  - @nextclaw/server@0.16.5
  - @nextclaw/core@0.17.4
  - @nextclaw/app-runtime@0.13.0
  - @nextclaw/kernel@0.8.5
  - @nextclaw/remote@0.3.35
  - @nextclaw/service@0.3.38
  - @nextclaw/mcp@0.3.31
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.31
  - @nextclaw/runtime@0.4.30
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.19
  - @nextclaw/ncp-mcp@0.2.31

## 0.38.1

### Patch Changes

- 80f7660: Fix OpenAI Responses history encoding and keep explicit thinking-off selections stable across session preference hydration and persistence.
- Updated dependencies [80f7660]
  - @nextclaw/core@0.17.3
  - @nextclaw/kernel@0.8.4
  - @nextclaw/mcp@0.3.30
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.30
  - @nextclaw/remote@0.3.34
  - @nextclaw/runtime@0.4.29
  - @nextclaw/server@0.16.4
  - @nextclaw/service@0.3.37
  - @nextclaw/ncp-mcp@0.2.30

## 0.38.0

### Minor Changes

- a6fd473: Add an Update session title command to the chat slash menu. The command asks AI to generate and apply a concise title from the current conversation without replacing the user's draft.

### Patch Changes

- 56ab5c2: 完善社区 App 的运行与公开上架合同：schema v2 Service App 必须如实声明为宿主原生进程并进入高权限人工审核，审核通过后可以公开上架；本地与市场服务端都会拒绝用 `wasi` 标签伪装沙箱。管理后台同步提供“通过并公开”和“通过但不公开”，并展示后端统一判定的运行方式、组件、权限与公开资格。
- Updated dependencies [56ab5c2]
  - @nextclaw/app-runtime@0.12.2
  - @nextclaw/core@0.17.2
  - @nextclaw/kernel@0.8.3
  - @nextclaw/mcp@0.3.29
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.29
  - @nextclaw/remote@0.3.33
  - @nextclaw/runtime@0.4.28
  - @nextclaw/server@0.16.3
  - @nextclaw/service@0.3.36
  - @nextclaw/ncp-mcp@0.2.29

## 0.37.0

### Minor Changes

- 558e4c7: Auto-generated full public release batch.

  Packages:
  - nextclaw

### Patch Changes

- Updated dependencies
- Updated dependencies [ebbe1e0]
- Updated dependencies [aa08a3f]
- Updated dependencies [e2a7c8e]
- Updated dependencies [004d51f]
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.18
  - @nextclaw/service@0.3.35
  - @nextclaw/ncp@0.8.0
  - @nextclaw/ncp-toolkit@0.6.20
  - @nextclaw/ncp-agent-runtime@0.4.18
  - @nextclaw/core@0.17.1
  - @nextclaw/kernel@0.8.2
  - @nextclaw/server@0.16.2
  - @nextclaw/ncp-mcp@0.2.28
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.18
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.28
  - @nextclaw/mcp@0.3.28
  - @nextclaw/remote@0.3.32
  - @nextclaw/runtime@0.4.27

## 0.36.2

### Patch Changes

- 27d7293: Harden App, Panel App, and Service App data management with isolated instance storage, crash-safe deletion recovery, side-effect-free catalog reads, and explicit keep-or-delete uninstall controls.
- Updated dependencies [27d7293]
  - @nextclaw/app-runtime@0.12.1
  - @nextclaw/kernel@0.8.1
  - @nextclaw/server@0.16.1
  - @nextclaw/remote@0.3.31
  - @nextclaw/service@0.3.34

## 0.36.1

### Patch Changes

- 9c3069d: 修复页面更新后 Agent 与 CLI 仍可能进入旧版 runtime 的问题。launcher 元数据现在只在启动边界消费一次，更新后的页面、Agent shell、服务重启与新开的 `nextclaw` 命令会统一使用当前 runtime。
- Updated dependencies [9c3069d]
  - @nextclaw/service@0.3.33

## 0.36.0

### Minor Changes

- ca2c98d: 把 App 数据生命周期补齐为可管理的产品能力：App 更新继续复用原实例，卸载与 Workspace Service 删除默认保留个人数据，也可以在确认后同时永久删除 data、config、state、cache、tmp 和 logs。

  Apps 页面会显示六类数据占用、受管路径和已保留数据，并支持稍后清理；CLI 新增 `nextclaw app data list/delete`，开发态可用 `nextclaw app dev --reset-data --confirm <app-id>` 精确重置当前实例。HTTP、Client SDK、双语文档与内建自管理 Skill 同步使用同一套安全确认和 active/retained 规则。

### Patch Changes

- Updated dependencies [ca2c98d]
  - @nextclaw/app-runtime@0.12.0
  - @nextclaw/kernel@0.8.0
  - @nextclaw/server@0.16.0
  - @nextclaw/core@0.17.0
  - @nextclaw/remote@0.3.30
  - @nextclaw/service@0.3.32
  - @nextclaw/mcp@0.3.27
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.27
  - @nextclaw/runtime@0.4.26
  - @nextclaw/ncp-mcp@0.2.27

## 0.35.0

### Minor Changes

- 298233c: 把 Mini App、Panel App 和 Service App 收敛为可安装、可更新、可卸载的统一 App 产品：每个 App Instance 现在拥有独立的 data、config、state、cache、tmp 和 logs 目录，卸载默认保留个人数据，重装时只允许同一发布者继续使用。

  更新会先安装和探测候选版本，再切换当前版本；候选 Service 启动失败、数据 schema 不兼容或代码完整性异常时，旧版本和旧数据保持可用。Apps 管理界面同时显示真实的数据位置、占用空间和运行隔离等级，原生进程会明确标注为当前用户完整权限，社区原生 Service App 不再允许直接进入公开目录。

### Patch Changes

- Updated dependencies [298233c]
  - @nextclaw/app-runtime@0.11.0
  - @nextclaw/kernel@0.7.0
  - @nextclaw/remote@0.3.29
  - @nextclaw/server@0.15.29
  - @nextclaw/service@0.3.31

## 0.34.0

### Minor Changes

- 237a931: 新增 NextClaw 原生 Mini App 发布链路：AI 和用户可以用 `nextclaw app validate-publish / publish` 校验并提交 Panel App、Service App 或组合应用；个人应用进入审核队列后再公开。Marketplace 会在写入前校验完整制品，并保护已经发布的个人版本不被待审核更新覆盖。

### Patch Changes

- Updated dependencies [4be6947]
- Updated dependencies [237a931]
  - @nextclaw/kernel@0.6.28
  - @nextclaw/server@0.15.28
  - @nextclaw/core@0.16.0
  - @nextclaw/app-runtime@0.10.0
  - @nextclaw/remote@0.3.28
  - @nextclaw/service@0.3.30
  - @nextclaw/mcp@0.3.26
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.26
  - @nextclaw/runtime@0.4.25
  - @nextclaw/ncp-mcp@0.2.26

## 0.33.2

### Patch Changes

- 2542896: 将内置个人空间升级到 0.1.4：重新设计待办和日历，补齐响应式布局、编辑与失败状态、外部日历来源管理，并修复日程范围与同步数据的一致性。同时修复应用检查更新的 Registry 响应兼容问题、成功重试后仍显示历史失败的问题，以及 `app dev/call` 没有为本地 Service APP 注入隔离数据目录的问题。
- Updated dependencies
- Updated dependencies [2542896]
  - @nextclaw/mcp@0.3.25
  - @nextclaw/kernel@0.6.27
  - @nextclaw/ncp-mcp@0.2.25
  - @nextclaw/server@0.15.27
  - @nextclaw/service@0.3.29
  - @nextclaw/remote@0.3.27

## 0.33.1

### Patch Changes

- 83c1949: Keep in-app runtime updates restartable on existing Linux systemd installations, including legacy units that still use `Restart=on-failure`.
- Updated dependencies [83c1949]
  - @nextclaw/service@0.3.28

## 0.33.0

### Minor Changes

- efb52a7: 应用市场现在按页加载并支持服务端搜索，安装、更新、版本切换与卸载在后台持续执行；同时补齐应用图标、封面、详情与失败恢复体验，并允许用户卸载内置应用后按需重新安装。

  <!-- release-note-image: en-US | images/screenshots/nextclaw-app-marketplace-en.png | NextClaw Add apps dialog showing Personal Space, Hello Notes, and Workspace Glance with their artwork and install state -->

### Patch Changes

- Updated dependencies [9b22a7d]
- Updated dependencies [efb52a7]
  - @nextclaw/kernel@0.6.26
  - @nextclaw/server@0.15.26
  - @nextclaw/core@0.15.24
  - @nextclaw/service@0.3.27
  - @nextclaw/remote@0.3.26
  - @nextclaw/mcp@0.3.24
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.25
  - @nextclaw/runtime@0.4.24
  - @nextclaw/ncp-mcp@0.2.24

## 0.32.0

### Minor Changes

- 6b3127f: 新增完整的 Apps 与 Mini App 体验：可从内置市场发现、安装、启用、更新、回滚和卸载组合应用，并首发由待办、Markdown 笔记、收藏与日历组成的“个人空间”。应用代码按版本不可变安装，个人数据保存在稳定目录；安装事务、包完整性、运行时授权清理、远程下载预算与日历订阅网络边界也得到强化。

### Patch Changes

- fb73f89: 改进 Marketplace 技能更新：检测到安装后的本地修改时返回明确冲突，并在用户确认后才覆盖更新；取消操作会保留现有技能文件。
- 33eb6b2: 修复设置页更新后仍由 systemd 拉起旧运行时的问题。更新现在保持一键完成，并在切换运行时后由稳定 launcher 重新拉起新版本，页面版本、内核版本和实际进程保持一致。
- Updated dependencies [fb73f89]
- Updated dependencies [7179c7a]
- Updated dependencies [33eb6b2]
- Updated dependencies [6b3127f]
  - @nextclaw/service@0.3.26
  - @nextclaw/server@0.15.25
  - @nextclaw/kernel@0.6.25
  - @nextclaw/remote@0.3.25
  - @nextclaw/core@0.15.23
  - @nextclaw/mcp@0.3.23
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.24
  - @nextclaw/runtime@0.4.23
  - @nextclaw/ncp-mcp@0.2.23

## 0.31.0

### Minor Changes

- ffb365c: 会话工作区现在提供与文件预览连续协作的项目文件 Explorer：目录树和预览可同时显示，支持新建文件与文件夹、上传、下载、重命名、删除、路径复制以及将文件或文件夹添加到聊天。Explorer 宽度可拖动并记忆，空间不足时才切换为覆盖式侧栏；所有写操作均由服务端限制在当前项目根目录内，同名上传只有在用户明确确认后才会覆盖。

  <!-- release-note-image: zh-CN | images/screenshots/nextclaw-workspace-explorer-cn.png | NextClaw 项目文件 Explorer 和 Markdown 预览同时打开 -->
  <!-- release-note-image: en-US | images/screenshots/nextclaw-workspace-explorer-en.png | NextClaw project Explorer beside a Markdown file preview -->

### Patch Changes

- c783019: Native 会话现在会并行执行同一轮中的只读文件、图片、网页和记忆查询，同时让写入、命令和未明确声明安全的工具继续独占执行；多个查询可以更快返回，工具结果仍按原调用位置回填，后续模型回复不会因完成顺序不同而错位。
- 0b7df97: 改善 Web Chat 长连接的稳定性：空闲 SSE 现在会主动保活，短暂断流可在后台补齐会话并重连，不再立即展示无意义的网络错误；持续连接失败仍会明确提示。启动恢复同时改为逐会话、逐行扫描历史日志，降低大 journal 场景的峰值内存和 OOM 风险。
- 7786bdf: 移除无法可靠完成会话恢复的 agent `gateway.restart` 能力；需要重启时，现在统一提示用户在外部终端运行顶层 `nextclaw restart`，并明确 `nextclaw gateway` 仅用于启动前台 gateway、不提供生命周期子命令。
- Updated dependencies [ffb365c]
- Updated dependencies [c783019]
- Updated dependencies [0b7df97]
- Updated dependencies [7786bdf]
  - @nextclaw/server@0.15.24
  - @nextclaw/core@0.15.22
  - @nextclaw/kernel@0.6.24
  - @nextclaw/ncp@0.7.17
  - @nextclaw/service@0.3.25
  - @nextclaw/remote@0.3.24
  - @nextclaw/mcp@0.3.22
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.23
  - @nextclaw/runtime@0.4.22
  - @nextclaw/ncp-agent-runtime@0.4.17
  - @nextclaw/ncp-mcp@0.2.22
  - @nextclaw/ncp-toolkit@0.6.19
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.17
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.17

## 0.30.0

### Minor Changes

- 4ab158d: 渠道扩展改为按需启动：未启用渠道不再常驻独立 Node 进程，运行中启用或禁用渠道会自动创建或回收对应扩展；同时增加 ready/generation 隔离、鉴权会话租约、有限故障恢复和扩展进程内存诊断。

  在 ARM64 Linux、2 vCPU / 2 GiB 限制和无活跃任务的空配置基准中，三轮平均 working set 从旧版本约 865～885 MiB 降至 164.94 MiB，下降约 81%。活跃 Agent runtime、浏览器、MCP、本地模型和已启用渠道仍会按实际工作增加内存占用。

### Patch Changes

- c140b2a: 官网首页明确展示全部安装选择：除桌面版外，用户现在可以直接看到 npm、Docker，以及个人电脑、NAS 和云服务器等运行环境。
- Updated dependencies [4ab158d]
- Updated dependencies [c54a1d9]
  - @nextclaw/kernel@0.6.23
  - @nextclaw/server@0.15.23
  - @nextclaw/service@0.3.24
  - @nextclaw/remote@0.3.23
  - @nextclaw/core@0.15.21
  - @nextclaw/mcp@0.3.21
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.22
  - @nextclaw/runtime@0.4.21
  - @nextclaw/ncp-mcp@0.2.21

## 0.29.0

### Minor Changes

- 8e53d92: Native 会话会在同一次长任务的工具调用轮次之间自动压缩上下文；压缩输入、输出和最终 checkpoint 使用包含工具 schema 与输出预留的同一动态预算，压缩后除完整摘要外还会按 token 预算保留最近的真实用户原文。上下文指示器会按完整输入显示系统与工具、会话内容、自动压缩线和输出预留。Agent 配置会按当前指令与全量工具动态拒绝不可用的小窗口；send、继续运行和编辑重跑共享同一运行状态入口，进程中断统一恢复为可继续的中性终态。运行中压缩与 continuation 前压缩会稳定显示在对应助手过程位置，刷新后不再堆到消息末尾。

### Patch Changes

- c3eb33c: 修复聊天失败时同一供应商错误在对话区和输入框重复显示、视觉提示过强且原始响应被截断的问题；错误现在只在对话区以低干扰样式显示一次，正文保留供应商返回的完整内容，并在内容较长时通过限高滚动查看。
- 8049f49: 支持直接编辑当前会话最近一条用户消息并在同一会话继续执行；中断或失败后可从输入框或最近一条 AI 回复继续运行，后续输出会直接续写原回复而不是新增消息气泡，并准确区分续写前后成功与取消的工具操作。编辑器会自动聚焦到末尾，运行中隐藏编辑操作，所有纯图标入口均提供明确提示；切换模型时会继续保留可用的恢复入口。
- ae21568: 修复运行中断或服务重启后，较早的助手回复偶尔排到后来用户消息之后的问题；聊天记录会按实际时间线稳定显示，并自动重建已有的错误消息索引。
- e309470: 搜索设置新增 Exa 提供商：可配置 API Key 与自定义 Base URL，并使用统一的全局结果数量上限执行语义搜索和网页正文提取。感谢 [@suantea](https://github.com/suantea) 通过 [#23](https://github.com/Peiiii/nextclaw/pull/23) 贡献这项能力。
- bf3ff68: Panel App 在全局面板中刷新或重新挂载后会恢复到用户刚才阅读的滚动位置；异步加载内容时，会等页面布局就绪后再完成恢复。
- Updated dependencies [c3eb33c]
- Updated dependencies [8049f49]
- Updated dependencies [ae21568]
- Updated dependencies [38e3e98]
- Updated dependencies [db9cab7]
- Updated dependencies [b507e1c]
- Updated dependencies [98c5b7f]
- Updated dependencies [e309470]
- Updated dependencies [31d5655]
- Updated dependencies [8e53d92]
- Updated dependencies [bf3ff68]
- Updated dependencies [071c144]
- Updated dependencies [08325d3]
  - @nextclaw/core@0.15.20
  - @nextclaw/kernel@0.6.22
  - @nextclaw/server@0.15.22
  - @nextclaw/ncp-toolkit@0.6.18
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.21
  - @nextclaw/ncp@0.7.16
  - @nextclaw/runtime@0.4.20
  - @nextclaw/mcp@0.3.20
  - @nextclaw/remote@0.3.22
  - @nextclaw/service@0.3.23
  - @nextclaw/ncp-agent-runtime@0.4.16
  - @nextclaw/ncp-mcp@0.2.20
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.16
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.16

## 0.28.2

### Patch Changes

- 817f30a: Make fresh installs truly ready to use: initialize the packaged workspace templates correctly and tell users that the built-in OpenCode Zen model can be used without an API key.
- Updated dependencies [817f30a]
  - @nextclaw/service@0.3.22

## 0.28.1

### Patch Changes

- dbececb: 修复并发消息完成时聊天记录偶发重叠的问题，并隐藏静默回复遗留的异常文本。
- Updated dependencies [dbececb]
- Updated dependencies [43b0e1d]
- Updated dependencies [14f321a]
  - @nextclaw/core@0.15.19
  - @nextclaw/ncp-toolkit@0.6.17
  - @nextclaw/kernel@0.6.21
  - @nextclaw/runtime@0.4.19
  - @nextclaw/server@0.15.21
  - @nextclaw/service@0.3.21
  - @nextclaw/mcp@0.3.19
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.20
  - @nextclaw/remote@0.3.21
  - @nextclaw/ncp-mcp@0.2.19

## 0.28.0

### Minor Changes

- 5b9dbcd: 新增 AI 主动送达收件箱：支持 Markdown 与隔离 HTML 报告、未读与归档管理、单窗阅读、文件快照送达，以及从送达内容继续创建上下文关联会话。

  <!-- release-note-image: zh-CN | images/screenshots/nextclaw-ai-delivery-inbox-cn.png | AI 将项目晨报主动送达到 NextClaw 收件箱 -->
  <!-- release-note-image: en-US | images/screenshots/nextclaw-ai-delivery-inbox-en.png | AI delivering a project brief to the NextClaw inbox -->
  <!-- release-note-image: zh-CN | images/screenshots/nextclaw-ai-delivery-html-cn.png | 后台 Agent 生成的每日 AI 与科技简报在收件箱阅读窗中展示 -->
  <!-- release-note-image: en-US | images/screenshots/nextclaw-ai-delivery-html-en.png | A daily AI and technology briefing created by a background Agent and displayed in the inbox reader -->
  <!-- release-note-image: zh-CN | images/screenshots/nextclaw-inbox-page-cn.png | 在 NextClaw 收件箱集中查看和管理 AI 主动送达的报告 -->
  <!-- release-note-image: en-US | images/screenshots/nextclaw-inbox-page-en.png | Viewing and managing AI-delivered reports in the NextClaw inbox -->

### Patch Changes

- Updated dependencies [5b9dbcd]
  - @nextclaw/kernel@0.6.20
  - @nextclaw/server@0.15.20
  - @nextclaw/core@0.15.18
  - @nextclaw/service@0.3.20
  - @nextclaw/remote@0.3.20
  - @nextclaw/mcp@0.3.18
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.19
  - @nextclaw/runtime@0.4.18
  - @nextclaw/ncp-mcp@0.2.18

## 0.27.7

### Patch Changes

- 7c293d1: 强化 workspace skill 卸载目标校验，只允许卸载由 Marketplace 管理的直属 skill 目录。
- Updated dependencies
- Updated dependencies [d80eeb2]
- Updated dependencies [7c293d1]
- Updated dependencies [215a61f]
  - @nextclaw/core@0.15.17
  - @nextclaw/mcp@0.3.17
  - @nextclaw/ncp-agent-runtime@0.4.15
  - @nextclaw/ncp-mcp@0.2.17
  - @nextclaw/ncp-toolkit@0.6.16
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.15
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.15
  - @nextclaw/remote@0.3.19
  - @nextclaw/runtime@0.4.17
  - @nextclaw/ncp@0.7.15
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.18
  - @nextclaw/server@0.15.19
  - @nextclaw/service@0.3.19
  - @nextclaw/kernel@0.6.19

## 0.27.6

### Patch Changes

- c35189d: Codex 和 Claude Code agent runtime 现在会保留各自原生系统提示词，并默认追加 NextClaw 产品指令、工作区上下文与 skill 信息；可通过 `nextclaw agents runtime config` 按 runtime 关闭或恢复注入。
- Updated dependencies [c35189d]
- Updated dependencies
- Updated dependencies [77208ed]
- Updated dependencies [5476d85]
  - @nextclaw/ncp@0.7.14
  - @nextclaw/core@0.15.16
  - @nextclaw/kernel@0.6.18
  - @nextclaw/service@0.3.18
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.17
  - @nextclaw/mcp@0.3.16
  - @nextclaw/ncp-agent-runtime@0.4.14
  - @nextclaw/ncp-mcp@0.2.16
  - @nextclaw/ncp-toolkit@0.6.15
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.14
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.14
  - @nextclaw/remote@0.3.18
  - @nextclaw/runtime@0.4.16
  - @nextclaw/server@0.15.18

## 0.27.5

### Patch Changes

- d448b5c: Keep new-chat model choices scoped to each Agent Runtime, show immediate feedback while manually compacting context, and preserve message continuity across realtime reconnects.

## 0.27.4

### Patch Changes

- Auto-generated full public release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/service
  - @nextclaw/shared
  - nextclaw

- Updated dependencies
- Updated dependencies [9ec5ea2]
  - @nextclaw/core@0.15.15
  - @nextclaw/kernel@0.6.17
  - @nextclaw/mcp@0.3.15
  - @nextclaw/ncp@0.7.13
  - @nextclaw/ncp-agent-runtime@0.4.13
  - @nextclaw/ncp-mcp@0.2.15
  - @nextclaw/ncp-toolkit@0.6.14
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.13
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.13
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.16
  - @nextclaw/remote@0.3.17
  - @nextclaw/runtime@0.4.15
  - @nextclaw/service@0.3.17
  - @nextclaw/server@0.15.17

## 0.27.3

### Patch Changes

- 6b84324: Remote access now keeps disconnect and recovery diagnostics, correlates local and relay connection events, detects heartbeat loss, and automatically retries temporary connector-offline pages.
- Updated dependencies
- Updated dependencies [6b84324]
  - @nextclaw/core@0.15.14
  - @nextclaw/kernel@0.6.16
  - @nextclaw/mcp@0.3.14
  - @nextclaw/ncp@0.7.12
  - @nextclaw/ncp-agent-runtime@0.4.12
  - @nextclaw/ncp-mcp@0.2.14
  - @nextclaw/ncp-toolkit@0.6.13
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.12
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.12
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.15
  - @nextclaw/runtime@0.4.14
  - @nextclaw/remote@0.3.16
  - @nextclaw/service@0.3.16
  - @nextclaw/server@0.15.16

## 0.27.2

### Patch Changes

- 517e816: Remote 连接异常断开后会从基础延迟重新连接，不再因历史失败累计而长时间显示 offline；多个本地进程同时运行时，状态页也会以真正持有 Remote 的服务为准。
- Updated dependencies
- Updated dependencies [80eda82]
- Updated dependencies [517e816]
- Updated dependencies [e9d49c0]
  - @nextclaw/core@0.15.13
  - @nextclaw/mcp@0.3.13
  - @nextclaw/ncp@0.7.11
  - @nextclaw/ncp-agent-runtime@0.4.11
  - @nextclaw/ncp-mcp@0.2.13
  - @nextclaw/ncp-toolkit@0.6.12
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.11
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.11
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.14
  - @nextclaw/runtime@0.4.13
  - @nextclaw/kernel@0.6.15
  - @nextclaw/remote@0.3.15
  - @nextclaw/service@0.3.15
  - @nextclaw/server@0.15.15

## 0.27.1

### Patch Changes

- Auto-generated full public release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.15.12
  - @nextclaw/kernel@0.6.14
  - @nextclaw/mcp@0.3.12
  - @nextclaw/ncp@0.7.10
  - @nextclaw/ncp-agent-runtime@0.4.10
  - @nextclaw/ncp-mcp@0.2.12
  - @nextclaw/ncp-toolkit@0.6.11
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.10
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.10
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.13
  - @nextclaw/remote@0.3.14
  - @nextclaw/runtime@0.4.12
  - @nextclaw/server@0.15.14
  - @nextclaw/service@0.3.14

## 0.27.0

### Minor Changes

- Add stable Remote instance identities with persistent default and custom domains, manual context compaction, existing-directory project creation, and improved session continuity.

### Patch Changes

- 0e6075f: Marketplace 技能安装现在会在镜像单文件下载超时时自动切换备用源，并在完整下载后原子替换目标目录，避免安装或更新失败留下半套技能。
- Updated dependencies [a7b66d2]
- Updated dependencies [36c5362]
- Updated dependencies
- Updated dependencies [0e6075f]
- Updated dependencies [d116010]
- Updated dependencies [e8118cf]
  - @nextclaw/server@0.15.13
  - @nextclaw/ncp@0.7.9
  - @nextclaw/kernel@0.6.13
  - @nextclaw/core@0.15.11
  - @nextclaw/mcp@0.3.11
  - @nextclaw/ncp-agent-runtime@0.4.9
  - @nextclaw/ncp-mcp@0.2.11
  - @nextclaw/ncp-toolkit@0.6.10
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.9
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.9
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.12
  - @nextclaw/runtime@0.4.11
  - @nextclaw/service@0.3.13
  - @nextclaw/remote@0.3.13

## 0.26.1

### Patch Changes

- Auto-generated full public release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.15.10
  - @nextclaw/kernel@0.6.12
  - @nextclaw/mcp@0.3.10
  - @nextclaw/ncp@0.7.8
  - @nextclaw/ncp-agent-runtime@0.4.8
  - @nextclaw/ncp-mcp@0.2.10
  - @nextclaw/ncp-toolkit@0.6.9
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.8
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.8
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.11
  - @nextclaw/remote@0.3.12
  - @nextclaw/runtime@0.4.10
  - @nextclaw/server@0.15.12
  - @nextclaw/service@0.3.12

## 0.26.0

### Minor Changes

- NextClaw 0.26 改进长会话浏览、定时任务工作台、AI 回复运行信息、移动端新任务入口和内联结果展示，并加入内置 Agent Browser；应用每次启动时也会立即检查可用更新。

### Patch Changes

- 914288e: 修复重启后可能因最近一次检查记录而跳过更新检查的问题。NextClaw 现在会在每次启动时立即检查一次，运行期间继续每两小时检查；检查只更新可用版本状态，不会自动下载或应用更新。
- Updated dependencies [61f6bd1]
- Updated dependencies [97bca64]
- Updated dependencies [dad7880]
- Updated dependencies [c727720]
- Updated dependencies
- Updated dependencies [914288e]
- Updated dependencies [f68d2df]
- Updated dependencies [1f99bb8]
- Updated dependencies [ddc3213]
- Updated dependencies [03bbe45]
  - @nextclaw/ncp@0.7.7
  - @nextclaw/ncp-toolkit@0.6.8
  - @nextclaw/kernel@0.6.11
  - @nextclaw/server@0.15.11
  - @nextclaw/core@0.15.9
  - @nextclaw/mcp@0.3.9
  - @nextclaw/ncp-agent-runtime@0.4.7
  - @nextclaw/ncp-mcp@0.2.9
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.7
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.7
  - @nextclaw/runtime@0.4.9
  - @nextclaw/service@0.3.11
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.10
  - @nextclaw/remote@0.3.11

## 0.25.3

### Patch Changes

- 6795aad: 修复 NPM 运行时更新后内置 skill 消失的问题；运行时包会保留 `@nextclaw/core` 的内置 skill 资产，包括 `visualize-output`。
- Updated dependencies
  - @nextclaw/core@0.15.8
  - @nextclaw/kernel@0.6.10
  - @nextclaw/mcp@0.3.8
  - @nextclaw/ncp@0.7.6
  - @nextclaw/ncp-agent-runtime@0.4.6
  - @nextclaw/ncp-mcp@0.2.8
  - @nextclaw/ncp-toolkit@0.6.7
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.6
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.6
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.9
  - @nextclaw/remote@0.3.10
  - @nextclaw/runtime@0.4.8
  - @nextclaw/server@0.15.10
  - @nextclaw/service@0.3.10

## 0.25.2

### Patch Changes

- 0111b09: 让桌面端与 NPM 安装态在持续运行期间固定每两小时自动检查更新，不再提供关闭自动检查或启用自动下载的配置；发现新版本后只提示用户，由用户明确点击后才下载和应用。更新通道切换会等待旧检查收口后检查新通道，避免复用过期结果。同步增强本地更新验证，使开发者无需等待真实发版或重启即可验证自动发现、手动下载、应用和版本切换。
- Updated dependencies
- Updated dependencies [0111b09]
  - @nextclaw/core@0.15.7
  - @nextclaw/mcp@0.3.7
  - @nextclaw/ncp@0.7.5
  - @nextclaw/ncp-agent-runtime@0.4.5
  - @nextclaw/ncp-mcp@0.2.7
  - @nextclaw/ncp-toolkit@0.6.6
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.5
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.5
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.8
  - @nextclaw/remote@0.3.9
  - @nextclaw/runtime@0.4.7
  - @nextclaw/kernel@0.6.9
  - @nextclaw/server@0.15.9
  - @nextclaw/service@0.3.9

## 0.25.1

### Patch Changes

- 8f7e915: 修复运行时更新应用后的后续检查可能把“新版本已运行但验证失败”笼统显示为更新失败的问题；页面会区分检查、下载和应用失败，展示完整错误原因，并给出查看完整日志的命令。
- Updated dependencies [a9b125f]
- Updated dependencies [8f7e915]
  - @nextclaw/core@0.15.6
  - @nextclaw/kernel@0.6.8
  - @nextclaw/service@0.3.8
  - @nextclaw/mcp@0.3.6
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.7
  - @nextclaw/remote@0.3.8
  - @nextclaw/runtime@0.4.6
  - @nextclaw/server@0.15.8
  - @nextclaw/ncp-mcp@0.2.6

## 0.25.0

### Minor Changes

- 发布 NextClaw 0.25.0：本版本集中改进聊天内容呈现、文件与目录引用、上下文压缩稳定性、Marketplace 技能体验、桌面端更新检查，以及面向高级用户的实验性 UI 注入口。

### Patch Changes

- 00c0d23: 上下文压缩现在始终沿用当前会话所选模型；压缩请求失败时不会留下半完成状态，切换到可用模型后可以直接继续会话。
- 897211a: 新增实验性 UI 注入口：高阶用户和社区工具可以在 NextClaw 数据目录放置 `ui-inject.js`，刷新桌面端或浏览器页面后直接执行自定义界面脚本；删除文件并刷新即可恢复。Skill Marketplace 同步改进最近更新排序、目录刷新、总数表达和历史条目兼容，避免无限滚动末页因旧安装类型导致整页失败。该注入口不提供安全性、DOM 稳定性或跨版本兼容保证。
- Updated dependencies [00c0d23]
- Updated dependencies [897211a]
  - @nextclaw/kernel@0.6.7
  - @nextclaw/server@0.15.7
  - @nextclaw/remote@0.3.7
  - @nextclaw/service@0.3.7

## 0.24.0

### Minor Changes

- 59a4723: 新增独立项目注册表与项目模板：项目可以在没有会话时通过界面、CLI 或 AI 创建并展示；界面提供支持导航、搜索和新建文件夹的跨平台服务端目录选择器，并按 macOS、Windows 与 Linux 展示实际可用的常用位置；CLI 与 AI 还可列出项目、修改会话名称及项目目录。

### Patch Changes

- 2eceb16: 聊天输入框现在支持通过 `@` 搜索并引用当前项目中的文件或目录：可从统一引用菜单进入文件浏览、查看路径层级并插入引用标签，发送时由 NextClaw 在项目边界内安全、限量地补充对应文件内容或目录结构上下文。
- 8f7e915: 修复运行时更新期间页面状态可能停滞，以及应用更新后仍继续启动旧版本的问题：检查和下载完成后页面会直接进入下一状态，更新完成后会自动切换到新运行包，无需刷新页面或手动执行 restart。
- Updated dependencies [2eceb16]
- Updated dependencies [25f8bb0]
- Updated dependencies [59a4723]
- Updated dependencies [8be3173]
- Updated dependencies [8f7e915]
  - @nextclaw/kernel@0.6.6
  - @nextclaw/server@0.15.6
  - @nextclaw/ncp@0.7.4
  - @nextclaw/ncp-toolkit@0.6.5
  - @nextclaw/core@0.15.5
  - @nextclaw/service@0.3.6
  - @nextclaw/remote@0.3.6
  - @nextclaw/ncp-agent-runtime@0.4.4
  - @nextclaw/ncp-mcp@0.2.5
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.4
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.6
  - @nextclaw/mcp@0.3.5
  - @nextclaw/runtime@0.4.5

## 0.23.0

### Minor Changes

- 401854e: 聊天框斜杠选择器、底部技能选择器和 Agent 上下文现在会区分项目、NextClaw、全局与内建技能来源；项目技能从项目 `.agents/skills` 加载，项目 `AGENTS.md` 也会随会话上下文生效。

### Patch Changes

- Updated dependencies [378c8b9]
- Updated dependencies [c01ca0a]
- Updated dependencies [401854e]
  - @nextclaw/kernel@0.6.5
  - @nextclaw/server@0.15.5
  - @nextclaw/core@0.15.4
  - @nextclaw/remote@0.3.5
  - @nextclaw/service@0.3.5
  - @nextclaw/mcp@0.3.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.5
  - @nextclaw/runtime@0.4.4
  - @nextclaw/ncp-mcp@0.2.4

## 0.22.4

### Patch Changes

- 9772d05: Refresh the npm README, product screenshots, and community contact assets so the published package points users to the current desktop, install, documentation, and product tour surfaces.
- Updated dependencies [91f7bef]
- Updated dependencies [7853b3b]
  - @nextclaw/kernel@0.6.4
  - @nextclaw/server@0.15.4
  - @nextclaw/ncp-toolkit@0.6.4
  - @nextclaw/remote@0.3.4
  - @nextclaw/service@0.3.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.4

## 0.22.3

### Patch Changes

- Auto-generated full public release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.15.3
  - @nextclaw/kernel@0.6.3
  - @nextclaw/mcp@0.3.3
  - @nextclaw/ncp@0.7.3
  - @nextclaw/ncp-agent-runtime@0.4.3
  - @nextclaw/ncp-mcp@0.2.3
  - @nextclaw/ncp-toolkit@0.6.3
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.3
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.3
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.3
  - @nextclaw/remote@0.3.3
  - @nextclaw/runtime@0.4.3
  - @nextclaw/server@0.15.3
  - @nextclaw/service@0.3.3

## 0.22.2

### Patch Changes

- Publish the full public NextClaw workspace as a unified stable patch release.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/companion
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/service
  - @nextclaw/shared
  - nextclaw

- Updated dependencies
- Updated dependencies [51cf740]
- Updated dependencies [94c5ab6]
- Updated dependencies [3fdb755]
  - @nextclaw/mcp@0.3.2
  - @nextclaw/ncp@0.7.2
  - @nextclaw/ncp-mcp@0.2.2
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.2
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.2
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.2
  - @nextclaw/remote@0.3.2
  - @nextclaw/runtime@0.4.2
  - @nextclaw/service@0.3.2
  - @nextclaw/ncp-agent-runtime@0.4.2
  - @nextclaw/core@0.15.2
  - @nextclaw/kernel@0.6.2
  - @nextclaw/ncp-toolkit@0.6.2
  - @nextclaw/server@0.15.2

## 0.22.1

### Patch Changes

- a6c3c4d: Show structured release notes in the update screen before users download or apply a new version.
- Updated dependencies [7e94f21]
- Updated dependencies [1cc5d4e]
- Updated dependencies [09b7406]
- Updated dependencies [e6a3443]
- Updated dependencies [1cc5d4e]
- Updated dependencies [a006bb7]
  - @nextclaw/server@0.15.1
  - @nextclaw/core@0.15.1
  - @nextclaw/kernel@0.6.1
  - @nextclaw/ncp@0.7.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.1
  - @nextclaw/remote@0.3.1
  - @nextclaw/service@0.3.1
  - @nextclaw/mcp@0.3.1
  - @nextclaw/runtime@0.4.1
  - @nextclaw/ncp-agent-runtime@0.4.1
  - @nextclaw/ncp-mcp@0.2.1
  - @nextclaw/ncp-toolkit@0.6.1
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.1

## 0.22.0

### Minor Changes

- Publish the full public NextClaw workspace as a stable minor release.

### Patch Changes

- Updated dependencies [34f4048]
- Updated dependencies [3cf5890]
- Updated dependencies [bf1917a]
- Updated dependencies
- Updated dependencies [6600b99]
- Updated dependencies [191c011]
- Updated dependencies [61e7a7a]
- Updated dependencies [549fb8a]
- Updated dependencies [33a931f]
- Updated dependencies [0c06d9d]
- Updated dependencies [7bcc180]
- Updated dependencies [2d9d1b7]
- Updated dependencies [7bcc180]
- Updated dependencies [b0cb8c2]
  - @nextclaw/kernel@0.6.0
  - @nextclaw/ncp-agent-runtime@0.4.0
  - @nextclaw/core@0.15.0
  - @nextclaw/mcp@0.3.0
  - @nextclaw/ncp@0.7.0
  - @nextclaw/ncp-mcp@0.2.0
  - @nextclaw/ncp-toolkit@0.6.0
  - @nextclaw/nextclaw-hermes-acp-bridge@0.3.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.0
  - @nextclaw/remote@0.3.0
  - @nextclaw/runtime@0.4.0
  - @nextclaw/server@0.15.0
  - @nextclaw/service@0.3.0

## 0.21.12

### Patch Changes

- 944c27b: Full public stable release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies [944c27b]
- Updated dependencies [e990291]
  - @nextclaw/core@0.14.8
  - @nextclaw/kernel@0.5.4
  - @nextclaw/mcp@0.2.18
  - @nextclaw/ncp@0.6.6
  - @nextclaw/ncp-agent-runtime@0.3.47
  - @nextclaw/ncp-mcp@0.1.113
  - @nextclaw/ncp-toolkit@0.5.41
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.16
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.16
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.17
  - @nextclaw/remote@0.2.18
  - @nextclaw/runtime@0.3.18
  - @nextclaw/server@0.14.8
  - @nextclaw/service@0.2.18

## 0.21.12-beta.0

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
- Updated dependencies [e990291]
  - @nextclaw/core@0.14.8-beta.0
  - @nextclaw/kernel@0.5.4-beta.0
  - @nextclaw/mcp@0.2.18-beta.0
  - @nextclaw/ncp@0.6.6-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.47-beta.0
  - @nextclaw/ncp-mcp@0.1.113-beta.0
  - @nextclaw/ncp-toolkit@0.5.41-beta.0
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.16-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.16-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.17-beta.0
  - @nextclaw/remote@0.2.18-beta.0
  - @nextclaw/runtime@0.3.18-beta.0
  - @nextclaw/server@0.14.8-beta.0
  - @nextclaw/service@0.2.18-beta.0

## 0.21.11

### Patch Changes

- Updated dependencies [901f770]
  - @nextclaw/core@0.14.7
  - @nextclaw/kernel@0.5.3
  - @nextclaw/mcp@0.2.17
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.16
  - @nextclaw/remote@0.2.17
  - @nextclaw/runtime@0.3.17
  - @nextclaw/server@0.14.7
  - @nextclaw/service@0.2.17
  - @nextclaw/ncp-mcp@0.1.112

## 0.21.10

### Patch Changes

- Auto-generated full public stable release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - nextclaw

- Updated dependencies
- Updated dependencies [993fbb8]
- Updated dependencies [d406755]
- Updated dependencies [6586a69]
  - @nextclaw/mcp@0.2.16
  - @nextclaw/ncp@0.6.5
  - @nextclaw/ncp-agent-runtime@0.3.46
  - @nextclaw/ncp-mcp@0.1.111
  - @nextclaw/ncp-toolkit@0.5.40
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.15
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.15
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.15
  - @nextclaw/remote@0.2.16
  - @nextclaw/runtime@0.3.16
  - @nextclaw/server@0.14.6
  - @nextclaw/service@0.2.16
  - @nextclaw/core@0.14.6
  - @nextclaw/kernel@0.5.2

## 0.21.9

### Patch Changes

- f8dfffa: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/service
  - nextclaw

- 7067713: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/shared
  - nextclaw

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - nextclaw

- Updated dependencies [f8dfffa]
- Updated dependencies [7067713]
- Updated dependencies
- Updated dependencies [6bb305f]
- Updated dependencies [31601cd]
- Updated dependencies [13b1d96]
- Updated dependencies [9c02046]
- Updated dependencies [595cc16]
- Updated dependencies [5117e15]
- Updated dependencies [d82790a]
- Updated dependencies [07d776b]
  - @nextclaw/mcp@0.2.15
  - @nextclaw/ncp-agent-runtime@0.3.45
  - @nextclaw/ncp-mcp@0.1.110
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.14
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.14
  - @nextclaw/remote@0.2.15
  - @nextclaw/runtime@0.3.15
  - @nextclaw/service@0.2.15
  - @nextclaw/core@0.14.5
  - @nextclaw/ncp@0.6.4
  - @nextclaw/ncp-toolkit@0.5.39
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.14
  - @nextclaw/server@0.14.5
  - @nextclaw/kernel@0.5.1

## 0.21.9-beta.1

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/shared
  - nextclaw

- Updated dependencies
- Updated dependencies [6bb305f]
- Updated dependencies [9c02046]
  - @nextclaw/core@0.14.5-beta.1
  - @nextclaw/mcp@0.2.15-beta.1
  - @nextclaw/ncp@0.6.4-beta.1
  - @nextclaw/ncp-agent-runtime@0.3.45-beta.1
  - @nextclaw/ncp-mcp@0.1.110-beta.1
  - @nextclaw/ncp-toolkit@0.5.39-beta.1
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.14-beta.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.14-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.14-beta.1
  - @nextclaw/remote@0.2.15-beta.1
  - @nextclaw/runtime@0.3.15-beta.1
  - @nextclaw/kernel@0.5.1-beta.1
  - @nextclaw/server@0.14.5-beta.1
  - @nextclaw/service@0.2.15-beta.1

## 0.21.9-beta.0

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/service
  - nextclaw

- Updated dependencies
- Updated dependencies [13b1d96]
- Updated dependencies [595cc16]
- Updated dependencies [5117e15]
- Updated dependencies [d82790a]
- Updated dependencies [07d776b]
  - @nextclaw/mcp@0.2.15-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.45-beta.0
  - @nextclaw/ncp-mcp@0.1.110-beta.0
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.14-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.14-beta.0
  - @nextclaw/remote@0.2.15-beta.0
  - @nextclaw/runtime@0.3.15-beta.0
  - @nextclaw/service@0.2.15-beta.0
  - @nextclaw/kernel@0.5.1-beta.0
  - @nextclaw/core@0.14.5-beta.0
  - @nextclaw/server@0.14.5-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.14-beta.0
  - @nextclaw/ncp@0.6.4-beta.0
  - @nextclaw/ncp-toolkit@0.5.39-beta.0

## 0.21.8

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/browser-connector
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/service
  - nextclaw

- Updated dependencies [89f2f73]
- Updated dependencies
- Updated dependencies [c4ee481]
- Updated dependencies [d2ca679]
- Updated dependencies [3624bbb]
- Updated dependencies [3624bbb]
  - @nextclaw/core@0.14.4
  - @nextclaw/kernel@0.5.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.13
  - @nextclaw/mcp@0.2.14
  - @nextclaw/ncp@0.6.3
  - @nextclaw/ncp-agent-runtime@0.3.44
  - @nextclaw/ncp-mcp@0.1.109
  - @nextclaw/ncp-toolkit@0.5.38
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.13
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.13
  - @nextclaw/remote@0.2.14
  - @nextclaw/runtime@0.3.14
  - @nextclaw/service@0.2.14
  - @nextclaw/server@0.14.4

## 0.21.7

### Patch Changes

- 7eed591: Add `nextclaw app restart <app-id>` for refreshing live Service App runtimes before product smoke tests.
- Updated dependencies
- Updated dependencies [6b44d57]
- Updated dependencies [d20dc48]
- Updated dependencies [aa681ba]
- Updated dependencies [e283af5]
- Updated dependencies [7eed591]
  - @nextclaw/mcp@0.2.13
  - @nextclaw/ncp@0.6.2
  - @nextclaw/ncp-agent-runtime@0.3.43
  - @nextclaw/ncp-toolkit@0.5.37
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.12
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.12
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.12
  - @nextclaw/remote@0.2.13
  - @nextclaw/server@0.14.3
  - @nextclaw/service@0.2.13
  - @nextclaw/core@0.14.3
  - @nextclaw/kernel@0.4.3
  - @nextclaw/runtime@0.3.13
  - @nextclaw/ncp-mcp@0.1.108

## 0.21.6

### Patch Changes

- 990a171: Fix npm runtime update checks so a beta launcher can detect and update to the matching stable release.
- Updated dependencies
- Updated dependencies [990a171]
- Updated dependencies [36c4e56]
  - @nextclaw/core@0.14.2
  - @nextclaw/mcp@0.2.12
  - @nextclaw/ncp-agent-runtime@0.3.42
  - @nextclaw/ncp-mcp@0.1.107
  - @nextclaw/ncp-toolkit@0.5.36
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.11
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.11
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.11
  - @nextclaw/remote@0.2.12
  - @nextclaw/runtime@0.3.12
  - @nextclaw/server@0.14.2
  - @nextclaw/service@0.2.12
  - @nextclaw/ncp@0.6.1
  - @nextclaw/kernel@0.4.2

## 0.21.5

### Patch Changes

- 1ed5aff: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/companion
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/shared
  - nextclaw

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - nextclaw

- Updated dependencies [1ed5aff]
- Updated dependencies
- Updated dependencies [78fcd8f]
- Updated dependencies [42281c8]
- Updated dependencies [cc024b3]
- Updated dependencies [458c9b0]
- Updated dependencies [6ec95a0]
  - @nextclaw/mcp@0.2.11
  - @nextclaw/ncp-agent-runtime@0.3.41
  - @nextclaw/ncp-mcp@0.1.106
  - @nextclaw/ncp-toolkit@0.5.35
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.10
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.10
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.10
  - @nextclaw/remote@0.2.11
  - @nextclaw/runtime@0.3.11
  - @nextclaw/ncp@0.6.0
  - @nextclaw/server@0.14.1
  - @nextclaw/service@0.2.11
  - @nextclaw/core@0.14.1
  - @nextclaw/kernel@0.4.1

## 0.21.5-beta.0

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/aigen
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/companion
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/shared
  - nextclaw

- Updated dependencies
- Updated dependencies [42281c8]
- Updated dependencies [cc024b3]
- Updated dependencies [458c9b0]
- Updated dependencies [6ec95a0]
  - @nextclaw/mcp@0.2.11-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.41-beta.0
  - @nextclaw/ncp-mcp@0.1.106-beta.0
  - @nextclaw/ncp-toolkit@0.5.35-beta.0
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.10-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.10-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.10-beta.0
  - @nextclaw/remote@0.2.11-beta.0
  - @nextclaw/runtime@0.3.11-beta.0
  - @nextclaw/kernel@0.4.1-beta.0
  - @nextclaw/ncp@0.6.0-beta.0
  - @nextclaw/server@0.14.1-beta.0
  - @nextclaw/core@0.14.1-beta.0
  - @nextclaw/service@0.2.11-beta.0

## 0.21.4

### Patch Changes

- 14c5730: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/companion
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/shared
  - nextclaw

- 13eaf56: Simplify the PWA runtime so service workers no longer reload chat pages or serve stale runtime chunks.
- Updated dependencies [14c5730]
- Updated dependencies [43da21a]
- Updated dependencies [bfa611f]
- Updated dependencies [226b3cf]
- Updated dependencies [0dc6471]
- Updated dependencies [86a0dc8]
- Updated dependencies [240d5ab]
- Updated dependencies [75e0dcb]
- Updated dependencies [170c8be]
- Updated dependencies [86acdbe]
  - @nextclaw/mcp@0.2.10
  - @nextclaw/ncp@0.5.29
  - @nextclaw/ncp-agent-runtime@0.3.40
  - @nextclaw/ncp-mcp@0.1.105
  - @nextclaw/ncp-toolkit@0.5.34
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.9
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.9
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.9
  - @nextclaw/remote@0.2.10
  - @nextclaw/runtime@0.3.10
  - @nextclaw/service@0.2.10
  - @nextclaw/server@0.14.0
  - @nextclaw/core@0.14.0
  - @nextclaw/kernel@0.4.0

## 0.21.4-beta.1

### Patch Changes

- 13eaf56: Simplify the PWA runtime so service workers no longer reload chat pages or serve stale runtime chunks.
- Updated dependencies
- Updated dependencies [bfa611f]
- Updated dependencies [226b3cf]
- Updated dependencies [240d5ab]
- Updated dependencies [75e0dcb]
  - @nextclaw/mcp@0.2.10-beta.1
  - @nextclaw/ncp@0.5.29-beta.1
  - @nextclaw/ncp-agent-runtime@0.3.40-beta.1
  - @nextclaw/ncp-mcp@0.1.105-beta.1
  - @nextclaw/ncp-toolkit@0.5.34-beta.1
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.9-beta.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.9-beta.1
  - @nextclaw/remote@0.2.10-beta.1
  - @nextclaw/runtime@0.3.10-beta.1
  - @nextclaw/service@0.2.10-beta.1
  - @nextclaw/server@0.14.0-beta.1
  - @nextclaw/core@0.14.0-beta.1
  - @nextclaw/kernel@0.4.0-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.9-beta.1

## 0.21.4-beta.0

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/companion
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/shared
  - nextclaw

- Updated dependencies
- Updated dependencies [86a0dc8]
- Updated dependencies [170c8be]
- Updated dependencies [86acdbe]
  - @nextclaw/mcp@0.2.10-beta.0
  - @nextclaw/ncp@0.5.29-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.40-beta.0
  - @nextclaw/ncp-mcp@0.1.105-beta.0
  - @nextclaw/ncp-toolkit@0.5.34-beta.0
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.9-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.9-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.9-beta.0
  - @nextclaw/remote@0.2.10-beta.0
  - @nextclaw/runtime@0.3.10-beta.0
  - @nextclaw/core@0.13.10-beta.0
  - @nextclaw/kernel@0.3.4-beta.0
  - @nextclaw/server@0.13.10-beta.0
  - @nextclaw/service@0.2.10-beta.0

## 0.21.3

### Patch Changes

- 3061877: Decouple cron jobs from channel delivery settings. Scheduled jobs now ask the agent to call the message tool for notifications, while Weixin sends fail honestly when account, channel, API, or context_token delivery state is unavailable.
- Updated dependencies
- Updated dependencies [3061877]
  - @nextclaw/mcp@0.2.9
  - @nextclaw/ncp@0.5.28
  - @nextclaw/ncp-agent-runtime@0.3.39
  - @nextclaw/ncp-mcp@0.1.104
  - @nextclaw/ncp-toolkit@0.5.33
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.8
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.8
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.8
  - @nextclaw/remote@0.2.9
  - @nextclaw/runtime@0.3.9
  - @nextclaw/core@0.13.9
  - @nextclaw/kernel@0.3.3
  - @nextclaw/service@0.2.9
  - @nextclaw/server@0.13.9

## 0.21.2

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.13.8
  - @nextclaw/kernel@0.3.2
  - @nextclaw/mcp@0.2.8
  - @nextclaw/ncp@0.5.27
  - @nextclaw/ncp-agent-runtime@0.3.38
  - @nextclaw/ncp-mcp@0.1.103
  - @nextclaw/ncp-toolkit@0.5.32
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.7
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.7
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.7
  - @nextclaw/remote@0.2.8
  - @nextclaw/runtime@0.3.8
  - @nextclaw/server@0.13.8
  - @nextclaw/service@0.2.8

## 0.21.1

### Patch Changes

- Clarify built-in app creator skills so generated Panel Apps and Service Apps do not ask users to restart NextClaw for normal workspace changes.
- Updated dependencies
  - @nextclaw/core@0.13.7
  - @nextclaw/kernel@0.3.1
  - @nextclaw/service@0.2.7
  - @nextclaw/server@0.13.7
  - @nextclaw/runtime@0.3.7
  - @nextclaw/remote@0.2.7
  - @nextclaw/mcp@0.2.7
  - @nextclaw/ncp-mcp@0.1.102

## 0.21.0

### Minor Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

### Patch Changes

- Updated dependencies
  - @nextclaw/core@0.13.6
  - @nextclaw/kernel@0.3.0
  - @nextclaw/mcp@0.2.6
  - @nextclaw/ncp@0.5.26
  - @nextclaw/ncp-agent-runtime@0.3.37
  - @nextclaw/ncp-mcp@0.1.101
  - @nextclaw/ncp-toolkit@0.5.31
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.6
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.6
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.6
  - @nextclaw/remote@0.2.6
  - @nextclaw/runtime@0.3.6
  - @nextclaw/server@0.13.6
  - @nextclaw/service@0.2.6

## 0.20.5

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.13.5
  - @nextclaw/kernel@0.2.5
  - @nextclaw/mcp@0.2.5
  - @nextclaw/ncp@0.5.25
  - @nextclaw/ncp-agent-runtime@0.3.36
  - @nextclaw/ncp-mcp@0.1.100
  - @nextclaw/ncp-toolkit@0.5.30
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.5
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.5
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.5
  - @nextclaw/remote@0.2.5
  - @nextclaw/runtime@0.3.5
  - @nextclaw/server@0.13.5
  - @nextclaw/service@0.2.5

## 0.20.4

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.13.4
  - @nextclaw/kernel@0.2.4
  - @nextclaw/mcp@0.2.4
  - @nextclaw/ncp@0.5.24
  - @nextclaw/ncp-agent-runtime@0.3.35
  - @nextclaw/ncp-mcp@0.1.99
  - @nextclaw/ncp-toolkit@0.5.29
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.4
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.4
  - @nextclaw/remote@0.2.4
  - @nextclaw/runtime@0.3.4
  - @nextclaw/server@0.13.4
  - @nextclaw/service@0.2.4

## 0.20.3

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.13.3
  - @nextclaw/kernel@0.2.3
  - @nextclaw/mcp@0.2.3
  - @nextclaw/ncp@0.5.23
  - @nextclaw/ncp-agent-runtime@0.3.34
  - @nextclaw/ncp-mcp@0.1.98
  - @nextclaw/ncp-toolkit@0.5.28
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.3
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.3
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.3
  - @nextclaw/remote@0.2.3
  - @nextclaw/runtime@0.3.3
  - @nextclaw/server@0.13.3
  - @nextclaw/service@0.2.3

## 0.20.2

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-runtime-opencode
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.13.2
  - @nextclaw/kernel@0.2.2
  - @nextclaw/mcp@0.2.2
  - @nextclaw/ncp@0.5.22
  - @nextclaw/ncp-agent-runtime@0.3.33
  - @nextclaw/ncp-mcp@0.1.97
  - @nextclaw/ncp-toolkit@0.5.27
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.2
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.2
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.2
  - @nextclaw/remote@0.2.2
  - @nextclaw/runtime@0.3.2
  - @nextclaw/server@0.13.2
  - @nextclaw/service@0.2.2

## 0.20.1

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.13.1
  - @nextclaw/kernel@0.2.1
  - @nextclaw/mcp@0.2.1
  - @nextclaw/ncp@0.5.21
  - @nextclaw/ncp-agent-runtime@0.3.32
  - @nextclaw/ncp-mcp@0.1.96
  - @nextclaw/ncp-toolkit@0.5.26
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.1
  - @nextclaw/remote@0.2.1
  - @nextclaw/runtime@0.3.1
  - @nextclaw/server@0.13.1
  - @nextclaw/service@0.2.1

## 0.20.0

### Minor Changes

- Release the NextClaw lightweight app platform as a minor feature line.

  Panel Apps now receive developer-friendly bridge results: service action lists resolve to arrays, service action invokes resolve to business payloads, and built-in app creator skills document the canonical Panel + Service + Agent contract.

### Patch Changes

- Updated dependencies
  - @nextclaw/core@0.13.0
  - @nextclaw/kernel@0.2.0
  - @nextclaw/mcp@0.2.0
  - @nextclaw/nextclaw-hermes-acp-bridge@0.2.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.0
  - @nextclaw/remote@0.2.0
  - @nextclaw/runtime@0.3.0
  - @nextclaw/server@0.13.0
  - @nextclaw/service@0.2.0
  - @nextclaw/ncp-mcp@0.1.95

## 0.19.33

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.27
  - @nextclaw/kernel@0.1.17
  - @nextclaw/mcp@0.1.92
  - @nextclaw/ncp@0.5.20
  - @nextclaw/ncp-agent-runtime@0.3.31
  - @nextclaw/ncp-mcp@0.1.94
  - @nextclaw/ncp-toolkit@0.5.25
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.19
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.19
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.20
  - @nextclaw/remote@0.1.105
  - @nextclaw/runtime@0.2.59
  - @nextclaw/server@0.12.28
  - @nextclaw/service@0.1.20

## 0.19.32

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.26
  - @nextclaw/kernel@0.1.16
  - @nextclaw/mcp@0.1.91
  - @nextclaw/ncp@0.5.19
  - @nextclaw/ncp-agent-runtime@0.3.30
  - @nextclaw/ncp-mcp@0.1.93
  - @nextclaw/ncp-toolkit@0.5.24
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.18
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.18
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.19
  - @nextclaw/remote@0.1.104
  - @nextclaw/runtime@0.2.58
  - @nextclaw/server@0.12.27
  - @nextclaw/service@0.1.19

## 0.19.31

### Patch Changes

- b99164b: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- 2f4f480: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- 828495f: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- 25207de: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- 854abec: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- 26163ed: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- 5535f60: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- 509b157: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies [b99164b]
- Updated dependencies [2f4f480]
- Updated dependencies [828495f]
- Updated dependencies [25207de]
- Updated dependencies [854abec]
- Updated dependencies [26163ed]
- Updated dependencies [5535f60]
- Updated dependencies [509b157]
  - @nextclaw/core@0.12.25
  - @nextclaw/kernel@0.1.15
  - @nextclaw/mcp@0.1.90
  - @nextclaw/ncp@0.5.18
  - @nextclaw/ncp-agent-runtime@0.3.29
  - @nextclaw/ncp-mcp@0.1.92
  - @nextclaw/ncp-toolkit@0.5.23
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.17
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18
  - @nextclaw/remote@0.1.103
  - @nextclaw/runtime@0.2.57
  - @nextclaw/server@0.12.26
  - @nextclaw/service@0.1.18

## 0.19.31-beta.7

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.25-beta.7
  - @nextclaw/kernel@0.1.15-beta.7
  - @nextclaw/mcp@0.1.90-beta.7
  - @nextclaw/ncp@0.5.18-beta.7
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.7
  - @nextclaw/ncp-mcp@0.1.92-beta.7
  - @nextclaw/ncp-toolkit@0.5.23-beta.7
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.17-beta.7
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.7
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.7
  - @nextclaw/remote@0.1.103-beta.7
  - @nextclaw/runtime@0.2.57-beta.7
  - @nextclaw/server@0.12.26-beta.7
  - @nextclaw/service@0.1.18-beta.7

## 0.19.31-beta.6

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.25-beta.6
  - @nextclaw/kernel@0.1.15-beta.6
  - @nextclaw/mcp@0.1.90-beta.6
  - @nextclaw/ncp@0.5.18-beta.6
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.6
  - @nextclaw/ncp-mcp@0.1.92-beta.6
  - @nextclaw/ncp-toolkit@0.5.23-beta.6
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.17-beta.6
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.6
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.6
  - @nextclaw/remote@0.1.103-beta.6
  - @nextclaw/runtime@0.2.57-beta.6
  - @nextclaw/server@0.12.26-beta.6
  - @nextclaw/service@0.1.18-beta.6

## 0.19.31-beta.5

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.25-beta.5
  - @nextclaw/kernel@0.1.15-beta.5
  - @nextclaw/mcp@0.1.90-beta.5
  - @nextclaw/ncp@0.5.18-beta.5
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.5
  - @nextclaw/ncp-mcp@0.1.92-beta.5
  - @nextclaw/ncp-toolkit@0.5.23-beta.5
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.17-beta.5
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.5
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.5
  - @nextclaw/remote@0.1.103-beta.5
  - @nextclaw/runtime@0.2.57-beta.5
  - @nextclaw/server@0.12.26-beta.5
  - @nextclaw/service@0.1.18-beta.5

## 0.19.31-beta.4

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.25-beta.4
  - @nextclaw/kernel@0.1.15-beta.4
  - @nextclaw/mcp@0.1.90-beta.4
  - @nextclaw/ncp@0.5.18-beta.4
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.4
  - @nextclaw/ncp-mcp@0.1.92-beta.4
  - @nextclaw/ncp-toolkit@0.5.23-beta.4
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.17-beta.4
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.4
  - @nextclaw/remote@0.1.103-beta.4
  - @nextclaw/runtime@0.2.57-beta.4
  - @nextclaw/server@0.12.26-beta.4
  - @nextclaw/service@0.1.18-beta.4

## 0.19.31-beta.3

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.25-beta.3
  - @nextclaw/kernel@0.1.15-beta.3
  - @nextclaw/mcp@0.1.90-beta.3
  - @nextclaw/ncp@0.5.18-beta.3
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.3
  - @nextclaw/ncp-mcp@0.1.92-beta.3
  - @nextclaw/ncp-toolkit@0.5.23-beta.3
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.17-beta.3
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.3
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.3
  - @nextclaw/remote@0.1.103-beta.3
  - @nextclaw/runtime@0.2.57-beta.3
  - @nextclaw/server@0.12.26-beta.3
  - @nextclaw/service@0.1.18-beta.3

## 0.19.31-beta.2

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.25-beta.2
  - @nextclaw/kernel@0.1.15-beta.2
  - @nextclaw/mcp@0.1.90-beta.2
  - @nextclaw/ncp@0.5.18-beta.2
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.2
  - @nextclaw/ncp-mcp@0.1.92-beta.2
  - @nextclaw/ncp-toolkit@0.5.23-beta.2
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.17-beta.2
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.2
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.2
  - @nextclaw/remote@0.1.103-beta.2
  - @nextclaw/runtime@0.2.57-beta.2
  - @nextclaw/server@0.12.26-beta.2
  - @nextclaw/service@0.1.18-beta.2

## 0.19.31-beta.1

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-agent-runtime-next
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.25-beta.1
  - @nextclaw/kernel@0.1.15-beta.1
  - @nextclaw/mcp@0.1.90-beta.1
  - @nextclaw/ncp@0.5.18-beta.1
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.1
  - @nextclaw/ncp-mcp@0.1.92-beta.1
  - @nextclaw/ncp-toolkit@0.5.23-beta.1
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.17-beta.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.1
  - @nextclaw/remote@0.1.103-beta.1
  - @nextclaw/runtime@0.2.57-beta.1
  - @nextclaw/server@0.12.26-beta.1
  - @nextclaw/service@0.1.18-beta.1

## 0.19.31-beta.0

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-dingtalk
  - @nextclaw/channel-extension-discord
  - @nextclaw/channel-extension-email
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-slack
  - @nextclaw/channel-extension-telegram
  - @nextclaw/channel-extension-wecom
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-extension-whatsapp
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.25-beta.0
  - @nextclaw/kernel@0.1.15-beta.0
  - @nextclaw/mcp@0.1.90-beta.0
  - @nextclaw/ncp@0.5.18-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.0
  - @nextclaw/ncp-mcp@0.1.92-beta.0
  - @nextclaw/ncp-toolkit@0.5.23-beta.0
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.17-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.0
  - @nextclaw/remote@0.1.103-beta.0
  - @nextclaw/runtime@0.2.57-beta.0
  - @nextclaw/server@0.12.26-beta.0
  - @nextclaw/service@0.1.18-beta.0

## 0.19.28

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.24
  - @nextclaw/kernel@0.1.14
  - @nextclaw/mcp@0.1.89
  - @nextclaw/ncp@0.5.17
  - @nextclaw/ncp-agent-runtime@0.3.28
  - @nextclaw/ncp-mcp@0.1.91
  - @nextclaw/ncp-toolkit@0.5.22
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.16
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.16
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.17
  - @nextclaw/openclaw-compat@1.0.24
  - @nextclaw/remote@0.1.102
  - @nextclaw/runtime@0.2.56
  - @nextclaw/server@0.12.25
  - @nextclaw/service@0.1.17

## 0.19.27

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.23
  - @nextclaw/kernel@0.1.13
  - @nextclaw/mcp@0.1.88
  - @nextclaw/ncp@0.5.16
  - @nextclaw/ncp-agent-runtime@0.3.27
  - @nextclaw/ncp-mcp@0.1.90
  - @nextclaw/ncp-toolkit@0.5.21
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.15
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.15
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.16
  - @nextclaw/openclaw-compat@1.0.23
  - @nextclaw/remote@0.1.101
  - @nextclaw/runtime@0.2.55
  - @nextclaw/server@0.12.24
  - @nextclaw/service@0.1.16

## 0.19.26

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.22
  - @nextclaw/kernel@0.1.12
  - @nextclaw/mcp@0.1.87
  - @nextclaw/ncp@0.5.15
  - @nextclaw/ncp-agent-runtime@0.3.26
  - @nextclaw/ncp-mcp@0.1.89
  - @nextclaw/ncp-toolkit@0.5.20
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.14
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.14
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.15
  - @nextclaw/openclaw-compat@1.0.22
  - @nextclaw/remote@0.1.100
  - @nextclaw/runtime@0.2.54
  - @nextclaw/server@0.12.23
  - @nextclaw/service@0.1.15

## 0.19.25

### Patch Changes

- Keep Windows desktop titlebar drag available after resizing into compact viewports.

## 0.19.24

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.21
  - @nextclaw/kernel@0.1.11
  - @nextclaw/mcp@0.1.86
  - @nextclaw/ncp@0.5.14
  - @nextclaw/ncp-agent-runtime@0.3.25
  - @nextclaw/ncp-mcp@0.1.88
  - @nextclaw/ncp-toolkit@0.5.19
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.13
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.13
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.14
  - @nextclaw/openclaw-compat@1.0.21
  - @nextclaw/remote@0.1.99
  - @nextclaw/runtime@0.2.53
  - @nextclaw/server@0.12.22
  - @nextclaw/service@0.1.14

## 0.19.23

### Patch Changes

- Publish the Weixin asset store method binding fix and current packaged UI/runtime entry updates.
- Updated dependencies
  - @nextclaw/ncp-agent-runtime@0.3.24
  - @nextclaw/ncp-toolkit@0.5.18
  - @nextclaw/kernel@0.1.10
  - @nextclaw/service@0.1.13
  - @nextclaw/remote@0.1.98
  - @nextclaw/server@0.12.21

## 0.19.21

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-qq
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.20
  - @nextclaw/kernel@0.1.9
  - @nextclaw/mcp@0.1.85
  - @nextclaw/ncp@0.5.13
  - @nextclaw/ncp-agent-runtime@0.3.23
  - @nextclaw/ncp-mcp@0.1.87
  - @nextclaw/ncp-toolkit@0.5.18
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.12
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.12
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.13
  - @nextclaw/openclaw-compat@1.0.20
  - @nextclaw/remote@0.1.97
  - @nextclaw/runtime@0.2.52
  - @nextclaw/server@0.12.20
  - @nextclaw/service@0.1.12

## 0.19.17

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.19
  - @nextclaw/kernel@0.1.8
  - @nextclaw/mcp@0.1.84
  - @nextclaw/ncp@0.5.12
  - @nextclaw/ncp-agent-runtime@0.3.22
  - @nextclaw/ncp-mcp@0.1.86
  - @nextclaw/ncp-toolkit@0.5.17
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.11
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.11
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.12
  - @nextclaw/openclaw-compat@1.0.19
  - @nextclaw/remote@0.1.96
  - @nextclaw/runtime@0.2.51
  - @nextclaw/server@0.12.19
  - @nextclaw/service@0.1.11

## 0.19.16

### Patch Changes

- Release frontend UI changes only.

## 0.19.15

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.18
  - @nextclaw/kernel@0.1.7
  - @nextclaw/mcp@0.1.83
  - @nextclaw/ncp@0.5.11
  - @nextclaw/ncp-agent-runtime@0.3.21
  - @nextclaw/ncp-mcp@0.1.85
  - @nextclaw/ncp-toolkit@0.5.16
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.10
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.10
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.11
  - @nextclaw/openclaw-compat@1.0.18
  - @nextclaw/remote@0.1.95
  - @nextclaw/runtime@0.2.50
  - @nextclaw/server@0.12.18
  - @nextclaw/service@0.1.10

## 0.19.10

### Patch Changes

- Hide Windows stdio runtime probes and sessions so desktop startup does not flash console windows.

## 0.19.9

### Patch Changes

- Fix desktop first-run readiness by starting from the packaged runtime before seed bundle preparation.
- Tighten Windows desktop smoke to require the real runtime URL and core API probes.

## 0.19.8

### Patch Changes

- Make `nextclaw update` apply downloaded runtime updates by default, with `--download-only` for staging without switching.
- Updated dependencies
  - @nextclaw/service@0.1.9

## 0.19.7

### Patch Changes

- Auto-generated full public stable release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-feishu
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.17
  - @nextclaw/kernel@0.1.6
  - @nextclaw/mcp@0.1.82
  - @nextclaw/ncp@0.5.10
  - @nextclaw/ncp-agent-runtime@0.3.20
  - @nextclaw/ncp-mcp@0.1.84
  - @nextclaw/ncp-toolkit@0.5.15
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.9
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.9
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.10
  - @nextclaw/openclaw-compat@1.0.17
  - @nextclaw/remote@0.1.94
  - @nextclaw/runtime@0.2.49
  - @nextclaw/server@0.12.17
  - @nextclaw/service@0.1.8

## 0.19.6

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/companion@0.1.4
  - @nextclaw/core@0.12.16
  - @nextclaw/kernel@0.1.5
  - @nextclaw/mcp@0.1.81
  - @nextclaw/ncp@0.5.9
  - @nextclaw/ncp-agent-runtime@0.3.19
  - @nextclaw/ncp-mcp@0.1.83
  - @nextclaw/ncp-toolkit@0.5.14
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.8
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.8
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.9
  - @nextclaw/openclaw-compat@1.0.16
  - @nextclaw/remote@0.1.93
  - @nextclaw/runtime@0.2.48
  - @nextclaw/server@0.12.16
  - @nextclaw/service@0.1.7

## 0.19.5

### Patch Changes

- Fix runtime update status messaging and centralize packaged distribution metadata for npm runtime updates.
- Updated dependencies
  - @nextclaw/service@0.1.6

## 0.19.4

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/companion@0.1.3
  - @nextclaw/core@0.12.15
  - @nextclaw/kernel@0.1.4
  - @nextclaw/mcp@0.1.80
  - @nextclaw/ncp@0.5.8
  - @nextclaw/ncp-agent-runtime@0.3.18
  - @nextclaw/ncp-mcp@0.1.82
  - @nextclaw/ncp-toolkit@0.5.13
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.7
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.7
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.8
  - @nextclaw/openclaw-compat@1.0.15
  - @nextclaw/remote@0.1.92
  - @nextclaw/runtime@0.2.47
  - @nextclaw/server@0.12.15
  - @nextclaw/service@0.1.5

## 0.19.3

### Patch Changes

- Ensure published npm installs discover the packaged runtime update public key when running `nextclaw update`.
- Updated dependencies
  - @nextclaw/service@0.1.4

## 0.19.2

### Patch Changes

- Keep the published NextClaw CLI version and runtime update launcher version owned by the nextclaw package when using the service package runtime.
- Updated dependencies
  - @nextclaw/service@0.1.3

## 0.19.1

### Patch Changes

- Fix the published npm launcher fallback so the service-hosted launcher starts the packaged nextclaw app entrypoint.
- Updated dependencies
  - @nextclaw/service@0.1.2

## 0.19.0

### Minor Changes

- Stable minor release for the NextClaw npm package, with patch releases for the workspace dependency closure.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-extension-weixin
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/extension-sdk
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-narp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-narp-runtime-codex-sdk
  - @nextclaw/nextclaw-narp-stdio-runtime-wrapper
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui
  - nextclaw

### Patch Changes

- Updated dependencies
  - @nextclaw/companion@0.1.2
  - @nextclaw/core@0.12.14
  - @nextclaw/kernel@0.1.3
  - @nextclaw/mcp@0.1.79
  - @nextclaw/ncp@0.5.7
  - @nextclaw/ncp-agent-runtime@0.3.17
  - @nextclaw/ncp-mcp@0.1.81
  - @nextclaw/ncp-toolkit@0.5.12
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.6
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.6
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.7
  - @nextclaw/openclaw-compat@1.0.14
  - @nextclaw/remote@0.1.91
  - @nextclaw/runtime@0.2.46
  - @nextclaw/server@0.12.14
  - @nextclaw/service@0.1.1

## 0.18.12

### Patch Changes

- 0251268: Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat-ui
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/ncp
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- 2418020: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- a5da9d6: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- 1600643: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- 223037c: Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- b5ad059: Fix managed runtime update apply to auto-restart service hosts launched through the runtime bundle launcher.
- eb0bc85: Fix managed runtime update apply to restart through the launcher so the restarted service reflects the newly applied runtime version immediately.
- e380101: Strip runtime bundle child launch markers before managed-service relaunch so in-app runtime update apply restarts into the downloaded runtime instead of falling back to the packaged launcher version.
- 9ff8504: Track the managed service runtime child PID after readiness so in-app runtime update apply can stop and relaunch the real serving process instead of only the launcher wrapper.
- 4178381: Prefer the packaged npm runtime when the installed launcher version is newer than the stale current bundle pointer, so upgrading `nextclaw@beta` no longer keeps booting an older runtime bundle and showing the old product version.
- 85d8439: Fix QQ channel startup readiness so non-development services wait for the QQ bot connection, surface SDK start timeouts, and retry instead of reporting a ready channel before the bot is connected.
- 42e0140: Queue a fresh npm-only beta release for nextclaw so the package-only beta path can be validated without opening the runtime update channel.
- b6c7a9c: Queue a follow-up beta so the fixed managed-service host can be verified on its next runtime update hop.
- 9802516: Queue a follow-up beta release to verify managed runtime update apply restarts the service automatically.
- 461ec1a: Queue beta.15 so the fixed beta.14 managed host can be verified against a newer runtime update.
- 72ed7d0: Queue beta.17 so the fixed beta.16 managed host can be verified against a newer runtime update.
- Updated dependencies [0251268]
- Updated dependencies [a11f4fd]
- Updated dependencies [2418020]
- Updated dependencies [a5da9d6]
- Updated dependencies [1600643]
- Updated dependencies [223037c]
- Updated dependencies [85d8439]
  - @nextclaw/core@0.12.13
  - @nextclaw/ncp@0.5.6
  - @nextclaw/ncp-toolkit@0.5.11
  - @nextclaw/runtime@0.2.45
  - @nextclaw/server@0.12.13
  - @nextclaw/companion@0.1.1
  - @nextclaw/kernel@0.1.2
  - @nextclaw/mcp@0.1.78
  - @nextclaw/ncp-agent-runtime@0.3.16
  - @nextclaw/ncp-mcp@0.1.80
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.5
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.5
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.6
  - @nextclaw/openclaw-compat@1.0.13
  - @nextclaw/remote@0.1.90

## 0.18.12-beta.22

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/companion@0.1.1-beta.6
  - @nextclaw/core@0.12.13-beta.5
  - @nextclaw/kernel@0.1.2-beta.6
  - @nextclaw/mcp@0.1.78-beta.5
  - @nextclaw/ncp@0.5.6-beta.4
  - @nextclaw/ncp-agent-runtime@0.3.16-beta.5
  - @nextclaw/ncp-mcp@0.1.80-beta.5
  - @nextclaw/ncp-toolkit@0.5.11-beta.4
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.5-beta.5
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.5-beta.5
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.6-beta.5
  - @nextclaw/openclaw-compat@1.0.13-beta.6
  - @nextclaw/remote@0.1.90-beta.6
  - @nextclaw/runtime@0.2.45-beta.4
  - @nextclaw/server@0.12.13-beta.6

## 0.18.12-beta.21

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/companion@0.1.1-beta.5
  - @nextclaw/core@0.12.13-beta.4
  - @nextclaw/kernel@0.1.2-beta.5
  - @nextclaw/mcp@0.1.78-beta.4
  - @nextclaw/ncp@0.5.6-beta.3
  - @nextclaw/ncp-agent-runtime@0.3.16-beta.4
  - @nextclaw/ncp-mcp@0.1.80-beta.4
  - @nextclaw/ncp-toolkit@0.5.11-beta.3
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.5-beta.4
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.5-beta.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.6-beta.4
  - @nextclaw/openclaw-compat@1.0.13-beta.5
  - @nextclaw/remote@0.1.90-beta.5
  - @nextclaw/runtime@0.2.45-beta.3
  - @nextclaw/server@0.12.13-beta.5

## 0.18.12-beta.20

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/companion@0.1.1-beta.4
  - @nextclaw/core@0.12.13-beta.3
  - @nextclaw/kernel@0.1.2-beta.4
  - @nextclaw/mcp@0.1.78-beta.3
  - @nextclaw/ncp@0.5.6-beta.2
  - @nextclaw/ncp-agent-runtime@0.3.16-beta.3
  - @nextclaw/ncp-mcp@0.1.80-beta.3
  - @nextclaw/ncp-toolkit@0.5.11-beta.2
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.5-beta.3
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.5-beta.3
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.6-beta.3
  - @nextclaw/openclaw-compat@1.0.13-beta.4
  - @nextclaw/remote@0.1.90-beta.4
  - @nextclaw/runtime@0.2.45-beta.2
  - @nextclaw/server@0.12.13-beta.4

## 0.18.12-beta.19

### Patch Changes

- Auto-generated full public beta release batch.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/client-sdk
  - @nextclaw/companion
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/companion@0.1.1-beta.3
  - @nextclaw/core@0.12.13-beta.2
  - @nextclaw/kernel@0.1.2-beta.3
  - @nextclaw/mcp@0.1.78-beta.2
  - @nextclaw/ncp@0.5.6-beta.1
  - @nextclaw/ncp-agent-runtime@0.3.16-beta.2
  - @nextclaw/ncp-mcp@0.1.80-beta.2
  - @nextclaw/ncp-toolkit@0.5.11-beta.1
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.5-beta.2
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.5-beta.2
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.6-beta.2
  - @nextclaw/openclaw-compat@1.0.13-beta.3
  - @nextclaw/remote@0.1.90-beta.3
  - @nextclaw/runtime@0.2.45-beta.1
  - @nextclaw/server@0.12.13-beta.3

## 0.18.12-beta.18

### Patch Changes

- 85d8439: Fix QQ channel startup readiness so non-development services wait for the QQ bot connection, surface SDK start timeouts, and retry instead of reporting a ready channel before the bot is connected.
- Updated dependencies [85d8439]
  - @nextclaw/openclaw-compat@1.0.13-beta.2
  - @nextclaw/server@0.12.13-beta.2
  - @nextclaw/remote@0.1.90-beta.2
  - @nextclaw/companion@0.1.1-beta.2

## 0.18.12-beta.17

### Patch Changes

- 72ed7d0: Queue beta.17 so the fixed beta.16 managed host can be verified against a newer runtime update.

## 0.18.12-beta.16

### Patch Changes

- e380101: Strip runtime bundle child launch markers before managed-service relaunch so in-app runtime update apply restarts into the downloaded runtime instead of falling back to the packaged launcher version.

## 0.18.12-beta.15

### Patch Changes

- 461ec1a: Queue beta.15 so the fixed beta.14 managed host can be verified against a newer runtime update.

## 0.18.12-beta.14

### Patch Changes

- 9ff8504: Track the managed service runtime child PID after readiness so in-app runtime update apply can stop and relaunch the real serving process instead of only the launcher wrapper.

## 0.18.12-beta.13

### Patch Changes

- 9802516: Queue a follow-up beta release to verify managed runtime update apply restarts the service automatically.

## 0.18.12-beta.12

### Patch Changes

- b5ad059: Fix managed runtime update apply to auto-restart service hosts launched through the runtime bundle launcher.

## 0.18.12-beta.11

### Patch Changes

- b6c7a9c: Queue a follow-up beta so the fixed managed-service host can be verified on its next runtime update hop.

## 0.18.12-beta.10

### Patch Changes

- eb0bc85: Fix managed runtime update apply to restart through the launcher so the restarted service reflects the newly applied runtime version immediately.

## 0.18.12-beta.9

### Patch Changes

- 42e0140: Queue a fresh npm-only beta release for nextclaw so the package-only beta path can be validated without opening the runtime update channel.

## 0.18.12-beta.8

### Patch Changes

- 4178381: Prefer the packaged npm runtime when the installed launcher version is newer than the stale current bundle pointer, so upgrading `nextclaw@beta` no longer keeps booting an older runtime bundle and showing the old product version.

## 0.18.12-beta.7

### Patch Changes

- Updated dependencies
  - @nextclaw/companion@0.1.1-beta.1
  - @nextclaw/kernel@0.1.2-beta.2
  - @nextclaw/mcp@0.1.78-beta.1
  - @nextclaw/ncp-agent-runtime@0.3.16-beta.1
  - @nextclaw/ncp-mcp@0.1.80-beta.1
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.5-beta.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.5-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.6-beta.1
  - @nextclaw/openclaw-compat@1.0.13-beta.1
  - @nextclaw/remote@0.1.90-beta.1
  - @nextclaw/server@0.12.13-beta.1
  - @nextclaw/ncp-toolkit@0.5.11-beta.0

## 0.18.12-beta.3

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat-ui
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/ncp
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.13-beta.1
  - @nextclaw/ncp@0.5.6-beta.0
  - @nextclaw/ncp-toolkit@0.5.11-beta.0
  - @nextclaw/runtime@0.2.45-beta.0
  - @nextclaw/server@0.12.13-beta.0
  - @nextclaw/openclaw-compat@1.0.13-beta.0
  - @nextclaw/mcp@0.1.78-beta.0
  - @nextclaw/remote@0.1.90-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.16-beta.0
  - @nextclaw/ncp-mcp@0.1.80-beta.0
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.5-beta.0
  - @nextclaw/kernel@0.1.2-beta.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.5-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.6-beta.0
  - @nextclaw/companion@0.1.1-beta.0

## 0.18.11

### Patch Changes

- Preserve explicit empty reasoning content across DeepSeek-compatible tool replay paths.

## 0.18.10

### Patch Changes

- Add target session support for cron jobs across CLI, API, UI, and agent tooling.
- Updated dependencies
  - @nextclaw/core@0.12.12
  - @nextclaw/server@0.12.12
  - @nextclaw/mcp@0.1.77
  - @nextclaw/openclaw-compat@1.0.12
  - @nextclaw/remote@0.1.89
  - @nextclaw/runtime@0.2.44
  - @nextclaw/ncp-mcp@0.1.79

## 0.18.9

### Patch Changes

- Fix mobile Chrome viewport sizing so the bottom navigation and chat input stay visible.

## 0.18.8

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat-ui
  - @nextclaw/ui
  - nextclaw

## 0.18.7

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat-ui
  - @nextclaw/ui
  - nextclaw

## 0.18.6

### Patch Changes

- Release frontend UI changes only.

## 0.18.5

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/ui
  - nextclaw

## 0.18.4

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat-ui
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/core
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.11
  - @nextclaw/mcp@0.1.76
  - @nextclaw/ncp@0.5.5
  - @nextclaw/ncp-agent-runtime@0.3.15
  - @nextclaw/ncp-mcp@0.1.78
  - @nextclaw/ncp-toolkit@0.5.10
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.4
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.5
  - @nextclaw/openclaw-compat@1.0.11
  - @nextclaw/remote@0.1.88
  - @nextclaw/runtime@0.2.43
  - @nextclaw/server@0.12.11

## 0.18.3

### Patch Changes

- Fix packaged CLI UI static bundle resolution after npm update and restart.

## 0.18.2

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat-ui
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.10
  - @nextclaw/mcp@0.1.75
  - @nextclaw/ncp@0.5.4
  - @nextclaw/ncp-agent-runtime@0.3.14
  - @nextclaw/ncp-mcp@0.1.77
  - @nextclaw/ncp-toolkit@0.5.9
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.3
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.3
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.4
  - @nextclaw/openclaw-compat@1.0.10
  - @nextclaw/remote@0.1.87
  - @nextclaw/runtime@0.2.42
  - @nextclaw/server@0.12.10

## 0.18.1

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat-ui
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-hermes-acp-bridge
  - @nextclaw/nextclaw-ncp-runtime-adapter-hermes-http
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-http-client
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-stdio-client
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.9
  - @nextclaw/mcp@0.1.74
  - @nextclaw/ncp@0.5.3
  - @nextclaw/ncp-agent-runtime@0.3.13
  - @nextclaw/ncp-mcp@0.1.76
  - @nextclaw/ncp-toolkit@0.5.8
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.2
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.2
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.3
  - @nextclaw/openclaw-compat@1.0.9
  - @nextclaw/remote@0.1.86
  - @nextclaw/runtime@0.2.41
  - @nextclaw/server@0.12.9

## 0.18.0

### Minor Changes

- Promote Hermes ACP bridge extraction into a published runtime package and ship the NextClaw 0.18 release line.

### Patch Changes

- Updated dependencies
  - @nextclaw/core@0.12.8
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.2
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.1
  - @nextclaw/mcp@0.1.73
  - @nextclaw/openclaw-compat@1.0.8
  - @nextclaw/remote@0.1.85
  - @nextclaw/runtime@0.2.40
  - @nextclaw/server@0.12.8
  - @nextclaw/ncp-mcp@0.1.75

## 0.17.12

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat-ui
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/core
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/openclaw-compat
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.7
  - @nextclaw/ncp@0.5.2
  - @nextclaw/ncp-agent-runtime@0.3.12
  - @nextclaw/ncp-toolkit@0.5.7
  - @nextclaw/openclaw-compat@1.0.7
  - @nextclaw/server@0.12.7
  - @nextclaw/mcp@0.1.72
  - @nextclaw/remote@0.1.84
  - @nextclaw/runtime@0.2.39
  - @nextclaw/ncp-mcp@0.1.74
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.1

## 0.17.11

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-feishu
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-react-ui
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.6
  - @nextclaw/mcp@0.1.71
  - @nextclaw/ncp@0.5.1
  - @nextclaw/ncp-agent-runtime@0.3.11
  - @nextclaw/ncp-mcp@0.1.73
  - @nextclaw/ncp-toolkit@0.5.6
  - @nextclaw/openclaw-compat@1.0.6
  - @nextclaw/remote@0.1.83
  - @nextclaw/runtime@0.2.38
  - @nextclaw/server@0.12.6

## 0.17.10

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat-ui
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/core
  - @nextclaw/mcp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.5
  - @nextclaw/mcp@0.1.70
  - @nextclaw/ncp-agent-runtime@0.3.10
  - @nextclaw/ncp-mcp@0.1.72
  - @nextclaw/ncp-toolkit@0.5.5
  - @nextclaw/openclaw-compat@1.0.5
  - @nextclaw/remote@0.1.82
  - @nextclaw/runtime@0.2.37
  - @nextclaw/server@0.12.5

## 0.17.9

### Patch Changes

- Skip the global reinstall path when `nextclaw update` is already on the latest published version, so the command exits cleanly instead of re-running npm install unnecessarily.

## 0.17.8

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat-ui
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/core
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-ncp-runtime-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-codex-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/openclaw-compat
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.4
  - @nextclaw/ncp-agent-runtime@0.3.9
  - @nextclaw/ncp-toolkit@0.5.4
  - @nextclaw/openclaw-compat@1.0.4
  - @nextclaw/runtime@0.2.36
  - @nextclaw/server@0.12.4
  - @nextclaw/mcp@0.1.69
  - @nextclaw/remote@0.1.81
  - @nextclaw/ncp-mcp@0.1.71

## 0.17.6

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/agent-chat-ui
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.3
  - @nextclaw/mcp@0.1.68
  - @nextclaw/ncp-agent-runtime@0.3.8
  - @nextclaw/ncp-mcp@0.1.70
  - @nextclaw/ncp-toolkit@0.5.3
  - @nextclaw/openclaw-compat@1.0.3
  - @nextclaw/remote@0.1.80
  - @nextclaw/runtime@0.2.35
  - @nextclaw/server@0.12.3

## 0.17.5

### Patch Changes

- Release image preview simplification and project-first chat sidebar improvements.

## 0.17.4

### Patch Changes

- Release frontend UI changes only.

## 0.17.3

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/channel-plugin-dingtalk
  - @nextclaw/channel-plugin-discord
  - @nextclaw/channel-plugin-email
  - @nextclaw/channel-plugin-mochat
  - @nextclaw/channel-plugin-qq
  - @nextclaw/channel-plugin-slack
  - @nextclaw/channel-plugin-telegram
  - @nextclaw/channel-plugin-wecom
  - @nextclaw/channel-plugin-weixin
  - @nextclaw/channel-plugin-whatsapp
  - @nextclaw/channel-runtime
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/mcp
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
  - @nextclaw/ncp-toolkit
  - @nextclaw/nextclaw-ncp-runtime-plugin-claude-code-sdk
  - @nextclaw/nextclaw-ncp-runtime-plugin-codex-sdk
  - @nextclaw/openclaw-compat
  - @nextclaw/remote
  - @nextclaw/runtime
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.2
  - @nextclaw/mcp@0.1.67
  - @nextclaw/ncp-mcp@0.1.69
  - @nextclaw/ncp-toolkit@0.5.2
  - @nextclaw/openclaw-compat@1.0.2
  - @nextclaw/remote@0.1.79
  - @nextclaw/runtime@0.2.34
  - @nextclaw/server@0.12.2

## 0.17.2

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/core
  - @nextclaw/feishu-core
  - @nextclaw/ncp-toolkit
  - @nextclaw/server
  - @nextclaw/ui
  - nextclaw

- Updated dependencies
  - @nextclaw/core@0.12.1
  - @nextclaw/ncp-toolkit@0.5.1
  - @nextclaw/server@0.12.1
  - @nextclaw/mcp@0.1.66
  - @nextclaw/openclaw-compat@1.0.1
  - @nextclaw/remote@0.1.78
  - @nextclaw/runtime@0.2.33
  - @nextclaw/ncp-mcp@0.1.68

## 0.17.1

### Patch Changes

- Fix managed background service startup so `nextclaw start` and `nextclaw restart` relaunch the service through the real CLI entrypoint instead of incorrectly spawning `node serve ...`.

## 0.17.0

### Minor Changes

- Release the unpublished multi-agent batch as one aligned npm release.

  This release includes the new multi-agent management flow across CLI, server, and UI, agent-scoped session ownership and child-session conversation unification, plus the agent identity rendering improvements for spawned child sessions and tool cards.

  It also ships the openclaw marketplace/runtime npm install alignment and republishes the dependent public package chain so workspace versions stay consistent downstream.

### Patch Changes

- Updated dependencies
  - @nextclaw/server@0.12.0
  - @nextclaw/core@0.12.0
  - @nextclaw/ncp@0.5.0
  - @nextclaw/ncp-toolkit@0.5.0
  - @nextclaw/openclaw-compat@1.0.0
  - @nextclaw/remote@0.1.77
  - @nextclaw/mcp@0.1.65
  - @nextclaw/runtime@0.2.32
  - @nextclaw/ncp-agent-runtime@0.3.7
  - @nextclaw/ncp-mcp@0.1.67

## 0.16.33

### Patch Changes

- Republish the packages changed after the April 3 unified release batch so the published tarballs match the current workspace, including the new NCP session request and session spawn flow.
- Updated dependencies
  - @nextclaw/core@0.11.17
  - @nextclaw/ncp-toolkit@0.4.17
  - @nextclaw/mcp@0.1.64
  - @nextclaw/openclaw-compat@0.3.58
  - @nextclaw/remote@0.1.76
  - @nextclaw/runtime@0.2.31
  - @nextclaw/server@0.11.24
  - @nextclaw/ncp-mcp@0.1.66

## 0.16.32

### Patch Changes

- Publish the full April 2 to April 3 public package drift as one aligned patch batch.

  This release includes the session-scoped project context chain, project-aware skill loading, chat header project interactions, server path picker improvements, file operation card rendering refinements, and the aligned runtime or engine updates behind them.

  It also republishes the affected direct dependents so workspace dependency versions stay aligned for downstream installs.

- Updated dependencies
  - @nextclaw/core@0.11.16
  - @nextclaw/mcp@0.1.63
  - @nextclaw/ncp-mcp@0.1.65
  - @nextclaw/ncp-toolkit@0.4.16
  - @nextclaw/openclaw-compat@0.3.57
  - @nextclaw/remote@0.1.75
  - @nextclaw/runtime@0.2.30
  - @nextclaw/server@0.11.23

## 0.16.31

### Patch Changes

- Publish the remaining unpublished workspace drift from March 31 and April 1 as one aligned patch batch, including the native file preview pipeline updates, structured terminal tool result rendering, and the recent tool card UX refinements.
- Updated dependencies
  - @nextclaw/ncp@0.4.6
  - @nextclaw/ncp-agent-runtime@0.3.6
  - @nextclaw/ncp-toolkit@0.4.15
  - @nextclaw/core@0.11.15
  - @nextclaw/mcp@0.1.62
  - @nextclaw/remote@0.1.74
  - @nextclaw/runtime@0.2.29
  - @nextclaw/openclaw-compat@0.3.56
  - @nextclaw/ncp-mcp@0.1.64
  - @nextclaw/server@0.11.22

## 0.16.30

### Patch Changes

- f65c1f5: Republish Nextclaw UI with upstream frontend dependency chain.
- Updated dependencies [f65c1f5]
  - @nextclaw/ncp@0.4.5
  - @nextclaw/ncp-agent-runtime@0.3.5
  - @nextclaw/ncp-mcp@0.1.63
  - @nextclaw/ncp-toolkit@0.4.14
  - @nextclaw/openclaw-compat@0.3.55
  - @nextclaw/server@0.11.21
  - @nextclaw/remote@0.1.73

## 0.16.29

### Patch Changes

- Publish the remaining unpublished drift from today's commits as one unified patch batch.

  This batch includes the chat skill token rendering and recent-skill ordering updates, the enter-to-send guard while a chat run is active, and the tightened tool argument validation across the NCP/runtime bridge. It also republishes the dependent public package chain so workspace dependency versions stay aligned for downstream installs.

- Updated dependencies
  - @nextclaw/core@0.11.14
  - @nextclaw/mcp@0.1.61
  - @nextclaw/ncp@0.4.4
  - @nextclaw/ncp-agent-runtime@0.3.4
  - @nextclaw/ncp-mcp@0.1.62
  - @nextclaw/ncp-toolkit@0.4.13
  - @nextclaw/openclaw-compat@0.3.54
  - @nextclaw/remote@0.1.72
  - @nextclaw/runtime@0.2.28
  - @nextclaw/server@0.11.20

## 0.16.28

### Patch Changes

- 9a336f2: Publish the remaining public-package drift from today's commits as one unified patch batch, including the channel enable/disable fixes, declarative channel form layout, subagent follow-up/runtime fixes, and the landing asset updates that landed after the last tagged release.
- Updated dependencies [9a336f2]
  - @nextclaw/core@0.11.13
  - @nextclaw/mcp@0.1.60
  - @nextclaw/ncp@0.4.3
  - @nextclaw/ncp-agent-runtime@0.3.3
  - @nextclaw/ncp-mcp@0.1.61
  - @nextclaw/ncp-toolkit@0.4.12
  - @nextclaw/openclaw-compat@0.3.53
  - @nextclaw/remote@0.1.71
  - @nextclaw/runtime@0.2.27
  - @nextclaw/server@0.11.19

## 0.16.27

### Patch Changes

- Release pending session labeling and session context icon improvements.
- Updated dependencies
  - @nextclaw/core@0.11.12
  - @nextclaw/ncp-toolkit@0.4.11
  - @nextclaw/server@0.11.18
  - @nextclaw/mcp@0.1.59
  - @nextclaw/openclaw-compat@0.3.52
  - @nextclaw/remote@0.1.70
  - @nextclaw/runtime@0.2.26
  - @nextclaw/ncp-mcp@0.1.60

## 0.16.26

### Patch Changes

- Align NCP chat session run status with direct realtime events so parent replies, sidebar spinners, and chat completion state settle without refresh after sub-agent runs finish.
- Updated dependencies
  - @nextclaw/ncp-toolkit@0.4.10
  - @nextclaw/server@0.11.17
  - @nextclaw/openclaw-compat@0.3.51
  - @nextclaw/remote@0.1.69

## 0.16.25

### Patch Changes

- Publish the NCP subagent live follow-up fixes, including spawn tool result updates, parent-agent realtime continuation, and the aligned frontend chat visibility changes.
- Updated dependencies
  - @nextclaw/core@0.11.11
  - @nextclaw/ncp@0.4.2
  - @nextclaw/ncp-agent-runtime@0.3.2
  - @nextclaw/ncp-toolkit@0.4.9
  - @nextclaw/mcp@0.1.58
  - @nextclaw/openclaw-compat@0.3.50
  - @nextclaw/remote@0.1.68
  - @nextclaw/runtime@0.2.25
  - @nextclaw/server@0.11.16
  - @nextclaw/ncp-mcp@0.1.59

## 0.16.24

### Patch Changes

- Release frontend UI changes only.

## 0.16.23

### Patch Changes

- Fix NCP subagent completion so results persist back into the originating session, become visible in chat after realtime refresh, and no longer depend on the legacy system-message relay.
- Updated dependencies
  - @nextclaw/core@0.11.10
  - @nextclaw/ncp-toolkit@0.4.8
  - @nextclaw/mcp@0.1.57
  - @nextclaw/server@0.11.15
  - @nextclaw/openclaw-compat@0.3.49
  - @nextclaw/remote@0.1.67
  - @nextclaw/runtime@0.2.24
  - @nextclaw/ncp-mcp@0.1.58

## 0.16.22

### Patch Changes

- Align cron list semantics across the agent tool, CLI, and UI server so disabled jobs are visible by default with explicit enabled/disabled status, add clear enable/disable actions without conflating them with remove, and tighten cron skill guidance so one-shot jobs use `at` and scheduled channel sends store runnable instructions instead of only outbound message text.
- Updated dependencies
  - @nextclaw/core@0.11.9
  - @nextclaw/server@0.11.14
  - @nextclaw/mcp@0.1.56
  - @nextclaw/openclaw-compat@0.3.48
  - @nextclaw/remote@0.1.66
  - @nextclaw/runtime@0.2.23
  - @nextclaw/ncp-mcp@0.1.57

## 0.16.21

### Patch Changes

- Align the cron agent tool with action-based add/list/remove semantics and sanitize inherited Node dev conditions for external commands.
- Updated dependencies
  - @nextclaw/core@0.11.8
  - @nextclaw/openclaw-compat@0.3.47
  - @nextclaw/mcp@0.1.55
  - @nextclaw/remote@0.1.65
  - @nextclaw/runtime@0.2.22
  - @nextclaw/server@0.11.13
  - @nextclaw/ncp-mcp@0.1.56

## 0.16.20

### Patch Changes

- Republish Nextclaw UI with upstream frontend dependency chain.
- Updated dependencies
  - @nextclaw/ncp@0.4.1
  - @nextclaw/ncp-agent-runtime@0.3.1
  - @nextclaw/ncp-mcp@0.1.55
  - @nextclaw/ncp-toolkit@0.4.7
  - @nextclaw/openclaw-compat@0.3.46
  - @nextclaw/server@0.11.12
  - @nextclaw/remote@0.1.64

## 0.16.19

### Patch Changes

- Release frontend UI changes only.

## 0.16.18

### Patch Changes

- Improve cron command consistency by preferring managed API operations with a local fallback and align naming-governance tooling for new code checks.

## 0.16.17

### Patch Changes

- Release the current cross-channel routing fixes as one aligned patch batch.
  - expose built-in skill descriptions so the agent can discover `cross-channel-messaging` at the right time
  - let `sessions_list` filter by resolved route fields such as `channel`, `to`, `accountId`, and `sessionKey`
  - fail fast when `message` tries to send to another channel without an explicit target, preventing false-success Feishu sends
  - clarify Feishu and Weixin route lookup guidance so proactive sends reuse saved session routes instead of guessing identifiers
  - include the already-unpublished `@nextclaw/runtime` provider catalog drift in the same release closure so release health returns to clean

- Updated dependencies
  - @nextclaw/core@0.11.7
  - @nextclaw/mcp@0.1.54
  - @nextclaw/openclaw-compat@0.3.45
  - @nextclaw/remote@0.1.63
  - @nextclaw/runtime@0.2.21
  - @nextclaw/server@0.11.11
  - @nextclaw/ncp-mcp@0.1.54

## 0.16.16

### Patch Changes

- 2a5f94e: Recover the Weixin self-notify release path after a published version collision on `@nextclaw/channel-plugin-weixin`.

  The previous batch released the main packages successfully, but `@nextclaw/channel-plugin-weixin@0.1.12` already existed on npm and was skipped. This recovery release publishes the actual Weixin route-hint changes under a new version and realigns `@nextclaw/openclaw-compat`, `@nextclaw/server`, and `nextclaw` onto that published dependency.

- Updated dependencies [2a5f94e]
  - @nextclaw/openclaw-compat@0.3.44
  - @nextclaw/server@0.11.10
  - @nextclaw/remote@0.1.62

## 0.16.15

### Patch Changes

- f15df6a: Publish the pending NCP realtime sync batch together with the new built-in cross-channel messaging skill and Weixin self-notify route hints.

  This release keeps the product lightweight: the AI reuses the existing reply, `sessions_send`, and `message` primitives, and a fresh UI or NCP session can proactively notify the saved Weixin route without adding a separate notification abstraction.

- Updated dependencies [f15df6a]
  - @nextclaw/core@0.11.6
  - @nextclaw/mcp@0.1.53
  - @nextclaw/ncp-mcp@0.1.53
  - @nextclaw/ncp-toolkit@0.4.6
  - @nextclaw/openclaw-compat@0.3.43
  - @nextclaw/remote@0.1.61
  - @nextclaw/runtime@0.2.20
  - @nextclaw/server@0.11.9

## 0.16.14

### Patch Changes

- Fix shell-first capability hydration so deferred channel rebuilds sync the latest plugin/channel state back into the gateway before restarting channels. This restores Weixin and other plugin-backed channels in the managed service after startup.

## 0.16.13

### Patch Changes

- Publish the marketplace fetch retry fixes for both the UI server proxy and the CLI skill install flow, and keep the public dependency chain aligned.
- Updated dependencies
  - @nextclaw/server@0.11.8
  - @nextclaw/remote@0.1.60

## 0.16.12

### Patch Changes

- Updated dependencies [1ce3d58]
  - @nextclaw/ncp-toolkit@0.4.5
  - @nextclaw/openclaw-compat@0.3.42
  - @nextclaw/server@0.11.7
  - @nextclaw/remote@0.1.59

## 0.16.11

### Patch Changes

- Release frontend UI changes only.

## 0.16.10

### Patch Changes

- Release the accumulated public workspace drift together with the Codex Responses contract fix. This batch includes the new stream-completion probe, the Codex runtime bundle entry alignment, and the already-unpublished package changes that the release guard requires to be versioned before publish.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.41
  - @nextclaw/remote@0.1.58
  - @nextclaw/server@0.11.6

## 0.16.9

### Patch Changes

- Fix Codex CLI environment inheritance so the runtime keeps the host `PATH` and other base process variables when spawning command execution, and publish the plugin/runtime pair together for version alignment.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.40
  - @nextclaw/remote@0.1.57
  - @nextclaw/server@0.11.5

## 0.16.8

### Patch Changes

- Release pending workspace drift from earlier package updates.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.39
  - @nextclaw/remote@0.1.56
  - @nextclaw/server@0.11.4

## 0.16.7

### Patch Changes

- Fix the installed Codex session provider resolution path by making `@nextclaw/openclaw-compat` consume the host `@nextclaw/core` singleton instead of publishing its own runtime copy. Publish the aligned `@nextclaw/openclaw-compat`, `@nextclaw/server`, `@nextclaw/remote`, and `nextclaw` packages together so installed NextClaw no longer loses provider `defaultApiBase` for non-native models such as `minimax/MiniMax-M2.7`.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.38
  - @nextclaw/remote@0.1.55
  - @nextclaw/server@0.11.3

## 0.16.6

### Patch Changes

- Publish the pending frontend UI batch together with the already-drifted public packages required by release guards.

## 0.16.5

### Patch Changes

- Promote Weixin to the same builtin channel surface as the other first-party messaging channels. Reserve `channels.weixin` in the default config, include Weixin in the builtin channel list, and expose Weixin in CLI status and product documentation for fresh installs.
- Updated dependencies
  - @nextclaw/core@0.11.5
  - @nextclaw/runtime@0.2.19

## 0.16.3

### Patch Changes

- Publish the current committed runtime and UI startup fixes as one aligned patch batch. This release moves the Codex runtime plugin onto host-injected agent runtime APIs, splits UI session reads from the deferred NCP runtime so `/api/ncp/sessions` is available before the runtime agent is ready, and republishes the linked public packages above the currently published tags so the shipped dependency chain stays version-consistent.
- Updated dependencies
  - @nextclaw/core@0.11.3
  - @nextclaw/openclaw-compat@0.3.36
  - @nextclaw/server@0.11.2
  - @nextclaw/remote@0.1.54
  - @nextclaw/mcp@0.1.52
  - @nextclaw/runtime@0.2.17
  - @nextclaw/ncp-mcp@0.1.52

## 0.16.2

### Patch Changes

- Align the Codex NCP runtime plugin with host runtime injection instead of relying on a forced `@nextclaw/core` singleton alias. The plugin now resolves provider runtime, workspace, and bootstrap-aware prompts through the host plugin runtime API, and no longer ships a direct runtime dependency on `@nextclaw/core`.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.35
  - @nextclaw/server@0.11.1
  - @nextclaw/remote@0.1.53

## 0.16.1

### Patch Changes

- Raise the frontend NCP attachment upload limit from 10MB to 200MB.

## 0.16.0

### Minor Changes

- Unify the NCP file pipeline around an asset store abstraction with `put`, `export`, and `stat`.

  This release removes default prompt-time file content injection, replaces `attachmentUri` with `assetUri`, adds `asset_put` / `asset_export` / `asset_stat`, and updates the UI/server upload flow to return and render managed assets directly.

### Patch Changes

- Updated dependencies
  - @nextclaw/ncp@0.4.0
  - @nextclaw/ncp-agent-runtime@0.3.0
  - @nextclaw/server@0.11.0
  - @nextclaw/ncp-mcp@0.1.51
  - @nextclaw/ncp-toolkit@0.4.4
  - @nextclaw/openclaw-compat@0.3.34
  - @nextclaw/remote@0.1.52

## 0.15.15

### Patch Changes

- Ship the full set of current unreleased workspace package changes in one release batch, including the server/CLI updates already sitting in the working tree and the previously committed public package drift that has not been published yet. Republish the NCP agent runtime export surface so NextClaw can resolve `LocalAttachmentStore` after update, and add a release guard that blocks shipping public workspace dependents when a package has drifted past its published tag without a pending changeset.
- Updated dependencies
  - @nextclaw/ncp@0.3.3
  - @nextclaw/ncp-agent-runtime@0.2.4
  - @nextclaw/ncp-mcp@0.1.50
  - @nextclaw/core@0.11.2
  - @nextclaw/mcp@0.1.51
  - @nextclaw/runtime@0.2.16
  - @nextclaw/server@0.10.57
  - @nextclaw/remote@0.1.51
  - @nextclaw/openclaw-compat@0.3.33
  - @nextclaw/ncp-toolkit@0.4.3

## 0.15.14

### Patch Changes

- Fix channel startup so a long-running plugin gateway no longer blocks the rest of the channel runtime from starting.

  This release hardens the host-side gateway startup contract and updates the Feishu gateway to run its long-lived monitor in the background, allowing QQ, Discord, Weixin, and other channels to continue starting normally.

- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.32
  - @nextclaw/server@0.10.56
  - @nextclaw/remote@0.1.50

## 0.15.13

### Patch Changes

- Fix Feishu immediate feedback by triggering reply-start acknowledgements through the runtime bridge and using a visible receipt reaction instead of a streaming placeholder.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.31
  - @nextclaw/server@0.10.55
  - @nextclaw/remote@0.1.49

## 0.15.12

### Patch Changes

- Release frontend UI changes and aligned CLI/server release group packages.
- Updated dependencies
  - @nextclaw/mcp@0.1.50
  - @nextclaw/server@0.10.54
  - @nextclaw/ncp-mcp@0.1.49
  - @nextclaw/remote@0.1.48

## 0.15.11

### Patch Changes

- Fix NCP session type observation so reading available session types no longer triggers Claude capability probes. Split observation and probe semantics for session-type descriptors and isolate Claude descriptor caching per mode. Republish the linked `@nextclaw/mcp` / `@nextclaw/server` / `nextclaw` release group in one batch for version alignment.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.30
  - @nextclaw/mcp@0.1.49
  - @nextclaw/server@0.10.53
  - @nextclaw/ncp-mcp@0.1.48
  - @nextclaw/remote@0.1.47

## 0.15.10

### Patch Changes

- Fix the NextClaw plugin runtime contract so Feishu channel gateways no longer fail during startup after the legacy Feishu runtime removal.

  This release adds the missing compat runtime helpers used by the Feishu plugin gateway, including inbound debounce, reply orchestration, text helpers, routing, media helpers, and logging support.

- Updated dependencies
  - @nextclaw/mcp@0.1.48
  - @nextclaw/openclaw-compat@0.3.29
  - @nextclaw/server@0.10.52
  - @nextclaw/ncp-mcp@0.1.47
  - @nextclaw/remote@0.1.46

## 0.15.9

### Patch Changes

- Remove the legacy Feishu channel runtime, keep the plugin-based Feishu path as the single ingress implementation, and make plugin runtime image attachments reach the agent even for attachment-only messages.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.28
  - @nextclaw/server@0.10.51
  - @nextclaw/mcp@0.1.47
  - @nextclaw/remote@0.1.45
  - @nextclaw/ncp-mcp@0.1.46

## 0.15.8

### Patch Changes

- Unify channel configuration around `channels.*` and stop writing channel runtime state back into plugin config entries.

  Preserve plugin-channel config keys in the core schema, route CLI and UI channel reads and writes through the projected channel view, and ensure plugin channel gateways honor the projected `channels.<id>.enabled` state.

- Updated dependencies
  - @nextclaw/mcp@0.1.46
  - @nextclaw/core@0.11.1
  - @nextclaw/openclaw-compat@0.3.27
  - @nextclaw/server@0.10.50
  - @nextclaw/ncp-mcp@0.1.45
  - @nextclaw/remote@0.1.44
  - @nextclaw/runtime@0.2.15

## 0.15.7

### Patch Changes

- ee69ef6: Keep pasted and uploaded NCP images in composer order end to end: preserve caret placement, retain image visibility across follow-up turns without hidden model switching, and serialize mixed text/image message parts in the same order users authored them.
- Updated dependencies [ee69ef6]
  - @nextclaw/mcp@0.1.45
  - @nextclaw/server@0.10.49
  - @nextclaw/ncp-mcp@0.1.44
  - @nextclaw/remote@0.1.43

## 0.15.6

### Patch Changes

- Polish remote access failure handling so startup auth bootstrap no longer degrades into a blank screen, keep the remote request path on websocket multiplex with explicit timeouts, and align the bundled NextClaw release group with the updated remote access UX.
- Updated dependencies
  - @nextclaw/mcp@0.1.44
  - @nextclaw/server@0.10.48
  - @nextclaw/ncp-mcp@0.1.43
  - @nextclaw/remote@0.1.42

## 0.15.5

### Patch Changes

- Republish the NextClaw CLI release group so the bundled UI includes NCP image attachment support in the shipped ui-dist.
- Updated dependencies
  - @nextclaw/mcp@0.1.43
  - @nextclaw/server@0.10.47
  - @nextclaw/ncp-mcp@0.1.42
  - @nextclaw/remote@0.1.41

## 0.15.4

### Patch Changes

- Add NCP image attachment support across the shared chat composer, NCP runtime, React bindings, and bundled NextClaw UI so pasted or uploaded images are sent as NCP file parts and rendered inline. Also keep the required CLI/server/mcp release group in sync for the bundled NextClaw distribution.
- Updated dependencies
  - @nextclaw/mcp@0.1.42
  - @nextclaw/ncp-agent-runtime@0.2.3
  - @nextclaw/server@0.10.46
  - @nextclaw/ncp-mcp@0.1.41
  - @nextclaw/ncp-toolkit@0.4.2
  - @nextclaw/remote@0.1.40

## 0.15.3

### Patch Changes

- Fix Feishu/OpenClaw plugin runtime image attachments so MediaPaths and MediaUrls reach the NextClaw runtime as inbound attachments during direct dispatch, and republish the aligned NextClaw CLI release group for version consistency.
- Updated dependencies
  - @nextclaw/mcp@0.1.41
  - @nextclaw/server@0.10.45
  - @nextclaw/ncp-mcp@0.1.40
  - @nextclaw/remote@0.1.39

## 0.15.2

### Patch Changes

- Finalize the Feishu upstream capability sync by splitting the sheets implementation into a shared helper module, keeping the new OAuth, calendar, task, sheets, and identity surface maintainable while preserving the released behavior and release-group alignment.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.26
  - @nextclaw/mcp@0.1.40
  - @nextclaw/server@0.10.44
  - @nextclaw/ncp-mcp@0.1.39
  - @nextclaw/remote@0.1.38

## 0.15.1

### Patch Changes

- Ship the next Feishu upstream capability sync round by adding user-identity execution for OAuth, calendar, task, and sheets operations, plus the supporting ticket and scope plumbing needed to mirror the high-value upstream tool surface inside NextClaw. Republish the NextClaw release group so the bundled CLI/runtime chain stays version-aligned.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.25
  - @nextclaw/mcp@0.1.39
  - @nextclaw/server@0.10.43
  - @nextclaw/ncp-mcp@0.1.38
  - @nextclaw/remote@0.1.37

## 0.15.0

### Minor Changes

- bb891c2: Add the Phase 1 Feishu platform foundation for NextClaw, including shared Feishu core primitives, richer message conversion, multi-account routing, and the aligned config UI/runtime release chain.

### Patch Changes

- Updated dependencies [bb891c2]
  - @nextclaw/core@0.11.0
  - @nextclaw/openclaw-compat@0.3.24
  - @nextclaw/mcp@0.1.38
  - @nextclaw/server@0.10.42
  - @nextclaw/remote@0.1.36
  - @nextclaw/runtime@0.2.14
  - @nextclaw/ncp-mcp@0.1.37

## 0.14.4

### Patch Changes

- Fix the Feishu plugin startup regression where plugin channel gateways enumerated accounts without receiving runtime config, causing nextclaw service startup to fail after update.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.23
  - @nextclaw/server@0.10.41
  - @nextclaw/mcp@0.1.37
  - @nextclaw/remote@0.1.35
  - @nextclaw/ncp-mcp@0.1.36

## 0.14.3

### Patch Changes

- Publish a follow-up patch so the published `nextclaw` and `@nextclaw/server` packages depend on the corrected `@nextclaw/openclaw-compat` release instead of the previously published `0.3.20`.
- Updated dependencies
  - @nextclaw/mcp@0.1.36
  - @nextclaw/openclaw-compat@0.3.22
  - @nextclaw/server@0.10.40
  - @nextclaw/ncp-mcp@0.1.35
  - @nextclaw/remote@0.1.34

## 0.14.2

### Patch Changes

- Remove the Feishu plugin's runtime dependency on `openclaw/plugin-sdk/*` by switching it to a bundled NextClaw thin compatibility layer. Remove the accidental `openclaw` package dependency and delete the `pi-coding-agent` shim that slipped into the previous release.
- Updated dependencies
  - @nextclaw/mcp@0.1.35
  - @nextclaw/openclaw-compat@0.3.21
  - @nextclaw/server@0.10.39
  - @nextclaw/ncp-mcp@0.1.34
  - @nextclaw/remote@0.1.33

## 0.14.1

### Patch Changes

- Align bundled Feishu support with the official OpenClaw plugin by vendoring the upstream Feishu plugin into NextClaw, teaching the compat loader to prefer plugin-local OpenClaw SDK resolution, and adding the minimal loader shims needed for the official Feishu tools to register inside NextClaw.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.20
  - @nextclaw/mcp@0.1.34
  - @nextclaw/server@0.10.38
  - @nextclaw/ncp-mcp@0.1.33
  - @nextclaw/remote@0.1.32

## 0.14.0

### Minor Changes

- Add the Phase 1 Feishu platform foundation for NextClaw, including shared Feishu core primitives, richer message conversion, multi-account routing, and the aligned config UI/runtime release chain.

### Patch Changes

- Updated dependencies
  - @nextclaw/core@0.10.0
  - @nextclaw/openclaw-compat@0.3.19
  - @nextclaw/mcp@0.1.33
  - @nextclaw/server@0.10.37
  - @nextclaw/remote@0.1.31
  - @nextclaw/runtime@0.2.13
  - @nextclaw/ncp-mcp@0.1.32

## 0.13.40

### Patch Changes

- Raise remote connector exponential backoff to a 30 minute cap for non-terminal websocket failures so long outages generate fewer reconnect requests while terminal auth and configuration errors still stop immediately.
- Updated dependencies
  - @nextclaw/remote@0.1.30
  - @nextclaw/mcp@0.1.32
  - @nextclaw/server@0.10.36
  - @nextclaw/ncp-mcp@0.1.31

## 0.13.39

### Patch Changes

- Republish all public workspace packages with pnpm publish guards so released manifests no longer retain workspace:\* dependencies and future npm publish misuse is blocked before release.
- Updated dependencies
  - @nextclaw/core@0.9.12
  - @nextclaw/mcp@0.1.31
  - @nextclaw/ncp@0.3.2
  - @nextclaw/ncp-agent-runtime@0.2.2
  - @nextclaw/ncp-mcp@0.1.30
  - @nextclaw/ncp-toolkit@0.4.2
  - @nextclaw/openclaw-compat@0.3.18
  - @nextclaw/remote@0.1.29
  - @nextclaw/runtime@0.2.12
  - @nextclaw/server@0.10.35

## 0.13.38

### Patch Changes

- @nextclaw/mcp@0.1.30
- @nextclaw/openclaw-compat@0.3.17
- @nextclaw/server@0.10.34
- @nextclaw/remote@0.1.28

## 0.13.37

### Patch Changes

- Stop unbounded remote websocket reconnect loops by classifying terminal handshake failures,
  backing off retry timing, halting after repeated failures, and preserving the registered
  device across reconnect attempts. Keep the CLI release group aligned with version-only
  companion releases for `@nextclaw/mcp` and `@nextclaw/server`.
- Updated dependencies
  - @nextclaw/remote@0.1.27
  - @nextclaw/mcp@0.1.29
  - @nextclaw/server@0.10.33
  - @nextclaw/ncp-mcp@0.1.29

## 0.13.36

### Patch Changes

- Republish the verified Weixin QR auth UI flow above already occupied npm versions so the published CLI and UI packages match the code that passed real smoke validation.
- Updated dependencies
  - @nextclaw/server@0.10.32
  - @nextclaw/remote@0.1.26

## 0.13.35

### Patch Changes

- Publish the transparent app transport boundary fix so local and remote streaming remain a true transport-only replacement.
  - keep SSE and multiplex adapters transport-only instead of interpreting upper-layer terminal events
  - preserve `final` as a normal streamed event while keeping `openStream().finished` stable
  - ship the repaired local chat UX and remote request-multiplex behavior in the released CLI/UI/runtime chain

- Updated dependencies
  - @nextclaw/mcp@0.1.26
  - @nextclaw/remote@0.1.22
  - @nextclaw/server@0.10.31
  - @nextclaw/ncp-mcp@0.1.26

## 0.13.34

### Patch Changes

- Republish NextClaw with the fixed UI server wiring so the Weixin channel appears in the Channels page in real service startup flows.

- Updated dependencies
  - @nextclaw/server@0.10.30

## 0.13.33

### Patch Changes

- Ship the frontend Weixin channel config entry in the bundled UI so installed NextClaw users can configure the personal Weixin plugin from the Channels page.

- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.15
  - @nextclaw/server@0.10.29
  - @nextclaw/ui@0.9.14

## 0.13.32

### Patch Changes

- Republish the verified Weixin channel plugin release above already occupied npm versions so the published packages match the repository state that passed real QR login and real reply validation.
- Updated dependencies
  - @nextclaw/core@0.9.11
  - @nextclaw/openclaw-compat@0.3.14
  - @nextclaw/mcp@0.1.28
  - @nextclaw/server@0.10.28
  - @nextclaw/remote@0.1.24
  - @nextclaw/runtime@0.2.11
  - @nextclaw/ncp-mcp@0.1.28

## 0.13.31

### Patch Changes

- Add the Weixin channel plugin with QR login, long-poll inbound handling, `context_token`-based reply delivery, and `accountId` routing across the shared host contracts.

  Expose plugin-aware `nextclaw channels login --channel weixin`, bundle the new Weixin plugin into the OpenClaw compatibility loader, and pass channel `accountId` through the message tool, cron, and service runtime so verified Weixin reply flows work end to end.

- Updated dependencies
  - @nextclaw/core@0.9.10
  - @nextclaw/openclaw-compat@0.3.13
  - @nextclaw/mcp@0.1.27
  - @nextclaw/server@0.10.27
  - @nextclaw/remote@0.1.23
  - @nextclaw/runtime@0.2.10
  - @nextclaw/ncp-mcp@0.1.27

## 0.13.30

### Patch Changes

- Fix local UI runtime probe fallback so local NextClaw instances keep using local transport
  instead of breaking on `/_remote/runtime` HTML responses.
- Add the Weixin channel plugin with QR login, long-poll inbound handling, `context_token`-based reply delivery, and `accountId` routing across the shared host contracts.

  Expose plugin-aware `nextclaw channels login --channel weixin`, bundle the new Weixin plugin into the OpenClaw compatibility loader, and pass channel `accountId` through the message tool, cron, and service runtime so verified Weixin reply flows work end to end.

- Updated dependencies
- Updated dependencies
  - @nextclaw/mcp@0.1.26
  - @nextclaw/server@0.10.26
  - @nextclaw/core@0.9.9
  - @nextclaw/openclaw-compat@0.3.12
  - @nextclaw/ncp-mcp@0.1.26
  - @nextclaw/remote@0.1.22
  - @nextclaw/runtime@0.2.9

## 0.13.29

### Patch Changes

- Unify controlled UI requests under appClient, ship the updated built-in UI bundle,
  and keep the CLI release group aligned.
- Updated dependencies
  - @nextclaw/mcp@0.1.25
  - @nextclaw/server@0.10.25
  - @nextclaw/ncp-mcp@0.1.25
  - @nextclaw/remote@0.1.21

## 0.13.28

### Patch Changes

- Republish the finalized remote app transport multiplex implementation after maintainability refactors so the published packages match the verified runtime code.
- Updated dependencies
  - @nextclaw/remote@0.1.20
  - @nextclaw/mcp@0.1.24
  - @nextclaw/server@0.10.24
  - @nextclaw/ncp-mcp@0.1.24

## 0.13.27

### Patch Changes

- Add remote app transport multiplexing so the UI can switch from direct local transport to remote runtime transport, including browser-side remote requests, realtime event bridging, and streamed chat turns over the remote relay.
- Updated dependencies
  - @nextclaw/remote@0.1.19
  - @nextclaw/mcp@0.1.23
  - @nextclaw/server@0.10.23
  - @nextclaw/ncp-mcp@0.1.23

## 0.13.26

### Patch Changes

- Publish the remote instance registration compatibility fix so released CLI builds understand the new platform `instance` payload and registration route.
- Updated dependencies
  - @nextclaw/mcp@0.1.22
  - @nextclaw/remote@0.1.18
  - @nextclaw/server@0.10.22
  - @nextclaw/ncp-mcp@0.1.22

## 0.13.25

### Patch Changes

- 7795d61: Replace the UI API CORS middleware with an explicit implementation that avoids both `hono/cors` and the `HonoRequest.header()` hot path on long-running Node servers, while also preventing stale remote runtime state from reporting dead services as connected.
- Updated dependencies [7795d61]
  - @nextclaw/mcp@0.1.21
  - @nextclaw/server@0.10.21
  - @nextclaw/ncp-mcp@0.1.21
  - @nextclaw/remote@0.1.17

## 0.13.24

### Patch Changes

- Fix remote access token-expiry handling so expired platform sessions are no longer treated as logged in.

  The local remote runtime now fails fast on expired or malformed platform tokens, and remote doctor/status surfaces the real token state instead of only checking the `nca.` prefix.
  Republish the CLI release group packages for version alignment.

- Updated dependencies
  - @nextclaw/remote@0.1.16
  - @nextclaw/mcp@0.1.20
  - @nextclaw/server@0.10.20
  - @nextclaw/ncp-mcp@0.1.20

## 0.13.23

### Patch Changes

- Align the default NextClaw UI port to 55667 across core config, remote access, CLI runtime, UI fallbacks, Docker defaults, smoke scripts, and user-facing docs.
- Updated dependencies
  - @nextclaw/core@0.9.8
  - @nextclaw/remote@0.1.15
  - @nextclaw/mcp@0.1.19
  - @nextclaw/server@0.10.19
  - @nextclaw/openclaw-compat@0.3.11
  - @nextclaw/runtime@0.2.8
  - @nextclaw/ncp-mcp@0.1.19

## 0.13.22

### Patch Changes

- Fix the first-run CLI init path so the built-in NextClaw provider stays disabled by default for fresh installs.
- Updated dependencies
  - @nextclaw/server@0.10.18
  - @nextclaw/mcp@0.1.18
  - @nextclaw/remote@0.1.14
  - @nextclaw/ncp-mcp@0.1.18

## 0.13.21

### Patch Changes

- Disable the built-in NextClaw provider by default on fresh installs so the seeded provider remains present but no longer starts in an enabled state before it is ready.
- Updated dependencies
  - @nextclaw/core@0.9.7
  - @nextclaw/mcp@0.1.17
  - @nextclaw/server@0.10.17
  - @nextclaw/openclaw-compat@0.3.10
  - @nextclaw/remote@0.1.13
  - @nextclaw/runtime@0.2.7
  - @nextclaw/ncp-mcp@0.1.17

## 0.13.20

### Patch Changes

- Add an `enabled` switch for providers so disabled providers stay configured but are excluded from routing, model selection, and runtime diagnostics.

  Expose the provider enabled state through the server and UI config views, and show disabled providers clearly in the Providers page.

- Updated dependencies
  - @nextclaw/core@0.9.6
  - @nextclaw/mcp@0.1.16
  - @nextclaw/server@0.10.16
  - @nextclaw/openclaw-compat@0.3.9
  - @nextclaw/remote@0.1.12
  - @nextclaw/runtime@0.2.6
  - @nextclaw/ncp-mcp@0.1.16

## 0.13.19

### Patch Changes

- Fix remote access to bind status and repair actions to the current UI process runtime instead of a stale managed service snapshot.

  Ensure `serve` and dev UI sessions start the remote runtime whenever the current process actually has UI enabled, even if `config.ui.enabled` is false.

- Updated dependencies
  - @nextclaw/remote@0.1.11
  - @nextclaw/mcp@0.1.15
  - @nextclaw/server@0.10.15
  - @nextclaw/ncp-mcp@0.1.15

## 0.13.18

### Patch Changes

- Align the remote access UI with the existing product style, remove leftover advanced controls from the main flow, expose the device list entry directly, and surface clearer disconnected hints.
- Updated dependencies
  - @nextclaw/mcp@0.1.14
  - @nextclaw/server@0.10.14
  - @nextclaw/ncp-mcp@0.1.14
  - @nextclaw/remote@0.1.10

## 0.13.17

### Patch Changes

- Refine remote access into a user-first NextClaw account flow, simplify the remote access page, and align the web console device copy with the new product path.
- Updated dependencies
  - @nextclaw/mcp@0.1.13
  - @nextclaw/server@0.10.13
  - @nextclaw/ncp-mcp@0.1.13
  - @nextclaw/remote@0.1.9

## 0.13.16

### Patch Changes

- Optimize remote relay cost behavior by removing connector heartbeat traffic and aligning the platform relay flow with hibernation-friendly online/session state semantics.
- Updated dependencies
  - @nextclaw/mcp@0.1.12
  - @nextclaw/remote@0.1.8
  - @nextclaw/server@0.10.12
  - @nextclaw/ncp-mcp@0.1.12

## 0.13.15

### Patch Changes

- Keep the `@nextclaw/mcp` / `@nextclaw/server` / `nextclaw` release group aligned while shipping the `nextclaw` UI static directory contract tightening.
  - `nextclaw`: remove implicit UI static directory fallbacks so the published CLI only serves the bundled `ui-dist` or an explicit `NEXTCLAW_UI_STATIC_DIR` override. Invalid overrides now fail fast with a non-zero exit instead of silently borrowing repo-local frontend artifacts from `cwd`.
  - `@nextclaw/mcp`: version-only companion release for release-group alignment.
  - `@nextclaw/server`: version-only companion release for release-group alignment.

- Updated dependencies
  - @nextclaw/mcp@0.1.11
  - @nextclaw/server@0.10.11
  - @nextclaw/ncp-mcp@0.1.11
  - @nextclaw/remote@0.1.7

## 0.13.14

### Patch Changes

- Fix npm packaging for the built-in UI so published tarballs always include `ui-dist/index.html` and the generated `ui-dist/assets/*` bundle instead of silently shipping a partial frontend that renders `404 not found` after `nextclaw start`.
- Fail fast when the installed package does not contain the built-in UI bundle, so `nextclaw start` prints a clear recovery hint instead of starting a service that can only return a frontend 404.

## 0.13.10

### Patch Changes

- Add browser-based remote access platform authorization so users can log out and re-authorize from the UI without falling back to CLI password entry.
- Updated dependencies
  - @nextclaw/mcp@0.1.10
  - @nextclaw/server@0.10.10
  - @nextclaw/ncp-mcp@0.1.10
  - @nextclaw/remote@0.1.6

## 0.13.9

### Patch Changes

- Productize remote access in the built-in UI by shipping a dedicated Remote Access page, exposing the supporting server APIs, routing in-page managed-service restart through the shared self-restart coordinator so restart reliably relaunches the service instead of only stopping it, and keeping the required `@nextclaw/mcp` release group aligned with the updated server and CLI packages.
- Updated dependencies
  - @nextclaw/mcp@0.1.9
  - @nextclaw/server@0.10.9
  - @nextclaw/ncp-mcp@0.1.9
  - @nextclaw/remote@0.1.5

## 0.13.8

### Patch Changes

- Fix Claude readiness probing so working Anthropic-compatible routes are not marked unavailable by a probe-only USD budget cap, and improve local first-party plugin loading when running NextClaw from source.
- Updated dependencies
  - @nextclaw/mcp@0.1.8
  - @nextclaw/server@0.10.8
  - @nextclaw/ncp-mcp@0.1.8
  - @nextclaw/remote@0.1.4

## 0.13.7

### Patch Changes

- Publish the final host-adapter cleanup for the remote package split so the released nextclaw version matches the finalized repository state.
- Updated dependencies
  - @nextclaw/mcp@0.1.7
  - @nextclaw/server@0.10.7
  - @nextclaw/ncp-mcp@0.1.7
  - @nextclaw/remote@0.1.3

## 0.13.6

### Patch Changes

- Publish the remote runtime package split through fresh npm versions after the previously generated versions were already occupied on npm.
- Updated dependencies
  - @nextclaw/mcp@0.1.6
  - @nextclaw/server@0.10.6
  - @nextclaw/ncp-mcp@0.1.6
  - @nextclaw/remote@0.1.2

## 0.13.5

### Patch Changes

- Split the remote access runtime into a standalone `@nextclaw/remote` package and make `nextclaw` consume it through a thin host adapter.
- Updated dependencies
  - @nextclaw/mcp@0.1.5
  - @nextclaw/server@0.10.5
  - @nextclaw/ncp-mcp@0.1.5
  - @nextclaw/remote@0.1.1

## 0.13.4

### Patch Changes

- Fix Codex chat startup and plugin resolution when running NextClaw from source in dev mode.
  - prefer repo-local first-party plugins from `packages/extensions` when `NEXTCLAW_DEV_FIRST_PARTY_PLUGIN_DIR` is unset
  - avoid loading stale installed Codex runtime plugins from `~/.nextclaw/extensions` during source-mode smoke tests
  - keep the release group for `@nextclaw/mcp`, `@nextclaw/server`, and `nextclaw` in sync while shipping the Codex chat fix

- Add service-managed remote access configuration and CLI commands for NextClaw.
  - add `remote.enabled`, `remote.deviceName`, `remote.platformApiBase`, and `remote.autoReconnect` to the shared config schema
  - add `nextclaw remote enable|disable|status|doctor` and keep `remote connect` as foreground debug mode
  - run the remote connector inside the managed service lifecycle and surface remote state in `nextclaw status`
  - redact websocket relay tokens from service logs

- Updated dependencies
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.8
  - @nextclaw/mcp@0.1.4
  - @nextclaw/server@0.10.4
  - @nextclaw/core@0.9.5
  - @nextclaw/ncp-mcp@0.1.4
  - @nextclaw/runtime@0.2.5

## 0.13.3

### Patch Changes

- Fix npm packaging so publish tarballs always include built `dist` output, and republish the remote access dependency chain above the broken 0.13.2 release.
- Updated dependencies
  - @nextclaw/core@0.9.4
  - @nextclaw/runtime@0.2.4
  - @nextclaw/openclaw-compat@0.3.7
  - @nextclaw/server@0.10.3
  - @nextclaw/mcp@0.1.3
  - @nextclaw/ncp-mcp@0.1.3

## 0.13.2

### Patch Changes

- Republish the remote access CLI and local auth bridge above the broken 0.13.1 / 0.10.1 npm versions so global installs regain the `remote` command.
- Updated dependencies
  - @nextclaw/server@0.10.2

## 0.13.1

### Patch Changes

- d1162f2: Recover the linked MCP/server/nextclaw release chain so marketplace MCP APIs ship together with their consumers.
- Ship the remote access CLI and local auth bridge in a repaired npm release, and make platform api base parsing tolerate `/v` vs `/v1`.
- 7e3aa0d: Guard OpenAI-compatible automatic `responses` fallback so DashScope models such as `qwen3-coder-next` stay on `chat/completions` instead of being misrouted to an unsupported API.
- Updated dependencies [d1162f2]
- Updated dependencies
- Updated dependencies [7e3aa0d]
  - @nextclaw/mcp@0.1.2
  - @nextclaw/server@0.10.1
  - @nextclaw/core@0.9.3
  - @nextclaw/runtime@0.2.3
  - @nextclaw/ncp-mcp@0.1.2
  - @nextclaw/openclaw-compat@0.3.6

## 0.13.0

### Minor Changes

- Add lightweight remote access support with platform device registration, remote session relay, and trusted local UI auth bridging.

### Patch Changes

- Updated dependencies
  - @nextclaw/server@0.10.0

## 0.12.6

### Patch Changes

- Fix Codex chat model selection being overwritten by stale session hydration after the first send.

## 0.12.5

### Patch Changes

- Fix plugin hot-reload cache invalidation so upgraded Codex runtime plugins take effect without requiring a service restart.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.3.5
  - @nextclaw/server@0.9.4

## 0.12.4

### Patch Changes

- Release the tokenized chat composer, IME fixes, and inline skill chip UI improvements.

## 0.12.3

### Patch Changes

- Deliver live MCP hotplug updates for add, remove, enable, disable, and doctor flows without restart, and improve duplicate add feedback to avoid stack traces.
- Updated dependencies
  - @nextclaw/core@0.9.2
  - @nextclaw/mcp@0.1.1
  - @nextclaw/openclaw-compat@0.3.4
  - @nextclaw/runtime@0.2.2
  - @nextclaw/server@0.9.3
  - @nextclaw/ncp-mcp@0.1.1

## 0.12.2

### Patch Changes

- Republish the NCP-linked package set so published consumers resolve the
  latest NCP protocol/runtime exports used by the current NextClaw CLI build.
- Updated dependencies
  - @nextclaw/ncp@0.3.1
  - @nextclaw/ncp-agent-runtime@0.2.1
  - @nextclaw/ncp-toolkit@0.4.1
  - @nextclaw/openclaw-compat@0.3.3
  - @nextclaw/server@0.9.2

## 0.12.1

### Patch Changes

- Republish the core-linked package set so published consumers resolve the
  DisposableStore export from the updated @nextclaw/core release.
- Updated dependencies
  - @nextclaw/core@0.9.1
  - @nextclaw/server@0.9.1
  - @nextclaw/openclaw-compat@0.3.2
  - @nextclaw/runtime@0.2.1

## 0.12.0

### Minor Changes

- Unify the latest NCP native chat chain improvements into a single release batch:
  - fix NCP streaming/state-manager promotion so tool-first assistant streams do not lose parts
  - align session type handling to stay generic outside the built-in native type
  - remove runtime-specific default-model branching and use a generic session-scoped fallback strategy
  - ship the latest NextClaw UI, server, and CLI cutover fixes together
  - republish direct dependents of `@nextclaw/ncp-toolkit` for version alignment

### Patch Changes

- Updated dependencies
  - @nextclaw/ncp-toolkit@0.4.0
  - @nextclaw/server@0.9.0
  - @nextclaw/openclaw-compat@0.3.1

## 0.11.0

### Minor Changes

- Unify the latest NCP native chat chain, runtime capability assembly, chat UI alignment, stream/reasoning/tool fixes, and marketplace metadata publishing into a single minor release.

### Patch Changes

- Updated dependencies
  - @nextclaw/core@0.9.0
  - @nextclaw/ncp@0.3.0
  - @nextclaw/ncp-agent-runtime@0.2.0
  - @nextclaw/ncp-toolkit@0.3.0
  - @nextclaw/openclaw-compat@0.3.0
  - @nextclaw/runtime@0.2.0
  - @nextclaw/server@0.8.0

## 0.10.0

### Minor Changes

- eb9562b: Add lightweight built-in UI authentication for NextClaw UI with a single-admin setup flow, HttpOnly cookie sessions, protected API/WebSocket access, and a runtime Security panel.

### Patch Changes

- Updated dependencies [eb9562b]
  - @nextclaw/core@0.8.0
  - @nextclaw/server@0.7.0
  - @nextclaw/openclaw-compat@0.2.7
  - @nextclaw/runtime@0.1.7

## 0.9.28

### Patch Changes

- Fix marketplace skill install when a previous failed attempt leaves an empty or partial skill directory behind.

## 0.9.27

### Patch Changes

- Fix marketplace skill installation against the latest marketplace API by supporting inline `contentBase64` file payloads and keeping legacy blob download fallback.

## 0.9.26

### Patch Changes

- 63c7ab3: Refactor UI router into centralized route binding with modular controllers to improve maintainability and module role clarity.
- Updated dependencies [63c7ab3]
  - @nextclaw/server@0.6.13

## 0.9.25

### Patch Changes

- Updated dependencies
  - @nextclaw/server@0.6.12

## 0.9.24

### Patch Changes

- Add model-level thinking capability configuration and session thinking selector with backend fallback alignment.
- Updated dependencies
  - @nextclaw/core@0.7.7
  - @nextclaw/server@0.6.11
  - @nextclaw/runtime@0.1.6
  - @nextclaw/openclaw-compat@0.2.6

## 0.9.23

### Patch Changes

- fix tool-loop empty final response handling and improve error surfacing with bounded user-visible diagnostics.
- Updated dependencies
  - @nextclaw/core@0.7.6
  - @nextclaw/server@0.6.10
  - @nextclaw/openclaw-compat@0.2.5
  - @nextclaw/runtime@0.1.5

## 0.9.22

### Patch Changes

- Publish merged PR changes and synchronize the runtime dependency chain for npm consumption.
  This release includes configurable search provider support and workspace development export alignment.
- Updated dependencies
  - @nextclaw/core@0.7.5
  - @nextclaw/runtime@0.1.4
  - @nextclaw/openclaw-compat@0.2.4
  - @nextclaw/server@0.6.9

## 0.9.21

### Patch Changes

- Unified ecosystem release for accumulated chat runtime alignment, stop behavior hardening,
  frontend sticky autoscroll fixes, and package dependency consistency.
- Updated dependencies
  - @nextclaw/core@0.7.4
  - @nextclaw/openclaw-compat@0.2.3
  - @nextclaw/runtime@0.1.3
  - @nextclaw/server@0.6.8

## 0.9.20

### Patch Changes

- @nextclaw/openclaw-compat@0.2.2
- @nextclaw/server@0.6.7

## 0.9.19

### Patch Changes

- Improve CLI start diagnostics by surfacing startup failure context and richer health probe error details.

## 0.9.18

### Patch Changes

- Release core/runtime/server/CLI linkage updates for telegram streaming and subagent behavior fixes.
- Updated dependencies
  - @nextclaw/core@0.7.3
  - @nextclaw/runtime@0.1.2
  - @nextclaw/openclaw-compat@0.2.1
  - @nextclaw/server@0.6.6

## 0.9.17

### Patch Changes

- Release frontend UI changes only.

## 0.9.16

### Patch Changes

- Fix marketplace skill install status sync when installing via running service API.

  This patch fixes the packaged CLI subcommand entry resolution so service-driven installs execute the real CLI entry,
  avoiding false-success responses where UI showed "installed" message but state/file were unchanged.

## 0.9.15

### Patch Changes

- Switch skill distribution to marketplace-first flow and remove GitHub-based skill install paths.

  This release includes:
  - skill/plugin model clean split (skill: `builtin` + `marketplace` only)
  - marketplace API migration from bundled JSON to D1-backed source
  - CLI support for marketplace skill upload/update/install
  - UI and server integration updates for marketplace data, install behavior, and user-facing error messaging

- Updated dependencies
  - @nextclaw/core@0.7.2
  - @nextclaw/server@0.6.5

## 0.9.14

### Patch Changes

- Release frontend UI changes only.

## 0.9.13

### Patch Changes

- Publish marketplace skill install reliability improvements:
  - Add GitHub HTTP fallback when `git` is unavailable (e.g. Windows without Git in PATH).
  - Keep marketplace git-skill install target under NextClaw workspace `skills/` only.
  - Align diagnostics/status guidance with explicit `nextclaw --version` usage.

## 0.9.12

### Patch Changes

- Add a GitHub HTTP fallback for marketplace git skill installs when git is unavailable.

## 0.9.11

### Patch Changes

- Replace marketplace git skill installation with a native NextClaw installer that writes only to the NextClaw skills directory.

## 0.9.10

### Patch Changes

- Expose the NextClaw product version via app metadata and display it in the UI sidebar brand header.
- Updated dependencies
  - @nextclaw/server@0.6.4

## 0.9.9

### Patch Changes

- Refactor provider and channel architecture with core registry mechanism and runtime assembly.
  - Move builtin provider catalog and builtin channel IDs out of core into `@nextclaw/runtime`.
  - Keep provider registry mechanisms in `@nextclaw/core` with injectable catalog support.
  - Update server/CLI to consume runtime-provided builtin provider/channel metadata.
  - Preserve out-of-box behavior for NextClaw provider bootstrap key generation.

- Updated dependencies
  - @nextclaw/core@0.7.1
  - @nextclaw/runtime@0.1.1
  - @nextclaw/server@0.6.3

## 0.9.8

### Patch Changes

- Release frontend UI changes only.

## 0.9.7

### Patch Changes

- Release frontend UI changes only.

## 0.9.6

### Patch Changes

- Polish chat UI loading and conversation interaction behaviors, and ship updated built-in UI assets.

## 0.9.5

### Patch Changes

- Retry publish with fresh patch versions after reserved-version conflict on npm.
- Updated dependencies
  - @nextclaw/server@0.6.2

## 0.9.4

### Patch Changes

- Introduce backend-managed chat run source of truth with reconnectable run streams, and restore in-progress run state when reopening chat sessions.
- Updated dependencies
  - @nextclaw/server@0.6.1

## 0.9.3

### Patch Changes

- chore(release): republish service-start readiness timeout fix with a new patch version

## 0.9.2

### Patch Changes

- fix(start): avoid premature background service failure on slow startup by extending readiness wait across platforms

## 0.9.1

### Patch Changes

- Release frontend UI changes only.

## 0.9.0

### Minor Changes

- Unified minor release for accumulated architecture, engine, and chat UX updates.

  Includes:
  - New pluggable engine runtime support (Codex SDK / Claude Agent SDK)
  - Skill-context propagation and chat interaction stability improvements
  - Main workspace routing and conversation UX refinements
  - Core/server/openclaw compatibility and release alignment updates

### Patch Changes

- Updated dependencies
  - @nextclaw/core@0.7.0
  - @nextclaw/openclaw-compat@0.2.0
  - @nextclaw/server@0.6.0

## 0.8.62

### Patch Changes

- Release frontend UI changes only.

## 0.8.61

### Patch Changes

- Release frontend UI changes only.

## 0.8.60

### Patch Changes

- Release frontend UI changes only.

## 0.8.59

### Patch Changes

- Release frontend UI changes only.

## 0.8.58

### Patch Changes

- Release runtime/session fixes and frontend configuration improvements together.
  - fix session persistence across non-streaming/runtime paths
  - stabilize Feishu conversation routing
  - include frontend max-token optimization and related config UX updates
  - republish dependent channel/plugin packages for version consistency

- Updated dependencies
  - @nextclaw/core@0.6.45
  - @nextclaw/openclaw-compat@0.1.34
  - @nextclaw/server@0.5.30

## 0.8.57

### Patch Changes

- - fix provider connection test probe to use `maxTokens >= 16`, avoiding OpenAI-compatible gateway errors that reject values below 16.
  - add regression coverage for provider test route to assert probe maxTokens lower bound.
  - include latest UI updates in this release batch.
- Updated dependencies
  - @nextclaw/server@0.5.29

## 0.8.56

### Patch Changes

- - ui: refine provider config form layout (display name in primary section, Wire API Mode in advanced settings), plus related input rendering polish.
  - cli: fix Windows self-update strategy detection by supporting PATH/PATHEXT executable resolution and platform-aware update command shell execution.
  - docs: add iteration logs for provider advanced layout and Windows update strategy fix.

## 0.8.55

### Patch Changes

- release all pending changes including dynamic custom provider management, custom provider model prefix stripping before upstream calls, and marketplace source link wrapping fix in detail cards.
- Updated dependencies
  - @nextclaw/core@0.6.44
  - @nextclaw/server@0.5.28
  - @nextclaw/openclaw-compat@0.1.33

## 0.8.54

### Patch Changes

- support dynamic custom providers with add/edit/delete workflow, ensure custom provider test model selection is provider-scoped, and strip only the provider routing prefix before upstream OpenAI-compatible API calls.
- Updated dependencies
  - @nextclaw/core@0.6.43
  - @nextclaw/server@0.5.27
  - @nextclaw/openclaw-compat@0.1.32

## 0.8.53

### Patch Changes

- Align MiniMax default API base to the CN endpoint and add clear region-specific guidance in provider settings.
- Updated dependencies
  - @nextclaw/core@0.6.42
  - @nextclaw/server@0.5.26
  - @nextclaw/openclaw-compat@0.1.31

## 0.8.52

### Patch Changes

- Release frontend UI changes only.

## 0.8.51

### Patch Changes

- e196f45: Align Telegram ack reaction behavior with OpenClaw by adding `channels.telegram.ackReactionScope` and `channels.telegram.ackReaction`, defaulting to `all` and `👀`. Telegram inbound processing now sends an acknowledgment reaction before dispatch when scope rules match.
- Updated dependencies [e196f45]
  - @nextclaw/core@0.6.40

## 0.8.50

### Patch Changes

- Release frontend UI changes only.

## 0.8.49

### Patch Changes

- Align channel configuration UX with provider page paradigm and fix logo badge consistency.
  - Switch Channels page to a provider-style two-pane workflow with list/filter on the left and persistent form on the right.
  - Fix hook ordering in `ChannelsList` to avoid render-time hook count mismatch.
  - Enforce stable logo badge sizing (`shrink-0`, overflow handling) so provider/channel icons keep consistent frame size.
  - Restrict channel tutorial links to dedicated docs only (currently Feishu).

- Updated dependencies
  - @nextclaw/server@0.5.25

## 0.8.48

### Patch Changes

- Add channel tutorial metadata and expose in the UI with localized links.
  - Add a Tutorials module to docs (EN/ZH) and include a dedicated Feishu setup page.
  - Extend config meta channel spec with `tutorialUrls` (`default/en/zh`) while keeping `tutorialUrl` for compatibility.
  - Resolve localized tutorial URLs in UI and show guide entry points on channel cards and channel config modal headers.

- Updated dependencies
  - @nextclaw/server@0.5.24

## 0.8.47

### Patch Changes

- Refresh provider default model catalogs to latest-generation options, improve provider/model selection UX, and align config model list behaviors.
- Updated dependencies
  - @nextclaw/core@0.6.39
  - @nextclaw/openclaw-compat@0.1.30
  - @nextclaw/server@0.5.23

## 0.8.46

### Patch Changes

- Release frontend UI changes only.

## 0.8.45

### Patch Changes

- Hotfix publish to ensure provider test route is available in npm runtime.
- Updated dependencies
  - @nextclaw/server@0.5.22

## 0.8.44

### Patch Changes

- Release frontend UI changes only.

## 0.8.43

### Patch Changes

- eb6446f: Fix provider list icon consistency by enforcing a fixed logo size in the UI.

## 0.8.42

### Patch Changes

- Fix provider API base routing for non-gateway providers and upgrade providers configuration UX in UI.
- Updated dependencies
  - @nextclaw/core@0.6.38
  - @nextclaw/openclaw-compat@0.1.29
  - @nextclaw/server@0.5.21

## 0.8.41

### Patch Changes

- fix chat stream terminal handling and remove end-of-stream typing flicker.

## 0.8.40

### Patch Changes

- Introduce event-backed chat storage and event-sequence rendering for UI chat:
  - persist session events (single-write) and project legacy messages from events
  - stream `session_event` frames alongside text deltas in chat SSE
  - render chat by ordered event timeline, merging tool call/result/follow-up in one assistant flow card
  - keep true streaming text while preserving event-order semantics

- Updated dependencies
  - @nextclaw/core@0.6.37
  - @nextclaw/server@0.5.20

## 0.8.39

### Patch Changes

- Release frontend UI changes only.

## 0.8.38

### Patch Changes

- Release frontend UI changes only.

## 0.8.37

### Patch Changes

- Release frontend UI changes only.

## 0.8.36

### Patch Changes

- Add real chat streaming pipeline from provider to UI via SSE and remove simulated frontend streaming.
- Updated dependencies
  - @nextclaw/core@0.6.36
  - @nextclaw/server@0.5.19

## 0.8.35

### Patch Changes

- Release frontend UI changes only.

## 0.8.34

### Patch Changes

- feat: add secrets command suite and ui management panel
  - add `nextclaw secrets audit/configure/apply/reload` with config-aware validation and reload planning
  - add ui secrets panel for editing `secrets.enabled/defaults/providers/refs`
  - add ui api endpoint `PUT /api/config/secrets` and full client hook/types integration
  - document secrets commands in en/zh command guides

- Updated dependencies
  - @nextclaw/core@0.6.35
  - @nextclaw/server@0.5.18

## 0.8.33

### Patch Changes

- Upgrade UI chat experience with markdown rendering, structured tool cards, and grouped message display.
- Updated dependencies
  - @nextclaw/server@0.5.17

## 0.8.32

### Patch Changes

- Add built-in Agent chat support in UI with a new chat page, session management, and a backend chat turn API wired to runtime pool.
- Updated dependencies
  - @nextclaw/server@0.5.16

## 0.8.31

### Patch Changes

- Add a built-in `nextclaw-skill-resource-hub` skill to curate NextClaw-first skill ecosystem resources, including OpenClaw and community sources.
- Updated dependencies
  - @nextclaw/core@0.6.34
  - @nextclaw/openclaw-compat@0.1.28
  - @nextclaw/server@0.5.15

## 0.8.30

### Patch Changes

- Raise the default `agents.defaults.maxToolIterations` from 20 to 1000 to reduce premature tool-loop fallback responses in long tool chains.
- Updated dependencies
  - @nextclaw/core@0.6.33
  - @nextclaw/openclaw-compat@0.1.27
  - @nextclaw/server@0.5.14

## 0.8.29

### Patch Changes

- fix marketplace skill reinstall flow when skild --json returns null after prior local install state; add force retry and uninstall cleanup for .agents mirror.

## 0.8.28

### Patch Changes

- feat(marketplace): support git skill install via skild with explicit skill/path parameters
  - route marketplace git skills through `npx skild install`
  - pass `skill` and `installPath` from UI -> server -> installer
  - allow git-type skills in marketplace skills list

- Updated dependencies
  - @nextclaw/server@0.5.13

## 0.8.27

### Patch Changes

- Fix embedded docs browser locale routing so docs open under the current UI language locale.

## 0.8.26

### Patch Changes

- Split marketplace plugins and skills across all layers, including typed worker routes, typed server proxy routes, and typed UI API clients.
- Updated dependencies
  - @nextclaw/server@0.5.12

## 0.8.25

### Patch Changes

- refine marketplace module separation and module-specific copy for plugins and skills

## 0.8.24

### Patch Changes

- split marketplace data and routes by type, separating plugins and skills endpoints end-to-end
- Updated dependencies
  - @nextclaw/server@0.5.11

## 0.8.23

### Patch Changes

- refactor marketplace tabs to use top-level plugins/skills routing with scope sub-tabs

## 0.8.22

### Patch Changes

- Enable gzip compression for built-in UI static assets and improve slow-network loading behavior.
- Updated dependencies
  - @nextclaw/server@0.5.10

## 0.8.21

### Patch Changes

- Release frontend UI changes only.

## 0.8.20

### Patch Changes

- Release frontend UI changes only.

## 0.8.19

### Patch Changes

- Release frontend UI changes only.

## 0.8.18

### Patch Changes

- Release frontend UI changes only.

## 0.8.17

### Patch Changes

- Release frontend UI changes only.

## 0.8.16

### Patch Changes

- Release frontend UI changes only.

## 0.8.15

### Patch Changes

- Refresh UI layout, components, and styling for the config pages.

## 0.8.14

### Patch Changes

- fix: defer Discord slash command replies to avoid interaction timeouts
- Updated dependencies
  - @nextclaw/openclaw-compat@0.1.26
  - @nextclaw/server@0.5.9

## 0.8.13

### Patch Changes

- Sync NextClaw packages with updated core and channel runtime versions.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.1.25
  - @nextclaw/server@0.5.8

## 0.8.12

### Patch Changes

- Add Discord preview streaming config and runtime support while keeping channel plugin compatibility.
- Updated dependencies
  - @nextclaw/core@0.6.31
  - @nextclaw/openclaw-compat@0.1.24
  - @nextclaw/server@0.5.7

## 0.8.11

### Patch Changes

- Add cron management UI with list/enable/disable/run/delete actions and corresponding server API endpoints.
- Add Discord preview streaming config and runtime support while keeping channel plugin compatibility.
- Updated dependencies
- Updated dependencies
  - @nextclaw/server@0.5.6
  - @nextclaw/core@0.6.30
  - @nextclaw/openclaw-compat@0.1.23

## 0.8.10

### Patch Changes

- Fix agent tool-loop stalls by emitting a fallback reply after the max tool-iteration limit.
- UI: add cron management page with view/enable/disable/run/delete actions.
- Updated dependencies
  - @nextclaw/core@0.6.29
  - @nextclaw/server@0.5.5
  - @nextclaw/openclaw-compat@0.1.22

## 0.8.9

### Patch Changes

- UI: add confirm dialog flow for destructive actions; Server: allow marketplace manage to resolve plugin id from spec fallback.
- Updated dependencies
  - @nextclaw/server@0.5.4

## 0.8.8

### Patch Changes

- fix: sync marketplace toggle state and refresh list data after manage actions

## 0.8.7

### Patch Changes

- Limit config reload watcher to the config file to avoid exhausting file watchers.

## 0.8.6

### Patch Changes

- - refresh bundled ui-dist for tooltip portal and marketplace card polish

## 0.8.5

### Patch Changes

- Fix plugin hot-plug behavior so disabling bundled channel plugins (like Discord) takes effect immediately and enabling restores runtime behavior.

  Also normalize marketplace manage targets from canonical npm specs to real plugin IDs and harden config reload watching for first-time config file creation.

- Updated dependencies
  - @nextclaw/openclaw-compat@0.1.21
  - @nextclaw/server@0.5.3

## 0.8.4

### Patch Changes

- fix SkillsLoader import crash during update/restart startup.
  - avoid static named import of `SkillsLoader` in runtime-critical paths
  - gracefully handle missing runtime export to prevent ESM load-time crash
  - make core export of `SkillsLoader` explicit for release safety

- Updated dependencies
  - @nextclaw/core@0.6.28
  - @nextclaw/server@0.5.2

## 0.8.3

### Patch Changes

- unify marketplace plugin identity to canonical channel npm specs and switch default marketplace api base to marketplace-api.nextclaw.io
- Updated dependencies
  - @nextclaw/server@0.5.1

## 0.8.2

### Patch Changes

- switch DocBrowser docs domain to docs.nextclaw.io and remove legacy pages.dev fallback

## 0.8.1

### Patch Changes

- fix(ui): refine floating doc browser resize axis handling
  - support axis-aware floating resize behavior
  - keep width unchanged when dragging vertical-only handle
  - keep height unchanged when dragging horizontal-only handle

## 0.8.0

### Minor Changes

- feat(ui): improve embedded docs browser route sync and link handling
  - sync DocBrowser URL with in-iframe docs route changes
  - avoid intercepting explicitly external doc links
  - refine doc browser URL input UX and labels
  - refresh bundled `nextclaw` ui-dist with latest UI behavior

## 0.7.0

### Minor Changes

- feat(release): promote marketplace milestone to minor version bump
  - reclassify the recent marketplace integration as feature-level release
  - align package versions with semver minor progression
  - keep release coverage across cli, server and ui packages

### Patch Changes

- Updated dependencies
  - @nextclaw/server@0.5.0

## 0.6.36

### Patch Changes

- feat(marketplace): add VSCode-style marketplace with installed state and install integration
  - add marketplace query/install API on UI server
  - connect install actions to existing CLI plugin/skill install commands
  - add marketplace frontend page with search, filters, recommendations, and installed tab
  - add installed-status API and UI badges/button states for installed items

- Updated dependencies
  - @nextclaw/server@0.4.17

## 0.6.35

### Patch Changes

- fix: bridge plugin runtime config in CLI agent path so channel-owned tools read plugin config correctly

## 0.6.34

### Patch Changes

- feat: hot-apply plugin config changes without restarting the gateway process.
  - treat `plugins.*` as reloadable config paths
  - hot-reload plugin registry / plugin channel gateways / channel manager in-place
  - apply plugin extension registry updates to agent runtime pool
  - make `plugins` CLI install/enable/disable/uninstall default to hot-apply messaging
  - update usage docs with plugin hot-reload behavior

- Updated dependencies
  - @nextclaw/core@0.6.27
  - @nextclaw/openclaw-compat@0.1.20
  - @nextclaw/server@0.4.16

## 0.6.33

### Patch Changes

- fix: prevent broken historical tool-call chains from causing provider 400 in long-running Discord multi-agent sessions.
  - sanitize stale `assistant(tool_calls)` + `tool` history pairs before provider requests
  - preserve active trailing tool-call chain semantics
  - reduce INVALID_ARGUMENT failures after context-budget pruning

- Updated dependencies
  - @nextclaw/core@0.6.26
  - @nextclaw/openclaw-compat@0.1.19
  - @nextclaw/server@0.4.15

## 0.6.32

### Patch Changes

- Add strict dmScope enum guardrails in docs and runtime context prompts, and align AI config-write flow with schema-first patching.
- Updated dependencies
  - @nextclaw/core@0.6.25
  - @nextclaw/server@0.4.14
  - @nextclaw/openclaw-compat@0.1.18

## 0.6.31

### Patch Changes

- Fix Model page maxTokens persistence by wiring maxTokens through UI save API and server config update.
- Updated dependencies
  - @nextclaw/server@0.4.13

## 0.6.30

### Patch Changes

- Add session channel grouping modes (all/by-channel) and complete Sessions i18n labels.

## 0.6.29

### Patch Changes

- Add full session management in NextClaw UI with OpenClaw-aligned capabilities.
  - add Sessions tab with filtering, history inspection, metadata patching, clear, and delete
  - add UI API endpoints for sessions list/history/patch/delete
  - sync frontend/server types and hooks for session operations
  - update usage guide for session management UI

- Updated dependencies
  - @nextclaw/server@0.4.12

## 0.6.28

### Patch Changes

- Add full UI/runtime API support for configuring input context token budgets.
  - Runtime page supports `agents.defaults.contextTokens`
  - Runtime page supports per-agent `agents.list[*].contextTokens`
  - Runtime API persists default context token budget updates
  - Usage docs updated for UI configuration path

- Updated dependencies
  - @nextclaw/server@0.4.11

## 0.6.27

### Patch Changes

- Align input-context handling with an OpenClaw-style token-budget pruner.
  - add unified input budget pruning in agent and subagent loops
  - support `agents.defaults.contextTokens` and per-agent `contextTokens` overrides
  - hot-reload context token budget updates
  - document configuration and multi-agent usage updates

- Updated dependencies
  - @nextclaw/core@0.6.24
  - @nextclaw/openclaw-compat@0.1.17
  - @nextclaw/server@0.4.10

## 0.6.26

### Patch Changes

- Align Discord/Telegram typing lifecycle with OpenClaw-style run completion cleanup.
  - Add typing-stop control message in core bus for no-reply paths.
  - Route control messages through ChannelManager without normal outbound delivery.
  - Keep typing active during agent processing and stop via outbound/control events.
  - Improve typing heartbeat/TTL defaults for long-running replies.

- Updated dependencies
  - @nextclaw/core@0.6.23
  - @nextclaw/openclaw-compat@0.1.16
  - @nextclaw/server@0.4.9

## 0.6.25

### Patch Changes

- Improve `nextclaw update` UX by showing explicit version progress.
  - Print current version before running update.
  - Print either `Version updated: <from> -> <to>` or `Version unchanged: <version>` after update.
  - Include `version.before/after/changed` in gateway `update.run` results.

## 0.6.24

### Patch Changes

- Align UI routing/runtime configuration with OpenClaw capabilities.
  - Add runtime config API and editor for `agents.list`, `bindings`, and `session` controls.
  - Add ChannelForm fields for Discord/Telegram routing and mention policy settings.
  - Expose runtime settings safely in public config view and wire UI navigation for runtime management.

- Updated dependencies
  - @nextclaw/server@0.4.8

## 0.6.23

### Patch Changes

- Align multi-agent gateway capabilities with OpenClaw:
  - add bindings-based route resolver and agent runtime pool
  - add agents.list multi-runtime support in gateway service
  - add session.dmScope based session key isolation (including per-account-channel-peer)
  - add agentToAgent.maxPingPongTurns enforcement in sessions_send
  - complete Discord and Telegram policy parity (dmPolicy/groupPolicy/mention gates/account metadata)

- Updated dependencies
  - @nextclaw/core@0.6.22
  - @nextclaw/openclaw-compat@0.1.15
  - @nextclaw/server@0.4.7

## 0.6.22

### Patch Changes

- release: add WeCom channel support and harden dev runner port fallback.
  - add built-in WeCom channel runtime, plugin package, schema, UI fields and docs
  - add robust dev-runner port fallback to avoid API misrouting under port conflicts
  - publish linked package updates for runtime/plugin compatibility alignment

- Updated dependencies
  - @nextclaw/core@0.6.21
  - @nextclaw/openclaw-compat@0.1.14
  - @nextclaw/server@0.4.6

## 0.6.21

### Patch Changes

- Stop channel typing indicators immediately after inbound processing completes (including no-reply paths like <noreply/>), instead of waiting for auto-stop timeout.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.1.13

## 0.6.20

### Patch Changes

- Follow-up linkage release after @nextclaw/channel-runtime@0.1.5 so downstream installs consume the Discord outbound chunking fix consistently.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.1.12

## 0.6.19

### Patch Changes

- Adopt `<noreply/>` as the silent marker and stop reply/output processing when the marker appears. Cascade release all direct dependents of `@nextclaw/core` to keep internal versions aligned.
- Updated dependencies
  - @nextclaw/core@0.6.20
  - @nextclaw/openclaw-compat@0.1.11
  - @nextclaw/server@0.4.5

## 0.6.18

### Patch Changes

- Remove configurable temperature and stop forwarding temperature in runtime provider requests.
  - Remove `agents.defaults.temperature` from config schema and reload rules.
  - Remove temperature propagation across agent loop, subagent manager, and provider manager.
  - Stop sending `temperature` to OpenAI-compatible provider payloads.
  - Remove temperature field/control from UI model configuration and API types.

- Updated dependencies
  - @nextclaw/core@0.6.19
  - @nextclaw/server@0.4.4

## 0.6.17

### Patch Changes

- Align internal dependency on `@nextclaw/core@^0.6.18` and publish dependent packages together.
- Updated dependencies
  - @nextclaw/openclaw-compat@0.1.10
  - @nextclaw/server@0.4.3

## 0.6.16

### Patch Changes

- Align built-in channel loading with OpenClaw-style plugin registration by splitting bundled channel definitions, routing bundled channels through register(api), and keeping channel runtime purely plugin-registry driven.
- Updated dependencies
  - @nextclaw/core@0.6.16
  - @nextclaw/openclaw-compat@0.1.6

## 0.6.15

### Patch Changes

- Harden OpenRouter/Qwen tool call parsing compatibility in OpenAI-compatible provider while keeping wireApi behavior unchanged.
- Updated dependencies
  - @nextclaw/core@0.6.15

## 0.6.14

### Patch Changes

- Improve OpenAI-compatible provider reliability for intermittent gateway failures without changing `wireApi` strategy semantics.
- Updated dependencies
  - @nextclaw/core@0.6.14

## 0.6.13

### Patch Changes

- Switch restart completion notice from fixed text to AI-generated reply:
  - on startup, consume restart sentinel and publish a system inbound message to wake the agent;
  - keep routing via sentinel/session delivery context and let the model generate the final user-facing confirmation;
  - remove direct fixed-message delivery path for restart wake.
- Updated dependencies
  - @nextclaw/core@0.6.11

## 0.6.12

### Patch Changes

- Fix restart self-reply reliability when the assistant restarts itself:
  - forward runtime session context into `gateway.restart` and persist restart sentinel for restart action;
  - propagate session/channel/chat context through `exec` tool environment;
  - write restart sentinel in CLI restart path when invoked from agent exec context.
- Updated dependencies
  - @nextclaw/core@0.6.10

## 0.6.11

### Patch Changes

- Harden restart sentinel delivery for Discord and long-running sessions:
  - trim oversized restart reason/note/system message to avoid channel hard-limit failures;
  - fallback to the most recent routable non-CLI session when `sessionKey` is missing;
  - keep deterministic post-restart notice behavior with the existing pending-system-event fallback.

## 0.6.10

### Patch Changes

- Align restart-sentinel notification delivery with the unified channel dispatch path.
  - add `ChannelManager.deliver()` for observable one-shot outbound delivery
  - make restart wake notification use `channels.deliver()` instead of queue-only enqueue
  - keep retry + reply fallback (drop reply target when platform rejects it)
  - preserve `pending_system_events` fallback when delivery remains unavailable

- Updated dependencies
  - @nextclaw/core@0.6.9

## 0.6.9

### Patch Changes

- Add OpenClaw-parity restart sentinel flow for gateway-triggered restarts:
  - persist restart sentinel before `config.apply`, `config.patch`, and `update.run`
  - auto-ping the last active session after restart using captured delivery context
  - fallback to queued session system events when immediate delivery is unavailable
  - auto-infer `sessionKey` in gateway tool context and document updated behavior

- Updated dependencies
  - @nextclaw/core@0.6.8

## 0.6.8

### Patch Changes

- Align media ingress protocol with OpenClaw-style structured attachments while keeping NextClaw internals decoupled.
  - Replace inbound `media: string[]` with structured `attachments[]` contract.
  - Upgrade Discord attachment ingestion to local-first with remote URL fallback, typed ingress error codes, and no user-facing `download failed` noise.
  - Add Discord config semantics: `channels.discord.mediaMaxMb` and `channels.discord.proxy`.
  - Map multimodal content to Responses API blocks (`image_url -> input_image`, `text -> input_text`) so image context works in responses mode.
  - Update usage docs and architecture checklist for protocol-isomorphic/kernel-heterogeneous alignment.

- Updated dependencies
  - @nextclaw/core@0.6.7

## 0.6.7

### Patch Changes

- Align no-reply behavior with OpenClaw: treat `NO_REPLY` and empty final replies as silent (no outbound message), and document the behavior in USAGE templates.
- Updated dependencies
  - @nextclaw/core@0.6.6

## 0.6.6

### Patch Changes

- Fix local development startup by removing deprecated `--ui-host` usage from workspace dev orchestration scripts.

## 0.6.5

### Patch Changes

- Introduce Action Schema v1 end-to-end:
  - add schema-driven `actions` metadata in config schema response
  - add unified action execute API (`POST /api/config/actions/:actionId/execute`)
  - migrate Feishu verify flow to generic action runner in UI
  - expose Discord/Slack `allowBots` fields in channel config form

- Updated dependencies
  - @nextclaw/core@0.6.5
  - @nextclaw/server@0.4.2

## 0.6.4

### Patch Changes

- Refactor provider runtime to support dynamic provider routing per request model with pooled provider instances.

  Add session-level model override support (via inbound metadata and CLI `nextclaw agent --model`), enabling different sessions to run different model/provider routes without restarting.

  Keep config reload hot behavior by refreshing provider routing config on runtime reload.

- Updated dependencies
  - @nextclaw/core@0.6.4

## 0.6.3

### Patch Changes

- Fix OpenAI-compatible `responses` parsing when upstream returns valid JSON followed by trailing event-stream text (for example `event: error`).

  This keeps `wireApi=responses` compatible with gateways that mix JSON and SSE-style fragments in one payload.

- Updated dependencies
  - @nextclaw/core@0.6.3

## 0.6.2

### Patch Changes

- Restore OpenClaw-compatible plugin support in NextClaw with a NextClaw-only discovery policy.
  - Restore plugin CLI and runtime integration (`plugins *`, `channels add`, runtime loading bridge).
  - Restore `plugins.*` config schema and reload semantics.
  - Keep OpenClaw plugin compatibility while only scanning NextClaw plugin directories.
  - Do not scan legacy `.openclaw/extensions` directories by default.

- Updated dependencies
  - @nextclaw/core@0.6.2
  - @nextclaw/openclaw-compat@0.1.5

## 0.6.1

### Patch Changes

- Align channel inbound behavior with OpenClaw for bot-aware flows and improve release docs consistency.
  - add `channels.discord.allowBots` and `channels.slack.allowBots` (default `false`) to safely allow bot-authored inbound messages when explicitly enabled
  - process Telegram `channel_post` updates and normalize `sender_chat` metadata for channel bot-to-bot scenarios
  - refresh user guides/templates and channel command surfaces to match current runtime behavior

- Updated dependencies
  - @nextclaw/core@0.6.1
  - @nextclaw/server@0.4.1

## 0.6.0

### Minor Changes

- Remove the OpenClaw plugin compatibility system from runtime/CLI/config flows,
  and harden UI config API responses by redacting sensitive fields
  (token/secret/password/apiKey and authorization-like headers).

### Patch Changes

- Updated dependencies
  - @nextclaw/core@0.6.0
  - @nextclaw/server@0.4.0

## 0.5.6

### Patch Changes

- Refactor CLI runtime by splitting the previous God-class `runtime.ts` into focused modules (`commands/*`, `config-path`, `config-reloader`, `workspace`, and shared `types`) while preserving command behavior.

## 0.5.5

### Patch Changes

- - Improve gateway self-restart behavior after in-process update flow.
  - Refine self-management prompts/docs for update and runtime guidance.
  - Disable OpenClaw plugin loading by default unless `NEXTCLAW_ENABLE_OPENCLAW_PLUGINS=1` is explicitly set.
- Updated dependencies
  - @nextclaw/core@0.5.3
  - @nextclaw/openclaw-compat@0.1.4

## 0.5.4

### Patch Changes

- Close the self-management loop around USAGE-based operations:
  - Add always-on built-in skill `nextclaw-self-manage` to guide runtime self-management flows.
  - Inject self-management guidance into core system prompt, anchored on workspace `USAGE.md`.
  - Treat `docs/USAGE.md` as single source of truth and sync it into `nextclaw` workspace templates.
  - Seed `USAGE.md` into newly initialized workspaces and backfill missing built-in skills even when `skills/` is non-empty.

- Updated dependencies
  - @nextclaw/core@0.5.2

## 0.5.3

### Patch Changes

- Upgrade `nextclaw status` to runtime-aware diagnostics:
  - process/runtime health/state coherence checks
  - `--json`, `--verbose`, `--fix` support
  - meaningful exit codes for automation (`0/1/2`)

  Add top-level `nextclaw doctor` command for operational diagnostics:
  - config/workspace/service-state/service-health checks
  - UI port availability checks
  - provider readiness checks

## 0.5.2

### Patch Changes

- Fix background `start` reliability on servers:
  - Remove deprecated `--ui-host` argument from spawned `serve` command.
  - Add startup readiness guard before writing `service.json`.
  - Prevent stale service state when startup fails (including port conflict cases).

## 0.5.1

### Patch Changes

- Align UI host semantics with always-public runtime behavior.
  - Treat `ui.host` as read-only in config metadata/hints.
  - Set UI host schema default/placeholder to `0.0.0.0`.
  - Add `readOnly` field to UI hint typings in core/server/ui packages.
  - Clarify docs that CLI start paths enforce public UI host.

- Updated dependencies
  - @nextclaw/core@0.5.1
  - @nextclaw/server@0.3.7

## 0.5.0

### Minor Changes

- Add live apply support for `agents.defaults.maxTokens`, `agents.defaults.temperature`, and `tools.*` without gateway restart.

  Improve runtime restart boundaries:
  - `config set/unset` now triggers restart only for `restart-required` paths.
  - Keep `plugins.*` as restart-required for maintainability.

  Refine CLI/UI startup behavior and docs:
  - Default UI host behavior is public (`0.0.0.0`) on start/restart/serve/ui/gateway UI mode.
  - Remove redundant `--public`/`--ui-host` options from relevant commands and update usage docs.

### Patch Changes

- Updated dependencies
  - @nextclaw/core@0.5.0
  - @nextclaw/openclaw-compat@0.1.3
  - @nextclaw/server@0.3.6

## 0.4.17

### Patch Changes

- Decouple dev orchestration from CLI runtime by moving `pnpm dev start` into a dedicated repo-level dev runner and Vite config, while keeping production CLI startup paths free of dev-only port/frontend handling.

  Also remove `--frontend` and `--frontend-port` from `start`/`restart`/`serve` command options.

## 0.4.16

### Patch Changes

- Apply running config changes without manual restart for provider/channel/agent defaults, add missing-provider runtime fallback for smoother first-time setup, and document the new live-apply behavior.
- Updated dependencies
  - @nextclaw/core@0.4.14

## 0.4.15

### Patch Changes

- Add `--public` support for `start`, `restart`, `serve`, `gateway`, and `ui` commands so NextClaw can bind UI on `0.0.0.0` and print detected public URLs at startup.

## 0.4.14

### Patch Changes

- Add a `nextclaw restart` command to restart the background service without manual stop/start, and document the new command in README and USAGE.

## 0.4.13

### Patch Changes

- Align CLI config management with OpenClaw style by adding `config get|set|unset` commands and removing plugin config output options from `plugins info`.

## 0.4.12

### Patch Changes

- Fix packaged version resolution so `nextclaw --version` and runtime version APIs no longer fall back to `0.0.0`.
  - Resolve package versions by walking up to the correct package root at runtime.
  - Prioritize the `nextclaw` package version in CLI utilities with safe fallback to core version resolution.

- Updated dependencies
  - @nextclaw/core@0.4.10

## 0.4.11

### Patch Changes

- Align OpenClaw plugin compatibility for channel runtime behavior.
  - Add channel messageToolHints resolution and inject hints into agent system prompt messaging guidance.
  - Forward plugin AccountId context through runtime bridge so channel/account-specific hints can resolve.
  - Improve OpenClaw channel integration path for ClawBay-compatible plugins and update docs/logs.

- Updated dependencies
  - @nextclaw/core@0.4.9
  - @nextclaw/openclaw-compat@0.1.2
  - @nextclaw/server@0.3.5

## 0.4.10

### Patch Changes

- Unify internal package names under the `@nextclaw` scope while keeping the CLI package name as `nextclaw`.
  - Rename packages to `@nextclaw/core`, `@nextclaw/server`, and `@nextclaw/openclaw-compat`.
  - Update all workspace imports, dependency declarations, and TypeScript path aliases.
  - Keep plugin compatibility behavior and CLI user experience unchanged.

- Updated dependencies
  - @nextclaw/core@0.4.8
  - @nextclaw/server@0.3.4
  - @nextclaw/openclaw-compat@0.1.1

## 0.4.9

### Patch Changes

- Show MiniMax API base hints in UI and extend config schema hints/help.
- Updated dependencies
  - nextclaw-core@0.4.7

## 0.4.8

### Patch Changes

- Align provider/channel list descriptions with config UI hints and extend schema help entries.
- Updated dependencies
  - nextclaw-core@0.4.6

## 0.4.7

### Patch Changes

- Align config schema + uiHints pipeline with OpenClaw-style mechanism, add schema API, and unify config redaction.
- Updated dependencies
  - nextclaw-core@0.4.5
  - nextclaw-server@0.3.3

## 0.4.6

### Patch Changes

- Remove source-install docs and simplify self-update to npm-only.

## 0.4.5

### Patch Changes

- Add built-in ClawHub CLI install command for skills.

## 0.4.4

### Patch Changes

- fix: avoid exec guard blocking curl format query
- Updated dependencies
  - nextclaw-core@0.4.4

## 0.4.3

### Patch Changes

- fix: persist tool call history in sessions
- Updated dependencies
  - nextclaw-core@0.4.3

## 0.4.2

### Patch Changes

- chore: seed built-in skills during init
- Updated dependencies
  - nextclaw-core@0.4.2

## 0.4.1

### Patch Changes

- chore: tighten eslint line limits
- Updated dependencies
  - nextclaw-core@0.4.1
  - nextclaw-server@0.3.2

## 0.4.0

### Minor Changes

- Align core tools (gateway/sessions/subagents/memory) with openclaw semantics and add gateway update flow.

### Patch Changes

- Updated dependencies
  - nextclaw-core@0.4.0
  - nextclaw-server@0.3.1

## 0.3.3

### Patch Changes

- Add `nextclaw init` and run init automatically on start to prepare workspace templates.

## 0.3.2

### Patch Changes

- Fix dev UI API base/WS derivation and correct port availability checks to avoid conflicts.

## 0.3.1

### Patch Changes

- Refactor CLI runtime into dedicated runtime and utils modules.

## 0.3.0

### Minor Changes

- Add provider hot-reload support and wire_api configuration updates.

### Patch Changes

- Updated dependencies
  - nextclaw-core@0.3.0
  - nextclaw-server@0.3.0

## 0.2.9

### Patch Changes

- Update provider/channel logos and UI assets.

## 0.2.6

### Patch Changes

- Add Feishu verify/connect flow, probe API, and channel reload handling.

## 0.2.5

### Patch Changes

- Improve dev start port handling and remove guide links

## 0.2.4

### Patch Changes

- Republish UI updates and refresh bundled UI assets.

## 0.2.3

### Patch Changes

- Add background service management with `nextclaw start` and `nextclaw stop`.

## 0.2.2

### Patch Changes

- Make `nextclaw start` avoid auto-starting the frontend dev server by default.

## 0.2.1

### Patch Changes

- Add `start` command and serve bundled UI assets from the UI backend.

## 0.2.0

### Minor Changes

- Remove legacy nextbot compatibility and centralize brand configuration.

## 0.1.0

### Minor Changes

- Rename the project to nextclaw, update CLI/config defaults, and refresh docs.
