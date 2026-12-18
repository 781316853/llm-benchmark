// 注:本文件供页面加载,由 scripts/lib/changelog.js 每次抓取后自动派生,请勿手改。
// 每个工具只保留最近 2 条(页面显示上限)+ entryCount(全量条数);
// 全量历史见同目录 changelog.js(抓取端合并基线,页面不加载)。
window.CHANGELOG = {
  'updated': '2026-12-18',
  'refreshedAt': '2026-12-18 16:35',
  'uiWindowDays': 14,
  'desc': '10 个 Agent 工具的官方更新日志汇总(仅正式版;DeepSeek Harness 尚处开发者预览期,按官方 Release 收录预发布版);每个工具展示最近 2 条更新,早于 14 天的条目仍保留并标注「超出窗口」',
  'tools': [
    {
      'id': 'codex',
      'name': 'Codex',
      'vendor': 'OpenAI',
      'kind': 'github',
      'changelogUrl': 'https://github.com/openai/codex/releases',
      'status': 'ok',
      'error': '',
      'lastOkAt': '2026-12-18 16:35',
      'entryCount': 141,
      'entries': [
        {
          'version': '0.179.0',
          'title': '0.179.0',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17T22:54:28Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.179.0',
          'body': '新功能\n- 按 Ctrl+X 再按 o 可隐藏两个侧边栏，专注于对话，同时不会丢失草稿。( #68006 )\n- 使用 Vim 风格的操作来复制转录文本，并在选择模式下按 Enter 键打开链接。( #67780 、 #67667 )\n- 在代理概览中置顶 Cloud 任务，当共享版块不可用时，可以使用设备本地置顶功能。( #68016 、 #68029 )\n- 在 macOS 和 Linux 上，从 TUI 侧边栏打开文件，并在桌面文件管理器中显示这些文件。( #68082 、 #68294 )\n- 在分组的记录条目中展开单个命令。( #68270 )\n- 使用/mcp login时自动补全MCP服务器名称。( #67641 )\n错误修复\n- 在没有沙盒限制的情况下重试沙盒命令时，需要单独的批准。（ #67933 ）\n- 通过符号链接访问目录时，保留只读沙盒限制。( #68036 )\n- 在临时 HTTP 启动失败后，在后续轮次中恢复 MCP 工具。( #67948 )\n- 在禁用 TUI 鼠标捕获时，保持鼠标滚轮滚动功能正常。 ( #67596 )\n- 修复在 WSL 中仅以 PNG 格式提供的剪贴板图像粘贴问题。( #67665 )\n- 防止在重新连接到云端线程后出现重复或不完整的回复。（ #67796 、#68277 ）\n文档\n- 更新 $openai-docs 技能的模型迁移和提示指南，包括如何更新推理和快速模式设置。( #67984 )\n杂项任务\n- 捆绑静态链接的 ripgrep 二进制文件，用于 Linux ARM64，以便文件搜索在 Alpine Linux 上正常工作。( #68001 )\n- 通过重叠 Linux 可访问性检查并避免多余的 Git 操作，减少启动开销。( #67550 、 #67583 、 #67700 )\n- 在模型请求之间重用 HTTP 连接，以减少连接建立的开销。（ #68026 、#68027 、#68028 ）\n变更日志\n完整变更日志：rust-v0.178.0...rust-v0.179.0\n- #67540 在初始 TUI 线程设置期间重试中断的模型刷新 @etraut-openai\n- #67550 将 Linux 减少动画查找与 TUI 启动重叠 @fcoury-oai\n- #67583 在 rollout 标头中重用线程的初始 Git 快照 @chess-oai\n- #67596 在禁用 TUI 鼠标捕获时保持滚轮滚动功能正常 @etraut-openai\n- #67597 修复 TUI Markdown 标题中的双向文本渲染 @etraut-openai\n- #67617 支持在 TUI 中使用 Vim 操作进行“命令中心”导航 @bc-openai\n- #67628 严格TUI变更的自动审批标准 @bc-openai\n- #67630 在所有表情符号重绘中保持 TUI 侧边栏标题和调整大小指南的一致性 @bc-openai\n- #67635 在 TUI 代理概览中预加载可见的云线程 @bc-openai\n- #67641 为 TUI 中的 /mcp login 添加服务器名称补全功能 @bc-openai\n- #67646 在 Cloud 任务连接时在 TUI 编辑器中打开它们 @bc-openai\n- #67661 在工作区路由刷新期间保留 TUI 模型选项 @bc-openai\n- #67665 支持在 WSL 中粘贴仅限 PNG 格式的剪贴板图像 @bc-openai\n- #67667 在转录选择模式下使用 Enter 键打开链接 @bc-openai\n- #67680 与报告共享云端线程历史记录需要征得同意 @bc-openai\n- #67699 Windows 进入睡眠状态时结束活动的 TUI 语音会话 @bc-openai\n- #67700 跳过不必要的 Git 增强功能，并在 Windows 上隐藏 Git 控制台 @chess-oai\n- #67732 处理 TUI 语音会话期间的 Linux 系统休眠 @bc-openai\n- #67735 对托管的Guardian审核使用实时模型目录 @ioanbudea-OAI\n- #67743 在云应用服务器客户端中处理现有的实时语音通话 @bc-openai\n- #67745 在 macOS 上进行 TUI 通话期间检测系统睡眠 @bc-openai\n- #67747 使云语音通话与其所属的后端和账户绑定 @bc-openai\n- #67749 对 Ctrl+C 和 /archive 使用相同的侧边聊天存档提示 @etraut-openai\n- #67780 将 Vim 风格的 yank 操作添加到 TUI 笔录选择模式 @bc-openai\n- #67791 在 MXC 沙盒中跳过空驱动器和无法识别的卷 @chess-oai\n- #67795 在 Windows 上将 SQLite 默认设置为增量自动清理 @chess-oai\n- #67796 重新连接到云时丢弃被取代的部分回复 @bc-openai\n- #67809 避免在工作区路由缓存命中时重新加载项目文件 @malsamiri-oai\n- #67878 在 TUI 斜杠菜单中，在 /model 旁边显示所选模型 @matthieucordier-oai\n- #67891 将 Ctrl+D 响应时间与 TUI 关闭分开测试 @jif-oai\n- #67898 在 macOS 上受托管网络策略约束的情况下，为 Statsig 指标提供 TLS 1.3 @jif-oai\n- #67900 在刷新失败后保留已安装应用的快照 @jif-oai\n- #67913 在 macOS 上 Statsig 指标导出 TLS 失败时，每个客户端警告一次 @jif-oai\n- #67916 阐明 Guardian v3 如何审核代理之间的协调 @felixxia-oai\n- #67933 要求对沙盒外的命令重试进行重新审批 @jif-oai\n- #67936 添加在切换聊天后自动关闭命令中心的选项 @fcoury-oai\n- #67948 在后续回合重试瞬态 MCP HTTP 启动失败 @jif-oai\n- #67955 为选择加入的模型延迟MCP资源工具 @dylan-hurd-oai\n- #67960 将提供商信息显式传递给实时客户端设置 @jiahao-oai\n- #67963 为现有的实时通话验证添加本地历史记录检查 @jiahao-oai\n- #67964 当访问程序需要更强的登录时停止重试 @igorrybalka-oai\n- #67965 当助手缺少目录元数据时，保留继承的访问程序 @eagle-oai\n- #67966 为主机提供的指令添加显式会话隔离 @Aismit\n- #67973 在应用服务器线程/启动中支持隔离的动态工具 @Aismit\n- #67975 在 TUI 中发生网络拒绝后，提供 Daybreak Blue 模型切换选项 @eagle-oai\n- #67976 对网络代理 TCP 连接使用 Windows DNS 解析器 @chess-oai\n- #67977 让 skills.list 发现主机技能，而不暴露本地路径 @adaley-openai\n- #67978 在OAuth存储发生变化时，重用未受影响的MCP状态目录 @jif-oai\n- #67979 仅在 TUI 中可用时显示已保存的侧边聊天快捷方式 @etraut-openai\n- #67980 为直接启动应用服务器添加 --log-dir @bc-openai\n- #67981 禁用动画时跳过TUI状态计时器的重绘 @etraut-openai\n- #67983 防止 TUI 侧边聊天继承持续推理工作 @jif-oai\n- #67984 更新 GPT-6.3 Astra 的 $openai-docs 迁移指南 @kkahadze-oai\n- #67985 让用户在 TUI 中翻页浏览长问题 @imac-oai\n- #67990 默认启用 TUI 多后端支持，且不延迟启动 @bc-openai\n- #67991 通过上游 URL 区分位于共享 HTTP 代理之后的 MCP 服务器 @zeno-oai\n- #67995 在轮到我摘要中保留委派和已安排提示 @btraut-openai\n- #67996 在代理中心版块导航中，在组开头和列表结尾处停止@bc-openai\n- #67998 发布到 R2 时，重试暂时的 GitHub 资产下载失败 @imac-oai\n- #68000 为空闲云插件预热提供完整的查找预算 @jaychen-openai\n- #68001 为 Linux ARM64 打包静态 ripgrep @seanh-oai\n- #68003 在线程重命名和目标刷新过程中保持 TUI 重试状态可见 @etraut-openai\n- #68004 在 256 色终端的 Markdown 回复中使内联代码与众不同 @fcoury-oai\n- #68005 在 CloudKit 票证查询断开连接时重试 macOS stapler 操作 @imac-oai\n- #68006 为 TUI 添加“仅限对话”快捷方式 @fcoury-oai\n- #68009 在 rollout 扫描期间修复中断的线程存档 @chess-oai\n- #68010 为代理创建的聊天启用持久读取状态 @yiqian-oai\n- #68011 当Orca重新获得焦点时，刷新TUI调色板 @fcoury-oai\n- #68012 在重复的“就绪”报告中保留缓存的 MCP 输入 @won-openai\n- #68014 记录 Apple Notary 提交的时间和 HTTP 状态 @imac-oai\n- #68015 在加载可见的云线程时保持 TUI 响应 @bc-openai\n- #68016 在TUI代理概览中支持云线程置顶 @bc-openai\n- #68017 报告 Linux 沙盒启动路径和 bubblewrap 密封指标 @iceweasel-oai\n- #68020 在 Windows TUI 中尊重不明确的字符宽度 @fcoury-oai\n- #68021 在 TUI 键盘指南中按住修饰键以预览快捷键 @bc-openai\n- #68023 构建应用程序和代码模式提示时跳过不必要的工作 @dkovalenko-oai\n- #68024 保持远程插件缓存写入的序列化和绑定回执读取 @TAFOYA-OAI\n- #68026 在一次交互中重用 Responses HTTP 连接池 @dkovalenko-oai\n- #68027 完成后清空分块的 SSE 正文，以允许连接重用 @dkovalenko-oai\n- #68028 在信任设置匹配时，在 macOS 上重用直接 HTTP 连接 @dkovalenko-oai\n- #68029 在 TUI 中为云任务支持设备本地 PIN 码 @bc-openai\n- #68030 在 CodexThread 上显示实时历史记录恢复状态 @kchainani-oai\n- #68032 按模型配置技能工具延迟和描述长度 @paris-oai\n- #68036 在符号链接别名之间保留沙盒限制 @viyatb-oai\n- #68038 使用会话协议标志和传输方式标记 MCP 发现指标 @tsarlandie-oai\n- #68042 将远程插件存档下载失败与验证分开报告 @caseysilver-oai\n- #68043 让独立网络代理查询 Unix 策略套接字 @viyatb-oai\n- #68044 使用当前线程的 Daybreak 设置进行自动目标轮换 @sayan-oai\n- #68048 按模型控制环境上下文延迟 @anp-oai\n- #68050 将动画形式的 2026 年 Codex 回顾添加到 TUI @etraut-openai\n- #68053 将发起人纳入Responses API客户端元数据 @marksteinbrick-oai\n- #68057 在 iTerm2 和 Herdr 窗格中启用实时调色板通知 @fcoury-oai\n- #68058 从 Linux 沙盒中移除未使用的 Landlock 文件系统强制执行 @ioanbudea-OAI\n- #68060 将隐藏的光标停在审批页脚上方，以避免 IME 滚动 @etraut-openai\n- #68066 解析并验证托管要求中的工作区公告 @willwang-openai\n- #68070 支持 codex-network-proxy 的受监督启动 @viyatb-oai\n- #68071 使用更少的子进程收集 Git 元数据 @dylan-hurd-oai\n- #68072 在TUI提示中将本地插件提及内容编码为链接 @bc-openai\n- #68079 在命令执行分析中记录启动环境 @anorth-oai\n- #68082 从 macOS TUI 侧边栏打开本地文件并在 Finder 中显示 @fcoury-oai\n- #68087 在Codex模型目录缺失时仍可使用工具搜索 @charliemarsh-oai\n- #68091 在Mermaid流程图节点上接受十六进制颜色样式 @etraut-openai\n- #68094 为上下文文本添加环境范围的凭据掩码 @viyatb-oai\n- #68097 将 Linux 网络代理的生命周期与策略会话绑定 @viyatb-oai\n- #68098 在各轮次之间重复使用 MCP 工具目录，但不保留实时绑定 @apanasenko-oai\n- #68109 在下达审核决定之前，将远程 Guardian 检查点排入队列 @bromano-oai\n- #68111 通过发件人的执行器读取子代理媒体附件 @anp-oai\n- #68119 按 Esc 键退出简历选择器时保留 --approve-for-me @etraut-openai\n- #68147 按发现版本标记执行器技能目录指标 @TAFOYA-OAI\n- #68162 在后期 DA1 鼠标报告测试中，对 /quit 使用带括号的粘贴 @jif-oai\n- #68167 在布尔值覆盖中保留嵌套的 guardianv2 设置 @ioanbudea-OAI\n- #68198 将沙盒拒绝检测与诊断记录分开 @ioanbudea-OAI\n- #68222 仅在会话 ID 不存在时生成回退线程 ID @jif-oai\n- #68224 在对阶段 1 内存输出进行排序时缓存线程 ID 字符串 @jif-oai\n- #68225 直接从拒绝和被阻止的请求记录沙盒违规 @ioanbudea-OAI\n- #68227 将每个 Guardian v3 收件箱帖子作为单独的审核者输入交付 @felixxia-oai\n- #68229 将 Guardian 收件箱证据与待处理操作一起计入预算 @felixxia-oai\n- #68232 遵守 Guardian 审核输入限制，并分享一条遗漏通知 @felixxia-oai\n- #68237 使用“包含”来对 host_executable 路径进行去重 @jif-oai\n- #68238 在实时移交清理过程中避免重复的 ID 扫描 @jif-oai\n- #68246 使 Guardian v2 异步评分默认继承同步预算 @ioanbudea-OAI\n- #68252 在所有 Windows 沙盒后端统一执行开始时间 @iceweasel-oai\n- #68258 延长 TUI 分支摘要的 gh 超时时间 @etraut-openai\n- #68262 将步骤上下文用作工具调用的回合状态的唯一来源 @jif-oai\n- #68266 当 TUI 重用守护进程时，跳过已安装版本检查 @bc-openai\n- #68270 让用户在TUI转录组中展开单个命令 @etraut-openai\n- #68274 允许 skills.read 按确切名称解析未列出的技能 @adaley-openai\n- #68276 允许特定轮次的 MCP 配置刷新推迟预热 @TAFOYA-OAI\n- #68277 当历史记录落后于实时回复时，重试 TUI 云恢复 @bc-openai\n- #68281 在子轮次启动期间开始云插件发现 @bromano-oai\n- #68283 从继承的 V2 子分支中省略中断标记 @rhan-oai\n- #68285 在TypeScript SDK中保持恢复线程ID的位置不变 @pakrym-oai\n- #68286 默认启用外部代理内存导入 @aramaraju-oai\n- #68289 当首选设备登录时，跳过自动网关浏览器登录 @vishnu-oai\n- #68291 对新的TUI线程使用服务器确认的权限 @etraut-openai\n- #68292 让应用服务器为新的 TUI 会话解析权限 @etraut-openai\n- #68293 在 Linux 沙盒挂载中保留非 UTF-8 路径 @viyatb-oai\n- #68294 在 Linux 桌面启用侧边栏文件操作 @fcoury-oai\n- #68297 将本地压缩提示标记为Harness生成的内容 @jif-oai\n- #68303 在已配置的 Vertex AI 目录中保留自定义模型别名 @andrewgu-oai\n- #68306 在运行时身份验证测试代理中按路径对请求进行分流 @won-openai\n- #68307 避免对 WebSocket 请求的工具清单进行两次序列化 @dkovalenko-oai\n- #68308 将 OTLP 指数直方图与固定分桶直方图一起导出 @bromano-oai\n- #68311 在 configRequirements/read 中显示托管工作区公告 @willwang-openai\n- #68315 将推理从异步压缩后保留的后缀中排除 @rka-oai\n- #68319 让模型对异步压缩后保留的消息进行构架 @rka-oai\n- #68324 将原生 Rex 文件链接添加到可见的 TUI 记录中 @fcoury-oai\n- #68325 在 TUI 启动时，请求对较旧的本地守护进程进行后台更新检查 @etraut-openai\n- #68326 在Windows上进行颜色检测后刷新自动TUI主题 @etraut-openai\n- #68327 在TUI历史记录重播期间延迟内联可视化权限检查 @bc-openai\n- #68335 使用 rmcp 3.14.0 处理超大和格式错误的 MCP 响应 @callie-openai\n- #68336 将每次调用的主机数据传递给线程重新附加钩子 @chiam-oai\n- #68337 在 TUI 侧边栏选项卡中启用本地 Windows 文本预览 @fcoury-oai\n- #68341 允许为工作区公告使用自定义标题和“关闭”按钮标签 @willwang-openai\n- #68345 使用 WFP 强制执行离线 Windows 沙盒环回限制 @chess-oai\n- #68346 在 MCP OAuth 回调中识别环回 IP 和显式端口 @chess-oai\n- #68347 每次启动 TUI 时警告一次有关已弃用的 -c 覆盖项 @bc-openai\n- #68348 默认列出所有已启用授权机构的技能 @adaley-openai\n- #68354 在分组技能目录中隐藏多余的权限标签 @adaley-openai\n- #68355 在代理命令中心后台归档任务 @bc-openai\n- #68356 允许通过代理策略套接字进行一次性 HTTP 请求审批 @viyatb-oai\n- #68357 使用 Codex 更新更新托管后台服务器 @etraut-openai\n- #68359 将已准备好的图像元数据传递给附件存储 @bkotsopoulos\n- #68365 为新的本地 Codex 执行线程添加子代理标志 @bc-openai',
          'h': '6d2a9b27'
        },
        {
          'version': '0.179.0-alpha.5.2',
          'title': '0.179.0-alpha.5.2',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17T19:47:51Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.2',
          'body': '0.179.0-alpha.5.2 版本',
          'h': 'fd58854'
        }
      ]
    },
    {
      'id': 'claude-code',
      'name': 'Claude Code',
      'vendor': 'Anthropic',
      'kind': 'github',
      'changelogUrl': 'https://github.com/anthropics/claude-code/releases',
      'status': 'ok',
      'error': '',
      'lastOkAt': '2026-12-18 16:35',
      'entryCount': 287,
      'entries': [
        {
          'version': '2.1.352',
          'title': 'v2.1.352',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17T18:35:15Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.352',
          'body': '## 有哪些变化\n\n- 新增了`/code-review --stack`，用于在一次运行中审核一个分支及其堆叠的分支，并将结果按分支分组。使用`--comment`时，每个检测结果都会进入其所在分支的拉取请求\n- 在设置文件中添加了对MCP工具的一个参数的拒绝和询问规则的支持，例如`mcp__github__create_pull_request(repo:acme*)`\n- 新增了`pluginRedirects`托管设置：组织可以将用户从插件迁移到其所管理的应用商店中的经过审核的副本，同时保留其启用状态和非机密选项\n- 为会话的仓库（例如使用 `/add-dir` 添加的仓库）添加了 `/diff` 选项卡，并为在包含多个仓库的文件夹中启动的会话添加了 `/diff` 支持\n- 添加了`sandbox.network.allowLocalPorts`，以便让 macOS 上的沙盒命令连接到特定的本地主机端口\n- 为 Google Cloud 上的 Claude 模型（由 Anthropic 管理）添加了快速模式（`/fast`），但 Claude Desktop 除外；该模式适用于 Opus 5.5 和最新的 Fable；如果被拒绝，则会回退到标准速度\n- 添加了 `OTEL_LOG_TOOL_NAMES`，以便在 OpenTelemetry 的工具、`skill_activated` 和 `plugin_loaded` 事件中记录 MCP、技能和插件的名称，但不记录工具输入\n- 将 Rust 添加到 `/claude-api` 技能中：在 Rust 项目中，Claude 现在使用 Anthropic Rust SDK，而不是建议使用 cURL\n- 当 `CLAUDE_CONFIG_DIR` 以 `~` 开头时，在启动时添加了警告：它不会被展开，因此每个项目都有自己的配置文件夹\n- 当 macOS 的文件监视服务使用过多内存，或者您的 shell 即使没有启动文件也启动缓慢时，为 `/doctor` 和 `claude doctor` 添加了警告。\n- 修复了在 Chrome 中使用 Claude 时，当您在 `/compact` 后请求另一个网站时，Claude 比以前更频繁地替换您正在填写的页面的问题（2.1.349 中的回归）\n- 修复了在作为 Git 仓库的主文件夹下每次都询问 Git 命令的问题：提示现在会提供一个命令，让您信任该仓库并结束询问（2.1.349 中的回归）\n- 修复了当 `CLAUDE_CODE_SHELL` 是启动纯 `sh` 的包装脚本时，Bash 输出中出现 `builtin: not found` 行的问题（2.1.348 中的回归）\n- 修复了设置Shell变量的Bash命令（例如`X=1; ls`）在会话初期短暂请求权限（或被`-p`拒绝）的问题（2.1.333中的回归）\n- 修复了 npm 更新将正常运行的 Claude Code 替换为下载中断时无法启动的版本的问题\n- 修复了无界面、SDK 和云会话在恢复时丢失先前对话的问题，例如在空消息或后台作业报告之后。\n- 修复了在 Claude 工作时，在输入`/clear`后发送消息时消息丢失的问题\n- 修复了在命令或编辑开始后按下 Esc 键时，Claude 被告知命令或编辑被拒绝的问题，这可能导致它重复执行工作\n- 修复了工作流代理在使用限制重置后或在您恢复工作流时从头开始的问题；现在，它们可以从停止的地方继续。\n- 修复了`claude -p`结果仅包含Claude答案的最后一部分，或者当回复以思考结束时没有任何内容的问题（anthropics/claude-code#117290、anthropics/claude-code#117229）\n- 修复了移除工作树时会删除其中挂载的磁盘或文件夹的文件的问题（Linux 和 WSL）\n- 修复了`claude purge`在清除`my-app`时会删除路径相似的另一个项目（如`my_app`）的会话的问题；两者共享的任何内存仍会被删除\n- 修复了使用“←”、“/background”或退出对话框将会话移至后台时，丢失从未保存到磁盘的对话的问题；现在，会话将保持打开状态，并说明原因。\n- 修复了使用`claude --bg --resume<id>`创建的后台副本在第一次轮次之前重启时丢失对话的问题\n- 修复了一条非常长的消息导致在 Bedrock、Vertex、Foundry 和网关上，以及在遥测关闭的情况下，所有后续消息均因“提示过长”而失败的问题\n- 修复了非常长的会话的记录以 GB 为单位增长，并且恢复速度缓慢的问题，因为每次压缩都会另行保存一份所有工具调用的列表\n- 修复了 Claude Desktop 会话覆盖 `~/.claude.json` 中已登录账户的问题，该问题可能导致同一台机器上的终端或 VS Code 会话切换到其他账户或组织\n- 修复了在您的登录正在续期时，另一个程序启动 Claude Code 并在其给出第一个答案后立即停止，导致您被注销的问题\n- 修复了以下问题：从 claude.ai 同步的技能在另一个会话续订登录后出现“未知技能”错误，以及在登录了两个账户或组织的计算机上同步的插件消失。\n- 修复了 claude.ai 连接器在您在 claude.ai 上再次登录后，在新会话中仍显示为需要身份验证的问题\n- 修复了当控制台密钥或`ant auth login`配置文件也已保存时，过期的 claude.ai 登录显示“此会话属于其他账户”的问题\n- 修复了已终止的订阅被报告为“您的组织已禁用 Claude 订阅访问权限”的问题，或通过 `/model` 被报告为“当前不允许 OAuth 身份验证”的原始错误的问题\n- 修复了一些订阅登录显示为“Claude API”的问题，以及将支出限额或使用额度设置问题归咎于您所在组织的消息（实际上是您自己的设置）\n- 修复了 Claude 应用网关会话默认使用 Opus 4.7 和 Sonnet 4.6，而不是网关提供的最新版 Opus 和 Sonnet 的问题\n- 修复了当`ANTHROPIC_BASE_URL`网关拒绝最新模型时，默认模型、`opus`和`sonnet`模型每次轮询都失败的问题；现在轮询将切换到上一个模型\n- 修复了当代理的`model: opus`（或其他系列）不可用时，`claude --agent`在Claude API、Bedrock、Vertex和Foundry上失败的问题；现在它会降级到较旧的模型\n- 修复了工具调用失败的问题，该问题是由于网关一次性发送调用的全部输入（而非分批发送）时缺少参数所致（anthropics/claude-code#117301）\n- 修复了以下问题：当在允许“思考”的模型上禁用“思考”时，`CLAUDE_CODE_EXTRA_BODY` 会导致所有提示失败；在拒绝“思考”的模型上，WebFetch 和提示钩子也会失败（anthropics/claude-code#99832）\n- 修复了桌面应用、VS Code、`claude -p` 和 SDK 中的后台子代理在命令或 Monitor 结束后不恢复，直到主对话的第一轮结束才恢复的问题\n- 修复了子代理在 Claude 停止它后拒绝继续的问题，原因是它被告知您拒绝了它的命令\n- 修复了以下问题：由已停止的子代理启动的程序仍保持运行状态，以及在 Bedrock、Vertex 和 Foundry 上或在遥测功能关闭的情况下，子代理的结果在另一个代理向其发送消息后丢失\n- 修复了已停止的队友仍在其队列中运行工具调用的问题\n- 修复了在后台代理运行时，您回答了 Claude 的问题后，会话仍显示为需要输入的问题\n- 修复了云会话在您按下“停止”后立即自行开始一轮的问题，该问题是由于有通知正在等待；现在，通知将在您的下一轮后读取。\n- 修复了在`/remote-control`对话框打开时远程控制消息未得到回复的问题，以及在Claude切换到子文件夹后，Claude回复中的文件链接无法通过远程控制打开的问题\n- 修复了 Claude 为自己安排的唤醒任务经常以无人启动的 `/loop` 形式运行的问题\n- 修复了`/goal`超过回合限制（例如“或在20回合后停止”）或未达到回合限制就停止的问题\n- 修复了计划模式在Claude未将计划保存到其文件时要求您批准空白计划的问题，以及在您批准计划时粘贴到批准提示中的图片丢失的问题\n- 修复了使用“清除上下文”批准的计划在未告知Claude其工作目录、模型、工具、代理和技能的情况下开始的问题\n- 修复了在`/goal`、`!`命令或MCP提示后第一轮对话在没有计划模式指令的情况下开始的问题\n- 修复了`/compact`和自动压缩在经典渲染器中擦除屏幕上消息的问题；现在，它们将保留在滚动历史记录中，但屏幕阅读器模式除外\n- 修复了在 macOS 和 Linux 上编辑文件后或滚动离开后再滚动回来时，全屏模式下的加载指示器和已用时间冻结的问题\n- 修复了在输入包含重音符号、日语、中文、韩语或西里尔字母的命令或技能名称时“/”菜单关闭的问题\n- 修复了在 tmux 3.7 中，某些表情符号后字母丢失，以及后台会话在每次小改动时都会重绘整个窗格的问题。\n- 修复了在设置 mise 后，执行 `source ~/.zshrc` 或 `source ~/.bashrc` 时，未知命令错误循环重复的问题。\n- 修复了 macOS 上 Grep 在文件夹中的文件仅在线存储时重复已完成的搜索，有时还会丢失匹配项的问题\n- 修复了当托管设置中的“PreToolUse”钩子返回包含工具所没有的字段的“updatedInput”时，内置工具调用被拒绝的问题\n- 修复了由服务器托管设置启用的插件在 VS Code 和桌面应用中加载时，若这些设置未被缓存，则无法加载其 MCP 服务器、技能或代理的问题。\n- 修复了在没有缓存托管设置的情况下启动的会话中，服务器托管的 `autoCompactWindow` 被忽略的问题；正在运行的会话现在也会遵循托管窗口的更改\n- 修复了`/reload-plugins`无法重启启动失败的插件本地 MCP 服务器，以及鼠标点击无法在插件的输入字段中移动光标的问题（anthropics/claude-code#116701）\n- 修复了当`--settings`启用沙盒时`/sandbox exclude`被拒绝的问题（anthropics/claude-code#98592），以及当macOS沙盒阻止Keychain时`claude doctor`不输出任何内容的问题\n- 修复了当您发来新消息打断 Claude 时，Claude 会重复执行连接器的操作（例如发送电子邮件）的问题\n- 修复了在通过`CLAUDE_CODE_DISABLE_AUTO_MEMORY`或`--safe-mode`关闭自动记忆的情况下恢复对话时，Claude仍会保存记忆的问题\n- 修复了在 Opus 5.5 及更高版本中，当您对危险的 `rm` 命令回答“否”，或在重复阻止后对自动模式的提示回答“否”时，Claude 看不到命令被标记的原因的问题\n- 修复了当用户消息的`content`为空且该消息紧跟在回复之后时，`claude -p --input-format stream-json`报错“此模型不支持助手消息预填充”的问题\n- 修复了`claude setup-token`在窄终端中打印其令牌时带有换行符的问题，该问题导致复制的令牌无法登录\n- Windows：修复了当防病毒软件、备份软件或同步软件短暂锁定记录文件时，对话历史记录丢失消息的问题\n- Windows：修复了在 Monitor 或 `npm run` 停止后仍继续运行的程序，例如 `tail`、`grep` 和开发服务器\n- Windows：修复了在工作目录下的文件夹中搜索时，Glob 和 Grep 对“src/*.ts”等模式找不到任何结果的问题\n- Windows：修复了在打开后台会话后，每行向左偏移一列，直到窗口大小被调整的问题\n- 提高了在最新 macOS 版本上的可靠性，在这些版本中，将文本粘贴到终端中可能会导致系统结束会话\n- 改进了 Claude 应用网关背后的`/model`：现在会显示网关提供的 Opus、Sonnet 和 Haiku 版本\n- 改进了`/mcp`，可列出项目中待批准或已被拒绝的`.mcp.json`服务器，并说明对每个服务器应采取的措施\n- 改进了 Bedrock、Vertex、Foundry 和网关上的自动模式：子代理操作的安全检查现在会读取您的近期消息\n- 改进了 macOS 和 Linux 沙盒中 Node 的 `fetch` 和 `https`：当它们无法访问允许的主机时，会指示 Claude 使用 `NODE_USE_ENV_PROXY=1` 重试，沙盒自动允许功能现在接受此设置\n- Windows：通过重用一个搜索进程（包括在 Bedrock、Vertex 和 Foundry 上），提高了 Grep 和 Glob 的速度；要退出此功能，请在 `PATH` 上使用 `rg` 将 `USE_BUILTIN_RIPGREP` 设置为 `0`\n- 更新了 Claude 应用网关默认值：要继续使用旧版 Opus 或 Sonnet，请设置 `ANTHROPIC_DEFAULT_OPUS_MODEL` 或 `ANTHROPIC_DEFAULT_SONNET_MODEL`\n- 在 Opus 5.5 和低于最大精度的 Fable 上，更改了 `claude -p` 和 VS Code 中的 `/code-review`，以查找遗漏的漏洞并隐藏次要发现；`--include-nits` 或 `--include-pre-existing` 可显示这些内容。\n- 更改了自动模式，以阻止安全检查标记的递归删除，即使有询问规则涵盖该操作（在这种情况下，您可以允许被阻止的命令）；一旦您允许重试，就会打开该规则的提示。\n- 将 Terminal.app、Ghostty 和 Rex 中的全屏滚动加速默认设置为关闭；将 `wheelScrollAccelerationEnabled` 设置为 `true` 以重新启用\n- 已更改超过一分钟的命令，以便在子代理有消息时、在 Bedrock、Vertex 和 Foundry 上，或在遥测关闭的情况下（不在 `claude -p` 中或在自托管 Runner 上）移至后台\n- 更改了`PostToolUse`钩子，以便对于以这种方式移动的命令，显示空成功，且无输出；`CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1`可避免这种情况，但会关闭所有后台任务\n- 已更改具有自定义证书或 TLS 设置的 Pro、Max 和 Ultra 会话：某些模型请求现在使用 `/v1/messages/` 下的路径。代理规则应与 `/v1/messages` 前缀匹配\n- 即将变更（2027 年 1 月 5 日或之后）：所有位于代理或自定义 CA 后面的付费订阅都将向 `/v1/messages/` 下的路径发送一些请求。代理规则应与 `/v1/messages` 前缀匹配\n- 更改了对来自 MCP 服务器的事件的订阅，使其在远程控制、VS Code 和 Claude Desktop 会话中不再在 30 分钟后结束\n- 将`claude remote-control`和`claude ultrareview`中的文件夹信任问题更改为以“否”开头的菜单\n- 将`claude plugin list --json`更改为显示插件的`.mcpb`或`.dxt`服务器的`${user_config.*}`占位符，与其他插件服务器的显示方式相同\n- 将 Artifact 工具的页面和文件发布上限从 23 MiB 提高至 32 MiB\n- 将第三方提供商的 Claude Desktop 的“Claude”选项卡中的自动压缩更改为 Sonnet 5.5 和 Haiku 5.5 上的 500K 窗口（原为 1M）；管理员可以设置 `autoCompactWindow` 来更改此值\n- 移除了针对 MCP 服务器的实验性 `CLAUDE_CODE_ENABLE_XAA` 登录方式（`claude mcp xaa`、`--xaa`、`oauth.xaa`、`xaaIdp`）；这些服务器现在在 `/mcp` 中使用常规 OAuth 登录方式\n- 自托管 Runner：针对以下情况添加了日志警告：`managed-mcp.json` 损坏、托管设置无效、`settings.json` 中的 `mcpServers`（在此处被忽略），以及主机的 MCP 服务器出现故障或需要登录\n- 自托管 Runner：已更改（破坏性）日志文本，因此请更新您的警报。“可能已断开”和“未到达子级”已不再使用；请查找包含“未送达”或“从未确认”的“警告”行。\n- 自托管 Runner：更改（破坏性）了具有工作区信任的 `EnterWorktree`，以拒绝会话未开始时使用的子模块或仓库；请使用 `cd`，或<path>在包装器中添加 `--add-dir `\n- [VSCode] 在登录过期前最后 3 天添加了警告，其中包含用于重新登录的链接\n- [VSCode] 修复了在更改包含方向标记（如希伯来语或阿拉伯语）的文本的建议编辑后出现的“未找到字符串”问题（2.1.349 中的回归）\n- [VSCode] 修复了在另一个会话中选择了其他模式后，重新加载或重新打开时会话退出手动模式的问题\n- [VSCode] 修复了在建议编辑的残留选项卡（例如从“搜索”中打开的选项卡）中输入的代码在保存时丢失的问题；该选项卡现在为只读。\n- [VSCode] 修复了当您点击 Claude Code 的终端选项卡，然后关闭差异选项卡并选择“保存”时，建议的编辑被拒绝且您对其所做的更改丢失的问题\n- [VSCode] 修复了在 Claude Code 启动时窗口重新加载导致某些提示丢失的问题，以及“已停止响应”通知隐藏未发送文本的问题\n- [VSCode] 修复了在窗口重新加载后，达到使用限制而停止的聊天自行开始新一轮对话的问题\n- [VSCode] 修复了在安装某些其他扩展时，聊天无法启动并显示“toUpperCase 不是函数”的问题（anthropics/claude-code#116393）\n- [VSCode] 修复了在远程窗口最小化后出现的“差异未加载”错误警告，以及工具调用时的错误插件警告\n- [Claude Code网页版] 当您为云会话选择的GitHub仓库是您的GitHub账户可能无法访问或推送的仓库时，会显示一条警告。\n- [网页版 Claude Code] 在云会话设置的 GitHub 步骤中添加了“暂时跳过”按钮，适用于部分团队版和企业版成员。此前，这些成员如果不关联 GitHub 就无法继续操作。\n- [网页版 Claude Code] 修复了编辑消息、回溯和侧边聊天在闲置时停止的云会话中经常失败的问题；现在，这些功能通常会重新启动会话。\n- [网页版 Claude Code] 修复了当首次克隆中断时，一些云会话在启动时缺少仓库的问题；现在，会话通常会再次克隆这些仓库。\n- [Claude Code网页版] 修复了MCP服务器的表单（该表单会要求您输入内容）在您重新加载云会话页面时消失，或者在您打开会话时该会话处于等待状态而导致表单不显示的问题\n- [网页版 Claude Code] 修复了在 Claude 等待其在后台启动的构建或测试运行时，一些云会话在侧边栏中显示为闲置状态的问题\n- [网页版 Claude Code] 更改了模型已被贵组织禁用的计划任务：例如，Sonnet 任务现在通常会在最新允许的 Sonnet 模型上运行，而不是切换到 Opus 模型\n- [Claude 标签] 在 Slack 中添加了工作量控制功能：使用 `!effort` 和一个级别（例如 `!effort xhigh`）来提及 Claude，即可设置它在该线程中的工作量。\n- [Claude 标签] 在访问捆绑包中为允许的域添加了路径模式，因此管理员可以仅允许域上的某些路径\n- [代码评审] 修复了当 Claude 未收到新拉取请求已打开的通知时，这些请求永远不会得到评审的问题；现在，添加标签、指定评审人或在提交后不久进行编辑，即可启动评审。',
          'h': 'ee220714'
        },
        {
          'version': '2.1.351',
          'title': 'v2.1.351',
          'date': '2026-12-16',
          'dateRaw': '2026-12-16T23:15:14Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.351',
          'body': '## 有哪些变化\n\n- 错误修复和可靠性改进',
          'h': '99d15a6'
        }
      ]
    },
    {
      'id': 'opencode',
      'name': 'OpenCode',
      'vendor': 'Anomaly (原 SST)',
      'kind': 'github',
      'changelogUrl': 'https://github.com/anomalyco/opencode/releases',
      'status': 'ok',
      'error': '',
      'lastOkAt': '2026-12-18 16:35',
      'entryCount': 500,
      'entries': [
        {
          'version': '2.6.3',
          'title': 'v2.6.3',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17T20:43:56Z',
          'tags': [
            'Highlights',
            'Core',
            'Bug fixes',
            'TUI',
            'Improvements',
            'Desktop'
          ],
          'url': 'https://github.com/anomalyco/opencode/releases/tag/v2.6.3',
          'body': '### 亮点\n\n- **“主页”回归**：“主页”回归到桌面侧边栏和标题栏，按天列出每个项目的会话，并按服务器分组，使用`Alt+Home` / `Cmd+B`即可打开。“设置”现在位于“主页”上，而不是侧边栏和标题栏上。([#72242](https://github.com/anomalyco/opencode/pull/72242))\n- **Web UI 身份验证和崩溃修复**：为反向代理身份验证发送同源凭据，保护启动 Wasm 预热，并修复 Firefox 子代理崩溃问题。([#72181](https://github.com/anomalyco/opencode/pull/72181)、[#72165](https://github.com/anomalyco/opencode/pull/72165)、[#72160](https://github.com/anomalyco/opencode/pull/72160))\n- **Wayland 和 Linux 浏览器修复**：记住 Wayland 窗口大小、最大化和全屏状态，并在 `umask 0002` 下启动浏览器引擎。([#72136](https://github.com/anomalyco/opencode/pull/72136)、[#72201](https://github.com/anomalyco/opencode/pull/72201))\n- **macOS 强调色和自定义主题**：恢复 macOS 的长按强调色选择器，并从配置文件夹加载自定义桌面主题 JSON 文件。([#72227](https://github.com/anomalyco/opencode/pull/72227)、[#72167](https://github.com/anomalyco/opencode/pull/72167))\n- **任务栏徽章和浏览器对话框**：将已归档会话从未读徽章中排除，并修复浏览器基本身份验证和 JS 提示中输入延迟的问题。（[#72139](https://github.com/anomalyco/opencode/pull/72139)、[#72200](https://github.com/anomalyco/opencode/pull/72200)、[#72212](https://github.com/anomalyco/opencode/pull/72212)、[#72186](https://github.com/anomalyco/opencode/pull/72186)）\n- **MCP 应用已恢复**：在桌面版中重新启用实验性**MCP 应用**支持。([#72076](https://github.com/anomalyco/opencode/pull/72076))\n\n### 核心\n\n#### 错误修复\n\n- 阻止 `claude-agent` 会话写入 `/var/tmp` 下的 Claude Code 草稿区，并为其提供 OpenCode 的临时目录指导。([#72317](https://github.com/anomalyco/opencode/pull/72317))\n- 防止延迟的 MCP 响应显示为断开连接错误。([#72293](https://github.com/anomalyco/opencode/pull/72293))\n- 对于从桌面打开的持久终端，使用已配置的 `shell`，而不是始终回退到 `$SHELL`。([#72231](https://github.com/anomalyco/opencode/pull/72231))\n- 澄清“watch”工具的描述：重新监视同一目标会更新现有监视，并且“unattended”会立即应用于它。([#72000](https://github.com/anomalyco/opencode/pull/72000))\n- 在压缩后保持`/goal`提醒提示前缀稳定，以保留提示缓存。([#72057](https://github.com/anomalyco/opencode/pull/72057))\n- 在仅限元数据的还原阶段跳过不必要的 Git 快照，从而在停止未应答的提示时消除了 1–1.4 秒的延迟。([#72170](https://github.com/anomalyco/opencode/pull/72170))\n\n### TUI\n\n#### 改进\n\n- 添加`Ctrl+Shift+P`和`Super+K`作为命令面板的备用快捷键。([#72194](https://github.com/anomalyco/opencode/pull/72194))\n- 将`Super+Alt+[`和`Super+Alt+]`绑定到在用户消息之间切换的功能。([#72197](https://github.com/anomalyco/opencode/pull/72197))\n\n### 桌面版\n\n#### 改进\n\n- 在时间轴中，每轮最多显示六张图片或视频；`+N` 在**媒体**面板中打开其余内容（实验性**时间轴中的媒体**）。（[#72312](https://github.com/anomalyco/opencode/pull/72312)）\n- 在**行操作**中添加**无**选项，并使其下拉菜单与其他“设置”菜单保持一致。([#72269](https://github.com/anomalyco/opencode/pull/72269))\n- 将**主页**恢复到侧边栏（侧边选项卡和会话布局）和标题栏（顶部选项卡）：每个服务器的项目及其所有会话（按天显示），当连接多台服务器时按服务器分组，点击服务器即可将其置于焦点。`Alt+Home` 和 `Cmd+B` 再次打开“主页”，而不是搜索对话框。“设置”从侧边栏和标题栏移至“主页”（`Cmd+,` 仍可打开它）。（[#72242](https://github.com/anomalyco/opencode/pull/72242)）\n- 在现有 `mcp_apps` 标志的后面，恢复桌面版对实验性**MCP 应用** (`io.modelcontextprotocol/ui`) 前端的支持。([#72076](https://github.com/anomalyco/opencode/pull/72076))\n- 简化实验性**模型收藏夹**选择器：努力度显示在模型名称旁边，星号和拖动手柄在悬停时显示，按住 `Cmd`/`Ctrl` 可显示快捷方式。([#72263](https://github.com/anomalyco/opencode/pull/72263))\n- 在**设置 → 快捷键**中添加**记录按键**切换开关，以便通过按下按键组合来搜索按键绑定。([#72185](https://github.com/anomalyco/opencode/pull/72185))\n- 添加 `Cmd+Shift+[` 和 `Cmd+Shift+]` 作为在标签页之间切换的 macOS 默认快捷键。([#72183](https://github.com/anomalyco/opencode/pull/72183))\n- 添加“搜索最近关闭的”快捷键（Windows 和 Linux 上为 `Ctrl+H`；macOS 上默认未绑定）。（[#72184](https://github.com/anomalyco/opencode/pull/72184)）\n\n#### 错误修复\n\n- 将侧边栏的会话标题和章节标题粗细与 2.5.1 保持一致。([#72273](https://github.com/anomalyco/opencode/pull/72273))\n- 防止“审核”工具栏控件在窄面板上重叠。([#72332](https://github.com/anomalyco/opencode/pull/72332))\n- 在 macOS 网页版上，保留 `Option+向左键` 用于在问题答案中进行单词导航。([#72329](https://github.com/anomalyco/opencode/pull/72329))\n- 辅助功能：撰写器选择器会播报当前所选内容，附件移除按钮会播报附件名称，时间轴可作为文档使用，支持 NVDA、JAWS 和“讲述人”的插入符号浏览。（[#72334](https://github.com/anomalyco/opencode/pull/72334)、[#72315](https://github.com/anomalyco/opencode/pull/72315)、[#72307](https://github.com/anomalyco/opencode/pull/72307)）\n- 在 Web UI 获取时发送同源凭据，以便会话 Cookie 正向身份验证和 HTTP Basic 反向代理继续正常工作。([#72181](https://github.com/anomalyco/opencode/pull/72181))\n- 保护 WebAssembly 启动预热工作线程免受无头 Chromium 和崩溃循环的影响。([#72165](https://github.com/anomalyco/opencode/pull/72165))\n- 通过在绘制遍历过程中隔离“绘制保持”状态，修复在 Firefox 中创建子代理时发生的 Web UI 崩溃。([#72160](https://github.com/anomalyco/opencode/pull/72160))\n- 在 Linux Wayland 上，窗口大小、最大化和全屏状态在重启后保持不变，包括弹出式“设置”窗口和重新打开的窗口。([#72136](https://github.com/anomalyco/opencode/pull/72136))\n- 当 IPC 套接字父级目录具有组写入权限（`0775`）且归属于用户的主组（默认 `umask 0002`）时，允许 Linux 内置浏览器引擎启动。([#72201](https://github.com/anomalyco/opencode/pull/72201))\n- 恢复 macOS 的按住不放重音符号选择器，解析单行`\\[...\\]`显示数学公式，使行内数学公式对加粗/删除线不透明，并省略缺少的尾部 Markdown 表格单元格。([#72227](https://github.com/anomalyco/opencode/pull/72227))\n- 在内置浏览器的 HTTP 基本身份验证对话框、JS `prompt()` 输入和“停止对话框”复选框中立即渲染按键。([#72186](https://github.com/anomalyco/opencode/pull/72186))\n- 在权限提示中批准自动化时，显示完整的命令、脚本或提示文本、输入参数和资源。([#72214](https://github.com/anomalyco/opencode/pull/72214))\n- 从任务栏和 Dock 未读徽章中排除已归档的会话，在根会话中解决未读状态，要求加载会话信息以手动标记未读，并将“session_unread”与徽章摘要共享。([#72139](https://github.com/anomalyco/opencode/pull/72139)、[#72200](https://github.com/anomalyco/opencode/pull/72200)、[#72212](https://github.com/anomalyco/opencode/pull/72212))\n- 线程外数学渲染完成后，重新渲染“文件”Markdown 预览，而不是让原始 LaTeX 可见。([#72209](https://github.com/anomalyco/opencode/pull/72209))\n- 当回合从**正在处理**切换为**正在思考**且被固定在底部时，消除了约 28 像素的转录向上弹跳。([#72156](https://github.com/anomalyco/opencode/pull/72156))\n- 修复了连接到远程服务器时内置文件预览工具栏中的**… → 复制路径**。([#72173](https://github.com/anomalyco/opencode/pull/72173))\n- 从 `$OPENCODE_CONFIG_DIR/themes`（或 XDG/`~/.config/opencode/themes`）以及活动项目的 `.opencode/themes` 中发现并加载自定义桌面主题 JSON 文件。([#72167](https://github.com/anomalyco/opencode/pull/72167))\n- 在启动时保留已迁移的 V1 项目。([#72171](https://github.com/anomalyco/opencode/pull/72171))\n- 避免在浏览器MCP结果（如`browser_evaluate`）上发生二次字符串截断。([#71979](https://github.com/anomalyco/opencode/pull/71979))\n- 将**上下文**面板标签、工具提示和图表本地化为所有 62 种语言。([#72235](https://github.com/anomalyco/opencode/pull/72235))\n- 更新嵌入式 Rune 运行时，包括 Wayland `BTN_SIDE`/`BTN_EXTRA` 后退和前进导航、Linux 门户崩溃时的快速失败、macOS 打开面板复选框显示、Windows 文件对话框 `SetFolder` 回退、AVIF 标头验证以及分数缩放文本填充偏移修复。([#72210](https://github.com/anomalyco/opencode/pull/72210))\n- 修复了 Metal 驱动程序缺少 `MTLSharedEvent` 的 GPU 上 macOS 启动崩溃的问题。([#72254](https://github.com/anomalyco/opencode/pull/72254))\n- 更新嵌入式 Rune 运行时：CJK 标点符号在 macOS 上不再回退到符号字体，多行显示数学公式紧跟在散文渲染之后，并且修复了 `rst` 和 `asciidoc` 高亮器的卡顿问题。（[#72261](https://github.com/anomalyco/opencode/pull/72261)、[#72280](https://github.com/anomalyco/opencode/pull/72280)、[#72319](https://github.com/anomalyco/opencode/pull/72319))',
          'h': 'f20815c0'
        },
        {
          'version': '2.6.1',
          'title': 'v2.6.1',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17T12:59:06Z',
          'tags': [
            'Highlights',
            'Desktop',
            'Improvements',
            'Bug fixes'
          ],
          'url': 'https://github.com/anomalyco/opencode/releases/tag/v2.6.1',
          'body': '### Highlights\n\n- **Web UI upgrade fixes**: Restore `v2.5.1` web tabs and settings, show the real version and channel, and lazy-load secondary Wasm chunks. ([#72087](https://github.com/anomalyco/opencode/pull/72087), [#72078](https://github.com/anomalyco/opencode/pull/72078), [#72045](https://github.com/anomalyco/opencode/pull/72045), [#72081](https://github.com/anomalyco/opencode/pull/72081), [#72085](https://github.com/anomalyco/opencode/pull/72085), [#72092](https://github.com/anomalyco/opencode/pull/72092))\n- **WSL and Linux startup**: Fix WSL sidecar hangs on Windows and fall back to the bundled Linux CLI when staging fails. ([#72058](https://github.com/anomalyco/opencode/pull/72058), [#72096](https://github.com/anomalyco/opencode/pull/72096), [#72071](https://github.com/anomalyco/opencode/pull/72071))\n- **Browser cookies and crash fix**: Fix macOS `v2.5.1` cookie import retries and a crash typing non-ASCII text in the address bar. ([#72111](https://github.com/anomalyco/opencode/pull/72111), [#72064](https://github.com/anomalyco/opencode/pull/72064))\n- **Hex dictation and sounds**: Fix dropped Hex transcripts on Windows and restore 44.1 kHz notification sounds. ([#72112](https://github.com/anomalyco/opencode/pull/72112), [#72126](https://github.com/anomalyco/opencode/pull/72126), [#72103](https://github.com/anomalyco/opencode/pull/72103))\n- **Input and Firefox sharpness**: Fix Linux `fcitx5` IME, macOS double-space period and Russian `Ctrl+,/.`, `Ctrl+Insert` copy, and blurry 4K Firefox rendering. ([#72095](https://github.com/anomalyco/opencode/pull/72095), [#72119](https://github.com/anomalyco/opencode/pull/72119), [#72125](https://github.com/anomalyco/opencode/pull/72125))\n\n### Desktop\n\n#### Improvements\n\n- Split Settings, Connect/MCP/diagnostic overlays, the Psychoscript plugin runtime, and workspace Files/Review/Terminal panes into on-demand Wasm chunks (using shared linear memory, no extra headers required) so the Web UI downloads and compiles less at startup. ([#72045](https://github.com/anomalyco/opencode/pull/72045), [#72081](https://github.com/anomalyco/opencode/pull/72081), [#72085](https://github.com/anomalyco/opencode/pull/72085), [#72092](https://github.com/anomalyco/opencode/pull/72092))\n- Graduate **New question UI** out of **Settings → Experimental** and remove the classic question dock fallback. ([#72065](https://github.com/anomalyco/opencode/pull/72065))\n- Keep the Review side panel retained across toggles (with a 30-second rest cooldown) to eliminate open/close frame spikes. ([#72027](https://github.com/anomalyco/opencode/pull/72027))\n- Reduce CPU work when opening long prompts and keep a stable scroll anchor when collapsing them. ([#72101](https://github.com/anomalyco/opencode/pull/72101))\n\n#### Bug fixes\n\n- Migrate `v2.5.1` web `localStorage` tabs, closed tabs, side-panel state, active route, and settings on upgrade (including users who already landed on an empty `v2.6.0` tab). ([#72087](https://github.com/anomalyco/opencode/pull/72087))\n- Forward `OPENCODE_VERSION` and `OPENCODE_CHANNEL` into Rune Web release builds so `opencode serve` web clients display the real version and channel instead of `0.0.1` / `dev`. ([#72078](https://github.com/anomalyco/opencode/pull/72078))\n- Use the server directory picker in the Web UI for loopback servers (`127.0.0.1` and `localhost`), fixing **Add project** and **Open project** over `opencode serve` and `opencode pair`. ([#72138](https://github.com/anomalyco/opencode/pull/72138))\n- Fix Windows WSL managed sidecar startup deadlocks on `> 4 KiB` stdin payloads, pass `--foreground` to the login-shell `PATH` probe timeout so WSL sessions do not stall for 6 seconds or drop `PATH` entries, and surface spawn errors. ([#72058](https://github.com/anomalyco/opencode/pull/72058), [#72096](https://github.com/anomalyco/opencode/pull/72096))\n- Fall back to the bundled Linux CLI when staging into `~/.local/share` fails (for example on read-only, full, or lockless filesystems) and align sidecar discovery with the active `XDG_STATE_HOME`. ([#72071](https://github.com/anomalyco/opencode/pull/72071))\n- Fix a panic in the built-in browser address bar when typing multi-byte UTF-8 characters (such as Cyrillic, CJK, accented Latin, or emoji) during history search. ([#72064](https://github.com/anomalyco/opencode/pull/72064))\n- Fix macOS `v2.5.1` Electron browser cookie migration and manual **Import** retries so saved logins load instead of settling silently on `key_unavailable` without a Keychain prompt. ([#72111](https://github.com/anomalyco/opencode/pull/72111))\n- Send an empty body on bodyless Hex `POST` requests so Windows Hex dictation no longer drops finished transcripts or fails with `\'Lost Hex while listening\'`. ([#72112](https://github.com/anomalyco/opencode/pull/72112), [#72126](https://github.com/anomalyco/opencode/pull/72126))\n- Fix dragging session tabs to reorder in the vertical **Tabs** sidebar when manual tab groups are expanded. ([#72093](https://github.com/anomalyco/opencode/pull/72093), [#72108](https://github.com/anomalyco/opencode/pull/72108))\n- Restore the 44.1 kHz sample rate for bundled notification sounds so clips no longer sound muffled compared to `v2.5.1`. ([#72103](https://github.com/anomalyco/opencode/pull/72103))\n- Fix X11 XIM event filtering, flushing, and fallback IM recovery (restoring `fcitx5` input on Linux) and raise the Web UI CPU canvas soft pixel cap so 4K Firefox displays with fractional scaling stay sharp. ([#72095](https://github.com/anomalyco/opencode/pull/72095))\n- Support `Ctrl+Insert` to copy selected text on Windows and Linux and opt-in macOS \'Add period with double-space\' text substitution in the composer. ([#72119](https://github.com/anomalyco/opencode/pull/72119))\n- Commit non-alphabetic macOS `insertText` input under `Ctrl` so `Ctrl+,` and `Ctrl+.` insert punctuation on the Russian keyboard layout. ([#72125](https://github.com/anomalyco/opencode/pull/72125))\n- Support `Ctrl+N` and `Ctrl+P` selection navigation on macOS in Command palette, Settings search, and Jump to message. ([#72090](https://github.com/anomalyco/opencode/pull/72090))\n- Pass physical-pixel mouse coordinates to the built-in terminal emulator so hover, clicks, drags, and scroll events align under the pointer when display scaling or zoom is active. ([#72116](https://github.com/anomalyco/opencode/pull/72116))\n- Keep visible Browser tabs sized properly when toggling the left sidebar. ([#72026](https://github.com/anomalyco/opencode/pull/72026))\n- Open files with **Open in** (Zed, VS Code, Cursor) alongside their session\'s project folder instead of as a lone buffer. ([#72008](https://github.com/anomalyco/opencode/pull/72008))\n- Restore click-to-load inline local media controls in home and broad local sessions. ([#72023](https://github.com/anomalyco/opencode/pull/72023))\n- Update the embedded Rune runtime with additional Metal/Vulkan rendering, Wayland text-input leave/commit, Windows startup pacing, and virtual-list scrolling fixes. ([#72030](https://github.com/anomalyco/opencode/pull/72030), [#72039](https://github.com/anomalyco/opencode/pull/72039), [#72073](https://github.com/anomalyco/opencode/pull/72073))'
        }
      ]
    },
    {
      'id': 'kimi-code',
      'name': 'Kimi Code',
      'vendor': 'Moonshot AI',
      'kind': 'kimi',
      'changelogUrl': 'https://www.kimi.com/code/docs/kimi-code-cli/changelog.html',
      'status': 'ok',
      'error': '',
      'lastOkAt': '2026-12-18 16:35',
      'entryCount': 106,
      'entries': [
        {
          'version': '2.10.1',
          'title': '2.10.1（2026-12-15）',
          'date': '2026-12-15',
          'dateRaw': '2026-12-15',
          'tags': [
            '优化',
            '修复'
          ],
          'url': 'https://www.kimi.com/code/docs/kimi-code-cli/changelog.html#_2-10-1-2026-12-15',
          'body': '优化\n- 回复生成期间发送 /compact ，会在本轮结束后自动压缩上下文。\n- 新增或修改 MCP 服务器配置后自动生效。\n- @ 文件补全支持忽略大小写匹配，优先展示精确结果。\n- 读取与粘贴图片时保留原图清晰度。\n- 上下文压缩会完整保留首条用户消息。\n- 支持在 config.toml 中禁用指定技能。\n修复\n- 修复上下文压缩反复失败或意外触发的问题。\n- 修复后台命令输出过大被中断，或退出后后台进程异常崩溃的问题。\n- 修复部分 MCP 工具导致会话持续报错的问题。\n- 修复全屏模式下超宽行样式溢出到下一行的问题。\n- 修复了一些已知问题，并做了若干细节优化。更详细的变更记录见 GitHub 。'
        },
        {
          'version': '2.10.0',
          'title': '2.10.0（2026-12-10）',
          'date': '2026-12-10',
          'dateRaw': '2026-12-10',
          'tags': [
            '优化',
            '修复'
          ],
          'url': 'https://www.kimi.com/code/docs/kimi-code-cli/changelog.html#_2-10-0-2026-12-10',
          'body': '优化\n- 实验性 Tower 模式改用脚本批量调度子 Agent，减少 token 开销。\n- 优化了并行工具调用时的时序问题。\n- 修改 config.toml 中的 hooks 配置后自动生效，无需手动重新加载。\n- Agent 回复更直接，减少不必要的免责声明与冗余解释。\n- 移除全局全文搜索（ /api/v1/search 及其配置项不再可用）。\n修复\n- 修复退出 CLI 后 MCP 服务器或后台命令进程残留的问题。\n- 修复批准命令或发送消息后立即停止时，任务仍继续执行的问题。\n- 修复部分合法 config.toml 配置导致登录、登出或切换工作区报错，以及登出时误删其他服务配置的问题。\n- 修复长对话压缩偶发失败，以及包含图片或音视频的历史会话恢复异常的问题。\n- 修复 Windows 下登录、路径补全、 worktree 清理与状态栏命令等多项兼容性问题。\n- 修复了一些已知问题，并做了若干细节优化。更详细的变更记录见 GitHub 。'
        }
      ]
    },
    {
      'id': 'deepseek-harness',
      'name': 'DeepSeek Harness',
      'vendor': 'DeepSeek',
      'kind': 'github',
      'changelogUrl': 'https://github.com/deepseek-ai/deepseek-harness/releases',
      'status': 'ok',
      'error': '',
      'lastOkAt': '2026-12-18 16:35',
      'entryCount': 53,
      'entries': [
        {
          'version': '0.3.0-rc.4',
          'title': 'v0.3.0-rc.4',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17T11:51:53Z',
          'tags': [
            '体验优化',
            'Improvements'
          ],
          'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4',
          'body': '体验优化\n\n- 优化 Bash 工具的参数兼容性，执行时支持省略 `description` 参数直接运行命令。 @koalazf99\n\nImprovements\n\n- Improve Bash tool parameter compatibility so commands run directly when `description` is omitted at execution time. by @koalazf99\n\nFull Changelog: https://github.com/deepseek-ai/deepseek-harness/compare/dsh-v0.3.0-rc.3...dsh-v0.3.0-rc.4'
        },
        {
          'version': '0.3.0-rc.3',
          'title': 'v0.3.0-rc.3',
          'date': '2026-12-16',
          'dateRaw': '2026-12-16T08:22:41Z',
          'tags': [
            '新增功能',
            'New Features',
            '体验优化',
            '问题修复',
            'Improvements',
            'Bug Fixes'
          ],
          'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3',
          'body': '新增功能\n\n- 默认启用自动电脑操作（CUA）插件，并优化智能体和用户引导提醒。 @Tuyixiang, @CreatixChu\n\n### 体验优化\n\n- 优化自动电脑操作（CUA）投屏预览，并在界面中显示虚拟指针，呈现智能体操作移动轨迹和点击位置 @CreatixChu, @yudshj\n\n### 问题修复\n\n- 修复聊天模式在启用插件时会额外带入非预期工具的问题 @LegGasai\n- 修复 macOS 上 CUA 窗口截图可能选中虚拟指针或流光提示面板的问题 @yudshj\n- 修复 Windows 上 CUA 在操作失败或取消时完整释放已按下按键和鼠标按钮的问题 @CreatixChu\n- 修复 Windows 上 CUA 将 UWP 临时窗口当作可操作窗口及缩放截图误报尺寸失败的问题 @huoyaoyuan\n\nNew Features\n\n- Enabled the Computer Use (CUA) plugin by default and improved guidance and reminders for agents and users by @Tuyixiang, @CreatixChu\n\n### Improvements\n\n- Improved the Computer Use (CUA) screen-cast preview with a virtual pointer that shows the agent\'s movement path and click locations by @CreatixChu, @yudshj\n\n### Bug Fixes\n\n- Fixed Chat mode bringing in unexpected extra tools when plugins are enabled by @LegGasai\n- Fixed macOS CUA window captures selecting the virtual pointer or glow hint panel by @yudshj\n- Fixed Windows CUA fully releasing pressed keys and mouse buttons after an operation fails or is cancelled by @CreatixChu\n- Fixed Windows CUA treating transient UWP windows as operable and falsely reporting scaled-capture size failures by @huoyaoyuan\n\nFull Changelog: https://github.com/deepseek-ai/deepseek-harness/compare/dsh-v0.3.0-rc.2...dsh-v0.3.0-rc.3'
        }
      ]
    },
    {
      'id': 'qoder-cn',
      'name': 'Qoder CN',
      'vendor': '阿里巴巴',
      'kind': 'qoder',
      'changelogUrl': 'https://docs.qoder.cn/product-overview/qoder-update-log',
      'status': 'ok',
      'error': '',
      'lastOkAt': '2026-12-18 16:35',
      'entryCount': 41,
      'entries': [
        {
          'version': '0.6.9',
          'title': '日常优化',
          'date': '2026-12-11',
          'dateRaw': '2026年12月11日',
          'tags': [
            '日常优化',
            '优化',
            '团队自定义模型',
            '添加模型',
            '修复'
          ],
          'url': 'https://docs.qoder.cn/product-overview/qoder-update-log',
          'body': '日常优化\n优化\n- 团队自定义模型 ：已添加的模型会自动更新名称和可选上下文长度，无需手动确认。\n- 添加模型 ：团队模型列表加载失败时，可在当前窗口重试。已有配置会保留，也可继续手动添加个人模型。\n修复\n- 修复首页输入框的 @ 菜单在后台刷新时闪烁或跳回「最近使用」的问题。\n- 修复添加自定义模型时，「云端连接」标签未按界面语言显示的问题。\n2026年12月10日'
        },
        {
          'version': '0.6.8',
          'title': 'PDF 编辑器',
          'date': '2026-12-10',
          'dateRaw': '2026年12月10日',
          'tags': [
            'PDF 编辑器',
            '功能',
            '提示词优化',
            '项目与 Issue 引用',
            '受管 SSH',
            '优化'
          ],
          'url': 'https://docs.qoder.cn/product-overview/qoder-update-log',
          'body': 'PDF 编辑器\n功能\n- PDF 编辑器 ：可在本机编辑 PDF 文字、添加批注、填写表单或签名，也可让智能体生成 PDF 草稿。\n- 提示词优化 ：在设置中开启后，可用当前模型润色草稿。发送前可继续编辑，也可撤销润色。\n- 项目与 Issue 引用 ：在对话中输入 @ ，可搜索并引用有权访问的项目或 Issue。点击引用即可打开。\n- 受管 SSH ：现支持运行 Alpine Linux 等 musl 发行版的 x64 和 ARM64 主机。\n优化\n- Qoder Bot ：可在一条追问中引用多段原文，发送前可逐段预览或移除。\n- SSH 安装与更新 ：自动复用已校验的组件，只传输缺少的文件。安装进度可见，新版本通过连接检查后才会启用。\n- 工作区搜索 ：可在全局搜索中按名称查找本机工作区，并直接在该工作区新建任务。\n- 知识库 ：可固定常用知识库，方便下次打开。固定列表按账号保存。\n修复\n- 修复本机已安装技能较多时，无法从市场安装新技能的问题。\n- 修复 Excel 文件连续保存后仍显示「未保存」的问题。\n- 修复在 Windows 上无法保存部分远端 PPT 草稿的问题。\n- 修复鸿蒙设备启动后才联网时，无法连接其他设备的问题。\n2026年12月8日'
        }
      ]
    },
    {
      'id': 'traecode',
      'name': 'TraeCode',
      'vendor': '字节跳动',
      'kind': 'trae',
      'changelogUrl': 'https://docs.trae.cn/ide_changelog',
      'status': 'ok',
      'error': '',
      'lastOkAt': '2026-12-18 16:35',
      'entryCount': 200,
      'entries': [
        {
          'version': '3.4.21',
          'title': '2026 年 11 月 17 日（功能发布）',
          'date': '2026-11-17',
          'dateRaw': '',
          'tags': [
            '功能发布',
            '新增功能',
            '体验优化',
            '问题修复'
          ],
          'url': 'https://docs.trae.cn/ide_changelog#hhBwN7toE',
          'body': 'TRAE v3.4.21 版本正式发布。以下是变更细节：\n- 新增功能\n- 【个人版】支持在本地项目选择器和项目编辑器中拖入单个或多个文件夹，并保留工作区信任与多根工作区流程。\n- 支持在宿主弹窗中浏览完整插件详情，并可进入 Skill 详情后返回原页面和滚动位置。\n- 支持从 HTML 产物分享入口直接部署站点，并查看部署进度、恢复部署状态、重新部署及进入站点详情。\n- 支持在 Agent 窗口中检测本地项目所需的 Python、Node.js、Java 和 Go 运行时，并引导完成环境配置。\n- 支持在浏览器预览中模拟 iPhone 17、iPhone 17 Pro、iPhone 17 Pro Max、iPhone 18 Pro 和 iPhone 18 Pro Max。\n- 体验优化\n- 优化浏览器预览在 Windows 和 macOS 上的窗口尺寸、缩放、焦点、全屏及视口记忆体验。\n- 优化中国版积分余额展示，统一展示 TRAE 与豆包积分的合计余额，并在适用场景区分积分来源。\n- 优化 Agent 任务在网络中断或进程异常后的恢复，减少会话历史、工具结果和执行进度丢失。\n- 问题修复\n- 修复输入优化可能丢失 /plan 命令或 @ 引用的问题；校验失败时自动重试一次，仍失败则保留原输入并提示。\n- 修复预览最小化后工具面板被占用时无法恢复的问题。\n- 修复对话中的文件链接缺少复制路径操作的问题。\n- 修复 SSH 会话发送首条消息失败时错误进入会话删除流程的问题。'
        },
        {
          'version': '3.4.19-3.4.20',
          'title': '2026 年 11 月 12 日（功能发布）',
          'date': '2026-11-12',
          'dateRaw': '',
          'tags': [
            '功能发布',
            '新增功能',
            '体验优化',
            '问题修复'
          ],
          'url': 'https://docs.trae.cn/ide_changelog#hMhasMaZE',
          'body': 'TRAE v3.4.19 ～ 3.4.20 版本正式发布。以下是变更细节：\n- 新增功能\n- 【灰度中】支持在侧边栏归档和恢复项目与任务，并按本地、远程环境筛选已归档内容。\n- 【灰度中】支持置顶本地与远程项目，便于在侧边栏快速访问常用项目。\n- 支持在 Agent Window 中持续保存会话输入草稿和处理中图片，切换会话或重启后可继续编辑与处理。\n- 体验优化\n- 优化 Agent Window 侧栏收起后的打开方式，鼠标移至窗口左边缘即可呼出侧栏。\n- 优化侧边对话的创建、切换与删除流程，加快响应速度\n- 优化模型列表与优惠信息加载性能，减少候选缓存误失效和重复配置解析。\n- 优化受限命令的失败提示与恢复流程，为进程启动或运行时受限场景提供一致的授权指引。\n- 问题修复\n- 修复在 AI 输入框使用侧栏快捷键时意外切换文字粗体格式的问题。\n- 修复顿号出现在输入内容中间时误触发斜杠命令面板的问题。\n- 修复切换会话时图片草稿可能反复恢复，以及发送成功后已提交输入未及时清空的问题。\n- 修复 Agent Window 切回会话后附件缩略图丢失或持续显示默认图标的问题。\n- 修复终端命令未完整继承扩展 PATH 与本机 Node 启动环境，导致部分工具无法找到的问题。\n- 修复远程 SSH 服务版本与客户端不兼容时重复下载安装的问题，并提供升级提示。'
        }
      ]
    },
    {
      'id': 'trae',
      'name': 'TRAE',
      'vendor': '字节跳动',
      'kind': 'traecn',
      'changelogUrl': 'https://www.trae.cn/changelog',
      'status': 'stale',
      'error': 'HTTP 403 https://www.trae.cn/changelog',
      'lastOkAt': '2026-12-02 15:41',
      'entryCount': 19,
      'entries': [
        {
          'version': '3.4.25',
          'title': 'v3.4.25',
          'date': '2026-11-24',
          'dateRaw': '2026-11-24',
          'tags': [
            '新增功能',
            '体验优化',
            '问题修复'
          ],
          'url': 'https://www.trae.cn/changelog',
          'body': '新增功能\n- 支持在归档任务设置中按环境、项目和关键词筛选任务，并按项目批量删除归档任务；删除失败的任务可保留重试【灰度中】\n体验优化\n- 优化最近项目选择器的分页加载、滚动和菜单交互，并支持通过 Cmd/Ctrl 或 Option/Alt 指定新窗口或当前窗口打开。\n- 优化外部 Chrome 的插件与连接桥安装、连接诊断和重试流程，并提升预览页在系统浏览器中打开的可用性。\n- 优化部署卡片与站点详情的状态同步和刷新去重，使预览、配额和站点变更在不同界面间及时保持一致。\n- 优化企业账号的套餐名称和组合套餐展示，使账户菜单与设置页显示服务端提供的本地化套餐信息。\n问题修复\n- 修复国内企业融合账号缺少个人用量入口的问题，符合条件的团队版和旗舰版账号可从账户菜单查看个人用量。\n- 修复流式回复中已闭合的行内 LaTeX 公式及后续正文可能被截断的问题。\n- 修复 Remote SSH 达到连接上限时可能回收仍在使用的窗口连接，以及关闭文件夹选择器可能中断现有连接的问题。\n- 修复 Agent 在编辑 CRLF 文件、缩短多行内容或执行空替换时可能失败的问题，并改进行变更统计。\n- 修复会话流异常后状态可能误显示为已停止，以及任务结束后终态消息未及时刷新的问题。'
        },
        {
          'version': '3.4.24',
          'title': 'v3.4.24',
          'date': '2026-11-19',
          'dateRaw': '2026-11-19',
          'tags': [
            '新增功能',
            '体验优化',
            '问题修复'
          ],
          'url': 'https://www.trae.cn/changelog',
          'body': '新增功能\n- 支持在全屏模式使用浮动对话输入框，并通过标签切换和恢复多个对话。\n- 支持在 Agent 执行工具和生成文件时实时显示文件名与字符数进度。\n- 支持将长时间运行的命令转入后台，不阻塞新任务，并在命令完成后自动续接 Agent。\n- 支持在部署结果卡片中切换访问范围，并与站点详情保持状态同步。\n- 支持在 Agent 窗口打开文件、终端和工具标签，并在多工作区创建终端时选择目标工作区。\n- 支持在独立预览弹窗中查看 Mermaid 图表。\n- 支持在 Windows 电脑操作任务中启用画中画实时预览。【灰度中】\n体验优化\n- 优化远程 SSH 连接可靠性，连接前检查磁盘空间和并发连接，并在失败时展示认证、网络\u0000、DNS 等具体原因。\n问题修复\n- 修复本地或远程 AI 数据损坏时 Agent 可能无法启动的问题，增加恢复、重置及重启引导。\n- 修复自定义模型连接恢复时重复建立响应流可能导致请求失败的问题。\n- 修复浏览器自动操作在原生输入后误报点击或输入失败，以及向无效目标发送回车的问题。\n- 修复长对话整理过程中存储异常可能中断任务的问题，增强会话恢复能力。\n- 修复切换项目或恢复输入后，项目文件引用候选可能混入其他项目内容的问题。'
        }
      ]
    },
    {
      'id': 'zcode',
      'name': 'ZCode',
      'vendor': '智谱',
      'kind': 'zcode',
      'changelogUrl': 'https://zcode.z.ai/changelog',
      'status': 'ok',
      'error': '',
      'lastOkAt': '2026-12-18 16:35',
      'entryCount': 20,
      'entries': [
        {
          'version': '4.2.1',
          'title': '4.2.1',
          'date': '2026-12-15',
          'dateRaw': '发布于 2026年12月15日',
          'tags': [
            '新功能',
            '问题修复'
          ],
          'url': 'https://zcode.z.ai/changelog',
          'body': '新功能\n- 会话操作支持撤销与重做，误归档、置顶可一键撤回\n- 工作流因用量上限暂停时会显示提醒卡片\n- 可关闭工作流的自动继续，设置在重启后仍保留\n- 已有资源包时额度提示不再显示购买入口\n问题修复\n- 修复 Windows 安装后文件默认打开方式被错误更改的问题\n- 修复团队套餐可能误用他人席位密钥的问题\n- 修复重复回复被拦截时请求未及时中止的问题\n- 修复会话进行中消息偶发停止刷新的问题\n- 修复模型不可用时需发送消息才能看到报错的问题\n- 修复电脑操作观察结果重复、中文乱码及多处过时提示的问题\n- 电脑操作填写网页表单后会明确提示结果是否已生效\n- 修复特定引号写法导致命令解析卡住无响应的问题\n- 修复日志导出和文件读取时中文被截断乱码的问题\n- 收紧命令权限，git 切换目录仅限当前仓库\n- 连接测试上报不再包含自定义的服务地址\n- 修复草稿目录缺失时新建任务失败的问题\n- 修复窄窗口下供应商菜单竖排、截断和遮挡的问题\n- 修复切换会话或重启后思考时长显示错误的问题\n- 修复大型工作流图部分子任务和箭头显示不全的问题\n- 修复工作流自动恢复后推理档位变化的问题\n- 修复设置中记忆目录与项目匹配错误的问题\n- 修复 Linux 版启动时子进程环境变量异常的问题'
        },
        {
          'version': '4.2.0',
          'title': '4.2.0',
          'date': '2026-12-08',
          'dateRaw': '发布于 2026年12月8日',
          'tags': [
            '新功能',
            '问题修复'
          ],
          'url': 'https://zcode.z.ai/changelog',
          'body': '新功能\n- 新增支持加油包购买\n- 新增 Google 官方接口支持和 Gemini 4 模型参数配置\n- 新增 MiniMax M4 模型和 TokenHub 聚合入口\n- 用本应用打开的文件会加入当前会话，图片可直接预览\n- 子代理名称填写有误会就地提示规则，保留名不可用\n问题修复\n- 优化 agent 在输出或思考过程中陷入重复问题\n- Windows 卸载与更新清理前先校验清单，不再误删用户文件\n- 升级时的数据迁移更稳妥，被中断或损坏也能恢复\n- 默认模式下，修改记忆文件前会先请求确认，避免未授权修改\n- 工作流脚本只能执行已声明的命令，伪造请求会被拦截\n- 工作流设置变更后，已打开的草稿也会同步生效\n- API 密钥无效时会明确提示配置问题，不再模糊报错\n- 修复 Windows 125% 缩放下密钥输入框下划线不显示的问题\n- 修复 Linux 窗口静止时圆角被裁剪的问题\n- 远程服务器升级失败后会显示真实状态和失败原因\n- 修复 Z.AI 登录令牌不保存的问题，并增加登录提示\n- 修复 SFTP 上传中连接断开导致挂起的问题\n- 分支对比更可靠，超大改动自动截断、子目录项目也准确\n- 冲突文件可正常查看与最新版本的差异\n- 展开一个对比文件不再收起其他文件\n- 修复更改数据目录后项目记忆读取位置错误的问题\n- 上传反馈的日志会统一脱敏，处理失败也不上传原文\n- 钩子缺少脚本入口时会说明原因，并指引正确写法\n- 描述超长的技能现在能正常加载\n- 残留未删干净的 Git 工作树可以重新删除\n- 登录页默认区域按系统语言判断，手动选择会被记住\n- 会话附件上限从 8 个提升到 10 个，与手机端一致\n- 修复分组工具记录缺少图标的问题'
        }
      ]
    },
    {
      'id': 'workbuddy',
      'name': 'WorkBuddy',
      'vendor': '腾讯云',
      'kind': 'codebuddy',
      'changelogUrl': 'https://www.codebuddy.cn/docs/workbuddy/Changelog',
      'status': 'ok',
      'error': '',
      'lastOkAt': '2026-12-18 16:35',
      'entryCount': 101,
      'entries': [
        {
          'version': '5.13.2',
          'title': '5.13.2 版本发布 🚀（2026-12-17）',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17',
          'tags': [],
          'url': 'https://www.codebuddy.cn/docs/workbuddy/Changelog#_5-13-2-版本发布-🚀-2026-12-17',
          'body': '- 优化桌面端个人微信分享检测机制，改为展开分享菜单时按需检测，减少窗口切换与文件预览时的界面卡顿\n- 优化长会话历史消息恢复能力，默认可保留并回放的历史记录上限提升至 2000 条\n- 修复分享会话后点击「回 WorkBuddy 继续聊」未回到首页且输入框预填内容丢失的问题\n- 修复任务分组关联 Git 目录后创建分支失败的问题\n- 修复资料库页面使用「一键做同款」时因数据权限校验受阻导致无法正常复刻的问题\n- 修复资料库产物上传及分享时默认可见范围未遵循系统默认权限设置的问题\n- 修复长会话短暂停顿后继续对话时历史上下文被异常裁剪、导致积分消耗异常升高的问题\n- 修复专家团及子任务在会话间来回切换或查看成员详情时，已完成任务的积分消耗重复累计并异常上涨的问题\n- 修复本地会话使用资料库上传等内置工具时偶现提示「工具不存在」导致写入失败的问题\n- 修复已发布的存量网页应用因类型校验被限制而无法继续发布的问题，同时明确新建应用仅支持绑定单一类型\n- 修复多图预览与页面优化任务中 AI 反复看图、进度停滞并导致积分异常高消耗的问题'
        },
        {
          'version': '5.13.2',
          'title': '5.13.2 版本发布 🚀（2026-12-17）[灰度中]',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17',
          'tags': [],
          'url': 'https://www.codebuddy.cn/docs/workbuddy/Changelog#_5-13-2-版本发布-🚀-2026-12-17-灰度中',
          'body': '- 优化桌面端个人微信分享检测机制，改为展开分享菜单时按需检测，减少窗口切换与文件预览时的界面卡顿\n- 优化长会话历史消息恢复能力，默认可保留并回放的历史记录上限提升至 2000 条\n- 修复分享会话后点击「回 WorkBuddy 继续聊」未回到首页且输入框预填内容丢失的问题\n- 修复任务分组关联 Git 目录后创建分支失败的问题\n- 修复资料库页面使用「一键做同款」时因数据权限校验受阻导致无法正常复刻的问题\n- 修复资料库产物上传及分享时默认可见范围未遵循系统默认权限设置的问题\n- 修复长会话短暂停顿后继续对话时历史上下文被异常裁剪、导致积分消耗异常升高的问题\n- 修复专家团及子任务在会话间来回切换或查看成员详情时，已完成任务的积分消耗重复累计并异常上涨的问题\n- 修复本地会话使用资料库上传等内置工具时偶现提示「工具不存在」导致写入失败的问题\n- 修复已发布的存量网页应用因类型校验被限制而无法继续发布的问题，同时明确新建应用仅支持绑定单一类型\n- 修复多图预览与页面优化任务中 AI 反复看图、进度停滞并导致积分异常高消耗的问题'
        }
      ]
    }
  ]
};
