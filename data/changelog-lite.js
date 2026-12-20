// 注:本文件供页面加载,由 scripts/lib/changelog.js 每次抓取后自动派生,请勿手改。
// 每个工具只保留最近 2 条(页面显示上限)+ entryCount(全量条数);
// 全量历史见同目录 changelog.js(抓取端合并基线,页面不加载)。
window.CHANGELOG = {
  'updated': '2026-12-20',
  'refreshedAt': '2026-12-20 20:43',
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
      'lastOkAt': '2026-12-20 20:43',
      'entryCount': 288,
      'entries': [
        {
          'version': '2.1.353',
          'title': 'v2.1.353',
          'date': '2026-12-18',
          'dateRaw': '2026-12-18T20:34:55Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.353',
          'body': '## 有哪些变化\n\n- MCP 服务器的技能现已普遍可用\n- 在`claude -p --output-format json`中添加了`earlier_results`：当后台工作开始另一轮时，这是前几轮的答案\n- 添加了`ctrl+x d`，用于拒绝被阻止的网站或命令，并继续到下一个提示\n- 在 Ghostty 和 kitty 中，为全屏转录添加了图像缩略图（第三方提供商除外）；点击可放大，或将 `CLAUDE_CODE_IMAGE_THUMBNAILS` 设置为 0 以关闭缩略图\n- 新增了工具提示，在全屏模式下将鼠标悬停在链接上时会显示链接地址，第三方提供商除外\n- 在 Ghostty、kitty 和 foot 中，为全屏模式下的按钮和链接添加了手形指针，第三方提供商除外\n- 新增了 Claude Opus 4.1 的停用警告，该模型将于 2027 年 1 月 8 日在 Bedrock 上停用，并已于 2026 年 9 月 14 日在 Vertex 上停用；请使用 `/model` 进行切换\n- 在“claude doctor”中添加了“Chrome 中的 Claude”部分，该部分显示贵组织政策何时禁用该功能，并指明政策键的名称\n- 在 macOS 和 Linux 上针对您自己的设置中的 Windows 风格沙盒路径，以及针对关闭您自己的沙盒设置的托管 `sandbox.enabled: false`，添加了 `claude doctor` 警告\n- Mods：为 `$.mcp.call` 添加了 `{ asApp: true }` 选项，用于调用标记为仅限应用的 MCP 工具（`_meta.ui.visibility: [\'app\']`），这些工具对模型保持隐藏\n- 修复了无效的托管 `sandbox` 值（例如 `false`），该值会导致沙盒被启用并阻止 macOS 上的所有网站（2.1.352 中的回归）\n- 修复了在托管的 `pluginRedirects` 能够移动插件之前，插件的设置、密钥和数据被删除的问题，该问题发生在旧应用商店停止列出该插件且 `forceRemoveDeletedPlugins` 处于启用状态时\n- 修复了在启动 Claude Code 的文件夹被重命名或删除后，子代理从空文件夹启动的问题（2.1.348 中的回归）\n- 修复了 `--teleport` 在从其他地方（例如 GitHub 的 Update 分支）推送后拒绝切换到云会话分支的问题：现在它会采用会话自身的最后一次提交（2.1.348 中的回归）\n- 修复了 Bash 工具中同时使用 `-prune` 和 `-delete` 的 `find` 命令，该命令会删除已修剪文件夹中的文件（macOS 和 Linux）；此类命令现已被拒绝\n- 修复了在`/resume`进入没有检查点的对话后，`/rewind`覆盖或删除仅在上一次对话中编辑过的文件的问题\n- 修复了在不重启的情况下恢复压缩会话后，`/rewind` 在 macOS 和 Windows 上恢复错误文本的问题，以及在恢复的会话中跳过由您撤回的提示所更改的文件的问题\n- 修复了以下问题：在您@提及一个小文件的其他行后，Claude 会覆盖您对该文件已保存的编辑内容；在您保存一个 Jupyter 笔记本时，如果 Claude 正在阅读该笔记本，Claude 会覆盖您对该笔记本已保存的编辑内容。\n- 修复了`claude purge`删除与同名项目共享的记忆和其他文件（现在会保留并列出这些文件），以及跳过某些子文件夹的会话的问题\n- 修复了沙盒命令在服务器先关闭连接时丢失 HTTPS 下载末尾的问题，Python 的 `urllib` 也会出现此问题（anthropics/claude-code#99650）\n- 修复了在 Bedrock、Vertex 和 Foundry 上或在遥测关闭的情况下，排队消息、后台任务的报告或活动的 `/goal` 重新启动您已停止的工作的问题\n- 修复了在会话仍在移至后台时关闭终端导致后台命令停止的问题\n- 修复了使用 Ctrl+X Ctrl+K 停止后台代理时，Claude 缺少已完成的后台命令和代理结果的问题\n- 修复了`claude -p`和SDK在回复中途切换到备用模型时返回空结果的问题\n- 修复了当后台工作或其他会话的消息在稍后的轮次中开始时，`claude -p --output-format json --json-schema` 中缺少 `structured_output` 的问题\n- 修复了在Claude使用嵌套层级很深的输入进行工具调用后，对话中所有后续消息均因API错误而失败的问题\n- 修复了当系统提示仅为空白字符时，每次轮询都以400错误失败的问题\n- 修复了当所有工具均使用“--tools “”关闭时，Claude 撰写虚构工具调用和测试结果的问题\n- 修复了以下问题：当您对一个工具调用说“不”时，Claude 会被告知您拒绝了所有排队的工具调用；在桌面应用和 VS Code 中，当您拒绝一个正在进行的调用时，Claude 会被告知您拒绝了另一个调用\n- 修复了 Claude 在短时间`sleep`后或 Playwright 的`browser_wait_for`在等待结束前运行后发出的工具调用，这可能会向 Claude 显示过时的页面或文件\n- 修复了自动模式在 Opus 5 上运行时因安全检查失败而拒绝某些操作的问题\n- 修复了当设置禁用内置的`WebSearch`或`WebFetch`时，Claude在自动模式下不使用MCP网页搜索或抓取工具的问题\n- 修复了Claude已排队但未开始的文件读取和搜索操作，在您切换到自动模式后仍会要求批准的问题\n- 修复了自动模式在钩子更改了该工具调用或同一回复中的先前调用后一次拒绝工具调用，导致 Claude 必须再次发送该调用的问题\n- 修复了权限提示未显示自动模式为何询问文件、Chrome 或工作流程的问题\n- 修复了`SubagentStop`钩子无法阻止通过`SubagentHandback`报告的子代理（最多`CLAUDE_CODE_STOP_HOOK_BLOCK_CAP`次）；`last_assistant_message`现在包含该报告\n- 修复了Bash命令在项目外部的文件夹中结束之后，`FileChanged`钩子不再对其`matcher`文件触发的问题\n- 修复了在 Bedrock、Vertex、Foundry 和网关上的长时间会话中，附件图片和文件被置于较新工具截图之前的问题，以及 Claude 提示您从未附加过被置于前面的图片或 PDF 的问题\n- 修复了在包含大量工具或大型指令文件的会话中，闲置压缩在每次暂停后重复执行，但几乎不释放任何空间的问题\n- 修复了Claude Desktop的代码选项卡和云会话在自动压缩持续失败时不显示任何信息的问题\n- 修复了仅在 HTTP 服务器的通知流中断时，或在等待您回答其问题时，MCP 工具调用因“调用过程中传输中断”或“连接已关闭”而失败的问题\n- 修复了 Claude Code 在重启后无法重新连接到返回“会话 ID 无效”等错误消息的 HTTP MCP 服务器的问题\n- 修复了在 HTTP 服务器拒绝另一个请求的凭据后，MCP 工具调用可能会运行两次的问题\n- 修复了调试日志缺少来自已连接本地 (stdio) MCP 服务器的 stderr 的问题\n- 修复了在所连接的服务器正在运行时工具调用刚刚开始时，MCP 工具列表的更改被遗漏的问题，以及旧的工具列表延迟到达时新工具消失的问题\n- 修复了“停止”无法结束正在等待其服务器重启的 MCP 工具调用的问题，或者在云、SDK 和远程控制会话中，在消息中断轮次后 Bash 命令仍在运行的问题\n- 修复了在为 Git LFS 设置 Git 但缺少 `git-lfs` 时，应用市场和插件安装及更新失败的问题；现在，安装时会显示文件何时以 LFS 指针的形式出现。\n- 修复了在 `/plugin`、`/plugin enable`、`/plugin disable` 或“卸载”后按住 Enter 键时意外安装插件或错误地启用或禁用插件的问题\n- 修复了`claude plugin install --config`在保存新选项值后仅显示“已安装”的问题（anthropics/claude-code#102304）\n- 修复了`claude plugin validate --strict`在`plugin.json`中传递`commands`、`outputStyles`或`workflows`文件的问题，这些文件由于其扩展名而无法加载（anthropics/claude-code#114158）\n- 修复了在启动时按下 Ctrl+C 或在 macOS 上按住该组合键以退出时，有时会在 Claude Code更新您的登录信息时被注销的问题。\n- 修复了在macOS上启动时，当`CLAUDE_CONFIG_DIR`在您的个人设置中被设置时，已保存的登录信息未被选用的问题。\n- 修复了组织迁移至企业版后，Claude Code 在下次 `/login` 之前仍保留在团队套餐中的问题\n- 修复了组织策略和托管设置无法在代理后加载的问题，这些代理会重置使用“Proxy-Connection: close”发送的连接，或者不使用 ALPN\n- 修复了 Bash 命令在以下情况下永远不会运行的问题：当 `~/.bash_profile` 等登录文件使用 `exec` 启动另一个 shell 时，`module load` 和 `spack load` 会因“未找到命令”错误而失败\n- 修复了桌面应用“代码”选项卡中的每个 Bash 命令再次等待 `~/.zprofile` 等缓慢登录文件的问题\n- 修复了当会话的文件夹，或作为`path`指定的网络或WSL文件夹不存在时，Grep和Glob回答“未找到文件”的问题\n- 修复了当Claude将允许或阻止的网站写成URL或以通配符开头（例如`*.example.com`）时，网页搜索失败的问题\n- 修复了WebFetch在网站拒绝连接时未提示已将`http://`地址切换为HTTPS的问题（anthropics/claude-code#100990）\n- 修复了在索引大型仓库时运行`/clear`后`@`找不到文件的问题，以及项目`.claude`中的文件夹出现I/O错误时的问题\n- 修复了后台会话无法编辑没有提交的 Git 仓库中的文件的问题；现在，后台会话将直接编辑文件夹，直到第一次提交为止\n- 修复了当提示以文件路径开头时`ultrathink`被忽略的问题\n- 修复了以下问题：当使用 Ctrl+C 中断时，`claude install` 报告成功（现在退出时返回代码 130）；当捆绑的 ripgrep 失败时，`claude doctor` 报告搜索为正常。\n- 修复了Claude在列出云端计划任务时，前20个之后的任务缺失的问题\n- 修复了从monorepo的根目录启动时，`/run-skill-generator`缺少应用程序的现有运行技能的问题（anthropics/claude-code#81842）\n- 修复了“bash 输出不可用”通知，该通知将每次读取失败归咎于另一个 Claude Code 进程（anthropics/claude-code#89161）\n- 修复了具有`memory`和`isolation: worktree`的子代理在父会话的目录中留下空内存文件夹的问题（anthropics/claude-code#103308）\n- 修复了沙盒的网络提示在排队命令或消息之后，或在队友报告之后（包括有多个网站被阻止时）消失的问题\n- 修复了在显示沙盒提示时，点击被阻止的命令、调整窗口大小或打开后台会话时发生的全屏崩溃问题\n- 修复了“claude agents”将长问题截断为一行的问题，以及后台会话的第二个问题在第一个问题得到回答后消失的问题\n- 修复了针对 Claude 的指令显示在沙盒阻止其网络访问的命令输出中，以及在 Claude 应用中显示在嵌套子代理报告位置的问题\n- 修复了从 Windows 终端启动的 WSL 会话中颜色发白的问题（anthropics/claude-code#96982）\n- 修复了当端口后跟中文、日语或韩语文本时，`http://localhost:3000` 等链接失效的问题，以及 Claude 在 Claude Desktop 中使用 `pbcopy` 复制的非英文文本粘贴时出现乱码的问题\n- 修复了 Vim 模式将拉丁语单词及其旁边的日语、中文或韩语文本视为一个单词的问题（anthropics/claude-code#103206）\n- 修复了`/diff`对Claude创建的每个文件多算一行空行的问题（anthropics/claude-code#93710），并截断了其选项卡中的长仓库名称，使其看起来一样\n- 修复了在 urxvt 中滚动鼠标滚轮后，鼠标移动时全屏模式滚动的问题（anthropics/claude-code#110876），以及全宽工具摘要下方出现空白行的问题（anthropics/claude-code#105395）\n- 修复了`/stats`项目符号与图表颜色不匹配的问题（anthropics/claude-code#85473），以及回复中的内联代码忽略自定义主题的`permission`颜色的问题（anthropics/claude-code#73837）\n- 修复了 VoiceOver 在 macOS 终端的屏幕阅读器模式下跳过一些简短回复的问题\n- 修复了在 macOS 终端的屏幕阅读器模式下，VoiceOver 仅朗读您使用箭头键选中的第一个 `/` 或 `@` 建议的部分内容的问题\n- 修复了在 macOS 终端的屏幕阅读器模式下，按下 Shift+Tab 或批准计划或所有编辑后，VoiceOver 不会说出新权限模式的问题\n- 修复了 Windows 上屏幕阅读器模式下 NVDA 跳过“是/否”问题部分的问题\n- Agent 团队：修复了当 Agent 认领仍处于阻塞状态的任务时，`TaskUpdate` 不发出警告的问题 (anthropics/claude-code#101029)\n- Mods：修复了使用`$.config.set`设置的主题在重启前不生效，且不会显示在下一个`$.config.list()`中的问题（anthropics/claude-code#102379）\n- Mods：修复了在没有钩子可以编辑`structuredContent`、`_meta`和长结果时，`$.mcp.call`会丢失这些内容的问题（anthropics/claude-code#115958）\n- 远程控制：修复了在 Claude 工作时发送到终端会话的 `/usage`、`/goal`、`/rename` 和其他命令仅在轮次结束后才显示其答案的问题\n- 远程控制：修复了在遥测功能关闭（`DISABLE_TELEMETRY` 或 `DO_NOT_TRACK`）时，回复仅在完成时显示，而不是在Claude撰写回复时显示的问题。\n- 远程控制：修复了以下问题：当远程控制在其出现后连接时，或在您退出并恢复会话后仍保持连接时，有关被阻止的站点或命令的提示无法传达至您的其他设备\n- Windows：修复了在慢速 Git 仓库中停止命令后，脚本无法立即移动文件的大多数情况（2.1.348 中的回归）\n- 改进了 Bash 权限提示：对于单独使用相对路径的 `rm -r` 命令（例如 `rm -rf build`），它会显示命令运行所在的文件夹\n- 改进了自动模式阻止命令后的提示：它显示Claude对该命令的描述，并且仅在自动模式给出阻止原因时才会出现\n- 改进的工作流：在云会话和远程控制会话中，工作流可以在重启后自行继续，恢复的工作流不再重新运行已完成但未按顺序运行的代理\n- 改进了 Bedrock、Vertex 和 Foundry 上的自动压缩功能，并且在遥测关闭的情况下：对于代码或非英文文本，自动压缩不再启动过晚，并且 Claude 会立即读取在此期间发送的消息\n- 改进了您在桌面应用中使用的会话中的`claude --resume`：应用对Claude的备注现在为一行，不再显示为您的消息\n- 改进了轮询期间的 CPU 使用率，尤其是在存在多条权限规则的情况下\n- 改进了`/claude-api`技能：C#中托管代理的指南，以及Ruby和Rust中批处理和文件的指南，还有与当前Anthropic SDK兼容并使用其内置助手的代码\n- 更改了包含`ANTHROPIC_AUTH_TOKEN`和自定义`ANTHROPIC_BASE_URL`的请求中的`x-api-key`：只有`ANTHROPIC_API_KEY`、`apiKeyHelper`或自定义标头才会设置它；如果您的代理返回401，请设置其中一项。\n- 更改了自动模式，以便在每个提供商上向 Claude 显示您设置中的阻止规则（`permissions.deny`、`autoMode.soft_deny`、`autoMode.hard_deny`），这样它遇到这些规则的频率就会降低\n- 更改了 MCP 登录方式，不再使用 Claude 提供的链接：在浏览器中完成操作后，Claude Code 会要求您确认，且默认选择“否”；无法提出确认要求的会话将被发送到 `/mcp`。\n- 更改了启动时的文件夹信任对话框，使其仅显示受信任的文件夹或代码仓库、一个警告和一个文档链接，不再显示其规则、钩子和设置文件的列表\n- 将有关沙盒阻止的网站的提示更改为被阻止调用下方的两行短文本；绿色线条表示您允许的网站\n- 将沙盒站点的“始终允许”更改为：一旦您在 `/permissions` 中删除其规则，则立即结束，无需重启，适用于前台会话\n- 将 `/background` 改为在正在运行的沙盒命令将失去网络访问权限时先询问\n- 将 Web 获取更改为显示为单个工具调用，提示下方没有子代理行，也没有单独的“来自 @web-fetch 的消息”行\n- 已将大多数动画更改为在您的 Mac 启用“减少动画”设置时保持静止。要恢复动画，请在`/config`中关闭“减少动画效果”\n- 更改了`/model`等对话框，以便在全屏模式下使转录内容变暗，第三方提供商除外；将`CLAUDE_CODE_DIM_BEHIND_DIALOGS=0`设置为0即可关闭此功能\n- 将不可见字符更改为显示为“U+”代码，复制的文本中包含这些字符，但第三方提供商除外；将“CLAUDE_CODE_SHOW_HIDDEN_CHARACTERS=0”设置为关闭此功能\n- 更改了大多数 claude.ai 账户的桌面通知，以显示会话名称和 Claude 回复的开头；要隐藏这些内容，请在 `/config` 中关闭“在本地通知中显示预览”\n- 更改了用户设置中的 `disableAllHooks`、`disableSkillShellExecution` 和 `\'skipWebFetchPreflight\': false`，使其优先于项目的 `.claude/settings.json`，但不优先于 `settings.local.json`\n- 更改了 `mcp_tool` 钩子，以便在服务器的连接或会话丢失时，在某些情况下阻止其所保护的操作；在钩子上设置 `\'onFailure\': \'continue\'` 以让操作继续进行\n- 已将 Claude Code 改为在网关的托管设置启用 `sandbox.autoAllowBashIfSandboxed` 时请求批准\n- 将“claude plugin disable --all”更改为不影响默认启用的内置插件；如果之前的运行禁用了某个插件，请运行“claude plugin enable cc-plugin-<name> @builtin”\n- 更改了原生安装，自 2027 年 1 月 6 日起，当发布渠道回退到 2.1.353 之前的版本时，将保留其版本；`claude install<version>` 仍会安装该版本\n- 移除了首次切换到自动模式时终端中显示的冗长通知\n- 自托管 Runner：通过 `claude self-hosted-agent-proxy`（公测版，Linux）新增了对自托管环境中的 Claude 标签配置的支持\n- 自托管 Runner：添加了 `--hide-token-from-sandbox`（不适用于 Windows），它为 Bash 沙盒中的命令提供了一个会话令牌的替代项\n- 自托管 Runner：修复了自动模式会话迁移到网关后面的旧模型的问题，该网关对安全检查的响应为 403（2.1.352 中的回归）\n- 自托管 Runner：更改了（破坏性）在没有工作区信任的情况下进行的 Git 读取操作，使其在拆分索引时失败（`git update-index --no-split-index` 可撤消此操作），并拒绝搜索子模块\n- [VSCode] 添加了 `/plugin install <plugin>@<marketplace>` 和 `/plugin install <plugin> --marketplace<source>`，它们将打开该插件的安装步骤\n- [VSCode] 修复了登录过期后，打开的窗口启动 MCP 服务器并每分钟运行一次 SessionStart 钩子的一个问题\n- [VSCode] 修复了 Opus 4.8 之前版本中 Claude 有时会重复编辑的问题，该问题是由于编辑器错误地认为编辑已修复而导致的（2.1.337 中的回归）\n- [VSCode] 修复了在编辑器正忙时，建议编辑中被拒绝的更改被写入文件，而紧随其后的其他更改被接受的问题\n- [VSCode] 修复了以下问题：在较慢的远程连接上，建议的差异似乎会撤消您刚刚接受的编辑；在您使用复选标记接受每项更改后，权限提示仍保持打开状态。\n- [VSCode] 修复了Claude在权限提示中再次尝试删除您已从`rm`命令中移除的文件的问题\n- [VSCode] 修复了 Claude 在无法保存或自动保存功能关闭时，不知道其读取的文件存在未保存更改的问题\n- [VSCode] 修复了手动会话在规划期间或仅包含斜杠命令时以另一种模式重新打开的问题，以及快速按 Shift+Tab 键会更改新会话的启动模式的问题\n- [VSCode] 修复了您从消息框中删除的选定行在重新加载后再次出现的问题，以及当一个钩子阻止另一个钩子时，Claude 已接收的提示再次出现的问题\n- [VSCode] 修复了以下问题：在您从另一个标签页或终端登录后，听写功能仍要求您登录；在您从终端再次登录同一账户后，登录界面仍保持显示\n- [VSCode] 修复了新外观忽略`workbench.colorCustomizations`中的`foreground`和`textPreformat.foreground`的问题（anthropics/claude-code#118110）\n- [VSCode] 将沙盒中有关被阻止网站的问题改为显示在被阻止的命令下方，并提供简短答案，不再显示在消息框上方的卡片中\n- [VSCode] 修改了 Claude 的工具，使其在关闭遥测功能的情况下也能列出您的已打开标签页并读取最近的终端命令，并且第一个工具在 Bedrock、Vertex 和 Foundry 上也能使用\n- [VSCode] 更改了“Anthropic Console”登录方式，在大多数设置中不再创建 API 密钥。要创建 API 密钥，请选择“Anthropic 控制台（API 密钥）”\n- [网页版 Claude Code] 为云环境设置脚本添加了 `with-network-secrets`：将其置于命令之前，即可使用环境的网络密钥，例如用于贵公司自己的注册表\n- [网页版 Claude Code] 修复了一个自动检查问题，该检查经常在 Claude 等待仍在工作的子代理时，指示 Claude 提交并推送\n- [网页版 Claude Code] 改进了计划任务通知：现在，您还可以收到有关运行开始但随后失败（不考虑使用限制）的通知，通常在运行再次成功之前只会通知一次。\n- [Claude Code网页版] 从云会话到仅支持DSA或原始Diffie-Hellman的服务器的已弃用连接：这些连接将于2027年1月4日或之后终止；请在此日期之前更新此类服务器\n- [代码评审] 在代码评审管理员设置中，向成本 CSV 添加了“拉取请求”选项：对于您所选日期内评审的每个拉取请求，都有一行对应，并显示其评审次数和成本\n- [代码评审] 已将代码评审更改为不再查找编译器或类型检查器会发现的错误，因此其评论重点关注代码运行时出现的漏洞',
          'h': '533839ea'
        },
        {
          'version': '2.1.352',
          'title': 'v2.1.352',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17T18:35:15Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.352',
          'body': '## 有哪些变化\n\n- 新增了`/code-review --stack`，用于在一次运行中审核一个分支及其堆叠的分支，并将结果按分支分组。使用`--comment`时，每个检测结果都会进入其所在分支的拉取请求\n- 在设置文件中添加了对MCP工具的一个参数的拒绝和询问规则的支持，例如`mcp__github__create_pull_request(repo:acme*)`\n- 新增了`pluginRedirects`托管设置：组织可以将用户从插件迁移到其所管理的应用商店中的经过审核的副本，同时保留其启用状态和非机密选项\n- 为会话的仓库（例如使用 `/add-dir` 添加的仓库）添加了 `/diff` 选项卡，并为在包含多个仓库的文件夹中启动的会话添加了 `/diff` 支持\n- 添加了`sandbox.network.allowLocalPorts`，以便让 macOS 上的沙盒命令连接到特定的本地主机端口\n- 为 Google Cloud 上的 Claude 模型（由 Anthropic 管理）添加了快速模式（`/fast`），但 Claude Desktop 除外；该模式适用于 Opus 5.5 和最新的 Fable；如果被拒绝，则会回退到标准速度\n- 添加了 `OTEL_LOG_TOOL_NAMES`，以便在 OpenTelemetry 的工具、`skill_activated` 和 `plugin_loaded` 事件中记录 MCP、技能和插件的名称，但不记录工具输入\n- 将 Rust 添加到 `/claude-api` 技能中：在 Rust 项目中，Claude 现在使用 Anthropic Rust SDK，而不是建议使用 cURL\n- 当 `CLAUDE_CONFIG_DIR` 以 `~` 开头时，在启动时添加了警告：它不会被展开，因此每个项目都有自己的配置文件夹\n- 当 macOS 的文件监视服务使用过多内存，或者您的 shell 即使没有启动文件也启动缓慢时，为 `/doctor` 和 `claude doctor` 添加了警告。\n- 修复了在 Chrome 中使用 Claude 时，当您在 `/compact` 后请求另一个网站时，Claude 比以前更频繁地替换您正在填写的页面的问题（2.1.349 中的回归）\n- 修复了在作为 Git 仓库的主文件夹下每次都询问 Git 命令的问题：提示现在会提供一个命令，让您信任该仓库并结束询问（2.1.349 中的回归）\n- 修复了当 `CLAUDE_CODE_SHELL` 是启动纯 `sh` 的包装脚本时，Bash 输出中出现 `builtin: not found` 行的问题（2.1.348 中的回归）\n- 修复了设置Shell变量的Bash命令（例如`X=1; ls`）在会话初期短暂请求权限（或被`-p`拒绝）的问题（2.1.333中的回归）\n- 修复了 npm 更新将正常运行的 Claude Code 替换为下载中断时无法启动的版本的问题\n- 修复了无界面、SDK 和云会话在恢复时丢失先前对话的问题，例如在空消息或后台作业报告之后。\n- 修复了在 Claude 工作时，在输入`/clear`后发送消息时消息丢失的问题\n- 修复了在命令或编辑开始后按下 Esc 键时，Claude 被告知命令或编辑被拒绝的问题，这可能导致它重复执行工作\n- 修复了工作流代理在使用限制重置后或在您恢复工作流时从头开始的问题；现在，它们可以从停止的地方继续。\n- 修复了`claude -p`结果仅包含Claude答案的最后一部分，或者当回复以思考结束时没有任何内容的问题（anthropics/claude-code#117290、anthropics/claude-code#117229）\n- 修复了移除工作树时会删除其中挂载的磁盘或文件夹的文件的问题（Linux 和 WSL）\n- 修复了`claude purge`在清除`my-app`时会删除路径相似的另一个项目（如`my_app`）的会话的问题；两者共享的任何内存仍会被删除\n- 修复了使用“←”、“/background”或退出对话框将会话移至后台时，丢失从未保存到磁盘的对话的问题；现在，会话将保持打开状态，并说明原因。\n- 修复了使用`claude --bg --resume<id>`创建的后台副本在第一次轮次之前重启时丢失对话的问题\n- 修复了一条非常长的消息导致在 Bedrock、Vertex、Foundry 和网关上，以及在遥测关闭的情况下，所有后续消息均因“提示过长”而失败的问题\n- 修复了非常长的会话的记录以 GB 为单位增长，并且恢复速度缓慢的问题，因为每次压缩都会另行保存一份所有工具调用的列表\n- 修复了 Claude Desktop 会话覆盖 `~/.claude.json` 中已登录账户的问题，该问题可能导致同一台机器上的终端或 VS Code 会话切换到其他账户或组织\n- 修复了在您的登录正在续期时，另一个程序启动 Claude Code 并在其给出第一个答案后立即停止，导致您被注销的问题\n- 修复了以下问题：从 claude.ai 同步的技能在另一个会话续订登录后出现“未知技能”错误，以及在登录了两个账户或组织的计算机上同步的插件消失。\n- 修复了 claude.ai 连接器在您在 claude.ai 上再次登录后，在新会话中仍显示为需要身份验证的问题\n- 修复了当控制台密钥或`ant auth login`配置文件也已保存时，过期的 claude.ai 登录显示“此会话属于其他账户”的问题\n- 修复了已终止的订阅被报告为“您的组织已禁用 Claude 订阅访问权限”的问题，或通过 `/model` 被报告为“当前不允许 OAuth 身份验证”的原始错误的问题\n- 修复了一些订阅登录显示为“Claude API”的问题，以及将支出限额或使用额度设置问题归咎于您所在组织的消息（实际上是您自己的设置）\n- 修复了 Claude 应用网关会话默认使用 Opus 4.7 和 Sonnet 4.6，而不是网关提供的最新版 Opus 和 Sonnet 的问题\n- 修复了当`ANTHROPIC_BASE_URL`网关拒绝最新模型时，默认模型、`opus`和`sonnet`模型每次轮询都失败的问题；现在轮询将切换到上一个模型\n- 修复了当代理的`model: opus`（或其他系列）不可用时，`claude --agent`在Claude API、Bedrock、Vertex和Foundry上失败的问题；现在它会降级到较旧的模型\n- 修复了工具调用失败的问题，该问题是由于网关一次性发送调用的全部输入（而非分批发送）时缺少参数所致（anthropics/claude-code#117301）\n- 修复了以下问题：当在允许“思考”的模型上禁用“思考”时，`CLAUDE_CODE_EXTRA_BODY` 会导致所有提示失败；在拒绝“思考”的模型上，WebFetch 和提示钩子也会失败（anthropics/claude-code#99832）\n- 修复了桌面应用、VS Code、`claude -p` 和 SDK 中的后台子代理在命令或 Monitor 结束后不恢复，直到主对话的第一轮结束才恢复的问题\n- 修复了子代理在 Claude 停止它后拒绝继续的问题，原因是它被告知您拒绝了它的命令\n- 修复了以下问题：由已停止的子代理启动的程序仍保持运行状态，以及在 Bedrock、Vertex 和 Foundry 上或在遥测功能关闭的情况下，子代理的结果在另一个代理向其发送消息后丢失\n- 修复了已停止的队友仍在其队列中运行工具调用的问题\n- 修复了在后台代理运行时，您回答了 Claude 的问题后，会话仍显示为需要输入的问题\n- 修复了云会话在您按下“停止”后立即自行开始一轮的问题，该问题是由于有通知正在等待；现在，通知将在您的下一轮后读取。\n- 修复了在`/remote-control`对话框打开时远程控制消息未得到回复的问题，以及在Claude切换到子文件夹后，Claude回复中的文件链接无法通过远程控制打开的问题\n- 修复了 Claude 为自己安排的唤醒任务经常以无人启动的 `/loop` 形式运行的问题\n- 修复了`/goal`超过回合限制（例如“或在20回合后停止”）或未达到回合限制就停止的问题\n- 修复了计划模式在Claude未将计划保存到其文件时要求您批准空白计划的问题，以及在您批准计划时粘贴到批准提示中的图片丢失的问题\n- 修复了使用“清除上下文”批准的计划在未告知Claude其工作目录、模型、工具、代理和技能的情况下开始的问题\n- 修复了在`/goal`、`!`命令或MCP提示后第一轮对话在没有计划模式指令的情况下开始的问题\n- 修复了`/compact`和自动压缩在经典渲染器中擦除屏幕上消息的问题；现在，它们将保留在滚动历史记录中，但屏幕阅读器模式除外\n- 修复了在 macOS 和 Linux 上编辑文件后或滚动离开后再滚动回来时，全屏模式下的加载指示器和已用时间冻结的问题\n- 修复了在输入包含重音符号、日语、中文、韩语或西里尔字母的命令或技能名称时“/”菜单关闭的问题\n- 修复了在 tmux 3.7 中，某些表情符号后字母丢失，以及后台会话在每次小改动时都会重绘整个窗格的问题。\n- 修复了在设置 mise 后，执行 `source ~/.zshrc` 或 `source ~/.bashrc` 时，未知命令错误循环重复的问题。\n- 修复了 macOS 上 Grep 在文件夹中的文件仅在线存储时重复已完成的搜索，有时还会丢失匹配项的问题\n- 修复了当托管设置中的“PreToolUse”钩子返回包含工具所没有的字段的“updatedInput”时，内置工具调用被拒绝的问题\n- 修复了由服务器托管设置启用的插件在 VS Code 和桌面应用中加载时，若这些设置未被缓存，则无法加载其 MCP 服务器、技能或代理的问题。\n- 修复了在没有缓存托管设置的情况下启动的会话中，服务器托管的 `autoCompactWindow` 被忽略的问题；正在运行的会话现在也会遵循托管窗口的更改\n- 修复了`/reload-plugins`无法重启启动失败的插件本地 MCP 服务器，以及鼠标点击无法在插件的输入字段中移动光标的问题（anthropics/claude-code#116701）\n- 修复了当`--settings`启用沙盒时`/sandbox exclude`被拒绝的问题（anthropics/claude-code#98592），以及当macOS沙盒阻止Keychain时`claude doctor`不输出任何内容的问题\n- 修复了当您发来新消息打断 Claude 时，Claude 会重复执行连接器的操作（例如发送电子邮件）的问题\n- 修复了在通过`CLAUDE_CODE_DISABLE_AUTO_MEMORY`或`--safe-mode`关闭自动记忆的情况下恢复对话时，Claude仍会保存记忆的问题\n- 修复了在 Opus 5.5 及更高版本中，当您对危险的 `rm` 命令回答“否”，或在重复阻止后对自动模式的提示回答“否”时，Claude 看不到命令被标记的原因的问题\n- 修复了当用户消息的`content`为空且该消息紧跟在回复之后时，`claude -p --input-format stream-json`报错“此模型不支持助手消息预填充”的问题\n- 修复了`claude setup-token`在窄终端中打印其令牌时带有换行符的问题，该问题导致复制的令牌无法登录\n- Windows：修复了当防病毒软件、备份软件或同步软件短暂锁定记录文件时，对话历史记录丢失消息的问题\n- Windows：修复了在 Monitor 或 `npm run` 停止后仍继续运行的程序，例如 `tail`、`grep` 和开发服务器\n- Windows：修复了在工作目录下的文件夹中搜索时，Glob 和 Grep 对“src/*.ts”等模式找不到任何结果的问题\n- Windows：修复了在打开后台会话后，每行向左偏移一列，直到窗口大小被调整的问题\n- 提高了在最新 macOS 版本上的可靠性，在这些版本中，将文本粘贴到终端中可能会导致系统结束会话\n- 改进了 Claude 应用网关背后的`/model`：现在会显示网关提供的 Opus、Sonnet 和 Haiku 版本\n- 改进了`/mcp`，可列出项目中待批准或已被拒绝的`.mcp.json`服务器，并说明对每个服务器应采取的措施\n- 改进了 Bedrock、Vertex、Foundry 和网关上的自动模式：子代理操作的安全检查现在会读取您的近期消息\n- 改进了 macOS 和 Linux 沙盒中 Node 的 `fetch` 和 `https`：当它们无法访问允许的主机时，会指示 Claude 使用 `NODE_USE_ENV_PROXY=1` 重试，沙盒自动允许功能现在接受此设置\n- Windows：通过重用一个搜索进程（包括在 Bedrock、Vertex 和 Foundry 上），提高了 Grep 和 Glob 的速度；要退出此功能，请在 `PATH` 上使用 `rg` 将 `USE_BUILTIN_RIPGREP` 设置为 `0`\n- 更新了 Claude 应用网关默认值：要继续使用旧版 Opus 或 Sonnet，请设置 `ANTHROPIC_DEFAULT_OPUS_MODEL` 或 `ANTHROPIC_DEFAULT_SONNET_MODEL`\n- 在 Opus 5.5 和低于最大精度的 Fable 上，更改了 `claude -p` 和 VS Code 中的 `/code-review`，以查找遗漏的漏洞并隐藏次要发现；`--include-nits` 或 `--include-pre-existing` 可显示这些内容。\n- 更改了自动模式，以阻止安全检查标记的递归删除，即使有询问规则涵盖该操作（在这种情况下，您可以允许被阻止的命令）；一旦您允许重试，就会打开该规则的提示。\n- 将 Terminal.app、Ghostty 和 Rex 中的全屏滚动加速默认设置为关闭；将 `wheelScrollAccelerationEnabled` 设置为 `true` 以重新启用\n- 已更改超过一分钟的命令，以便在子代理有消息时、在 Bedrock、Vertex 和 Foundry 上，或在遥测关闭的情况下（不在 `claude -p` 中或在自托管 Runner 上）移至后台\n- 更改了`PostToolUse`钩子，以便对于以这种方式移动的命令，显示空成功，且无输出；`CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1`可避免这种情况，但会关闭所有后台任务\n- 已更改具有自定义证书或 TLS 设置的 Pro、Max 和 Ultra 会话：某些模型请求现在使用 `/v1/messages/` 下的路径。代理规则应与 `/v1/messages` 前缀匹配\n- 即将变更（2027 年 1 月 5 日或之后）：所有位于代理或自定义 CA 后面的付费订阅都将向 `/v1/messages/` 下的路径发送一些请求。代理规则应与 `/v1/messages` 前缀匹配\n- 更改了对来自 MCP 服务器的事件的订阅，使其在远程控制、VS Code 和 Claude Desktop 会话中不再在 30 分钟后结束\n- 将`claude remote-control`和`claude ultrareview`中的文件夹信任问题更改为以“否”开头的菜单\n- 将`claude plugin list --json`更改为显示插件的`.mcpb`或`.dxt`服务器的`${user_config.*}`占位符，与其他插件服务器的显示方式相同\n- 将 Artifact 工具的页面和文件发布上限从 23 MiB 提高至 32 MiB\n- 将第三方提供商的 Claude Desktop 的“Claude”选项卡中的自动压缩更改为 Sonnet 5.5 和 Haiku 5.5 上的 500K 窗口（原为 1M）；管理员可以设置 `autoCompactWindow` 来更改此值\n- 移除了针对 MCP 服务器的实验性 `CLAUDE_CODE_ENABLE_XAA` 登录方式（`claude mcp xaa`、`--xaa`、`oauth.xaa`、`xaaIdp`）；这些服务器现在在 `/mcp` 中使用常规 OAuth 登录方式\n- 自托管 Runner：针对以下情况添加了日志警告：`managed-mcp.json` 损坏、托管设置无效、`settings.json` 中的 `mcpServers`（在此处被忽略），以及主机的 MCP 服务器出现故障或需要登录\n- 自托管 Runner：已更改（破坏性）日志文本，因此请更新您的警报。“可能已断开”和“未到达子级”已不再使用；请查找包含“未送达”或“从未确认”的“警告”行。\n- 自托管 Runner：更改（破坏性）了具有工作区信任的 `EnterWorktree`，以拒绝会话未开始时使用的子模块或仓库；请使用 `cd`，或<path>在包装器中添加 `--add-dir `\n- [VSCode] 在登录过期前最后 3 天添加了警告，其中包含用于重新登录的链接\n- [VSCode] 修复了在更改包含方向标记（如希伯来语或阿拉伯语）的文本的建议编辑后出现的“未找到字符串”问题（2.1.349 中的回归）\n- [VSCode] 修复了在另一个会话中选择了其他模式后，重新加载或重新打开时会话退出手动模式的问题\n- [VSCode] 修复了在建议编辑的残留选项卡（例如从“搜索”中打开的选项卡）中输入的代码在保存时丢失的问题；该选项卡现在为只读。\n- [VSCode] 修复了当您点击 Claude Code 的终端选项卡，然后关闭差异选项卡并选择“保存”时，建议的编辑被拒绝且您对其所做的更改丢失的问题\n- [VSCode] 修复了在 Claude Code 启动时窗口重新加载导致某些提示丢失的问题，以及“已停止响应”通知隐藏未发送文本的问题\n- [VSCode] 修复了在窗口重新加载后，达到使用限制而停止的聊天自行开始新一轮对话的问题\n- [VSCode] 修复了在安装某些其他扩展时，聊天无法启动并显示“toUpperCase 不是函数”的问题（anthropics/claude-code#116393）\n- [VSCode] 修复了在远程窗口最小化后出现的“差异未加载”错误警告，以及工具调用时的错误插件警告\n- [Claude Code网页版] 当您为云会话选择的GitHub仓库是您的GitHub账户可能无法访问或推送的仓库时，会显示一条警告。\n- [网页版 Claude Code] 在云会话设置的 GitHub 步骤中添加了“暂时跳过”按钮，适用于部分团队版和企业版成员。此前，这些成员如果不关联 GitHub 就无法继续操作。\n- [网页版 Claude Code] 修复了编辑消息、回溯和侧边聊天在闲置时停止的云会话中经常失败的问题；现在，这些功能通常会重新启动会话。\n- [网页版 Claude Code] 修复了当首次克隆中断时，一些云会话在启动时缺少仓库的问题；现在，会话通常会再次克隆这些仓库。\n- [Claude Code网页版] 修复了MCP服务器的表单（该表单会要求您输入内容）在您重新加载云会话页面时消失，或者在您打开会话时该会话处于等待状态而导致表单不显示的问题\n- [网页版 Claude Code] 修复了在 Claude 等待其在后台启动的构建或测试运行时，一些云会话在侧边栏中显示为闲置状态的问题\n- [网页版 Claude Code] 更改了模型已被贵组织禁用的计划任务：例如，Sonnet 任务现在通常会在最新允许的 Sonnet 模型上运行，而不是切换到 Opus 模型\n- [Claude 标签] 在 Slack 中添加了工作量控制功能：使用 `!effort` 和一个级别（例如 `!effort xhigh`）来提及 Claude，即可设置它在该线程中的工作量。\n- [Claude 标签] 在访问捆绑包中为允许的域添加了路径模式，因此管理员可以仅允许域上的某些路径\n- [代码评审] 修复了当 Claude 未收到新拉取请求已打开的通知时，这些请求永远不会得到评审的问题；现在，添加标签、指定评审人或在提交后不久进行编辑，即可启动评审。',
          'h': 'ee220714'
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
      'lastOkAt': '2026-12-20 20:43',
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
          'version': '2.6.5',
          'title': 'v2.6.5',
          'date': '2026-12-19',
          'dateRaw': '2026-12-19T21:22:27Z',
          'tags': [
            'Highlights',
            'Core',
            'Improvements',
            'Bug fixes',
            'TUI',
            'Desktop'
          ],
          'url': 'https://github.com/anomalyco/opencode/releases/tag/v2.6.5',
          'body': '### Highlights\n\n- **Configurable Prompt Shortcuts**: In **Settings › Shortcuts › Prompt**, you can rebind all five send and newline actions, including using `Mod+Enter` to send and `Enter` for a newline. ([#73023](https://github.com/anomalyco/opencode/pull/73023))\n- **Project Sidebar Actions**: Hover a project group’s header to start a session in that project, or right-click it for bulk actions such as marking sessions read, hiding them, or closing tabs. ([#72958](https://github.com/anomalyco/opencode/pull/72958))\n- **Full-Width File Previews**: Use the new **Full width** toolbar button in rendered Markdown and HTML previews to fill the file panel; your choice persists across restarts. ([#72826](https://github.com/anomalyco/opencode/pull/72826))\n- **Gemini Helium by Default**: New Google AI plan sessions and native TUI sign-ins now select Gemini Helium at `high` effort by default, while preserving your configured default. ([#73058](https://github.com/anomalyco/opencode/pull/73058))\n\n### Core\n\n#### Improvements\n\n- Made Gemini Helium the default Google AI plan model while retaining Hydrogen and the other supported models. ([#73058](https://github.com/anomalyco/opencode/pull/73058))\n- Continue model execution after an empty stop response instead of prematurely ending the session. ([#73539](https://github.com/anomalyco/opencode/pull/73539))\n- Made Code Mode `llm()` calls stateless so they no longer create temporary session history, while still recording usage against the parent session. ([#73209](https://github.com/anomalyco/opencode/pull/73209))\n\n#### Bug fixes\n\n- Publish the first streamed model delta immediately instead of waiting for another event. ([#72486](https://github.com/anomalyco/opencode/pull/72486))\n- Accept bare tool names from Claude Agent integrations. ([#73106](https://github.com/anomalyco/opencode/pull/73106))\n- Send configured MCP headers during same-origin OAuth requests. ([#72662](https://github.com/anomalyco/opencode/pull/72662))\n- Avoid activating idle locations merely to list pending permissions. ([#72908](https://github.com/anomalyco/opencode/pull/72908))\n\n### TUI\n\n#### Improvements\n\n- Select Gemini Helium at `high` effort after signing into a Google AI plan. ([#73079](https://github.com/anomalyco/opencode/pull/73079))\n- Added cache telemetry to the native TUI and Mini views. ([#71897](https://github.com/anomalyco/opencode/pull/71897))\n\n#### Bug fixes\n\n- Open the current session timeline immediately while older prompts load, and show a delayed loading overlay while `--continue` resolves. ([#71471](https://github.com/anomalyco/opencode/pull/71471), [#71459](https://github.com/anomalyco/opencode/pull/71459))\n- Complete nested files correctly in configured prompt references. ([#71427](https://github.com/anomalyco/opencode/pull/71427))\n- Skip empty permission and form writes while synchronizing a session family. ([#72910](https://github.com/anomalyco/opencode/pull/72910))\n\n### Desktop\n\n#### Improvements\n\n- Added configurable send, alternate-send, queue-first, send-in-place, and newline shortcuts under **Settings › Shortcuts › Prompt**. ([#73023](https://github.com/anomalyco/opencode/pull/73023))\n- Added new-session and bulk-action menus to project group headers. ([#72958](https://github.com/anomalyco/opencode/pull/72958))\n- Added a persistent **Full width** toggle to rendered Markdown and HTML file previews. ([#72826](https://github.com/anomalyco/opencode/pull/72826))\n- Reworked the sidebar around a permanent **Sessions** header, optional session counts, project grouping for Recent sessions, and a bottom **Hidden** section. ([#72954](https://github.com/anomalyco/opencode/pull/72954), [#72957](https://github.com/anomalyco/opencode/pull/72957), [#73373](https://github.com/anomalyco/opencode/pull/73373), [#73477](https://github.com/anomalyco/opencode/pull/73477))\n- Added **Pin** to the session header menu, session renaming and pinned sessions in narrow layouts, and drag reordering for pinned chats. ([#72819](https://github.com/anomalyco/opencode/pull/72819), [#72851](https://github.com/anomalyco/opencode/pull/72851), [#72854](https://github.com/anomalyco/opencode/pull/72854), [#73334](https://github.com/anomalyco/opencode/pull/73334))\n- Added Kabyle (Taqbaylit) to the language picker. ([#72821](https://github.com/anomalyco/opencode/pull/72821))\n- Added **File › Quit** and `Ctrl+Q` on Linux. ([#73501](https://github.com/anomalyco/opencode/pull/73501))\n- Added native MP4 recording support to `rune-drive`. ([#73078](https://github.com/anomalyco/opencode/pull/73078))\n- Improved responsiveness across large timelines, file search, browser history, model pickers, sidebar navigation, tab switching, plugin startup, and browser rendering.\n\n#### Bug fixes\n\n- Fixed shortcut overrides across the composer, terminal, menus, browser pane, and settings search; also preserved Return and IME behavior and prevented printable shortcuts from firing while typing. Thanks [@CasualDeveloper](https://github.com/CasualDeveloper) for the Return/IME fix. ([#73015](https://github.com/anomalyco/opencode/pull/73015), [#55313](https://github.com/anomalyco/opencode/pull/55313), [#72830](https://github.com/anomalyco/opencode/pull/72830))\n- Fixed pasted images for non-vision models, failed slash-command draft preservation, queued question handlers, timeline pinning during composer edits, and macOS text replacements. ([#72907](https://github.com/anomalyco/opencode/pull/72907), [#73257](https://github.com/anomalyco/opencode/pull/73257), [#72865](https://github.com/anomalyco/opencode/pull/72865), [#72967](https://github.com/anomalyco/opencode/pull/72967), [#73085](https://github.com/anomalyco/opencode/pull/73085))\n- Fixed WSL launching a second sidecar, sidecar plugin discovery outside active locations, and cold-start GUI plugin synchronization races. ([#73537](https://github.com/anomalyco/opencode/pull/73537), [#73328](https://github.com/anomalyco/opencode/pull/73328), [#73592](https://github.com/anomalyco/opencode/pull/73592))\n- Fixed file trees disappearing after many handle allocations or location shutdowns, binary preview downloads, preview reload position, and scroll position after closing search. ([#73371](https://github.com/anomalyco/opencode/pull/73371), [#73394](https://github.com/anomalyco/opencode/pull/73394), [#73133](https://github.com/anomalyco/opencode/pull/73133), [#73441](https://github.com/anomalyco/opencode/pull/73441), [#73491](https://github.com/anomalyco/opencode/pull/73491))\n- Fixed browser file URLs containing percent-encoded UTF-8, browser reloads, resumed RPC attachment, pinch zoom, right-click dragging, Linux browser pumping, and macOS select popups. ([#73582](https://github.com/anomalyco/opencode/pull/73582), [#73437](https://github.com/anomalyco/opencode/pull/73437), [#73316](https://github.com/anomalyco/opencode/pull/73316), [#72861](https://github.com/anomalyco/opencode/pull/72861), [#73234](https://github.com/anomalyco/opencode/pull/73234), [#73065](https://github.com/anomalyco/opencode/pull/73065), [#72911](https://github.com/anomalyco/opencode/pull/72911))\n- Fixed hidden-session search and resurfacing, project ordering and matching, draft grouping, new-session running status, and Home behavior after closing all tabs. ([#73528](https://github.com/anomalyco/opencode/pull/73528), [#72906](https://github.com/anomalyco/opencode/pull/72906), [#72964](https://github.com/anomalyco/opencode/pull/72964), [#73497](https://github.com/anomalyco/opencode/pull/73497), [#73001](https://github.com/anomalyco/opencode/pull/73001), [#73352](https://github.com/anomalyco/opencode/pull/73352), [#73393](https://github.com/anomalyco/opencode/pull/73393))\n- Fixed model picker scrolling on mobile, free-model search, effort ordering, and keyboard navigation. ([#72989](https://github.com/anomalyco/opencode/pull/72989), [#73218](https://github.com/anomalyco/opencode/pull/73218), [#73468](https://github.com/anomalyco/opencode/pull/73468), [#72985](https://github.com/anomalyco/opencode/pull/72985), [#73323](https://github.com/anomalyco/opencode/pull/73323))\n- Fixed Chinese regional font shaping, custom and plugin theme token resolution, Windows touch-keyboard layout, and narrow drawers on short viewports. ([#73476](https://github.com/anomalyco/opencode/pull/73476), [#73479](https://github.com/anomalyco/opencode/pull/73479), [#73037](https://github.com/anomalyco/opencode/pull/73037), [#72997](https://github.com/anomalyco/opencode/pull/72997), [#73590](https://github.com/anomalyco/opencode/pull/73590))\n- Improved accessibility for timeline headings and diffs, message navigation, permissions, browser dialogs, docks, code and diff viewers, tabs, notices, shortcuts, and terminal search. ([#72806](https://github.com/anomalyco/opencode/pull/72806), [#72832](https://github.com/anomalyco/opencode/pull/72832), [#73285](https://github.com/anomalyco/opencode/pull/73285), [#73289](https://github.com/anomalyco/opencode/pull/73289), [#73311](https://github.com/anomalyco/opencode/pull/73311), [#73320](https://github.com/anomalyco/opencode/pull/73320), [#73322](https://github.com/anomalyco/opencode/pull/73322))\n\n### Extensions\n\n#### Bug fixes\n\n- `Composer.IsEmpty()` now treats files that are still loading or uploading as attachments. ([#72827](https://github.com/anomalyco/opencode/pull/72827))'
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
      'lastOkAt': '2026-12-20 20:43',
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
      'lastOkAt': '2026-12-20 20:43',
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
      'lastOkAt': '2026-12-20 20:43',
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
      'lastOkAt': '2026-12-20 20:43',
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
      'lastOkAt': '2026-12-20 20:43',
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
      'lastOkAt': '2026-12-20 20:43',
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
