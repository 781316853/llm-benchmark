// 注:本文件供页面加载,由 scripts/lib/changelog.js 每次抓取后自动派生,请勿手改。
// 每个工具只保留最近 2 条(页面显示上限)+ entryCount(全量条数);
// 全量历史见同目录 changelog.js(抓取端合并基线,页面不加载)。
window.CHANGELOG = {
  'updated': '2026-12-16',
  'refreshedAt': '2026-12-17 03:03',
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
      'lastOkAt': '2026-12-17 03:03',
      'entryCount': 138,
      'entries': [
        {
          'version': '0.178.0',
          'title': '0.178.0',
          'date': '2026-12-15',
          'dateRaw': '2026-12-15T22:15:36Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.178.0',
          'body': '新功能\n- 对于未配置模型的符合条件的个人和企业账户，新聊天默认使用 GPT-6.3 Astra。在此会话中选择“试用”即可切换，而无需更改您保存的默认设置。（ #67276 、#67370 、#67380 ）\n- 在受支持的聊天中，单独运行 /goal ，然后发送您的任务。使用 /persistent 切换持久模式，使用 Tab 键引导当前回合，即使在休眠状态下也可以。（ #67312 、#67313 、#67314 、#67315 ）\n- Windows 用户现在可以通过实验性的 /agents 集成打开云端聊天。在云端聊天中，键入 $ 可选择已上传的技能、内置的 ChatGPT 技能或来自已安装插件的技能。（ #66826 、 #66867 、 #66941 、 #67294 ）\n- 在本地聊天中，无需启用实验性设置或重启 Codex，即可从 /statusline 中选择自定义 MCP 页脚。（ #66774 ）\n- /status 显示受支持的提供商和网关的月度支出。Codex 会在您达到支出限额的 70% 和 85% 时发出警告。（ #66752 、#66772 、#66783 ）\n- codex exec --json 报告之前缺少的工具调用、钩子提示和子代理活动。它还会对警告进行标记，以便脚本能够将它们与错误区分开来。（ #66906 ）\n错误修复\n- 切换、恢复或分叉聊天会保留每个聊天的权限和工作区文件夹。如果 Codex 在重新连接后无法确认权限更改，则会保留排队的提示。（ #67507 、#67508 、#67511 、#67512 、#67519 ）\n- codex exec resume和codex exec fork会保留已保存的模型、提供商和推理工作量，除非被覆盖。两者现在都会将管道输入附加到显式提示中。( #66960 、 #67523 )\n- codex exec 会等待活动目标的后续回合，然后再返回最终答案。( #66928 )\n- 重新连接到云端可恢复错过的回复，并使您的草稿保持可编辑状态。当 Codex 无法判断消息是否已送达时，它会保留消息以供审核。( #67295 、 #67361 )\n- 当可写文件夹重叠时，Linux 和 macOS 沙盒会将受保护的工作区元数据保持为只读。( #66733 、 #67048 、 #67096 )\n- 在Unix上，Codex现在会在关机期间或启动失败后停止本地MCP服务器留下的子进程。( #66779 )\n文档\n- 自定义状态行指南介绍了如何检查Codex客户端支持哪些UI元素，以及如何处理旧版客户端。（ #66773 ）\n- 应用服务器参考介绍了在阅读聊天历史记录时如何按需加载图像和工具输出。（ #66785 、#67260 ）\n杂项\n- Linux x86-64 musl 构建现可在缺少 AVX 或 BMI2 的较旧 CPU 上运行。（ #66998 ）\n- 现在，exec 服务器默认情况下每个连接最多可同时处理 32 个请求。文件更改和对每个进程的标准输入的写入仍按顺序运行。（ #66666 、#67159 、#67263 ）\n变更日志\n完整变更日志：rust-v0.177.0...rust-v0.178.0\n- #66606 在托管轮转交接期间保留代理消息 @jif-oai\n- #66608 将 aws-config 升级到 1.8.13 @andy-tang-oai\n- #66615 使 exec-server 文件打开操作安全，以便取消 @anp-oai\n- #66620 将MCP工具调用事件助手与资源操作共享 @jif-oai\n- #66624 使 Guardian 检查点恢复预期明确 @jif-oai\n- #66626 处理网络批准及其遥测结果 @jif-oai\n- #66630 合并 view_image 详细信息和解析测试 @jif-oai\n- #66631 在线程轮次元数据中显示生成的图像 @btraut-openai\n- #66635 在上下文用户消息中整合旧版警告检测 @jif-oai\n- #66636 在对话历史记录中集中处理工具调用和输出匹配 @jif-oai\n- #66637 使用信号量将会话网络批准序列化 @jif-oai\n- #66638 过滤工具调用元数据时避免不必要的克隆 @jif-oai\n- #66639 一次性规范化不支持的图像和音频 @jif-oai\n- #66640 确保 TUI 提示文本在有色背景上仍清晰可读 @fcoury-oai\n- #66644 按所选视图的后端路由 TUI 对话 @bc-openai\n- #66647 测试网络批准读取是否等待会话策略提交 @jif-oai\n- #66650 为 Guardian 探针比较添加指标 @jif-oai\n- #66651 稳定安全缓冲重试确认快照 @jif-oai\n- #66656 在回合元数据中汇总中间活动 @btraut-openai\n- #66664 在 exec-server 写入和复制中拒绝 FIFO 目标 @jif-oai\n- #66666 在 exec-server 中保留文件系统变更顺序 @jif-oai\n- #66668 避免在统一执行中复制命令输出 @jif-oai\n- #66669 在多代理工具之间共享 JSON 输出处理 @jif-oai\n- #66672 刷新回合差异时减少路径处理 @jif-oai\n- #66675 在 Codex 升级过程中固定 Linux 沙盒帮助程序 @iceweasel-oai\n- #66676 发生错误后，继续清理过期的帮助程序目录 @chess-oai\n- #66678 在线程轮转元数据中显示子代理活动 @btraut-openai\n- #66685 在同步审核和异步评分之间共享 Guardian 弹性限制 @ioanbudea-OAI\n- #66686 在基线仓库中忽略 Git 替换引用 @andy-tang-oai\n- #66689 在启动时恢复被拒绝的配置服务器 OAuth 授权 @vishnu-oai\n- #66691 将未收集的代码模式单元格报告为不可用 @euroelessar\n- #66692 将网页搜索详情归入每个项目的单次元数据记录 @btraut-openai\n- #66693 在冷恢复时使用基本 WebSocket 预热 @bkotsopoulos\n- #66696 将 macOS 版本签名和验证提取到复合操作中 @tarunoai\n- #66699 在TUI树布局中缓存固有高度测量值 @joesavona\n- #66700 从 MCP 绑定捕获中移除 JSON 大小遥测数据 @dkovalenko-oai\n- #66701 当线程无法使用 Search MCP 时，回退到原生网页搜索 @willson-oai\n- #66702 允许通过本地应用网关搜索 MCP @willson-oai\n- #66707 更新 Windows CI 设置和文件系统回归测试 @chess-oai\n- #66710 在活动的 MCP 调用期间采用应用工具目录更新 @fahad-OAI\n- #66713 重试瞬态 WinGet fork 同步失败 @imac-oai\n- #66714 第一次提交后关闭 TUI 入门提示 @imac-oai\n- #66721 通过命令身份验证的模型提供商支持Daybreak @pash-openai\n- #66723 将命令/执行工作区的写入范围限定为所选项目 @dkovalenko-oai\n- #66724 提取请求准备助手并添加预热测试控件 @bkotsopoulos\n- #66725 将选择加入的工作空间根目录添加到钩子输入 @Aismit\n- #66731 在客户端断开连接时取消一次性模糊文件搜索 @chess-oai\n- #66732 将回合和工具调用 ID 传递给时间提供方 @euroelessar\n- #66733 加强工作区元数据的沙盒写入保护 @viyatb-oai\n- #66734 防止文件系统监视清理延迟 SessionEnd 钩子 @etraut-openai\n- #66735 为网络代理添加一个仅用于测试的凭据文件掩码器 @viyatb-oai\n- #66736 使用 VTE 0.76.0 通过 SSH 保留原生滚动回显 @apanasenko-oai\n- #66737 在原生云会话中使用内置状态行 @joesavona\n- #66738 对自定义 TUI 状态行遵循应用服务器策略 @joesavona\n- #66740 为根持久回合添加模型目录时间预算 @rka-oai\n- #66742 初始清单同步后重新验证插件推荐 @apanasenko-oai\n- #66743 减少技能发现过程中的文件系统工作 @chess-oai\n- #66744 为活动模型发现搜索 MCP 工具 @fahad-OAI\n- #66749 对根写入配置文件强制执行沙盒模式允许列表 @aionescu-oai\n- #66750 为 HTTP MCP 发现重用执行器配置读取 @won-openai\n- #66752 在TUI中显示自定义提供商的月度支出 @alexsong-oai\n- #66753 在所选环境中解析图像编辑路径 @sayan-oai\n- #66758 在应用服务器回合元数据中显示文件编辑 @btraut-openai\n- #66761 根据首次保存的提示命名云端线程 @bc-openai\n- #66762 在 Codex 终端之间移交实时语音 @bc-openai\n- #66763 在撰写器和编辑器之间共享已解析的 TUI 键映射 @bc-openai\n- #66766 对于完全匹配线程 cwd 的情况，跳过文件系统规范化 @charliemarsh-oai\n- #66770 解析模型上下文时，截断工具补全负载 @owenlin0\n- #66771 将引擎计时归因于回合关键路径上的采样 @akak-oai\n- #66772 在TUI中发出即将达到提供商月度支出限额的警告 @alexsong-oai\n- #66773 为UI扩展提供TUI渲染合约的版本控制 @joesavona\n- #66774 默认启用自定义MCP状态行提供程序 @joesavona\n- #66775 改进内嵌音频的上下文令牌估算 @wei-openai\n- #66779 清理 Unix 上的本地 stdio MCP 子进程 @charliemarsh-oai\n- #66782 跳过 ChatGPT 移动端远程控制的 MCP 启动通知 @apanasenko-oai\n- #66783 从托管网关读取使用量和支出限额 @alexsong-oai\n- #66784 在 Windows 沙盒设置中遵循已配置的读取根目录 @zm-oai\n- #66785 推迟加载应用服务器线程历史记录列表中的内嵌图像 @prajna-oai\n- #66789 在 TUI 线程切换中保留子代理和侧边聊天视图 @bc-openai\n- #66792 在“Agent 概览”搜索编辑中重复使用第一个历史记录批次 @bc-openai\n- #66793 修复 Windows 守护进程启动时的 PID 文件发布问题 @etraut-openai\n- #66794 为 Agent Command Center 添加 g 和 G 导航 @bc-openai\n- #66796 在 TUI 中保留云插件和连接器的提及内容 @bc-openai\n- #66798 公开线程项修订，以便在恢复过程中重复使用缓存 @jimmyl-oai\n- #66812 在应用服务器回合元数据中显示 MCP 工具调用 @btraut-openai\n- #66818 允许房东禁用应用程序工具预准功能 @rhan-oai\n- #66826 支持在云端 TUI 线程中提及上传的技能 @bc-openai\n- #66830 修复应用服务器测试中的 JSON-RPC 响应匹配 @euroelessar\n- #66831 在 TUI 中立即显示线程重命名 @bc-openai\n- #66839 抑制独立子代理压缩的完成报告 @jif-oai\n- #66848 在条件中断测试中将用户输入保持在队列中 @jif-oai\n- #66860 切换到云端时将 TUI 提示排队 @bc-openai\n- #66867 在 Windows TUI 中启用实验性云后端 @bc-openai\n- #66900 在新会话加载时保持命令中心停靠栏可见 @imac-oai\n- #66901 在命令中心显示任务启动进度 @imac-oai\n- #66903 TUI 记录中的批量行滚动 @etraut-openai\n- #66904 在会话命令中按名称解析本地 codex 执行会话 @etraut-openai\n- #66906 在 codex exec --json 中报告更多工具和子代理活动 @etraut-openai\n- #66907 为本地 CLI 线程添加选择加入的搜索 MCP 首选项 @willson-oai\n- #66924 在应用服务器轮次元数据中显示工具卡片 @btraut-openai\n- #66925 使 Guardian 直接审核准备工作明确化 @swastik-oai\n- #66926 支持监护人审核已录制的原生代理调用 @swastik-oai\n- #66928 使 codex exec 在所有活动目标回合中持续运行 @etraut-openai\n- #66931 在守护进程启动指标中对应用服务器的早期退出进行分类 @etraut-openai\n- #66932 为原生云线程添加仅显示预览 @bc-openai\n- #66934 重试 transient rusty_v8 发布资产下载失败 @imac-oai\n- #66935 为分组技能目录添加插件元数据 @adaley-openai\n- #66936 让 skills.read 按名称打开主机技能 @adaley-openai\n- #66937 重新绘制因宽字符重叠而暴露的样式化空格 @fcoury-oai\n- #66941 支持在云端线程中提及已安装插件的技能 @bc-openai\n- #66943 让 Linux 沙盒工作负载与其启动器绑定 @jackz100\n- #66947 添加托管的 MCP 工具卡，以转换元数据 @btraut-openai\n- #66951 当服务器释放缓冲时隐藏安全缓冲 UI @jif-oai\n- #66956 按 ChatGPT 账号路由策略发现 @jackz100\n- #66958 告知 Guardian 审核人员不要执行建议的操作 @felixxia-oai\n- #66960 在 codex exec 中保留已保存的模型设置 @etraut-openai\n- #66966 当 skills.read 可用时，按名称列出主机技能 @adaley-openai\n- #66968 通过 HTTPS 代理传递基于文件的凭据 @viyatb-oai\n- #66969 显示终端速率限制错误的重试指南 @etraut-openai\n- #66970 为 TUI 启用主动 Tempest 审核 @bc-openai\n- #66971 将默认 shell 检测移出异步工作线程 @zm-oai\n- #66972 加载插件时重用已发现的技能根 @zm-oai\n- #66973 通过经过身份验证的网关转发 OpenAI 凭据 @smurching-oai\n- #66974 在 macOS Cargo 发布版本中跳过 rusty_v8 Git 子模块 @imac-oai\n- #66979 跳过重复功能设置的冗余配置重新加载 @bz-openai\n- #66985 上传 macOS 发布包前等待构件 DNS @imac-oai\n- #66987 在持有者身份验证和基本身份验证中支持文件凭据占位符 @viyatb-oai\n- #66989 添加仅用于测试的支持，以便按插件对提示目录技能进行分组 @adaley-openai\n- #66993 在Guardian异步评分器中对预先审核进行预算 @ioanbudea-OAI\n- #66994 独立于权限检查托管工作树源信任 @etraut-openai\n- #66995 对读取请求重用沙盒文件系统助手 @dkovalenko-oai\n- #66997 为 skills.list 添加插件筛选 @adaley-openai\n- #66998 为 Linux musl 版本保留基准 x86-64 兼容性 @etraut-openai\n- #66999 显示网关支出限额错误，并提供可操作的指导 @alexsong-oai\n- #67005 从“命令中心”打开云任务时预览云任务 @bc-openai\n- #67010 纠正代码模式下的 shell 输出预算描述 @anp-oai\n- #67019 为分组技能目录添加预算渲染 @adaley-openai\n- #67023 在 HTTP 回退冷却后重试响应 WebSocket @apanasenko-oai\n- #67029 添加对保存第二个 ChatGPT 登录信息的支持 @dhruvgupta-oai\n- #67030 在增量工具更新中报告延迟工具 @akira-oai\n- #67043 在主机轮换过程中保持 Linux 沙盒凭据文件被屏蔽 @viyatb-oai\n- #67048 在临时写入授权中保留沙盒元数据保护 @viyatb-oai\n- #67052 在世界状态中渲染分组技能目录 @adaley-openai\n- #67057 跟踪步骤准备时间和候选选择 @dozaki-openai\n- #67060 在 TUI 重新连接失败后添加重试和退出选项 @etraut-openai\n- #67066 在本地和云端对话之间共享模型默认值 @bc-openai\n- #67074 当轮次先到达时，跳过推测性WebSocket预热 @charliemarsh-oai\n- #67075 测量第一轮等待时间，以用于启动 WebSocket 预热 @charliemarsh-oai\n- #67076 使技能目录布局可按模型进行配置 @adaley-openai\n- #67077 接受具有未知质量值的图像响应 @alicec-oai\n- #67096 在重叠的 Seatbelt 授权之间保留写入限制 @viyatb-oai\n- #67107 将命令环境设置推迟到沙盒化凭据文件子进程@viyatb-oai\n- #67125 通过 Responses WebSocket 转发提交者会话归因 @kev-oai\n- #67130 当沙盒元数据无法解析时，保持可写根目录可见 @viyatb-oai\n- #67139 在代理消息上唤醒空闲的托管根 @jif-oai\n- #67142 在 Dot 镜像重新连接测试中使用稳定的固定身份验证 @jif-oai\n- #67159 在 exec-server 中保留 stdin 写入顺序 @jif-oai\n- #67227 关闭链接后恢复之前的侧边栏视图 @fcoury-oai\n- #67243 添加Bazel架构导出器和仅用于分析的CI检查 @aibrahim-oai\n- #67245 Box TUI 侧边栏代理导航未来功能 @aibrahim-oai\n- #67246 在测量和重绘中重复使用TUI UI树布局 @joesavona\n- #67248 提前分配 TUI 行宽，并对照 Chromium 进行验证 @joesavona\n- #67257 对TUI根会话状态使用每个线程的存储@bc-openai\n- #67259 减少包的冒烟测试工作并精简 Bazel V8 签出 @aibrahim-oai\n- #67260 在thread/items/read中支持图像和输出延迟 @charliemarsh-oai\n- #67261 在 turn/steer 成功时更新线程最新性 @charliemarsh-oai\n- #67262 为凭据文件添加可选的 Seatbelt 保护 @viyatb-oai\n- #67263 默认启用并发 exec-server 请求 @jif-oai\n- #67268 在整个导航过程中保持订阅的可见云端线程 @bc-openai\n- #67272 为 Codex CLI 套件批量选择 Bazel libtest 分片 @aibrahim-oai\n- #67273 根据规范执行器路径解析插件指标 @wiltzius-openai\n- #67275 根据完整帧估算流式传输的WAV音频令牌 @ax-openai\n- #67276 将GPT-6.3 Astra添加到Codex模型目录 @andrewgu-oai\n- #67278 在临时线程上支持固定的动态工具目录 @Aismit\n- #67279 在实验性回合摘要页面上显示项目修订版本 @btraut-openai\n- #67280 按Bazel分片对登录测试进行分组，并将大型套件拆分到多个工作进程中 @aibrahim-oai\n- #67284 加快包的冒烟测试构建速度 @aibrahim-oai\n- #67285 按TUI线程视图跟踪任务根目录 @bc-openai\n- #67286 将插件实例化提取到专用crate中 @TAFOYA-OAI\n- #67288 为线程重新附加添加扩展生命周期钩子 @chiam-oai\n- #67290 卸载仅有进度观察器的空闲 V2 子线程 @dkovalenko-oai\n- #67291 让 TUI 子代理的导航状态与其任务保持一致 @bc-openai\n- #67292 当密封的实时交接被取消时，要求恢复 @owenlin0\n- #67294 在云端提示中支持内置 ChatGPT 技能 @bc-openai\n- #67295 重新连接到云时保持转录的连续性 @bc-openai\n- #67298 根据所选的 ChatGPT 账号验证 Dot 房间访问权限 @fcoury-oai\n- #67303 使面向模型的 ID 映射可序列化并共享分配逻辑 @zm-oai\n- #67304 将继承的 Bazel 跳过过滤器范围扩展到两个 Windows 测试目标 @aibrahim-oai\n- #67305 不选择可见的云线程即可预加载它们 @bc-openai\n- #67306 为代理文件凭据添加按命令撤销功能 @viyatb-oai\n- #67312 为TUI添加/persistent切换选项 @etraut-openai\n- #67313 显示持久回合状态，并在TUI中让Tab键进行导航 @etraut-openai\n- #67314 在TUI中使用/goal启用持久模式 @etraut-openai\n- #67315 对符合条件的新TUI聊天中的目标使用持久模式 @etraut-openai\n- #67320 当客户端恢复正在运行的线程时，重播未完成的项目 @owenlin0\n- #67321 在发生短暂的 GitHub 下载失败时，重试 macOS 语音发布版本构建 @imac-oai\n- #67322 安装和删除远程插件包及其收据 @TAFOYA-OAI\n- #67324 屏蔽整个凭据文件时保留尾部换行符 @viyatb-oai\n- #67328 当用户转向时，保持应用验证提示处于打开状态 @hlevy-openai\n- #67337 在 ThreadState::default() 中初始化 response_tasks @seanh-oai\n- #67338 当账户凭据刷新失败时，延迟 Statsig 设置 @iceweasel-oai\n- #67347 将父级推理密文从 Guardian 历史记录中排除 @owenlin0\n- #67348 验证应用服务器配置覆盖，并保留已保存的守护进程切换 @bc-openai\n- #67349 对 TUI 操作使用当前聊天设置，并在本地重新加载偏好设置 @etraut-openai\n- #67350 为 rollout 大小直方图添加 1.5、3 和 5 MiB 的存储桶边界 @owenlin0\n- #67352 在Guardian要求提供评分审核的理由时进行更新 @aqin-oai\n- #67353 在 AGENTS.md 说明之前添加额外上下文 @dylan-hurd-oai\n- #67359 将 rmcp 升级到 3.12.1 并保持 MCP 客户端兼容性 @callie-openai\n- #67360 对于 TUI 中预加载的云端线程，按需分页显示较早的历史记录 @bc-openai\n- #67361 在连接到云端时，保持 TUI 草稿可编辑 @bc-openai\n- #67365 为指挥中心订阅跟踪可见的云线程 @bc-openai\n- #67370 在 TUI 中提供仅限线程的 GPT-6.3 Astra 试用版 @bc-openai\n- #67380 按套餐选择 TUI 模型默认值，并尊重升级选择退出 @bc-openai\n- #67412 使用 Bazel 为代码模式主机的 Cargo 构建构建沙盒化的 V8 @seanh-oai\n- #67501 停止继承源回合的访问程序，用于Composer预测 @keyz\n- #67507 将TUI权限范围限定为活动线程 @etraut-openai\n- #67508 在TUI中切换线程时保留已保存的权限 @etraut-openai\n- #67511 在 TUI 中恢复线程时保留已保存的工作区根目录 @etraut-openai\n- #67512 在 TUI 会话分叉中保留父级权限和工作区根目录 @etraut-openai\n- #67519 保留已保存的权限，并在Codex分支中验证覆盖 @etraut-openai\n- #67523 在 exec resume 和 exec fork 中将管道 stdin 追加到显式提示中 @etraut-openai',
          'h': '1fef7b57'
        },
        {
          'version': '0.178.0-alpha.5.2',
          'title': '0.178.0-alpha.5.2',
          'date': '2026-12-15',
          'dateRaw': '2026-12-15T03:50:10Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.178.0-alpha.5.2',
          'body': '0.178.0-alpha.5.2 版本',
          'h': '2ae0801e'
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
      'lastOkAt': '2026-12-17 03:03',
      'entryCount': 284,
      'entries': [
        {
          'version': '2.1.349',
          'title': 'v2.1.349',
          'date': '2026-12-16',
          'dateRaw': '2026-12-16T18:15:07Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.349',
          'body': '## What\'s changed\n\n- Added subscribing to events from MCP servers (opt-in beta on Pro, Max and Ultra). See https://code.claude.com/docs/en/mcp, and share feedback at https://github.com/anthropics/claude-code/issues\n- Added Claude Platform, a built-in plugin that searches the Claude API docs as you build, on Pro, Max and Ultra in interactive terminal sessions; turn it off in `/plugin`\n- Added a sign-in prompt when an MCP server or a claude.ai connector asks for authentication during a tool call\n- Added `CLAUDE_CODE_WEB_SEARCH_MODEL` to choose the model that runs web searches and summarizes the results\n- Fixed Bash commands over 10,000 characters being blocked or asked about because a quoted heredoc, such as a commit message, mentions a command in your `deny` or `ask` rules (regression in 2.1.347)\n- Fixed messages failing on Amazon Bedrock and Google Cloud\'s Agent Platform when no Opus model was available and `deniedModels` blocked Sonnet (regression in 2.1.348)\n- Fixed `$PWD` in double-quoted shell aliases expanding to `/` with the sandbox on (macOS and Linux). It\'s now an empty folder; for the current folder, use single quotes (regression in 2.1.348)\n- Fixed auto mode and plan mode asking about ordinary shell commands when `permissions.blockReadsOutsideWorkingDirectories` is on. Auto mode\'s classifier now decides; `Read` still refuses outside files\n- Fixed a resumed session sometimes running a command or edit again after Claude Code was killed or crashed in the middle of a reply: Claude is now told that it may have run already\n- Fixed Claude Code turning written unicode escapes such as `\\u00e9` into characters in files, edits and commands\n- Fixed Claude replacing a long conversation with a summary on your return after you had turned idle compaction off (anthropics/claude-code#108089)\n- Fixed Claude overwriting an edit that you had saved in a small file when you @-mentioned other lines of that file, in a resumed session or after a formatter hook ran\n- Fixed sessions forked in VS Code or with the Agent SDK\'s `forkSession()` losing earlier messages after a very long message\n- Fixed lines missing on screen outside fullscreen when a reply was retried after an API error, or arrived while `Ctrl+O` or a tall panel such as `/status` was open\n- Fixed text typed while the rewind menu is open getting lost or moving the menu\'s selection: it now closes the menu and goes into the prompt\n- Fixed several lines pasted into an answer to Claude\'s question showing as one line with `�` between them\n- Fixed the IDE\'s open file or selected lines disappearing from the prompt when MCP servers reloaded in the background\n- Fixed Claude sometimes applying a queued request to a file that you opened in the IDE after sending the request\n- Fixed Claude sometimes ignoring a request typed right after a pasted email that ends in a quoted line, in the desktop app and VS Code (regression in 2.1.347)\n- Fixed Ctrl+C at an idle prompt stopping background agents for good: Claude can now resume them when you ask, also after `claude --resume`\n- Fixed subagents losing a very large starting prompt to auto-compaction, and a `/login` to another account resetting a 400K auto-compact window to 1M\n- Fixed subagents being unable to stop the background agents they started\n- Fixed subagents mixing up facts between web pages that they fetched at the same time\n- Fixed cloud session restarts leaving background agents stopped if you had written to Claude since they started, and making nested agents and forked skills start over\n- Fixed a skill with `context: fork` sometimes returning \'Skill execution completed\' or \'Command completed\' instead of its last text in `-p`, SDK, VS Code, desktop app and cloud sessions\n- Fixed skills and agents not loading from trusted folders listed in `permissions.additionalDirectories` in `.claude/settings.local.json`\n- Fixed `--fork-session` copies working on the original session\'s `/goal` while the original is still open; the goal now stays with the original, and you can set one in the copy\n- Fixed an MCP server losing all its tools when one tool is malformed, on Bedrock, Vertex and Foundry, with API keys, and with servers on the newest MCP protocol\n- Fixed MCP sign-in not asking for the scope that the server names, which could give a token that the server then refused\n- Fixed a plugin\'s `.mcpb` or `.dxt` MCP server failing to start when its manifest leaves out `args`\n- Fixed `claude plugin test` losing the end of a long report, which could hide the totals or show passing tests as failed (anthropics/claude-code#103055, anthropics/claude-code#109252)\n- Fixed `claude plugin validate` not warning about marketplace entries whose `hooks` is a file path or array, which never load\n- Fixed sandboxed Monitor tool commands always asking for permission when `sandbox.autoAllowBashIfSandboxed` is on. They now follow Bash\'s permission rules, and can still ask in a few cases\n- Fixed `-p` and SDK sessions losing a tool call when a `PreToolUse` hook deferred several in one response; the first stays deferred, and Claude is told to retry the others\n- Fixed `claude -p --resume` running a tool call that a hook had deferred but giving Claude an error instead of its result, when the same reply had made other tool calls\n- Fixed `/web-setup` uploading an expiring GitHub CLI token that cloud sessions can\'t renew. It now opens the web page for connecting GitHub instead\n- Fixed a scheduled task\'s cloud run being shown as failed after you cancelled it\n- Fixed Team and Enterprise members with a payment past due, an ended plan or no Claude Code seat being told that their organization had disabled Claude Code\n- Fixed `/code-review` saying nothing about a mistyped flag such as `--fixx`; it now names the flag and lists the valid ones\n- Fixed background sessions and agent view suggesting a restart that doesn\'t apply an update; they now name the `claude respawn` command that does\n- Fixed OpenTelemetry `api_request` events missing for stopped and retried replies, billed auto mode checks, background requests and startup checks; `request_status` marks a reply that ended early\n- Fixed `cost_usd` on an OpenTelemetry `api_request` event including earlier tries; each try now has its own event, so add up every event for a total\n- Fixed OpenTelemetry metrics leaving out background requests and replies cut off at a Claude apps gateway, and `llm_request` spans leaving out the tokens of retried, failed and stopped replies\n- Fixed some Claude Desktop sessions sending telemetry without the `OTEL_RESOURCE_ATTRIBUTES` from managed settings\n- macOS: Fixed a repeated permission dialog about `rm` on managed Macs that block programs in the home folder (regression in 2.1.347)\n- macOS: Fixed a MacBook with its lid closed sending the same long request again at each short wake, which used up usage overnight and then failed the turn\n- Linux: Fixed dev servers and other programs stopping with \'No space left on device\' because Claude Code had used up the system\'s file watches\n- Linux: Fixed `pgrep -f X` loops never ending, and `kill $(pgrep -f X)` ending Claude Code, in `claude -p \'Run X\'`, on systems whose `pgrep` has `--ignore-ancestors`\n- Remote Control: Fixed slash commands sent from the web or mobile app while Claude is working being read as plain text instead of running when the turn ends\n- Improved auto mode, when connected to Anthropic directly, to also ask you about a command it blocked in a subagent, once the subagent has finished\n- Improved cloud, `-p` and Agent SDK sessions: when a background command reaches its two-hour limit, Claude can now keep waiting for a long job, or resume it\n- Improved background commands that are stopped because memory runs low: Claude can now restart one to keep waiting for something or to resume a job\n- Windows: Improved how fast Claude Code starts after the computer restarts (x64)\n- Changed the sandbox\'s network prompt: a command to a site you haven\'t allowed now fails at once; a card asks after the turn. `Ctrl+X O` allows it this session, `Ctrl+X Y` always, and Claude retries\n- Changed the default limit on subagents running at once in a session from 20 to 64, or 32 with 4 GB of memory or less; set `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` to choose another\n- Changed commands with a long `sleep` to run instead of being blocked, now on every provider; they move to the background at their timeout, or when you send a message\n- Changed `PostToolUse` hooks to get little or no output from a command with `sleep` that moves to the background; `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` avoids this but turns off all background tasks\n- Changed interactive sessions to stop loading uninstalled plugins from a project\'s `enabledPlugins` when its `extraKnownMarketplaces` are set up. Install them, or run `/reload-plugins`\n- Changed startup to stop downloading a plugin from your own `enabledPlugins` when only the project declares its marketplace or the project sets custom environment variables; run `claude plugin install`\n- Changed sandboxed sessions on macOS and Linux to run shell startup files in an empty folder: project-only aliases and functions don\'t load, nor variables in Claude Desktop (set `env` in settings)\n- Changed sandboxed sessions to ask before a Bash command that sets a variable runs outside the sandbox, or refuse it in `claude -p`, if your shell reads a startup file like `.zshenv` for every command\n- Changed sandbox paths that end in a space on macOS, Linux and WSL: `allowRead` and `allowWrite` open only that exact name, so remove stray spaces from them\n- Changed prompt suggestions in cloud sessions, the desktop app and VS Code to appear less often after 8 turns in a row started by background tasks, saving usage until you\'re back\n- Changed `/design-sync` to publish only to Design System artifacts, now that standalone Claude Design has closed\n- Changed Claude\'s `git status`, `diff` and `log` to ask first, except in auto mode, where you trust only a folder inside the repository; trust its top folder, or use `--add-dir ~` if it\'s your home\n- Windows: Changed auto mode to assume you have uncommitted work when `git` comes from Cygwin or MSYS2. To let it check, put Git for Windows first on `PATH`\n- Removed `/design-login`, `/design consent` and `/design revoke`, now that standalone Claude Design has closed\n- Self-hosted runner: Changed (breaking) sessions without workspace trust to ignore a repository\'s agent named like a built-in one, such as `Explore`, along with its tool and turn limits; rename it\n- Self-hosted runner: Changed `--release-idle-session-min` to also release a session that waits at a nested subagent\'s permission prompt; save uncommitted changes in a `post-session` hook\n- [VSCode] Added a `full` option to the `claudeCode.transcriptWidth` setting, which lets the chat fill the panel in the new look\n- [VSCode] Added a one-time notice when `~/.claude/CLAUDE.md` no longer loads because `CLAUDE_CONFIG_DIR` is set\n- [VSCode] Fixed text pasted after a click in the chat being lost behind a permission prompt, where pressing Enter then approved the request\n- [VSCode] Fixed a side bar chat without Remote Control coming back blank, and its task stopping, when the window reloaded or extensions restarted over 10 minutes into a task that Claude was working on\n- [VSCode] Fixed a session not being reopened, and losing its draft, after its tab or side bar was hidden while it loaded\n- [VSCode] Fixed a subagent\'s work being lost when you answer No to its permission request\n- [VSCode] Fixed the sign-in page coming back at every message after an Anthropic Console sign-in with several chats open in the side bar\n- [VSCode] Fixed the sign-in screen sometimes opening no browser after your sign-in was revoked, when your company requires a specific organization\n- [VSCode] Fixed claude.ai connectors missing from the session you sign in from\n- [VSCode] Fixed the MCP servers dialog giving no reason when a server didn\'t load because of a mistake in its config, such as a missing `type` or invalid JSON in `.mcp.json`\n- [VSCode] Fixed the first skill or command added to a project or home folder missing from the slash menu of new side bar sessions\n- [VSCode] Fixed the @-mention list hiding nested folders such as `src/lib` when only the top-level `lib` is excluded, and ignoring a folder\'s own `files.exclude` in multi-root workspaces\n- [VSCode] Fixed extra tabs and duplicate copies when you click a cloud session again while it loads or after it failed to open\n- [VSCode] Fixed the Plugins dialog offering no Install button for a plugin that is installed only for another project\n- [VSCode] Improved Autosave to also save a file before Claude reads it with simple shell commands such as `cat` or `head`, and before some `sed` edits\n- [VSCode] Changed Claude in Chrome, when it\'s enabled by default, to follow the session\'s permission mode: auto and bypass mode no longer ask before browser actions\n- [VSCode] Changed the plan tab to follow the `claudeCode.transcriptWidth` setting in the new look, so plans can be wider than before\n- [Claude Code on the web] Fixed Claude missing the end of a failed command\'s output when the command printed more than 30 KB'
        },
        {
          'version': '2.1.348',
          'title': 'v2.1.348',
          'date': '2026-12-15',
          'dateRaw': '2026-12-15T20:07:02Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.348',
          'body': '## What\'s changed\n\n- Added `attachments` to the input of `UserPromptSubmit` hooks: the images and documents sent with the prompt, with a file path for each image\n- Added keys to select text and open links in fullscreen mode: `Shift+Left` at an empty prompt shows a cursor to select from, and `Ctrl+]` opens the link under it\n- Added `CLAUDE_CODE_RESTORE_CONFIG_FROM_BACKUP`: with it set, `claude -p` restores a damaged `~/.claude.json` from its newest good backup instead of exiting\n- Added a warning on stderr when `claude -p` continues although a managed hook couldn\'t run, timed out or returned invalid JSON (on Windows, only with text output in a terminal)\n- Added a note field to permission prompts in screen reader mode. Select an option, then press Tab\n- Windows: Added a check that refuses an `rm` of your home folder typed directly in a Git Bash command, though not one in a script, `bash -c` or PowerShell\n- Fixed some HTTP MCP servers losing their tools after a short network loss (regression in 2.1.347)\n- Fixed every message failing on newer models behind a gateway or cloud proxy that refuses a new beta header with a 403 naming it (regression in 2.1.347)\n- Fixed Claude restarting a background command, agent, monitor or MCP call that you had stopped, after the app restarts or you reopen the session\n- Fixed the usage limit message repeating each time a background command, scheduled task, teammate or other notice woke Claude at the limit\n- Fixed messages typed during `/compact` or a `!` command being sent as separate turns, one per message\n- Fixed Claude removing passwords and codes from auto memory after you had asked it to remember them, in conversations started on 2.1.341 through 2.1.346\n- Fixed auto mode blocking steps of a plan that you had just approved in the terminal, VS Code or Claude Desktop\'s Code tab\n- Fixed auto mode refusing Claude\'s first edit to common project files, such as `package.json`, just because your `PreToolUse` or `PermissionRequest` hooks mention them (regression in 2.1.346)\n- Fixed auto mode refusing some Bash commands that delete nothing as dangerous removals\n- Fixed Claude waiting indefinitely when told to continue only after a background subagent completes\n- Fixed auto mode behind a gateway sending a message up to 13 times when the gateway refuses it with an unexplained 400 or 422 later in a session (regression in 2.1.347)\n- Fixed a slow commit or push being moved to the background when a subagent reported back, where a failing commit hook could erase Claude\'s next edits\n- Fixed resumed sessions outside auto mode failing with a 400 at every message when a non-Claude model behind a gateway requires its earlier thinking (regression in 2.1.347)\n- Fixed a session resumed right after a compaction overwriting its earlier file backups, so that rewinding code restored the wrong text\n- Fixed rewinds in cloud and `claude remote-control` sessions: one to before a `/compact` came undone when the session restarted, and some were reported as done though the server hadn\'t saved them\n- Fixed Claude being able to overwrite a notebook that it hadn\'t seen, or any file on older models, after you stopped it while it was reading that file\n- Fixed Claude Code signing you out of the GitHub CLI (`gh` 2.103+) by stopping a `gh` call while it renewed your token; with `CLAUDE_CODE_SUBPROCESS_ENV_SCRUB` on Linux, also update to `gh` 2.104+\n- Fixed a session rename or automatic title sometimes reverting to the old name, and background sessions being renamed after their first turn\n- Fixed mouse movement interrupting Claude or typing text like `35;61;29M` into the prompt in fullscreen mode on a slow connection or busy container\n- Fixed tall tables losing or repeating text in scrollback outside fullscreen when their column widths changed while streaming\n- Fixed undo (`Ctrl+_`) removing typed text along with a paste, completion or history pick, and doing nothing after a dialog; it can now also restore a draft replaced by a recalled prompt that you sent\n- Fixed a half-written prompt being lost when you pressed `↑` and then opened a dialog or `Ctrl+O`, and `↑` bringing back a stopped prompt without its image\n- Fixed a stashed `!` or `/` command returning to the prompt by itself and running with the next line typed; it now waits for `Ctrl+S`\n- Fixed a stray space being added to the prompt when a new line follows a pasted image (anthropics/claude-code#91929)\n- Fixed plugin marketplace updates deleting your own unpushed changes in the marketplace\'s folder; they now go to `~/.claude/plugins/.trash` for a while\n- Fixed automatic plugin updates replacing a working plugin with one whose npm packages couldn\'t be installed\n- Fixed `git-subdir` plugins in private repositories failing to install on macOS when Apple\'s git keeps the HTTPS login in the keychain\n- Fixed custom agents, commands, and output styles in `~/.claude` disappearing from a running session when reloading them took longer than 3 seconds\n- Fixed \'No transcript found for agent ID\' when Claude messages an earlier subagent after `/branch` or after copying a session to another account\n- Fixed some workflows failing immediately with the error \'parallel() expects an array of functions, not promises\'\n- Fixed subagents not getting the new folder\'s `CLAUDE.md` after a `/cd`, and `InstructionsLoaded` hooks not firing for that folder\'s `CLAUDE.md`, `AGENTS.md` and rules\n- Fixed Bash commands sometimes running in the wrong folder when a shell startup file, such as `.bash_profile`, changes directory\n- Fixed a symlinked `.git/hooks` or settings file sometimes being deleted after a sandboxed command on macOS and Linux; it is now renamed, and Claude tells you\n- Fixed stopping a status line, hook, or shell command on macOS and Linux sometimes terminating an unrelated process that had been given the same process ID\n- Fixed connectors sometimes having no tools when their server refused a setup message\n- Fixed a claude.ai connector being hidden in interactive sessions by a plugin\'s MCP server at the same address that you hadn\'t signed in to\n- Fixed forms from MCP servers: some were cancelled after a sign-in or reconnect, the first stayed open after the server cancelled it, and HTTP tool calls timed out after 60 seconds while one was open\n- Fixed dated model IDs such as `claude-haiku-4-5-20251001` failing on Microsoft Foundry when the deployment has its default name\n- Fixed the `anthropic-user-profile-id` custom header having no effect on Amazon Bedrock, also through `claude gateway`: the ID now goes in the request body, for models that accept it\n- Fixed OpenTelemetry export over gRPC with TLS to a collector set by IP address\n- Fixed `CLAUDE_CODE_MAX_TOOL_USE_CONCURRENCY` not limiting how many of a reply\'s tool calls run at once\n- Fixed the Read tool showing garbled text for many UTF-16 files that have no byte-order mark\n- Fixed `/code-review <number>` reviewing the checked-out branch instead of that pull request in cloud sessions with a newer GitHub CLI\n- Fixed `/permissions` and `/config` saying that a change was made when the settings file couldn\'t be written\n- Fixed `claude purge` silently leaving the transcripts of git worktrees outside the project folder; it now warns about them\n- Fixed Claude in Chrome setup waiting forever, and `/chrome` showing the installed extension as not detected, on macOS 27\n- Fixed an unknown command starting shells until memory ran out on Fedora without `gettext` installed (anthropics/claude-code#115140)\n- Fixed links in Claude\'s replies not showing their address in screen reader mode\n- Fixed the folder trust prompt not showing the security guide\'s address in screen reader mode and in Terminal.app\n- Fixed the timers on shell and agent pages in `/tasks` redrawing every second in screen reader mode\n- Fixed Ctrl+Backspace, Option+Delete and Ctrl+W not deleting a word in menu text fields in screen reader mode\n- Fixed screen magnifiers not following the selected row in `/diff` and other plugin panes. The cursor now moves to that row when `CLAUDE_CODE_ACCESSIBILITY=1` is set\n- Linux: Fixed `pkill -f` ending the Bash command that ran it, and `pgrep -f` finding that command\'s own shell\n- Linux: Fixed `~/.claude.json` not being saved, and first-run setup repeating, when the file is writable but its folder is read-only, as in a sandbox\n- Remote Control: Fixed `claude remote-control` reopening an archived session at each start, and still refusing to run after an administrator had allowed it\n- Remote Control: Fixed deleting a background session sometimes signing you out when your login had expired (regression in 2.1.347)\n- Windows: Fixed most cases of editors and scripts failing to save large files, or to move or rewrite files in a slow Git repository, while Claude runs shell commands\n- Improved the contrast of gray text, and of colored words in the light themes\n- Improved the prompt after auto mode blocks a command: commands with pipes or `&&` can now be allowed for the session, not just once\n- Improved `claude -p` and `dontAsk` mode: when a permission rule allows a program but not through `xargs`, Claude now runs the program directly instead of giving up\n- Improved startup time of sessions with many plugin skills, most of all on slow disks\n- Improved Remote Control and cloud sessions on desktop and web: they now show how far the branch is behind its base, and when its pull request has new commits to pull\n- Windows: Improved Bash command speed on some slow PCs where Git Bash takes over 10 seconds to start; `ssh` there now needs an SSH agent for keys with a passphrase\n- Changed `/code-review` in the terminal and cloud, on Opus 5.5 and Fable below max effort, to look for missed bugs and hide minor findings; `--include-nits` or `--include-pre-existing` shows them\n- Changed auto memory so that `MEMORY.md` is no longer presented to Claude as instructions it must follow exactly; put strict rules in `CLAUDE.md`\n- Changed VS Code and `claude -p` to stop before a Claude plan\'s chat continues on a Console API key. To go on, use `/fork` in VS Code, or `--fork-session` or `--allow-account-switch` with `claude -p`\n- Changed OpenTelemetry cost, token and API request data, when you\'re signed in to Claude, to name third-party plugins and their skills; to keep those names out, set `OTEL_LOG_TOOL_DETAILS=0`\n- Changed signing out in a container that mounts `.credentials.json` to also sign out the host and erase its saved plugin secrets\n- Changed `claude -p` and piped runs: `!` shell lines in skills and commands that use piped arguments, beyond one plain word, are left for Claude to run; pass arguments you trust in the prompt instead\n- Changed diff views in sandboxed, cloud and Remote Control sessions to show no content for files that the repository\'s own git filters change, such as notebooks under `nbstripout`\n- Changed the Artifact tool to publish pages and files of up to 23 MiB, up from 16 MiB for pages and text files and 15 MiB for others\n- Mods: Changed `ui.offer` to also fire before a prompt suggestion is generated, so that a mod can decline it; match `place: \'toast\'` to hear only toasts\n- Self-hosted runner: Added orchestrator metrics that show when every `spawn-runner` hook slot is busy, and failures that could not be reported to Anthropic\n- Self-hosted runner: Fixed failed repository downloads staying on the disk and filling it\n- Self-hosted runner: Fixed `git fetch` being cut off after two minutes while Gerrit or an older git server prepares a large repository; it now waits up to ten minutes\n- Self-hosted runner: Fixed auto mode turns failing with an authentication error behind a gateway that answers its safety check with a 403\n- Self-hosted runner: Changed (breaking) `--nested-model-access` to work as in 2.1.346: no nested model access under server-managed settings or Anthropic-managed git\n- Self-hosted runner: Changed (breaking) git reads without workspace trust to skip most of a clone\'s filters, not plain Git LFS: diffs can fail or show false edits. Partial clones may need a full fetch\n- Self-hosted runner: Changed (breaking) those reads to fail on a symlinked `.git/index` or `.git/objects` entry, and to ask first for `git ls-remote`, after a prefix like `timeout` and on Windows\n- Self-hosted runner: Changed (breaking) what those git reads need from your own `git` wrapper: it must allow `--exec-path`, `rev-parse` and `config`, and pass on `PATH` and `GIT_*` variables\n- [VSCode] Added files that Claude changes with Bash commands in auto or bypass permissions mode to Review Session Changes (Git repositories only)\n- [VSCode] Fixed permission prompts being answered by accident: by a number typed in the message box, by Enter after you click in the chat and type, or by Enter in Find (anthropics/claude-code#116867)\n- [VSCode] Fixed sessions ignoring the Python environment selected from the status bar\n- [VSCode] Fixed Claude\'s edit being lost when you typed in the same file on a mapped or `subst` drive on Windows, and rewinding a later message deleting unsaved text that you typed while Claude edited\n- [VSCode] Fixed proposed edits: closing the diff with Save after clicking the chat lost your changes, and your keys went to a chat that the diff covered; the diff now opens behind that chat\n- [VSCode] Fixed an unsent prompt in a Claude tab sometimes being lost when VS Code is closed and reopened\n- [VSCode] Fixed file links in replies opening a same-named file of another folder after Claude moved into a subfolder, and links into that subfolder not opening over Remote Control\n- [VSCode] Fixed Claude treating selected code as current after it had edited part of it, and a selection that you had removed from the message box coming back after you accept or reject an edit\n- [VSCode] Fixed sessions being titled after browser automation when Claude in Chrome is connected\n- [VSCode] Changed signing out to also turn off Remote Control in open chats; `/remote-control` turns it back on after you sign in\n- [VSCode] Changed the new look: your messages are bubbles on the right, with selected code, terminal output and browser tabs as chips inside them\n- [Claude Code on the web] Added a Copy conversation button to some cloud and Remote Control sessions, offered when copying a long one misses some messages\n- [Claude Code on the web] Added `/memory` to some cloud sessions, where it shows the `CLAUDE.md` files that the session loaded\n- [Claude Code on the web] Fixed sessions still showing as Active in a self-hosted environment\'s admin details after their runner stopped responding; they now read \'Runner not responding\'\n- [Claude Code on the web] Improved a self-hosted environment\'s admin details: they now point out sessions queued with no runner connected, or waiting to retry after a failed start\n- [Remote Control] Fixed a session often staying marked unread on your phone after you read Claude\'s reply in the desktop app\n- [Claude Tag] Fixed people being notified when Claude posted in another Slack thread or channel on their behalf; the post now links to their profile instead of mentioning them\n- [Claude Tag] Fixed pull request descriptions often not naming the person who tagged Claude in a Slack thread started by a bot'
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
      'lastOkAt': '2026-12-17 03:03',
      'entryCount': 500,
      'entries': [
        {
          'version': 'daemon-v0.6.1',
          'title': '进程守护程序 v0.6.1',
          'date': '2026-12-11',
          'dateRaw': '2026-12-11T22:48:24Z',
          'tags': [],
          'url': 'https://github.com/anomalyco/opencode/releases/tag/process-daemon-v0.6.1',
          'body': 'opencode-pty 0.6.1（协议 9），来自 packages/process-daemon，以 @opencode/pty@0.6.1 发布到 npm。',
          'h': '1ef61bb8'
        },
        {
          'version': 'daemon v0.6.1',
          'title': '进程守护程序 v0.6.1',
          'date': '2026-12-11',
          'dateRaw': '2026-12-11T22:48:24Z',
          'tags': [],
          'url': 'https://github.com/anomalyco/opencode/releases/tag/process-daemon-v0.6.1',
          'body': 'opencode-pty 0.6.1（协议 9），来自 packages/process-daemon，以 @opencode/pty@0.6.1 发布到 npm。',
          'h': '1ef61bb8'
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
      'lastOkAt': '2026-12-17 03:03',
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
      'lastOkAt': '2026-12-17 03:03',
      'entryCount': 52,
      'entries': [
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
        },
        {
          'version': '0.3.0-rc.2',
          'title': 'v0.3.0-rc.2',
          'date': '2026-12-14',
          'dateRaw': '2026-12-14T08:36:36Z',
          'tags': [
            '新增功能',
            'New Features',
            '问题修复',
            '其他变更',
            'Bug Fixes',
            'Chores'
          ],
          'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2',
          'body': '新增功能\n\n- 自动电脑操作（Computer Use）功能可在插件页的「内置插件配置」中开启。 @CreatixChu, @Tuyixiang, @Dudu-0223, @he-yufeng\n\n### 问题修复\n\n- 针对经 NPM 发布的 Computer Use 辅助程序进行签名。 @yudshj\n- 兼容旧版 profile 中弃用的 `agents` 配置导启动失败的问题。 @Dudu-0223\n- 修复会话面板中展开行为可能非预期的问题。 @Tuyixiang\n\n### 其他变更\n\n- 提供 cua-mcp 官方模板，可通过 `dsh --profile cua-mcp` 方式直接启动。 @LegGasai\n\nNew Features\n\n- Enable Computer Use from Built-in plugin configuration in the Plugins page. by @CreatixChu, @Tuyixiang, @Dudu-0223, @he-yufeng\n\n### Bug Fixes\n\n- Sign the Computer Use helper distributed via npm. by @yudshj\n- Fix startup failures caused by deprecated `agents` configuration in legacy profiles. by @Dudu-0223\n- Fix unexpected section expansion behavior in the session panel. by @Tuyixiang\n\n### Chores\n\n- Add an official cua-mcp profile template that launches directly with `dsh --profile cua-mcp`. by @LegGasai\n\nFull Changelog: https://github.com/deepseek-ai/deepseek-harness/compare/dsh-v0.3.0-rc.1...dsh-v0.3.0-rc.2'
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
      'lastOkAt': '2026-12-17 03:03',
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
      'lastOkAt': '2026-12-17 03:03',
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
      'lastOkAt': '2026-12-17 03:03',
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
      'lastOkAt': '2026-12-17 03:03',
      'entryCount': 99,
      'entries': [
        {
          'version': '5.13.1',
          'title': '5.13.1 版本发布 🚀（2026-12-10）',
          'date': '2026-12-10',
          'dateRaw': '2026-12-10',
          'tags': [],
          'url': 'https://www.codebuddy.cn/docs/workbuddy/Changelog#_5-13-1-版本发布-🚀-2026-12-10',
          'body': '- 修复专家团任务终止后子成员详情页仍在计时的问题\n- 修复关闭锁屏运行后定时任务仍在锁屏状态下执行的问题\n- 修复升级后部分会话无法打开的问题\n- 修复 AI 编辑 HTML 页面时重复打开新页签、标签栏堆积，以及使用 Cmd+Enter 发送后对话输入框残留选区和指令的问题\n- 修复侧边任务栏移动历史会话分组失败但显示成功的问题\n- 修复历史会话恢复失败时错误提示信息不足的问题\n- 修复网络盘工作区中会话加载失败、无法发起对话的问题\n- 修复项目任务加载状态显示位置偏移到内容区左上角的问题'
        },
        {
          'version': '5.13.1',
          'title': '5.13.1 版本发布 🚀（2026-12-10）[灰度中]',
          'date': '2026-12-10',
          'dateRaw': '2026-12-10',
          'tags': [],
          'url': 'https://www.codebuddy.cn/docs/workbuddy/Changelog#_5-13-1-版本发布-🚀-2026-12-10-灰度中',
          'body': '- 修复专家团任务终止后子成员详情页仍在计时的问题\n- 修复关闭锁屏运行后定时任务仍在锁屏状态下执行的问题\n- 修复升级后部分会话无法打开的问题\n- 修复 AI 编辑 HTML 页面时重复打开新页签、标签栏堆积，以及使用 Cmd+Enter 发送后对话输入框残留选区和指令的问题\n- 修复侧边任务栏移动历史会话分组失败但显示成功的问题\n- 修复历史会话恢复失败时错误提示信息不足的问题\n- 修复网络盘工作区中会话加载失败、无法发起对话的问题\n- 修复项目任务加载状态显示位置偏移到内容区左上角的问题'
        }
      ]
    }
  ]
};
