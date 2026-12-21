// 注:本文件供页面加载,由 scripts/lib/changelog.js 每次抓取后自动派生,请勿手改。
// 每个工具只保留最近 2 条(页面显示上限)+ entryCount(全量条数);
// 全量历史见同目录 changelog.js(抓取端合并基线,页面不加载)。
window.CHANGELOG = {
  'updated': '2026-12-21',
  'refreshedAt': '2026-12-22 07:10',
  'uiWindowDays': 14,
  'desc': '10 个 Agent 工具的官方更新日志汇总(仅正式版;DeepSeek Harness 尚处开发者预览期,按官方 Release 收录预发布版);每个工具展示最近 2 条更新,早于 14 天的条目仍保留并标注「超出窗口」',
  'tools': [
    {
      'id': 'codex',
      'name': 'Codex',
      'vendor': 'OpenAI',
      'kind': 'github',
      'changelogUrl': 'https://github.com/openai/codex/releases',
      'status': 'stale',
      'error': 'aborted',
      'lastOkAt': '2026-12-20 20:43',
      'entryCount': 141,
      'entries': [
        {
          'version': '0.179.0',
          'title': '0.179.0',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17T22:54:28Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.179.0',
          'body': '新功能\n- 按 Ctrl+X 再按 o 可隐藏两个侧边栏，专注于对话，同时不会丢失草稿。( #68006 )\n- 使用 Vim 风格的操作来复制记录文本，并在选择模式下按 Enter 键打开链接。（#67780、#67667）\n- 在代理概览中置顶 Cloud 任务，当共享版块不可用时，可以使用设备本地置顶功能。( #68016 、 #68029 )\n- 在 macOS 和 Linux 上，从 TUI 侧边栏打开文件并在桌面文件管理器中显示。（ #68082 、#68294 ）\n- 在分组的记录条目中展开单个命令。( #68270 )\n- 使用/mcp login时自动补全MCP服务器名称。( #67641 )\n错误修复\n- 在没有沙盒限制的情况下重试沙盒命令时，需要单独的批准。( #67933 )\n- 通过符号链接访问目录时，保留只读沙盒限制。（ #68036 ）\n- 在临时 HTTP 启动失败后的后续轮次中恢复 MCP 工具。( #67948 )\n- 在禁用 TUI 鼠标捕获时，保持鼠标滚轮滚动功能正常。 ( #67596 )\n- 修复在 WSL 中只能以 PNG 格式粘贴剪贴板图像的问题。( #67665 )\n- 防止在重新连接到云端线程后出现重复或不完整的回复。( #67796 、 #68277 )\n文档\n- 更新 $openai-docs 技能的模型迁移和提示指南，包括如何更新推理和快速模式设置。( #67984 )\n杂项任务\n- 捆绑静态链接的 ripgrep 二进制文件，用于 Linux ARM64，以便文件搜索在 Alpine Linux 上正常工作。( #68001 )\n- 通过重叠 Linux 可访问性检查并避免多余的 Git 操作，减少启动开销。( #67550 、 #67583 、 #67700 )\n- 在模型请求之间重用 HTTP 连接，以减少连接建立开销。（ #68026 、#68027 、#68028 ）\n变更日志\n完整变更日志：rust-v0.178.0...rust-v0.179.0\n- #67540 在初始 TUI 线程设置期间重试中断的模型刷新 @etraut-openai\n- #67550 将 Linux 减少动画查找与 TUI 启动重叠 @fcoury-oai\n- #67583 在 rollout 标头中重用线程的初始 Git 快照 @chess-oai\n- #67596 在禁用 TUI 鼠标捕获时保持滚轮滚动功能正常 @etraut-openai\n- #67597 修复 TUI Markdown 标题中的双向文本渲染 @etraut-openai\n- #67617 支持在 TUI 中使用 Vim 移动命令进行“命令中心”导航 @bc-openai\n- #67628 严格TUI变更的自动审批标准 @bc-openai\n- #67630 在所有表情符号重绘中保持 TUI 侧边栏标题和调整大小指南的一致性 @bc-openai\n- #67635 在 TUI 代理概览中预加载可见的云线程 @bc-openai\n- #67641 为 TUI 中的 /mcp login 添加服务器名称补全功能 @bc-openai\n- #67646 在 Cloud 任务连接时在 TUI 编辑器中打开它们 @bc-openai\n- #67661 在工作区路由刷新期间保留 TUI 模型选项 @bc-openai\n- #67665 支持在 WSL 中粘贴仅限 PNG 格式的剪贴板图像 @bc-openai\n- #67667 在转录选择模式下使用 Enter 打开链接 @bc-openai\n- #67680 要求征得同意才能与报告共享云端线程历史记录 @bc-openai\n- #67699 Windows 进入睡眠状态时结束活动的 TUI 语音会话 @bc-openai\n- #67700 跳过不必要的 Git 增强功能，并在 Windows 上隐藏 Git 控制台 @chess-oai\n- #67732 处理 TUI 语音会话期间的 Linux 系统休眠 @bc-openai\n- #67735 对托管的 Guardian 审核使用实时模型目录 @ioanbudea-OAI\n- #67743 在云应用服务器客户端中处理现有的实时语音通话 @bc-openai\n- #67745 在 macOS 上进行 TUI 通话期间检测系统睡眠 @bc-openai\n- #67747 使云语音通话与其所属的后端和账户绑定 @bc-openai\n- #67749 对 Ctrl+C 和 /archive 使用相同的侧边聊天存档提示 @etraut-openai\n- #67780 将 Vim 风格的 yank 操作添加到 TUI 笔录选择模式 @bc-openai\n- #67791 在 MXC 沙盒中跳过空驱动器和无法识别的卷 @chess-oai\n- #67795 在 Windows 上将 SQLite 默认设置为增量自动清理 @chess-oai\n- #67796 重新连接到云时丢弃被取代的部分回复 @bc-openai\n- #67809 避免在工作区路由缓存命中时重新加载项目文件 @malsamiri-oai\n- #67878 在 TUI 斜杠菜单中，在 /model 旁边显示所选模型 @matthieucordier-oai\n- #67891 将 Ctrl+D 响应时间与 TUI 关闭分开测试 @jif-oai\n- #67898 在 macOS 上受托管网络策略约束的情况下，为 Statsig 指标提供 TLS 1.3 @jif-oai\n- #67900 在刷新失败后保留已安装应用的快照 @jif-oai\n- #67913 在 macOS 上 Statsig 指标导出未通过 TLS 时，每个客户端警告一次 @jif-oai\n- #67916 阐明 Guardian v3 如何审核代理之间的协调 @felixxia-oai\n- #67933 要求对沙盒外的命令重试进行重新审批 @jif-oai\n- #67936 添加在切换聊天后自动关闭“命令中心”的选项 @fcoury-oai\n- #67948 在后续轮次重试瞬态 MCP HTTP 启动失败 @jif-oai\n- #67955 为选择加入的模型延迟MCP资源工具 @dylan-hurd-oai\n- #67960 将提供商信息显式传递给实时客户端设置 @jiahao-oai\n- #67963 为现有的实时通话验证添加本地历史记录检查 @jiahao-oai\n- #67964 当访问程序需要更强的登录时停止重试 @igorrybalka-oai\n- #67965 当助手缺少目录元数据时，保留继承的访问程序 @eagle-oai\n- #67966 为主机提供的指令添加显式会话隔离 @Aismit\n- #67973 在应用服务器线程/启动中支持隔离的动态工具 @Aismit\n- #67975 在 TUI 中发生网络拒绝后，提供 Daybreak Blue 模型切换选项 @eagle-oai\n- #67976 对网络代理 TCP 连接使用 Windows DNS 解析器 @chess-oai\n- #67977 让 skills.list 发现主机技能，而不暴露本地路径 @adaley-openai\n- #67978 在OAuth存储发生变化时，重用未受影响的MCP状态目录 @jif-oai\n- #67979 仅在 TUI 中可用时显示已保存的侧边聊天快捷方式 @etraut-openai\n- #67980 为直接启动应用服务器添加 --log-dir @bc-openai\n- #67981 禁用动画时跳过TUI状态计时器的重绘 @etraut-openai\n- #67983 防止 TUI 侧边聊天继承持续推理工作 @jif-oai\n- #67984 更新 GPT-6.3 Astra 的 $openai-docs 迁移指南 @kkahadze-oai\n- #67985 让用户在 TUI 中翻页浏览长问题 @imac-oai\n- #67990 默认启用 TUI 多后端支持，且不延迟启动 @bc-openai\n- #67991 通过上游 URL 区分位于共享 HTTP 代理之后的 MCP 服务器 @zeno-oai\n- #67995 在轮到轮摘要中保留委派和计划提示 @btraut-openai\n- #67996 在代理中心版块导航中，在组开头和列表结尾处停止@bc-openai\n- #67998 发布到 R2 时，重试瞬时 GitHub 资产下载失败 @imac-oai\n- #68000 为空闲云插件预热提供完整的查找预算 @jaychen-openai\n- #68001 为 Linux ARM64 打包静态 ripgrep @seanh-oai\n- #68003 在线程重命名和目标刷新过程中保持 TUI 重试状态可见 @etraut-openai\n- #68004 在 256 色终端上的 Markdown 回复中使内联代码保持醒目 @fcoury-oai\n- #68005 在 CloudKit 票证查询断开连接时重试 macOS stapler 操作 @imac-oai\n- #68006 为 TUI 添加“仅限对话”快捷方式 @fcoury-oai\n- #68009 在 rollout 扫描期间修复中断的线程存档 @chess-oai\n- #68010 为代理创建的聊天启用持久读取状态 @yiqian-oai\n- #68011 当 Orca 重新获得焦点时，刷新 TUI 调色板 @fcoury-oai\n- #68012 在重复的“就绪”报告中保留缓存的 MCP 输入 @won-openai\n- #68014 记录 Apple Notary 提交的时间和 HTTP 状态 @imac-oai\n- #68015 在加载可见云线程时保持 TUI 响应 @bc-openai\n- #68016 在TUI代理概览中支持云端线程置顶 @bc-openai\n- #68017 报告 Linux 沙盒启动路径和 bubblewrap 密封指标 @iceweasel-oai\n- #68020 在 Windows TUI 中尊重不明确的字符宽度 @fcoury-oai\n- #68021 在 TUI 键盘指南中按住修饰键以预览快捷键 @bc-openai\n- #68023 构建应用程序和代码模式提示时跳过不必要的工作 @dkovalenko-oai\n- #68024 保持远程插件缓存写入的序列化，并绑定回执读取 @TAFOYA-OAI\n- #68026 在一个回合内重用 Responses HTTP 连接池 @dkovalenko-oai\n- #68027 完成后清空分块的 SSE 正文，以允许连接重用 @dkovalenko-oai\n- #68028 在 macOS 上，当信任设置匹配时，重用直接 HTTP 连接 @dkovalenko-oai\n- #68029 在 TUI 中为云任务支持设备本地 PIN 码 @bc-openai\n- #68030 在 CodexThread 上显示实时历史记录恢复状态 @kchainani-oai\n- #68032 按模型配置技能工具延迟和描述长度 @paris-oai\n- #68036 在符号链接别名之间保留沙盒限制 @viyatb-oai\n- #68038 使用会话协议标志和传输方式标记 MCP 发现指标 @tsarlandie-oai\n- #68042 将远程插件存档下载失败与验证分开报告 @caseysilver-oai\n- #68043 让独立网络代理查询 Unix 策略套接字 @viyatb-oai\n- #68044 使用当前线程的 Daybreak 设置进行自动目标轮换 @sayan-oai\n- #68048 按模型控制环境上下文延迟 @anp-oai\n- #68050 向 TUI 添加 2026 年 Codex 动画回顾 @etraut-openai\n- #68053 将发起者纳入Responses API客户端元数据 @marksteinbrick-oai\n- #68057 在 iTerm2 和 Herdr 窗格中启用实时调色板通知 @fcoury-oai\n- #68058 从 Linux 沙盒中移除未使用的 Landlock 文件系统强制执行 @ioanbudea-OAI\n- #68060 将隐藏的光标停留在审批页脚上方，以避免 IME 滚动 @etraut-openai\n- #68066 在托管要求中解析和验证工作区公告 @willwang-openai\n- #68070 支持 codex-network-proxy 的受监督启动 @viyatb-oai\n- #68071 使用更少的子进程收集 Git 元数据 @dylan-hurd-oai\n- #68072 将本地插件提及内容编码为 TUI 提示中的链接 @bc-openai\n- #68079 在命令执行分析中记录启动环境 @anorth-oai\n- #68082 从 macOS TUI 侧边栏打开本地文件并在 Finder 中显示 @fcoury-oai\n- #68087 在Codex模型目录缺失时仍可使用工具搜索 @charliemarsh-oai\n- #68091 在Mermaid流程图节点上接受十六进制颜色样式 @etraut-openai\n- #68094 为上下文文本添加环境范围的凭据掩码 @viyatb-oai\n- #68097 将 Linux 网络代理的生命周期与策略会话绑定 @viyatb-oai\n- #68098 在各轮次之间重复使用 MCP 工具目录，但不保留实时绑定 @apanasenko-oai\n- #68109 在下达审核决定之前，将远程 Guardian 检查点排入队列 @bromano-oai\n- #68111 通过发件人的执行器读取子代理媒体附件 @anp-oai\n- #68119 按 Esc 键退出简历选择器时保留 --approve-for-me @etraut-openai\n- #68147 按发现版本标记执行器技能目录指标 @TAFOYA-OAI\n- #68162 在后期 DA1 鼠标报告测试中，对 /quit 使用带括号的粘贴 @jif-oai\n- #68167 在布尔值覆盖中保留嵌套的 guardianv2 设置 @ioanbudea-OAI\n- #68198 将沙盒拒绝检测与诊断记录分开 @ioanbudea-OAI\n- #68222 仅在会话 ID 不存在时生成回退线程 ID @jif-oai\n- #68224 在对阶段 1 内存输出进行排序时缓存线程 ID 字符串 @jif-oai\n- #68225 直接从拒绝和被阻止的请求记录沙盒违规 @ioanbudea-OAI\n- #68227 将每个 Guardian v3 收件箱帖子作为单独的审核人输入内容提供 @felixxia-oai\n- #68229 将 Guardian 收件箱证据与待处理操作一起计入预算 @felixxia-oai\n- #68232 遵守 Guardian 审核输入限制，并分享一条遗漏通知 @felixxia-oai\n- #68237 使用“包含”来对 host_executable 路径进行去重 @jif-oai\n- #68238 在实时移交清理过程中避免重复的 ID 扫描 @jif-oai\n- #68246 使 Guardian v2 异步评分默认继承同步预算 @ioanbudea-OAI\n- #68252 在所有 Windows 沙盒后端统一执行开始时间 @iceweasel-oai\n- #68258 延长 TUI 分支摘要的 gh 超时时间 @etraut-openai\n- #68262 将步骤上下文用作工具调用的回合状态的唯一来源 @jif-oai\n- #68266 当TUI重用守护进程时，跳过已安装版本检查 @bc-openai\n- #68270 让用户在TUI转录组中展开单个命令 @etraut-openai\n- #68274 允许 skills.read 按确切名称解析未列出的技能 @adaley-openai\n- #68276 允许特定轮次的 MCP 配置刷新推迟预热 @TAFOYA-OAI\n- #68277 当历史记录落后于实时回复时，重试 TUI 云恢复 @bc-openai\n- #68281 在子轮次启动期间开始云插件发现 @bromano-oai\n- #68283 从继承的 V2 子分支中省略中断标记 @rhan-oai\n- #68285 在TypeScript SDK中保持恢复线程ID的位置不变 @pakrym-oai\n- #68286 默认启用外部代理内存导入 @aramaraju-oai\n- #68289 当首选设备登录时，跳过自动网关浏览器登录 @vishnu-oai\n- #68291 对新的TUI线程使用服务器确认的权限 @etraut-openai\n- #68292 让应用服务器为新的 TUI 会话解析权限 @etraut-openai\n- #68293 在 Linux 沙盒挂载中保留非 UTF-8 路径 @viyatb-oai\n- #68294 在 Linux 桌面端启用侧边栏文件操作 @fcoury-oai\n- #68297 将本地压缩提示标记为Harness生成的内容 @jif-oai\n- #68303 在已配置的 Vertex AI 目录中保留自定义模型别名 @andrewgu-oai\n- #68306 在运行时身份验证测试代理中按路径对请求进行拦截 @won-openai\n- #68307 避免对 WebSocket 请求的工具清单进行两次序列化 @dkovalenko-oai\n- #68308 将 OTLP 指数直方图与固定分桶直方图一起导出 @bromano-oai\n- #68311 在 configRequirements/read 中显示托管工作区公告 @willwang-openai\n- #68315 从异步压缩后保留的后缀中排除推理 @rka-oai\n- #68319 让模型对异步压缩后保留的消息进行构架 @rka-oai\n- #68324 将原生Rex文件链接添加到可见的TUI转录中 @fcoury-oai\n- #68325 在 TUI 启动时，请求对较旧的本地守护进程进行后台更新检查 @etraut-openai\n- #68326 在Windows上进行颜色检测后刷新自动TUI主题 @etraut-openai\n- #68327 在 TUI 历史记录重播期间延迟内联可视化权限检查 @bc-openai\n- #68335 使用 rmcp 3.14.0 处理超大和格式错误的 MCP 响应 @callie-openai\n- #68336 将每次调用的主机数据传递给线程重新附加钩子 @chiam-oai\n- #68337 在 TUI 侧边栏选项卡中启用本地 Windows 文本预览 @fcoury-oai\n- #68341 允许为工作区公告使用自定义标题和“关闭”按钮标签 @willwang-openai\n- #68345 使用 WFP 强制执行离线 Windows 沙盒环回限制 @chess-oai\n- #68346 在 MCP OAuth 回调中识别环回 IP 和显式端口 @chess-oai\n- #68347 每次启动 TUI 时，针对已弃用的 -c 覆盖发出一次警告 @bc-openai\n- #68348 默认列出所有已启用授权机构的技能 @adaley-openai\n- #68354 在分组技能目录中隐藏多余的权限标签 @adaley-openai\n- #68355 在代理命令中心后台归档任务 @bc-openai\n- #68356 允许通过代理策略套接字进行一次性 HTTP 请求批准 @viyatb-oai\n- #68357 使用 Codex 更新更新托管后台服务器 @etraut-openai\n- #68359 将准备好的图像元数据传递给附件存储 @bkotsopoulos\n- #68365 为新的本地 Codex 执行线程添加子代理标志 @bc-openai',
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
      'lastOkAt': '2026-12-22 07:10',
      'entryCount': 289,
      'entries': [
        {
          'version': '2.1.354',
          'title': 'v2.1.354',
          'date': '2026-12-21',
          'dateRaw': '2026-12-21T19:35:06Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.354',
          'body': '## 有哪些变化\n\n- 新增了Claude Opus 5.6（`claude-opus-5-6`），现在是大多数套餐和提供商的默认Opus模型——100万上下文，每百万token 4美元/20美元\n- 新增了 Claude Sonnet 5.6 (`claude-sonnet-5-6`)，现在是大多数套餐和提供商的默认 Sonnet 模型 — 100 万上下文，每百万 token 2 美元/10 美元\n- 已将保存到您账户中的 Opus 5.5 和 Sonnet 5.5 选择更改为 5.6（在 Enterprise 版中，需管理员允许）；设置中的模型 ID 保持不变。要返回，请使用`/model claude-opus-5-5`\n- 已将 Opus 5.6 和 Sonnet 5.6 的初始工作量更改为中等：您为 Opus 5.5 或 Sonnet 5.5 保存的级别或自动压缩窗口不会沿用。请使用 `/effort` 或 `/autocompact` 重新设置。\n- 在企业版套餐中，Opus 5.6 和 Sonnet 5.6 最初处于关闭状态，管理员可以将其开启。`opus`、`sonnet` 和已保存的 5.5 选择随后将使用它们；目前默认仍为 Opus 5.5。\n- Opus 5.6 和 Sonnet 5.6 尚未在 Amazon Bedrock 的 Mantle 端点（`bedrock-mantle`）上提供\n- 为 Google Cloud 的 Agent Platform（Vertex）上的 Opus 5.6 和 Google Cloud 上的 Claude 模型（由 Anthropic 管理）添加了快速模式\n- 已将终端和 VS Code 中启用快速模式的新会话更改为继续使用 Opus 5.5，因为 Opus 5.6 无法快速运行；请在模型菜单中选择 Opus 5.6 以切换\n- 将默认 Opus 更改为需要数据保留的模型，除非您的组织已确认使用该模型时数据保留为零；要继续使用 Opus 5.5，请设置 `ANTHROPIC_DEFAULT_OPUS_MODEL`\n- 将 Claude 应用网关更改为保留 5.5 模型：`auto_include_builtin_models` 不包括 Opus 5.6 和 Sonnet 5.6，在管理员将它们列入 `models` 之前，系统会拒绝使用这两个模型。\n- 将 Microsoft Foundry 上的默认模型更改为 Sonnet 5.6。部署`claude-sonnet-5-6`，或将`ANTHROPIC_DEFAULT_SONNET_MODEL`设置为您已部署的模型\n- 将 Amazon Bedrock 更改为在欧盟、日本和澳大利亚继续使用旧版 Opus 和 Sonnet，因为它们没有 5.6 版本；`ANTHROPIC_BEDROCK_REGION_PREFIX=global` 将所有模型移至全球版本。\n- 在 Google Cloud 的 Agent Platform 和大多数 Bedrock 区域中，将 Opus 和 Sonnet 更改为 5.6。如果没有配额，请求将失败或挂起：请设置 `ANTHROPIC_DEFAULT_OPUS_MODEL` 和 `ANTHROPIC_DEFAULT_SONNET_MODEL`\n- 在大多数 Bedrock 区域（原为 4.5）和 AWS 上的 Claude 平台（原为 4.6）中，将 `sonnet` 和 `opusplan` 更改为 Sonnet 5.6，这将关闭待办事项列表；`CLAUDE_CODE_ENABLE_TODO_TOOLS=1` 可保留该列表\n- 已将终端和 VS Code 会话更改为 Amazon Bedrock 上的 Sonnet 5.6，如果未设置模式，则以自动模式启动；将 `disableAutoMode` 设置为 `\'disable\'` 即可停止\n- 新增了将本地文件发送到支持该功能（终端、VS Code、桌面应用；不包括 `-p`）的连接器的功能。在向每个连接器发送第一个文件之前，Claude 会先征求您的同意。在团队版和企业版中，所有者可以启用文件传输功能\n- 新增了将连接器提供的文件保存在`~/.claude/projects`下的`connector-downloads`中（终端、VS Code、桌面应用；不包括`-p`）。在团队版和企业版中，所有者可以启用文件传输功能\n- 新增了 Shift+向上/向下（Apple 终端：Ctrl+X，然后 = 或 -）以设置工作量（仅适用于云端，且仅限最新模型）；不适用于 Claude 应用网关或已禁用遥测的 Claude API（anthropics/claude-code#61904）\n- 新增`sandbox.filesystem.ask`：沙盒命令无法打开的路径，除非您在提示中允许它们\n- 当您在终端中恢复对话时，如果该对话仍在桌面应用程序或其他终端中打开，则会显示一条通知，因为两者无法看到对方的操作。\n- 当自动记忆的`MEMORY.md`超过其 200 行或 25KB 的加载限制时，添加了启动警告和`/status`行。\n- 为全屏模式下的宽表和代码块添加了使用鼠标进行水平滚动的功能，第三方提供商除外；将`CLAUDE_CODE_HORIZONTAL_SCROLL`设置为0，即可改为换行显示\n- 在 iTerm2 3.7.9 及更高版本中，为全屏转录添加了图像缩略图，tmux 和第三方提供商除外\n- 修复了`claude -p --json-schema`和带有架构的工作流代理在内容筛选器阻止回复时报告成功的问题（2.1.353 中的回归）\n- 修复了当主文件夹的路径包含反斜杠时，通过 npm 进行更新在 Linux 和 macOS 上失败的问题（2.1.353 中的回归）\n- 修复了`/code-review --base<branch>`经常审查该分支而不是您自己的更改的问题（2.1.349 中的回归）\n- 修复了仅限于“读取”、“Grep”和“Glob”的子代理在自动模式下接收您最近消息的问题（2.1.347 中的回归）\n- 修复了删除后台会话时，会同时删除其工作树以及在其内部启动的另一个已停止会话的未提交更改的问题\n- 修复了具有自己工作区的后台子代理编辑您的主签出（如果它尚未进行任何更改，并且在达到使用限制或轮次限制后恢复）的问题\n- 修复了当多个代理同时结束时，已完成代理的工作树和分支有时会被遗留的问题\n- 修复了当服务器无法存储新内容时，通过 sshfs 保存会导致文件清空或损坏的问题；现在保存将失败，并保留旧文件\n- 修复了当`~/.claude/projects`中的断开链接或文件导致无法保存对话时，终端中出现延迟或缺失警告的问题：现在，该警告会在第一次保存失败时显示，并指明文件夹名称。\n- 修复了在排队输入斜杠命令（如`/clear`）后再输入消息时按向上键的问题：之前两者会被合并，导致消息无法发送\n- 修复了`claude -p`有时会在后台子代理报告之前退出的问题，这种情况发生在其Monitor或后台命令结束时，或者在其刚刚结束时收到消息时。\n- 修复了`claude -p`在10分钟后停止后台子代理和工作流的问题，而计划唤醒仍使运行保持打开状态\n- 修复了`claude -p`有时在后台工作完成后仍保持打开状态，然后因Claude设置的备用计时器而在第二个答案上结束的问题\n- 修复了`claude -p`在等待后台工作时被SIGTERM或Ctrl+C停止后有时不输出回复的问题\n- 修复了当使用限制更新在结果之后到达时，`claude -p`以“查询未返回消息”退出1的问题（anthropics/claude-code#103253）\n- 修复了当`--agent`指定一个带有`tools`列表的代理时，`claude -p --json-schema`不返回结构化输出的问题\n- 修复了`claude -p`和Agent SDK会话在重启后出现提示缓存未命中的问题，该问题由系统提示中一个时有时无的图表提示所致\n- 修复了在云会话中，如果子代理运行超过两分钟，则会丢失其自身子代理的结果的问题\n- 修复了 Claude 在云会话于回复过程中关闭后盲目重复工具调用的问题：现在会告知调用已开始，但其结果未知\n- 修复了当您请求的子代理数量超过一次性可运行的数量时，Claude 中途停止并询问该怎么做的问题：现在，它会在其他子代理完成后启动剩余的子代理。\n- 修复了Claude有时会在您使用Ctrl+X Ctrl+K停止所有代理后立即启动下一批子代理的问题\n- 修复了在桌面应用、VS Code 和云会话中发送跟进消息后，正在运行的子代理的网页搜索限制未重置的问题\n- 修复了`claude stop`、`attach`、`logs`、`respawn`和`rm`不接受`/status`显示的完整会话ID的问题\n- 修复了`claude agents`中的回复框在列表重新排序时关闭的问题，该问题导致回复的其余部分被发送到新的或不同的会话中\n- 修复了当会话在两个窗口中打开时，提醒和`/loop`运行两次的问题：现在它们只会在您最后输入的窗口中运行一次。\n- 修复了在`/goal`处于活动状态时，Claude 有时会自动重新启动的问题：在您按下 Esc 键后一分钟内，或者在您关闭自动继续功能后，使用限制重置后的检查时点。\n- 修复了在云端和远程控制会话中，当`/goal`与附件文件一起发送时，无法设置目标或丢失文件的问题\n- 修复了在未启用默认模型时，`claude --model default` 在 Amazon Bedrock、Google Cloud 的 Agent Platform 和 Microsoft Foundry 上失败的问题\n- 修复了在Foundry、Bedrock和Vertex上，当模型别名及其`--fallback-model`或`fallbackModel`列表均不可用时，回合失败的问题：现在由旧版本的模型来回答\n- 修复了使用 `model: opus` 或 `sonnet` 的技能和命令，当 `availableModels` 或您的组织仅允许使用旧版本时，这些技能和命令将使用会话的模型\n- 修复了在 Bedrock 和 Vertex 上提供较新模型的问题：如果回答“是”，则可以将已固定的模型移动到其他区域，例如从“eu.”移动到“global.”，如果项目设置固定了该模型，则会再次提供该模型\n- 修复了当您在使用第三方提供商时在其行上按 Enter 键时，`/model` 将已保存的别名（如 `sonnet` 或 `opus[1m]`）替换为固定模型 ID 的问题，因此它不再跟踪更新的模型\n- 修复了在 Microsoft Foundry 或 Bedrock Mantle 的 `/model` 中选择 Sonnet 时，如果最新版本的 Sonnet 不可用，则后续会话将失败的问题\n- 修复了以下情况下的请求失败问题：Claude 应用网关仅在提供商 ID 下列出模型（例如 `eu.anthropic.claude-opus-5-5`），以及仅列出 Haiku 5.5 时的 `haiku` 和后台请求。\n- 修复了默认模型上的对话有时会在登录中途过期并使用 `/login` 续期时切换模型的问题\n- 修复了会话在您将其移至后台或使用“--continue”或“--resume”后仍停留在技能或命令的“model”上的问题，该“model”仅用于一个回合。\n- 修复了快速模式在关闭后仍在该回合的剩余时间以及在子代理中保持开启的问题\n- 修复了 Microsoft Foundry 和 Google Vertex AI 上的长回复在 5 分钟后被截断的问题，而此时服务器仍在发送保活 ping 包\n- 修复了 Amazon Bedrock 上的长答案永远不会送达，或在 5 分钟后被放弃并再次请求的问题，这种情况发生在设置了 `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS` 或流式传输失败之后\n- 修复了在图像到达不接受图像的模型后，每条消息和`/compact`都因“不支持图像输入”而失败的问题；现在，它会在不使用`--fallback-model`的情况下不带图像进行回复。\n- 修复了在读取或粘贴损坏的 PNG 时出现的 API 错误，以及当 Claude API 拒绝损坏的图像时，其旁边的正常图像也会从对话中被删除的问题\n- 修复了在命令打印 NUL 字节（如 `find -print0`）后，某些网关之后的所有后续消息均失败的问题\n- 修复了某些使用 Microsoft Entra ID 的 MCP 服务器登录失败的问题，原因是 Claude Code 在服务器地址中添加了斜杠\n- 修复了在没有终端的情况下（例如在 CI 中或通过不带 `-t` 的 `ssh`）运行时，`claude mcp login` 会将您从 MCP 服务器注销的问题\n- 修复了当 MCP 服务器以错误页面响应客户端注册时，`/mcp` 和 `claude mcp list`、`get` 和 `login` 显示原始 HTML 的问题；现在它们会提示要检查的内容，例如 API 密钥。\n- 修复了`mcp_tool`钩子在MCP服务器会话到期后有时会被跳过的问题，主要出现在`claude -p`和SDK中，并且在远程HTTPS服务器拒绝连接后仍保持禁用状态；将`\'onFailure\': \'block\'`设置为在钩子未给出答案时阻止操作\n- 修复了在配置文件夹为只读时跳过 SessionStart、Setup、CwdChanged 和 FileChanged 钩子的问题\n- 修复了提示钩子在尚未为默认模型提供服务的网关之后不给出判决的问题：现在，它们也会尝试对话回退到的旧模型\n- 修复了在服务器托管设置中新启用的插件在 VS Code 和桌面应用中保持禁用状态，而旧设置被缓存的问题\n- 修复了以下问题：对于路径为“C:/”且没有参数名称的 MCP 拒绝和询问规则，缺少警告；当 Claude 保存的规则（例如“Write(path)”拒绝规则）无法生效时，没有向其发出通知。\n- 修复了自动模式阻止位于网关后方、发送大写停止原因“END_TURN”的安全操作的问题\n- 修复了自动模式在以下情况下请求权限的问题：使用 `cp`，或使用 `$` 或模式的 `sed -n`，仅通过指向工作目录外部的符号链接读取文件\n- 修复了自动模式导致并行子代理在不同网站上工作时在 Chrome 操作中重复 Claude 的问题\n- 修复了在具有多个被跟踪分支的仓库中，自动模式下每次工具调用都会导致内存增加的问题\n- 修复了 Bedrock、Vertex、Foundry 和网关上不必要的 Bash 权限提示：对于 `cd`，仅在设置了“读取”拒绝规则时才允许读取；对于 `$$(`，仅为文本\n- 修复了`/permissions`有时在打开的会话中不显示项目的任何已保存规则的问题\n- 修复了在 Git 仓库之外启动的会话中，Claude 要求您批准进入工作树，然后报错“无法进入现有工作树”的问题\n- 修复了当`git`短暂响应缓慢时（例如在繁忙的Windows机器上），一些正常的工作树被拒绝，并建议删除其`.git`条目的问题。\n- 修复了 Bash 工具中的 `grep` 使用 `grep -vE \'(^#|^\\s*$)\'` 等过滤器隐藏行或保留空行的问题\n- 修复了在没有`~/.bashrc`或`~/.zshrc`的账户上，Bash命令中找不到`module`、`ml`和`spack`的问题\n- 修复了在 Mac 上将 fnm 设置在 `~/.zshrc` 中时，`fnm use` 在 Claude Desktop 的“代码”选项卡中不起作用的问题\n- 修复了以下问题：当命令的长输出无法保存时，Claude 未被告知该输出已被截断；或者当使用“立即发送”发送消息导致搜索停止时，Grep 和 Glob 的结果是不完整的。\n- 修复了沙盒命令在 Linux 上有时因多个会话同时运行时无法启动的问题，以及在 macOS 上 Claude Code 被终止或崩溃后仍继续运行的问题\n- 修复了意外注销的一个原因：处于休眠状态的笔记本电脑短暂唤醒时，空闲会话续订其登录状态\n- 修复了登录过期后每个提示均报错 401 的问题，该问题发生在残留的 `.oauth_refresh.lock` 文件夹中存在文件时\n- 修复了登录过程中因短暂的服务器或网络错误导致您的订阅套餐未保存的问题，该问题可能导致 Sonnet 成为默认模型\n- 修复了`/usage`统计信息显示的总令牌数高出两到三倍的问题：现在，每个回复仅计数一次，因此您的总数会下降；对于记录仍保存在磁盘上的日期，已保存的统计信息将得到更正。\n- 修复了`/usage`统计数据未包含工作流代理以及记录超过 100 MB 的会话开始部分的问题\n- 修复了在没有 API 密钥的情况下通过控制台登录时，`/feedback` 保存文件而非发送报告，以及会话调查未在 VS Code 中显示的问题。\n- 修复了 Mac 无法使用 `NODE_OPTIONS=--use-system-ca` 连接的问题：现在，在每个操作系统上，除非设置了 `CLAUDE_CODE_CERT_STORE=system`，否则都会保留内置证书（anthropics/claude-code#91426）\n- 修复了`/config`中的推送通知开关在不同设备之间相互覆盖对方的值，且在登录过期后不保存的问题；现在，保存失败时会显示警告\n- 修复了排队消息占用您在 IDE 中为下一条消息选定的行的问题\n- 修复了通过指向项目外文件的链接进行的 CLAUDE.md 导入在未询问的情况下被省略的问题（anthropics/claude-code#113267）\n- 修复了使用 `--no-session-persistence` 或 `CLAUDE_CODE_SKIP_PROMPT_HISTORY` 正常退出后，后台命令和监视输出仍保留在临时文件夹中的问题；后台会话保留其输出\n- 修复了全屏模式下长提示的末尾被截断在任务列表下方的问题\n- 修复了 Claude Desktop 的“代码”选项卡在 Claude 工作时请求读取您所附加文件的权限的问题\n- 修复了 Claude Desktop 的“代码”选项卡在 Bash 运行 `PostToolUse` 钩子时，对于 Shell 命令编辑过的文件不显示差异的问题，以及有时会忽略项目的 `alwaysThinkingEnabled` 设置的问题\n- 修复了在第三方提供商的令牌过期后，Claude Desktop 中模型切换失败以及自动模式阻止命令的问题\n- Linux：修复了在安装了 `wl-copy` 时，一些已复制的文本（例如证书和 Perl 代码）无法粘贴到 Wayland 上的其他应用程序中的问题。\n- 远程控制：修复了在删除返回会话的工作树和未推送的提交时启动失败的问题。来自 `WorktreeCreate` 钩子的文件夹也会保留；如果该钩子随后失败，请备份并删除该文件夹\n- 远程控制：修复了由“claude remote-control”提供的会话所发送的文件无法在Claude移动应用中打开的问题\n- 远程控制：修复了在发生API错误或达到使用限制后，会话在Claude应用中显示为闲置状态，或者在Claude Code无法加载您组织所需设置后仍显示为继续运行的问题\n- 远程控制：仅在 `ALL_PROXY` 下修复了故障：`NO_PROXY` 中的裸域名未涵盖其请求，在静默代理后退出缓慢，以及代理登录中的多余 `%` 导致启动停止\n- Windows：修复了长命令被拒绝或无法启动的问题：Bash 超过约 30,000 个字符（例如写入长文件的命令），PowerShell 超过约 32,000 个字符\n- Windows：修复了在包含数百个 Git 工作区的仓库中，自动模式下出现的“EMFILE：打开的文件过多”错误（2.1.348 中的回归）\n- Windows：修复了一些 Grep 和 Glob 搜索（主要在子代理中）在设置了相对“读取”拒绝规则时因“拒绝搜索”而失败的问题\n- Windows：修复了当后台任务或排队提示开始下一轮时，Claude 的回复短暂消失或延迟显示的问题\n- Windows：修复了`/desktop`和`claude --desktop`提示Claude Desktop未安装在公司政策阻止注册表工具的电脑上的问题\n- 恢复了让`SubagentStop`钩子阻止结构化输出或在`last_assistant_message`中读取结构化输出的功能（在2.1.353中添加）；对`StructuredOutput`使用`PreToolUse`钩子\n- 改进了`/goal`：字符数上限从4,000个增加到8,000个，Claude在目标达成后会更快停止，并且会在仅因“或在20轮后停止”等限制而结束目标时给出提示\n- 在您拒绝子代理的其中一次工具调用后，子代理得到了改进：它们不太可能另辟蹊径来完成任务\n- 改进了在您的套餐使用额度用尽后恢复的子代理：现在会告知子代理文件可能已发生变化，因此它们不太可能覆盖您在等待期间所做的编辑\n- 改进了全屏模式下的沙盒权限提示：您现在可以点击选项进行回答，也可以按相应键进行回答\n- 改进了`/doctor prompt-audit`，用于检查已保存的记忆并查找使Claude的写作变差的写作风格规则，例如“牺牲语法”\n- 更新了 Opus 5.6 和 Sonnet 5.6 的 `/claude-api` 技能，提供了迁移和提示指南，并在 Linux、WSL 和 macOS 上提供了一行式安装 `ant` CLI 的方式\n- 在 Amazon Bedrock 上，如果您的区域没有完整模型 ID（例如 `claude-opus-5-6`），则该 ID 可以转到 `global.` 配置文件；要留在您的区域，请将其映射到 `modelOverrides` 中的区域配置文件。\n- 更改了 AWS 上的 Claude 平台、Google Cloud 上的 Claude 模型（由 Anthropic 管理）和 Amazon Bedrock（Mantle），以便在您的账户没有新模型时切换到较旧的 Opus 或 Sonnet\n- 将`enforceAvailableModels`更改为在列表允许但新模型不可用的情况下保留先前的默认模型，而不是使用第一个条目\n- 更改了 Amazon Bedrock、Google Cloud 的 Agent Platform 和 Microsoft Foundry 上使用 `model: opus`、`sonnet` 或 `haiku` 的技能和命令，以使用该系列的会话版本\n- 将 Google Cloud Agent Platform 上的 5.6 模型更改为使用为 5.5 设置的区域（如果缺少这些区域，则保留 5.5），除非设置了 `VERTEX_REGION_CLAUDE_5_6_OPUS` 或 `VERTEX_REGION_CLAUDE_5_6_SONNET`\n- 在 Google Cloud 的 Agent 平台上，将终端中的 `/fast` 改为切换到 Opus 5.6，以便快速运行\n- 在 `--settings` 中将 `\'fastMode\': true` 改为 `\'fastMode\': false`，Opus 5.5 在 Google Cloud 的 Agent Platform 上忽略了该设置，以便在那里以双倍价格快速运行 Opus 5.6（`global`、`us` 和 `eu` 区域；`-p` 中无提示）\n- 已更改（重大变更）`sonnet`：如果`CLAUDE_CODE_EXTRA_BODY`将思考设置为`disabled`或`between_tools`，则Sonnet 5.6会报错；请删除该设置，或固定使用Sonnet 5.5，该版本接受`between_tools`\n- 更改了 Claude 启动的 MCP 登录流程，该流程将再次从您的浏览器完成，不再有 2.1.353 版本在 Claude Code 中添加的第二个问题\n- 将 `mcp_tool` 钩子更改为重试，因此它们可能会运行两次，而不是在服务器重启或连接持续中断时阻塞；将 `\'onFailure\': \'block\'` 设置为在重试失败时阻塞\n- 更改了托管的`PostToolUse`钩子：当它们重写工具调用的输出时，失败的工具调用现在仍保持为错误，因此它们无法将其变为成功\n- 更改了在禁用测试版或流式传输失败后的 Bedrock 请求，使其最多等待 15 分钟并减少重试次数，除非设置了 `CLAUDE_CODE_RETRY_WATCHDOG`；`CLAUDE_STREAM_IDLE_TIMEOUT_MS=300000` 可撤消此设置\n- 更改了从 npm 安装的插件，使其需要 npm 7 或更高版本；`npm` 的包装器必须传递 `NODE_OPTIONS` 并位于同一文件夹中\n- 更改了`forceLoginOrgUUID`：使用`forceRemoteSettingsRefresh`后，某些使用来自其他组织的登录信息的会话将不再启动；请运行`claude auth logout`，然后运行`claude auth login`\n- 更改了 `/rewind`，以便在您从恢复或 `/branch` 之前选择提示时保留当前权限模式；计划模式提示仍会启用计划模式 (anthropics/claude-code#104342)\n- 更改了 @ 提及，以省略一些指向项目外部的符号链接；要附加一个符号链接，请为其指向的文件添加“读取”允许规则\n- 更改了状态摘要和`--bg`名称，以便在`CLAUDE_CODE_EXTRA_BODY`中发送`inference_geo`集，如果小模型（`ANTHROPIC_DEFAULT_HAIKU_MODEL`）是Haiku 4.5，则使用会话的模型\n- 更改了详细的测试版跟踪，以便`OTEL_LOG_ASSISTANT_RESPONSES=0`也会将`response.model_output`从请求跨度中移除；取消设置或将其设置为`1`以保留该属性\n- 将大多数动画更改为在 Linux 上当 GNOME 设置为减少动态时保持静止。要恢复动画，请在`/config`中关闭“减少动态效果”。\n- 更改了云会话和远程控制会话，使其在连接器列表更新时（例如在启动时）跳过具有保留名称（如“workspace”）的连接器。重命名连接器以使用它\n- Windows：更改了链接到网络共享的项目代理、命令和“.mcp.json”文件，以便在文件夹被信任后加载\n- 删除了输入框上方的“沙盒已阻止”行：被阻止的站点显示在被阻止的命令下方，并且后台命令结束的通知会显示其编号\n- 自托管 Runner：修复了在拆分索引上没有工作区信任时 `git status`、`git diff` 和其他 Git 读取操作失败的问题，除非也使用了 `index.sparse`（2.1.353 中的回归）\n- 自托管 Runner：修复了启动时报告“found<none>”的问题，看起来像是缺少 Git，但实际上是 `git --version` 失败或挂起，例如在 Git 配置文件格式不正确时。\n- 自托管 Runner：更改了被拒绝的仓库设置的错误，以命名文件和条目。更新与旧文本匹配的警报：查找“`[runner:session] repo-committed`”\n- 自托管 Runner：更改了默认的 Opus 和 Sonnet；如果没有访问权限或配额，会话可能会失败、挂起或切换模型。同时设置`ANTHROPIC_DEFAULT_OPUS_MODEL`和`ANTHROPIC_DEFAULT_SONNET_MODEL`\n- 自托管 Runner：这两个变量不涵盖按名称发送的“claude-opus-5-6”会话。如果您的网关缺少该模型，请添加该模型，或在 Runner 的设置中将 `\'fallbackModel\': [\'claude-opus-5-5\']` 设置为\n- [VSCode] 在新外观中添加了可选的系统通知，用于在您位于其他窗口时提示您Claude需要您的操作（请启用`claudeCode.systemNotifications`）\n- [VSCode] 添加了一个可关闭的警告，用于在`DISABLE_PROMPT_CACHING`或`DISABLE_PROMPT_CACHING_OPUS`等针对特定模型的变量关闭提示缓存时显示\n- [VSCode] 修复了数字键无法响应消息框中的权限提示的问题：输入数字，然后按 Enter 键确认 (anthropics/claude-code#117825, anthropics/claude-code#118211)\n- [VSCode] 修复了保存终端差异以接受时，Claude 的编辑内容或您在文件中键入的未保存文本丢失的问题\n- [VSCode] 修复了当 VS Code 崩溃或关闭并重新打开时，侧边栏中未发送的提示有时会丢失的问题\n- [VSCode] 修复了 Claude 在您从中回溯的原始会话中完成回溯提示，或在后台任务结束后重做回溯编辑的问题\n- [VSCode] 修复了在窗口重新加载后，回溯功能会遗漏压缩前的提示（请参阅其列表中的“显示更早的消息”），以及在执行`/compact`后立即回溯或分叉时会丢失技能和`/goal`的问题\n- [VSCode] 修复了在会话的第一个提示处回溯或分叉时计划模式丢失，或者在重新加载包含未发送消息的新会话或将其移至另一个窗口时切换为自动模式的问题\n- [VSCode] 修复了在向上滚动后回答权限提示或问题时聊天跳转到末尾的问题，以及在新外观中，命令完成后滚动条滚动到您正在阅读的内容之外的问题\n- [VSCode] 修复了在新外观关闭时面板没有显示失败的请求正在等待重试的迹象的问题\n- [VSCode] 改进了被阻止命令下的沙盒问题：在问题获得焦点时输入的文本将进入消息框，并且在问题关闭时不会丢失\n- [VSCode] 更改了编辑器选项卡中的会话历史记录，以便在 Claude 工作时在新选项卡中打开所选会话，因此关闭该选项卡不再会停止工作\n- [VSCode] 更改了新外观中的聊天文本，使其使用您主题的文本颜色，而不是更醒目的颜色，加粗的颜色比主题颜色更醒目一级（anthropics/claude-code#118341）\n- 【远程控制】修复了在电脑休眠数小时后打开某些会话时，这些会话会永久结束的问题；现在，电脑唤醒后，这些会话可以继续进行。\n- [代码评审] 在代码评审管理员设置中添加了每个代码仓库的可选月度支出限额：为每个代码仓库设置默认值，或仅为一个代码仓库设置限额，这样繁忙的代码仓库就不会用完您的预算',
          'h': '2d421618'
        },
        {
          'version': '2.1.353',
          'title': 'v2.1.353',
          'date': '2026-12-18',
          'dateRaw': '2026-12-18T20:34:55Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.353',
          'body': '## 有哪些变化\n\n- MCP 服务器的技能现已普遍可用\n- 在`claude -p --output-format json`中添加了`earlier_results`：当后台工作开始另一轮时，这是前几轮的答案\n- 添加了`ctrl+x d`，用于拒绝被阻止的网站或命令，并继续到下一个提示\n- 在 Ghostty 和 kitty 中，为全屏转录添加了图像缩略图（第三方提供商除外）；点击可放大，或将 `CLAUDE_CODE_IMAGE_THUMBNAILS` 设置为 0 以关闭缩略图\n- 新增了工具提示，在全屏模式下将鼠标悬停在链接上时会显示链接地址，第三方提供商除外\n- 在 Ghostty、kitty 和 foot 中，为全屏模式下的按钮和链接添加了手形指针，第三方提供商除外\n- 新增了 Claude Opus 4.1 的停用警告，该模型将于 2027 年 1 月 8 日在 Bedrock 上停用，并已于 2026 年 9 月 14 日在 Vertex 上停用；请使用 `/model` 进行切换\n- 在“claude doctor”中添加了“Chrome 中的 Claude”部分，该部分显示贵组织政策何时禁用该功能，并指明政策键的名称\n- 在 macOS 和 Linux 上针对您自己的设置中的 Windows 风格沙盒路径，以及针对关闭您自己的沙盒设置的托管 `sandbox.enabled: false`，添加了 `claude doctor` 警告\n- Mods：为 `$.mcp.call` 添加了 `{ asApp: true }` 选项，用于调用标记为仅限应用的 MCP 工具（`_meta.ui.visibility: [\'app\']`），这些工具对模型保持隐藏\n- 修复了无效的托管 `sandbox` 值（例如 `false`），该值会导致沙盒被启用并阻止 macOS 上的所有网站（2.1.352 中的回归）\n- 修复了在托管的 `pluginRedirects` 能够移动插件之前，插件的设置、密钥和数据被删除的问题，该问题发生在旧应用商店停止列出该插件且 `forceRemoveDeletedPlugins` 处于启用状态时\n- 修复了在启动 Claude Code 的文件夹被重命名或删除后，子代理从空文件夹启动的问题（2.1.348 中的回归）\n- 修复了 `--teleport` 在从其他地方（例如 GitHub 的 Update 分支）推送后拒绝切换到云会话分支的问题：现在它会采用会话自身的最后一次提交（2.1.348 中的回归）\n- 修复了 Bash 工具中同时使用 `-prune` 和 `-delete` 的 `find` 命令，该命令会删除已修剪文件夹中的文件（macOS 和 Linux）；此类命令现已被拒绝\n- 修复了在`/resume`进入没有检查点的对话后，`/rewind`覆盖或删除仅在上一次对话中编辑过的文件的问题\n- 修复了在不重启的情况下恢复压缩会话后，`/rewind` 在 macOS 和 Windows 上恢复错误文本的问题，以及在恢复的会话中跳过由您撤回的提示所更改的文件的问题\n- 修复了以下问题：在您@提及一个小文件的其他行后，Claude 会覆盖您对该文件已保存的编辑内容；在您保存一个 Jupyter 笔记本时，如果 Claude 正在阅读该笔记本，Claude 会覆盖您对该笔记本已保存的编辑内容。\n- 修复了`claude purge`删除与同名项目共享的记忆和其他文件（现在会保留并列出这些文件），以及跳过某些子文件夹的会话的问题\n- 修复了沙盒命令在服务器先关闭连接时丢失 HTTPS 下载末尾的问题，Python 的 `urllib` 也会出现此问题（anthropics/claude-code#99650）\n- 修复了在 Bedrock、Vertex 和 Foundry 上或在遥测关闭的情况下，排队消息、后台任务的报告或活动的 `/goal` 重新启动您已停止的工作的问题\n- 修复了在会话仍在移至后台时关闭终端导致后台命令停止的问题\n- 修复了使用 Ctrl+X Ctrl+K 停止后台代理时，Claude 缺少已完成的后台命令和代理结果的问题\n- 修复了`claude -p`和SDK在回复中途切换到备用模型时返回空结果的问题\n- 修复了当后台工作或其他会话的消息在稍后的轮次中开始时，`claude -p --output-format json --json-schema` 中缺少 `structured_output` 的问题\n- 修复了在Claude使用嵌套层级很深的输入进行工具调用后，对话中所有后续消息均因API错误而失败的问题\n- 修复了当系统提示仅为空白字符时，每次轮询都以400错误失败的问题\n- 修复了当所有工具均使用“--tools “”关闭时，Claude 撰写虚构工具调用和测试结果的问题\n- 修复了以下问题：当您对一个工具调用说“不”时，Claude 会被告知您拒绝了所有排队的工具调用；在桌面应用和 VS Code 中，当您拒绝一个正在进行的调用时，Claude 会被告知您拒绝了另一个调用\n- 修复了 Claude 在短时间`sleep`后或 Playwright 的`browser_wait_for`在等待结束前运行后发出的工具调用，这可能会向 Claude 显示过时的页面或文件\n- 修复了自动模式在 Opus 5 上运行时因安全检查失败而拒绝某些操作的问题\n- 修复了当设置禁用内置的`WebSearch`或`WebFetch`时，Claude在自动模式下不使用MCP网页搜索或抓取工具的问题\n- 修复了Claude已排队但未开始的文件读取和搜索操作，在您切换到自动模式后仍会要求批准的问题\n- 修复了自动模式在钩子更改了该工具调用或同一回复中的先前调用后一次拒绝工具调用，导致 Claude 必须再次发送该调用的问题\n- 修复了权限提示未显示自动模式为何询问文件、Chrome 或工作流程的问题\n- 修复了`SubagentStop`钩子无法阻止通过`SubagentHandback`报告的子代理（最多`CLAUDE_CODE_STOP_HOOK_BLOCK_CAP`次）；`last_assistant_message`现在包含该报告\n- 修复了Bash命令在项目外部的文件夹中结束之后，`FileChanged`钩子不再对其`matcher`文件触发的问题\n- 修复了在 Bedrock、Vertex、Foundry 和网关上的长时间会话中，附件图片和文件被置于较新工具截图之前的问题，以及 Claude 提示您从未附加过被置于前面的图片或 PDF 的问题\n- 修复了在包含大量工具或大型指令文件的会话中，闲置压缩在每次暂停后重复执行，但几乎不释放任何空间的问题\n- 修复了Claude Desktop的代码选项卡和云会话在自动压缩持续失败时不显示任何信息的问题\n- 修复了仅在 HTTP 服务器的通知流中断时，或在等待您回答其问题时，MCP 工具调用因“调用过程中传输中断”或“连接已关闭”而失败的问题\n- 修复了 Claude Code 在重启后无法重新连接到返回“会话 ID 无效”等错误消息的 HTTP MCP 服务器的问题\n- 修复了在 HTTP 服务器拒绝另一个请求的凭据后，MCP 工具调用可能会运行两次的问题\n- 修复了调试日志缺少来自已连接本地 (stdio) MCP 服务器的 stderr 的问题\n- 修复了在所连接的服务器正在运行时工具调用刚刚开始时，MCP 工具列表的更改被遗漏的问题，以及旧的工具列表延迟到达时新工具消失的问题\n- 修复了“停止”无法结束正在等待其服务器重启的 MCP 工具调用的问题，或者在云、SDK 和远程控制会话中，在消息中断轮次后 Bash 命令仍在运行的问题\n- 修复了在为 Git LFS 设置 Git 但缺少 `git-lfs` 时，应用市场和插件安装及更新失败的问题；现在，安装时会显示文件何时以 LFS 指针的形式出现。\n- 修复了在 `/plugin`、`/plugin enable`、`/plugin disable` 或“卸载”后按住 Enter 键时意外安装插件或错误地启用或禁用插件的问题\n- 修复了`claude plugin install --config`在保存新选项值后仅显示“已安装”的问题（anthropics/claude-code#102304）\n- 修复了`claude plugin validate --strict`在`plugin.json`中传递`commands`、`outputStyles`或`workflows`文件的问题，这些文件由于其扩展名而无法加载（anthropics/claude-code#114158）\n- 修复了在启动时按下 Ctrl+C 或在 macOS 上按住该组合键以退出时，有时会在 Claude Code更新您的登录信息时被注销的问题。\n- 修复了在macOS上启动时，当`CLAUDE_CONFIG_DIR`在您的个人设置中被设置时，已保存的登录信息未被选用的问题。\n- 修复了组织迁移至企业版后，Claude Code 在下次 `/login` 之前仍保留在团队套餐中的问题\n- 修复了组织策略和托管设置无法在代理后加载的问题，这些代理会重置使用“Proxy-Connection: close”发送的连接，或者不使用 ALPN\n- 修复了 Bash 命令在以下情况下永远不会运行的问题：当 `~/.bash_profile` 等登录文件使用 `exec` 启动另一个 shell 时，`module load` 和 `spack load` 会因“未找到命令”错误而失败\n- 修复了桌面应用“代码”选项卡中的每个 Bash 命令再次等待 `~/.zprofile` 等缓慢登录文件的问题\n- 修复了当会话的文件夹，或作为`path`指定的网络或WSL文件夹不存在时，Grep和Glob回答“未找到文件”的问题\n- 修复了当Claude将允许或阻止的网站写成URL或以通配符开头（例如`*.example.com`）时，网页搜索失败的问题\n- 修复了WebFetch在网站拒绝连接时未提示已将`http://`地址切换为HTTPS的问题（anthropics/claude-code#100990）\n- 修复了在索引大型仓库时运行`/clear`后`@`找不到文件的问题，以及项目`.claude`中的文件夹出现I/O错误时的问题\n- 修复了后台会话无法编辑没有提交的 Git 仓库中的文件的问题；现在，后台会话将直接编辑文件夹，直到第一次提交为止\n- 修复了当提示以文件路径开头时`ultrathink`被忽略的问题\n- 修复了以下问题：当使用 Ctrl+C 中断时，`claude install` 报告成功（现在退出时返回代码 130）；当捆绑的 ripgrep 失败时，`claude doctor` 报告搜索为正常。\n- 修复了Claude在列出云端计划任务时，前20个之后的任务缺失的问题\n- 修复了从monorepo的根目录启动时，`/run-skill-generator`缺少应用程序的现有运行技能的问题（anthropics/claude-code#81842）\n- 修复了“bash 输出不可用”通知，该通知将每次读取失败归咎于另一个 Claude Code 进程（anthropics/claude-code#89161）\n- 修复了具有`memory`和`isolation: worktree`的子代理在父会话的目录中留下空内存文件夹的问题（anthropics/claude-code#103308）\n- 修复了沙盒的网络提示在排队命令或消息之后，或在队友报告之后（包括有多个网站被阻止时）消失的问题\n- 修复了在显示沙盒提示时，点击被阻止的命令、调整窗口大小或打开后台会话时发生的全屏崩溃问题\n- 修复了“claude agents”将长问题截断为一行的问题，以及后台会话的第二个问题在第一个问题得到回答后消失的问题\n- 修复了针对 Claude 的指令显示在沙盒阻止其网络访问的命令输出中，以及在 Claude 应用中显示在嵌套子代理报告位置的问题\n- 修复了从 Windows 终端启动的 WSL 会话中颜色发白的问题（anthropics/claude-code#96982）\n- 修复了当端口后跟中文、日语或韩语文本时，`http://localhost:3000` 等链接失效的问题，以及 Claude 在 Claude Desktop 中使用 `pbcopy` 复制的非英文文本粘贴时出现乱码的问题\n- 修复了 Vim 模式将拉丁语单词及其旁边的日语、中文或韩语文本视为一个单词的问题（anthropics/claude-code#103206）\n- 修复了`/diff`对Claude创建的每个文件多算一行空行的问题（anthropics/claude-code#93710），并截断了其选项卡中的长仓库名称，使其看起来一样\n- 修复了在 urxvt 中滚动鼠标滚轮后，鼠标移动时全屏模式滚动的问题（anthropics/claude-code#110876），以及全宽工具摘要下方出现空白行的问题（anthropics/claude-code#105395）\n- 修复了`/stats`项目符号与图表颜色不匹配的问题（anthropics/claude-code#85473），以及回复中的内联代码忽略自定义主题的`permission`颜色的问题（anthropics/claude-code#73837）\n- 修复了 VoiceOver 在 macOS 终端的屏幕阅读器模式下跳过一些简短回复的问题\n- 修复了在 macOS 终端的屏幕阅读器模式下，VoiceOver 仅朗读您使用箭头键选中的第一个 `/` 或 `@` 建议的部分内容的问题\n- 修复了在 macOS 终端的屏幕阅读器模式下，按下 Shift+Tab 或批准计划或所有编辑后，VoiceOver 不会说出新权限模式的问题\n- 修复了 Windows 上屏幕阅读器模式下 NVDA 跳过“是/否”问题部分的问题\n- Agent 团队：修复了当 Agent 认领仍处于阻塞状态的任务时，`TaskUpdate` 不发出警告的问题 (anthropics/claude-code#101029)\n- Mods：修复了使用`$.config.set`设置的主题在重启前不生效，且不会显示在下一个`$.config.list()`中的问题（anthropics/claude-code#102379）\n- Mods：修复了在没有钩子可以编辑`structuredContent`、`_meta`和长结果时，`$.mcp.call`会丢失这些内容的问题（anthropics/claude-code#115958）\n- 远程控制：修复了在 Claude 工作时发送到终端会话的 `/usage`、`/goal`、`/rename` 和其他命令仅在轮次结束后才显示其答案的问题\n- 远程控制：修复了在遥测功能关闭（`DISABLE_TELEMETRY` 或 `DO_NOT_TRACK`）时，回复仅在完成时显示，而不是在Claude撰写回复时显示的问题。\n- 远程控制：修复了以下问题：当远程控制在其出现后连接时，或在您退出并恢复会话后仍保持连接时，有关被阻止的站点或命令的提示无法传达至您的其他设备\n- Windows：修复了在慢速 Git 仓库中停止命令后，脚本无法立即移动文件的大多数情况（2.1.348 中的回归）\n- 改进了 Bash 权限提示：对于单独使用相对路径的 `rm -r` 命令（例如 `rm -rf build`），它会显示命令运行所在的文件夹\n- 改进了自动模式阻止命令后的提示：它显示Claude对该命令的描述，并且仅在自动模式给出阻止原因时才会出现\n- 改进的工作流：在云会话和远程控制会话中，工作流可以在重启后自行继续，恢复的工作流不再重新运行已完成但未按顺序运行的代理\n- 改进了 Bedrock、Vertex 和 Foundry 上的自动压缩功能，并且在遥测关闭的情况下：对于代码或非英文文本，自动压缩不再启动过晚，并且 Claude 会立即读取在此期间发送的消息\n- 改进了您在桌面应用中使用的会话中的`claude --resume`：应用对Claude的备注现在为一行，不再显示为您的消息\n- 改进了轮询期间的 CPU 使用率，尤其是在存在多条权限规则的情况下\n- 改进了`/claude-api`技能：C#中托管代理的指南，以及Ruby和Rust中批处理和文件的指南，还有与当前Anthropic SDK兼容并使用其内置助手的代码\n- 更改了包含`ANTHROPIC_AUTH_TOKEN`和自定义`ANTHROPIC_BASE_URL`的请求中的`x-api-key`：只有`ANTHROPIC_API_KEY`、`apiKeyHelper`或自定义标头才会设置它；如果您的代理返回401，请设置其中一项。\n- 更改了自动模式，以便在每个提供商上向 Claude 显示您设置中的阻止规则（`permissions.deny`、`autoMode.soft_deny`、`autoMode.hard_deny`），这样它遇到这些规则的频率就会降低\n- 更改了 MCP 登录方式，不再使用 Claude 提供的链接：在浏览器中完成操作后，Claude Code 会要求您确认，且默认选择“否”；无法提出确认要求的会话将被发送到 `/mcp`。\n- 更改了启动时的文件夹信任对话框，使其仅显示受信任的文件夹或代码仓库、一个警告和一个文档链接，不再显示其规则、钩子和设置文件的列表\n- 将有关沙盒阻止的网站的提示更改为被阻止调用下方的两行短文本；绿色线条表示您允许的网站\n- 将沙盒站点的“始终允许”更改为：一旦您在 `/permissions` 中删除其规则，则立即结束，无需重启，适用于前台会话\n- 将 `/background` 改为在正在运行的沙盒命令将失去网络访问权限时先询问\n- 将 Web 获取更改为显示为单个工具调用，提示下方没有子代理行，也没有单独的“来自 @web-fetch 的消息”行\n- 已将大多数动画更改为在您的 Mac 启用“减少动画”设置时保持静止。要恢复动画，请在`/config`中关闭“减少动画效果”\n- 更改了`/model`等对话框，以便在全屏模式下使转录内容变暗，第三方提供商除外；将`CLAUDE_CODE_DIM_BEHIND_DIALOGS=0`设置为0即可关闭此功能\n- 将不可见字符更改为显示为“U+”代码，复制的文本中包含这些字符，但第三方提供商除外；将“CLAUDE_CODE_SHOW_HIDDEN_CHARACTERS=0”设置为关闭此功能\n- 更改了大多数 claude.ai 账户的桌面通知，以显示会话名称和 Claude 回复的开头；要隐藏这些内容，请在 `/config` 中关闭“在本地通知中显示预览”\n- 更改了用户设置中的 `disableAllHooks`、`disableSkillShellExecution` 和 `\'skipWebFetchPreflight\': false`，使其优先于项目的 `.claude/settings.json`，但不优先于 `settings.local.json`\n- 更改了 `mcp_tool` 钩子，以便在服务器的连接或会话丢失时，在某些情况下阻止其所保护的操作；在钩子上设置 `\'onFailure\': \'continue\'` 以让操作继续进行\n- 已将 Claude Code 改为在网关的托管设置启用 `sandbox.autoAllowBashIfSandboxed` 时请求批准\n- 将“claude plugin disable --all”更改为不影响默认启用的内置插件；如果之前的运行禁用了某个插件，请运行“claude plugin enable cc-plugin-<name> @builtin”\n- 更改了原生安装，自 2027 年 1 月 6 日起，当发布渠道回退到 2.1.353 之前的版本时，将保留其版本；`claude install<version>` 仍会安装该版本\n- 移除了首次切换到自动模式时终端中显示的冗长通知\n- 自托管 Runner：通过 `claude self-hosted-agent-proxy`（公测版，Linux）新增了对自托管环境中的 Claude 标签配置的支持\n- 自托管 Runner：添加了 `--hide-token-from-sandbox`（不适用于 Windows），它为 Bash 沙盒中的命令提供了一个会话令牌的替代项\n- 自托管 Runner：修复了自动模式会话迁移到网关后面的旧模型的问题，该网关对安全检查的响应为 403（2.1.352 中的回归）\n- 自托管 Runner：更改了（破坏性）在没有工作区信任的情况下进行的 Git 读取操作，使其在拆分索引时失败（`git update-index --no-split-index` 可撤消此操作），并拒绝搜索子模块\n- [VSCode] 添加了 `/plugin install <plugin>@<marketplace>` 和 `/plugin install <plugin> --marketplace<source>`，它们将打开该插件的安装步骤\n- [VSCode] 修复了登录过期后，打开的窗口启动 MCP 服务器并每分钟运行一次 SessionStart 钩子的一个问题\n- [VSCode] 修复了 Opus 4.8 之前版本中 Claude 有时会重复编辑的问题，该问题是由于编辑器错误地认为编辑已修复而导致的（2.1.337 中的回归）\n- [VSCode] 修复了在编辑器正忙时，建议编辑中被拒绝的更改被写入文件，而紧随其后的其他更改被接受的问题\n- [VSCode] 修复了以下问题：在较慢的远程连接上，建议的差异似乎会撤消您刚刚接受的编辑；在您使用复选标记接受每项更改后，权限提示仍保持打开状态。\n- [VSCode] 修复了Claude在权限提示中再次尝试删除您已从`rm`命令中移除的文件的问题\n- [VSCode] 修复了 Claude 在无法保存或自动保存功能关闭时，不知道其读取的文件存在未保存更改的问题\n- [VSCode] 修复了手动会话在规划期间或仅包含斜杠命令时以另一种模式重新打开的问题，以及快速按 Shift+Tab 键会更改新会话的启动模式的问题\n- [VSCode] 修复了您从消息框中删除的选定行在重新加载后再次出现的问题，以及当一个钩子阻止另一个钩子时，Claude 已接收的提示再次出现的问题\n- [VSCode] 修复了以下问题：在您从另一个标签页或终端登录后，听写功能仍要求您登录；在您从终端再次登录同一账户后，登录界面仍保持显示\n- [VSCode] 修复了新外观忽略`workbench.colorCustomizations`中的`foreground`和`textPreformat.foreground`的问题（anthropics/claude-code#118110）\n- [VSCode] 将沙盒中有关被阻止网站的问题改为显示在被阻止的命令下方，并提供简短答案，不再显示在消息框上方的卡片中\n- [VSCode] 修改了 Claude 的工具，使其在关闭遥测功能的情况下也能列出您的已打开标签页并读取最近的终端命令，并且第一个工具在 Bedrock、Vertex 和 Foundry 上也能使用\n- [VSCode] 更改了“Anthropic Console”登录方式，在大多数设置中不再创建 API 密钥。要创建 API 密钥，请选择“Anthropic 控制台（API 密钥）”\n- [网页版 Claude Code] 为云环境设置脚本添加了 `with-network-secrets`：将其置于命令之前，即可使用环境的网络密钥，例如用于贵公司自己的注册表\n- [网页版 Claude Code] 修复了一个自动检查问题，该检查经常在 Claude 等待仍在工作的子代理时，指示 Claude 提交并推送\n- [网页版 Claude Code] 改进了计划任务通知：现在，您还可以收到有关运行开始但随后失败（不考虑使用限制）的通知，通常在运行再次成功之前只会通知一次。\n- [Claude Code网页版] 从云会话到仅支持DSA或原始Diffie-Hellman的服务器的已弃用连接：这些连接将于2027年1月4日或之后终止；请在此日期之前更新此类服务器\n- [代码评审] 在代码评审管理员设置中，向成本 CSV 添加了“拉取请求”选项：对于您所选日期内评审的每个拉取请求，都有一行对应，并显示其评审次数和成本\n- [代码评审] 已将代码评审更改为不再查找编译器或类型检查器会发现的错误，因此其评论重点关注代码运行时出现的漏洞',
          'h': '533839ea'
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
      'lastOkAt': '2026-12-22 07:10',
      'entryCount': 500,
      'entries': [
        {
          'version': '2.6.6',
          'title': 'v2.6.6',
          'date': '2026-12-20',
          'dateRaw': '2026-12-20T07:28:46Z',
          'tags': [
            'Highlights',
            'Core',
            'Improvements',
            'Desktop',
            'Bug fixes'
          ],
          'url': 'https://github.com/anomalyco/opencode/releases/tag/v2.6.6',
          'body': '### Highlights\n\n- **GUI plugins on Web and remote servers**: Experimental GUI plugins now work in OpenCode Web and with remote servers in Desktop, isolated per server while your host server\'s plugins stay loaded. ([#73679](https://github.com/anomalyco/opencode/pull/73679), [#73713](https://github.com/anomalyco/opencode/pull/73713))\n- **Refined sidebar headers and grouping**: Collapsible **Pinned** and **Projects** headers, indented rows with a subtle guide rail, cleaner headers without inline chevrons, and **Show on row** shortened to **Show**. ([#73717](https://github.com/anomalyco/opencode/pull/73717))\n- **Infinite scroll in the Media panel**: Browse large sessions in one continuous list instead of clicking Newer and Older. Pages load as you scroll and stay cached when you scroll back up. ([#73639](https://github.com/anomalyco/opencode/pull/73639))\n\n### Core\n\n#### Improvements\n\n- Add optional `include=files` and conditional `revision` query parameters to `GET /api/plugin/gui` (plus `files` and `filesError` fields and updated `@opencode/client` bindings) so remote and Web clients fetch GUI plugin bundles once with extension, symlink, and size checks (512 files / 2 MiB per file / 16 MiB total) and skip re-downloading unchanged bundles. ([#73679](https://github.com/anomalyco/opencode/pull/73679))\n\n### Desktop\n\n#### Improvements\n\n- Run third-party experimental GUI plugins in OpenCode Web and against remote `opencode serve` instances in Desktop, scoping discovery, secrets, live refreshes, and reconnect resyncs to each server while keeping your host server\'s plugins loaded across server switches, preserving `local` access for host-server plugins, and filtering **Settings → Extensions → Plugins** to the selected server. ([#73679](https://github.com/anomalyco/opencode/pull/73679), [#73713](https://github.com/anomalyco/opencode/pull/73713))\n- Replace the **Media** panel\'s 24-item **Newer** / **Older** pagination with infinite scroll and windowed thumbnails, loading 48 files at a time and keeping loaded pages cached as you scroll back up. ([#73639](https://github.com/anomalyco/opencode/pull/73639))\n- Refine sidebar section headers and project grouping: add collapsible **Pinned** and **Projects** headers, indent rows with a subtle vertical guide rail under grouped headers, remove inline chevrons and project-badge dimming, match header height and spacing to session rows so toggling grouping does not jump, restore hover highlights, move **List options** onto the first automatic section header in **Recent** sort instead of a permanent **Sessions** header, and rename **Show on row** to **Show**. ([#73717](https://github.com/anomalyco/opencode/pull/73717))\n- Enable SVG `<text>` rendering inside the desktop image cache with pre-validated default fonts. ([#73632](https://github.com/anomalyco/opencode/pull/73632))\n- Speed up Desktop startup by streaming initial project and active-session lists off the UI thread, seeding pre-baked metadata for built-in plugins instead of booting them on launch, settling updater release-notes checks natively when nothing needs to be shown, reading a pre-merged default theme payload without scanning the full bundled catalog, and compiling secondary disk-plugin modules on demand with fewer filesystem scans. ([#73704](https://github.com/anomalyco/opencode/pull/73704), [#73705](https://github.com/anomalyco/opencode/pull/73705), [#73714](https://github.com/anomalyco/opencode/pull/73714), [#73746](https://github.com/anomalyco/opencode/pull/73746))\n- Speed up scrolling, side-pane resizing, and rendering across the timeline, viewers, sidebar, and panel menus—including at fractional display scaling—with GPU-accelerated scroll updates that stay active while a sticky timeline header is pinned, offscreen paint culling, lighter side-pane motion, partial redraws for looping animations, precompiled Metal pipelines on macOS, cached text and code-block rendering, compact glyph runs, leaner text and plugin-boot allocations, and a fluid **Context** panel layout. ([#73658](https://github.com/anomalyco/opencode/pull/73658), [#73668](https://github.com/anomalyco/opencode/pull/73668), [#73671](https://github.com/anomalyco/opencode/pull/73671), [#73680](https://github.com/anomalyco/opencode/pull/73680), [#73718](https://github.com/anomalyco/opencode/pull/73718), [#73726](https://github.com/anomalyco/opencode/pull/73726), [#73727](https://github.com/anomalyco/opencode/pull/73727), [#73737](https://github.com/anomalyco/opencode/pull/73737))\n- Lower idle and background CPU and GPU usage by releasing GPU resources when minimized or closed, pausing hidden server-health and automations polling, skipping streaming wakes for hidden, covered, minimized, or sleeping sibling windows, lowering idle polling for settled browser tabs, and sharing a single event-driven poller across remote-browser tunnels removing idle keepalive pings on loopback MCP App streams and 4 Hz polling on paused file previews, skipping unchanged remote cookie-mirror diffs, replacing 10 Hz polling on plugin-embedded web views with event-driven waits, retiring the idle storage JSON writer thread (skipping temporary DOM builds for smaller storage writes), and sharing cached/revalidated HTTP response bodies instead of cloning them. ([#73688](https://github.com/anomalyco/opencode/pull/73688), [#73690](https://github.com/anomalyco/opencode/pull/73690), [#73696](https://github.com/anomalyco/opencode/pull/73696), [#73709](https://github.com/anomalyco/opencode/pull/73709), [#73721](https://github.com/anomalyco/opencode/pull/73721), [#73724](https://github.com/anomalyco/opencode/pull/73724), [#73732](https://github.com/anomalyco/opencode/pull/73732), [#73740](https://github.com/anomalyco/opencode/pull/73740), [#73741](https://github.com/anomalyco/opencode/pull/73741), [#73748](https://github.com/anomalyco/opencode/pull/73748), [#73749](https://github.com/anomalyco/opencode/pull/73749), [#73744](https://github.com/anomalyco/opencode/pull/73744), [#73752](https://github.com/anomalyco/opencode/pull/73752))\n- Speed up sidebar navigation and tab switching by skipping offscreen sidebar sections, redundant closed-project and theme scans, and unnecessary tab-order copies, caching tab-strip session state and per-tab metadata across switches, deduplicating project worktrees faster, rendering only the newest screenful first when opening an unvisited session tab while older messages load in the background, and reducing row-height cache churn so switching between long sessions or viewing timelines in split panes and alternate reading widths avoids repeatedly decompressing full messages. ([#73683](https://github.com/anomalyco/opencode/pull/73683), [#73686](https://github.com/anomalyco/opencode/pull/73686), [#73687](https://github.com/anomalyco/opencode/pull/73687), [#73710](https://github.com/anomalyco/opencode/pull/73710), [#73715](https://github.com/anomalyco/opencode/pull/73715), [#73723](https://github.com/anomalyco/opencode/pull/73723), [#73733](https://github.com/anomalyco/opencode/pull/73733))\n- Keep the composer and interactive views responsive by preserving the composer across empty draft switches, revealing the **Default** effort button on hover without rebuilding it, caching unchanged plain-text prompts, skipping work for closed overlays, dropping redundant hover-transition allocations, and avoiding duplicate renders when plugin panels and views first mount or change dependencies. ([#73689](https://github.com/anomalyco/opencode/pull/73689), [#73707](https://github.com/anomalyco/opencode/pull/73707), [#73728](https://github.com/anomalyco/opencode/pull/73728), [#73729](https://github.com/anomalyco/opencode/pull/73729))\n- Reduce live session and streaming overhead by coalescing interleaved tool-progress updates across sessions and skipping parent-session redraws for child tool progress, formatting streaming Markdown tables incrementally by reusing settled rows and verified prefixes, tracking media flags, table widths, and reasoning headings without full rescans, detecting reply heading levels without reparsing full Markdown, keeping prefix caching active when math syntax appears only inside code blocks, skipping ANSI stripping on collapsed execute calls, and accelerating JSON string decoding on ARM64. ([#73660](https://github.com/anomalyco/opencode/pull/73660), [#73681](https://github.com/anomalyco/opencode/pull/73681), [#73697](https://github.com/anomalyco/opencode/pull/73697), [#73698](https://github.com/anomalyco/opencode/pull/73698), [#73700](https://github.com/anomalyco/opencode/pull/73700), [#73701](https://github.com/anomalyco/opencode/pull/73701), [#73720](https://github.com/anomalyco/opencode/pull/73720), [#73731](https://github.com/anomalyco/opencode/pull/73731))\n\n#### Bug fixes\n\n- Fix a crash when rendering compact glyphs after idle shadow-buffer trimming. ([#73682](https://github.com/anomalyco/opencode/pull/73682))\n- Sharpen text and fix smeared bold text in OpenCode Web by removing double-gamma correction on browser-rendered glyphs on Windows and Linux, re-enabling TrueType font hinting, and enabling WebGPU dual-source blending when supported. ([#73727](https://github.com/anomalyco/opencode/pull/73727))\n- Expose bold **PingFang** weights on macOS (supporting PingFang variation tables) so bold Chinese text renders with the right weight. ([#73737](https://github.com/anomalyco/opencode/pull/73737))\n- Render stock inverted (XOR) cursors on Windows with a contrasting halo so they stay visible against dark and light backgrounds. ([#73737](https://github.com/anomalyco/opencode/pull/73737))\n- Add native KDE Wallet support for importing Chromium and Electron browser cookies on Linux, reporting missing or invalid encryption keys instead of failing silently. ([#73670](https://github.com/anomalyco/opencode/pull/73670))\n- Clear the saved reading position when returning to the bottom of a timeline or replacing evicted history, so switching back to a session no longer jumps up to an old spot. ([#73638](https://github.com/anomalyco/opencode/pull/73638))\n- Fix uploading a project icon by clicking or dropping an image in **Project Settings** on OpenCode Web. ([#73630](https://github.com/anomalyco/opencode/pull/73630))\n- Stop truncating the active sidebar session title early at rest in **Manual** sort when the close button is hidden. ([#73627](https://github.com/anomalyco/opencode/pull/73627))\n- Keep sidebar session title weight steady on selection so selecting a row no longer shifts its text horizontally. ([#73717](https://github.com/anomalyco/opencode/pull/73717))\n- Smooth high-resolution mouse-wheel scrolling on Linux X11 and Wayland. ([#73680](https://github.com/anomalyco/opencode/pull/73680))\n- Keep macOS Core Animation caret offload disabled by default and out of fullscreen, and keep lost focus on the modal container in OpenCode Web. ([#73680](https://github.com/anomalyco/opencode/pull/73680))\n- Defer within-app promised-file drag writes on Linux until a drop is accepted. ([#73632](https://github.com/anomalyco/opencode/pull/73632))\n- Scope the OpenCode Web split-loader state to the active hook to avoid stale-loader conflicts, and preserve in-flight enter animations when a hold is extended. ([#73668](https://github.com/anomalyco/opencode/pull/73668))'
        },
        {
          'version': '2.6.7',
          'title': 'v2.6.7',
          'date': '2026-12-20',
          'dateRaw': '2026-12-20T15:57:13Z',
          'tags': [],
          'url': 'https://github.com/anomalyco/opencode/releases/tag/v2.6.7',
          'body': '版本：v2.6.7',
          'h': 'f70a8c80'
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
      'lastOkAt': '2026-12-22 07:10',
      'entryCount': 107,
      'entries': [
        {
          'version': '2.10.2',
          'title': '2.10.2（2026-12-21）',
          'date': '2026-12-21',
          'dateRaw': '2026-12-21',
          'tags': [
            '修复'
          ],
          'url': 'https://www.kimi.com/code/docs/kimi-code-cli/changelog.html#_2-10-2-2026-12-21',
          'body': '修复\n- 修复接近上下文窗口上限时回复被截断或反复重试空回复的问题。\n- 修复了一些已知问题，并做了若干细节优化。更详细的变更记录见 GitHub 。'
        },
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
      'lastOkAt': '2026-12-22 07:10',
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
      'lastOkAt': '2026-12-22 07:10',
      'entryCount': 42,
      'entries': [
        {
          'version': '0.6.11',
          'title': '自定义指令与云端建站',
          'date': '2026-12-18',
          'dateRaw': '2026年12月18日',
          'tags': [
            '自定义指令与云端建站',
            '功能',
            '自定义指令',
            '云端建站',
            '设备引用',
            '百炼一键授权'
          ],
          'url': 'https://docs.qoder.cn/product-overview/qoder-update-log',
          'body': '自定义指令与云端建站\n功能\n- 自定义指令 ：可在「设置 → 管理 → 自定义指令」中设置本机通用指令，也可为各工作区单独设置指令。\n- 云端建站 ：新建云端任务时，输入 /sites 即可选择模板和风格。建站后可在预览中标注并继续修改。\n- 设备引用 ：在本机任务中输入 @ ，即可选择并引用已连接的设备。\n- 百炼一键授权 ：通过 BYOK 添加百炼 Token Plan 模型时，可直接在浏览器中授权，无需手动填写 API Key。\n- Qoder Bot ：指定企业的用户可申请企业可信云电脑，并通过企业内网连接云电脑桌面。\n- 企业代理认证 ：手动配置代理时可单独填写账号和密码。使用 PAC 时，可为不同代理分别设置凭据。\n优化\n- Qoder 使用助手 ：提供本机已有文件夹的完整路径，即可让助手将其添加为工作区。\n- 任务管理 ：可让智能体重命名任务，或向其他任务发送消息并指定插话或排队。\n- 追问建议 ：Qoder 会根据当前任务可用的技能和插件推荐下一步操作，按 Tab 即可采纳建议并填入输入框。\n- 侧边任务 ：可将侧边任务标签拖入输入框进行引用，也可将选中的文字添加到主对话草稿。\n- 手机远控 ：发送消息时可沿用电脑端的插话或排队设置。支持折叠多张自动化卡片，重新打开对话后可继续回答智能体的提问。\n修复\n- 修复切换自定义模型失败时提示不明确的问题。切换失败后仍保留原模型。\n- 修复部分模型生成图片时请求失败的问题。\n- 修复使用部分模型时无法自动生成 Git 提交说明的问题。\n- 修复讨论中连续 @ 多个成员时，部分成员未被正确提及的问题。\n- 修复部分 JPEG 图片无法发送，以及对话中的图片无法预览的问题。\n- 修复云端任务上传大文件时过早超时，以及生成的文件无法再次发送的问题。\n2026年12月11日'
        },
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
      'lastOkAt': '2026-12-22 07:10',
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
      'lastOkAt': '2026-12-22 07:10',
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
      'lastOkAt': '2026-12-22 07:10',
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
