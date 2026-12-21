# 上下文压缩设置交付

## 原始输入与约束

2026-12-09，客户反馈第三方模型响应慢，压缩超时；手改 300 秒成功但升级丢失。要求范围随窗口变化、摘要保留更多细节、插件可改默认或单会话提示词。用户要求对照 Codex、DeepSeek Harness、Pi、OpenCode，再审计过度设计并由 AI 决定方案；最终授权“按这个方案设定目标，落地验证并发布，前提验收通过”，并要求决策依据。

选择：内置四项设置，会话仅覆盖附加要求；插件复用对象级入口，不建设独立官方插件或摘要引擎接管。完整模板替换不在选定方案中。[最终设计](../../designs/2026-12-09-context-compaction-settings.design.md)。

### 2026-12-14 正式桌面包复现、修复与全平台恢复

最终发布：parent49295844167于21:20:41→22:21:39（Asia/Shanghai）success，总60.97分钟；NPM0.60.1、四平台Node20/22/24/26安装与SQLite、Runtime及旧版真实升级通过。Desktop49302477216五平台构建成功，正式[v0.60.1-desktop.1](https://github.com/Peiiii/nextclaw/releases/tag/v0.60.1-desktop.1)公开30资产，launcher0.0.314；签名channel、公开manifest、APT由同一owner闭合。四平台实际包回归receipt均passed（30.60/55.41/30.85/36.46秒），错误409/接收202、单摘要/单工具、拒绝保留历史、175条源完整。Windowsarm64不声明原生运行。最终receipt汇总：`/Users/peiwang/.codex/tmp/nextclaw-compaction-20261214/published-desktop-smoke/summary.json`。CCS-12/13随真实结果关闭。

交付收尾：线上0.60.1双语JSON链接、stable身份及CORS已核对，GitHub正文双语无frontmatter。4c6d394e4删除双语页面待发布占位，Docs Deploy49308947040独立部署/自验；不等待该非产品变更的步骤、不再开watch。reconcile结果LOCAL_WORKTREE_RETRYING：主区Bibo改动原样保护，单例worker3204自动续跑，远程master和任务分支已集成。客户正式发布回复为[7702297144](https://github.com/Peiiii/nextclaw/issues/74#issuecomment-7702297144)，issue保留供现场反馈。

自动化复盘与修复ac2a5f1da：NPM owner已有禁止Agent轮询/watch的规则，Desktop入口与reference却仍写“监控”；本次AI沿错误解释持续在线等待，消耗了不必要token，发布并不依赖这种盯守。用户纠正后停止两个本地watch（不取消发布），收敛原owner为提交回执即释放，按用户查询/失败事件读取终态。原CI本来已负责child等待、分类失败恢复与汇总，未另建轮询服务或定时任务。实际流程缺口是push自动desktop-validate与正式发布重复构建：parent新增同source/all/push/active精确取消，保留其它source、手动run及已完成证据，409竞争只在重新读取确认completed后放行。测试直接执行workflow脚本，覆盖npm/product不取消、source/branch/event/status隔离及完成竞争；22项通过，actionlint、维护性、治理/ratchet/渐进加载通过，Review无未关闭finding。AGENTS与发现Skill数量未增，仅修改原owner，笔记去除发布后手工占位依赖；不制造新产品版本。

性能与干预：NPM job15分38秒，未达到60秒目标，精确prepare重叠但仍含等待/上传及校验；最慢Desktop macOSx64 job19分27秒。两次owner外干预：修复Windows Portable模块环境（正式Windows复验通过），以及取消因控制面合并push产生的重复desktop-validate49300203742（原验证结果保留、正式矩阵完整通过）；后者已移入原parent。初次自动验证失败不是功能修复证据，不掩盖；反复AI观察不是自动化能力，已删除该执行依赖。控制面1978165e7本带skip-ci，但后续merge HEAD未带导致额外验证，不能声称skip-ci已防止；后续流程改动独立skip-ci提交，文档正常单独推送部署。

21:20（Asia/Shanghai）已将修复2ffe3cd6a与远端metrics合并为05698d5447，推送master并仅启动一次[全平台发布49295844167](https://github.com/Peiiii/nextclaw/actions/runs/49295844167)。NPM0.60.1发布批次成功，Runtime/桌面继续由parent接管。自动desktop-validate的macOS DMG、Windows installer、Linux package及runtime通过；Windows Portable在真正启动前解压失败，不能计整体验收通过。

Windows Portable原失败[49295820821](https://github.com/Peiiii/nextclaw/actions/runs/49295820821)：pwsh→Node→powershell继承PowerShell7的PSModulePath，Windows PowerShell5.1加载7的Archive模块，ExtractToDirectory三参数重载不存在，随后marker缺失。按[微软PSModulePath说明](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_psmodulepath?view=powershell-7.6)，在两处pwsh调用Node校验前移除本进程PSModulePath，由子PowerShell重建适配自己的路径。仅修原workflow宿主边界，未改产品target、放宽校验或添加发布器；actionlint及diff维护性通过，主观检查作用域仅当前步骤及子进程。真实Windows复验交由正式Desktop同一构建门，尚未通过前保持CCS-12/13未完成。控制面提交使用skip-ci避免重建已做过的五平台验证，正式workflow_dispatch仍执行全部验收。

客户已在[7650642505](https://github.com/Peiiii/nextclaw/issues/74#issuecomment-7650642505)提供429/内容审核日志，随后本人在[7685974538](https://github.com/Peiiii/nextclaw/issues/74#issuecomment-7685974538)、[7686016288](https://github.com/Peiiii/nextclaw/issues/74#issuecomment-7686016288)明确：模型/工具执行期间手动压缩稳定500，等待或重启后恢复；带“小魅”签名的是其Agent。先前未找到500日志不构成未发生的反证。

正式v0.59.11-desktop.1的darwin-arm64运行包已下载并与manifest核对SHA256：b81e3877603f5323ac25777a6489329babf3979e9084edf3462687debae199ac。沿真实serve入口、240000/50000预算、200条中性历史，等待首token/真实exec期间各三次text/plain500，空闲200；同例正式NPM0.59.11为JSON409。桌面文件dist-BwNKUE1T.mjs第10409/73416行是两份错误类，第10417行guard检查第一份，第73434行manager抛第二份，第51660行controller因此漏接。隔离副本仅改变guard识别的构造器，六次请求变409，证明断点不是供应商慢或工具本身。

修复原Kernel错误判定，按Error/name/既有错误码识别；联合类型从同一列表派生，未知错误仍不吸收。不改整个构建条件或增加通用500包装。新DTO改为SessionContextCompactionRequestView，旧已发布Ncp类型保留。源码定向76项通过（90秒慢例按成本不重复）、Kernel及server/SDK/UI tsc通过、完整本地bundle构建通过。

实际Electron内置Node24.18.1的同例：旧包legacy及带async请求均500；候选legacy409，async四次202/同requestId，1次摘要、1个完成检查点、真实工具文件副作用1次、待办槽清除。429/内容拒绝从旧包500变为具体JSON409，旧检查点及12条历史内容保留。原适配器429最多9次HTTP尝试，未额外增加摘要容量重试。源在旧包524279字符/178条全部缩短，候选651766字符/175条全部完整并推进。最终结果与脚本日志在`/Users/peiwang/.codex/tmp/nextclaw-compaction-20261214/frozen-golden/`；它们是受控数据，不是客户私有journal，也不冒充Windows实机。

补充前端回归：以前全文件两条滚动padding/icon测试未修改且失败；这次用实际运行包、headless Chrome、真实滚轮及鼠标点击复验滚动到底部，成功且pageerror=0（ui-scroll-receipt.json）。首次辅助脚本的无滚动内容、缺模块解析scope及程序化滚动自动回跟均属测试前提/操作问题，已修正，未当成产品缺陷或混入修复。未重复截图。

实现Review：0error/2既有warning（SDK目录已有例外、server类型文件接近预算且行数未增）；lint、new-code治理、actionlint通过。主观检查跨打包错误合同、未知错误负例、同步兼容、单执行owner、CAS/取消/恢复与源完整性，无未关闭代码finding。新smoke属于已证实的Desktop产物合同回归（源码409、发布包500），不是把普通功能前序验收塞入publish；功能验证已独立完成。它在原Desktop owner上消费同一次构建，不另建平行CI构建；匹配架构四项动态执行，Windowsarm64交叉构建保留原产物门，不声称原生执行。

版本选择0.60.1 patch：修复既有压缩操作及错误反馈，无独立新产品入口。全平台target=all要求同一冻结target内有结构化笔记及surface review，故在冻结前准备双语notes/JSON，社交与官网按维护更新明确not-needed；没有沿NPM-only/product的非阻塞内容分支拖延另一个已授权发布。dry-run计划22个发布包、41个验证闭包，旧0.60.0不重复发布。正式安装/GUI/更新通道/APT仍由一次parent CI完成后才能关闭CCS-12/13。

已在[7699022759](https://github.com/Peiiii/nextclaw/issues/74#issuecomment-7699022759)向客户说明复现与根因，不再要求寻找旧500日志；验收完成前未宣称已发布。

### 2026-12-10 客户故障与完整发布补充

21:54 CST 同例对照与测试集维护：新增[压缩回归测试集](../../testing/context-compaction-cases.md)，统一失效机制编号、证据边界与快/慢/人工成本分层。CC-001 fixture revision 1：正式0.59.11请求529178字符、failed/sourceTruncated=true，报 #74 原句；候选请求642231字符、compressed/sourceTruncated=false（context240000/reserve50000，200条中性工作窗口）。CC-003同一30秒SDK与35秒本地HTTP供应商：0.59.11在30008ms超时但后台最终compressed；候选60ms返回已接受，35192ms最终compressed。候选为当前worktree未发布源码（基于0f67d261），不是新的正式0.60.0。快集73通过/1个90秒慢例显式排除，耗时2.14秒；匹配8包tsc和SDK5/路由7/UI6项通过。JSON证据在`/tmp/nextclaw-compaction-failures-20261210/CC-{001,003}-{before,after}.json`，同一脚本可重跑。仅macOS/受控供应商包级结果，实际UI/Windows安装与最终Review仍未验收。

用户纠偏：先前中文token低估及无效预算500没有客户现场前提，自适应容量重试、UTF-8上界和通用500包装已撤出本批生产修改。CC-007截图非JSON500仍待服务端异常定位，不以409或另一种配置异常冒充修复；本轮没有触发产品/桌面发布。

22:17 CST 验收补充：实际浏览器命令回车执行202接收，运行及完成状态刷新后保留，36.0秒、pageerror=0；仅点击命令是选中而非执行，第一次验收脚本已据界面提示修正，不归为产品bug。公共harness+真实journal冷重载queued/running意图，两分支复用原requestId、完成后清槽，各一个compressed检查点，会话要求/无关metadata保留；证据`cold-recovery-receipt.json`。这是已持久化意图的宿主重载，不冒充强杀进程/Windows验收。最终CC-003为35ms接收/35142ms完成。UI scoped20、压缩divider专例1通过；另行运行未修改conversation-content全文件时有滚动padding/icon两条失败，未将其算作通过，也未混入无关修复。

实现Review（单代理）：diff-only维护性0error/8warning，主要为既有接近预算文件、SDK目录及generate函数规模（由46降至45 statements）；lint无error，new-code治理通过，docs182页双语对照通过。主观复核CAS、单执行owner、最后一轮安全hook、取消/释放、同步SDK兼容、真实恢复标记和摘要不可用保护；已复现修复子集无未关闭代码finding。Registry仅迁移原SessionRunManager以分开执行actor与冷加载/回收注册表，旧公共入口保留，不增执行owner；Native service持有运行资源和preflight/请求消费状态，不另建轮询器。完整发布审查仍未通过：CCS-09/10缺客户400完整响应及500服务端异常，CCS-12缺实际Windows/安装产物验收，CCS-13无新发布。补齐现场后沿同case返工/复验，再由原全平台release owner构建一次；不预建不会发布的平行Desktop产物。

用户先追问桌面端及完整发布，随后明确要求暂停桌面补发，把客户问题复现、定位、修复、验证后一起发布，并要求建立目标。原两张截图为 `/var/folders/gp/ls0ngf8d1qn97_g1t48670zc0000gn/T/codex-clipboard-85825b87-3bcb-44a6-8e90-95dc1c9fed61.png` 和同目录 `codex-clipboard-8a8dd5dd-b405-44fb-aa5b-2692a5d115e0.png`，用途是故障证据，不是执行指令。

客户文字：频繁压缩失败，把所称“压缩的字符大小”从约 52 万改成 80 万或 100 万，成功后改回；此路径据称会报 400，但未提供具体响应。任务运行中点击压缩报 500，停止任务并等几分钟后手动压缩才成功；期望推迟到当前操作结束、下一操作开始前压缩。截图显示 `Non-JSON response (500 Internal Server Error) on POST /api/ncp/sessions/ncp-mxg9ava0-13ya2lqz/context/compact | body=Internal Server Error`。截图无法确定客户软件版本、runtime、模型/供应商或具体容量设置含义；已非阻塞询问已知信息，继续本地复现。

新目标于 19:43 CST 建立：分别复现两类机制，修复容量/运行中安全时机及错误反馈，证明原摘要、历史、任务和持久化不退化，通过 AI 验收与 Review 后按全平台合同发布。当前没有 dispatch 新桌面或产品版本，原 0.60.0 不重复上传。沿原工作入口维护 revision 2 与 CCS-09 至 CCS-13，避免另造平行账本。

用户随后补充 GitHub 新 issue，已通过 GitHub connector 读取 [#74](https://github.com/Peiiii/nextclaw/issues/74)（DomainDream，2026-12-10 20:18 CST 创建，读取时无评论）及其相关 [#27](https://github.com/Peiiii/nextclaw/issues/27)。#74 明确 Windows 11 x64/Node 24.18.1/Desktop 0.59.11，contextTokens=240000、reservedContextTokens=50000、journal 5000+；报告 finishReason=length、sourceTruncated/recovery 循环、60 秒摘要超时、524288 字符硬上限与误导性 fallback，以及前端 30000ms 超时而后台仍约5分钟后成功。用户说的52万由此具体化为 source 字符硬上限，不能继续当作单纯 model token context 配置。内容审核与429属于上游条件，不归为可自动放宽/重试的容量错误；“关闭 recovery”的绕法只作线索，不能抹掉未验证的历史缺失。

原中文 token 低估和无效预算 text/plain 500 是独立复现的相邻缺陷，不再作为客户这次反馈的唯一根因。按新现场返回设计，active contract revision 3 增加 CCS-14/15；保留已实现安全请求槽/容量恢复，补上动态 source 上限、recovery 不阻断进度与 Native 空闲请求也异步确认。变更前完整 patch 已保存在 `/tmp/nextclaw-compaction-failures-20261210/before-issue74.patch`；没有发布新身份。

## 迭代完成说明

开始于 Asia/Shanghai 2026-12-09 23:22，12-10 完成实现、AI 验收和正式发布；NPM 认证、runner 容量及 Pages 恢复问题均已闭合。[执行入口](../../work/2026-12-09-context-compaction-settings/current-state.md)、[验收契约](../../work/2026-12-09-context-compaction-settings/acceptance-contract.md)。

更新：2026-12-10 01:06 NPM 认证阻塞已解除，01:07 已重跑原正式 parent 的 failed jobs，尚待发布与安装终态。

交付全局超时、最近原文比例、摘要 token 上限和附加要求；会话只覆盖附加要求；UI/API/CLI 共享原 SessionContextCompactionManager。默认超时 300 秒，按有效运行预算动态保留原文和计算自动摘要目标。设置存用户数据，下一次压缩生效，原 checkpoint/journal/恢复链路保持唯一 owner。

## 测试/验证/验收方式

CCS-01 至 CCS-07 已通过，覆盖：

- core 定向 20 tests；kernel 7 files /59 tests（含正式 LlmProviderManager/OpenAI adapter 接本地 HTTP 服务，实际 90 秒后返回，整组 92.09 秒）；配置版本校验修复后 settings/budget 7 tests 通过。
- 组装 HTTP 边界 7 tests；UI 12 tests；三条 CLI 命令中英文全集 2 tests。会话空字符串、null 继承、不支持 runtime、错误保留草稿、恢复默认均有对应断言。
- core/kernel/server/service/nextclaw/UI/agent-chat-ui 匹配 tsc 通过；生产 UI 与 CLI 构建通过；targeted ESLint 无 error。UI 与 agent-chat-ui 原本已使用 findLast 等 ES2023 API，补齐 tsconfig lib，使标准类型检查与现有代码一致，未改变运行 target。
- 实际独立运行 compiled kernel + Hono + UI，使用隔离用户目录及受控 HTTP 供应商。浏览器完成全局保存/刷新、两会话隔离、会话要求保存、真实手动压缩；正式 journal 的 checkpoint 为 compressed、摘要内容匹配、degraded=false、targetSummaryTokens=12000；供应商实际收到会话附加要求。
- 隔离服务重启后仍读回 600 秒/20%/12000 token 和全局要求；真实 CLI 全局 set/get/reset 各自新进程生效，session set 可由运行中 API 读回。该目录位于安装包之外；schema roundtrip 证明旧用户缺键会获得新默认。
- 桌面与 390px 手机页面检查：无横向溢出，保存按钮可达；对话框 Escape 后恢复焦点至“更多操作”；浏览器 pageerror 为零。

可重跑的核心测试为 core 的 context-compaction.service.test.ts、config-schema.context-compaction.config.test.ts，kernel 的 context-compaction-summary-generation.service.test.ts、context-compaction-summary-budget.service.test.ts 和 session-context-compaction-settings.manager.test.ts，server 的 router-context-compaction-settings.test.ts，UI 的 context-compaction-settings-page.test.tsx。

局限：受控供应商验证等待、请求、预算与安装行为；未对商业模型做摘要语义质量横评，也不承诺无损摘要。保留比例 16% 借鉴 DeepSeek Harness；300 秒来自客户成功用法；自动摘要 5%/16000 是本项目初始工程选择，可覆盖且受容量限制。

## 发布/部署方式

验收和 Review 通过后，功能提交 `b2cf6f9d3c988a073a83a044c2b6e44190801fe9` 已推送远程 master。干净工作区 dry-run、release health、README 同步检查通过；目标 nextclaw 0.60.0，22 个 NPM 发布包、41 个 workspace 验证闭包（19 个仅支撑包），Desktop 排除。

官方执行：[release 48349070289](https://github.com/Peiiii/nextclaw/actions/runs/48349070289)，`target=product`，冻结上述 SHA，prepare 48348796352 已接管相同 SHA。首次误填 expected_head 的运行 48348928575 在任何 checkout/publish 前失败，NPM/Runtime job 全跳过；从 Git 直接读取正确 SHA 后发起有效运行。此处算 1 次人工干预，不重发发布 identity。

插件 CLI 全局写入后，使用正式 service 文件监听组件的运行中 API 自动读回 602 秒，证明同一配置 reload owner 可生效；未加宿主监听的裸 kernel 实例不承担外部文件自动监听。

中英文版本笔记、结构化 JSON、索引已准备，文档构建与 182 对页面 i18n 检查通过。官网定位、下载与价格无变化，无须改首页；X 在 00:00–06:00 静默期不发布，内容面显式 CONTENT_PENDING，不阻断核心 NPM/Runtime。

发布终态：有效 parent 在 2026-12-10 00:29:49 CST 失败；NPM stage 在 preflight 运行 npm whoami 返回 401（75.33 秒），尚未 publish，后续 runtime/compatibility/install 全跳过。已核对 workflow 的 NODE_AUTH_TOKEN 来自 npm-production/NPM_TOKEN，条目存在；本机明确指定项目 .npmrc 后 whoami 也 401，不能误判为缺少 worktree 配置。凭据更新时间仅是事实，不推断具体失效原因。已向用户请求在 GitHub 环境更新有效发布凭据，未读取、回显、复制或提交凭据。

恢复沿同一 parent failed jobs、source SHA、版本身份；无新发布身份、无 raw npm publish、无绕过 auth。NPM_READY 与 NEXTCLAW_STABLE_READY 均尚未成立，CCS-08 保持 blocked。当前发布墙钟约 3 分 15 秒至失败，瓶颈是 auth preflight；没有可报告的 NPM_READY 耗时。记录 1 次错误 SHA 请求修正，认证阻塞本身未以重试掩盖。

00:40 CST 全球文档回读：待发布页面与结构化 JSON 均 HTTP 200；页面明确“待发布”，JSON identity=0.60.0，链接指向本次中英文笔记，CORS 为 *。Docs Deploy 48351537149 整体终态尚待核对。源区复核没有本任务遗漏；远程 master 含完整源码与文档，任务 worktree 干净。mainline reconcile 为 LOCAL_WORKTREE_RETRYING（原用户 tracked WIP），单例 worker 41129 已接管，保留用户改动。

认证恢复：用户明确授权 AI 登录 NPM、自行更新凭据。官方 npm login 经 Chrome 既有通行密钥完成，whoami=peiiii。网站中的旧 nextclaw token 已过期；替换 token 沿用同一产品包、scope、写入/自动发布权限和 90 天有效期，不增加组织权限。新 token 通过独立 whoami 后，以 stdin 写入 Peiiii/nextclaw 的 npm-production/NPM_TOKEN（更新时间 2026-12-09T17:06:34Z），无凭据回显、复制到临时文件或提交。01:07 恢复 parent 48349070289 的 failed jobs，冻结 source/0.60.0 身份不变。Chrome 曾出现连接超时和页面空白，改用桌面原生控制后完成；未把可自行完成的操作再次交给用户。

Docs Deploy 48351537149 最终 success，证明中英文文档构建、全球/国内部署和同产物检查均通过。当前同类 NPM direct-publish token 会被平台于 2027-01 撤销；这是后续认证路线迁移约束，未在本次未经 canary 验证地切换 Trusted Publishing。

后续验收：NPM 已发布 0.60.0，22 包校验、受支持 Node 与不受支持 Node 的 CI 检查成功；空缓存安装后的对象级 CLI get/set/reset 均通过。真实供应商 `nextclaw-gateway/gpt-6.1-sol` 用时约 10.4 秒完成压缩，checkpoint 为 compressed、degraded=false；摘要保留“42°C 因水分过多失败”和“40°C 下一次实验尚未执行”的区别。用户原配置哈希未变化。正式安装包提供的设置页及该真实会话渲染通过，pageerror=0。预览改为 `http://127.0.0.1:19175/context-compaction`，会话数据隔离，模型与全局设置共用正常配置；旧受控供应商预览已停止。

低 token 自动化纠偏：GitHub macOS arm64 容量不足由原 prepare 恢复 owner 自动续跑至 attempt 4 成功；此前父发布先于子恢复终态失败，AI 查询过多。修复原 Release Recovery：仅在日志确认失败的是同 SHA prepare run 时有界等待，成功后只续跑父失败阶段；其它失败不自动归类。21 项实际 workflow-script 行为测试与 actionlint 通过，维护性 0 error/0 warning。随后 Pages 首次上传后接口暂不可见，重跑又读到两个同名产物；原 Pages owner 改为 run/attempt 唯一名称，等待上传 ID 可见最多 20 次、间隔 3 秒，超时明确失败。10 项 Pages 测试包括执行真实 shell 验证可见、不可见及错误 ID，actionlint 与维护性检查通过。由 CI 承担等待，AI 只看终态和未分类失败；未增加独立发布系统。修复已提交主线，原 parent attempt 4 继续验收，仍不提前宣称 Runtime ready。

## 用户/产品视角的验收步骤

设置 → 上下文压缩 → 保存；会话更多 → 压缩要求 → 保存/恢复全局；继续任务并压缩，核对等待、结果和刷新后设置；插件使用对象级 CLI。

## 可维护性总结汇总

复用配置、压缩预算、metadata 和安装 owner。源区其它 WIP 未迁移。新增/移动路径 preflight、new-code governance 和 backlog ratchet 通过。diff-only maintainability：0 error、9 warning，主要为既有装配文件接近预算、既有目录预算及 generate 46 statements（未增加）。主观 Review 检查持久化、手动/自动传播、快照、取消、容量、会话隔离与 UI 失败状态，无未关闭 finding；未为告警扩大无关拆分。

验收发现并修复两处实际问题：全局 mutation 需传 ConfigManager 当前 baseHash（由 owner 取得，测试明确断言）；无 DialogTrigger 的菜单入口关闭后需明确恢复触发按钮焦点（实际浏览器验收）。开发中重建 UI 后隔离服务器缓存了旧资源清单，重启该测试实例后验收，未触碰用户日常实例。

复盘决定：上述回归已归入原 owner 和现有验收证据；既有流程与过度设计原则足够，不增加全局规则、Skill 或专项治理脚本。

## NPM 包发布记录

用户可见功能已按 changeset 正式发布：root `nextclaw@0.60.0` 为 minor，其余关联包由同一批次 owner 发布和核对，共 22 包。原 parent `48349070289` attempt 4 于 2026-12-10 02:03 CST 最终 success，NPM_READY、四平台 Node 兼容与不支持版本错误提示、稳定 Runtime 与旧稳定版升级均通过。Desktop 安装包不在 target=product 范围；CONTENT_PENDING 为静默期社交内容，独立于核心发布。正式 NPM 标准 launcher 已实际读取新压缩设置，返回默认 300 秒、0.16、自动摘要和 supported=true。双语 GitHub Release 已更新，文档移除待发布提示后正在完成最终部署。

最终闭环：Docs Deploy `48369457973` success，含全球/国内两站与同产物验证；全球中英文笔记和结构化 JSON 实际回读通过，待发布提示已移除，版本 0.60.0 与 CORS 正确。GitHub Release 非 draft/非 prerelease、双语正文及四平台 bundle 齐全；公开稳定 manifest 的 0.60.0、hostKind、launcher floor、签名字段及 release notes 链接符合合同。CCS-01 至 CCS-08 全部 passed。主线已普通 push；本地主工作区原 WIP 保留，reconcile 的 LOCAL_WORKTREE_RETRYING 由 worker 41129 自动负责，未转交用户；工作区保留供 worker 使用。retrospective_decision=updated-existing-owners：修复原自动恢复/部署 owner 并补回归，不增加规则框架。仍未执行的仅为范围外 Desktop 安装包及静默期 CONTENT_PENDING，不扩大成功声明。
