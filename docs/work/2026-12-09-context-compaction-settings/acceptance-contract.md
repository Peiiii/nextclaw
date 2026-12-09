# 压缩设置验收契约

- contract-id: context-compaction-settings-20261209
- parent-goal: 按最终设计提供持久压缩设置、动态预算和单会话要求，AI 验收通过后发布 NextClaw 正式版。
- scope-revision: 1
- 来源：[设计](../../designs/2026-12-09-context-compaction-settings.design.md)、[原始输入](../../logs/2026-12-09-context-compaction-settings/README.md#原始输入与约束)。
- 用户授权：2026-12-09 明确要求“按这个方案设定目标，落地验证并发布，前提验收通过”；由 AI 判断通过后执行，无额外人工发布审批。

| ID | Required | 可观察标准 | Status | 当前证据 |
| --- | --- | --- | --- | --- |
| CCS-01 | true | 设置页可修改四项全局设置，刷新、重启后保留；旧配置获得新默认，不覆盖其它配置 | passed | 实际设置页保存 600 秒/20%/12000 token；刷新及隔离服务重启后 GET 保留；schema roundtrip 与配置边界测试通过 |
| CCS-02 | true | 默认压缩允许实际 90 秒响应，短时限和取消可结束请求，迟到结果不安装 | passed | 实际 HTTP/正式 OpenAI adapter 等待 90 秒成功；可配置 2 秒、取消和迟到响应定向测试通过；kernel 59 tests /92.09 秒 |
| CCS-03 | true | 小中大窗口原文与摘要预算动态变化；显式摘要上限生效，配对、固定上下文和容量限制不退化 | passed | core 20 tests；kernel 预算、投影和失败恢复测试；真实 checkpoint targetSummaryTokens=12000、degraded=false |
| CCS-04 | true | UI 可修改会话要求，空值与恢复继承正确，两会话互不影响，下一次压缩生效 | passed | UI 两会话隔离、实际供应商收到会话要求；manager 与 UI 空值/继承恢复测试；手动和自动运行快照测试 |
| CCS-05 | true | 对象级 CLI 查询、修改、重置全局/会话设置；插件可复用，不需要独立官方插件 | passed | 构建后真实 CLI 全局 set/get/reset 及会话 set/API 交叉读回；新进程保持配置；三叶命令中英文全集测试通过 |
| CCS-06 | true | 手动与自动压缩使用相同设置；不支持的 runtime 明确披露并拒绝伪生效 | passed | settings snapshot manual/automatic 两分支；manager/HTTP 非 Native 拒绝写入，视图 supported=false；UI 按该标志禁用 |
| CCS-07 | true | 类型检查、定向回归、UI 渲染和交互验收、实现 Review 当前有效且通过 | passed | core/kernel/server/service/nextclaw/UI/agent-chat-ui tsc；UI 12、HTTP 7、命令文档 2 tests；实际浏览器零 pageerror、手机无溢出、焦点恢复；维护性 0 error；Review 无未关闭 finding |
| CCS-08 | true | 文档、命令全集和资源同步，主线集成，NPM/runtime 正式发布及安装后冒烟闭合 | passed | 远程 master 完整集成；NPM 登录/原环境凭据轮换由 AI 完成，0.60.0 的 parent 48349070289 attempt 4 success（四平台 Node、稳定 Runtime、旧版升级）。空缓存正式安装 CLI/UI 与标准 launcher 冒烟通过；GitHub Release 双语与四平台资产正确；最终 Docs Deploy 48369457973 success，线上双语笔记无待发布提示、JSON/CORS 正确。主工作区既有 WIP 由 reconcile 单例 worker 自动接管；静默期社交 CONTENT_PENDING 不阻塞 target=product |

不变量：配置、预算、journal 与安装复用原 owner；不增加摘要引擎接管、后台预压缩、Agent/供应商继承或独立插件。不能用 fake timer 代替 CCS-02 的实际等待。
