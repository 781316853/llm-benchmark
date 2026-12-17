// 注:本文件供页面加载,由 scripts/lib/changelog.js 每次抓取后自动派生,请勿手改。
// 每个工具只保留最近 2 条(页面显示上限)+ entryCount(全量条数);
// 全量历史见同目录 changelog.js(抓取端合并基线,页面不加载)。
window.CHANGELOG = {
  'updated': '2026-12-17',
  'refreshedAt': '2026-12-18 00:46',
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
      'lastOkAt': '2026-12-18 00:46',
      'entryCount': 139,
      'entries': [
        {
          'version': '0.179.0-alpha.5.1',
          'title': '0.179.0-alpha.5.1',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17T02:10:05Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.1',
          'body': '0.179.0-alpha.5.1 版本',
          'h': '151723b9'
        },
        {
          'version': '0.178.0',
          'title': '0.178.0',
          'date': '2026-12-15',
          'dateRaw': '2026-12-15T22:15:36Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.178.0',
          'body': '新功能\n- 对于未配置模型的符合条件的个人和企业账户，新聊天默认使用 GPT-6.3 Astra。在此会话中选择“试用”即可切换，而无需更改您保存的默认设置。（ #67276 、#67370 、#67380 ）\n- 在受支持的聊天中，单独运行 /goal ，然后发送您的任务。使用 /persistent 切换持久模式，使用 Tab 键引导当前回合，即使在休眠状态下也可以。（ #67312 、#67313 、#67314 、#67315 ）\n- Windows 用户现在可以通过实验性的 /agents 集成打开云端聊天。在云端聊天中，键入 $ 可选择已上传的技能、内置的 ChatGPT 技能或来自已安装插件的技能。（ #66826 、 #66867 、 #66941 、 #67294 ）\n- 在本地聊天中，无需启用实验性设置或重启 Codex，即可从 /statusline 中选择自定义 MCP 页脚。（ #66774 ）\n- /status 显示受支持的提供商和网关的月度支出。Codex 会在您达到支出限额的 70% 和 85% 时发出警告。（ #66752 、#66772 、#66783 ）\n- codex exec --json 报告之前缺少的工具调用、钩子提示和子代理活动。它还会对警告进行标记，以便脚本能够将它们与错误区分开来。（ #66906 ）\n错误修复\n- 切换、恢复或分叉聊天会保留每个聊天的权限和工作区文件夹。如果 Codex 在重新连接后无法确认权限更改，则会保留排队的提示。（ #67507 、#67508 、#67511 、#67512 、#67519 ）\n- codex exec resume和codex exec fork会保留已保存的模型、提供商和推理工作量，除非被覆盖。两者现在都会将管道输入附加到显式提示中。( #66960 、 #67523 )\n- codex exec 会等待活动目标的后续回合，然后再返回最终答案。( #66928 )\n- 重新连接到云端可恢复错过的回复，并使您的草稿保持可编辑状态。当 Codex 无法判断消息是否已送达时，它会保留消息以供审核。( #67295 、 #67361 )\n- 当可写文件夹重叠时，Linux 和 macOS 沙盒会将受保护的工作区元数据保持为只读。( #66733 、 #67048 、 #67096 )\n- 在Unix上，Codex现在会在关机期间或启动失败后停止本地MCP服务器留下的子进程。( #66779 )\n文档\n- 自定义状态行指南介绍了如何检查Codex客户端支持哪些UI元素，以及如何处理旧版客户端。（ #66773 ）\n- 应用服务器参考介绍了在阅读聊天历史记录时如何按需加载图像和工具输出。（ #66785 、#67260 ）\n杂项\n- Linux x86-64 musl 构建现可在缺少 AVX 或 BMI2 的较旧 CPU 上运行。（ #66998 ）\n- 现在，exec 服务器默认情况下每个连接最多可同时处理 32 个请求。文件更改和对每个进程的标准输入的写入仍按顺序运行。（ #66666 、#67159 、#67263 ）\n变更日志\n完整变更日志：rust-v0.177.0...rust-v0.178.0\n- #66606 在托管轮转交接期间保留代理消息 @jif-oai\n- #66608 将 aws-config 升级到 1.8.13 @andy-tang-oai\n- #66615 使 exec-server 文件打开操作安全，以便取消 @anp-oai\n- #66620 将MCP工具调用事件助手与资源操作共享 @jif-oai\n- #66624 使 Guardian 检查点恢复预期明确 @jif-oai\n- #66626 处理网络批准及其遥测结果 @jif-oai\n- #66630 合并 view_image 详细信息和解析测试 @jif-oai\n- #66631 在线程轮次元数据中显示生成的图像 @btraut-openai\n- #66635 在上下文用户消息中整合旧版警告检测 @jif-oai\n- #66636 在对话历史记录中集中处理工具调用和输出匹配 @jif-oai\n- #66637 使用信号量将会话网络批准序列化 @jif-oai\n- #66638 过滤工具调用元数据时避免不必要的克隆 @jif-oai\n- #66639 一次性规范化不支持的图像和音频 @jif-oai\n- #66640 确保 TUI 提示文本在有色背景上仍清晰可读 @fcoury-oai\n- #66644 按所选视图的后端路由 TUI 对话 @bc-openai\n- #66647 测试网络批准读取是否等待会话策略提交 @jif-oai\n- #66650 为 Guardian 探针比较添加指标 @jif-oai\n- #66651 稳定安全缓冲重试确认快照 @jif-oai\n- #66656 在回合元数据中汇总中间活动 @btraut-openai\n- #66664 在 exec-server 写入和复制中拒绝 FIFO 目标 @jif-oai\n- #66666 在 exec-server 中保留文件系统变更顺序 @jif-oai\n- #66668 避免在统一执行中复制命令输出 @jif-oai\n- #66669 在多代理工具之间共享 JSON 输出处理 @jif-oai\n- #66672 刷新回合差异时减少路径处理 @jif-oai\n- #66675 在 Codex 升级过程中固定 Linux 沙盒帮助程序 @iceweasel-oai\n- #66676 发生错误后，继续清理过期的帮助程序目录 @chess-oai\n- #66678 在线程轮转元数据中显示子代理活动 @btraut-openai\n- #66685 在同步审核和异步评分之间共享 Guardian 弹性限制 @ioanbudea-OAI\n- #66686 在基线仓库中忽略 Git 替换引用 @andy-tang-oai\n- #66689 在启动时恢复被拒绝的配置服务器 OAuth 授权 @vishnu-oai\n- #66691 将未收集的代码模式单元格报告为不可用 @euroelessar\n- #66692 将网页搜索详情归入每个项目的单次元数据记录 @btraut-openai\n- #66693 在冷恢复时使用基本 WebSocket 预热 @bkotsopoulos\n- #66696 将 macOS 版本签名和验证提取到复合操作中 @tarunoai\n- #66699 在TUI树布局中缓存固有高度测量值 @joesavona\n- #66700 从 MCP 绑定捕获中移除 JSON 大小遥测数据 @dkovalenko-oai\n- #66701 当线程无法使用 Search MCP 时，回退到原生网页搜索 @willson-oai\n- #66702 允许通过本地应用网关搜索 MCP @willson-oai\n- #66707 更新 Windows CI 设置和文件系统回归测试 @chess-oai\n- #66710 在活动的 MCP 调用期间采用应用工具目录更新 @fahad-OAI\n- #66713 重试瞬态 WinGet fork 同步失败 @imac-oai\n- #66714 第一次提交后关闭 TUI 入门提示 @imac-oai\n- #66721 通过命令身份验证的模型提供商支持Daybreak @pash-openai\n- #66723 将命令/执行工作区的写入范围限定为所选项目 @dkovalenko-oai\n- #66724 提取请求准备助手并添加预热测试控件 @bkotsopoulos\n- #66725 将选择加入的工作空间根目录添加到钩子输入 @Aismit\n- #66731 在客户端断开连接时取消一次性模糊文件搜索 @chess-oai\n- #66732 将回合和工具调用 ID 传递给时间提供方 @euroelessar\n- #66733 加强工作区元数据的沙盒写入保护 @viyatb-oai\n- #66734 防止文件系统监视清理延迟 SessionEnd 钩子 @etraut-openai\n- #66735 为网络代理添加一个仅用于测试的凭据文件掩码器 @viyatb-oai\n- #66736 使用 VTE 0.76.0 通过 SSH 保留原生滚动回显 @apanasenko-oai\n- #66737 在原生云会话中使用内置状态行 @joesavona\n- #66738 对自定义 TUI 状态行遵循应用服务器策略 @joesavona\n- #66740 为根持久回合添加模型目录时间预算 @rka-oai\n- #66742 初始清单同步后重新验证插件推荐 @apanasenko-oai\n- #66743 减少技能发现过程中的文件系统工作 @chess-oai\n- #66744 为活动模型发现搜索 MCP 工具 @fahad-OAI\n- #66749 对根写入配置文件强制执行沙盒模式允许列表 @aionescu-oai\n- #66750 为 HTTP MCP 发现重用执行器配置读取 @won-openai\n- #66752 在TUI中显示自定义提供商的月度支出 @alexsong-oai\n- #66753 在所选环境中解析图像编辑路径 @sayan-oai\n- #66758 在应用服务器回合元数据中显示文件编辑 @btraut-openai\n- #66761 根据首次保存的提示命名云端线程 @bc-openai\n- #66762 在 Codex 终端之间移交实时语音 @bc-openai\n- #66763 在撰写器和编辑器之间共享已解析的 TUI 键映射 @bc-openai\n- #66766 对于完全匹配线程 cwd 的情况，跳过文件系统规范化 @charliemarsh-oai\n- #66770 解析模型上下文时，截断工具补全负载 @owenlin0\n- #66771 将引擎计时归因于回合关键路径上的采样 @akak-oai\n- #66772 在TUI中发出即将达到提供商月度支出限额的警告 @alexsong-oai\n- #66773 为UI扩展提供TUI渲染合约的版本控制 @joesavona\n- #66774 默认启用自定义MCP状态行提供程序 @joesavona\n- #66775 改进内嵌音频的上下文令牌估算 @wei-openai\n- #66779 清理 Unix 上的本地 stdio MCP 子进程 @charliemarsh-oai\n- #66782 跳过 ChatGPT 移动端远程控制的 MCP 启动通知 @apanasenko-oai\n- #66783 从托管网关读取使用量和支出限额 @alexsong-oai\n- #66784 在 Windows 沙盒设置中遵循已配置的读取根目录 @zm-oai\n- #66785 推迟加载应用服务器线程历史记录列表中的内嵌图像 @prajna-oai\n- #66789 在 TUI 线程切换中保留子代理和侧边聊天视图 @bc-openai\n- #66792 在“Agent 概览”搜索编辑中重复使用第一个历史记录批次 @bc-openai\n- #66793 修复 Windows 守护进程启动时的 PID 文件发布问题 @etraut-openai\n- #66794 为 Agent Command Center 添加 g 和 G 导航 @bc-openai\n- #66796 在 TUI 中保留云插件和连接器的提及内容 @bc-openai\n- #66798 公开线程项修订，以便在恢复过程中重复使用缓存 @jimmyl-oai\n- #66812 在应用服务器回合元数据中显示 MCP 工具调用 @btraut-openai\n- #66818 允许房东禁用应用程序工具预准功能 @rhan-oai\n- #66826 支持在云端 TUI 线程中提及上传的技能 @bc-openai\n- #66830 修复应用服务器测试中的 JSON-RPC 响应匹配 @euroelessar\n- #66831 在 TUI 中立即显示线程重命名 @bc-openai\n- #66839 抑制独立子代理压缩的完成报告 @jif-oai\n- #66848 在条件中断测试中将用户输入保持在队列中 @jif-oai\n- #66860 切换到云端时将 TUI 提示排队 @bc-openai\n- #66867 在 Windows TUI 中启用实验性云后端 @bc-openai\n- #66900 在新会话加载时保持命令中心停靠栏可见 @imac-oai\n- #66901 在命令中心显示任务启动进度 @imac-oai\n- #66903 TUI 记录中的批量行滚动 @etraut-openai\n- #66904 在会话命令中按名称解析本地 codex 执行会话 @etraut-openai\n- #66906 在 codex exec --json 中报告更多工具和子代理活动 @etraut-openai\n- #66907 为本地 CLI 线程添加选择加入的搜索 MCP 首选项 @willson-oai\n- #66924 在应用服务器轮次元数据中显示工具卡片 @btraut-openai\n- #66925 使 Guardian 直接审核准备工作明确化 @swastik-oai\n- #66926 支持监护人审核已录制的原生代理调用 @swastik-oai\n- #66928 使 codex exec 在所有活动目标回合中持续运行 @etraut-openai\n- #66931 在守护进程启动指标中对应用服务器的早期退出进行分类 @etraut-openai\n- #66932 为原生云线程添加仅显示预览 @bc-openai\n- #66934 重试 transient rusty_v8 发布资产下载失败 @imac-oai\n- #66935 为分组技能目录添加插件元数据 @adaley-openai\n- #66936 让 skills.read 按名称打开主机技能 @adaley-openai\n- #66937 重新绘制因宽字符重叠而暴露的样式化空格 @fcoury-oai\n- #66941 支持在云端线程中提及已安装插件的技能 @bc-openai\n- #66943 让 Linux 沙盒工作负载与其启动器绑定 @jackz100\n- #66947 添加托管的 MCP 工具卡，以转换元数据 @btraut-openai\n- #66951 当服务器释放缓冲时隐藏安全缓冲 UI @jif-oai\n- #66956 按 ChatGPT 账号路由策略发现 @jackz100\n- #66958 告知 Guardian 审核人员不要执行建议的操作 @felixxia-oai\n- #66960 在 codex exec 中保留已保存的模型设置 @etraut-openai\n- #66966 当 skills.read 可用时，按名称列出主机技能 @adaley-openai\n- #66968 通过 HTTPS 代理传递基于文件的凭据 @viyatb-oai\n- #66969 显示终端速率限制错误的重试指南 @etraut-openai\n- #66970 为 TUI 启用主动 Tempest 审核 @bc-openai\n- #66971 将默认 shell 检测移出异步工作线程 @zm-oai\n- #66972 加载插件时重用已发现的技能根 @zm-oai\n- #66973 通过经过身份验证的网关转发 OpenAI 凭据 @smurching-oai\n- #66974 在 macOS Cargo 发布版本中跳过 rusty_v8 Git 子模块 @imac-oai\n- #66979 跳过重复功能设置的冗余配置重新加载 @bz-openai\n- #66985 上传 macOS 发布包前等待构件 DNS @imac-oai\n- #66987 在持有者身份验证和基本身份验证中支持文件凭据占位符 @viyatb-oai\n- #66989 添加仅用于测试的支持，以便按插件对提示目录技能进行分组 @adaley-openai\n- #66993 在Guardian异步评分器中对预先审核进行预算 @ioanbudea-OAI\n- #66994 独立于权限检查托管工作树源信任 @etraut-openai\n- #66995 对读取请求重用沙盒文件系统助手 @dkovalenko-oai\n- #66997 为 skills.list 添加插件筛选 @adaley-openai\n- #66998 为 Linux musl 版本保留基准 x86-64 兼容性 @etraut-openai\n- #66999 显示网关支出限额错误，并提供可操作的指导 @alexsong-oai\n- #67005 从“命令中心”打开云任务时预览云任务 @bc-openai\n- #67010 纠正代码模式下的 shell 输出预算描述 @anp-oai\n- #67019 为分组技能目录添加预算渲染 @adaley-openai\n- #67023 在 HTTP 回退冷却后重试响应 WebSocket @apanasenko-oai\n- #67029 添加对保存第二个 ChatGPT 登录信息的支持 @dhruvgupta-oai\n- #67030 在增量工具更新中报告延迟工具 @akira-oai\n- #67043 在主机轮换过程中保持 Linux 沙盒凭据文件被屏蔽 @viyatb-oai\n- #67048 在临时写入授权中保留沙盒元数据保护 @viyatb-oai\n- #67052 在世界状态中渲染分组技能目录 @adaley-openai\n- #67057 跟踪步骤准备时间和候选选择 @dozaki-openai\n- #67060 在 TUI 重新连接失败后添加重试和退出选项 @etraut-openai\n- #67066 在本地和云端对话之间共享模型默认值 @bc-openai\n- #67074 当轮次先到达时，跳过推测性WebSocket预热 @charliemarsh-oai\n- #67075 测量第一轮等待时间，以用于启动 WebSocket 预热 @charliemarsh-oai\n- #67076 使技能目录布局可按模型进行配置 @adaley-openai\n- #67077 接受具有未知质量值的图像响应 @alicec-oai\n- #67096 在重叠的 Seatbelt 授权之间保留写入限制 @viyatb-oai\n- #67107 将命令环境设置推迟到沙盒化凭据文件子进程@viyatb-oai\n- #67125 通过 Responses WebSocket 转发提交者会话归因 @kev-oai\n- #67130 当沙盒元数据无法解析时，保持可写根目录可见 @viyatb-oai\n- #67139 在代理消息上唤醒空闲的托管根 @jif-oai\n- #67142 在 Dot 镜像重新连接测试中使用稳定的固定身份验证 @jif-oai\n- #67159 在 exec-server 中保留 stdin 写入顺序 @jif-oai\n- #67227 关闭链接后恢复之前的侧边栏视图 @fcoury-oai\n- #67243 添加Bazel架构导出器和仅用于分析的CI检查 @aibrahim-oai\n- #67245 Box TUI 侧边栏代理导航未来功能 @aibrahim-oai\n- #67246 在测量和重绘中重复使用TUI UI树布局 @joesavona\n- #67248 提前分配 TUI 行宽，并对照 Chromium 进行验证 @joesavona\n- #67257 对TUI根会话状态使用每个线程的存储@bc-openai\n- #67259 减少包的冒烟测试工作并精简 Bazel V8 签出 @aibrahim-oai\n- #67260 在thread/items/read中支持图像和输出延迟 @charliemarsh-oai\n- #67261 在 turn/steer 成功时更新线程最新性 @charliemarsh-oai\n- #67262 为凭据文件添加可选的 Seatbelt 保护 @viyatb-oai\n- #67263 默认启用并发 exec-server 请求 @jif-oai\n- #67268 在整个导航过程中保持订阅的可见云端线程 @bc-openai\n- #67272 为 Codex CLI 套件批量选择 Bazel libtest 分片 @aibrahim-oai\n- #67273 根据规范执行器路径解析插件指标 @wiltzius-openai\n- #67275 根据完整帧估算流式传输的WAV音频令牌 @ax-openai\n- #67276 将GPT-6.3 Astra添加到Codex模型目录 @andrewgu-oai\n- #67278 在临时线程上支持固定的动态工具目录 @Aismit\n- #67279 在实验性回合摘要页面上显示项目修订版本 @btraut-openai\n- #67280 按Bazel分片对登录测试进行分组，并将大型套件拆分到多个工作进程中 @aibrahim-oai\n- #67284 加快包的冒烟测试构建速度 @aibrahim-oai\n- #67285 按TUI线程视图跟踪任务根目录 @bc-openai\n- #67286 将插件实例化提取到专用crate中 @TAFOYA-OAI\n- #67288 为线程重新附加添加扩展生命周期钩子 @chiam-oai\n- #67290 卸载仅有进度观察器的空闲 V2 子线程 @dkovalenko-oai\n- #67291 让 TUI 子代理的导航状态与其任务保持一致 @bc-openai\n- #67292 当密封的实时交接被取消时，要求恢复 @owenlin0\n- #67294 在云端提示中支持内置 ChatGPT 技能 @bc-openai\n- #67295 重新连接到云时保持转录的连续性 @bc-openai\n- #67298 根据所选的 ChatGPT 账号验证 Dot 房间访问权限 @fcoury-oai\n- #67303 使面向模型的 ID 映射可序列化并共享分配逻辑 @zm-oai\n- #67304 将继承的 Bazel 跳过过滤器范围扩展到两个 Windows 测试目标 @aibrahim-oai\n- #67305 不选择可见的云线程即可预加载它们 @bc-openai\n- #67306 为代理文件凭据添加按命令撤销功能 @viyatb-oai\n- #67312 为TUI添加/persistent切换选项 @etraut-openai\n- #67313 显示持久回合状态，并在TUI中让Tab键进行导航 @etraut-openai\n- #67314 在TUI中使用/goal启用持久模式 @etraut-openai\n- #67315 对符合条件的新TUI聊天中的目标使用持久模式 @etraut-openai\n- #67320 当客户端恢复正在运行的线程时，重播未完成的项目 @owenlin0\n- #67321 在发生短暂的 GitHub 下载失败时，重试 macOS 语音发布版本构建 @imac-oai\n- #67322 安装和删除远程插件包及其收据 @TAFOYA-OAI\n- #67324 屏蔽整个凭据文件时保留尾部换行符 @viyatb-oai\n- #67328 当用户转向时，保持应用验证提示处于打开状态 @hlevy-openai\n- #67337 在 ThreadState::default() 中初始化 response_tasks @seanh-oai\n- #67338 当账户凭据刷新失败时，延迟 Statsig 设置 @iceweasel-oai\n- #67347 将父级推理密文从 Guardian 历史记录中排除 @owenlin0\n- #67348 验证应用服务器配置覆盖，并保留已保存的守护进程切换 @bc-openai\n- #67349 对 TUI 操作使用当前聊天设置，并在本地重新加载偏好设置 @etraut-openai\n- #67350 为 rollout 大小直方图添加 1.5、3 和 5 MiB 的存储桶边界 @owenlin0\n- #67352 在Guardian要求提供评分审核的理由时进行更新 @aqin-oai\n- #67353 在 AGENTS.md 说明之前添加额外上下文 @dylan-hurd-oai\n- #67359 将 rmcp 升级到 3.12.1 并保持 MCP 客户端兼容性 @callie-openai\n- #67360 对于 TUI 中预加载的云端线程，按需分页显示较早的历史记录 @bc-openai\n- #67361 在连接到云端时，保持 TUI 草稿可编辑 @bc-openai\n- #67365 为指挥中心订阅跟踪可见的云线程 @bc-openai\n- #67370 在 TUI 中提供仅限线程的 GPT-6.3 Astra 试用版 @bc-openai\n- #67380 按套餐选择 TUI 模型默认值，并尊重升级选择退出 @bc-openai\n- #67412 使用 Bazel 为代码模式主机的 Cargo 构建构建沙盒化的 V8 @seanh-oai\n- #67501 停止继承源回合的访问程序，用于Composer预测 @keyz\n- #67507 将TUI权限范围限定为活动线程 @etraut-openai\n- #67508 在TUI中切换线程时保留已保存的权限 @etraut-openai\n- #67511 在 TUI 中恢复线程时保留已保存的工作区根目录 @etraut-openai\n- #67512 在 TUI 会话分叉中保留父级权限和工作区根目录 @etraut-openai\n- #67519 保留已保存的权限，并在Codex分支中验证覆盖 @etraut-openai\n- #67523 在 exec resume 和 exec fork 中将管道 stdin 追加到显式提示中 @etraut-openai',
          'h': '1fef7b57'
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
      'lastOkAt': '2026-12-18 00:46',
      'entryCount': 286,
      'entries': [
        {
          'version': '2.1.351',
          'title': 'v2.1.351',
          'date': '2026-12-16',
          'dateRaw': '2026-12-16T23:15:14Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.351',
          'body': '## 有哪些变化\n\n- 错误修复和可靠性改进',
          'h': '99d15a6'
        },
        {
          'version': '2.1.350',
          'title': 'v2.1.350',
          'date': '2026-12-16',
          'dateRaw': '2026-12-16T19:45:09Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.350',
          'body': '## 有哪些变化\n\n- 错误修复和可靠性改进',
          'h': '5c26b66c'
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
      'lastOkAt': '2026-12-18 00:46',
      'entryCount': 500,
      'entries': [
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
        },
        {
          'version': '2.6.0',
          'title': 'v2.6.0',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17T08:44:52Z',
          'tags': [
            'Highlights',
            'Core',
            'Improvements',
            'Bug fixes',
            'TUI',
            'Desktop'
          ],
          'url': 'https://github.com/anomalyco/opencode/releases/tag/v2.6.0',
          'body': '### Highlights\n\n- **Goodbye Electron: Native Desktop and Web on Rune**: Up to 100× faster, as low as 40 MB CPU / 90 MB GPU in Windows Task Manager, and up to 40% smaller installers. We ditched Electron for Rust on Rune with fluid motion, zero Chromium at launch, automatic v2.5.1 migration, and the same app in your browser. ([#70567](https://github.com/anomalyco/opencode/pull/70567), [#70593](https://github.com/anomalyco/opencode/pull/70593))\n- **Experimental Psychoscript GUI Plugins**: Extend OpenCode Desktop with zero-build plain JavaScript (`.js`) plugins and a `plugin.toml` manifest, using the same contract our built-in browser, terminal, and review plugins run on. Install with `opencode plugin add`, approve permissions, and live-reload with `--plugin-hot`. ([#70596](https://github.com/anomalyco/opencode/pull/70596), [#70624](https://github.com/anomalyco/opencode/pull/70624))\n- **Automations Workbench and Live Edits**: Manage automations in a full-width workbench showing full scripts and arguments inline, and inspect a session\'s automations inside the **Details** side panel. Edit automations in place without losing history or state, and set an optional `timeout` now that the 30-second code cap is gone. ([#70829](https://github.com/anomalyco/opencode/pull/70829), [#69833](https://github.com/anomalyco/opencode/pull/69833), [#69595](https://github.com/anomalyco/opencode/pull/69595))\n- **Auto-Compaction Matches Official Providers**: Long sessions now compact before they grow slow and expensive. 1M-context Claude models auto-compact near 367k tokens (matching Anthropic\'s default instead of 850k), and direct OpenAI API keys cap GPT-6.1+ Sol and Terra at Codex\'s 500k window. Opt out anytime in config. ([#69198](https://github.com/anomalyco/opencode/pull/69198), [#70839](https://github.com/anomalyco/opencode/pull/70839))\n- **Two Levels of Subagents by Default**: Subagents can now delegate to their own subagents out of the box, with default nesting raised from 1 to 2 and `general` allowed to spawn child subagents. Local sessions can also create and message other sessions directly without enabling a flag. ([#70264](https://github.com/anomalyco/opencode/pull/70264), [#71503](https://github.com/anomalyco/opencode/pull/71503))\n- **Reworked Sidebar and Navigation**: Top tabs remain the default, and a streamlined **Navigation** layout now replaces the legacy sidebar and Inbox view. Switch between **Tabs** (Top or Side) and the new **Sidebar** list (**Pinned** and **Recent**) under **Settings → Preferences** (**Layout** and **Tab position**). ([#71934](https://github.com/anomalyco/opencode/pull/71934), [#71992](https://github.com/anomalyco/opencode/pull/71992))\n- **Tab Tear-Out and Reopen Closed Windows**: In **Tabs** mode, pull any tab off the strip into its own window or drop it into another window. Restore closed windows from the Undo toast, and reopen closed draft tabs (with attachments) for up to 7 days with `Cmd/Ctrl+Shift+T`. ([#70567](https://github.com/anomalyco/opencode/pull/70567))\n- **Richer Image Generation and Live Video Progress**: Pass up to 16 reference images (up from 8) plus `aspect` and `resolution` (`1K`, `2K`, `4K`) to `generate_image`, and keep every returned image instead of only the first. Active renders stream live progress in the TUI composer (`ctrl+d` to cancel) and Desktop\'s activity capsule. ([#71061](https://github.com/anomalyco/opencode/pull/71061), [#69772](https://github.com/anomalyco/opencode/pull/69772), [#71648](https://github.com/anomalyco/opencode/pull/71648), [#71654](https://github.com/anomalyco/opencode/pull/71654))\n- **GPT-6.3 Astra Prompt, Persistent Mode, and Cache Stats**: Use a dedicated system prompt for GPT-6.3 Astra everywhere, plus a `persistent` variant with deadline reminders on OpenAI API keys and ChatGPT or Codex sign-ins. Supported Chat Completions models keep prompt caches intact on updates, and the TUI shows live cache-hit rates and subagent spend. ([#70836](https://github.com/anomalyco/opencode/pull/70836), [#70824](https://github.com/anomalyco/opencode/pull/70824), [#71264](https://github.com/anomalyco/opencode/pull/71264))\n- **Browser Tab Mute Controls and Video Playback**: The built-in browser now runs in an isolated sandbox with H.264, AAC, and HEVC playback on macOS, Windows, and Linux, importing your Electron cookies on first start. Audible tabs show a speaker badge with one-click mute, and agent-opened pages start muted by default. ([#70734](https://github.com/anomalyco/opencode/pull/70734), [#71091](https://github.com/anomalyco/opencode/pull/71091))\n- **Smaller Delta Updates and AppImage Auto-Updates**: Desktop updates now apply verified binary deltas instead of re-downloading the full app each release. Writable Linux AppImages and unpacked `.tar.zst` installs update in place, Linux builds target `glibc 2.31`, and Nix gains a native desktop package. ([#70702](https://github.com/anomalyco/opencode/pull/70702), [#70588](https://github.com/anomalyco/opencode/pull/70588))\n- **MCP Server Skills, Gateways, and Company Sign-In**: Connected MCP servers now expose their own skills (`<server>:<skill>`) without a flag. LiteLLM, Kong AI Gateway, and company sign-in (`identities`) also ship on by default, alongside automatic model discovery for custom providers via `providers.<id>.discovery`. ([#69563](https://github.com/anomalyco/opencode/pull/69563), [#70003](https://github.com/anomalyco/opencode/pull/70003), [#70099](https://github.com/anomalyco/opencode/pull/70099), [#71655](https://github.com/anomalyco/opencode/pull/71655))\n\n### Breaking changes\n\n#### Desktop: GUI plugins move to Psychoscript ahead of stable\n\nOpenCode Desktop and the embedded Web UI now run on Rune instead of Electron and SolidJS. The `beta` desktop channel is retired; only **OpenCode** (`latest`) and **OpenCode Dev** (`dev`) publish. ([#70567](https://github.com/anomalyco/opencode/pull/70567), [#71136](https://github.com/anomalyco/opencode/pull/71136))\n\n- **GUI plugins moving to Psychoscript.** As GUI plugins approach their stable release, old Electron and legacy GUI plugins now run on Psychoscript instead of the Electron/SolidJS runtime, so existing GUI plugins will need an update (`server` and `tui` entrypoints keep working). We have no further plans to change the plugin runtime and plan to move GUI plugins to stable soon. Update imports from `@opencode/plugin/gui*` to `@opencode/plugin/gui-experimental/*` (note: `GET /api/plugin/gui` now returns local paths instead of `code`, so GUI plugins load from your local sidecar only). ([#70590](https://github.com/anomalyco/opencode/pull/70590), [#70591](https://github.com/anomalyco/opencode/pull/70591))\n- **Navigation layout and legacy views.** Top tabs remain the default, while the legacy sidebar, Inbox layout, old tab groups, and old organize/tab-grouping settings are removed. Switch between **Tabs** (Top or Side) and the new **Sidebar** list in **Settings → Preferences** (**Layout** and **Tab position**). ([#71934](https://github.com/anomalyco/opencode/pull/71934), [#71992](https://github.com/anomalyco/opencode/pull/71992))\n- **Web links open in your default browser.** Clicking a web link now opens your OS default browser instead of OpenCode\'s built-in browser, and **Settings → Browser → Open links in** is removed. Hold `Shift` while clicking—or right-click and choose **Open in OpenCode\'s browser**—to open a link inside OpenCode (plugin and agent opens still use the built-in browser). ([#71939](https://github.com/anomalyco/opencode/pull/71939))\n- **Platforms and browser download.** Desktop requires macOS 13.0+, Windows 10 1803+, or Linux `glibc 2.31+`. When `browser` is enabled, Desktop downloads a ~134–186 MB browser engine in the background shortly after launch (paused on metered or Low Power connections on Windows and macOS, not Linux); disable `browser` to skip it.\n- **Desktop environment variables.** `OPENCODE_DESKTOP_DISABLE_PROTOCOL_REGISTRATION`, `OPENCODE_DESKTOP_REMOTE_DEBUGGING_PORT`, `OPENCODE_DESKTOP_TEST_ROOT`, `OPENCODE_DESKTOP_USER_DATA`, `OPENCODE_DISABLE_EMBEDDED_WEB_UI`, and `OPENCODE_TEST_ONBOARDING` are removed. Use `OPENCODE_DISABLE_AUTOUPDATE` to opt out of updates and `OPENCODE_NO_LOCAL_SERVER` for remote-only mode. ([#71700](https://github.com/anomalyco/opencode/pull/71700))\n\n#### Web UI: newer browsers and cookie-free pairing are required\n\n- **Newer browsers required.** The embedded `opencode serve` Web UI requires WebAssembly JSPI: Chrome or Edge 137+, Firefox 153+, Safari 27+, or iOS/iPadOS 27+ (all iPhone and iPad browsers). WebGPU is optional.\n- **Re-pair browser sessions.** `opencode_session` cookies are no longer issued or accepted. `GET /auth/connect/:code` redirects browsers to `/#pair=<code>` without setting a cookie; API clients redeem with `Accept: application/json` and pass the token via `Authorization: Basic` (now enforcing `config.username`).\n- **Custom reverse-proxy cache rules.** Reverse proxies work out of the box. Just keep the server\'s `Cache-Control` (`no-cache`) and `ETag` headers intact instead of forcing `immutable` caching on `app.js` and `app_bg.wasm`.\n- **Desktop-only file previews.** In the embedded Web UI, Office and inline PDF previews are desktop-only for now (Desktop retains full support).\n\n#### Nix: CLI flake package temporarily omits the embedded Web UI\n\nStandard CLI builds (npm, Homebrew, AUR, the install script, and Desktop) still embed the Web UI. Only the Nix flake `opencode` package temporarily builds with `--skip-web-ui` until a dedicated Nix derivation compiles the Rust WebAssembly bundle (`packages/desktop/apps/web`). A native `packages.<system>.desktop` package (auto-updates disabled) replaces `nix/electron.nix`. ([#70588](https://github.com/anomalyco/opencode/pull/70588))\n\n#### Core: default behavior and config changes\n\n- **Claude and GPT context limits.** Claude models above 432k now cap at `432,000` tokens across all providers, including Claude Agent subscriptions, auto-compacting near `367,200` to match Anthropic\'s default for 1M models. On direct OpenAI API keys, GPT-6.1+ Sol and Terra cap at `500,000` input tokens (matching Codex\'s default; long-context API rates still apply above 272k), older Sol and Terra cap at `272,000`, and other metered GPT models cap at their first catalog price-tier increase. Opt out with `\'-opencode.provider.claude-context-caps\'` or `\'-opencode.provider.openai-context-caps\'` in `plugins`, or set `limit.context`. ([#69198](https://github.com/anomalyco/opencode/pull/69198), [#70839](https://github.com/anomalyco/opencode/pull/70839))\n- **Console workspace config.** `model`, `default_agent`, `compaction`, `tool_output`, `media`, `warming`, and `agents` sent by OpenCode Console now apply automatically (user and project config still override them). ([#71019](https://github.com/anomalyco/opencode/pull/71019))\n- **Timeouts.** Code automations no longer stop at 30 seconds by default; set an explicit `timeout` (for example `\'30 seconds\'`) where needed. Foreground `shell` tool calls cap their wait at 10 minutes before moving to the background. ([#69595](https://github.com/anomalyco/opencode/pull/69595), [#70287](https://github.com/anomalyco/opencode/pull/70287))\n- **Desktop settings, shortcuts, and TUI tabs.** **Default worktree destination** splits into **New sessions start in** and **Worktree**. On Windows and Linux, `Ctrl+G` is Find next (`Esc` stops a session) and `Alt+Home` opens Search sessions. TUI stores tabs and terminal selections per remote `--server` URL, so existing remote sessions start with fresh tabs. ([#70779](https://github.com/anomalyco/opencode/pull/70779), [#70890](https://github.com/anomalyco/opencode/pull/70890))\n- **Upgrades and CPU floor.** The updated Code Mode catalog causes a one-time prompt-cache miss on active sessions, and `tools.shell()` omits `shellID` and `pid`. SQLite migrations are forward-only, and the installer rejects Linux x64 CPUs missing `SSE4.2`+`POPCNT` and Intel Macs missing `AVX`. ([#70027](https://github.com/anomalyco/opencode/pull/70027))\n\n#### SDK: `@opencode/ai`, plugin host, and OpenTUI changes\n\n- **`@opencode/ai` (library consumers only).** Consolidated errors under `AIError.*`, removed `ai.object` structured output, renamed Effect layers, removed `@opencode/ai/internal` and `@opencode/ai/providers/openai-compatible-responses`, made `LanguageModel` type-only (moving `Provider` to `@opencode/ai`), restricted `ai.text` to plain input, defaulted string tool results to text, and changed `TextPart.make` to take an object. See `packages/ai/CHANGELOG.md`. ([#69774](https://github.com/anomalyco/opencode/pull/69774))\n- **Plugin host and OpenTUI.** `Host.Entrypoints.gui` is now `{ format: \'psychoscript\', manifest } | { format: \'legacy-cjs\', file }`. `@opentui/solid` removes unused `TextareaProps.onKeyPress` (use `onKeyDown`). ([#71349](https://github.com/anomalyco/opencode/pull/71349))\n\n### Core\n\n#### Improvements\n\n- Enable LiteLLM, Kong AI Gateway, and company sign-in (`identities`) by default, removing their experimental flags. ([#70003](https://github.com/anomalyco/opencode/pull/70003), [#70099](https://github.com/anomalyco/opencode/pull/70099))\n- Enable automatic model discovery for custom providers via `providers.<id>.discovery` (`openai`, `openrouter`, or `litellm`), with client certificate support and incremental updates. ([#71655](https://github.com/anomalyco/opencode/pull/71655))\n- Add experimental Portkey (`experimental.portkey`) and Bifrost (`experimental.bifrost`) gateway providers, off by default. ([#69096](https://github.com/anomalyco/opencode/pull/69096))\n- Read Windows managed config from Group Policy at `HKLM\\SOFTWARE\\Policies\\opencode`, outranking `ProgramData` and user or project config. ([#69529](https://github.com/anomalyco/opencode/pull/69529))\n- Expand OpenCode Console workspace config to set `model`, `default_agent`, `compaction`, `tool_output`, `media`, `warming`, and `agents` (stripping remote `allow` and `request` rules), and revoke the Console refresh token on logout. ([#71019](https://github.com/anomalyco/opencode/pull/71019))\n- Enable MCP server skills (`<server>:<skill>`) by default and retry transient MCP resource read failures up to twice. ([#69563](https://github.com/anomalyco/opencode/pull/69563))\n- Match official provider context defaults: cap Claude models above 432k at `432,000` tokens across all providers (including Claude Agent subscriptions, auto-compacting near `367,200`), and cap direct OpenAI API keys at Codex\'s `500,000` input tokens for GPT-6.1+ Sol and Terra, `272,000` for older Sol and Terra, and the first catalog price-tier increase for other metered GPT models. ([#69198](https://github.com/anomalyco/opencode/pull/69198), [#70839](https://github.com/anomalyco/opencode/pull/70839))\n- Raise default subagent nesting depth from `1` to `2` (allowing `general` to spawn subagents), and enable `opencode.session.create` and `opencode.session.prompt` by default in local sessions. ([#70264](https://github.com/anomalyco/opencode/pull/70264), [#71503](https://github.com/anomalyco/opencode/pull/71503))\n- Upgrade Code Mode: default `execute` strips erasable TypeScript annotations automatically, preserves `ArrayBuffer` values and all standard typed arrays, exposes `sessionID`, and can call offered direct tools via `tools.<name>(...)`. When `codemode_repl` or `full_codemode` is enabled (off by default in releases), add a real `globalThis` and resume suspended scripts across future updates. ([#70955](https://github.com/anomalyco/opencode/pull/70955), [#71308](https://github.com/anomalyco/opencode/pull/71308))\n- Add a dedicated system prompt for GPT-6.3 Astra everywhere, plus a `persistent` variant with deadline reminders on OpenAI API keys and ChatGPT or Codex sign-ins (not OpenCode Zen or Console), and update prompts for Muse Ember and Kimi. ([#70836](https://github.com/anomalyco/opencode/pull/70836), [#70824](https://github.com/anomalyco/opencode/pull/70824))\n- Preserve prompt caches on mid-session updates for supported Chat Completions models such as DeepSeek V4.1-Flash and V4-Pro. ([#71264](https://github.com/anomalyco/opencode/pull/71264))\n- Expand `generate_image` to up to 16 reference images (up from 8) plus `aspect` and `resolution` (`1K`, `2K`, `4K`) while saving every returned image, and add live progress for video renders (including xAI video cancellation). ([#71061](https://github.com/anomalyco/opencode/pull/71061), [#69772](https://github.com/anomalyco/opencode/pull/69772))\n- Add experimental `POST /api/experimental/generate/speech` (xAI and OpenCode speech) and `POST /api/experimental/generate/transcription` (optional word or segment timestamps), plus custom and Console realtime voice providers. ([#70112](https://github.com/anomalyco/opencode/pull/70112), [#68726](https://github.com/anomalyco/opencode/pull/68726))\n- Add Meta Muse Video 2 (`muse-video-2.0`) video generation, Google Interactions and DeepInfra image generation, and inline audio and video input across OpenAI, Chat Completions, Mistral, Meta, Amazon Bedrock, and Cohere. ([#71956](https://github.com/anomalyco/opencode/pull/71956), [#69944](https://github.com/anomalyco/opencode/pull/69944), [#70188](https://github.com/anomalyco/opencode/pull/70188))\n- Add Perplexity (`perplexity`) as a web search provider when a Perplexity API key is connected via `/connect` or `PERPLEXITY_API_KEY` (not Perplexity Agent keys; searches bill to your connected key). Thanks [@andrewmadson-pplx](https://github.com/andrewmadson-pplx). ([#71435](https://github.com/anomalyco/opencode/pull/71435))\n- Add `automation.update` to edit automations in place without losing IDs or state, and replace the fixed 30-second code automation cap with an optional `timeout`. ([#69833](https://github.com/anomalyco/opencode/pull/69833), [#69595](https://github.com/anomalyco/opencode/pull/69595))\n- Improve project icon discovery (including `.icns` and Icon Composer SVGs) and show Google\'s Unpaid Services Terms during Google AI Ultra sign-in. ([#69569](https://github.com/anomalyco/opencode/pull/69569), [#69536](https://github.com/anomalyco/opencode/pull/69536))\n- Add opt-in experimental flags (off by default in releases): `idle_compaction`, `subagent_join`, `codemode_wait`, `codemode_shell_timeout`, `session_asset`, `media_blob`, and `identity_status`. ([#71266](https://github.com/anomalyco/opencode/pull/71266))\n- Update bundled `@opencode/pty` to `0.6.1`, freeing pipes and threads from exited commands. ([#70256](https://github.com/anomalyco/opencode/pull/70256))\n\n#### Bug fixes\n\n- **Security:** Strip custom headers when credentialed media downloads redirect to a different origin. ([#70088](https://github.com/anomalyco/opencode/pull/70088))\n- Drop provider-specific state (item IDs, encrypted reasoning, signatures) when continuing a session under a different account. ([#69851](https://github.com/anomalyco/opencode/pull/69851))\n- Skip automatic Git snapshotting when the workspace is `$HOME`, the filesystem root, or contains OpenCode\'s data directory, preventing hangs on dotfiles repos. ([#69455](https://github.com/anomalyco/opencode/pull/69455))\n- Pass company identity tokens to Azure and Vertex, keep Azure listed after sign-in, drop LiteLLM models on sign-out, update MCP sign-in on identity changes, and wait for plugins before CLI logout so revoke hooks run. ([#70208](https://github.com/anomalyco/opencode/pull/70208), [#70935](https://github.com/anomalyco/opencode/pull/70935))\n- Enable prompt caching for Claude on Microsoft Foundry (Azure), preserve caches on the final max-steps call, and fix cache pricing, markers on tool-call and media parts, and MCP schema ordering. ([#70548](https://github.com/anomalyco/opencode/pull/70548), [#70023](https://github.com/anomalyco/opencode/pull/70023))\n- Stream raw Open Responses reasoning deltas live, fixing delayed reasoning on vLLM, Alibaba, MiniMax, and Bedrock Mantle. Thanks [@xpc123](https://github.com/xpc123). ([#70344](https://github.com/anomalyco/opencode/pull/70344))\n- Keep Git diff context below Windows\' 32-bit overflow so nearby hunk merges stop printing the entire file. Thanks [@Dexaroz](https://github.com/Dexaroz). ([#70516](https://github.com/anomalyco/opencode/pull/70516))\n- Stop claiming the automation leader lease when `automations: false` so disabled processes do not block due runs. Thanks [@S1lence13](https://github.com/S1lence13). ([#68839](https://github.com/anomalyco/opencode/pull/68839))\n- Send OpenCode\'s `User-Agent` header on all AI HTTP requests. Thanks [@markmcd](https://github.com/markmcd). ([#69058](https://github.com/anomalyco/opencode/pull/69058), [#69584](https://github.com/anomalyco/opencode/pull/69584))\n- Stop cancelling one `agent()` call in Code Mode from cancelling its siblings, list completed tool calls on script failure, and prefer structured MCP errors. ([#71173](https://github.com/anomalyco/opencode/pull/71173))\n- Stop retrying queued image and transcription jobs once polling starts (preventing double-billing), cancel queued jobs on abort, resume video jobs after restarts, match saved image extensions to MIME types, and improve Gemini, xAI, and MiniMax failure reporting. ([#70299](https://github.com/anomalyco/opencode/pull/70299), [#71647](https://github.com/anomalyco/opencode/pull/71647))\n- Stop truncating MCP tool descriptions at 2,048 characters, reconnect remote MCP servers returning `404` during restarts, keep text parts alongside media in `read_mcp_resource`, and prefix Claude Agent model labels with `Claude `. ([#71009](https://github.com/anomalyco/opencode/pull/71009), [#70207](https://github.com/anomalyco/opencode/pull/70207))\n- Fix provider edge cases: OpenRouter reasoning replay across tool calls, corrupt cached model catalog recovery, OpenAI subscription modalities, Google and Vertex error arrays, Cohere error and timeout streams, empty `tool_choice` on Responses routes, blank Bedrock text blocks, and speech `language` forwarding. ([#71261](https://github.com/anomalyco/opencode/pull/71261), [#70271](https://github.com/anomalyco/opencode/pull/70271))\n- Improve automation reliability: isolate stuck runs, notify owning sessions on auto-pause, move automations with their directory across projects, and skip reauthorization when trigger and action are unchanged. ([#68471](https://github.com/anomalyco/opencode/pull/68471))\n- Stop retrying permanent TLS certificate errors (hinting at `NODE_EXTRA_CA_CERTS`), fix `opencode run --session` waiting on unrelated child sessions, preserve V1 session history on upgrade, match equivalent Unicode in patch context, replace existing plugin versions on `plugin add`, and prefer local plugins in nested Git worktrees. ([#70010](https://github.com/anomalyco/opencode/pull/70010), [#70892](https://github.com/anomalyco/opencode/pull/70892))\n\n### TUI\n\n#### Improvements\n\n- Count and list running image and video jobs in the footer and composer (renaming **Scripts** to **Jobs**) with live progress and `ctrl+d` to cancel. ([#71648](https://github.com/anomalyco/opencode/pull/71648))\n- Show live prompt-cache hit rates and direct-child subagent spend across the sidebar, footers, **Subagents** tab, and tool rows. ([#71264](https://github.com/anomalyco/opencode/pull/71264))\n- Enable OpenCode Go limit, access-refusal, and balance notices by default, showing reset times, plan names, and next-step actions. ([#69619](https://github.com/anomalyco/opencode/pull/69619))\n- List Claude Agent ahead of API key under Anthropic in `/connect`, show full wrapped plan notices during OAuth sign-in, and wrap clipped skill descriptions below the Skills list. ([#70136](https://github.com/anomalyco/opencode/pull/70136), [#71404](https://github.com/anomalyco/opencode/pull/71404))\n- Upgrade OpenTUI to `0.9.18`, preventing WSLg clipboard crashes, improving focus reporting in Konsole, Zellij, and mosh, fixing Sixel images, reading terminal size when stdout is piped, and supporting `#` in project paths. ([#71349](https://github.com/anomalyco/opencode/pull/71349))\n- Add opt-in **Fold compactions** and **Terminal result badges** toggles under **Experiments**. ([#70462](https://github.com/anomalyco/opencode/pull/70462))\n\n#### Bug fixes\n\n- Keep pinned sessions and `<leader>1–9` slots beyond the first 50 sessions visible after restart. Thanks [@OpeOginni](https://github.com/OpeOginni). ([#71012](https://github.com/anomalyco/opencode/pull/71012))\n- Preserve stashed prompts across concurrent terminals and isolate tabs and terminal selections per remote `--server` URL. ([#70886](https://github.com/anomalyco/opencode/pull/70886))\n- Wait for the target session before mounting with `--continue`, page older prompts in the timeline dialog, and fall back to raw source instead of closing when Mermaid layout fails. ([#71300](https://github.com/anomalyco/opencode/pull/71300), [#71250](https://github.com/anomalyco/opencode/pull/71250))\n- Enter shell mode only when `!` is typed into an empty prompt, complete nested files in `@alias/` references, and preserve URL hostnames in collapsed `execute` calls. ([#71150](https://github.com/anomalyco/opencode/pull/71150))\n- Keep the `system` theme paste chip readable, keep the last valid `cli.json` on reload errors, show a loading state during gateway discovery, cancel OAuth when status polling fails, make the `ctrl+b` background hint appear and respond to clicks on running scripts, stop showing reset times on free-tier limits, auto-select region-allowed Go models after subscribing, and republish the theme JSON schemas on `opencode.ai`. ([#70223](https://github.com/anomalyco/opencode/pull/70223), [#69714](https://github.com/anomalyco/opencode/pull/69714), [#70967](https://github.com/anomalyco/opencode/pull/70967), [#70524](https://github.com/anomalyco/opencode/pull/70524))\n\n### Desktop\n\n#### Improvements\n\n- Rewrite OpenCode Desktop from scratch in Rust on Rune with native GPU (Metal, DX12, Vulkan) and CPU rendering, fluid motion and animations, as low as 40 MB of UI RAM on CPU rendering and 90 MB on GPU rendering as reported by Windows Task Manager (macOS Activity Monitor counts memory differently; excludes the separate `opencode` server process), up to 40% smaller installers, and no Chromium spawned at startup. Settings, tabs, drafts, panels, plugins, and servers migrate automatically from v2.5.1. ([#70567](https://github.com/anomalyco/opencode/pull/70567))\n- Embed the WebAssembly Rune Web app in `opencode serve` with cookie-free pairing, an in-app server connect screen, update toasts, offline recovery, video previews, and a mobile touch bar for the terminal. ([#70593](https://github.com/anomalyco/opencode/pull/70593))\n- Add experimental Psychoscript GUI plugins (`./gui-experimental` and `plugin.toml`, zero-build plain `.js`) from local sidecars with capability trust prompts, live hot reload (`--plugin-hot`), 19 contribution points, and 15 named slots (including `sidebar.footer`), using the same contract as built-in plugins. Open **View → Toggle Developer Tools** to access the **Plugin Inspector** and inline JS REPL. ([#70596](https://github.com/anomalyco/opencode/pull/70596), [#70624](https://github.com/anomalyco/opencode/pull/70624))\n- Upgrade Automations with a full-width workbench, full inline scripts and arguments, a session automations list in the **Details** side panel, and cleaner wake notices. ([#70829](https://github.com/anomalyco/opencode/pull/70829), [#71941](https://github.com/anomalyco/opencode/pull/71941))\n- Rework Desktop navigation around **Tabs** (Top default, or Side) and a streamlined **Sidebar** list (**Pinned** and **Recent** newest first) under **Settings → Preferences** (**Layout** and **Tab position**), with status dots on icons and animated rows. ([#71934](https://github.com/anomalyco/opencode/pull/71934), [#71992](https://github.com/anomalyco/opencode/pull/71992))\n- Move the built-in browser to an isolated, OS-sandboxed engine with H.264, AAC, and HEVC playback across macOS, Windows, and Linux, importing existing Electron cookies on first start. ([#70734](https://github.com/anomalyco/opencode/pull/70734))\n- Open clicked web links in your OS default browser by default, with `Shift`+click or a right-click menu (**Open link**, **Open in OpenCode\'s browser**, **Copy link**) to use the built-in browser. ([#71939](https://github.com/anomalyco/opencode/pull/71939))\n- Add speaker badges and one-click mute on browser tabs and sessions, plus **Settings → Browser → Sound** (agent-opened pages start muted by default). ([#71091](https://github.com/anomalyco/opencode/pull/71091))\n- Make permission prompts more compact with action buttons below scrollable commands and scripts, **Allow always** as primary when a saved rule applies (with **Allow once** in the menu), and name, schedule, and script rows for automations. ([#71526](https://github.com/anomalyco/opencode/pull/71526))\n- In **Tabs** mode, drag any tab off the strip into a new window or into another window. Restore closed windows (up to the last 10, including tabs, panes, and unsent drafts) from the 8-second Undo toast or **Reopen closed window**, and reopen closed draft tabs (with attachments) for up to 7 days with `Cmd/Ctrl+Shift+T`.\n- Open Desktop and Web straight into a restored tab or new draft, and open a new draft when closing the last tab (`Cmd+B` or `Alt+Home` opens Search sessions). Cache the last 30 viewed sessions for instant offline reading, including after a restart. ([#71475](https://github.com/anomalyco/opencode/pull/71475))\n- Add integrated local Hex voice dictation (`⇧⌘M` / `Ctrl+Shift+M`, toggle or hold-to-talk) with live text streaming above the composer and timeout recovery. The mic button stays hidden and the shortcut does nothing when Hex is missing; on Windows, an installed Hex auto-launches when clicked. ([#71204](https://github.com/anomalyco/opencode/pull/71204), [#71994](https://github.com/anomalyco/opencode/pull/71994))\n- Move Word, Excel, and PowerPoint previews to a lazy-downloaded native GPU renderer, add safe zero-script HTML previews, and replace the terminal emulator with native Ghostty-VT (configurable leader key, Side or Bottom placement, Option-as-Meta, and opt-in Windows shell command marks).\n- Add smaller binary delta updates, in-app updates for writable Linux AppImages and unpacked `.tar.zst` installs, Linux `glibc 2.31` compatibility, and a native Windows installer that swaps Electron in place. ([#70702](https://github.com/anomalyco/opencode/pull/70702))\n- Add the `packages.<system>.desktop` Nix flake package and fix Nix build and runtime packaging. Thanks [@jerome-benoit](https://github.com/jerome-benoit). ([#70588](https://github.com/anomalyco/opencode/pull/70588), [#70251](https://github.com/anomalyco/opencode/pull/70251))\n- Add **Settings → Notifications → Message previews** (on by default) to show single-line reply and error previews; turn it off to hide details and quick-allow buttons while screen-sharing. ([#70818](https://github.com/anomalyco/opencode/pull/70818))\n- Add **Settings → General → Close to system tray** on Windows (off by default). ([#71692](https://github.com/anomalyco/opencode/pull/71692))\n- Overhaul the **Context** panel with a proportional usage map, growth strip, source breakdown, raw-context viewer, and JSON export.\n- Render fenced `ui` code blocks in replies as themed, read-only layout mockups; disable the `rune-ui` plugin for raw code blocks.\n- Add **Settings → Appearance → Renderer** (`Automatic`, `GPU`, `CPU`), **Text rendering** modes (Windfoil default on Windows and Linux; CoreText antialiased default on macOS), and a **Cycle text rendering** command.\n- Open or reveal files from inline diffs, quote selected text from Markdown previews, click anywhere on images or Mermaid diagrams to open the lightbox, and adjust Files-panel video playback speed (`0.25×–2×`). ([#71845](https://github.com/anomalyco/opencode/pull/71845), [#71808](https://github.com/anomalyco/opencode/pull/71808))\n- Hover prompts for send time and **Copy** / **Fork** / **Undo**, follow \'Forked from\' links, spot unsent drafts in the sidebar, see what a session is waiting for, track running image and video jobs in the activity capsule, see results and errors first in Execute cards, and start Find at the first visible match (`⌘G` / `⌘⇧G`). ([#71514](https://github.com/anomalyco/opencode/pull/71514), [#71654](https://github.com/anomalyco/opencode/pull/71654))\n- Add `/cd`, `/pair`, and `/feedback` slash commands, inline audio paste, Markdown in user messages, mark as read/unread, back/forward history buttons, drag-to-reorder favorite models, send-without-scrolling (`Ctrl+Enter` on macOS, `Alt+Shift+Enter` elsewhere), `--no-local-server`, and `--read-only`. ([#71601](https://github.com/anomalyco/opencode/pull/71601))\n- Add **Smooth timeline** (on by default on hardware GPUs) and opt-in toggles under **Settings → Experimental**: **Styled menus** (on by default on macOS), **Snooze tabs**, **High-readability timeline**, **Timeline icon tiles**, **Find previews**, **Sources**, **Model favorites**, **Media in the timeline** (with `/media` and inline chat-video fullscreen when `session_asset` is also enabled), and project-less sessions (`no_project`). ([#71507](https://github.com/anomalyco/opencode/pull/71507), [#71430](https://github.com/anomalyco/opencode/pull/71430))\n- Note on experimental desktop items: the experimental MCP Apps plugin is not yet ported to Rune and will return soon, and **New Code Mode timeline** now defaults to on (still toggleable under **Settings → Experimental**).\n\n#### Bug fixes\n\n- Isolate multi-server state (tabs, drafts, terminals, MCP servers, browser tabs, review diffs, and composer secrets) per server, fix `*.localhost` and dual-stack routing, and redact credentials from server labels. ([#71910](https://github.com/anomalyco/opencode/pull/71910))\n- Disable desktop auto-updates on Nix installs and when `OPENCODE_DISABLE_AUTOUPDATE` is set, and add Nushell login-shell environment probing. ([#71700](https://github.com/anomalyco/opencode/pull/71700))\n- Keep sessions with running background scripts or non-persistent shells marked as active instead of idle. ([#67536](https://github.com/anomalyco/opencode/pull/67536))\n- Stop showing misleading reset times on free-tier limit messages. ([#70967](https://github.com/anomalyco/opencode/pull/70967))\n\n### SDK\n\n#### Improvements\n\n- Add generated client methods for `experimental.generate.speech`, `experimental.generate.transcription`, `experimental.automation.update`, `experimental.session.asset`, and `experimental.location.scratch`, plus optional `files` and `skills` on `session.generate`. ([#70112](https://github.com/anomalyco/opencode/pull/70112), [#71141](https://github.com/anomalyco/opencode/pull/71141))\n- Add `Api.make`, `await using` (`Symbol.asyncDispose`) on Promise clients, Effect `Duration.Input`, opt-in `async` tool calling, OpenAI `videoRead()`, and pooled WebSockets in `@opencode/ai`. ([#69747](https://github.com/anomalyco/opencode/pull/69747), [#69239](https://github.com/anomalyco/opencode/pull/69239))\n\n#### Bug fixes\n\n- Wait the full 11.5-second shutdown deadline before forcing a stop in `@opencode/client`, and add a troubleshooting link on unsupported-CPU crashes. ([#69720](https://github.com/anomalyco/opencode/pull/69720))\n- Send 20-second keepalive frames on idle persistent terminal WebSockets so reverse proxies do not drop quiet terminals, resolve voice discovery in the request\'s workspace location, and return `409 Conflict` from experimental `DELETE /api/experimental/blob/:blobID` while a blob is still referenced by a session. ([#70302](https://github.com/anomalyco/opencode/pull/70302), [#67909](https://github.com/anomalyco/opencode/pull/67909))\n\n### Extensions\n\n#### Improvements\n\n- Replace `@opencode/plugin/gui*` with Psychoscript authoring types under `@opencode/plugin/gui-experimental/*` and `plugin.toml` manifest support with GUI-only reloads; legacy GUI bundles log a warning while `server` and `tui` keep loading. ([#70590](https://github.com/anomalyco/opencode/pull/70590))\n- Add the `experimental.step` session hook, expose `experimental.generate.transcription` to Promise plugins, and add optional `notice` support to OAuth authorization results. ([#70824](https://github.com/anomalyco/opencode/pull/70824), [#68726](https://github.com/anomalyco/opencode/pull/68726))\n- Group the VS Code extension\'s commands under the `OpenCode` category in the Command Palette. ([#71396](https://github.com/anomalyco/opencode/pull/71396))\n\n#### Bug fixes\n\n- Translate `Session.NotFoundError` to the public error matching `isSessionNotFoundError` for Promise plugins, and forward `context.signal` to Promise tools. ([#70874](https://github.com/anomalyco/opencode/pull/70874))'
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
      'lastOkAt': '2026-12-18 00:46',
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
      'lastOkAt': '2026-12-18 00:46',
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
      'lastOkAt': '2026-12-18 00:46',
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
      'lastOkAt': '2026-12-18 00:46',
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
      'lastOkAt': '2026-12-18 00:46',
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
      'lastOkAt': '2026-12-18 00:46',
      'entryCount': 100,
      'entries': [
        {
          'version': '5.13.2',
          'title': '5.13.2 版本发布 🚀（2026-12-17）[灰度中]',
          'date': '2026-12-17',
          'dateRaw': '2026-12-17',
          'tags': [],
          'url': 'https://www.codebuddy.cn/docs/workbuddy/Changelog#_5-13-2-版本发布-🚀-2026-12-17-灰度中',
          'body': '- 优化桌面端个人微信分享检测机制，改为展开分享菜单时按需检测，减少窗口切换与文件预览时的界面卡顿\n- 优化长会话历史消息恢复能力，默认可保留并回放的历史记录上限提升至 2000 条\n- 修复分享会话后点击「回 WorkBuddy 继续聊」未回到首页且输入框预填内容丢失的问题\n- 修复任务分组关联 Git 目录后创建分支失败的问题\n- 修复资料库页面使用「一键做同款」时因数据权限校验受阻导致无法正常复刻的问题\n- 修复资料库产物上传及分享时默认可见范围未遵循系统默认权限设置的问题\n- 修复长会话短暂停顿后继续对话时历史上下文被异常裁剪、导致积分消耗异常升高的问题\n- 修复专家团及子任务在会话间来回切换或查看成员详情时，已完成任务的积分消耗重复累计并异常上涨的问题\n- 修复本地会话使用资料库上传等内置工具时偶现提示「工具不存在」导致写入失败的问题\n- 修复已发布的存量网页应用因类型校验被限制而无法继续发布的问题，同时明确新建应用仅支持绑定单一类型\n- 修复多图预览与页面优化任务中 AI 反复看图、进度停滞并导致积分异常高消耗的问题'
        },
        {
          'version': '5.13.1',
          'title': '5.13.1 版本发布 🚀（2026-12-10）',
          'date': '2026-12-10',
          'dateRaw': '2026-12-10',
          'tags': [],
          'url': 'https://www.codebuddy.cn/docs/workbuddy/Changelog#_5-13-1-版本发布-🚀-2026-12-10',
          'body': '- 修复专家团任务终止后子成员详情页仍在计时的问题\n- 修复关闭锁屏运行后定时任务仍在锁屏状态下执行的问题\n- 修复升级后部分会话无法打开的问题\n- 修复 AI 编辑 HTML 页面时重复打开新页签、标签栏堆积，以及使用 Cmd+Enter 发送后对话输入框残留选区和指令的问题\n- 修复侧边任务栏移动历史会话分组失败但显示成功的问题\n- 修复历史会话恢复失败时错误提示信息不足的问题\n- 修复网络盘工作区中会话加载失败、无法发起对话的问题\n- 修复项目任务加载状态显示位置偏移到内容区左上角的问题'
        }
      ]
    }
  ]
};
