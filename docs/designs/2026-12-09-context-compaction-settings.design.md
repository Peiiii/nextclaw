# 上下文压缩设置：过度设计审计与最终方案

## 状态与范围

2026-12-09 完成竞品对照、过度设计审计和方案 Review；用户随后授权实现、验收与发布。2026-12-10 已完成实现与功能验收，发布状态以[交付记录](../logs/2026-12-09-context-compaction-settings/README.md)为准。`design-document: required`。

用户原始需求：慢供应商压缩超过现有超时，手改 300 秒可成功但升级丢失；希望压缩范围随上下文窗口变化，能提高摘要细节保留量；希望插件能修改默认或单个会话的压缩提示词。此次用户要求 AI 自行检查过度设计并决定最终具体方案。

本设计只覆盖 NextClaw Native runtime 的压缩设置，不重写历史、恢复、索引或摘要算法。沿用 [压缩韧性设计](2026-10-19-context-compaction-resilience.design.md) 的历史、候选、安装与失败恢复合同；仅替换其固定 60 秒默认值。其它 runtime 使用自身压缩协议，界面与管理入口必须明确返回不支持的选项，不宣称这些设置可以改变 Codex 远端摘要。

## 审计结论

上一轮提出的四层继承、完整摘要接管、同时开放比例与固定值模式，以及新增分段归纳机制超出当前必要范围。参考竞品证明能力可行，不证明需要一起建设。

| 候选 | 判断 |
| --- | --- |
| 只把 60 秒改为 300 秒 | 改动小，但不能持久覆盖、调节细节或定制会话要求，不满足原始需求 |
| 四层配置 + 多种预算模式 + 可替换摘要后端 | 能覆盖需求，但引入无当前消费者的层级、冲突处理和独立生命周期，删除 |
| 全局四项设置 + 单会话压缩要求覆盖 | 选定；满足本次使用路径，复用现有压缩与配置 owner |

命中原则：information-expert、single-complete-owner、simple-structure-first、evidence-before-generality。压缩预算由现有预算 owner 决定，界面与插件只提交用户选择。不给插件覆盖历史范围、安装状态或失败恢复的权力。

## 最小用户链路

用户从设置中的“上下文压缩”进入，看到 300 秒默认超时、16% 最近原文保留比例、自动摘要长度和空的额外压缩要求。全局页没有唯一当前模型，展示自动计算规则；实际预算以会话压缩诊断为准，并可改填 token 上限。保存后得到生效反馈；新压缩使用新设置，正在运行的压缩使用启动时的快照。

用户继续原会话，在现有会话操作菜单的“压缩要求”中填写“保留实验参数和失败原因”；只对当前会话生效，并能恢复为“使用全局要求”。随后手动压缩或等待自动压缩。运行中显示状态并支持取消；完成后显示实际压缩结果，失败时显示真实原因，继续沿原恢复合同处理。

升级和刷新后全局设置、会话要求仍保留。修改要求只影响后续压缩，不声称可以补回旧摘要已遗漏的事实。

插件作者通过对象级管理入口查询、修改或恢复全局设置，或指定 session ID 修改该会话的压缩要求；与人工 UI 使用同一 owner。首版不增加摘要 hook 或替换引擎，插件若依赖完整替换系统模板，此项明确不覆盖。

## 全局设置与预算

设置存入现有用户配置，拟定字段为顶层 `contextCompaction`；不放入安装目录，不创建新存储。只有以下四个用户参数：

| 字段 | 默认 | 合同 |
| --- | --- | --- |
| `timeoutSeconds` | `300` | 摘要生成阶段的总时限，包含该阶段的传输重试；正整数且转毫秒后不超过 Node timer 的有效范围 |
| `retainRecentRatio` | `0.16` | 最近原文预算占下述可用会话预算的比例；范围 0–0.35，沿用现有 35% 安全上限 |
| `summaryMaxTokens` | 不设置，自动 | 填写时覆盖自动摘要目标上限，正整数且至少为既有最小摘要预算 256；留空恢复自动，不是承诺生成长度 |
| `instructions` | 空字符串 | 附加保留重点；不替换内置基础摘要模板 |

触发时机继续使用现有 ContextWindowBudgetService 与 reservedContextTokens，不新增触发阈值设置。正常聊天供应商的连接/空闲超时继续归原传输 owner，本次不再建设一套网络超时系统；实施须核实更短的传输超时不能静默抵消用户的压缩设置。

预算定义：由现有预算 owner 以当前 Native runtime 的 `contextTokens`、所选模型已知的实际输入/上下文容量共同解析有效输入预算，已知上限取更小值，不使用模型宣传窗口。第三方模型容量未知时沿用用户配置并显示“按配置估算”，不伪称自动识别。扣除既有 reserve、安全边界与固定 envelope 后，得到可变会话预算 B；上下文容量与输入容量口径不同时，由同一 owner 处理正常输出预留，不能重复扣除。摘要与保留原文都从同一预算计算。

- 最近原文目标预算为 `floor(B * retainRecentRatio)`，沿用当前完整消息/工具配对边界选择规则和可用空间限制；不按字符或消息条数切割。
- 未设置 summaryMaxTokens 时，自动摘要目标为 `min(16000, floor(B * 0.05))`，在足够空间下至少为既有最小摘要预算 256；填写后以用户值替代这个自动目标，不再受 5% 或自动 16,000 上限限制。两者均须与现有摘要可安装预算及摘要模型实际输出能力取允许值。保留既有可用摘要空间份额约束；不足最小摘要预算时沿现有容量错误/恢复路径，不强行挤入。
- 5% 是内部初始默认，不增加第五个用户开关。16% 和 5% 是本次明确选择的可调试初值，不是跨模型质量最优结论；实施以容量与连续性验证判断是否需要修订。
- 供应商生成 cap 与可见摘要 cap 分开处理，继续使用现有预算计算路径。输入请求、模板和输出预留必须同时装入摘要模型窗口。
- 输入拟合继续复用现有 source fit 与截断诊断；不新增“最大压缩输入字符数”选项，不引入多批滚动归纳。未进入摘要的来源仍沿原归档/恢复合同标明，不把截断当完整归纳。

较大模型默认摘要可以超过原 4,000 token；达到 16,000 token 后自动目标不继续增长，用户可以填写更高上限。用户也可以在中小窗口中填写高于 5% 的目标以保留更多细节。提高上限只允许更多细节，不会强制填满或突破实际剩余空间；UI 返回实际可用值及受限原因，不能让保存成功暗示一定达到填写值。

## 单会话要求与插件边界

只提供“全局 → 当前会话”两层。会话仅覆盖 `instructions`，不提供每会话超时或预算副本；不新增 Agent 层和 provider/model 策略表。

会话值存入现有 session metadata 的独立键 `context_compaction_instructions`。键不存在或 null 表示继承全局；空字符串表示本会话不附加要求；恢复默认原子写入 null tombstone。修改经过 SessionManager 的 metadata mutation；不能通过整体覆盖 metadata 丢失已有键。

最终摘要指令为内置基础模板加当前生效的附加要求。内核的预算、来源身份和恢复约束不属于可编辑提示词，继续由代码持有。

对象级 CLI：`nextclaw context-compaction settings get|set|reset`。无 `--session` 管理全局；指定 `--session <id>` 只允许 instructions 的查询、修改和恢复。读操作返回有效值、来源与当前 runtime 支持情况；修改操作先校验再持久化。UI、CLI、已授权本地插件复用同一 kernel 管理操作；首版不为插件额外新增 SDK transport 或能力注册体系。插件从其它宿主调用的专门 SDK 接入不在首版合同内。

## Owner、传播与失败边界

- core 配置 schema/持久化：四项全局配置与缺省值；已有配置缺失时采用默认，不覆盖显式用户值。
- kernel 现有 SessionContextCompactionManager：承接设置的对象级读取/变更入口，复用配置 owner 和 SessionManager；不新建 registry、provider、strategy 或 manager。
- kernel 现有 preflight / summary generation：在本次压缩开始读取一次配置和会话要求；手动与自动都走该快照。timeout 默认由 60 秒改为 300 秒，取消与超时保持不同原因。
- core 现有 ContextCompactionService：消费解析后的预算选择，继续负责配对、可安装量和投影容量校验；不在 UI/CLI 重算公式。
- server/UI：新增设置读写操作与会话要求入口；用户可见文案走 i18n，校验失败保留输入；恢复默认区分全局重置与会话继承。
- CLI：同步中英文命令全集、USAGE 两份资源与自管理 Skill，复用同一 owner；用户文档与 changeset 随实现维护。
- 原 journal、checkpoint 和 session metadata 格式不整体迁移；恢复、溢出、原子安装和迟到响应控制继续使用原 owner，不增加一条并行恢复链路。

设置保存不自动重新压缩，也不在运行中改 timer；下一次压缩生效。忙碌会话的压缩操作遵守原 SESSION_BUSY 合同。超时不冒充用户取消；用户取消终止本次动作。原窗口可用时保留原视图，硬压力按既有恢复合同处理，不能以本设计把归档恢复改成“失败后永久卡住”。

## 验收与交付门

1. 慢供应商在第 90 秒返回完整有效摘要：默认 300 秒下可安装；把时限调短后按期结束，迟到响应不安装。取消仍能立即向供应商传播。
2. 同一设置运行在小、中、大三种有效窗口：保留原文和摘要预算随窗口变化；固定上下文很大、单条超大、工具配对和输出上限较小时仍满足既有预算/恢复合同。不能只验证比例计算函数。
3. 在两个会话分别使用全局要求与独立要求，检查真实摘要请求；插件通过对象级入口只更改指定会话。清空、恢复继承和全局变更符合上述语义。
4. 刷新、重启与升级模拟后设置仍保留；没有新键的已有用户自动使用新默认，原历史和其它 metadata 不变。正在压缩时改设置只作用于下一次。
5. 不支持的 runtime 查询与 UI 明确披露限制，不能保存后伪称该 runtime 已应用参数。

实施检查与证据见[验收契约](../work/2026-12-09-context-compaction-settings/acceptance-contract.md)。当前模型目录没有可用于此链路的物理容量事实，实际使用既有有效运行预算，并明确按配置估算。此设计不包含后台预压缩、专用摘要模型选择、供应商原生压缩适配、完整模板替换、多层继承或引擎接管。

## 参考与取舍来源

2026-12-09 已核对官方文档与远端源码；只采用本次确有消费者的部分：

- [DeepSeek Harness 配置](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/compaction/compaction-basic/README.md)：采用按窗口比例保留原文；不照搬其 65,536 token 默认余量或 modelPolicies。
- [Pi 压缩](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/compaction.md)：采用附加保留重点；不引入 extension 自行返回整个压缩结果的模式。当前 reserveTokens 只影响触发点，不代表摘要长度。
- [OpenCode V2 压缩](https://opencode.ai/docs/compaction)、[压缩 hook](https://opencode.ai/docs/build/plugins/server#model-requests)：参考请求与安装分离，首版不复制后台摘要、完整 hook 或原生压缩。
- [Codex 配置](https://learn.chatgpt.com/docs/config-file/config-reference)：参考配置持久化与提示定制；供应商流式空闲超时不等同本方案的摘要阶段总时限。

复盘：本次问题是将竞品可选能力聚合成需求，既有过度设计原则已足够。已在本方案收窄，不新增全局规则、Skill 或治理脚本。

## 2026-12-10 客户故障修订（CCS-09 至 CCS-13）

### 证据与边界

用户要求先修客户反馈再完整发布；原始截图与追加授权见[交付记录](../logs/2026-12-09-context-compaction-settings/README.md#2026-12-10-客户故障与完整发布补充)。0.59.11 是这两天更新前的最新稳定基线；已安装其正式 NPM 包，与 0.60.0 用同一隔离脚本比较。

两版正式包均复现：80 条中文长消息，128000 token 配置，实际 Native → LlmProviderManager → OpenAI HTTP adapter → 本地严格供应商返回 400。严格供应商使用官方 tiktoken/o200k_base，0.59.11 请求约 238775 token，0.60.0 为 237976；服务自己的字符估算没有识别溢出。独立拟合样本的输入预算 120000，实际 o200k_base 内容为 228538、cl100k_base 为 404540。真实客户模型未知，不能将此机制当成客户现场唯一根因。

两版 busy 都返回 JSON 409/SESSION_BUSY，确实没有运行中手动压缩的安全衔接。两版配置 patch 都接受 contextTokens=reservedContextTokens=1000；随后同一个 compact 路由抛出预算异常，返回 text/plain 500/Internal Server Error，复现截图的错误形状。该配置前提尚未得到客户证实。错误边界、运行时机与容量恢复分别处理，不假称 busy 本身直接导致 500。

证据脚本、正式安装、完整响应和严格供应商记录：`/tmp/nextclaw-compaction-failures-20261210`。官方 tokenizer 仅用于隔离验收，不添加生产 tokenizer 依赖。

### 用户链路与选择

1. 用户继续长任务，点击现有“压缩上下文”或 /compact。空闲时立即执行；Native 正忙时立即返回已接受，界面显示“等待当前步骤结束后压缩”，刷新仍能看到待办；当前模型/工具操作不被打断。最近安全 preflight 消费请求；若本轮即将正常结束，则结束前补处理。开始后显示正在压缩，结果由原 checkpoint 时间线呈现，失败不显示成功。
2. 用户保持原本正确的容量设置压缩中文长历史。正常请求仍只调用一次；供应商明确拒绝输入容量时，系统在原总超时内最多再调用一次，以更小、保守的输入拟合恢复。供应商其它错误、无凭据或网络异常不归类成容量失败重试。最终失败保留此前 checkpoint 与原文，不伪造摘要。
3. 用户取消运行、关闭请求或重启。活动运行的取消信号传到摘要请求，不安装迟到结果；已排队但尚未执行的请求不会在取消后偷偷调用模型。排队意图保存在原会话 metadata，重启后可由下一次安全入口处理；已有日志和设置无迁移。配置/存储等意外错误仍返回结构化失败和可定位诊断，不能回到 Hono 的纯文本默认 500。

拒绝继续 busy=409 让用户停任务（不满足目标），也不另建后台摘要 worker、定时扫描、任务引擎或插件。拒绝加入绑定某家模型的生产 tokenizer（客户供应商未知），也不把所有摘要输入永久缩成最保守大小（不必要损失细节）。选择原有安全 hook + 单会话请求槽、明确容量拒绝后的单次保守恢复。

### 单一路径与状态 owner

- **SessionContextCompactionManager** 仍是命令 owner。在现有 metadata 保留一个请求槽：`context_compaction_request` 为 primitive requestId，另存 requested_at/status/run_id；使用 journal 已有 expectedMetadata CAS（仅比较 primitive）创建、claim 和清理，不靠读后无条件写。重复点击 CAS 失败后读回并复用当前请求，不能覆盖它。Native busy 返回 202，不称 compacted=true；其它 runtime 没有安全 hook 时明确保留不支持/忙碌结果。空闲直接执行并返回原 compacted=true 合同。SDK/UI 精确传播这两个结果分支。
- **SessionRun** 仍拥有执行并发：增加仅服务手动压缩的排他操作，期间 isBusy/beginNextRun 阻止启动另一轮，释放后唤醒原调度。禁止在 SessionContextCompactionManager 再维护第二份执行 Map/轮询器。新输入可以入原队列，等待压缩释放后继续。
- **Native runtime** 复用现有 sessions/compaction 资源。每次既有 preflight 读取会话 metadata；有排队意图时以 manual trigger 和当前 pre-run/mid-run phase 压缩，而非按自动阈值跳过。正常 RunFinished 前的包装器补处理最后一轮期间到达的请求；所有事件仍由原 SessionRun 持久化/分发。取消清理请求、不额外生成摘要。请求未执行时重启仍保留 queued；已中断 running 意图在下一个安全入口重试原意图，不能重复业务工具。
- metadata 是待办权威；运行中以同 requestId 更新/清除，重复请求不能覆盖正在执行的请求或其它 metadata。原会话 metadata 变更事件用于 UI 刷新，不添加新的通用队列协议。手动失败仍持久化 failed/cancelled marker，原任务是否继续沿安全 runtime/budget 合同判断，不能吞掉无终态的未知异常。
- 新请求可能恰好在最后一次 Native hook 后到达，因此创建请求的唯一 CAS winner 注册一次已有 onStatusChange 监听：转为空闲后卸载监听，再经同一命令 owner drain 当前 requestId。它与 Native hook 用 queued→running 的 CAS 争用同一请求，只有一个执行者；不增加 timer/后台扫描。取消先清理请求后才 settle，不让 idle drain 在取消后调用摘要。正常 hook 已消费时 idle 监听只清理自身。SessionManager 仅把已有 expectedMetadata 能力透传到原 metadata 写入链路，不新增 store/队列。
- **SummaryGenerationService** 拥有容量恢复。仅识别明确的 context overflow code/已知容量报错；最多两次总调用。第二次按供应商报告的容量减去输出余量（缺数字时只缩小原输入上限）进行 UTF-8 字节安全上界拟合；保留 JSON/消息身份/已有摘要约束，不能 fit 则明确失败。Source serializer 仍是唯一截断 owner，增加可选字节上限，不在外层反复二分重序列化。两次共用一个 deadline、AbortController 和 settings 快照。attemptCount、sourceTruncated、实际 provider usage 与失败事实保持真实；只成功响应才可安装 checkpoint。
- **HTTP/controller** 完整包围压缩入口，已知错误保留原语义，未分类错误返回 JSON 500 与稳定错误码，不伪成功、不把堆栈/凭据发给 UI。保留服务端可定位的安全诊断。所复现的无效预算是应报告的配置错误，不能通过偷偷抬高 contextTokens 掩盖。
- **client SDK/UI** 消费 compacted=true 或 accepted/queued/running 分支；202 只显示请求已接受。会话 metadata 驱动刷新恢复和等待提示，原时间线呈现实际压缩状态。业务状态归 manager/store，hook 只连接展示，文案走中英文 i18n。

### 传播与验收矩阵

| 场景 | 核心证据 |
| --- | --- |
| 普通短历史/英文未超限 | 一次摘要调用，旧立即完成结果及设置不变 |
| 中文长历史、正确声明容量 | 正式 adapter/严格 tokenizer 复现原 400；修后最多两次、保守请求实际 token 不超限、原配置未改 |
| 错误容量声明/无法 fit/普通 400/断网 | 有界结束、不能误重试其它错误，failed marker 与旧 checkpoint/history 保留 |
| 正在模型流式返回/工具运行/最后一轮结束 | POST 立即接受，安全步骤前执行一次，任务不中断/不重放工具，最终结果可见 |
| 重复点击、新输入竞争、两会话 | 单请求槽和执行 owner，无重复摘要或跨会话污染，新输入正常排队继续 |
| 取消、迟到响应、metadata 更新失败 | 不安装迟到结果、不执行已取消请求、不删除其它 metadata，无伪成功 |
| 刷新、重启、旧数据无请求键 | 待办可恢复，旧会话兼容；设置、原摘要与 journal 不退化 |
| 无效配置/未知内部异常、其它 runtime | 全链路结构化错误；没有安全 hook 的 runtime 不假称支持 |
| 发版 | 定向回归、匹配 tsc、API/UI 实际链路与 Review 后发布修复版本，复用 0.60.0 已发布事实不覆盖；全平台 parent 关闭 Desktop 五平台/更新通道/APT/安装升级 |

抽象审计：仅扩展现有命令、会话执行、Native hook、摘要拟合、SDK/UI 消费者；每个字段都有当前调用者。保留原设置/压缩/checkpoint/source/journal owner，不创建后台轮询或新的摘要引擎。tradeoff：确切 tokenizer 未知时明确容量拒绝可能多一次请求，换取普通成功路径不额外裁剪；保守恢复仍披露截断与归档恢复。plan:not-required，本轮是一条共同验收、共同发布的修复链路，执行顺序与恢复位置记现有 current-state，不拆独立交付批次。

设计 Review（单代理，2026-12-10）：曾发现两个 P1 方案缺口——metadata 读后写可能覆盖并发请求、最后一轮 hook 后到达的请求可能永远等待。现已收敛到既有 primitive CAS 与 idle 状态事件 drain，覆盖重复、取消、刷新/重启及最后一轮时序；总超时和单次容量恢复不引入无限重试。公开变体传播为 kernel result → HTTP 状态/JSON → client SDK → UI，持久化只沿原 metadata record，旧数据缺键视为无请求。design-review: passed，范围为本节最小修复链路；客户历史 500 的唯一前提仍未知，不扩大结论。

### Issue #74 现场补充与修订 Review

新增原始来源为 [#74](https://github.com/Peiiii/nextclaw/issues/74) 与相关 [#27](https://github.com/Peiiii/nextclaw/issues/27)，详见交付记录。相同 240000/50000 的自动压缩，200 条约3500字符的中性历史（对应 5000+ journal 在已有检查点后的工作窗口）在正式 0.59.11 已复现：供应商正常返回，sourceTruncated=true，却被标 failed，用户恰好看到报告中的“Compaction source exceeded…”兜底句。这里没有模型容量拒绝，错误源是硬 source cap 与“字段缩短=失败”的策略，不能用前述中文容量恢复代替修复。

有效方案补充如下，替代上文仅忙碌 Native 返回 202 的部分：

- 所有 Native 手动请求（空闲和忙碌）都在持久化请求槽后立即确认 202，再由 SessionRun 所有的执行/安全步骤处理。HTTP 请求完成不取消已经接受的摘要；执行取消沿 session run/dispose 的信号。这样不让前端 30 秒请求时限与 300 秒摘要截止竞争，不全局抬高 SDK 超时，也不添加轮询任务系统。非 Native 沿自身 runtime 的已有合同，不伪称支持。
- summary source 字符限额按本次 maxInputTokens 动态选取，去掉 512 KiB 常量硬顶；仍经过同一 serializer/完整 provider input 预算检查。明确容量拒绝的保守恢复保持最多一次，不把429、内容审核或其它400当容量错误。
- 供应商自然结束、摘要可安装且所有 source records 被表达时，允许字段缩短的语义摘要推进检查点；真实缺失仍标记 sourceTruncated/归档恢复。删除“自动压缩仅因 sourceTruncated 就 failed”的分支；没有可用语义摘要时仍保留旧 checkpoint 并记录真实失败。不能截断安装 finishReason=length 的半成品，也不能靠强制 recovery=false 伪造恢复。
- 恢复标记描述未恢复证据，不能单独成为无限重复压缩的触发器。对旧 recovery 的完整重压缩必须推进 coveredUntil/covered count；正常摘要后重复边界检查不再调用模型。若还有真实截断/归档证据，保留正确的旧边界；只有原有明确恢复确认或确证原始内容已恢复时才能清理，不能把“保留 marker”本身当作失败。黄金验收包含旧 recovery → 成功新 checkpoint → 重复检查/冷加载 → 工具继续执行，而不是只断言标记消失。
- 预检超预算必须写出实际限制与数值（maxInputTokens、固定开销、source 字符/字节限制、最小身份开销），无语义摘要也保留具体 failure；禁止把正常字段裁剪说成“完整输入超限”。诊断记录 finishReason、requested output budget、raw/installed summary tokens、source volume，不把自己请求的 maxTokens 冒充供应商物理上限。

新增 CCS-14/15 的矩阵覆盖：现场参数的 source cap 修前失败/修后成功、旧 recovery 及再次边界检查、length/超长输出不错误安装、显式90秒慢响应及客户端30秒后仍能获取终态、冷刷新/重启、取消和原任务继续。Review：前述已通过部分保持，异步入口扩展和 source/recovery 修订已审查，复用现有 CAS/metadata 与 deadline owner；无新的 timer、持久队列或插件，design-review: passed（revision 3）。

### 客户纠偏后的复现与兼容边界（有效修订）

用户明确要求不能用自行构造的相邻错误冒充客户故障。撤出本批生产修改：中文容量拒绝后的自适应重试/UTF-8 上界，以及无效配置引出的通用 JSON 500 包装。实验仅保留为排除记录，不计修复成果。客户非 JSON 500 单列待复现，需其对应服务器异常，不能用 SESSION_BUSY=409 或另一种配置异常替代。容量修复只以 #74 已精确重放的 source cap/可用摘要误判为依据。

保留原同步 API/SDK 的真实外部消费者：POST 不带 mode 时及 `sessions.compactContext()` 继续等待实际完成，成功仍为 compacted=true；新 UI 使用新增 `sessions.requestContextCompaction()` 显式发送 `{mode:"async"}`，由同一命令 owner 接受、排队和执行。新异步 DTO 独立于原同步结果，旧客户端不因新返回分支误报已压缩。仅异步模式返回202；两条入口共享同一 SessionRun 排他执行、原 Native 生成/安装链路，不能维护平行摘要实现。Review：该兼容修订是保护已存在 SDK 调用，不为假想消费者添加框架；source/recovery 方案和成本分层保持，design-review: passed。

### 2026-12-14 正式桌面包500根因与修复（revision 5）

客户本人补充：等待模型或工具执行期间手动压缩稳定500，任务完成后可成功；带“小魅”签名的此前回复是客户的AI，未找到日志不能否定本人现场。原始来源为issue #74评论7685974538/7686016288；早先7650642505另提供429限流与内容审核日志，不能把429当容量失败重试。

已下载正式v0.59.11-desktop.1的darwin-arm64运行包，SHA256与发布清单一致：`b81e3877603f5323ac25777a6489329babf3979e9084edf3462687debae199ac`。沿其真实`serve`入口，以240000/50000、200条中性历史、受控本地供应商重放：自动压缩后等待首token及真正exec工具持有阶段各三次手动请求，全部text/plain 500，任务完成后200。同例NPM正式0.59.11为JSON409。不是Windows安装验证，但包内文件名与客户报告一致。

根因：正式桌面`dist-BwNKUE1T.mjs`有两个构造器；controller的`isSessionContextCompactionError`判断第一份，实际manager抛第二份，`SESSION_BUSY`漏过catch而进入Hono默认500。在隔离副本只把guard改为识别实际抛出类，其余包布局/输入不变，两阶段六次请求均JSON409，空闲200，确认构造器身份是断点。

选择修原Kernel错误判定owner：以Error对象、稳定name及既有错误码白名单识别跨打包副本的同类业务错误，错误码列表同时导出其联合类型，避免两份真相。保留未知错误/未知错误码的原失败边界，不增加通用JSON500包装，不更改供应商错误，不靠串行重试掩盖。拒绝为单一已证实错误引入全局brand机制或改变整个构建解析条件；前者无当前收益，后者扩大第三方条件导出的影响面。现有异步安全衔接仍负责用户运行中请求202与最终结果，旧同步调用保持409/实际完成合同。

黄金验收：①同一正式包失效case覆盖等待首token和真实工具执行，修后旧同步返回JSON409、新异步及时202且同requestId只执行一次，结束后结果可读；②已存在摘要的会话遇到429/内容审核拒绝，返回具体业务失败并保留旧摘要和原文，不误重试；③把实际打包运行链路case接入原Desktop发布owner，在公开前消费同一构建产物，五平台不另建平行构建。控制等待由程序完成，不调用计费模型。

design-review: passed（revision 5，单代理，实施前审查）。断点、最小代码owner、兼容与负例明确；源码测试之外必须有实际打包产物复验。整体发布门保持原验收合同，不因本节设计通过自动算验收通过。
