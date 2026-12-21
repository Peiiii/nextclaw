# @nextclaw/kernel

## 0.19.14

### Patch Changes

- 69b4517: Fix usable context summaries being rejected at a fixed source-size limit. Scale source capacity with the configured context budget while preserving recovery evidence and incomplete-output protections.

  Fix packaged Desktop compaction errors becoming plain-text 500 responses when separate bundled copies of an error class lose constructor identity. Preserve specific busy-session and provider-rejection errors.

  Accept manual compaction from the UI without waiting for the summary HTTP request. Native sessions defer compaction until the current step finishes, preserve request status across refreshes, and prevent duplicate execution. The existing synchronous SDK method retains its completion contract.

- Updated dependencies [69b4517]
  - @nextclaw/core@0.18.12
  - @nextclaw/mcp@0.3.62
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.62
  - @nextclaw/runtime@0.4.61
  - @nextclaw/ncp-mcp@0.2.62

## 0.19.13

### Patch Changes

- b2cf6f9: Add persistent Native context compaction settings for slow model providers and longer conversations. The default summary deadline is now 300 seconds, recent raw context and automatic summary budgets scale with the configured context window, and users can choose a larger summary limit. Global and per-session additional instructions are available in the UI and through `nextclaw context-compaction settings`, including restoring defaults or session inheritance.
- Updated dependencies [b2cf6f9]
  - @nextclaw/core@0.18.11
  - @nextclaw/mcp@0.3.61
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.61
  - @nextclaw/runtime@0.4.60
  - @nextclaw/ncp-mcp@0.2.61

## 0.19.12

### Patch Changes

- 73135e3: Fix manual compaction getting stuck when the summary model returns a usable summary from shortened long fields. Preserve the archive notice and record the checkpoint and budget details needed to diagnose failures.

## 0.19.11

### Patch Changes

- 8e7849a: Fix valid compacted sessions being rejected when bounded previews omit original message parts. Preserve typed preview parts and source coordinates, rebuild old derived indexes, and prevent derived summary failures from locking a successfully written journal.

## 0.19.10

### Patch Changes

- a60572e: Keep recent tool results readable by the model instead of replacing them with history previews. Restore populated tool cards carrying older deferred flags, and fix invalid model round boundaries after history cropping or full compaction, including older empty leading rounds.
- Updated dependencies [a60572e]
  - @nextclaw/ncp-agent-runtime@0.4.30
  - @nextclaw/ncp-agent-runtime-next@0.1.33
  - @nextclaw/ncp-toolkit@0.6.28

## 0.19.9

### Patch Changes

- 7dfa9fa: Restore tool calls in archived conversations without blanket reconfirmation. Fix crashes after large tool results and when loading older malformed preview content, while preserving original history and storage-failure protection.
- Updated dependencies [7dfa9fa]
  - @nextclaw/ncp-agent-runtime@0.4.29
  - @nextclaw/ncp-agent-runtime-next@0.1.32
  - @nextclaw/ncp-toolkit@0.6.28

## 0.19.8

### Patch Changes

- ed1e434: Keep conversations usable when a catalog or preview update fails after history was saved. Retain unexecuted queued input during storage faults and recover the same session on the next send after storage access is restored, without restarting or replaying an already executed request. Preserve the underlying storage error and failure stage in diagnostic logs, and keep log-file failures from interrupting conversations.
- Updated dependencies [ed1e434]
  - @nextclaw/core@0.18.10
  - @nextclaw/mcp@0.3.60
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.60
  - @nextclaw/runtime@0.4.59
  - @nextclaw/ncp-mcp@0.2.60

## 0.19.7

### Patch Changes

- 02cc054: Stop affected runs when session history cannot be saved, retain the original storage error without repeated log flooding, and report unreadable existing history instead of treating it as a missing session.

## 0.19.6

### Patch Changes

- 5d4c94c: Manual context compaction now reports failures accurately and retains their causes in session history before returning an error. Conversations under message-count or part-count pressure can install verifiable recovery checkpoints when a summary is unavailable, avoiding repeated unsuccessful summary calls while preserving original history and recovery safeguards.
- Updated dependencies [5d4c94c]
  - @nextclaw/core@0.18.9
  - @nextclaw/mcp@0.3.59
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.59
  - @nextclaw/runtime@0.4.58
  - @nextclaw/ncp-mcp@0.2.59

## 0.19.5

### Patch Changes

- 373421c: Fix Windows session snapshot imports failing with EPERM during directory fsync. Keep source and recovery-intent file flushing, use writable handles when flushing copied files, and apply directory flushing only on platforms that support it.

## 0.19.4

### Patch Changes

- 6e7a43a: Keep long conversations usable when context summaries are incomplete. Persist verifiable recovery checkpoints, require original-history reads or explicit business clarification before resuming actions, and prevent unsafe retry after tool execution.

  Load large histories through bounded SQLite pages and exact source fragments, with visible, cancellable index preparation instead of full-history loading. Preserve original journals and support the same projection contract in local and hosted sessions.

- Updated dependencies [6e7a43a]
  - @nextclaw/core@0.18.8
  - @nextclaw/ncp-agent-runtime-next@0.1.31
  - @nextclaw/mcp@0.3.58
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.58
  - @nextclaw/runtime@0.4.57
  - @nextclaw/ncp-mcp@0.2.58

## 0.19.3

### Patch Changes

- f1612e0: Preserve tool identities and complete recent tool rounds during context compaction. Carry completed work forward across repeated summaries, keep newly appended assistant parts exactly once, and recover safely when a summary cannot fit without losing execution records.
- Updated dependencies [f1612e0]
  - @nextclaw/core@0.18.7
  - @nextclaw/mcp@0.3.57
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.57
  - @nextclaw/runtime@0.4.56
  - @nextclaw/ncp-mcp@0.2.57

## 0.19.2

### Patch Changes

- 260165f: Keep asynchronous questions in the assistant message at their original position, and expose ordered Bibo message content for the hosted chat.
- Auto-generated full public release batch.

  Packages:
  - @nextclaw/kernel

- 7c00b06: 支持宿主批量读取 Agent 引导文件，保持文件顺序与上下文预算，减少远程存储串行等待。本地宿主继续使用原有读取方式。
- 5243fa0: Add a Scheduled conversation view with server-side filtering, search, pagination, and persistent view selection on desktop and mobile.
- 8c3e7d3: Coalesce adjacent session journal stream deltas, and add an explicit offline journal maintenance command with backup, cold replay verification, and startup recovery.
- a1f251b: Keep session pins across refreshes, instance restarts, and browsers, and place pinned sessions before pagination so older pinned work remains visible. Existing browser pins migrate automatically without overriding a saved unpin. Failed saves restore the previous state and show an error. Add matching `sessions pin` / `sessions unpin` CLI actions and AI session updates.
- Updated dependencies [e698cf8]
- Updated dependencies [a1f251b]
  - @nextclaw/core@0.18.6
  - @nextclaw/ncp-agent-runtime@0.4.28
  - @nextclaw/mcp@0.3.56
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.56
  - @nextclaw/runtime@0.4.55
  - @nextclaw/ncp-agent-runtime-next@0.1.30
  - @nextclaw/ncp-toolkit@0.6.28
  - @nextclaw/ncp-mcp@0.2.56

## 0.19.2-beta.2

### Patch Changes

- 5243fa0: Add a Scheduled conversation view with server-side filtering, search, pagination, and persistent view selection on desktop and mobile.
- a1f251b: Keep session pins across refreshes, instance restarts, and browsers, and place pinned sessions before pagination so older pinned work remains visible. Existing browser pins migrate automatically without overriding a saved unpin. Failed saves restore the previous state and show an error. Add matching `sessions pin` / `sessions unpin` CLI actions and AI session updates.
- Updated dependencies [a1f251b]
  - @nextclaw/core@0.18.6-beta.1
  - @nextclaw/mcp@0.3.56-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.56-beta.1
  - @nextclaw/runtime@0.4.55-beta.1
  - @nextclaw/ncp-mcp@0.2.56-beta.1

## 0.19.2-beta.1

### Patch Changes

- 7c00b06: 支持宿主批量读取 Agent 引导文件，保持文件顺序与上下文预算，减少远程存储串行等待。本地宿主继续使用原有读取方式。
- Updated dependencies
  - @nextclaw/core@0.18.6-beta.0
  - @nextclaw/ncp-agent-runtime@0.4.28-beta.0
  - @nextclaw/mcp@0.3.56-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.56-beta.0
  - @nextclaw/runtime@0.4.55-beta.0
  - @nextclaw/ncp-agent-runtime-next@0.1.30-beta.0
  - @nextclaw/ncp-toolkit@0.6.28
  - @nextclaw/ncp-mcp@0.2.56-beta.0

## 0.19.2-beta.0

### Patch Changes

- 260165f: Keep asynchronous questions in the assistant message at their original position, and expose ordered Bibo message content for the hosted chat.
- 8c3e7d3: Coalesce adjacent session journal stream deltas, and add an explicit offline journal maintenance command with backup, cold replay verification, and startup recovery.

## 0.19.1

### Patch Changes

- e901514: Bibo 的原生 Agent 可以在继续处理任务时提出可选答复的问题；网页支持推荐项、选项解释、引用式回答和刷新恢复。
- 54ddd77: Bibo 普通对话和个人空间操作改由边缘会话运行，保留旧会话、文件与问答状态，并避免每条消息启动用户容器及生成整份快照。NextClaw 的通用对话输入与上下文能力增加可移植入口，现有 Node 宿主继续使用相同语义。
- 31b9162: 缩短 Bibo 发送消息后的首字等待：新会话合并额度检查，精简嵌入式 Harness 的工具与上下文，并延长活跃会话的容器闲置窗口；保留 Agent 身份、记忆及安全规则。
- b99507f: 原生 Agent 可在执行任务时异步向用户提问并继续处理独立工作。用户可以在会话中逐题回答或跳过；问题与状态会在刷新后保留，回答会送入同一会话。
- Updated dependencies
- Updated dependencies [54ddd77]
- Updated dependencies [6302ba5]
  - @nextclaw/ncp@0.11.3
  - @nextclaw/core@0.18.5
  - @nextclaw/channel-extension-feishu@0.2.42
  - @nextclaw/channel-extension-weixin@0.2.42
  - @nextclaw/ncp-agent-runtime@0.4.27
  - @nextclaw/ncp-agent-runtime-next@0.1.29
  - @nextclaw/ncp-mcp@0.2.55
  - @nextclaw/ncp-toolkit@0.6.28
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.27
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.55
  - @nextclaw/shared@0.8.4
  - @nextclaw/mcp@0.3.55
  - @nextclaw/runtime@0.4.54
  - @nextclaw/app-runtime@0.16.11

## 0.19.0

### Minor Changes

- f7b646a: Add a personal workspace with separate conversations, an attention inbox, month/week/day calendar, project tasks, notes, and tabbed files. Notes and Agent-created artifacts share the same files, with version checks and draft-preserving save recovery.

  Unify menus, dialogs, navigation, and action feedback across desktop and mobile. New conversations are created only when the first message is sent. Add a public session deletion operation so deleting a hosted conversation also removes its underlying Agent journal.

  Keep long conversation titles within the toolbar without hiding actions, and constrain long item names across overview cards, task lists, inbox, and notes on narrow screens.

  Correct file-tree keyboard navigation at root and empty-folder boundaries, preserve a keyboard entry after deleting a node, and reveal the active tab when many files are open.

  Restore the chat workspace selection after refresh, preserve close and selection intent during slow reads, and show recoverable file errors inside the workspace.

  Keep missing conversation links identifiable, return a not-found response for deleted history, and avoid silently switching to another conversation.

  Prevent mobile navigation drawers from opening icon tooltips on automatic focus, while preserving keyboard focus and Escape behavior.

  Improve shared Markdown reading in chat, inbox, and file previews with code highlighting and copying, math, Mermaid diagrams, safe image fallback, and consistent small-screen layout.

## 0.18.5

### Patch Changes

- 4fe335f: Prevent large session histories from exhausting runtime memory by loading current message projections first and streaming journal recovery with bounded memory.
- 19cfea0: Render YAML folded and literal block scalar descriptions correctly in Agent Skill catalogs.

  Add `nextclaw projects register <directory>` with optional `--name` so existing non-empty project directories can be registered without modifying their contents.

- 1943c9f: Use readable session IDs in conversation links and return ready-to-use resource URIs from conversation tools. Restore historical conversation links and saved views, and preserve documentation query parameters and section anchors.

  Bound stalled local API and resource-content requests so resource views can show an error and offer a retry instead of loading indefinitely.

  Connect text selections in global object and file previews to the chat composer, retaining their source and hiding unavailable selection actions.

  Keep the floating Add to chat button opaque on hover so underlying text does not show through.

  Open object resource links with their native agent, scheduled-task, project, work-item, application, connection and inbox views. Reuse domain detail components and operations across management lists and chat links instead of displaying generated Markdown descriptions.

- Updated dependencies [a35f153]
- Updated dependencies [19cfea0]
- Updated dependencies [1943c9f]
  - @nextclaw/shared@0.8.3
  - @nextclaw/core@0.18.4
  - @nextclaw/app-runtime@0.16.10
  - @nextclaw/mcp@0.3.54
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.54
  - @nextclaw/runtime@0.4.53
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.26
  - @nextclaw/channel-extension-feishu@0.2.41
  - @nextclaw/channel-extension-weixin@0.2.41
  - @nextclaw/ncp-mcp@0.2.54

## 0.18.4

### Patch Changes

- 0510b0e: Reduce Markdown document properties spacing and text size so front matter leaves more room for document content.

  Animate document properties expansion and collapse using the shared interruptible transition, with reduced-motion support.

  Support animated GitHub-style details/summary sections in chat and Markdown file previews, including nested sections and initial open state. Briefly document this capability in the agent reply-format prompt.

  Tell agents that Markdown supports inline and block LaTeX formulas without expanding the reply-format prompt budget.

- f0f6a4e: Start automatic conversation-title generation as soon as a user message is durably received, using that turn's selected model in parallel with the main reply. Preserve manual names and discard stale title results when a newer user input arrives.
- f76145b: Append fresh time and timezone context at the end of each native model request, including retries, without saving it in conversation history or rewriting the stable message prefix.

## 0.18.3

### Patch Changes

- a55c335: Expose the current installation and storage layout through structured status, teach native Agents to query current self-management facts instead of repeating defaults, and consolidate duplicate identity/runtime/session prompt blocks into one current-self projection.
- 7bab66f: 修复新会话完成回复后仍保留首条消息截取标题的问题。自动标题使用该轮回复的模型，问候等简单对话也会生成会话性质标题；运行状态更新不再误把临时标题标为手动命名，并继续保护用户手动修改的名称。
- Updated dependencies [a55c335]
- Updated dependencies [22d2266]
  - @nextclaw/core@0.18.3
  - @nextclaw/mcp@0.3.53
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.53
  - @nextclaw/runtime@0.4.52
  - @nextclaw/ncp-mcp@0.2.53

## 0.18.2

### Patch Changes

- dddc3b9: Send stable NextClaw session and request correlation headers to OpenCode Zen so free-trial models such as `big-pickle` continue to work without manual provider headers.
- Updated dependencies [dddc3b9]
  - @nextclaw/ncp@0.11.2
  - @nextclaw/ncp-agent-runtime@0.4.26
  - @nextclaw/ncp-agent-runtime-next@0.1.28
  - @nextclaw/core@0.18.2
  - @nextclaw/runtime@0.4.51
  - @nextclaw/channel-extension-feishu@0.2.40
  - @nextclaw/channel-extension-weixin@0.2.40
  - @nextclaw/ncp-mcp@0.2.52
  - @nextclaw/ncp-toolkit@0.6.27
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.25
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.52
  - @nextclaw/shared@0.8.2
  - @nextclaw/mcp@0.3.52
  - @nextclaw/app-runtime@0.16.9

## 0.18.1

### Patch Changes

- 19c4127: Resolve `show_panel_app` App IDs to their enabled primary Panel before emitting a display request, and return `PANEL_APP_NOT_FOUND` for unknown or inactive targets.
- 4e85e9f: Stop asking the AI to emit reply-control tags and prevent legacy reply tags from leaking into streamed channel messages, including Weixin and Feishu.
- d355951: Continue eligible sessions after a controlled restart of a NextClaw systemd service, while keeping ordinary supervisor starts and crashes ineligible for automatic recovery.

  Expose the version reported by the process serving the local API through `nextclaw status`, so operators can distinguish the running runtime from the CLI or bundle pointer version.

- Updated dependencies [19c4127]
- Updated dependencies [4e85e9f]
- Updated dependencies [d355951]
  - @nextclaw/core@0.18.1
  - @nextclaw/ncp@0.11.1
  - @nextclaw/ncp-toolkit@0.6.26
  - @nextclaw/mcp@0.3.51
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.51
  - @nextclaw/runtime@0.4.50
  - @nextclaw/channel-extension-feishu@0.2.39
  - @nextclaw/channel-extension-weixin@0.2.39
  - @nextclaw/ncp-agent-runtime@0.4.25
  - @nextclaw/ncp-agent-runtime-next@0.1.27
  - @nextclaw/ncp-mcp@0.2.51
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.24
  - @nextclaw/shared@0.8.1
  - @nextclaw/app-runtime@0.16.8

## 0.18.0

### Minor Changes

- 67f6035: Open existing conversations in a floating window or the global right sidebar, sharing the same conversation component and session draft. Streamline the mobile conversation list with a compact header, on-demand search and touch-accessible actions. Keep message footers compact in narrow containers, with execution information available in message details.

  Generate concise conversation titles from the actual topic after a completed reply, preserving manual names. Open the new-conversation screen directly from the plus button and choose the runtime there. Compact completion notifications into two lines with adjacent open and dismiss actions.

  <!-- release-note-image: zh-CN | images/screenshots/nextclaw-mobile-chat-list-cn.png | NextClaw 移动端会话列表 -->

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
- Updated dependencies [ff217d4]
- Updated dependencies [4b3d27d]
  - @nextclaw/core@0.18.0
  - @nextclaw/shared@0.8.0
  - @nextclaw/mcp@0.3.50
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.50
  - @nextclaw/runtime@0.4.49
  - @nextclaw/app-runtime@0.16.7
  - @nextclaw/ncp-mcp@0.2.50
  - @nextclaw/channel-extension-feishu@0.2.38
  - @nextclaw/channel-extension-weixin@0.2.38

## 0.17.3

### Patch Changes

- 94153d9: Expose memory search and retrieval schemas directly to native models so mandatory recall no longer needs a preliminary `tool_schema` call.

## 0.17.2

### Patch Changes

- Updated dependencies [643949e]
  - @nextclaw/shared@0.7.0
  - @nextclaw/app-runtime@0.16.6
  - @nextclaw/core@0.17.22
  - @nextclaw/mcp@0.3.49
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.49
  - @nextclaw/runtime@0.4.48
  - @nextclaw/channel-extension-feishu@0.2.37
  - @nextclaw/channel-extension-weixin@0.2.37
  - @nextclaw/ncp-mcp@0.2.49

## 0.17.1

### Patch Changes

- Updated dependencies
- Updated dependencies [4ed8b89]
  - @nextclaw/core@0.17.21
  - @nextclaw/shared@0.6.0
  - @nextclaw/mcp@0.3.48
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.48
  - @nextclaw/runtime@0.4.47
  - @nextclaw/app-runtime@0.16.5
  - @nextclaw/ncp-mcp@0.2.48
  - @nextclaw/channel-extension-feishu@0.2.36
  - @nextclaw/channel-extension-weixin@0.2.36

## 0.17.0

### Minor Changes

- ecf3f81: Add a generic request-scoped model input tail that is budgeted and sent to the current model call without being persisted in conversation history.

### Patch Changes

- Updated dependencies [ecf3f81]
  - @nextclaw/ncp@0.11.0
  - @nextclaw/channel-extension-feishu@0.2.35
  - @nextclaw/channel-extension-weixin@0.2.35
  - @nextclaw/ncp-agent-runtime@0.4.24
  - @nextclaw/ncp-agent-runtime-next@0.1.26
  - @nextclaw/ncp-mcp@0.2.47
  - @nextclaw/ncp-toolkit@0.6.25
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.23
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.47
  - @nextclaw/shared@0.5.2
  - @nextclaw/app-runtime@0.16.4
  - @nextclaw/core@0.17.20
  - @nextclaw/mcp@0.3.47
  - @nextclaw/runtime@0.4.46

## 0.16.1

### Patch Changes

- 5b2a035: Add CLI commands to manage model providers, discover and configure models, test connections, authorize supported providers, select the default model, and configure web search. AI self-management now prefers these commands over direct configuration edits. Existing configuration tools remain available for uncovered settings and explicit recovery.
- f09ef09: 保留连续工具调用的历史顺序，减少多步任务中的重复输入与缓存失效；修复公共 Harness 模型流式调用无法正常执行的问题。

  精简重复的会话参数和消息交付说明，将 inline 展示细则改为使用前读取，保留能力触发、关键约束及完整展示协议。

  保持会话搜索工具声明稳定，未就绪时明确返回索引状态。修复压缩保留最后一轮回复时恢复整段旧工具历史的问题，并校正后续轮次边界。

  原生模型保留工具名称与用途声明，将较大的非基础工具参数改为通过 tool_schema 按需查询；执行时继续使用完整参数校验，减少不使用工具的持续输入开销。

- f6f78a5: 显著提升会话列表和大型会话消息的加载速度。会话摘要现在直接复用索引数据，实时状态更新不再反复刷新整页列表；同时避免驻留事件流被死信阻塞后持续重写大型队列文件、占满 CPU。
- e12f7d3: 修复多轮工具调用的回复在刷新后出现重复工具消息和持续等待动画的问题，保留完整回复与工具结果，并重建旧版本的会话历史缓存。
- Updated dependencies [a9fcbd9]
- Updated dependencies [5b2a035]
- Updated dependencies [f09ef09]
- Updated dependencies [e12f7d3]
  - @nextclaw/ncp-toolkit@0.6.24
  - @nextclaw/core@0.17.19
  - @nextclaw/ncp-agent-runtime@0.4.23
  - @nextclaw/ncp-agent-runtime-next@0.1.25
  - @nextclaw/channel-extension-feishu@0.2.34
  - @nextclaw/channel-extension-weixin@0.2.34
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.46
  - @nextclaw/mcp@0.3.46
  - @nextclaw/runtime@0.4.45
  - @nextclaw/ncp-mcp@0.2.46

## 0.16.0

### Minor Changes

- db88c76: 完全移除旧项目 Marker 与项目观测机制。Projects 不再读取 `.nextclaw/project.yaml`、扫描项目文件或全部历史会话，也不再提供 observation API 与 `nextclaw projects observe`；历史配置不会再产生 Marker 或未知字段诊断。

  项目材料改为零配置的单一来源：产物只展示 Project Work 工作项显式关联的文件，支持去重、分页与搜索；Skills 固定读取 `.agents/skills`；工作约定固定读取项目根目录 `AGENTS.md`。

  同时简化项目工作项列表与看板的状态分组，移除外层卡片边框和底色，只保留工作项自身的边界与轻量分组标题。

### Patch Changes

- 236ce18: 缩短历史会话较多时的启动等待时间，避免版本号旁的连接状态长期停留在转圈；异常中断的会话仍会在重启后正确恢复。
- b51f599: 修复正常 AI 回复在说明 `<noreply/>` 静默标记时被整条隐藏的问题。现在只有完整可见正文严格匹配该标记时才会静默，消息列表、回复策略与继续运行锚点使用一致语义。
- cb1a9bd: 将项目注册与项目工作项统一存入同一个 SQLite 数据库，并在首次使用时自动、事务化迁移旧 `projects.json`，避免服务启动期间项目列表因旧格式而加载失败。
- Updated dependencies [b51f599]
- Updated dependencies [db88c76]
  - @nextclaw/shared@0.5.1
  - @nextclaw/core@0.17.18
  - @nextclaw/app-runtime@0.16.3
  - @nextclaw/mcp@0.3.45
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.45
  - @nextclaw/runtime@0.4.44
  - @nextclaw/channel-extension-feishu@0.2.33
  - @nextclaw/channel-extension-weixin@0.2.33
  - @nextclaw/ncp-mcp@0.2.45

## 0.15.2

### Patch Changes

- 25a59ef: 新增安全的项目移除能力：用户可在项目页面确认影响后将项目从列表移除，或通过要求精确项目 ID 确认的 CLI 执行同一操作；本地目录、历史会话和 Project Work 保持不变，重新添加同一目录会恢复原项目。
- 7b960b9: 恢复项目概览中同等重要的当前工作与最近产物双区域，并为 UI、API、Agent Tool 和 CLI 增加按状态分组的有界工作项游标分页。
- Updated dependencies [6f69aba]
- Updated dependencies
- Updated dependencies [04cb0a3]
  - @nextclaw/app-runtime@0.16.2
  - @nextclaw/core@0.17.17
  - @nextclaw/mcp@0.3.44
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.44
  - @nextclaw/runtime@0.4.43
  - @nextclaw/ncp-mcp@0.2.44

## 0.15.1

### Patch Changes

- 1bac8be: Restore Windows Desktop conversations after upgrading from older releases by shipping the SQL.js compatibility asset required by legacy launchers and reconciling durable session journals with the SQLite conversation catalog on startup.

## 0.15.0

### Minor Changes

- 3cd57bf: 新增由 NextClaw 独立持久化的项目工作项：支持自定义状态、完整状态变化历史、关注标记、软删除恢复和项目内产物关联，不再依赖扫描会话历史或向项目目录写入追踪文件。

  项目内会话会按条件获得工作项工具；CLI 提供同一套 CRUD、状态与产物入口并强制指定项目 ID。项目主页的概览、列表和看板会响应实时变更，所有工作项统一在右侧详情抽屉中打开，同时保留原有产物、Skills、工作约定与项目会话能力。

- 86d3479: 新增 Projects 项目主页：通过项目配置、项目文件、会话 Marker 和项目 Skills 展示可追溯的工作项、产物、上下文、AI 运行状态、待关注事项与诊断。已有项目会话与旧版观测快照会保持可读。

  新增 `client.projects.getObservation()`、`GET /api/projects/:projectId/observation` 和 `nextclaw projects observe`，三条入口复用同一份 Kernel 快照合同。项目 setup 经用户确认后会建立 `.nextclaw/project.yaml`、根 `AGENTS.md` 与项目内工作追踪 Skill；后续 AI 在每个工作节点开始前输出紧凑 Marker，项目页会在流式输出期间更新。不会新增项目任务数据库、特殊会话类型或运行时 Skill 注入。

### Patch Changes

- 7518fc6: 修复 Desktop 0.47.0 中会话事件写入 SQLite 目录时因多余命名参数持续失败的问题。消息发送后的 journal、会话摘要和列表投影会重新保持一致，并新增真实 SQLite 回归测试阻止同类伪成功进入发布。
- 50f2129: 为 WASI 应用补齐用户目录授权闭环。用户现在可以在应用页面或 CLI 中查看声明的目录权限，选择运行主机上的文件夹，以只读或读写方式授权，并随时替换或撤销；授权变化会立即淘汰旧的 Runtime 挂载。
- Updated dependencies [3cd57bf]
- Updated dependencies [862dbf2]
- Updated dependencies [50f2129]
- Updated dependencies [3c17608]
  - @nextclaw/shared@0.5.0
  - @nextclaw/core@0.17.16
  - @nextclaw/ncp-agent-runtime@0.4.22
  - @nextclaw/app-runtime@0.16.1
  - @nextclaw/mcp@0.3.43
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.43
  - @nextclaw/runtime@0.4.42
  - @nextclaw/ncp-agent-runtime-next@0.1.24
  - @nextclaw/ncp-toolkit@0.6.23
  - @nextclaw/channel-extension-feishu@0.2.32
  - @nextclaw/channel-extension-weixin@0.2.32
  - @nextclaw/ncp-mcp@0.2.43

## 0.15.0-beta.1

### Minor Changes

- 3cd57bf: 新增由 NextClaw 独立持久化的项目工作项：支持自定义状态、完整状态变化历史、关注标记、软删除恢复和项目内产物关联，不再依赖扫描会话历史或向项目目录写入追踪文件。

  项目内会话会按条件获得工作项工具；CLI 提供同一套 CRUD、状态与产物入口并强制指定项目 ID。项目主页的概览、列表和看板会响应实时变更，所有工作项统一在右侧详情抽屉中打开，同时保留原有产物、Skills、工作约定与项目会话能力。

### Patch Changes

- 50f2129: 为 WASI 应用补齐用户目录授权闭环。用户现在可以在应用页面或 CLI 中查看声明的目录权限，选择运行主机上的文件夹，以只读或读写方式授权，并随时替换或撤销；授权变化会立即淘汰旧的 Runtime 挂载。
- Updated dependencies [3cd57bf]
- Updated dependencies [50f2129]
- Updated dependencies [3c17608]
  - @nextclaw/shared@0.5.0-beta.0
  - @nextclaw/app-runtime@0.16.1-beta.0
  - @nextclaw/core@0.17.16-beta.1
  - @nextclaw/mcp@0.3.43-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.43-beta.1
  - @nextclaw/runtime@0.4.42-beta.1
  - @nextclaw/channel-extension-feishu@0.2.32-beta.0
  - @nextclaw/channel-extension-weixin@0.2.32-beta.0
  - @nextclaw/ncp-mcp@0.2.43-beta.1

## 0.15.0-beta.0

### Minor Changes

- 86d3479: 新增 Projects 项目主页：通过项目配置、项目文件、会话 Marker 和项目 Skills 展示可追溯的工作项、产物、上下文、AI 运行状态、待关注事项与诊断。已有项目会话与旧版观测快照会保持可读。

  新增 `client.projects.getObservation()`、`GET /api/projects/:projectId/observation` 和 `nextclaw projects observe`，三条入口复用同一份 Kernel 快照合同。项目 setup 经用户确认后会建立 `.nextclaw/project.yaml`、根 `AGENTS.md` 与项目内工作追踪 Skill；后续 AI 在每个工作节点开始前输出紧凑 Marker，项目页会在流式输出期间更新。不会新增项目任务数据库、特殊会话类型或运行时 Skill 注入。

### Patch Changes

- Updated dependencies
  - @nextclaw/core@0.17.16-beta.0
  - @nextclaw/ncp-agent-runtime@0.4.22-beta.0
  - @nextclaw/mcp@0.3.43-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.43-beta.0
  - @nextclaw/runtime@0.4.42-beta.0
  - @nextclaw/ncp-agent-runtime-next@0.1.24-beta.0
  - @nextclaw/ncp-toolkit@0.6.23
  - @nextclaw/ncp-mcp@0.2.43-beta.0

## 0.14.0

### Minor Changes

- f38b756: Complete the Portable Capability Runtime with host-mediated files, secrets, networking, SQLite, jobs, streaming, resident events, AI and Agent slots, versioned providers, shared Panel/Agent/CLI invocation, and a current-evidence acceptance contract. Add end-to-end developer commands, real reference apps, cross-platform release gates, and user/developer documentation.

### Patch Changes

- Updated dependencies
- Updated dependencies [f38b756]
  - @nextclaw/core@0.17.15
  - @nextclaw/app-runtime@0.16.0
  - @nextclaw/mcp@0.3.42
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.42
  - @nextclaw/runtime@0.4.41
  - @nextclaw/ncp-mcp@0.2.42

## 0.13.0

### Minor Changes

- 99a2f2c: 将 WASM Service App 的共享执行器切换为嵌入式 Spin Runtime Factors，同时保持现有 `.napp`、WIT、Service Action 与 runner 协议不变。

  新增外部依赖就绪状态：默认 App 仍为自包含并可直接启用；显式声明额外 capability 或 resource 的 App 会在 API、CLI 和界面中显示缺失要求，并在依赖未满足时阻止误启用。

  新增独立 Provider App 与资源绑定闭环：Provider 可声明版本化 capability，Consumer 可通过 API、CLI 或 Agent 检查、绑定、验证和解绑；绑定只保存非敏感 Provider 引用，并通过 runner allowlist 执行受控跨 App 调用。

### Patch Changes

- 9180398: 补齐 Rust WASI Component App 的创建、诊断、构建、校验、测试、调试、打包、安装与运行闭环，并为组件失败提供稳定错误码和运行观测信息。

  同时使 NPM 安装在受支持的 Node.js 20 与 22+ 环境中都能直接使用 SQLite：Node.js 20 自动使用随包提供的 WASM SQLite 实现，无需本机编译原生依赖。

- Updated dependencies [9180398]
  - @nextclaw/app-runtime@0.15.0

## 0.12.3

### Patch Changes

- 9377757: 修复子 Agent 的运行、等待和通知语义：`sessions_spawn` 现在默认立即启动且不阻塞父 Agent，`notify` 只控制完成通知，`wait` 独立控制同步等待；仅创建空会话改为显式 `start=false`。异步任务结束后，原工具结果会可靠更新并在冷重启后保持终态。
- Updated dependencies [9377757]
  - @nextclaw/core@0.17.14
  - @nextclaw/mcp@0.3.41
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.41
  - @nextclaw/runtime@0.4.40
  - @nextclaw/ncp-mcp@0.2.41

## 0.12.2

### Patch Changes

- 51fac6a: 修复旧实例在第 20 次工具调用后突然中止 Agent 任务的问题：废弃并移除可配置的工具调用上限，旧配置文件中的相关值不再参与运行；NextClaw native runtime 统一使用固定的 1000 次工具调用安全预算，设置页、Agent 详情和 API 也不再暴露该配置。
- Updated dependencies [51fac6a]
  - @nextclaw/core@0.17.13
  - @nextclaw/ncp-agent-runtime-next@0.1.23
  - @nextclaw/mcp@0.3.40
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.40
  - @nextclaw/runtime@0.4.39
  - @nextclaw/ncp-mcp@0.2.40

## 0.12.1

### Patch Changes

- 60febb5: 修复 NPM 安装缺少当前平台 Portable Runtime runner 时无法自愈的问题；Linux runner 改为静态链接，并确保 runner 启动失败不会带崩 NextClaw 主服务。升级 SQLite 原生依赖并恢复真实安装脚本验证，覆盖 Node 26 安装。发布流程会在 macOS、Linux 与 Windows 上验证真实应用启用、持久组件启动和 Action 调用。
- Updated dependencies [60febb5]
  - @nextclaw/shared@0.4.30
  - @nextclaw/app-runtime@0.14.1
  - @nextclaw/core@0.17.12
  - @nextclaw/mcp@0.3.39
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.39
  - @nextclaw/runtime@0.4.38
  - @nextclaw/channel-extension-feishu@0.2.31
  - @nextclaw/channel-extension-weixin@0.2.31
  - @nextclaw/ncp-mcp@0.2.39

## 0.12.0

### Minor Changes

- 4066c41: 新增 Rust-first Portable Runtime 产品基础：NextClaw 现在可以从产品资源启动共享 Wasmtime runner，在现有 App Package、Panel App 与 Service Action 体系内运行 Rust/WASM Component，不需要手工配置开发者 runner 路径。

  内置「日常小工具箱」提供今日清单、灵感便签、专注小钟和联系人整理四个真实场景，覆盖持久数据、Resident 后台事件、Provider/Consumer 组合、Panel 授权与 Agent Tool 复用。runner 超时或异常退出后会按依赖顺序恢复持久组件，并保留宿主管理的数据。

  应用安装失败时会清理新建的不可变版本目录，避免发布者或实例校验失败阻塞后续合法安装。`nextclaw app check/dev/call` 已复用同一 Runtime 支持 Portable Service，构建合同和 CI 覆盖 macOS arm64、Linux x64 与 Windows x64，并保留 macOS x64、Linux arm64 目标映射；平台 runner 资源使用原子替换，热构建不会覆盖正在执行的二进制。Secret、Blob、长任务、流式能力和生产级资源隔离仍在整体产品计划中保持为未关闭项。

### Patch Changes

- Updated dependencies [4066c41]
  - @nextclaw/app-runtime@0.14.0

## 0.11.0

### Minor Changes

- f80df69: 新增统一的桌面应用授权与操作链路。NextClaw AI 现在可以在受限 `node_repl` 中使用私有 `desktop` SDK，在用户按 Agent 和目标应用授权后读取有界界面、点击、写入文本或发送常用按键；设置中可检查 macOS 辅助功能状态、查看并撤销 Agent 与 Extension 的应用访问许可。

  新增微信桌面观察 Extension，可把当前微信窗口的可见内容作为会话上下文，并通过持续关注关系将新出现的可见消息送回原会话。桌面 SDK 不按“发送”或“确认”等控件文案另设产品级阻断；系统权限、用户 grant、目标窗口绑定和审计仍然有效。

  Panel App 与 Service App 现在复用同一授权存储和撤销语义：启用、禁用、卸载或失败恢复时，会一并保持或恢复关联的面板状态、桥接会话与服务动作授权，避免包生命周期留下失效或越权的调用路径。

  平台支持由统一 feature-controls 合同提供；当前运行环境不支持桌面自动化时，不显示桌面操作设置入口。

### Patch Changes

- Updated dependencies
- Updated dependencies [882b6e0]
  - @nextclaw/core@0.17.11
  - @nextclaw/app-runtime@0.13.3
  - @nextclaw/shared@0.4.29
  - @nextclaw/mcp@0.3.38
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.38
  - @nextclaw/runtime@0.4.37
  - @nextclaw/channel-extension-feishu@0.2.30
  - @nextclaw/channel-extension-weixin@0.2.30
  - @nextclaw/ncp-mcp@0.2.38

## 0.10.3

### Patch Changes

- 2d292fa: 修复会话搜索索引重复全目录扫描和并发写入造成的全局卡顿；会话列表改为 SQLite 页码分页、后端搜索排序与滚动前预取，在大量会话与重工具调用历史并存时仍能快速出现，并可继续访问全部会话、历史和工具详情。
- a5a03e5: Prevent one unavailable App package from breaking the Apps list, and show its diagnostic while other Apps remain available.
- 7d2b9f8: 修复长时间运行的 Agent 任务可能异常消耗额度的问题：共享同一数据目录的进程不再重复执行同一会话或定时任务，工具调用次数现在严格遵守 Agent 配置上限，上下文压缩也按真实模型输入估算而不再重复计算工具结果。
- Updated dependencies [2d292fa]
- Updated dependencies [c0523dc]
- Updated dependencies [7d2b9f8]
  - @nextclaw/core@0.17.10
  - @nextclaw/ncp-agent-runtime-next@0.1.22
  - @nextclaw/mcp@0.3.37
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.37
  - @nextclaw/runtime@0.4.36
  - @nextclaw/ncp-mcp@0.2.37

## 0.10.2

### Patch Changes

- 8716fb9: 统一运行中直接插话与排队后插话的状态迁移、消息展示和运行原数据，避免直接插话被误显示为普通消息，或完成后缺少“更多操作”入口。
- Updated dependencies [667c4fd]
  - @nextclaw/core@0.17.9
  - @nextclaw/mcp@0.3.36
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.36
  - @nextclaw/runtime@0.4.35
  - @nextclaw/ncp-mcp@0.2.36

## 0.10.1

### Patch Changes

- af85fa6: 修复继承父会话上下文的子会话连续性：子会话会继续使用父会话选择的模型，并且不会把父会话的历史上下文压缩记录重复展示在自己的消息流中。
- 50f064c: Prevent child sessions from creating additional sessions. Top-level sessions keep one-level delegation, while child sessions no longer receive session creation tools and nested creation is rejected before persistence.
- 50f064c: 为所有模型运行记录可查询的触发证据，包括发起者、来源渠道、触发与运行模型、关联会话、消息、请求和工具调用；消息的“更多操作”现在统一提供这些详情。后台完成通知只由人类直接发起的运行触发，代理委派、定时任务、观察和系统运行保持静默。
- 6e57449: 修复长会话中 AI 正在运行时继续发送消息可能需要等待数秒才能完成排队确认的问题：排队准入改为读取轻量会话摘要，不再读取、复制或回放完整会话历史。
- Updated dependencies [50f064c]
- Updated dependencies [9ee3a68]
  - @nextclaw/ncp@0.10.0
  - @nextclaw/ncp-toolkit@0.6.23
  - @nextclaw/shared@0.4.28
  - @nextclaw/core@0.17.8
  - @nextclaw/channel-extension-feishu@0.2.29
  - @nextclaw/channel-extension-weixin@0.2.29
  - @nextclaw/ncp-agent-runtime@0.4.21
  - @nextclaw/ncp-agent-runtime-next@0.1.21
  - @nextclaw/ncp-mcp@0.2.35
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.22
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.35
  - @nextclaw/mcp@0.3.35
  - @nextclaw/runtime@0.4.34

## 0.10.0

### Minor Changes

- 2c7ce8c: 新增持久化的 Agent Observation 能力：Agent 可绑定持续刷新的 Context、订阅带过滤与预算的事件源，并通过现有 started/queued/steered 输入链路可靠接收事件。Context 会作为低权限数据固定追加到模型输入尾部，订阅关系、cursor 与待投递事件可在重启后恢复，重复投递由幂等合同拦截。

### Patch Changes

- 5f68b2f: Recover context compaction from truncated or structurally incomplete summaries with a priority-prefix protocol, bounded shrinking retries, and a deterministic recent-context fallback. Derive the provider output budget from the install target and honor DeepSeek's explicit thinking-disable control during compaction.

  <!-- release-note-blog: docs/blog-drafts/2026-08-22-context-compaction-without-dead-ends.blog-draft.md -->

- 41cb756: 降低空用户会话的固有上下文占用：技能目录改为保留完整描述的紧凑分组格式，工具目录不再与工具 schema 重复，回复格式合同去除重复表述，从而减少过早触发上下文压缩的概率。
- ec60bc1: 新增全局 Extension 管理入口、会话级持续关注管理，以及会话时间线中的可见外部事件卡片。事件消息使用通用的 `observation.event` 标识，不绑定具体产品或协议品牌。
- 70dd515: Add the experimental `@nextclaw/harness` SDK with Agent, Session, Run, and Contribution APIs; expose lifecycle-scoped tools, context, model providers, runtimes, and MCP capabilities; and add the non-interactive `nextclaw exec` command for headless tasks.
- 3817714: 将会话摘要目录迁移到 SQLite，兼容并重建旧 journal、metadata 和 JSON 索引，避免多个 runtime 刷新后会话从列表中消失。
- f9c6477: 修复会话历史可靠性问题：保留历史 replay、projection 恢复和压缩消息视图的修复，不再用 journal 目录级 writer ownership 阻止同一 `NEXTCLAW_HOME` 下的第二个 runtime 或新会话启动。
- 83c0628: Keep session history readable when Windows temporarily locks message projection files, retrying transient cache commits and recovering automatically.
- Updated dependencies [2c7ce8c]
- Updated dependencies [5b07b81]
- Updated dependencies [eeac1f6]
- Updated dependencies [5f68b2f]
- Updated dependencies [41cb756]
- Updated dependencies [037d93e]
- Updated dependencies [eabdf41]
- Updated dependencies [ec60bc1]
- Updated dependencies [70dd515]
- Updated dependencies [f9c6477]
  - @nextclaw/ncp@0.9.0
  - @nextclaw/ncp-agent-runtime-next@0.1.20
  - @nextclaw/core@0.17.7
  - @nextclaw/runtime@0.4.33
  - @nextclaw/shared@0.4.27
  - @nextclaw/app-runtime@0.13.2
  - @nextclaw/channel-extension-feishu@0.2.28
  - @nextclaw/channel-extension-weixin@0.2.28
  - @nextclaw/ncp-agent-runtime@0.4.20
  - @nextclaw/ncp-mcp@0.2.34
  - @nextclaw/ncp-toolkit@0.6.22
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.21
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.34
  - @nextclaw/mcp@0.3.34

## 0.10.0-beta.0

### Minor Changes

- 2c7ce8c: 新增持久化的 Agent Observation 能力：Agent 可绑定持续刷新的 Context、订阅带过滤与预算的事件源，并通过现有 started/queued/steered 输入链路可靠接收事件。Context 会作为低权限数据固定追加到模型输入尾部，订阅关系、cursor 与待投递事件可在重启后恢复，重复投递由幂等合同拦截。

### Patch Changes

- 5f68b2f: Recover context compaction from truncated or structurally incomplete summaries with a priority-prefix protocol, bounded shrinking retries, and a deterministic recent-context fallback. Derive the provider output budget from the install target and honor DeepSeek's explicit thinking-disable control during compaction.

  <!-- release-note-blog: docs/blog-drafts/2026-08-22-context-compaction-without-dead-ends.blog-draft.md -->

- 41cb756: 降低空用户会话的固有上下文占用：技能目录改为保留完整描述的紧凑分组格式，工具目录不再与工具 schema 重复，回复格式合同去除重复表述，从而减少过早触发上下文压缩的概率。
- ec60bc1: 新增全局 Extension 管理入口、会话级持续关注管理，以及会话时间线中的可见外部事件卡片。事件消息使用通用的 `observation.event` 标识，不绑定具体产品或协议品牌。
- 70dd515: Add the experimental `@nextclaw/harness` SDK with Agent, Session, Run, and Contribution APIs; expose lifecycle-scoped tools, context, model providers, runtimes, and MCP capabilities; and add the non-interactive `nextclaw exec` command for headless tasks.
- 3817714: 将会话摘要目录迁移到 SQLite，兼容并重建旧 journal、metadata 和 JSON 索引，避免多个 runtime 刷新后会话从列表中消失。
- f9c6477: 修复会话历史可靠性问题：保留历史 replay、projection 恢复和压缩消息视图的修复，不再用 journal 目录级 writer ownership 阻止同一 `NEXTCLAW_HOME` 下的第二个 runtime 或新会话启动。
- 83c0628: Keep session history readable when Windows temporarily locks message projection files, retrying transient cache commits and recovering automatically.
- Updated dependencies [2c7ce8c]
- Updated dependencies [5b07b81]
- Updated dependencies [eeac1f6]
- Updated dependencies [5f68b2f]
- Updated dependencies [41cb756]
- Updated dependencies [037d93e]
- Updated dependencies [ec60bc1]
- Updated dependencies [70dd515]
- Updated dependencies [f9c6477]
  - @nextclaw/ncp@0.9.0-beta.0
  - @nextclaw/ncp-agent-runtime-next@0.1.20-beta.0
  - @nextclaw/core@0.17.7-beta.0
  - @nextclaw/runtime@0.4.33-beta.0
  - @nextclaw/shared@0.4.27-beta.0
  - @nextclaw/app-runtime@0.13.2-beta.0
  - @nextclaw/channel-extension-feishu@0.2.28-beta.0
  - @nextclaw/channel-extension-weixin@0.2.28-beta.0
  - @nextclaw/ncp-agent-runtime@0.4.20-beta.0
  - @nextclaw/ncp-mcp@0.2.34-beta.0
  - @nextclaw/ncp-toolkit@0.6.22-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.21-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.34-beta.0
  - @nextclaw/mcp@0.3.34-beta.0

## 0.9.2

### Patch Changes

- 9816eaf: Fix Windows Desktop Service App requests so packaged runtimes retain classified errors across package boundaries, and verify Favorites and Calendar actions in the real packaged desktop runtime.

## 0.9.1

### Patch Changes

- 3e6da7e: 应用市场现在使用 NextClaw 提供的真实宿主 target 判断兼容性：不支持当前设备的应用会被明确标注并禁用安装，同时仍可查看详情；历史安装失败不再跨页面刷新持续显示为错误和“重试”。
- 6587602: 新增默认关闭的产品活跃统计与隐私设置：未登录安装使用随机匿名标识，登录后按账号归并，并可将团队和 QA 测试流量从外部 DAU、WAU、MAU 中分开。
- 0f0753a: 修复桌面端 Service App 启动：声明 `node` 或 `node.exe` 的应用现在统一使用 NextClaw 宿主内置 Node，不再要求 Windows、macOS 或 Linux 额外安装系统 Node；运行失败也会返回结构化错误。
- 7cc703c: 新增会话插话能力：AI 运行中普通发送继续自动排队，使用 Command/Ctrl + Enter 可在下一安全步骤插入完整消息；排队内容也可直接转为插话，并以独立用户消息和后续 AI 消息呈现在会话中。排队区域会保留并展示图片缩略图和文件摘要，编辑时仍可完整恢复富内容。
- Updated dependencies [6587602]
- Updated dependencies [0f0753a]
- Updated dependencies [7cc703c]
  - @nextclaw/core@0.17.6
  - @nextclaw/ncp@0.8.1
  - @nextclaw/ncp-toolkit@0.6.21
  - @nextclaw/ncp-agent-runtime-next@0.1.19
  - @nextclaw/mcp@0.3.33
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.33
  - @nextclaw/runtime@0.4.32
  - @nextclaw/channel-extension-feishu@0.2.27
  - @nextclaw/channel-extension-weixin@0.2.27
  - @nextclaw/ncp-agent-runtime@0.4.19
  - @nextclaw/ncp-mcp@0.2.33
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.20
  - @nextclaw/shared@0.4.26

## 0.9.0

### Minor Changes

- c19ae8f: 大工具调用历史会话改为按预算分级加载：首屏显示真实工具调用数量和类型，只有展开处理过程时才按消息读取完整参数与结果，并对超大工具组分批展示。历史分页与会话摘要改走有界投影读模型，避免打开会话时扫描完整 journal；会话列表先限量并限制 metadata 读取并发，减少首屏请求之间的 I/O 争用。

  <!-- release-note-blog: docs/blog-drafts/2026-08-20-heavy-tool-call-session-performance.blog-draft.md -->

### Patch Changes

- e8d725a: 支持用户从 Panel Apps 列表或运行中 App 的更多菜单手动添加主侧栏入口，并在主内容区无重复宿主 Header 地完整使用。安装不会自动占用主侧栏；禁用后入口暂时隐藏并可在重新启用后恢复，卸载或删除则会清理入口。添加/移除即时反馈，打开 App 不再等待活动统计写盘；右侧 Panel App 移除重复的“返回应用”动作，统一遵循资源浏览器历史。
- c10dcaa: 新增统一的结构化运行诊断事件、安全错误分类和日志查询命令，覆盖 Service、扩展、配置、渠道、Agent、全部 kernel 工具、外部 transport 与定时任务关键链路；取消、网络与未知异常都有独立可查询终态。内置 AI 现在可以按时间窗和关联 ID 从日志证据排查运行故障。QQ 渠道首先接入完整投递链路，并默认不记录消息正文、工具参数/结果、完整 URL、用户身份或凭据。
- Updated dependencies [c10dcaa]
  - @nextclaw/shared@0.4.25
  - @nextclaw/core@0.17.5
  - @nextclaw/channel-extension-feishu@0.2.26
  - @nextclaw/channel-extension-weixin@0.2.26
  - @nextclaw/mcp@0.3.32
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.32
  - @nextclaw/runtime@0.4.31
  - @nextclaw/ncp-mcp@0.2.32

## 0.8.7

### Patch Changes

- ae676ff: 修复 Marketplace Panel App 固定到右侧边栏后无法再次打开的问题。固定入口现在使用稳定的 Panel App ID，并在升级、重装或重新启用后自动解析当前安装版本，不再依赖历史安装路径。

## 0.8.6

### Patch Changes

- Updated dependencies [0fa2748]
  - @nextclaw/app-runtime@0.13.1

## 0.8.5

### Patch Changes

- 1df4217: Support one or multiple native platform artifacts per Mini App version, select the compatible artifact during install, expose platform-aware NextClaw app publishing commands, and label supported platforms in the App Marketplace.
- Updated dependencies [ef5d9ae]
- Updated dependencies [1df4217]
  - @nextclaw/core@0.17.4
  - @nextclaw/app-runtime@0.13.0
  - @nextclaw/mcp@0.3.31
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.31
  - @nextclaw/runtime@0.4.30
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.19
  - @nextclaw/ncp-mcp@0.2.31

## 0.8.4

### Patch Changes

- Updated dependencies [80f7660]
  - @nextclaw/core@0.17.3
  - @nextclaw/mcp@0.3.30
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.30
  - @nextclaw/runtime@0.4.29
  - @nextclaw/ncp-mcp@0.2.30

## 0.8.3

### Patch Changes

- Updated dependencies [56ab5c2]
  - @nextclaw/app-runtime@0.12.2
  - @nextclaw/core@0.17.2
  - @nextclaw/mcp@0.3.29
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.29
  - @nextclaw/runtime@0.4.28
  - @nextclaw/ncp-mcp@0.2.29

## 0.8.2

### Patch Changes

- aa08a3f: 命令工具卡新增实时执行计时：命令真正开始后持续显示已运行时长，并在成功、失败或取消后冻结并保留耗时；刷新会话后仍可从标准 NCP 执行时间恢复。内置命令运行时与 Codex command execution 统一使用同一条计时协议，不再把排队或参数生成时间算作命令执行耗时。
- 004d51f: 增强会话工作台：概览底部新增当前会话的 Token 用量，支持按模型查看输入、输出、缓存输入、总量与缓存命中率；子会话管理页新增“新建子会话”入口，并复用侧边对话的上下文继承链路。
- Updated dependencies
- Updated dependencies [aa08a3f]
- Updated dependencies [e2a7c8e]
- Updated dependencies [004d51f]
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.18
  - @nextclaw/ncp@0.8.0
  - @nextclaw/ncp-toolkit@0.6.20
  - @nextclaw/ncp-agent-runtime@0.4.18
  - @nextclaw/ncp-agent-runtime-next@0.1.18
  - @nextclaw/core@0.17.1
  - @nextclaw/channel-extension-feishu@0.2.25
  - @nextclaw/channel-extension-weixin@0.2.25
  - @nextclaw/ncp-mcp@0.2.28
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.28
  - @nextclaw/shared@0.4.24
  - @nextclaw/mcp@0.3.28
  - @nextclaw/runtime@0.4.27

## 0.8.1

### Patch Changes

- 27d7293: Harden App, Panel App, and Service App data management with isolated instance storage, crash-safe deletion recovery, side-effect-free catalog reads, and explicit keep-or-delete uninstall controls.
- Updated dependencies [27d7293]
  - @nextclaw/app-runtime@0.12.1

## 0.8.0

### Minor Changes

- ca2c98d: 把 App 数据生命周期补齐为可管理的产品能力：App 更新继续复用原实例，卸载与 Workspace Service 删除默认保留个人数据，也可以在确认后同时永久删除 data、config、state、cache、tmp 和 logs。

  Apps 页面会显示六类数据占用、受管路径和已保留数据，并支持稍后清理；CLI 新增 `nextclaw app data list/delete`，开发态可用 `nextclaw app dev --reset-data --confirm <app-id>` 精确重置当前实例。HTTP、Client SDK、双语文档与内建自管理 Skill 同步使用同一套安全确认和 active/retained 规则。

### Patch Changes

- Updated dependencies [ca2c98d]
  - @nextclaw/app-runtime@0.12.0
  - @nextclaw/core@0.17.0
  - @nextclaw/mcp@0.3.27
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.27
  - @nextclaw/runtime@0.4.26
  - @nextclaw/ncp-mcp@0.2.27

## 0.7.0

### Minor Changes

- 298233c: 把 Mini App、Panel App 和 Service App 收敛为可安装、可更新、可卸载的统一 App 产品：每个 App Instance 现在拥有独立的 data、config、state、cache、tmp 和 logs 目录，卸载默认保留个人数据，重装时只允许同一发布者继续使用。

  更新会先安装和探测候选版本，再切换当前版本；候选 Service 启动失败、数据 schema 不兼容或代码完整性异常时，旧版本和旧数据保持可用。Apps 管理界面同时显示真实的数据位置、占用空间和运行隔离等级，原生进程会明确标注为当前用户完整权限，社区原生 Service App 不再允许直接进入公开目录。

### Patch Changes

- Updated dependencies [298233c]
  - @nextclaw/app-runtime@0.11.0

## 0.6.28

### Patch Changes

- 4be6947: 加快长会话的打开和历史加载：默认每页读取 40 条消息，空闲会话不再为首屏分页扫描完整消息索引，向上加载旧消息时也不再重复计算整段会话的上下文窗口。
- Updated dependencies [237a931]
  - @nextclaw/core@0.16.0
  - @nextclaw/app-runtime@0.10.0
  - @nextclaw/mcp@0.3.26
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.26
  - @nextclaw/runtime@0.4.25
  - @nextclaw/ncp-mcp@0.2.26

## 0.6.27

### Patch Changes

- 2542896: 将内置个人空间升级到 0.1.4：重新设计待办和日历，补齐响应式布局、编辑与失败状态、外部日历来源管理，并修复日程范围与同步数据的一致性。同时修复应用检查更新的 Registry 响应兼容问题、成功重试后仍显示历史失败的问题，以及 `app dev/call` 没有为本地 Service APP 注入隔离数据目录的问题。
- Updated dependencies
  - @nextclaw/mcp@0.3.25
  - @nextclaw/ncp-mcp@0.2.25

## 0.6.26

### Patch Changes

- 9b22a7d: 支持将文档浏览器中的文档、应用、Panel App 和网页标签添加到聊天。发送后仍可识别并重新打开对应资源，AI 也能获得当时的资源地址和页面信息。项目文件树现在会保留展开与滚动状态，刷新会覆盖全部展开目录，“全部折叠”可可靠生效，并通过低开销的按需文件监听自动反映可见目录变化。
- efb52a7: 应用市场现在按页加载并支持服务端搜索，安装、更新、版本切换与卸载在后台持续执行；同时补齐应用图标、封面、详情与失败恢复体验，并允许用户卸载内置应用后按需重新安装。

  <!-- release-note-image: en-US | images/screenshots/nextclaw-app-marketplace-en.png | NextClaw Add apps dialog showing Personal Space, Hello Notes, and Workspace Glance with their artwork and install state -->

- Updated dependencies [9b22a7d]
- Updated dependencies [efb52a7]
  - @nextclaw/shared@0.4.23
  - @nextclaw/app-runtime@0.9.15
  - @nextclaw/core@0.15.24
  - @nextclaw/mcp@0.3.24
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.25
  - @nextclaw/runtime@0.4.24
  - @nextclaw/channel-extension-feishu@0.2.24
  - @nextclaw/channel-extension-weixin@0.2.24
  - @nextclaw/ncp-mcp@0.2.24

## 0.6.25

### Patch Changes

- 7179c7a: 新增统一的系统管理对象 `@` 引用协议，首批支持收件箱报告和定时任务的分类浏览、分组搜索、不可变快照与模型上下文；`@` 面板中的文件和文件夹现在拥有独立入口、搜索分组与选择语义；收件箱“继续聊”进入带可见报告引用的聊天草稿，不再创建隐藏关联会话。
- 6b3127f: 新增完整的 Apps 与 Mini App 体验：可从内置市场发现、安装、启用、更新、回滚和卸载组合应用，并首发由待办、Markdown 笔记、收藏与日历组成的“个人空间”。应用代码按版本不可变安装，个人数据保存在稳定目录；安装事务、包完整性、运行时授权清理、远程下载预算与日历订阅网络边界也得到强化。
- Updated dependencies [7179c7a]
- Updated dependencies [6b3127f]
  - @nextclaw/shared@0.4.22
  - @nextclaw/app-runtime@0.9.14
  - @nextclaw/core@0.15.23
  - @nextclaw/mcp@0.3.23
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.24
  - @nextclaw/runtime@0.4.23
  - @nextclaw/channel-extension-feishu@0.2.23
  - @nextclaw/channel-extension-weixin@0.2.23
  - @nextclaw/ncp-mcp@0.2.23

## 0.6.24

### Patch Changes

- c783019: Native 会话现在会并行执行同一轮中的只读文件、图片、网页和记忆查询，同时让写入、命令和未明确声明安全的工具继续独占执行；多个查询可以更快返回，工具结果仍按原调用位置回填，后续模型回复不会因完成顺序不同而错位。
- 0b7df97: 改善 Web Chat 长连接的稳定性：空闲 SSE 现在会主动保活，短暂断流可在后台补齐会话并重连，不再立即展示无意义的网络错误；持续连接失败仍会明确提示。启动恢复同时改为逐会话、逐行扫描历史日志，降低大 journal 场景的峰值内存和 OOM 风险。
- 7786bdf: 移除无法可靠完成会话恢复的 agent `gateway.restart` 能力；需要重启时，现在统一提示用户在外部终端运行顶层 `nextclaw restart`，并明确 `nextclaw gateway` 仅用于启动前台 gateway、不提供生命周期子命令。
- Updated dependencies [c783019]
- Updated dependencies [7786bdf]
  - @nextclaw/core@0.15.22
  - @nextclaw/ncp-agent-runtime-next@0.1.17
  - @nextclaw/ncp@0.7.17
  - @nextclaw/mcp@0.3.22
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.23
  - @nextclaw/runtime@0.4.22
  - @nextclaw/channel-extension-feishu@0.2.22
  - @nextclaw/channel-extension-weixin@0.2.22
  - @nextclaw/ncp-agent-runtime@0.4.17
  - @nextclaw/ncp-mcp@0.2.22
  - @nextclaw/ncp-toolkit@0.6.19
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.17
  - @nextclaw/shared@0.4.21

## 0.6.23

### Patch Changes

- 4ab158d: 渠道扩展改为按需启动：未启用渠道不再常驻独立 Node 进程，运行中启用或禁用渠道会自动创建或回收对应扩展；同时增加 ready/generation 隔离、鉴权会话租约、有限故障恢复和扩展进程内存诊断。

  在 ARM64 Linux、2 vCPU / 2 GiB 限制和无活跃任务的空配置基准中，三轮平均 working set 从旧版本约 865～885 MiB 降至 164.94 MiB，下降约 81%。活跃 Agent runtime、浏览器、MCP、本地模型和已启用渠道仍会按实际工作增加内存占用。

- c54a1d9: 支持划选稳定的 AI 或用户历史消息并作为结构化片段添加到聊天；输入框与发送后保持一致的紧凑引用展示，AI 会收到选中时的精确快照。文件预览和会话消息共用新的划选浮层：拖选期间不追随鼠标，松手后下一帧立即出现并自动避让视口边界。
- Updated dependencies [4ab158d]
- Updated dependencies [c54a1d9]
  - @nextclaw/shared@0.4.20
  - @nextclaw/channel-extension-feishu@0.2.21
  - @nextclaw/channel-extension-weixin@0.2.21
  - @nextclaw/core@0.15.21
  - @nextclaw/mcp@0.3.21
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.22
  - @nextclaw/runtime@0.4.21
  - @nextclaw/ncp-mcp@0.2.21

## 0.6.22

### Patch Changes

- c3eb33c: 修复聊天失败时同一供应商错误在对话区和输入框重复显示、视觉提示过强且原始响应被截断的问题；错误现在只在对话区以低干扰样式显示一次，正文保留供应商返回的完整内容，并在内容较长时通过限高滚动查看。
- 8049f49: 支持直接编辑当前会话最近一条用户消息并在同一会话继续执行；中断或失败后可从输入框或最近一条 AI 回复继续运行，后续输出会直接续写原回复而不是新增消息气泡，并准确区分续写前后成功与取消的工具操作。编辑器会自动聚焦到末尾，运行中隐藏编辑操作，所有纯图标入口均提供明确提示；切换模型时会继续保留可用的恢复入口。
- ae21568: 修复运行中断或服务重启后，较早的助手回复偶尔排到后来用户消息之后的问题；聊天记录会按实际时间线稳定显示，并自动重建已有的错误消息索引。
- 38e3e98: 修复通过 NARP stdio 运行时发送图片时附件被降级为纯文本的问题，保留附件顺序和文件元数据，并在本地资源无法解析时返回明确错误。
- b507e1c: 切换会话模型后，AI 会在当前会话上下文中收到本轮实际执行的 provider/model 标识，避免把全局默认模型或历史模型自述误当成当前模型。
- e309470: 搜索设置新增 Exa 提供商：可配置 API Key 与自定义 Base URL，并使用统一的全局结果数量上限执行语义搜索和网页正文提取。感谢 [@suantea](https://github.com/suantea) 通过 [#23](https://github.com/Peiiii/nextclaw/pull/23) 贡献这项能力。
- 31d5655: 让 AI 在整理新闻、报告、推荐或文章后说“发给我”时，优先投递到 NextClaw 收件箱；只有明确指定微信、飞书等外部渠道时才使用跨渠道消息。
- 8e53d92: Native 会话会在同一次长任务的工具调用轮次之间自动压缩上下文；压缩输入、输出和最终 checkpoint 使用包含工具 schema 与输出预留的同一动态预算，压缩后除完整摘要外还会按 token 预算保留最近的真实用户原文。上下文指示器会按完整输入显示系统与工具、会话内容、自动压缩线和输出预留。Agent 配置会按当前指令与全量工具动态拒绝不可用的小窗口；send、继续运行和编辑重跑共享同一运行状态入口，进程中断统一恢复为可继续的中性终态。运行中压缩与 continuation 前压缩会稳定显示在对应助手过程位置，刷新后不再堆到消息末尾。
- bf3ff68: Panel App 在全局面板中刷新或重新挂载后会恢复到用户刚才阅读的滚动位置；异步加载内容时，会等页面布局就绪后再完成恢复。
- 071c144: 增加提供商模型目录获取与后台自动刷新：Kimi 现在也能在提供商设置中获取当前模型列表，并参与每 12 小时的目录刷新；未填写 API Key 或上游拒绝鉴权时会直接给出可操作的本地化提示，不再展示原始英文 401，后台目录失败也不再被其他 Provider 的刷新状态拖成持续加载。其他尚未确认支持模型目录的提供商继续支持手工配置。候选只保留文本输出的聊天 LLM，图像、视频、语音、Embedding、Rerank 与 Moderation 模型不会进入聊天配置。聊天模型选择器只在展开后提示上次已见基线之后真正新增的模型，并支持“本批不再提醒”；首次大目录不会制造数百条提醒。具体提供商页会自动提示对应差集，超过 50 个候选时隐藏“全部添加”、支持搜索并只渲染前 50 个匹配项；已配置模型也可进入批量删除模式后全选或删除所选。显式获取、自动刷新和批量操作都只修改当前草稿或目录快照，不会绕过用户保存。
- 08325d3: 新任务现在可以在发送首条消息前打开项目文件，并可随时切回默认工作目录；项目文件树与已打开文件页签共用统一操作菜单，可通过“更多操作”或右键添加到聊天，文件树的展开与滚动状态会在工作台切换后保留，首条消息创建正式会话时已打开的工作台也不会再关闭后闪回。文本型文件预览支持划选片段添加到聊天，引用会携带来源、位置、字符数量与选中快照，发送后可返回源文件，AI 也能准确读取该片段；输入框中的结构化引用支持复制、剪切和粘贴。文件、目录、项目、技能与文本片段在输入框和已发送消息中统一使用紧凑标签与语义图标。修复项目文件引用发送后丢失、AI 无法感知引用、引用后续正文被错误显示为链接，以及默认 workspace 会话中已发送文件引用点击无反应的问题。
- Updated dependencies [c3eb33c]
- Updated dependencies [8049f49]
- Updated dependencies [ae21568]
- Updated dependencies [38e3e98]
- Updated dependencies [98c5b7f]
- Updated dependencies [e309470]
- Updated dependencies [31d5655]
- Updated dependencies [8e53d92]
- Updated dependencies [bf3ff68]
- Updated dependencies [071c144]
- Updated dependencies [08325d3]
  - @nextclaw/core@0.15.20
  - @nextclaw/shared@0.4.19
  - @nextclaw/ncp-toolkit@0.6.18
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.21
  - @nextclaw/ncp-agent-runtime-next@0.1.16
  - @nextclaw/ncp@0.7.16
  - @nextclaw/runtime@0.4.20
  - @nextclaw/mcp@0.3.20
  - @nextclaw/channel-extension-feishu@0.2.20
  - @nextclaw/channel-extension-weixin@0.2.20
  - @nextclaw/ncp-agent-runtime@0.4.16
  - @nextclaw/ncp-mcp@0.2.20
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.16

## 0.6.21

### Patch Changes

- dbececb: 修复并发消息完成时聊天记录偶发重叠的问题，并隐藏静默回复遗留的异常文本。
- 43b0e1d: 让全新安装的 NextClaw 默认接入 OpenCode Zen 当前可调用的七个免费试用模型，无需填写 API Key 即可在模型选择器中直接选择并开始聊天；已有其他提供商配置保持不变，已失效的 Ling 免费模型会从 OpenCode 配置中移除，并明确提示公共网关的限额、模型变化与数据隐私边界。
- 14f321a: 会话列表中的思考、工具调用、运行失败与意外中断预览会跟随界面语言显示；已有会话中保存的英文活动预览也会按当前语言呈现。
- Updated dependencies [dbececb]
- Updated dependencies [43b0e1d]
  - @nextclaw/shared@0.4.18
  - @nextclaw/core@0.15.19
  - @nextclaw/ncp-toolkit@0.6.17
  - @nextclaw/runtime@0.4.19
  - @nextclaw/mcp@0.3.19
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.20
  - @nextclaw/channel-extension-feishu@0.2.19
  - @nextclaw/channel-extension-weixin@0.2.19
  - @nextclaw/ncp-mcp@0.2.19

## 0.6.20

### Patch Changes

- 5b9dbcd: 新增 AI 主动送达收件箱：支持 Markdown 与隔离 HTML 报告、未读与归档管理、单窗阅读、文件快照送达，以及从送达内容继续创建上下文关联会话。

  <!-- release-note-image: zh-CN | images/screenshots/nextclaw-ai-delivery-inbox-cn.png | AI 将项目晨报主动送达到 NextClaw 收件箱 -->
  <!-- release-note-image: en-US | images/screenshots/nextclaw-ai-delivery-inbox-en.png | AI delivering a project brief to the NextClaw inbox -->
  <!-- release-note-image: zh-CN | images/screenshots/nextclaw-ai-delivery-html-cn.png | 后台 Agent 生成的每日 AI 与科技简报在收件箱阅读窗中展示 -->
  <!-- release-note-image: en-US | images/screenshots/nextclaw-ai-delivery-html-en.png | A daily AI and technology briefing created by a background Agent and displayed in the inbox reader -->
  <!-- release-note-image: zh-CN | images/screenshots/nextclaw-inbox-page-cn.png | 在 NextClaw 收件箱集中查看和管理 AI 主动送达的报告 -->
  <!-- release-note-image: en-US | images/screenshots/nextclaw-inbox-page-en.png | Viewing and managing AI-delivered reports in the NextClaw inbox -->

- Updated dependencies [5b9dbcd]
  - @nextclaw/shared@0.4.17
  - @nextclaw/core@0.15.18
  - @nextclaw/mcp@0.3.18
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.19
  - @nextclaw/runtime@0.4.18
  - @nextclaw/channel-extension-feishu@0.2.18
  - @nextclaw/channel-extension-weixin@0.2.18
  - @nextclaw/ncp-mcp@0.2.18

## 0.6.19

### Patch Changes

- 215a61f: 聊天输入框现在可以通过 `@` 选择已登记项目，并把项目名称、路径和目录概览作为本次消息的显式上下文。
- Updated dependencies
- Updated dependencies [d80eeb2]
- Updated dependencies [215a61f]
  - @nextclaw/channel-extension-feishu@0.2.17
  - @nextclaw/channel-extension-weixin@0.2.17
  - @nextclaw/core@0.15.17
  - @nextclaw/mcp@0.3.17
  - @nextclaw/ncp-agent-runtime@0.4.15
  - @nextclaw/ncp-agent-runtime-next@0.1.15
  - @nextclaw/ncp-mcp@0.2.17
  - @nextclaw/ncp-toolkit@0.6.16
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.15
  - @nextclaw/runtime@0.4.17
  - @nextclaw/ncp@0.7.15
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.18
  - @nextclaw/shared@0.4.16

## 0.6.18

### Patch Changes

- c35189d: Codex 和 Claude Code agent runtime 现在会保留各自原生系统提示词，并默认追加 NextClaw 产品指令、工作区上下文与 skill 信息；可通过 `nextclaw agents runtime config` 按 runtime 关闭或恢复注入。
- 77208ed: Panel App 与 HTML 文件展示现在支持传入结构化参数；页面可在首次脚本执行时通过只读的 `window.nextclaw.params` 使用这些运行时数据。
- 5476d85: Agent 现在会根据比较、流程、层级和数值关系主动选择更清楚的表格或 Mermaid 图示；简单问题仍保持简洁文字回答。
- Updated dependencies [c35189d]
- Updated dependencies
- Updated dependencies [77208ed]
  - @nextclaw/ncp@0.7.14
  - @nextclaw/core@0.15.16
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.17
  - @nextclaw/channel-extension-feishu@0.2.16
  - @nextclaw/channel-extension-weixin@0.2.16
  - @nextclaw/mcp@0.3.16
  - @nextclaw/ncp-agent-runtime@0.4.14
  - @nextclaw/ncp-agent-runtime-next@0.1.14
  - @nextclaw/ncp-mcp@0.2.16
  - @nextclaw/ncp-toolkit@0.6.15
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.14
  - @nextclaw/runtime@0.4.16
  - @nextclaw/shared@0.4.15

## 0.6.17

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
  - @nextclaw/channel-extension-feishu@0.2.15
  - @nextclaw/channel-extension-weixin@0.2.15
  - @nextclaw/core@0.15.15
  - @nextclaw/mcp@0.3.15
  - @nextclaw/ncp@0.7.13
  - @nextclaw/ncp-agent-runtime@0.4.13
  - @nextclaw/ncp-agent-runtime-next@0.1.13
  - @nextclaw/ncp-mcp@0.2.15
  - @nextclaw/ncp-toolkit@0.6.14
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.13
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.16
  - @nextclaw/runtime@0.4.15
  - @nextclaw/shared@0.4.14

## 0.6.16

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
  - @nextclaw/runtime
  - @nextclaw/shared

- Updated dependencies
  - @nextclaw/channel-extension-feishu@0.2.14
  - @nextclaw/channel-extension-weixin@0.2.14
  - @nextclaw/core@0.15.14
  - @nextclaw/mcp@0.3.14
  - @nextclaw/ncp@0.7.12
  - @nextclaw/ncp-agent-runtime@0.4.12
  - @nextclaw/ncp-agent-runtime-next@0.1.12
  - @nextclaw/ncp-mcp@0.2.14
  - @nextclaw/ncp-toolkit@0.6.13
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.12
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.15
  - @nextclaw/runtime@0.4.14
  - @nextclaw/shared@0.4.13

## 0.6.15

### Patch Changes

- 80eda82: 聊天消息现在会显式保存技能的名称、来源与文件路径；点击技能可直接打开对应 `SKILL.md` 预览，旧消息无法解析时也会显示明确错误。
- e9d49c0: 会话正在回复时继续发送的消息现在由后端按会话排队，并会在当前回复完成后按顺序执行；切换会话或刷新页面后仍能查看、编辑和删除对应会话的待发消息。
- Updated dependencies
- Updated dependencies [80eda82]
- Updated dependencies [e9d49c0]
  - @nextclaw/channel-extension-feishu@0.2.13
  - @nextclaw/channel-extension-weixin@0.2.13
  - @nextclaw/core@0.15.13
  - @nextclaw/mcp@0.3.13
  - @nextclaw/ncp@0.7.11
  - @nextclaw/ncp-agent-runtime@0.4.11
  - @nextclaw/ncp-agent-runtime-next@0.1.11
  - @nextclaw/ncp-mcp@0.2.13
  - @nextclaw/ncp-toolkit@0.6.12
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.11
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.14
  - @nextclaw/runtime@0.4.13
  - @nextclaw/shared@0.4.12

## 0.6.14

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
  - @nextclaw/channel-extension-feishu@0.2.12
  - @nextclaw/channel-extension-weixin@0.2.12
  - @nextclaw/core@0.15.12
  - @nextclaw/mcp@0.3.12
  - @nextclaw/ncp@0.7.10
  - @nextclaw/ncp-agent-runtime@0.4.10
  - @nextclaw/ncp-agent-runtime-next@0.1.10
  - @nextclaw/ncp-mcp@0.2.12
  - @nextclaw/ncp-toolkit@0.6.11
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.10
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.13
  - @nextclaw/runtime@0.4.12
  - @nextclaw/shared@0.4.11

## 0.6.13

### Patch Changes

- 36c5362: 新增会话级手动上下文压缩命令，统一通过 Kernel runtime capability 调用 Native 压缩链路或 Codex `thread/compact/start`，并为不支持、会话忙碌和无可压缩历史提供明确反馈。
- d116010: 允许 `show_panel_app` 通过可选绝对路径打开标准 Panels 目录之外的 Panel App，并让侧栏与聊天内联展示复用同一份路径合同和资源加载链路。
- Updated dependencies [36c5362]
- Updated dependencies
- Updated dependencies [d116010]
  - @nextclaw/ncp@0.7.9
  - @nextclaw/channel-extension-feishu@0.2.11
  - @nextclaw/channel-extension-weixin@0.2.11
  - @nextclaw/core@0.15.11
  - @nextclaw/mcp@0.3.11
  - @nextclaw/ncp-agent-runtime@0.4.9
  - @nextclaw/ncp-agent-runtime-next@0.1.9
  - @nextclaw/ncp-mcp@0.2.11
  - @nextclaw/ncp-toolkit@0.6.10
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.9
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.12
  - @nextclaw/runtime@0.4.11
  - @nextclaw/shared@0.4.10

## 0.6.12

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
  - @nextclaw/channel-extension-feishu@0.2.10
  - @nextclaw/channel-extension-weixin@0.2.10
  - @nextclaw/core@0.15.10
  - @nextclaw/mcp@0.3.10
  - @nextclaw/ncp@0.7.8
  - @nextclaw/ncp-agent-runtime@0.4.8
  - @nextclaw/ncp-agent-runtime-next@0.1.8
  - @nextclaw/ncp-mcp@0.2.10
  - @nextclaw/ncp-toolkit@0.6.9
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.8
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.11
  - @nextclaw/runtime@0.4.10
  - @nextclaw/shared@0.4.9

## 0.6.11

### Patch Changes

- 61f6bd1: 长会话现在会按需加载较早消息，并使用动态高度虚拟列表保持流畅滚动。HTML、Panel App 与折叠内容展开或收起时会自动校准高度，向上翻页时继续保持当前阅读位置。
- 97bca64: Add a built-in Agent Browser workflow and guide agents to use it as a distinct browser path when configured web search is unavailable.
- dad7880: Show the official OpenCode runtime icon and align Native runtime fallback styling across session selectors.
- c727720: 内联 Panel App 现在与 HTML 预览使用同一套简约表面：移除常驻标题、边框与阴影，操作仅在悬浮或键盘聚焦时出现，并根据内容高度自适应展示；可见区域最多占视口高度的 90%，硬上限提高到 1440px。
- ddc3213: 为每条 AI 回复记录实际运行模型与 token 用量，在消息底部使用统一的 `k`、`m`、`b` 单位展示输入和输出统计，并可通过更多操作查看缓存、总量、调用次数和完整运行元数据。
- Updated dependencies [61f6bd1]
- Updated dependencies [97bca64]
- Updated dependencies [c727720]
- Updated dependencies
- Updated dependencies [1f99bb8]
- Updated dependencies [ddc3213]
  - @nextclaw/ncp@0.7.7
  - @nextclaw/ncp-toolkit@0.6.8
  - @nextclaw/shared@0.4.8
  - @nextclaw/core@0.15.9
  - @nextclaw/channel-extension-feishu@0.2.9
  - @nextclaw/channel-extension-weixin@0.2.9
  - @nextclaw/mcp@0.3.9
  - @nextclaw/ncp-agent-runtime@0.4.7
  - @nextclaw/ncp-mcp@0.2.9
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.7
  - @nextclaw/runtime@0.4.9
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.10
  - @nextclaw/ncp-agent-runtime-next@0.1.7

## 0.6.10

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
  - @nextclaw/server
  - @nextclaw/service
  - @nextclaw/shared
  - @nextclaw/ui

- Updated dependencies
  - @nextclaw/channel-extension-feishu@0.2.8
  - @nextclaw/channel-extension-weixin@0.2.8
  - @nextclaw/core@0.15.8
  - @nextclaw/mcp@0.3.8
  - @nextclaw/ncp@0.7.6
  - @nextclaw/ncp-agent-runtime@0.4.6
  - @nextclaw/ncp-agent-runtime-next@0.1.6
  - @nextclaw/ncp-mcp@0.2.8
  - @nextclaw/ncp-toolkit@0.6.7
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.6
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.9
  - @nextclaw/runtime@0.4.8
  - @nextclaw/shared@0.4.7

## 0.6.9

### Patch Changes

- 0111b09: 让桌面端与 NPM 安装态在持续运行期间固定每两小时自动检查更新，不再提供关闭自动检查或启用自动下载的配置；发现新版本后只提示用户，由用户明确点击后才下载和应用。更新通道切换会等待旧检查收口后检查新通道，避免复用过期结果。同步增强本地更新验证，使开发者无需等待真实发版或重启即可验证自动发现、手动下载、应用和版本切换。
- Updated dependencies
- Updated dependencies [0111b09]
  - @nextclaw/channel-extension-feishu@0.2.7
  - @nextclaw/channel-extension-weixin@0.2.7
  - @nextclaw/core@0.15.7
  - @nextclaw/mcp@0.3.7
  - @nextclaw/ncp@0.7.5
  - @nextclaw/ncp-agent-runtime@0.4.5
  - @nextclaw/ncp-agent-runtime-next@0.1.5
  - @nextclaw/ncp-mcp@0.2.7
  - @nextclaw/ncp-toolkit@0.6.6
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.5
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.8
  - @nextclaw/runtime@0.4.7
  - @nextclaw/shared@0.4.6

## 0.6.8

### Patch Changes

- a9b125f: 增强可视化结果生成指引：Agent 会在结果适合展示时主动选择 Markdown、图表、图片或内联 HTML；内联页面保持单一焦点、自然高度和无嵌套外卡，完成后只保留可视结果，不再重复显示前后的文字复述。
- Updated dependencies [a9b125f]
- Updated dependencies [8f7e915]
  - @nextclaw/core@0.15.6
  - @nextclaw/shared@0.4.5
  - @nextclaw/mcp@0.3.6
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.7
  - @nextclaw/runtime@0.4.6
  - @nextclaw/ncp-mcp@0.2.6
  - @nextclaw/channel-extension-feishu@0.2.6
  - @nextclaw/channel-extension-weixin@0.2.6

## 0.6.7

### Patch Changes

- 00c0d23: 上下文压缩现在始终沿用当前会话所选模型；压缩请求失败时不会留下半完成状态，切换到可用模型后可以直接继续会话。

## 0.6.6

### Patch Changes

- 2eceb16: 聊天输入框现在支持通过 `@` 搜索并引用当前项目中的文件或目录：可从统一引用菜单进入文件浏览、查看路径层级并插入引用标签，发送时由 NextClaw 在项目边界内安全、限量地补充对应文件内容或目录结构上下文。
- 59a4723: 新增独立项目注册表与项目模板：项目可以在没有会话时通过界面、CLI 或 AI 创建并展示；界面提供支持导航、搜索和新建文件夹的跨平台服务端目录选择器，并按 macOS、Windows 与 Linux 展示实际可用的常用位置；CLI 与 AI 还可列出项目、修改会话名称及项目目录。
- Updated dependencies [2eceb16]
- Updated dependencies [25f8bb0]
- Updated dependencies [59a4723]
- Updated dependencies [8be3173]
  - @nextclaw/shared@0.4.4
  - @nextclaw/ncp@0.7.4
  - @nextclaw/ncp-toolkit@0.6.5
  - @nextclaw/core@0.15.5
  - @nextclaw/channel-extension-feishu@0.2.5
  - @nextclaw/channel-extension-weixin@0.2.5
  - @nextclaw/ncp-agent-runtime@0.4.4
  - @nextclaw/ncp-agent-runtime-next@0.1.4
  - @nextclaw/ncp-mcp@0.2.5
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.6
  - @nextclaw/mcp@0.3.5
  - @nextclaw/runtime@0.4.5

## 0.6.5

### Patch Changes

- 378c8b9: 优化 Agent 最终回复的展示组织，统一 Markdown、内联展示与侧栏展示提示；聊天消息现在支持稳定的流式 Mermaid 图表，并允许复制用户消息。
- 401854e: 聊天框斜杠选择器、底部技能选择器和 Agent 上下文现在会区分项目、NextClaw、全局与内建技能来源；项目技能从项目 `.agents/skills` 加载，项目 `AGENTS.md` 也会随会话上下文生效。
- Updated dependencies [401854e]
  - @nextclaw/core@0.15.4
  - @nextclaw/mcp@0.3.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.5
  - @nextclaw/runtime@0.4.4
  - @nextclaw/ncp-mcp@0.2.4

## 0.6.4

### Patch Changes

- 91f7bef: Keep valid Markdown resources clickable independently of target availability, render local Markdown images and SVG files correctly, add responsive Word, Excel, and PowerPoint workspace previews, preserve automatic viewers outside HTML source mode, and keep chat popovers open when the streaming composer restores focus.
- Updated dependencies [7853b3b]
  - @nextclaw/ncp-toolkit@0.6.4
  - @nextclaw/channel-extension-feishu@0.2.4
  - @nextclaw/channel-extension-weixin@0.2.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.4

## 0.6.3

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
  - @nextclaw/channel-extension-feishu@0.2.3
  - @nextclaw/channel-extension-weixin@0.2.3
  - @nextclaw/core@0.15.3
  - @nextclaw/mcp@0.3.3
  - @nextclaw/ncp@0.7.3
  - @nextclaw/ncp-agent-runtime@0.4.3
  - @nextclaw/ncp-agent-runtime-next@0.1.3
  - @nextclaw/ncp-mcp@0.2.3
  - @nextclaw/ncp-toolkit@0.6.3
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.3
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.3
  - @nextclaw/runtime@0.4.3
  - @nextclaw/shared@0.4.3

## 0.6.2

### Patch Changes

- 94c5ab6: Treat incomplete OpenAI Responses streams as failed runs instead of successful partial answers, retry transient native model stream failures with OpenCode-style retry metadata and backoff, and record lightweight execution contracts in message run specs for debugging.
- Updated dependencies
- Updated dependencies [51cf740]
- Updated dependencies [94c5ab6]
  - @nextclaw/channel-extension-feishu@0.2.2
  - @nextclaw/channel-extension-weixin@0.2.2
  - @nextclaw/mcp@0.3.2
  - @nextclaw/ncp@0.7.2
  - @nextclaw/ncp-mcp@0.2.2
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.2
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.2
  - @nextclaw/runtime@0.4.2
  - @nextclaw/shared@0.4.2
  - @nextclaw/ncp-agent-runtime@0.4.2
  - @nextclaw/core@0.15.2
  - @nextclaw/ncp-agent-runtime-next@0.1.2
  - @nextclaw/ncp-toolkit@0.6.2

## 0.6.1

### Patch Changes

- 1cc5d4e: Use English defaults for backend, runtime, and protocol-generated session status and abort messages, and carry abort details through NCP events so localized UI can own translation instead of receiving hard-coded Chinese copy.
- 09b7406: Preserve the current user turn during context compaction, fold compressed context into the leading system prompt, and suppress fresh-session onboarding templates after rollover so compressed NCP/native conversations continue coherently.
- e6a3443: Keep local HTML file links on source preview by default, and open rendered HTML only when show_file or the link viewer query explicitly requests it.
- a006bb7: Treat user-cancelled chat runs as cancelled session activity instead of failed errors, and keep cancelled runs out of the conversation error surface.
- Updated dependencies [7e94f21]
- Updated dependencies [1cc5d4e]
- Updated dependencies [09b7406]
- Updated dependencies [e6a3443]
- Updated dependencies [1cc5d4e]
  - @nextclaw/core@0.15.1
  - @nextclaw/ncp@0.7.1
  - @nextclaw/ncp-agent-runtime-next@0.1.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.1
  - @nextclaw/mcp@0.3.1
  - @nextclaw/runtime@0.4.1
  - @nextclaw/channel-extension-feishu@0.2.1
  - @nextclaw/channel-extension-weixin@0.2.1
  - @nextclaw/ncp-agent-runtime@0.4.1
  - @nextclaw/ncp-mcp@0.2.1
  - @nextclaw/ncp-toolkit@0.6.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.1
  - @nextclaw/shared@0.4.1

## 0.6.0

### Minor Changes

- Publish the full public NextClaw workspace as a stable minor release.

### Patch Changes

- 34f4048: Record the resolved agent run spec on the triggering user message metadata for lightweight failure diagnostics.
- bf1917a: Add inert `nextclaw-inline` Markdown code blocks for inline display declarations, keep model-visible show-content tools side-panel only without a `placement` parameter, and render inline Panel App declarations without a side-panel expand action.
- 33a931f: Add standard NCP event timing and message lifecycle fields so completed assistant process summaries can show real elapsed time derived from started and ended timestamps.
  Stamp first-party runtime, transport, and extension-produced NCP events at their producer boundary instead of estimating duration in UI or journal consumers.
  Make Codex app-server aborts emit the standard NCP abort event promptly so the conversation leaves the running state without waiting for another app-server notification.
- 0c06d9d: Fix false error previews for completed chat sessions whose activity preview was left in a running state.
- 7bcc180: Split the model-facing `show_content` display tool into `show_file`, `show_url`, and `show_panel_app` so required display parameters are explicit JSON Schema properties instead of nested description-only payload fields.
- 2d9d1b7: Add a rendered file-preview viewer for `show_content` so agents can open local HTML/page prototypes in the chat workspace side panel.
- 7bcc180: Open `show_url` targets as browser-like content tabs with address, refresh, external-open controls, and local development server guidance.
- b0cb8c2: Add a `view_image` core agent tool that lets models read local PNG, JPEG, WebP, and GIF files as visual input while preserving the existing workspace restriction policy when enabled.
- Updated dependencies [3cf5890]
- Updated dependencies [bf1917a]
- Updated dependencies
- Updated dependencies [6600b99]
- Updated dependencies [61e7a7a]
- Updated dependencies [549fb8a]
- Updated dependencies [33a931f]
- Updated dependencies [7bcc180]
- Updated dependencies [2d9d1b7]
- Updated dependencies [7bcc180]
- Updated dependencies [b0cb8c2]
  - @nextclaw/ncp-agent-runtime@0.4.0
  - @nextclaw/core@0.15.0
  - @nextclaw/channel-extension-feishu@0.2.0
  - @nextclaw/channel-extension-weixin@0.2.0
  - @nextclaw/mcp@0.3.0
  - @nextclaw/ncp@0.7.0
  - @nextclaw/ncp-agent-runtime-next@0.1.0
  - @nextclaw/ncp-mcp@0.2.0
  - @nextclaw/ncp-toolkit@0.6.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.3.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.3.0
  - @nextclaw/runtime@0.4.0
  - @nextclaw/shared@0.4.0

## 0.5.4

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
  - @nextclaw/channel-extension-feishu@0.1.28
  - @nextclaw/channel-extension-weixin@0.1.32
  - @nextclaw/core@0.14.8
  - @nextclaw/mcp@0.2.18
  - @nextclaw/ncp@0.6.6
  - @nextclaw/ncp-agent-runtime@0.3.47
  - @nextclaw/ncp-agent-runtime-next@0.0.19
  - @nextclaw/ncp-mcp@0.1.113
  - @nextclaw/ncp-toolkit@0.5.41
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.16
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.17
  - @nextclaw/runtime@0.3.18
  - @nextclaw/shared@0.3.3

## 0.5.4-beta.0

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
  - @nextclaw/channel-extension-feishu@0.1.28-beta.0
  - @nextclaw/channel-extension-weixin@0.1.32-beta.0
  - @nextclaw/core@0.14.8-beta.0
  - @nextclaw/mcp@0.2.18-beta.0
  - @nextclaw/ncp@0.6.6-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.47-beta.0
  - @nextclaw/ncp-agent-runtime-next@0.0.19-beta.0
  - @nextclaw/ncp-mcp@0.1.113-beta.0
  - @nextclaw/ncp-toolkit@0.5.41-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.16-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.17-beta.0
  - @nextclaw/runtime@0.3.18-beta.0
  - @nextclaw/shared@0.3.3-beta.0

## 0.5.3

### Patch Changes

- 901f770: Fix default workspace handling so Docker sessions no longer treat the default workspace symbol as a project override, and hide that default symbol from recent project choices.
- Updated dependencies [901f770]
  - @nextclaw/core@0.14.7
  - @nextclaw/mcp@0.2.17
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.16
  - @nextclaw/runtime@0.3.17
  - @nextclaw/ncp-mcp@0.1.112

## 0.5.2

### Patch Changes

- 993fbb8: Add opt-in parent context inheritance for child sessions spawned through `sessions_spawn`. Child sessions can now inherit parent messages up to the spawn anchor, and the chat timeline marks inherited context at the start of the message list.
- 6586a69: Add a Side chat slash command before skill entries in the slash panel. The command opens a right-side draft child conversation, keeps backend session creation deferred until the first send, and materializes that first send into an inherited child session.
- Updated dependencies
- Updated dependencies [993fbb8]
- Updated dependencies [d406755]
- Updated dependencies [6586a69]
  - @nextclaw/channel-extension-feishu@0.1.27
  - @nextclaw/channel-extension-weixin@0.1.31
  - @nextclaw/mcp@0.2.16
  - @nextclaw/ncp@0.6.5
  - @nextclaw/ncp-agent-runtime@0.3.46
  - @nextclaw/ncp-agent-runtime-next@0.0.18
  - @nextclaw/ncp-mcp@0.1.111
  - @nextclaw/ncp-toolkit@0.5.40
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.15
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.15
  - @nextclaw/runtime@0.3.16
  - @nextclaw/core@0.14.6
  - @nextclaw/shared@0.3.2

## 0.5.1

### Patch Changes

- 6bb305f: Improve the chat welcome composer with prompt suggestions, searchable and pinned model choices, and a kernel-backed preference store for saved UI preferences.
- 31601cd: Fix Claude Code NCP sessions showing completed tool calls as perpetually running.
- 13b1d96: Fix Codex NARP sessions getting stuck after prompt timeouts and restore completed activity previews.
- 9c02046: Stop extension processes from surviving their service runtime by passing the parent service PID to extension children, shutting down extensions during service signal cleanup, exiting SDK processes when their parent disappears, sweeping legacy orphan channel extension processes on startup, preflighting QQ gateway session quota, waiting for the quota reset before retrying, and surfacing QQ gateway close errors before the startup timeout.
- 595cc16: Add inline placement for `show_content` panel app results so chat messages can render lightweight embedded Panel App cards while keeping the existing side-panel expansion path.
- 5117e15: Clarify that inline Panel Apps are a card-specific delivery form, add landscape-first card experience guidance for built-in app creation prompts, and render inline Panel Apps as pure bounded chat cards with a side-panel expand affordance.
- d82790a: Expose runtime-default thinking capability through runtime entry configuration and session type listings, persist Codex thread metadata across NARP stdio, and pass session working directories through NCP execution context instead of coupling agent runtimes to NextClaw session state.
- Updated dependencies [f8dfffa]
- Updated dependencies [7067713]
- Updated dependencies
- Updated dependencies [31601cd]
- Updated dependencies [13b1d96]
- Updated dependencies [595cc16]
- Updated dependencies [b7fb4ab]
- Updated dependencies [5117e15]
- Updated dependencies [d82790a]
- Updated dependencies [07d776b]
  - @nextclaw/channel-extension-feishu@0.1.26
  - @nextclaw/channel-extension-weixin@0.1.30
  - @nextclaw/mcp@0.2.15
  - @nextclaw/ncp-agent-runtime@0.3.45
  - @nextclaw/ncp-mcp@0.1.110
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.14
  - @nextclaw/runtime@0.3.15
  - @nextclaw/core@0.14.5
  - @nextclaw/ncp@0.6.4
  - @nextclaw/ncp-agent-runtime-next@0.0.17
  - @nextclaw/ncp-toolkit@0.5.39
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.14
  - @nextclaw/shared@0.3.1

## 0.5.1-beta.1

### Patch Changes

- 6bb305f: Improve the chat welcome composer with prompt suggestions, searchable and pinned model choices, and a kernel-backed preference store for saved UI preferences.
- 9c02046: Stop extension processes from surviving their service runtime by passing the parent service PID to extension children, shutting down extensions during service signal cleanup, exiting SDK processes when their parent disappears, sweeping legacy orphan channel extension processes on startup, preflighting QQ gateway session quota, waiting for the quota reset before retrying, and surfacing QQ gateway close errors before the startup timeout.
- Updated dependencies
  - @nextclaw/channel-extension-feishu@0.1.26-beta.1
  - @nextclaw/channel-extension-weixin@0.1.30-beta.1
  - @nextclaw/core@0.14.5-beta.1
  - @nextclaw/mcp@0.2.15-beta.1
  - @nextclaw/ncp@0.6.4-beta.1
  - @nextclaw/ncp-agent-runtime@0.3.45-beta.1
  - @nextclaw/ncp-agent-runtime-next@0.0.17-beta.1
  - @nextclaw/ncp-mcp@0.1.110-beta.1
  - @nextclaw/ncp-toolkit@0.5.39-beta.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.14-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.14-beta.1
  - @nextclaw/runtime@0.3.15-beta.1
  - @nextclaw/shared@0.3.1-beta.1

## 0.5.1-beta.0

### Patch Changes

- 13b1d96: Fix Codex NARP sessions getting stuck after prompt timeouts and restore completed activity previews.
- 595cc16: Add inline placement for `show_content` panel app results so chat messages can render lightweight embedded Panel App cards while keeping the existing side-panel expansion path.
- 5117e15: Clarify that inline Panel Apps are a card-specific delivery form, add landscape-first card experience guidance for built-in app creation prompts, and render inline Panel Apps as pure bounded chat cards with a side-panel expand affordance.
- d82790a: Expose runtime-default thinking capability through runtime entry configuration and session type listings, persist Codex thread metadata across NARP stdio, and pass session working directories through NCP execution context instead of coupling agent runtimes to NextClaw session state.
- Updated dependencies
- Updated dependencies [13b1d96]
- Updated dependencies [595cc16]
- Updated dependencies [b7fb4ab]
- Updated dependencies [5117e15]
- Updated dependencies [d82790a]
- Updated dependencies [07d776b]
  - @nextclaw/channel-extension-feishu@0.1.26-beta.0
  - @nextclaw/channel-extension-weixin@0.1.30-beta.0
  - @nextclaw/mcp@0.2.15-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.45-beta.0
  - @nextclaw/ncp-mcp@0.1.110-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.14-beta.0
  - @nextclaw/runtime@0.3.15-beta.0
  - @nextclaw/core@0.14.5-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.14-beta.0
  - @nextclaw/shared@0.3.1-beta.0
  - @nextclaw/ncp-agent-runtime-next@0.0.17-beta.0
  - @nextclaw/ncp@0.6.4-beta.0
  - @nextclaw/ncp-toolkit@0.5.39-beta.0

## 0.5.0

### Minor Changes

- c4ee481: Add the show_content chat display action so agents can ask the UI to open file, URL, or installed panel app content from tool results and realtime UI events.

### Patch Changes

- 89f2f73: Fix ACP stdio runtime failures in local dev by preventing dev-only Node export conditions from leaking into external runtime child processes, and surface child stderr in runtime errors.
- d2ca679: Persist NARP runtime session metadata updates so Codex thread ids are bound back to NextClaw sessions across restarts, and wait for Codex SDK thread metadata writers before continuing a run.
- 3624bbb: Allow NARP runtimes to use their own default model instead of always receiving a NextClaw model override.
- Updated dependencies [89f2f73]
- Updated dependencies
- Updated dependencies [c4ee481]
- Updated dependencies [d2ca679]
- Updated dependencies [3624bbb]
- Updated dependencies [3624bbb]
  - @nextclaw/core@0.14.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.13
  - @nextclaw/channel-extension-feishu@0.1.25
  - @nextclaw/channel-extension-weixin@0.1.29
  - @nextclaw/mcp@0.2.14
  - @nextclaw/ncp@0.6.3
  - @nextclaw/ncp-agent-runtime@0.3.44
  - @nextclaw/ncp-agent-runtime-next@0.0.16
  - @nextclaw/ncp-mcp@0.1.109
  - @nextclaw/ncp-toolkit@0.5.38
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.13
  - @nextclaw/runtime@0.3.14
  - @nextclaw/shared@0.3.0

## 0.4.3

### Patch Changes

- 6b44d57: Use real context compaction so compressed sessions feed the model a single working-context summary instead of retaining raw message tails.
- e283af5: Improve the native reply formatting prompt so local file references are emitted as clickable Markdown links.
- Updated dependencies
- Updated dependencies [6b44d57]
- Updated dependencies [d20dc48]
- Updated dependencies [aa681ba]
- Updated dependencies [7eed591]
  - @nextclaw/channel-extension-feishu@0.1.24
  - @nextclaw/channel-extension-weixin@0.1.28
  - @nextclaw/mcp@0.2.13
  - @nextclaw/ncp@0.6.2
  - @nextclaw/ncp-agent-runtime@0.3.43
  - @nextclaw/ncp-agent-runtime-next@0.0.15
  - @nextclaw/ncp-toolkit@0.5.37
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.12
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.12
  - @nextclaw/shared@0.2.12
  - @nextclaw/core@0.14.3
  - @nextclaw/runtime@0.3.13
  - @nextclaw/ncp-mcp@0.1.108

## 0.4.2

### Patch Changes

- 36c4e56: Expose session workingDir and use it as the base path for chat local file link previews.
- Updated dependencies
- Updated dependencies [36c4e56]
  - @nextclaw/channel-extension-feishu@0.1.23
  - @nextclaw/channel-extension-weixin@0.1.27
  - @nextclaw/core@0.14.2
  - @nextclaw/mcp@0.2.12
  - @nextclaw/ncp-agent-runtime@0.3.42
  - @nextclaw/ncp-agent-runtime-next@0.0.14
  - @nextclaw/ncp-mcp@0.1.107
  - @nextclaw/ncp-toolkit@0.5.36
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.11
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.11
  - @nextclaw/runtime@0.3.12
  - @nextclaw/shared@0.2.11
  - @nextclaw/ncp@0.6.1

## 0.4.1

### Patch Changes

- 78fcd8f: Move native prompt ownership from core prompt builders to kernel context providers while preserving prompt content, and route local file reply-format guidance through the native provider chain.
- 42281c8: Fix rolling context compaction so repeated checkpoints use unique service message ids and legacy journal markers replay as separate timeline records.
- cc024b3: Expose the original agent-run peerId on NCP session summaries and support filtering session lists by peerId.
- 6ec95a0: Fix Panel App sandbox loading and runtime API access, make injected App Client browser fetch calls safe inside Panel Apps, refresh the served client SDK bundle after rebuilds, show Panel App titles in the app toolbar, and teach bundled app-creation skills not to rely on browser storage inside sandboxed Panel Apps.
- Updated dependencies [1ed5aff]
- Updated dependencies
- Updated dependencies [78fcd8f]
- Updated dependencies [cc024b3]
- Updated dependencies [458c9b0]
- Updated dependencies [6ec95a0]
  - @nextclaw/channel-extension-feishu@0.1.22
  - @nextclaw/channel-extension-weixin@0.1.26
  - @nextclaw/mcp@0.2.11
  - @nextclaw/ncp-agent-runtime@0.3.41
  - @nextclaw/ncp-agent-runtime-next@0.0.13
  - @nextclaw/ncp-mcp@0.1.106
  - @nextclaw/ncp-toolkit@0.5.35
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.10
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.10
  - @nextclaw/runtime@0.3.11
  - @nextclaw/shared@0.2.10
  - @nextclaw/ncp@0.6.0
  - @nextclaw/core@0.14.1

## 0.4.1-beta.0

### Patch Changes

- 42281c8: Fix rolling context compaction so repeated checkpoints use unique service message ids and legacy journal markers replay as separate timeline records.
- cc024b3: Expose the original agent-run peerId on NCP session summaries and support filtering session lists by peerId.
- 6ec95a0: Fix Panel App sandbox loading and runtime API access, make injected App Client browser fetch calls safe inside Panel Apps, refresh the served client SDK bundle after rebuilds, show Panel App titles in the app toolbar, and teach bundled app-creation skills not to rely on browser storage inside sandboxed Panel Apps.
- Updated dependencies
- Updated dependencies [cc024b3]
- Updated dependencies [458c9b0]
- Updated dependencies [6ec95a0]
  - @nextclaw/channel-extension-feishu@0.1.22-beta.0
  - @nextclaw/channel-extension-weixin@0.1.26-beta.0
  - @nextclaw/mcp@0.2.11-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.41-beta.0
  - @nextclaw/ncp-agent-runtime-next@0.0.13-beta.0
  - @nextclaw/ncp-mcp@0.1.106-beta.0
  - @nextclaw/ncp-toolkit@0.5.35-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.10-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.10-beta.0
  - @nextclaw/runtime@0.3.11-beta.0
  - @nextclaw/shared@0.2.10-beta.0
  - @nextclaw/ncp@0.6.0-beta.0
  - @nextclaw/core@0.14.1-beta.0

## 0.4.0

### Minor Changes

- 226b3cf: Expose an app-facing NextClaw App Client projection for Panel Apps.

### Patch Changes

- 86a0dc8: Inject the standard NextClaw client SDK into authorized folder Panel Apps as `window.nextclaw.client`, with persistent app-level client grants and the existing bridge APIs preserved.
- 240d5ab: Fix runtime child process environments so Service App and NARP stdio launches can resolve the current Node executable after autostart.
- 170c8be: Improve session activity previews so thinking states read as thinking and completed tool calls keep the tool name visible.
- 86acdbe: Publish session run status updates from the agent run request flow, keep realtime running overlays from being overwritten by persisted idle summaries, and remove the unused session run publish API from the runtime-next session state contract.
- Updated dependencies [14c5730]
- Updated dependencies [43da21a]
- Updated dependencies [226b3cf]
- Updated dependencies [0dc6471]
- Updated dependencies [86a0dc8]
- Updated dependencies [240d5ab]
- Updated dependencies [75e0dcb]
- Updated dependencies [86acdbe]
  - @nextclaw/channel-extension-feishu@0.1.21
  - @nextclaw/channel-extension-weixin@0.1.25
  - @nextclaw/mcp@0.2.10
  - @nextclaw/ncp@0.5.29
  - @nextclaw/ncp-agent-runtime@0.3.40
  - @nextclaw/ncp-mcp@0.1.105
  - @nextclaw/ncp-toolkit@0.5.34
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.9
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.9
  - @nextclaw/runtime@0.3.10
  - @nextclaw/shared@0.2.9
  - @nextclaw/ncp-agent-runtime-next@0.0.12
  - @nextclaw/core@0.14.0

## 0.4.0-beta.1

### Minor Changes

- 226b3cf: Expose an app-facing NextClaw App Client projection for Panel Apps.

### Patch Changes

- 240d5ab: Fix runtime child process environments so Service App and NARP stdio launches can resolve the current Node executable after autostart.
- Updated dependencies
- Updated dependencies [226b3cf]
- Updated dependencies [240d5ab]
- Updated dependencies [75e0dcb]
  - @nextclaw/channel-extension-feishu@0.1.21-beta.1
  - @nextclaw/channel-extension-weixin@0.1.25-beta.1
  - @nextclaw/mcp@0.2.10-beta.1
  - @nextclaw/ncp@0.5.29-beta.1
  - @nextclaw/ncp-agent-runtime@0.3.40-beta.1
  - @nextclaw/ncp-agent-runtime-next@0.0.12-beta.1
  - @nextclaw/ncp-mcp@0.1.105-beta.1
  - @nextclaw/ncp-toolkit@0.5.34-beta.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.9-beta.1
  - @nextclaw/runtime@0.3.10-beta.1
  - @nextclaw/shared@0.2.9-beta.1
  - @nextclaw/core@0.14.0-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.9-beta.1

## 0.3.4-beta.0

### Patch Changes

- 86a0dc8: Inject the standard NextClaw client SDK into authorized folder Panel Apps as `window.nextclaw.client`, with persistent app-level client grants and the existing bridge APIs preserved.
- 170c8be: Improve session activity previews so thinking states read as thinking and completed tool calls keep the tool name visible.
- 86acdbe: Publish session run status updates from the agent run request flow, keep realtime running overlays from being overwritten by persisted idle summaries, and remove the unused session run publish API from the runtime-next session state contract.
- Updated dependencies
- Updated dependencies [86a0dc8]
- Updated dependencies [86acdbe]
  - @nextclaw/channel-extension-feishu@0.1.21-beta.0
  - @nextclaw/channel-extension-weixin@0.1.25-beta.0
  - @nextclaw/mcp@0.2.10-beta.0
  - @nextclaw/ncp@0.5.29-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.40-beta.0
  - @nextclaw/ncp-mcp@0.1.105-beta.0
  - @nextclaw/ncp-toolkit@0.5.34-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.9-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.9-beta.0
  - @nextclaw/runtime@0.3.10-beta.0
  - @nextclaw/shared@0.2.9-beta.0
  - @nextclaw/core@0.13.10-beta.0
  - @nextclaw/ncp-agent-runtime-next@0.0.12-beta.0

## 0.3.3

### Patch Changes

- 3061877: Decouple cron jobs from channel delivery settings. Scheduled jobs now ask the agent to call the message tool for notifications, while Weixin sends fail honestly when account, channel, API, or context_token delivery state is unavailable.
- Updated dependencies
- Updated dependencies [3061877]
  - @nextclaw/channel-extension-feishu@0.1.20
  - @nextclaw/mcp@0.2.9
  - @nextclaw/ncp@0.5.28
  - @nextclaw/ncp-agent-runtime@0.3.39
  - @nextclaw/ncp-agent-runtime-next@0.0.11
  - @nextclaw/ncp-mcp@0.1.104
  - @nextclaw/ncp-toolkit@0.5.33
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.8
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.8
  - @nextclaw/runtime@0.3.9
  - @nextclaw/shared@0.2.8
  - @nextclaw/core@0.13.9
  - @nextclaw/channel-extension-weixin@0.1.24

## 0.3.2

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
  - @nextclaw/channel-extension-feishu@0.1.19
  - @nextclaw/channel-extension-weixin@0.1.23
  - @nextclaw/core@0.13.8
  - @nextclaw/mcp@0.2.8
  - @nextclaw/ncp@0.5.27
  - @nextclaw/ncp-agent-runtime@0.3.38
  - @nextclaw/ncp-agent-runtime-next@0.0.10
  - @nextclaw/ncp-mcp@0.1.103
  - @nextclaw/ncp-toolkit@0.5.32
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.7
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.7
  - @nextclaw/runtime@0.3.8
  - @nextclaw/shared@0.2.7

## 0.3.1

### Patch Changes

- Clarify built-in app creator skills so generated Panel Apps and Service Apps do not ask users to restart NextClaw for normal workspace changes.
- Updated dependencies
  - @nextclaw/core@0.13.7
  - @nextclaw/runtime@0.3.7
  - @nextclaw/mcp@0.2.7
  - @nextclaw/ncp-mcp@0.1.102

## 0.3.0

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
  - @nextclaw/channel-extension-feishu@0.1.18
  - @nextclaw/channel-extension-weixin@0.1.22
  - @nextclaw/core@0.13.6
  - @nextclaw/mcp@0.2.6
  - @nextclaw/ncp@0.5.26
  - @nextclaw/ncp-agent-runtime@0.3.37
  - @nextclaw/ncp-agent-runtime-next@0.0.9
  - @nextclaw/ncp-mcp@0.1.101
  - @nextclaw/ncp-toolkit@0.5.31
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.6
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.6
  - @nextclaw/runtime@0.3.6
  - @nextclaw/shared@0.2.6

## 0.2.5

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
  - @nextclaw/channel-extension-feishu@0.1.17
  - @nextclaw/channel-extension-weixin@0.1.21
  - @nextclaw/core@0.13.5
  - @nextclaw/mcp@0.2.5
  - @nextclaw/ncp@0.5.25
  - @nextclaw/ncp-agent-runtime@0.3.36
  - @nextclaw/ncp-agent-runtime-next@0.0.8
  - @nextclaw/ncp-mcp@0.1.100
  - @nextclaw/ncp-toolkit@0.5.30
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.5
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.5
  - @nextclaw/runtime@0.3.5
  - @nextclaw/shared@0.2.5

## 0.2.4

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
  - @nextclaw/channel-extension-feishu@0.1.16
  - @nextclaw/channel-extension-weixin@0.1.20
  - @nextclaw/core@0.13.4
  - @nextclaw/mcp@0.2.4
  - @nextclaw/ncp@0.5.24
  - @nextclaw/ncp-agent-runtime@0.3.35
  - @nextclaw/ncp-agent-runtime-next@0.0.7
  - @nextclaw/ncp-mcp@0.1.99
  - @nextclaw/ncp-toolkit@0.5.29
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.4
  - @nextclaw/runtime@0.3.4
  - @nextclaw/shared@0.2.4

## 0.2.3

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
  - @nextclaw/channel-extension-feishu@0.1.15
  - @nextclaw/channel-extension-weixin@0.1.19
  - @nextclaw/core@0.13.3
  - @nextclaw/mcp@0.2.3
  - @nextclaw/ncp@0.5.23
  - @nextclaw/ncp-agent-runtime@0.3.34
  - @nextclaw/ncp-agent-runtime-next@0.0.6
  - @nextclaw/ncp-mcp@0.1.98
  - @nextclaw/ncp-toolkit@0.5.28
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.3
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.3
  - @nextclaw/runtime@0.3.3
  - @nextclaw/shared@0.2.3

## 0.2.2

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
  - @nextclaw/channel-extension-feishu@0.1.14
  - @nextclaw/channel-extension-weixin@0.1.17
  - @nextclaw/core@0.13.2
  - @nextclaw/mcp@0.2.2
  - @nextclaw/ncp@0.5.22
  - @nextclaw/ncp-agent-runtime@0.3.33
  - @nextclaw/ncp-agent-runtime-next@0.0.5
  - @nextclaw/ncp-mcp@0.1.97
  - @nextclaw/ncp-toolkit@0.5.27
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.2
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.2
  - @nextclaw/runtime@0.3.2
  - @nextclaw/shared@0.2.2

## 0.2.1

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
  - @nextclaw/channel-extension-feishu@0.1.13
  - @nextclaw/channel-extension-weixin@0.1.16
  - @nextclaw/core@0.13.1
  - @nextclaw/mcp@0.2.1
  - @nextclaw/ncp@0.5.21
  - @nextclaw/ncp-agent-runtime@0.3.32
  - @nextclaw/ncp-agent-runtime-next@0.0.4
  - @nextclaw/ncp-mcp@0.1.96
  - @nextclaw/ncp-toolkit@0.5.26
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.1
  - @nextclaw/runtime@0.3.1
  - @nextclaw/shared@0.2.1

## 0.2.0

### Minor Changes

- Release the NextClaw lightweight app platform as a minor feature line.

  Panel Apps now receive developer-friendly bridge results: service action lists resolve to arrays, service action invokes resolve to business payloads, and built-in app creator skills document the canonical Panel + Service + Agent contract.

### Patch Changes

- Updated dependencies
  - @nextclaw/core@0.13.0
  - @nextclaw/mcp@0.2.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.2.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.2.0
  - @nextclaw/runtime@0.3.0
  - @nextclaw/shared@0.2.0
  - @nextclaw/channel-extension-feishu@0.1.12
  - @nextclaw/channel-extension-weixin@0.1.15
  - @nextclaw/ncp-mcp@0.1.95

## 0.1.17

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
  - @nextclaw/channel-extension-feishu@0.1.11
  - @nextclaw/channel-extension-weixin@0.1.14
  - @nextclaw/core@0.12.27
  - @nextclaw/mcp@0.1.92
  - @nextclaw/ncp@0.5.20
  - @nextclaw/ncp-agent-runtime@0.3.31
  - @nextclaw/ncp-agent-runtime-next@0.0.3
  - @nextclaw/ncp-mcp@0.1.94
  - @nextclaw/ncp-toolkit@0.5.25
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.19
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.20
  - @nextclaw/runtime@0.2.59
  - @nextclaw/shared@0.1.14

## 0.1.16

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
  - @nextclaw/channel-extension-feishu@0.1.10
  - @nextclaw/channel-extension-weixin@0.1.13
  - @nextclaw/core@0.12.26
  - @nextclaw/mcp@0.1.91
  - @nextclaw/ncp@0.5.19
  - @nextclaw/ncp-agent-runtime@0.3.30
  - @nextclaw/ncp-agent-runtime-next@0.0.2
  - @nextclaw/ncp-mcp@0.1.93
  - @nextclaw/ncp-toolkit@0.5.24
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.18
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.19
  - @nextclaw/runtime@0.2.58
  - @nextclaw/shared@0.1.13

## 0.1.15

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
  - @nextclaw/channel-extension-feishu@0.1.9
  - @nextclaw/channel-extension-weixin@0.1.12
  - @nextclaw/core@0.12.25
  - @nextclaw/mcp@0.1.90
  - @nextclaw/ncp@0.5.18
  - @nextclaw/ncp-agent-runtime@0.3.29
  - @nextclaw/ncp-mcp@0.1.92
  - @nextclaw/ncp-toolkit@0.5.23
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18
  - @nextclaw/runtime@0.2.57
  - @nextclaw/shared@0.1.12
  - @nextclaw/ncp-agent-runtime-next@0.0.1

## 0.1.15-beta.7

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
  - @nextclaw/channel-extension-feishu@0.1.9-beta.7
  - @nextclaw/channel-extension-weixin@0.1.12-beta.7
  - @nextclaw/core@0.12.25-beta.7
  - @nextclaw/mcp@0.1.90-beta.7
  - @nextclaw/ncp@0.5.18-beta.7
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.7
  - @nextclaw/ncp-agent-runtime-next@0.0.1-beta.7
  - @nextclaw/ncp-mcp@0.1.92-beta.7
  - @nextclaw/ncp-toolkit@0.5.23-beta.7
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.7
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.7
  - @nextclaw/runtime@0.2.57-beta.7
  - @nextclaw/shared@0.1.12-beta.7

## 0.1.15-beta.6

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
  - @nextclaw/channel-extension-feishu@0.1.9-beta.6
  - @nextclaw/channel-extension-weixin@0.1.12-beta.6
  - @nextclaw/core@0.12.25-beta.6
  - @nextclaw/mcp@0.1.90-beta.6
  - @nextclaw/ncp@0.5.18-beta.6
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.6
  - @nextclaw/ncp-agent-runtime-next@0.0.1-beta.6
  - @nextclaw/ncp-mcp@0.1.92-beta.6
  - @nextclaw/ncp-toolkit@0.5.23-beta.6
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.6
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.6
  - @nextclaw/runtime@0.2.57-beta.6
  - @nextclaw/shared@0.1.12-beta.6

## 0.1.15-beta.5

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
  - @nextclaw/channel-extension-feishu@0.1.9-beta.5
  - @nextclaw/channel-extension-weixin@0.1.12-beta.5
  - @nextclaw/core@0.12.25-beta.5
  - @nextclaw/mcp@0.1.90-beta.5
  - @nextclaw/ncp@0.5.18-beta.5
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.5
  - @nextclaw/ncp-agent-runtime-next@0.0.1-beta.5
  - @nextclaw/ncp-mcp@0.1.92-beta.5
  - @nextclaw/ncp-toolkit@0.5.23-beta.5
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.5
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.5
  - @nextclaw/runtime@0.2.57-beta.5
  - @nextclaw/shared@0.1.12-beta.5

## 0.1.15-beta.4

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
  - @nextclaw/channel-extension-feishu@0.1.9-beta.4
  - @nextclaw/channel-extension-weixin@0.1.12-beta.4
  - @nextclaw/core@0.12.25-beta.4
  - @nextclaw/mcp@0.1.90-beta.4
  - @nextclaw/ncp@0.5.18-beta.4
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.4
  - @nextclaw/ncp-agent-runtime-next@0.0.1-beta.4
  - @nextclaw/ncp-mcp@0.1.92-beta.4
  - @nextclaw/ncp-toolkit@0.5.23-beta.4
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.4
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.4
  - @nextclaw/runtime@0.2.57-beta.4
  - @nextclaw/shared@0.1.12-beta.4

## 0.1.15-beta.3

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
  - @nextclaw/channel-extension-feishu@0.1.9-beta.3
  - @nextclaw/channel-extension-weixin@0.1.12-beta.3
  - @nextclaw/core@0.12.25-beta.3
  - @nextclaw/mcp@0.1.90-beta.3
  - @nextclaw/ncp@0.5.18-beta.3
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.3
  - @nextclaw/ncp-agent-runtime-next@0.0.1-beta.3
  - @nextclaw/ncp-mcp@0.1.92-beta.3
  - @nextclaw/ncp-toolkit@0.5.23-beta.3
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.3
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.3
  - @nextclaw/runtime@0.2.57-beta.3
  - @nextclaw/shared@0.1.12-beta.3

## 0.1.15-beta.2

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
  - @nextclaw/channel-extension-feishu@0.1.9-beta.2
  - @nextclaw/channel-extension-weixin@0.1.12-beta.2
  - @nextclaw/core@0.12.25-beta.2
  - @nextclaw/mcp@0.1.90-beta.2
  - @nextclaw/ncp@0.5.18-beta.2
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.2
  - @nextclaw/ncp-agent-runtime-next@0.0.1-beta.2
  - @nextclaw/ncp-mcp@0.1.92-beta.2
  - @nextclaw/ncp-toolkit@0.5.23-beta.2
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.2
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.2
  - @nextclaw/runtime@0.2.57-beta.2
  - @nextclaw/shared@0.1.12-beta.2

## 0.1.15-beta.1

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
  - @nextclaw/channel-extension-feishu@0.1.9-beta.1
  - @nextclaw/channel-extension-weixin@0.1.12-beta.1
  - @nextclaw/core@0.12.25-beta.1
  - @nextclaw/mcp@0.1.90-beta.1
  - @nextclaw/ncp@0.5.18-beta.1
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.1
  - @nextclaw/ncp-agent-runtime-next@0.0.1-beta.1
  - @nextclaw/ncp-mcp@0.1.92-beta.1
  - @nextclaw/ncp-toolkit@0.5.23-beta.1
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.1
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.1
  - @nextclaw/runtime@0.2.57-beta.1
  - @nextclaw/shared@0.1.12-beta.1

## 0.1.15-beta.0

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
  - @nextclaw/channel-extension-feishu@0.1.9-beta.0
  - @nextclaw/channel-extension-weixin@0.1.12-beta.0
  - @nextclaw/core@0.12.25-beta.0
  - @nextclaw/mcp@0.1.90-beta.0
  - @nextclaw/ncp@0.5.18-beta.0
  - @nextclaw/ncp-agent-runtime@0.3.29-beta.0
  - @nextclaw/ncp-mcp@0.1.92-beta.0
  - @nextclaw/ncp-toolkit@0.5.23-beta.0
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.17-beta.0
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.18-beta.0
  - @nextclaw/runtime@0.2.57-beta.0
  - @nextclaw/shared@0.1.12-beta.0
  - @nextclaw/ncp-agent-runtime-next@0.0.1-beta.0

## 0.1.14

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
  - @nextclaw/channel-extension-feishu@0.1.8
  - @nextclaw/channel-extension-weixin@0.1.11
  - @nextclaw/core@0.12.24
  - @nextclaw/mcp@0.1.89
  - @nextclaw/ncp@0.5.17
  - @nextclaw/ncp-agent-runtime@0.3.28
  - @nextclaw/ncp-mcp@0.1.91
  - @nextclaw/ncp-toolkit@0.5.22
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.16
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.17
  - @nextclaw/openclaw-compat@1.0.24
  - @nextclaw/runtime@0.2.56
  - @nextclaw/shared@0.1.11

## 0.1.13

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
  - @nextclaw/channel-extension-feishu@0.1.7
  - @nextclaw/channel-extension-weixin@0.1.10
  - @nextclaw/core@0.12.23
  - @nextclaw/mcp@0.1.88
  - @nextclaw/ncp@0.5.16
  - @nextclaw/ncp-agent-runtime@0.3.27
  - @nextclaw/ncp-mcp@0.1.90
  - @nextclaw/ncp-toolkit@0.5.21
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.15
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.16
  - @nextclaw/openclaw-compat@1.0.23
  - @nextclaw/runtime@0.2.55
  - @nextclaw/shared@0.1.10

## 0.1.12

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
  - @nextclaw/channel-extension-feishu@0.1.6
  - @nextclaw/channel-extension-weixin@0.1.9
  - @nextclaw/core@0.12.22
  - @nextclaw/mcp@0.1.87
  - @nextclaw/ncp@0.5.15
  - @nextclaw/ncp-agent-runtime@0.3.26
  - @nextclaw/ncp-mcp@0.1.89
  - @nextclaw/ncp-toolkit@0.5.20
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.14
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.15
  - @nextclaw/openclaw-compat@1.0.22
  - @nextclaw/runtime@0.2.54
  - @nextclaw/shared@0.1.9

## 0.1.11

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
  - @nextclaw/channel-extension-feishu@0.1.5
  - @nextclaw/channel-extension-weixin@0.1.8
  - @nextclaw/core@0.12.21
  - @nextclaw/mcp@0.1.86
  - @nextclaw/ncp@0.5.14
  - @nextclaw/ncp-agent-runtime@0.3.25
  - @nextclaw/ncp-mcp@0.1.88
  - @nextclaw/ncp-toolkit@0.5.19
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.13
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.14
  - @nextclaw/openclaw-compat@1.0.21
  - @nextclaw/runtime@0.2.53
  - @nextclaw/shared@0.1.8

## 0.1.10

### Patch Changes

- Updated dependencies
  - @nextclaw/ncp-agent-runtime@0.3.24
  - @nextclaw/ncp-toolkit@0.5.18

## 0.1.9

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
  - @nextclaw/channel-extension-feishu@0.1.4
  - @nextclaw/channel-extension-weixin@0.1.7
  - @nextclaw/core@0.12.20
  - @nextclaw/mcp@0.1.85
  - @nextclaw/ncp@0.5.13
  - @nextclaw/ncp-agent-runtime@0.3.23
  - @nextclaw/ncp-mcp@0.1.87
  - @nextclaw/ncp-toolkit@0.5.18
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.12
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.13
  - @nextclaw/openclaw-compat@1.0.20
  - @nextclaw/runtime@0.2.52
  - @nextclaw/shared@0.1.7

## 0.1.8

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
  - @nextclaw/mcp@0.1.84
  - @nextclaw/ncp@0.5.12
  - @nextclaw/ncp-agent-runtime@0.3.22
  - @nextclaw/ncp-http-agent-server@0.3.24
  - @nextclaw/ncp-mcp@0.1.86
  - @nextclaw/ncp-toolkit@0.5.17
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.11
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.11
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.12
  - @nextclaw/openclaw-compat@1.0.19
  - @nextclaw/runtime@0.2.51
  - @nextclaw/shared@0.1.6

## 0.1.7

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
  - @nextclaw/mcp@0.1.83
  - @nextclaw/ncp@0.5.11
  - @nextclaw/ncp-agent-runtime@0.3.21
  - @nextclaw/ncp-http-agent-server@0.3.23
  - @nextclaw/ncp-mcp@0.1.85
  - @nextclaw/ncp-toolkit@0.5.16
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.10
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.10
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.11
  - @nextclaw/openclaw-compat@1.0.18
  - @nextclaw/runtime@0.2.50
  - @nextclaw/shared@0.1.5

## 0.1.6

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
  - @nextclaw/mcp@0.1.82
  - @nextclaw/ncp@0.5.10
  - @nextclaw/ncp-agent-runtime@0.3.20
  - @nextclaw/ncp-http-agent-server@0.3.22
  - @nextclaw/ncp-mcp@0.1.84
  - @nextclaw/ncp-toolkit@0.5.15
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.9
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.9
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.10
  - @nextclaw/openclaw-compat@1.0.17
  - @nextclaw/runtime@0.2.49
  - @nextclaw/shared@0.1.4

## 0.1.5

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
  - @nextclaw/core@0.12.16
  - @nextclaw/mcp@0.1.81
  - @nextclaw/ncp@0.5.9
  - @nextclaw/ncp-agent-runtime@0.3.19
  - @nextclaw/ncp-http-agent-server@0.3.21
  - @nextclaw/ncp-mcp@0.1.83
  - @nextclaw/ncp-toolkit@0.5.14
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.8
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.8
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.9
  - @nextclaw/openclaw-compat@1.0.16
  - @nextclaw/runtime@0.2.48
  - @nextclaw/shared@0.1.3

## 0.1.4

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
  - @nextclaw/core@0.12.15
  - @nextclaw/mcp@0.1.80
  - @nextclaw/ncp@0.5.8
  - @nextclaw/ncp-agent-runtime@0.3.18
  - @nextclaw/ncp-http-agent-server@0.3.20
  - @nextclaw/ncp-mcp@0.1.82
  - @nextclaw/ncp-toolkit@0.5.13
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.7
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.7
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.8
  - @nextclaw/openclaw-compat@1.0.15
  - @nextclaw/runtime@0.2.47
  - @nextclaw/shared@0.1.2

## 0.1.3

### Patch Changes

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

- Updated dependencies
  - @nextclaw/core@0.12.14
  - @nextclaw/mcp@0.1.79
  - @nextclaw/ncp@0.5.7
  - @nextclaw/ncp-agent-runtime@0.3.17
  - @nextclaw/ncp-http-agent-server@0.3.19
  - @nextclaw/ncp-mcp@0.1.81
  - @nextclaw/ncp-toolkit@0.5.12
  - @nextclaw/nextclaw-hermes-acp-bridge@0.1.6
  - @nextclaw/nextclaw-ncp-runtime-http-client@0.1.6
  - @nextclaw/nextclaw-ncp-runtime-stdio-client@0.1.7
  - @nextclaw/openclaw-compat@1.0.14
  - @nextclaw/runtime@0.2.46
  - @nextclaw/shared@0.1.1

## 0.1.2

### Patch Changes

- a11f4fd: Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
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
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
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

- Updated dependencies [0251268]
- Updated dependencies [2418020]
- Updated dependencies [a5da9d6]
- Updated dependencies [1600643]
- Updated dependencies [223037c]
  - @nextclaw/ncp@0.5.6

## 0.1.2-beta.6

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
  - @nextclaw/ncp@0.5.6-beta.4

## 0.1.2-beta.5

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
  - @nextclaw/ncp@0.5.6-beta.3

## 0.1.2-beta.4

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
  - @nextclaw/ncp@0.5.6-beta.2

## 0.1.2-beta.3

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
  - @nextclaw/ncp@0.5.6-beta.1

## 0.1.2-beta.2

### Patch Changes

- Auto-generated patch release for packages with meaningful drift after their latest version commit.

  Packages:
  - @nextclaw/agent-chat
  - @nextclaw/app-runtime
  - @nextclaw/app-sdk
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
  - @nextclaw/kernel
  - @nextclaw/mcp
  - @nextclaw/ncp-agent-runtime
  - @nextclaw/ncp-http-agent-client
  - @nextclaw/ncp-http-agent-server
  - @nextclaw/ncp-mcp
  - @nextclaw/ncp-react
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

## 0.1.2-beta.1

### Patch Changes

- Updated dependencies
  - @nextclaw/ncp@0.5.6-beta.0

## 0.1.1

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
  - @nextclaw/ncp@0.5.5
