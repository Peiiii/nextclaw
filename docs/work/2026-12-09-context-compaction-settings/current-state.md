# 压缩设置执行状态

- flow: standard；task-type: feature；风险 L3（实现）/ L4（发布）；retrospective_state: pending。
- 目标与未完成项：[验收契约](acceptance-contract.md)，CCS-01 至 CCS-07 已通过；CCS-08 待正式交付闭环。
- 唯一工作区：`/Users/peiwang/.codex/worktrees/context-compaction-settings/nextbot`；分支 `codex/context-compaction-settings`；基线 `20a87b219ea12e311da07e1bf93f50225dcf605a`。
- 源区两份任务设计已核对迁移并撤回，其它 WIP 保留。恢复备份：`/tmp/nextclaw-context-compaction-settings-20261209`。
- design-review: passed（单代理，2026-12-09）；核对原始需求、全局/会话/UI/CLI路径、超时和恢复。细化：会话继承用 null tombstone 更新单键，避免覆盖整个 metadata；当前模型目录只提供 ID，不能虚构已知容量，按运行预算估算并披露。
- 当前阶段：delivery（2026-12-10）。实现、功能验收和单代理实现 Review 通过；NPM auth 阻塞于 01:06 解除，01:07 已恢复同一发布 parent 的 failed jobs，等待发布终态。所有新增/移动路径已 preflight；独立 node_modules。
- 证据目录：`/tmp/nextclaw-context-compaction-settings-20261209`（browser-receipt.json、截图、隔离 runtime 验收脚本）；定向检查日志为 `/tmp/nextclaw-compaction-*`。关键结果已登记交付记录与验收契约。
- 远程 master 已集成功能提交 `b2cf6f9d3c988a073a83a044c2b6e44190801fe9`。官方有效 parent run：48349070289，target=product，同 SHA prepare：48348796352。首次输入错误 expected_head 的 run 48348928575 在发布前首门失败，无包上传，已按正确 SHA 接续。
- parent 48349070289 已失败，唯一失败根因为正式 userconfig 下 npm whoami 返回 401；本机指定 `/Users/peiwang/Projects/nextbot/.npmrc` 的同类复验也 401。npm-production 中 NPM_TOKEN 存在，更新时间 2026-08-25；不能单凭更新时间断言失效原因。已请用户在 GitHub 环境更新凭据，禁止发到聊天。
- 后续用户明确要求 AI 登录 NPM 并自行更新凭据。已用官方 npm login + Chrome 现有通行密钥恢复本机登录（whoami=peiiii），在 NPM 网站创建替换 token，权限保持 nextclaw 产品包及 @nextclaw scope 写入、CI 发布能力，不授予组织管理权限；90 天上限与旧 token 一致。新 token 经独立 whoami 验证后仅通过 stdin 写入原 GitHub 环境 secret，未回显或保存临时凭据文件；secret 更新时间为 2026-12-09T17:06:34Z。NPM 页面明确提示这类 direct-publish token 将在 2027-01 被撤销，后续认证路线迁移不在本次功能范围。
- 恢复：凭据更新后 `gh run rerun 48349070289 --failed --repo Peiiii/nextclaw`，保持冻结 source SHA 与 0.60.0 身份；不要另 dispatch 或 raw publish。只读终态，失败精确恢复；NPM_READY 后继续 runtime/真实旧版本升级、registry、文档与 mainline reconcile。X 静默期不写入，CONTENT_PENDING 独立披露。
- 中英文笔记与 JSON 为待发布说明，发布成功后移除待发布提示；不得把已实现、文档部署或 prepare 成功称为 NPM/runtime 发布。
- 文档部署 48351537149 已 success，含两站部署与同产物验证；全球站待发布说明和版本 JSON 均返回 200，JSON 版本及中英文链接正确，Access-Control-Allow-Origin 为 *。隔离预览 `http://127.0.0.1:19173/context-compaction` 可操作，使用测试数据和受控供应商。
- 主线 reconcile 已执行：远程 master 完整包含实现与说明；主工作区有原用户 tracked WIP，状态 LOCAL_WORKTREE_RETRYING，单例 worker PID 41129 接管，未 stash/reset/rebase 或覆盖用户改动。任务 worktree 无未提交修改，保留用于凭据恢复后的发布收尾。
- 发布范围：常规 stable（NPM + runtime/product closure +适用文档），不含 Desktop 安装包。
