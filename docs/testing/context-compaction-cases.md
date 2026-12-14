# 上下文压缩回归测试集

这里拥有压缩问题的 case、复现边界、执行成本和维护流程。不是所有条目都已复现；未复现项不能计入修复成果。来源是 [#74](https://github.com/Peiiii/nextclaw/issues/74)、[#27](https://github.com/Peiiii/nextclaw/issues/27) 及相关用户反馈。

## 每次新增问题怎样维护

1. 给新失效机制分配稳定 ID，记录报告链接、版本/OS/runtime/model、最小输入、操作、实际与期望结果。重复根因补充原条目，不复制一组测试。
2. 先保留原触发的失败证据，再修复；没有足够现场信息的记“待复现”，不能用另一种异常或 mock 注入冒充该现场。
3. 修前、修后运行同一 case；输入、设置、供应商行为和判定不因候选代码改变。记录 fixture 缩减及尚未覆盖的环境，例如 macOS 重放不等于 Windows 安装验证。
4. 同时检查相邻不变量：checkpoint/coveredUntil 推进、任务继续、无重复工具副作用、旧摘要/原文仍可恢复、取消和重启。只测 HTTP 200、方法被调用或“未报错”不够。
5. 稳定、便宜的 case 落到现有 Vitest；昂贵或暂不能自动化的保留明确人工步骤及证据。登记实际命令、执行耗时、输入/结果位置和限制后，才能更新状态。

每次触达压缩实现先跑快集；再按本次变化选必要的慢集和目标平台。发布前所有与当前改动相关、已复现的 case 要有当前通过证据。尚待复现的客户故障必须单独披露，不因测试总数变绿而关闭。不能用测试集悄悄排除用户要求的未完成结果。

## 成本分层与入口

- **快集**：`pnpm -C packages/nextclaw-kernel test:context-compaction`。现有 source/budget/checkpoint、Native 安全步骤、SessionRun 并发回归；本地受控响应，无外部模型计费。排除 `slow:` 标记的真实等待。
- **包级对照**：`node packages/nextclaw-kernel/scripts/context-compaction-cases.mjs --case CC-001 [--installed-root <npm安装目录>]`。默认消费当前 workspace 已构建公共入口；指定目录消费同一旧正式包。不会安装依赖、联网调真实模型或修改正常用户配置。失败候选退出非零，打印一份 JSON 结果。
- **慢传输集**：同一脚本 `--case CC-003`，使用本地 HTTP 供应商实际等待 35 秒、同一个 30 秒客户端时限，隔离数据目录。另有摘要服务中的 `slow:` 90 秒真实 HTTP 用例，仅改 deadline/取消/adapter 时重跑。测试等待由程序完成，不由 AI 反复读取状态。
- **真实供应商/平台**：仅供应商特有问题或发版风险需要时执行；记录实际模型、费用边界及 Windows/打包版本。不能用受控服务冒充真实供应商，也不能用源码测试冒充安装包验证。

首次包级验证先按项目构建合同生成 candidate；旧正式包可复用已安装缓存，脚本不自行拉包、不写 NPM、不触发发布。`--output <文件>` 保存 JSON 证据。比较双方必须用同一份脚本和相同 case 输入。

## Case 索引

| ID | 分类/覆盖边界 | 输入与观察点 | 证据与执行入口 | 成本 |
| --- | --- | --- | --- | --- |
| CC-001 | 已复现；源硬上限/可用摘要误判 | 0.59.11/0.60.0；context=240000、reserve=50000；约620KiB源，供应商自然结束。旧版却 failed，出现 #74 原句“Compaction source exceeded…”。要求可用摘要推进检查点，不能只改报错 | 包级脚本 source case；`context-compaction-continuity.service.test.ts` 的 issue #74 两分支。200条中性工作窗口重放同一违约点，不声称是客户完整5000+ journal | 快/离线 |
| CC-002 | 已复现策略缺口；候选回归通过待最终归档 | 自动压缩低于硬容量但 source 字段缩短；有可用摘要时推进，不把缩短一律当失败。旧 recovery 后重复边界检查不得循环调用模型；真实缺失不能强制清空 | continuity 中“usable automatic summary”“prior recovery”与冷加载/恢复用例；检查下一步工具可执行、旧边界仍真实 | 快/离线 |
| CC-003 | 已复现；客户端先超时而后端成功 | 固定30秒 SDK，真实本地供应商35秒；旧同步调用超时但后台推进。新客户端显式异步确认，刷新读终态；旧同步 SDK 不能被改成假成功 | 包级脚本 client-timeout case；路由精确202/原200和SDK请求合同；浏览器状态恢复另验 | 慢/本地HTTP |
| CC-004 | 已复现 running 被409拒绝；安全衔接候选测试通过 | 工具持有/最后模型轮期间请求两次，只接受一个 requestId；当前步骤后执行一次；取消不调用摘要，不重放工具 | `native-agent-runtime.service.test.ts` 的 tool/last-round/cancel 三分支；SessionRun 释放后唤醒排队输入 | 快/组装运行时 |
| CC-005 | 防退化；不宣称已复现客户修改bundle后的“截断安装” | finishReason=length、空输出、隐藏推理、超安装上限不能当作完整摘要安装。旧 checkpoint 保留，错误有真实原因 | `context-compaction-summary-generation.service.test.ts`、manager 的真实 journal 失败/恢复；来源#27/#74，历史现场前提另行核对 | 快/离线 |
| CC-006 | 0.60.0已修复，保留回归 | 默认300秒允许实际90秒HTTP响应；短截止、取消、迟到结果不安装 | summary-generation 的 `slow:` 用例及 fake timer 边界。每次改 source cap 不重复90秒等待 | 快+慢90秒 |
| CC-007 | 已复现；正式桌面打包导致错误类身份失配 | 正式Desktop0.59.11等待首token/真实exec期间均text/plain500，空闲200；NPM同例JSON409。包中抛出与识别处使用不同构造器，单点控制修正后两阶段均409。修复包旧同步409、新异步202且同requestId只压缩一次 | `apps/desktop/scripts/smoke/context-compaction.smoke.mjs` 消费实际运行包；本地Electron内置Node24.18.1已通过，原发布owner对匹配架构执行同一产物检查。Windowsarm64交叉构建不冒充本机执行 | 本地/打包；约40–55秒，无计费模型 |
| CC-008 | 上游限制/防退化 | 内容审核、429、认证或普通400必须保留真实失败；不能归为输入超限、自动放宽或吞错；失败不破坏旧checkpoint | manager provider错误/恢复测试；真实上游只在需要时验证，不重放客户私有内容 | 快；必要时人工 |

## 结果记录与判定

每次执行保留 `caseId / candidate identity / fixture revision / environment / actual / expected / result / elapsed / artifact`。状态只有“待复现、已复现、修复待验证、验证通过、受外部条件阻塞”；“防退化”是用途，不冒充本批修复。当前任务的执行结果继续归其 active contract/交付记录，本索引拥有 case 定义，避免复制两份当前任务状态。

逐例维护以下最小记录，不为每次执行新建文档：

```text
ID / 来源 / 失效机制：
前提（版本、平台、runtime、模型或受控行为）：
输入与操作（fixture 或可执行的人工步骤）：
期望 / 旧版实际 / 候选实际：
判定命令、耗时、证据、未覆盖范围：
状态：
```

人工现场验收也用同一格式：先记录原版本和会话状态，再执行用户原操作，保存该请求的响应和相同时刻服务端异常；确认原文/检查点是否推进。无法取得触发前提时停止于“待复现”，不能凭新版本没有报错判通过。每次遇到新问题由当前开发任务补齐条目和适用回归，后续修改由 Validation 路由重新发现；不增加定时扫描或常驻 AI 维护任务。

本次自行发现的中文 token 低估与无效预算500实验，没有对应客户现场前提，保留在任务排除记录；不作为本批修复/通过项。新增测试优先保护已证实失效机制，不建通用测试平台、案例数据库或额外治理扫描器。

## 打包链路回放

Desktop反馈与NPM/源码行为不一致时，沿真实发布运行包取证；NPM返回409不是桌面未发生500的反证，没有找到日志也不是反证。同账号人工回复与带Agent签名的回复须按原文来源区分。

```bash
ELECTRON_RUN_AS_NODE=1 pnpm -C apps/desktop exec electron scripts/smoke/context-compaction.smoke.mjs --bundle <实际bundle.zip> --artifact-dir <结果目录>
```

已解压的正式包可用`--runtime-entry <runtime/dist/cli/app/index.js>`；旧基线可额外用`--fixture-install <缓存NPM安装目录>`保持对应持久化入口。脚本不下载包、不操作正常用户配置、不调用付费供应商。记录模型等待/工具执行的真实HTTP响应、异步合并、检查点、提供商拒绝后旧摘要/历史，以及模型收到的完整源记录。原适配器对429已存在最多9次HTTP尝试，须与重复压缩区分；不能把9次HTTP错误说成9个已安装摘要。

2026-12-14同例：正式旧包500→候选JSON409/202；源在旧包被裁到524279字符、178条原文均缩短，候选651766字符、175条被覆盖源均完整。固定240000/50000预算未改。完整结果归任务交付记录，最终Windows及其它安装产物证据由同一正式发布owner补齐。
