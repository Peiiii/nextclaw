# 压缩设置执行状态

- 截至2026-12-14 22:21（Asia/Shanghai）：flow=bugfix，风险L3/L4，task-id=dt-c4a50010。0.60.1全平台稳定发布已完成：[release.yml target=all / 49295844167](https://github.com/Peiiii/nextclaw/actions/runs/49295844167)success，冻结source=05698d5447b692be579604b81c4575d71f55fdac。NPM/Runtime0.60.1、Desktop0.0.314、30资产、更新通道及APT全部闭合；未重复上传0.60.0。
- 工作区：`/Users/peiwang/.codex/worktrees/context-compaction-settings/nextbot`，分支`codex/context-compaction-settings`。修复和产物回归提交2ffe3cd6a，合并远端metrics后05698d5447已正常推送至origin/master及任务分支。主工作区Bibo文档WIP不得覆盖。
- 当前合同：[验收契约](acceptance-contract.md)revision5，全部16项通过；正式Desktop49302477216完成五平台构建及适用安装/启动，四匹配平台实际包压缩回归全部通过，Windowsarm64仍只声明交叉构建。没有额外客户日志前置项。
- 根因：正式Desktop0.59.11的抛出端与guard使用不同错误类构造器，SESSION_BUSY漏过识别而变text/plain500；同例NPM返回409。已在等待首token和真实exec工具期间重现，单点控制副本修正后六次409，空闲200。修复原Kernel错误判定，用Error/name/既有错误码识别，不加通用500包装、不改整个构建条件、不绕过上游。
- 最新实际包级结果：Electron内置Node24.18.1，旧包500→候选JSON409/202，同requestId合并，1次摘要、1个完成检查点、真实工具副作用1次，槽清理。429/内容拒绝保留旧摘要及12条历史内容；原适配器429最多9次HTTP尝试未增。固定240000/50000预算：旧源524279字符且178条缩短，候选651766字符/175条完整。结果：`/Users/peiwang/.codex/tmp/nextclaw-compaction-20261214/frozen-golden/receipt.json`。
- 验证：76项快集、Kernel tsc、server/SDK/UI传播tsc、完整本地bundle构建、lint/治理/actionlint/维护性检查通过。此前真实35秒客户端超时对照、UI刷新、取消/冷重载及90秒默认deadline证据复用；未重复计费模型或截图。两条未修改conversation-content全文件测试的滚动样式/icon失败仍如实保留在历史日志，不计通过。
- 回归唯一入口：[压缩测试集](../../testing/context-compaction-cases.md)。新打包回归`apps/desktop/scripts/smoke/context-compaction.smoke.mjs`消费实际bundle；原Desktop发布owner在公开前以Electron执行同一构建产物。匹配架构四项动态执行，Windowsarm64为x64宿主交叉构建，沿既有产物检查，不冒充本机运行。新增门保护打包后的错误身份/HTTP合同；功能专属验证已在前序闭合。
- 内容：0.60.1选择patch，修复既有压缩操作，无独立新产品入口；双语notes/JSON/使用说明与release-review已准备，官网与社交单独标not-needed。新异步DTO用Session前缀，原已发布Ncp类型保留兼容。版本化和发布由原owner消费changeset。
- 发布结果：一次parent、一次Desktop正式child，21:20→22:21共60.97分钟。NPM发布job15分38秒，Desktop最慢macOSx64构建job19分27秒。全自动执行已证明，无需观察者在线。用户纠正后停止本地watch；ac2a5f1da修复原owner的监控冲突与同源重复验证取消，22项定向测试/actionlint/治理通过，不为验证流程重发版本。
- 客户沟通已授权且发出：issue74评论7650153076索要现场；本人于7685974538/7686016288补充。7699022759已说明真实复现与根因，不再要求找旧500日志；带“小魅”签名的先前回复为客户AI，未找到日志不构成反证。
- 收尾：线上本版本结构化说明及CORS已核对；4c6d394e4去除双语页面占位，由Docs Deploy49308947040自动部署并自验，不让Agent驻留轮询。reconcile已执行，主区既有Bibo WIP保留，由单例worker3204自动续跑（LOCAL_WORKTREE_RETRYING）。客户已收到正式版回复7702297144。历史过程与证据统一见[交付记录](../../logs/2026-12-09-context-compaction-settings/README.md)。
