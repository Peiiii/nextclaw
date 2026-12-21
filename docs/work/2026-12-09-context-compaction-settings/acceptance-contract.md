# 压缩设置验收契约

- contract-id: context-compaction-settings-20261209
- parent-goal: 按最终设计提供持久压缩设置、动态预算和单会话要求，AI 验收通过后发布 NextClaw 正式版。
- scope-revision: 5（2026-12-14：客户本人补充执行时机；在正式Desktop运行包复现并定位500，补实际打包链路回归，原源码/恢复/测试集合同保留）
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

## 客户故障修复与全平台追加验收

本轮目标与授权：用户 2026-12-10 提供两张反馈截图，要求“复现、定位、修复、验证，确定没问题之后再发布”，并明确包含尚未发布的桌面端。原始材料见交付日志新增章节。两张截图不证明同一根因；客户所称“字符大小”对应哪个设置、400 详细响应、版本/供应商/模型均未确认。

| ID | Required | 可观察标准 | Status | 当前证据 |
| --- | --- | --- | --- | --- |
| CCS-09 | true | 沿实际压缩入口复现并定位容量相关失败与运行中失败，分别保存触发条件、修前判定与证据边界 | passed | 正式Desktop0.59.11实际serve链路：模型无首token及真正exec执行各三次text/plain500，空闲200；同例NPM409。包中两个错误类构造器身份失配，隔离单点修正即两阶段JSON409。Electron内置Node24.18.1亦重现旧包失败。源容量同例另验 |
| CCS-10 | true | 容量相关根因修复，合法预算内可压缩，无需临时调大设置；模型/供应商拒绝保留可诊断事实，不能吞错或伪成功 | passed | 实际候选包在240000/50000预算发送651766源字符，175条覆盖原文全部完整并推进；旧包524279字符、178条均缩短。同一打包链路中模拟客户原文429/内容拒绝，修后返回具体JSON业务失败并保留旧摘要和12条历史。客户补充的原始上游状态为429；不声称复现另一个没有原始响应的历史400或绕过供应商限制 |
| CCS-11 | true | 任务运行中请求压缩能在安全步骤衔接，状态可观察，无需用户停任务；重复请求、结束/取消及并发不造成重复压缩、丢失进度或错误安装 | passed | 实际Native引擎+工具/末轮/取消三分支：同requestId、一次摘要、工具只执行一次，下一轮前压缩，取消不调用摘要。SessionRun排他/队列唤醒/取消回归通过。仅证明跨平台运行逻辑，不冒充Windows安装验收 |
| CCS-12 | true | 原触发链路、相邻回归、匹配 tsc、实际 API/UI 与安装产物验证通过，既有 checkpoint/history 和设置持久化不退化，Review 无未关闭问题 | passed | 匹配tsc、76快集、真实UI刷新/冷恢复及Review通过；正式Desktop49302477216五平台构建及适用安装启动通过，四匹配平台Electron24.18.1实际包压缩全部通过：busy409、同id四次202、一次摘要/工具、历史保留、651766字符/175条完整。Windowsarm64交叉构建，未声称原生运行。原Windows Portable环境失败由workflow宿主隔离修复并在正式同一构建复验通过 |
| CCS-13 | true | 验收后完整正式发布：NPM/Runtime/文档、Desktop 五平台产物、签名更新通道及适用 APT/安装升级均闭合 | passed | parent49295844167于2026-12-14 22:21（Asia/Shanghai）success：NPM0.60.1、四平台Node20/22/24/26安装、Runtime及旧版真实升级、Desktop0.0.314/v0.60.1-desktop.1全部完成；正式30资产、签名更新通道、公开manifest与APT通过原closure。说明沿本版本双语JSON生成，未重复发布0.60.0 |
| CCS-14 | true | 按 #74 的 240000/50000、长历史、旧 recovery 场景复现并修复源上限与不推进/重复失败；不能一律删除仍有真实缺失证据的 recovery，也不能安装未完成或超长摘要 | passed | CC-001正式0.59.11重现#74原句，候选自然结束并推进；continuity覆盖已有5406检查点/恢复标记、字段缩短后可用摘要、重复检查不再调用模型，length/空摘要/超长输出仍不安装。200条中性工作窗口重放相同违约点，未读取客户私有5000+journal |
| CCS-15 | true | Native 空闲/忙碌手动压缩均及时确认接收，实际结果可在刷新后读取；超过前端 30 秒仍不得误报失败或因请求结束而取消后台摘要 | passed | CC-003同一30秒SDK/35秒本地HTTP：旧包30008ms超时但后台成功，候选35ms确认、35142ms完成。实际UI回车执行202确认，等待/完成状态刷新保留、pageerror=0，36秒；忙碌Native三分支另验。旧同步SDK仍等待实际完成 |
| CCS-16 | true | 压缩故障持续进入同一回归测试集，区分修前复现与修后结果，按快/慢/人工成本分层，未复现不计通过 | passed | b3bcb0eee已提交推送：8类case、快集入口、包级同例对照脚本及Validation发现路由；快集约2秒、无外部模型费，35/90秒慢例由程序等待，未建立常驻AI扫描或额外测试平台 |
