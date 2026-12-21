# Desktop 发布自动化

## Beta

使用 `pnpm release:desktop:beta`。同一上下文已有等价本地 gate 才允许 `--skip-local-verify`；默认隔离 worktree。发布后用 closure script 验证 workflow、assets、gh-pages 和 public beta manifest，传播延迟不创建新 tag。

## Stable

使用 `pnpm release:desktop:stable`。必须先证明目标 runtime identity 已经作为 stable NPM/runtime 发布且 release target 没有静默混入后续 package 源码，再闭合 clean/non-behind、签名 secret preflight、适用的 package verify、GitHub release、workflow、assets、stable manifest 和 APT。Stable GitHub body 默认从 exact-version 结构化 release-notes JSON 确定性生成；也可由 standalone/recovery 显式传入 `--notes-file`。两条路径都必须满足中文在前、英文在后、绝对文档链接、无 frontmatter 和无自动生成提交噪音；结构化 JSON 缺失、版本/语言/链接不完整时 fail closed，禁止扫描其它目录或降级到单语言页面。该入口不调用任何 NPM publish 命令。

全平台正式发布只触发一次 `release.yml target=all`。父 workflow 在 Runtime 成功且内容 ready 后，以冻结的 Desktop target 在 GitHub Runner 调用本入口；允许跳过重复的本地 package verify，但 Desktop child workflow 的五平台 build/smoke、签名 preflight、Draft-first 公开门和 closure 均不得跳过。父 job 不持有 NPM token 或 Desktop signing key。

内容后补的恢复场景中，产品 target 仍为已发布的不可变提交；父 workflow 从本次冻结的内容 checkout 生成同版本正文与 URL，显式传入已有 `--notes-file` / `--release-notes-url`，Draft 和正式发布必须一致。禁止把当前 checkout 的 CONTENT_READY 当成旧产品提交也含内容的证据。打包预算等配置直接消费产品 target 的既有 owner，不在 workflow 内用正则改写源码以兼容当前版本。

Desktop 独立修复由既有 preflight owner 先拒绝未发布的 runtime 源码或共享依赖漂移，首次构建使用当前父流程冻结的完整源码 SHA，保留当前 workflow tree；不能回退到旧 shipping 提交触发 GitHub 内置令牌的 workflow 写权限限制。NPM/runtime identity 不变；已有正式 Desktop 的 shipping 内容未变时，由原恢复 owner 复用原 target/tag，仅内容或控制流程变化不制造新身份，prepare 阶段也不要求已公开的 checkpoint 是 Draft。Desktop shipping 变化才分配新构建。分配构建序号同时计入隐藏 Draft；只复用 target/channel 一致的 Draft，禁止重定向旧身份。

全自动等待必须有父子分层上限：Desktop child 的 Draft、五平台构建、资产上传、公开、update channel 和 APT job 都声明独立 timeout；CLI 等待预算必须覆盖 child 的阶段预算，父 `publish-desktop` job 再覆盖 CLI 等待和公开传播预算。CLI 等待耗尽时必须取消仍在运行的精确 child run，禁止父流程已失败而子流程继续公开。正常时长以 closure 的结构化观测为准，timeout 只是异常硬上限，不得被当作预计耗时。

GitHub Release 必须采用 Draft-first 原子公开：CLI 先创建隐藏 Draft，再从分支入口对同一个 release identity 显式 dispatch `desktop-release.yml`。GitHub Draft 公开前不存在 tag ref，禁止以 Draft tag 作为 workflow ref；CLI 必须显式传递不可变 `release_target` SHA，workflow 先核对 Draft `targetCommitish`，再 checkout 该 SHA，公开后 closure 反向验证新建 tag 精确指向同一 SHA。每次 dispatch 带唯一身份，闭环只等待该次 run。正式 workflow 是生产产物构建与验证的单一 owner：五平台各构建一次，安装/启动冒烟、上传、更新频道与 APT 全部消费同一 run 的 artifact；禁止先等待 `desktop-validate.yml` 构建一批不会发布的平行产物。日常 CI 保持独立，但不参与正式发布状态迁移。全部投影绑定该 release identity，禁止跟随推进中的分支漂移。五平台全部成功、30 个 installer/portable/bundle/manifest/update metadata/public key 资产完整上传并精确核验后，workflow 才能公开同一 Release。禁止以 `release.published` 作为构建触发器，禁止在资产缺失时降级公开。失败或取消时 Draft 对公众不可见；Release 已完整公开但 channel/APT 失败时只恢复未完成投影，不重复创建 release identity。

APT 直接索引同一 Release 的原始 `.deb`，不裁剪 seed、资源或二次上传重压缩副本。`gh-pages` 只存签名索引与 package-source；原 Pages artifact owner 从 Release 取包并验证大小/SHA256 后组装发布。Git 的 100 MiB 单文件限制不应误施加到该 artifact 传输；APT builder 属于安装包公开后的投影 owner，修改它仅恢复 APT，不改变已公开 Desktop identity。

## 完成门

- workflow overall success，矩阵与 publish jobs 全部成功；
- GitHub Release 在公开前保持 Draft，公开时精确资产集合已经验证；
- installer、portable、bundle、manifest、public key 等 assets 完整；
- `gh-pages` 与公开 manifest 版本、floor、releaseNotesUrl 一致；
- stable 的官网链接只在 release 与公开 channel 验证后更新；
- shipped bits 改变时 launcher/runtime identity 与 asset/manifest 同步变化；
- 隔离发布结果先闭合远程 `master`，再自动运行 `pnpm release:reconcile:mainline`；本地独有提交在隔离 worktree 合并验证，活跃 WIP 由 retry worker 保护并自动续跑，不要求用户手工 rebase。
- standalone desktop 完成后报告 `DESKTOP_READY`；全平台由父 `release.yml` 在同一 run 汇总 `ALL_PLATFORMS_READY`，Delivery 交付提交回执，不在线盯守。
- closure 必须输出 `nextclaw.desktop-release/v1` 结构化观测，包含 workflow 总 wall time、各 job 时长与最慢 step；失败 run 也输出已完成阶段，作为后续发布复盘的统一事实源。

网络/TLS、Pages 传播、Docker pull 或 upload stalled 先按恢复 reference 分类，不盲目改代码或创建新版本。
