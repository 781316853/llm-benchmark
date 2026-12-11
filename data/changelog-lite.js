// 注:本文件供页面加载,由 scripts/lib/changelog.js 每次抓取后自动派生,请勿手改。
// 每个工具只保留最近 2 条(页面显示上限)+ entryCount(全量条数);
// 全量历史见同目录 changelog.js(抓取端合并基线,页面不加载)。
window.CHANGELOG = {
  'updated': '2026-12-11',
  'refreshedAt': '2026-12-12 07:48',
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
      'lastOkAt': '2026-12-12 07:48',
      'entryCount': 134,
      'entries': [
        {
          'version': '0.177.3',
          'title': '0.177.3',
          'date': '2026-12-11',
          'dateRaw': '2026-12-11T23:28:18Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.177.3',
          'body': '新功能\n- GPT-6.3 Astra 现在是捆绑目录中的默认模型，可在 Amazon Bedrock 和 Google Vertex AI 上使用。( #67276 )\n错误修复\n- 隐藏 Bedrock 和 Vertex AI 上不受支持的“持续推理”选项，以及 Vertex AI 上的“快速”模式。（#67276）\n变更日志\n完整变更日志：rust-v0.177.1...rust-v0.177.3',
          'h': 'afad62d1'
        },
        {
          'version': '0.177.2',
          'title': 'rust-v0.177.2',
          'date': '2026-12-11',
          'dateRaw': '2026-12-11T19:32:44Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.177.2',
          'body': '0.177.2 版本',
          'h': '7ba151e'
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
      'lastOkAt': '2026-12-12 07:48',
      'entryCount': 281,
      'entries': [
        {
          'version': '2.1.346',
          'title': 'v2.1.346',
          'date': '2026-12-11',
          'dateRaw': '2026-12-11T19:54:56Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.346',
          'body': '## What\'s changed\n\n- Added `sandbox.allowNewRepositories` for macOS: with it on, sandboxed commands can clone or create git repositories inside your project\n- Added a warning to `claude plugin uninstall` and `/plugin` when a plugin\'s saved options or secrets may not have been deleted, with what to do next\n- Added `OTEL_LOG_SYSTEM_PROMPTS`, which puts custom and appended system prompts on OpenTelemetry trace spans in terminal and SDK sessions; off by default\n- Added `error.type`, request settings and tool names to OpenTelemetry spans. Failed turns now have the status error, so check dashboards and alerts that count it\n- Added `cc_entrypoint`, the name of the Claude Code app in use, to `metadata.user_id` in requests through an LLM gateway; `CLAUDE_CODE_ATTRIBUTION_HEADER=0` leaves it out\n- Fixed Claude often ignoring your next message after you press Esc on `/compact` or a `!` command, or `/rewind` to a command\n- Fixed \'Summarize from here\' in `/rewind` losing part of the conversation when you pick a message that comes before an earlier summary\n- Fixed long conversations failing with \'Prompt is too long\' after a large `CLAUDE.md` changes, and summaries being cut off at the end when the model reaches its output limit\n- Fixed deleting a background session in `claude agents` also deleting a worktree that another session uses, with its uncommitted changes\n- Fixed cloud and self-hosted sessions sometimes running an old message again after you press Stop, and Stop not ending a `/loop` that sets its own pace\n- Fixed subagents ending early, without a result, after they start a Monitor, and sometimes losing their task when they\'re resumed\n- Fixed commands with a `timeout` over 10 minutes being stopped early in `claude -p`, the Agent SDK and cloud sessions\n- Fixed Claude sometimes undoing your edits to a file it wrote, after you mention only some lines of that file\n- Fixed changes you make in VS Code\'s diff being dropped when you answer Yes in the terminal, and an edit that waits for your approval being rejected when another agent finishes\n- Fixed the `@` list attaching the wrong file, or none, for some names with non-English letters, symbols or spaces\n- Fixed Grep missing matches at the end of a line in files with Windows (CRLF) line endings\n- Fixed Claude not being able to read part of a Jupyter notebook that\'s too large to read whole\n- Fixed picking a built-in command such as `/login` in the `/` menu running a skill of the same name\n- Fixed built-in commands such as `/plan` and `/goal` running twice when a new message interrupts a `UserPromptSubmit` hook\n- Fixed Claude not getting a folder\'s `AGENTS.md` after you `/cd` into it, and `InstructionsLoaded` hooks not firing for a subfolder\'s `AGENTS.md` when Claude reads a file there\n- Fixed skills with `context: fork` reporting only success when their agent hit `maxTurns`, or when `general-purpose` ran because their agent wasn\'t loaded\n- Fixed Claude Code telling you to run `/login` when the API refuses a request for another reason, such as a blocked IP address\n- Fixed earlier thinking and the prompt cache being lost when you resume a conversation behind a gateway that has its own names for models\n- Fixed Claude not seeing changes to an MCP server\'s tools until it reconnects, when the server doesn\'t declare `tools.listChanged`\n- Fixed an organization\'s effort cap of `low` or `medium` not applying when `CLAUDE_CODE_EFFORT_LEVEL` is `auto` or `unset`, or effort is a number\n- Fixed Claude still starting workflows after you turn Ultracode off in a conversation that was compacted\n- Fixed `/code-review` of a branch in a shallow clone reporting changes that the branch never made\n- Fixed `claude plugin eval` in a terminal using an `ANTHROPIC_API_KEY` that you declined, instead of your claude.ai login\n- Fixed an extra billed request at startup when `ANTHROPIC_AUTH_TOKEN` holds a Claude apps gateway token outside gateway mode; spend warnings in those sessions now wait for the first reply\n- Fixed `/desktop` failing when you run it before your first message\n- Fixed forking a `/btw` side question with `f` asking the question a second time\n- Fixed `cp` and `sed` asking for permission to edit files in skill, agent, command and `--plugin-dir` folders when they only read them\n- Fixed `claude agents` showing a resumed background session twice, and the error for an outdated session not giving the `claude respawn` command that restarts it\n- Fixed `claude purge` reporting success when it can\'t read a transcript folder; it now lists the folder and exits with status 1\n- Fixed copied text missing or repeating lines in fullscreen mode when you scroll or drag past the edge while selecting, or make the window shorter\n- Fixed the cursor jumping out of the prompt while you type when an MCP server\'s form is waiting\n- Fixed mods\' floating boxes covering warnings and queued messages, and clicks landing on the wrong row in fullscreen in VS Code\'s terminal while a mod shows a clickable element\n- Fixed web search failing with a 400 error on Vertex AI when Claude Code doesn\'t recognize the model ID\n- Fixed requests with tools failing on Bedrock when the endpoint refuses the `eager_input_streaming` field\n- Fixed plugin marketplaces on Bitbucket failing over SSH on a computer that trusts only one of `bitbucket.org` and `ssh.bitbucket.org`\n- Fixed the error for adding an Anthropic web address as a plugin marketplace, which now names the official marketplace to add instead (anthropics/claude-code#64795)\n- Fixed Git over SSH failing in the sandbox despite `allowRead` on your key, when `~/.ssh` or its files are symlinks or `allowRead` also lists `~`\n- macOS: Fixed \'Not logged in\' at startup and remote MCP servers asking you to sign in again when the keychain is slow, and the keychain locking again after you enter its password\n- macOS: Fixed `sysctl` failing in the sandbox for values that the sandbox allows, such as `hw.ncpu`; ones that it refuses are now left out of the output with no error\n- Linux: Fixed sandboxed commands silently losing what they write to a hidden `~/.ssh`, `~/.aws` or `~/.okta`; most such writes now fail with an error\n- Remote Control: Fixed messages that you type in a terminal being lost when the Claude app opens the same conversation again\n- Remote Control: Fixed each notification starting a turn that fails after your stored sign-in expires, in terminal and `claude -p` sessions\n- Windows: Fixed scripts that Claude pipes to another program in Windows PowerShell 5.1 losing their first command, and mouse hover in fullscreen in older versions of Windows Terminal\n- Windows: Fixed MCP servers added in a terminal missing in VS Code for the same folder, and the other way round\n- Improved npm 12 installs: when npm skips Claude Code\'s install script, the error now gives the command that fixes it, and `claude` exits with status 126\n- Improved cloud sessions: when your network settings block a site, Claude can now use an allowed official source for the same thing, or ask you to allow the site\n- macOS: Improved home-folder searches to cause fewer \'access data from other apps\' prompts: Claude\'s built-in `rg` now skips `~/Library/Containers` and `~/Library/Group Containers`\n- Windows: Improved how soon PowerShell commands start on Bedrock, Vertex and Foundry, and with telemetry off; `CLAUDE_CODE_DISABLE_SHELL_HEAD_START=1` turns this off\n- Changed auto mode to check Claude\'s edits to scripts that your `PreToolUse` and `PermissionRequest` hooks run\n- Changed `claude -p` with text or JSON output to exit with status 1, not 0, when a skill or custom command can\'t build its prompt, such as when its shell command fails\n- Changed `claude mcp get` to hide secret header and environment values, such as `Authorization` tokens; scripts that read them now get `[REDACTED]`\n- Changed results of background MCP tools over 50,000 characters to be saved to a file, to use less context; a tool can raise this with `anthropic/maxResultSizeChars`\n- Changed the sandbox on macOS and Linux to keep Claude Code\'s own program read-only; if your project installs Claude Code or the Agent SDK, run `npm ci` or update that package outside the sandbox\n- Changed `OTEL_LOG_TOOL_DETAILS` to also put the names of the tools offered to the model on OpenTelemetry trace spans\n- Changed `claude plugin validate` to report files in a plugin\'s `bin/` folder as a note, not a warning, so `--strict` no longer fails on them\n- Changed Bedrock on AWS GovCloud, where `ANTHROPIC_BEDROCK_BASE_URL` names its host, to show long file writes as they\'re made; `CLAUDE_CODE_ENABLE_FINE_GRAINED_TOOL_STREAMING=0` turns it off\n- Linux: Changed (breaking) the sandbox to start your system\'s `bwrap` and `socat` even if others come first on `PATH`; managed `sandbox.bwrapPath` and `sandbox.socatPath` pick others\n- Self-hosted runner: Added a daily log warning, from 30 days before the environment secret expires, and a metric with its expiry time\n- Self-hosted runner: Added `claude_code_self_hosted_runner_session_queue_wait_seconds`, how long sessions waited for a runner, to each runner\'s `/metrics`\n- Self-hosted runner: Added a log line that says what to do when a session can\'t start because git has no credentials\n- Self-hosted runner: Fixed most cases of a session resumed on a kept disk undoing a teammate\'s work: if a file its branch added differs or uses a git filter, it starts from its original branch again\n- Self-hosted runner: Fixed a setup or Stop hook running twice at once when user settings list it in the background and project settings in the foreground\n- [VSCode] Added support for MCP servers that ask you to open a link, such as a sign-in page, and for their forms in the panel\'s old look\n- [VSCode] Fixed Claude\'s edit missing from an open file, or lost at your next save, when you type in the file at the same time\n- [VSCode] Fixed unsent text in a Claude tab being lost when VS Code restarts its extensions\n- [VSCode] Fixed chats missing from the session list, and blank after a reload, when their prompts begin with a tag such as `<task>` and no title was made\n- [VSCode] Fixed a double-click on a collapsed permission prompt\'s arrow pressing one of its answers\n- [VSCode] Fixed typing `/review` or `/new` running a built-in command instead of your own command of that name\n- [VSCode] Fixed Rewind code deleting or reverting files that only the original session edited, in a session forked at a message sent while Claude was working\n- [VSCode] Fixed session groups disappearing when you change groups in two windows of the same repository\n- [VSCode] Fixed the extension being blocked as modified in Cursor when signature verification is on\n- [VSCode] Fixed selected lines staying attached to your next message in Claude Code\'s terminal after you close their file (anthropics/claude-code#58886)\n- [VSCode] Fixed voice dictation being off while `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` is set, and its shortcut not working on Hindi, Bengali, Tamil and similar keyboards\n- [VSCode] Fixed session search not finding two-character Chinese, Japanese and Korean words in messages\n- [VSCode] Fixed file links such as `__init__.py` in Claude\'s replies losing their underscores\n- [VSCode] Improved how quickly chats open when git is slow to start\n- [VSCode] Changed a turn that a window reload interrupts to go on in the mode you sent it in, instead of in Manual\n- [VSCode] Changed the usage bars to warn at the same percentages as claude.ai'
        },
        {
          'version': '2.1.345',
          'title': 'v2.1.345',
          'date': '2026-12-10',
          'dateRaw': '2026-12-10T22:04:55Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.345',
          'body': '## 有哪些变化\n\n- 新增了一种恢复失败或已停止工作流的方法：在`/workflows`中按`p`。已完成的代理不会再次运行\n- 新增了 Shift + 单击功能，以便在全屏模式下无需拖动即可选择文本。点击起始位置，然后按住 Shift 键并点击结束位置。适用于将 Shift+单击传递给 Claude Code 的终端\n- 为订阅用户添加了提示，告知快速模式会消耗使用额度：在启动时（如果已启用）以及在`/fast`中显示。\n- 为被 Safeguards 标记为密码分析的消息添加了自动模型切换功能：Fable 5.2 切换为 Fable 5.1，Opus 5.5 切换为 Opus 5\n- 为在 Anthropic 企业管理控制台中管理的组织，在 `/login` 中添加了 Workforce Identity (Vertex AI) 和 Microsoft Entra ID (Foundry) 登录；它将取代 gcloud 或 az\n- 将`permissions.webFetchAllowRulesSkipAsk`添加到托管设置中：即使有规则要求Claude询问所有其他网站，Claude也会在不询问的情况下抓取您允许的网站\n- 添加了托管设置`sandbox.allowManagedExcludedCommandsOnly`：使用该设置后，只有管理员才能将命令从沙盒中排除\n- 将`model`和`context_window.context_window_size`添加到工具、权限和Stop钩子接收的内容中\n- 已添加到OpenTelemetry：`canonical_model`，它在每个提供商上以相同的方式命名模型，每个请求的成本和上下文窗口大小，以及针对未加载插件的事件\n- 在Bedrock和Vertex上添加了警告，提示您的区域设置与您的模型不匹配，或者只有部分模型设置具有`[1m]`\n- 修复了 Node.js 18 和 20 上的 `npm install` 安装 2.1.197（6 月发布的版本）的问题：除非您锁定版本，否则现在将获得最新版本\n- 修复了当您的 MCP 工具对于单个请求来说过大时，对话卡在“提示过长”的问题（anthropics/claude-code#102389）\n- 修复了在您更正 MCP 服务器的设置后，这些服务器会被跳过长达 15 分钟的问题，以及在您的电脑从睡眠状态唤醒时，对本地 MCP 服务器的长时间调用会超时的问题\n- 修复了在 macOS 和 Linux 上，当 Claude Code 停止本地 MCP 服务器时，有时会终止不相关程序的问题\n- 修复了以下问题：当插件的市场无法读取时，重命名后插件会被卸载；当市场更新导致`marketplace.json`文件出错后，插件不再加载。\n- 修复了在从未打开过 Claude Code 的计算机上，官方插件的“claude plugin install”命令失败的问题\n- 修复了 Bitbucket 从 bitbucket.org 迁移到 ssh.bitbucket.org 后，Bitbucket 上的插件市场通过 SSH 访问失败的问题\n- 修复了 Bedrock、Vertex 和 Foundry 上的 `/model` 命令将您留在您的账户无法使用的模型上，并隐藏您所在模型的其他版本的问题\n- 修复了当管理员设置了默认模型时，对于已保存模型的企业版成员，`/model` 显示和运行的默认模型不正确的问题\n- 修复了在`ANTHROPIC_BASE_URL`网关后切换到另一个模型ID的已恢复对话，这可能会导致您的下一条消息失败\n- 修复了在拒绝 Claude 对文件的编辑后，回溯功能会覆盖您自己对该文件所做更改的问题\n- 修复了当API拒绝图片和文档时，这些图片和文档会在不通知的情况下从对话中移除的问题\n- 修复了后台钩子静默失败的问题：现在，当钩子失败时，您会看到相关提示，并且Claude会收到以代码2退出的`async`钩子的消息\n- 修复了项目设置中的钩子在 `/cd` 后获取错误的 `$CLAUDE_PROJECT_DIR`，以及 `SessionStart` 钩子创建的 CLAUDE.md 未被读取的问题\n- 修复了当`~/.claude/rules`文件夹包含Claude Code无法读取的链接时，该文件夹中的规则被忽略的问题\n- 修复了工作区会话和子代理拒绝普通 Bash 命令（如循环和 `source`）的问题\n- 修复了并行子代理的 Bash 命令在 `git status` 较慢的仓库中等待的问题，有时等待时间长达数分钟\n- 修复了计划任务中的子代理获取整个任务，有时会执行所有任务的问题（anthropics/claude-code#115578）\n- 修复了子代理的工作树在其后台工作结束后仍保持锁定状态，或在子代理完成时有消息到达时被删除的问题\n- 修复了在您回退、重试或编辑消息后，Claude 等待已完成的后台代理的问题\n- 修复了“停止”和“Esc”无法结束“立即发送”按钮已移至后台的命令的问题\n- 修复了在“claude agents”中输入“/stop”会启动新会话的问题；现在，它会提示您打开您要的会话，并在该会话中运行“/stop”\n- 修复了长时间后台会话在重启后的第一次交互时卡住的问题\n- 修复了在分支或提交未签出时，`/code-review` 在每次读取时都会请求权限的问题\n- 修复了当 Claude 调用刚刚使用“写入”或“编辑”功能保存在现有技能文件夹中的技能时出现的“未知技能”错误。\n- 修复了自动模式阻止普通工作的问题，该问题表现为自动模式似乎绕过了 Claude Code 本身已禁用的工具，例如 Windows 上的 PowerShell\n- 修复了在您关闭自动记忆功能后，Claude 仍在开放的对话中保存记忆的问题\n- 修复了当`~/.claude/projects`或其中的项目文件夹是符号链接时，`claude purge`报告成功但仍留下数据的问题；现在它将以状态 1 退出，并列出需要手动删除的内容。\n- 修复了在 Claude 编辑超大文件会话中，每次提示时内存使用率过高的问题\n- 修复了小窗口或窄窗口隐藏以下内容的问题：问题和`/model`中的所选选项、MCP 工具提示中的“不再询问”以及`/config`中的长设置名称\n- 修复了在全屏模式下进行选择时滚动会导致复制的文本重复或顺序错乱的问题\n- 修复了在主文件夹中启动 Claude Code 时，macOS 无明显原因要求访问您的文件夹的问题\n- 修复了沙盒命令在 Linux 上有时无法启动的问题，该问题发生在无法写入的文件夹位于无法读取的文件夹内时（anthropics/claude-code#111621）\n- 修复了 Linux 上的 `CLAUDE_CODE_SUBPROCESS_ENV_SCRUB` 阻止 Bash 加载 `~/.profile` 的问题\n- 修复了`/voice on`被拒绝为未知模式的问题（anthropics/claude-code#113361）\n- 修复了`modelPicker`设置中的`opusplan`行未显示在`/model`中的问题（anthropics/claude-code#89690）\n- 修复了OpenTelemetry的活动时间将计算机在回复期间休眠的时间也计入在内的问题（anthropics/claude-code#109242）\n- 修复了云和远程控制会话有时会在权限提示上无限等待、忽略模型切换或替换您选择的权限模式的问题\n- 远程控制：修复了在时钟超前的计算机上一次请求被拒绝后会话即告结束的问题，以及“claude remote-control”将屏幕代码写入日志文件的问题\n- 远程控制：修复了在终端或 VS Code 关闭时重命名会话，但会话仍保留旧名称的问题\n- Windows：修复了日语、中文和韩语的命令输出乱码问题，以及 PowerShell 中的下载和 zip 命令速度缓慢的问题\n- Windows：修复了计算机从睡眠状态唤醒时子代理和工作流出现故障的问题\n- 改进了启动过程：提示现在最多可以提前 2 秒显示\n- 改进的屏幕阅读器模式：MCP 问题和表单、选项卡和 `/diff` 现在会告知所选内容，并且 Ctrl+C 可清除提示中的文本字段\n- 改进的屏幕阅读器模式：向上键和向下键可在“/”和“@”建议之间移动，并且只有当您使用方向键选中命令或键入其全名时，Enter 键才会运行该命令\n- 改进了自动会话标题：现在会以工作目标命名\n- `ANTHROPIC_BASE_URL`代理背后的成本有所改善：子代理的状态行现在使用的token数量大大减少\n- 已更改计划模式：Claude 现在决定是否使用“探索”和“计划”代理，并且仅在正确的方法不明确时才建议使用计划模式\n- 更改了 Claude 向您提问后的行为：在同一条回复中，Claude 原先计划的其他操作将不再执行，而是根据您的回答重新做出决定\n- 更改了自动记忆功能：Claude 可以再次根据您要求其记住的指令（例如“提交后始终推送”）采取行动，而无需每次都询问\n- 将`/release-notes`更改为`/changelog`，该命令显示自您上次更新以来的新内容，并且可以进行搜索；旧名称仍然有效\n- 将`claude login`和`claude logout`改为指向`claude auth login`和`claude auth logout`，而不是启动会话\n- 已将自动模式更改为忽略来自技能、命令和代理的钩子的批准；您的设置和插件中的钩子仍可批准\n- 将自动模式更改为像检查其他命令一样检查沙盒中的 Bash 命令：`sandbox.autoAllowBashIfSandboxed` 不再批准它们，并且针对所有 `Bash` 的询问规则也会询问它们\n- 更改了 Bedrock 和 Vertex 上的 `/model`，使其还列出比使用 `ANTHROPIC_DEFAULT_OPUS_MODEL` 等设置固定的版本更早的版本；使用 `modelPicker` 设置您自己的列表\n- 更改了 macOS 托管首选项配置文件：“设置”下的“cleanupPeriodDays”和“desktopSessionCleanupPeriodDays”再次被忽略，与 2.1.341 之前的情况相同。在“设置”之外设置它们\n- 更改了 macOS 上的计算机使用方式：当您输入新的提示时，Claude 可以再次使用您在过去 24 小时内允许的应用程序\n- 更改了沙盒，使其在您的 PATH 中查找 `@anthropic-ai/sandbox-runtime`；如果 Java 工具失去网络连接，请使用 `--prefix ~/.npm-global` 重新安装\n- 更改了（自 2.1.283 起存在重大变更）包含无效值的托管 `sandbox` 设置：这些设置不再被忽略，并且可以限制命令或阻止启动。`claude doctor` 列出了大多数此类值\n- 针对 Workforce Identity 管理员的变更：在用户更新之前，请向您的身份提供商注册以 `/gateway-sign-in/callback` 结尾的重定向地址，否则他们将无法登录\n- 针对 Claude Desktop 管理员的更改：当只有 `allowedWorkspaceFolders` 启用沙盒时，“代码”选项卡中的沙盒命令可以再次读取已保存的 SSH 和云登录信息\n- Windows：将`claude purge`更改为在少数设置中保留数据并以状态 1 退出，例如`~/.claude`链接到网络共享；其输出列出了需要手动删除的内容\n- 自托管 Runner：添加了有关会话启动的每个步骤所需时间的日志行和指标，以及有关失败的 `PreToolUse` 钩子未检查的工具调用的日志行和指标\n- 自托管 Runner：添加了警告，提示 Anthropic 停止尝试为会话启动 Runner，以及 `--exec-path` 指定的文件无法运行时的情况\n- 自托管 Runner：修复了使用 `--push-outcome-on-release` 的会话在慢速推送后丢失提交的问题\n- 自托管 Runner：修复了 Runner 在遇到无法处理的输出时退出，以及在没有可用临时文件夹的情况下占用会话的问题；现在，有工作指令的 Runner 会持续尝试注册。\n- 自托管 Runner：使用“--push-outcome-on-release”更改了保留磁盘上的恢复会话：当您提交时，旧的副本可能会撤消队友的工作。为每个会话使用新磁盘\n- 自托管 Runner：更改了（破坏性）Claude Code 传递给 Git 的内容。如果您将自己的`git`脚本放在git的位置，并且该脚本会阻止其不认识的内容，则会话和插件安装可能会失败。\n- 自托管 Runner：更改了（重大变更）在 macOS 和 Linux 上可以编辑 Runner 的 `--base-dir` 的用户：其他沙盒会话必须在其内部启动，或者在用户设置或托管设置中允许该操作\n- 自托管 Runner：更改了（重大变更）使用 `--hooks-dir` 的 Runner：如果该文件夹挂起或出现错误 60 秒，Runner 或会话现在可能无法启动\n- 自托管 Runner：更改（重大变更，在 2.1.283 中）包装器的 `--system-prompt` 或 `--append-system-prompt` 文本，以添加到服务器的提示中。要替换它，请使用该标志的 `-file` 形式\n- 自托管 Runner：已更改（自 2.1.283 起存在重大变更）位于检查 TLS 的代理之后的 Anthropic 管理的 Git：将 `GIT_SSL_CAINFO` 设置为其 CA 文件，因为 `GIT_SSL_NO_VERIFY` 可能不再足够\n- 自托管 Runner：更改了`--push-outcome-on-release`：慢速推送最多可保持其会话 15 分钟。让 Runner 有至少 110 秒的时间停止\n- 自托管 Runner：更改了按需 Runner：它们会不断尝试注册，而 `/healthz` 在此期间不予响应。为存活性探测提供两分钟或更长时间\n- 自托管 Runner：更改了主机 `settings.json` 中的后台钩子，即使项目列出了相同的钩子，也能运行；请仅在一个位置列出该钩子，否则它可能会运行两次。\n- 自托管 Runner：更改了可能与您的警报匹配的日志行：在 Runner 退出时查找“account workload drained”，并查找“RefreshToken call:”和“IssueSessionToken call:”\n- [VSCode] 添加了工具，让 Claude 可以查看您最近的终端命令及其输出，并列出您打开的标签页；权限规则可以每次都询问，也可以将其关闭\n- [VSCode] 修复了在权限提示下输入消息后按两次 Enter 键即可批准请求的问题\n- [VSCode] 修复了每次打开窗口时会话列表都会启动 MCP 服务器并运行会话钩子的一个问题\n- [VSCode] 修复了 Claude 读取非常大文件的一部分时窗口冻结的问题\n- [VSCode] 修复了在 Claude 面板中输入 `/model` 后，系统未将模型保存用于新聊天的问题\n- [VSCode] 修复了 Bedrock、Vertex 和 Foundry 上的模型选择器将您停留在您的账户无法使用的模型上的问题\n- [VSCode] 修复了聊天在权限提示自行关闭时从您正在输入内容的文件或聊天中抢占键盘的问题\n- [VSCode] 修复了在您已登录到另一个组织时登录到您所在公司组织的请求被拒绝的问题，以及 MCP 服务器的“重新打开登录页面”导致页面失效的问题\n- [VSCode] 改进了 Claude 回复时的 CPU 使用情况，以及长时间压缩会话的打开速度\n- [VSCode] 改进了短聊天面板中的权限提示和问题：“否”和“提交”按钮不再经常超出视野范围\n- [网页版 Claude Code] 在大多数新的云端会话和远程控制会话中，为正在运行的子代理面板添加了消息框（远程控制需要 Claude Code v2.1.339 或更高版本）\n- [网页版 Claude Code] 当自托管环境中的排队会话被排除在已失败的 Runner 之外时，为管理员添加了“在任何 Runner 上重试”选项\n- [Claude Code网页版] 修复了在云会话中添加代码仓库时，Claude 工作期间侧边面板中不显示任何内容的问题；现在，您选择的代码仓库会立即显示在那里。\n- [网页版 Claude Code] 改进了 /autocompact：您设置的大小现在将保存，以便在同一模型的大多数后续云会话中使用（在终端或 VS Code 中，需要 v2.1.340 或更高版本）\n- [网页版 Claude Code] 改进了一次性、立即运行和 API 触发的计划任务运行：大多数在启动时遇到临时问题的情况现在都会重试，而不是直接失败。\n- [网页版 Claude Code] 改进了在云会话中 Claude 无法访问您所需的仓库时显示的卡片：现在它可以为仓库命名，并且“查看如何解决”将打开对您 GitHub 访问权限的检查\n- [网页版 Claude Code] 改进了因您的 GitHub 邮箱未经验证而导致无法加载仓库或分支时的消息：该消息现已链接到 GitHub 的邮箱设置\n- [远程控制] 在 claude.ai/code 的模型菜单中添加了快速模式开关，在支持快速模式的会话中显示（需要 Claude Code v2.1.340 或更高版本）\n- [Claude标签] 将Slack中的Claude标签从测试版更改为在团队版和企业版套餐中普遍可用',
          'h': '72a0f86c'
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
      'lastOkAt': '2026-12-12 07:48',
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
      'lastOkAt': '2026-12-12 07:48',
      'entryCount': 105,
      'entries': [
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
        },
        {
          'version': '2.9.1',
          'title': '2.9.1（2026-12-07）',
          'date': '2026-12-07',
          'dateRaw': '2026-12-07',
          'tags': [
            '修复'
          ],
          'url': 'https://www.kimi.com/code/docs/kimi-code-cli/changelog.html#_2-9-1-2026-12-07',
          'body': '修复\n- 工具调用参数不合法时，将返回失败的工具结果，让 Agent 当场修正调用，不再直接以供应商错误结束轮次。无效调用不再在后台静默重试；失败的工具调用、此前的 Assistant 回复及其 token 用量都会保留并显示在会话中。\n- 保留 OpenAI 兼容第三方供应商返回的自定义扩展字段，修复工具调用后后续请求报 HTTP 400 错误的问题。\n- 修复 MCP 服务器或用户注册的工具的参数 schema 为空或未声明 type 时，模型请求报 HTTP 400 错误的问题。'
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
      'lastOkAt': '2026-12-12 07:48',
      'entryCount': 48,
      'entries': [
        {
          'version': '0.3.0-alpha.1',
          'title': 'v0.3.0-alpha.1',
          'date': '2026-12-11',
          'dateRaw': '2026-12-11T13:42:33Z',
          'tags': [
            '新增功能',
            'New Features',
            '体验优化',
            '问题修复',
            '其他变更',
            'Improvements'
          ],
          'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1',
          'body': '新增功能\n\n- 支持导入已登录的 DeepSeek 账号的 DeepSeek 会话，并提供 \'聊天模式\' 对话体验，详见 导入 DeepSeek 对话指南 (https://deepseek-harness.github.io/deepseek-harness/guide/deepseek-chat-import)。 @LegGasai\n- 支持在设置的远程连接中查看和管理已登录设备与在线状态。 @EricMoin\n\n### 体验优化\n\n- 统一会话面板进信息呈现结构，支持自动折叠、悬停详情与停止操作，同时优化会话岛进行中状态效果。 @Tuyixiang\n- 改进代码评审：评论跟随代码行定位，评审列表支持条件筛选，优化移动端布局。 @LegGasai, @imccyu, @turtle2099\n- 改进侧栏终端：用户接管 Agent 终端后可点击“交还给 Agent”恢复 Agent 的输入权。 @LegGasai\n- 改善首页及插件页面启动速度，会话初始化及流式更新速度，工作区文件搜索速度。 @turtle2099, @yudshj\n- 优化列出子智能体的速度，避免重复读取会话日志。 @Dudu-0223\n- 支持将会话从侧栏拖到输入框，在当前光标处插入该会话的引用。 @turtle2099\n\n### 问题修复\n\n- 修复回复中的多列表格超出正文宽度的问题：优先在正文内换行，仍放不下时在表格内横向滚动。 @turtle2099\n- 修复在多协议内置模型提供商中手动添加目录外模型时的报错，改为说明原因并引导使用自定义模型 API。 @LegGasai\n- 修复回复持续输出时访问模式菜单向上偏移甚至移出窗口的问题。 @turtle2099\n- 修复在工作树中合并或变基基准分支后，本地变更把基准分支的提交算作自身改动的问题。 @LegGasai\n- 修复飞书机器人长连接进入半开状态后无法自动检测并重连的问题；QQ 机器人心跳未确认时也会立即重连。 @std-microblock\n- 修复设置页无法保存被 home patch 覆盖的配置项的问题，保存时会更新该覆盖，重置后回到当前配置组合继承的值。 @turtle2099\n- 修复左侧留白足够时历史跳转条仍隐藏的问题，现在会根据可用空间自动显示或隐藏。 @turtle2099\n- 修复 Windows 上损坏的 PDF 或 Office 文档导致渲染卡住的问题。 @yudshj\n- 修复会话重新出现在 Host 列表后输入框仍锁定为“会话不可用”、需刷新页面的问题。 @turtle2099\n- 调整 grep / glob 在部分路径无法读取时的行为，由丢弃已找到结果调整为返回部分结果并标注搜索不完整。 @turtle2099\n- 修复自定义 Anthropic 路由在工具列表变化后因 thinking 签名失效被拒绝的问题。 @LegGasai\n- 修复选区跨过行内代码时引用按钮偏离选区中心的问题。 @turtle2099\n- 修复设置窗口中的“插件管理”入口会关闭窗口并跳转插件页的问题，现移除该入口，可从左侧栏进入插件页。 @turtle2099\n- 修复开启配置热重载时，修改人设或沙箱配置会导致插件重启、SDK 连接握手丢失以及已打开会话不可用的问题。 @LegGasai\n- 修正提问卡片提前关闭时已填写的答案丢失、编辑中的排队消息被取走时修改丢失的问题，丢失内容暂存至草稿框 @turtle2099\n- 修复 pi-ai 路由在压缩与工具结果保留时未估算图片 token 的问题。 @Dudu-0223\n- 改进连接器页面：未安装的官方连接器可打开详情页查看介绍与功能预览并直接安装。 @grllll\n- 修复 Desktop 中放大 Office 文档或拖宽右侧面板后，文档预览会退回简化渲染、显示效果变差的问题。 @yudshj\n- 修复 run_code 超时或中断时取消操作未及时传给进行中的工具调用的问题。 @kermanx\n\n### 其他变更\n\n- 移除 `agent-loop` 工厂方法和声明式 `agents` 配置，统一经 `ctx.agents` 创建与恢复 Agent，相关插件需按升级指南适配。 @Dudu-0223\n- 拆分 dsh-session-projection 相关运行时状态管理至 SessionData，相关插件需按升级指南适配。 @imccyu, @mektpoy\n- 调整（实验性）侧栏对话功能：支持重命名、归档等操作，优化会话面板内容。 @liukx0205\n- 调整（实验性） 开发者工具：新增主线程卡顿检测能力，并支持配置参数。 @turtle1999\n- 调整（实验性）开发者工具：新增 Slot 声明、注册项、元素布局定位能力。 @imccyu\n- 调整（实验性）Computer Use：支持持久化应用单次授权，优化操作行为指南，改进后台输入、窗口活动提醒与应用启动，并修复应用辅助功能树读取失败和旧连接清理后的恢复问题。 @CreatixChu, @Tuyixiang, @Dudu-0223, @ZiyaZhang, @huoyaoyuan, @koalazf99, @yudshj\n- Computer Use 支持在桌面端以浮窗形式预览当前回合 Computer Use 最近操作的系统窗口。 @yudshj\n- 调整请求标识：使用 DeepSeek 账号发起的请求会携带客户端平台与版本。 @turtle2099\n- 调整会话日志与反馈遥测的环境字段一致性：操作系统版本、架构。 @kurisu-2002\n- 移除会话日志遥测逐事件上报配置，仅保留按批次上报。 @kurisu-2002\n- 支持从 Codex 和 Claude Code 导入 MCP 服务器。 @grllll\n- 更新并适配企业微信、钉钉、飞书与腾讯会议连接器固定的 CLI 与技能指南版本。 @grllll\n- 添加“文件预览” CodeMirror 实现，开启后代码文件预览支持文件内查找、匹配导航与一键复制。 @turtle1999\n- SDK 添加 `sdk-preset` profile，适配与 Web 相同的 Agent 预设，并支持配置热重载。 @LegGasai\n- PTC 运行时支持禁用 Node API，仅保留标准 JavaScript 能力与显式绑定的模块，通过 disableNodeApi 显式开启。 @kermanx\n- 支持 Linux 桌面版 x64 AppImage 打包与应用内更新。 @winewill\n- 升级 pi-ai 适配器至 1.9.0，更新模型目录。 @LegGasai\n\nNew Features\n\n- Import DeepSeek conversations from your signed-in DeepSeek account and use the built-in Chat mode; see the Import DeepSeek chats guide (https://deepseek-harness.github.io/deepseek-harness/en/guide/deepseek-chat-import). by @LegGasai\n- View and manage signed-in devices and their online status in Remote Connection settings. by @EricMoin\n\n### Improvements\n\n- Unify how the session panel presents information, with auto-collapse, hover details, and stop actions, and refine the session island\'s in-progress state. by @Tuyixiang\n- Improve code review: comments follow their code lines, review lists support filters, and mobile layouts are more compact. by @LegGasai, @imccyu, @turtle2099\n- Improve the sidebar terminal: hand a taken-over Agent terminal back to the Agent to restore its input control. by @LegGasai\n- Speed up the home page and plugin pages, session initialization and streaming updates, and workspace file search. by @turtle2099, @yudshj\n- Speed up listing subagents by avoiding repeated Session log reads. by @Dudu-0223\n- Drag a Session from the sidebar onto the composer to insert a reference at the cursor. by @turtle2099\n\n### Bug Fixes\n\n- Fix multi-column tables in replies overflowing the message width: they now wrap within the text and scroll horizontally inside the table only when still too wide. by @turtle2099\n- Fix the error when adding an uncataloged model to a built-in provider that offers multiple protocols; it now explains the reason and points to the custom model API. by @LegGasai\n- Fix the access mode menu drifting upward or off screen while replies keep streaming. by @turtle2099\n- Fix local changes in a created worktree counting base-branch commits after the base branch is merged or rebased in. by @LegGasai\n- Fix Feishu/Lark bots failing to detect and reconnect a half-open connection; QQ bots now also reconnect immediately when a heartbeat is not acknowledged. by @std-microblock\n- Fix settings forms being unable to save entries whose config is overridden by a home patch. Saving now updates that override, and resetting returns to the value inherited by the current profile. by @turtle2099\n- Fix the history turn rail staying hidden when there is enough gutter space; it now shows or hides according to the available space. by @turtle2099\n- Fix corrupted PDF or Office documents stalling rendering on Windows. by @yudshj\n- Fix the composer staying locked as Session unavailable after the Host lists a Session again, which required a page reload. by @turtle2099\n- Update grep and glob so unreadable paths no longer discard matches: return partial results and mark the search incomplete. by @turtle2099\n- Fix custom Anthropic routes being rejected when tool-list changes invalidate the thinking signature. by @LegGasai\n- Fix the quote button missing the center of a selection that spans inline code. by @turtle2099\n- Fix the Plugin management entry in Settings closing the window and navigating to the Plugins page; the entry is removed from Settings, and Plugins remains available from the sidebar. by @turtle2099\n- Fix live configuration reloads restarting plugins and invalidating SDK handshakes or open Sessions when persona or sandbox settings change. by @LegGasai\n- Fix typed answers being lost when a question card closes early and edits being lost when a queued message is taken; the lost content is now kept in the composer draft. by @turtle2099\n- Fix pi-ai routes not estimating image tokens when compacting context or retaining tool results. by @Dudu-0223\n- Improve the Connectors page: uninstalled official connectors now open a detail page with an overview and feature previews and can be installed there. by @grllll\n- Fix Desktop Office previews switching to a simplified view after zooming in or widening the side panel. by @yudshj\n- Fix run_code timeouts and interruptions not promptly cancelling in-flight tool calls. by @kermanx\n\n### Chores\n\n- Remove the `agent-loop` factory methods and declarative `agents` config; Agent creation and resumption now go through `ctx.agents`, and plugins should follow the upgrade guide. by @Dudu-0223\n- Move runtime state management for `dsh-session-projection` into SessionData; affected plugins must follow the upgrade guide. by @imccyu, @mektpoy\n- Update side conversations (experimental): support renaming, archiving, and other actions, and refine the session panel. by @liukx0205\n- Update the experimental developer tools: add main-thread stall detection and support configuring its parameters. by @turtle1999\n- Update Developer tools (experimental): add Slot declarations, registration inspection, and element layout targeting. by @imccyu\n- Update Computer Use (experimental): support persisted app authorization choices, refine operation guidance, improve background input, window activity reminders, and app launch, and fix accessibility-tree read failures and recovery after stale connection cleanup. by @CreatixChu, @Tuyixiang, @Dudu-0223, @ZiyaZhang, @huoyaoyuan, @koalazf99, @yudshj\n- Computer Use previews the system window it most recently operated in the current turn as a floating window on desktop. by @yudshj\n- Adjust request identification: requests made with a DeepSeek account now carry the client platform and version. by @turtle2099\n- Make environment fields consistent in session logs and feedback telemetry, including OS version and architecture. by @kurisu-2002\n- Remove the per-event reporting option from session-log telemetry, keeping only batched uploads. by @kurisu-2002\n- Import MCP servers from Codex and Claude Code. by @grllll\n- Update and adapt the pinned CLI and skill-guide versions for the WeCom, DingTalk, Lark, and Tencent Meeting connectors. by @grllll\n- Add an optional CodeMirror file preview: once enabled, code previews gain in-file search, match navigation, and one-click copy. by @turtle1999\n- Add an `sdk-preset` profile to the SDK with the same Agent presets as Web and live configuration reloads. by @LegGasai\n- The PTC runtime can now disable Node APIs, keeping only standard JavaScript capabilities and explicitly bound modules; enable it with `disableNodeApi`. by @kermanx\n- Support Linux desktop x64 AppImage packaging and in-app updates. by @winewill\n- Upgrade the pi-ai adapter to 1.9.0 and update the model catalog. by @LegGasai\n\nFull Changelog: https://github.com/deepseek-ai/deepseek-harness/compare/dsh-v0.2.3-alpha.4...dsh-v0.3.0-alpha.1',
          'h': '89b87f68'
        },
        {
          'version': '0.2.3-alpha.4',
          'title': 'v0.2.3-alpha.4',
          'date': '2026-12-08',
          'dateRaw': '2026-12-08T07:57:13Z',
          'tags': [],
          'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4',
          'body': '中文 | English\n\n新增功能\n\n新增会话续跑插件（实验性），可在重启后自动或显式确认被中断需要继续的会话。 @turtle2099, @CreatixChu, @LegGasai, @imccyu, @tianyicui, @turtle1999\n\n体验优化\n\n工作区菜单新增“归档所有会话”，可一次归档该工作区的全部未归档会话。 @std4453\n改善会话数量多、重试记录或历史图片较多时的启动与会话加载速度，改善插件页加载速度。 @turtle2099, @imccyu\n改善页面交互流畅度：切换右侧栏标签、开合会话面板或调整输入区时，界面响应更快。 @imccyu\nIM QQ 机器人适配器支持合并转发及附件解析，并改进媒体消息发送与拒发提示。 @std-microblock\nIM 添加 Telegram 适配器支持机器人和用户账号收发文本、富文本及媒体消息，并支持流式回复。 @std-microblock\nIM 添加机器人管理，可扫码创建或绑定飞书 / Lark、QQ 机器人。 @shigma\n改进工作步骤中的 PTC 工具展示：工具行采用统一布局，折叠的程序调用在标题行概括子调用的活动与次数，“完全展开”时则直接呈现代码和子调用列表。 @Tuyixiang\n优化桌面端 Office 原生预览纹理同步开销。 @yudshj\nDeepSeek 账号和 DeepSeek API 的模型选择器不再列出 Off 推理等级。 @LegGasai\n回复消息中指向目录的 Markdown 链接会在侧栏打开目录。 @shigma\n会话面板收起时通过图标、名称与数量等方式在胶囊处显示正在进行的工作。 @Tuyixiang\n优化 Forge 中文件新增和删除、评审页状态栏的视觉布局。 @LegGasai\n\n问题修复\n\n调整 DeepSeek Messages 收到无效工具参数时的行为，由直接结束回合调整为重试请求。 @turtle2099, @LegGasai\n修复窄屏上侧栏抽屉完全打开后，插件浮层仍被抽屉边缘截断的问题。 @yudshj\n修复错误诊断遗漏嵌套错误堆栈的问题，并明确标记没有堆栈的错误。 @turtle2099\n修复回复中的 $ 金额容易被误排成公式、未闭合的 $$ 会导致后续正文显示异常的问题。 @Tuyixiang\n修复 Web 客户端在弱网断线后可能一直停在重连状态的问题。 @turtle2099, @imccyu\n改善 LiveShare 读者打开分享的速度。 @mektpoy\n修复展开插件安装详情后“立即启用”按钮被挤出可视区域的问题。 @turtle2099\n修复移动端侧栏终端中，部分中文输入法提交的空格和标点未送达终端的问题。 @turtle2099, @LegGasai, @mektpoy\n修复 PTC 程序中的未处理异步异常导致进程退出、保留变量丢失的问题。 @kermanx\n恢复或派生会话，以及 PTC 持久程序环境失效时，系统会先重建变量和对象句柄再继续执行。 @kermanx\n修复导入的对话续聊后，轨迹页和时间条把续聊轮次排在早先轮次之前的问题。 @LegGasai\n修复 Web 提问卡片提交带“推荐”标记的选项时，将推荐后缀一并写入答案的问题。 @turtle2099\n修复 macOS 桌面版的工作区窗口未激活时，第一次点击只激活窗口、不执行操作的问题。 @turtle2099, @Saafo\n修复工具调用的取消原因不含消息文本时，错误显示为 [object Object] 的问题；现在会明确报告 tool call aborted。 @turtle2099\n改进 Forge 变更视图在窄侧栏及桌面端下的布局与评审体验，同时优化变更请求的状态查看与创建确认，并支持按原提交查看过期讨论。 @LegGasai\n修复 pi-ai 路由可能将网关转发的上游错误误判为不可重试的问题。 @LegGasai\n修复本地子智能体因模型请求失败或被用户停止而结束时，父智能体收不到具体原因的问题。结算通知现在会包含错误码、HTTP 状态或用户停止说明。 @turtle2099\n改进自定义 MCP 服务器界面：删除与添加入口更醒目，连接测试结果显示完整内容。 @grllll\n在持久 PTC 程序在会话工作区变化后轻松重建环境，不再沿用旧目录权限。 @kermanx\n修复 LiveShare 观看者页面无法显示本地 Markdown 图片的问题。 @mektpoy\n修复对话运行时的状态行会被随回复一起选中的问题，复制内容现在只包含回复正文。 @turtle2099\n修正 pi-ai 模型关闭思考的推理档位。 @LegGasai\n修复输入框里写在引用消息旁的换行在发送后消失、追问与多组引用被拼成一段的问题。 @turtle2099\n修复选中助手消息最后一段时无法引用的问题。 @turtle2099, @imccyu, @lsdsjy\n修复通过局域网 HTTP 地址访问时，右键菜单的“复制链接地址”“复制文件路径”和“复制文件夹路径”提示失败的问题。 @turtle2099\n修复 HTTP 流式请求在 GET/HEAD 时仍附带 body、导致请求失败的问题。 @std-microblock\n\n其他变更\n\n拆分 dsh-session 模块相关实现至 SessionStore / SessionData，并弃用 Session.create 等接口，自定义配置与扩展需按升级指南适配。 @imccyu\n调整 React 模块加载方式，支持开发者替换注入实现。 @imccyu\n调整构建模式同时支持 TypeScript 6 / TypeScript 7 / tsrs 实现可切换，当前仍保持 TypeScript 6。 @imccyu\n调整模型提供方适配 pi-ai 升级至 1.8.0：Gemini 支持 xhigh 推理等级，模型目录与部分请求默认值随上游更新。 @LegGasai\n桌面版新增远程配置的获取与持久缓存，启动时读取已有快照并在后台刷新。 @winewill\n会话日志不再随模型请求发往未经明确允许的第三方网关。 @tianyicui\n调整会话日志上报格式和属性，默认每批事件合并为一条记录。 @kurisu-2002\n调整 Cordis 服务访问错误的生成方式，建议操作错误栈的插件按升级指南适配。 @turtle2099, @shigma\n调整 Cordis 事件分发：ctx.emit() 现在会执行全部监听器，再把同步错误聚合为 AggregateError 抛出，异步拒绝则记入各自监听器的日志。相关插件需按升级指南检查错误处理。 @shigma\n调整 HMR 机制：仅从已求值的模块读取插件。 @shigma\n添加 dsh-upgrade-plugin 技能，引导修复升级后因兼容性要求无法加载的已安装插件。 @turtle1999\n侧边会话（实验性）调整支持从主会话当前进度派生、从会话面板重新打开并查看自身内容，不再嵌套。 @liukx0205, @turtle2099, @Dudu-0223, @Magolor, @Yifffan\nComputer Use 原生辅助程序随发布产物打包，并优化程序体积。 @huoyaoyuan, @yudshj\nComputer Use 改进键鼠输入与窗口控制：支持后台发送键盘和鼠标输入，默认不请求占用系统键鼠，支持在用户操作时抑制操作指令发送。 @huoyaoyuan, @CreatixChu\nComputer Use 改进窗口在多桌面、最小化、受遮挡情况的处理行为，更新应用授权协议。 @huoyaoyuan, @Tuyixiang, @sjw1231, @CreatixChu, @Dudu-0223, @yudshj\nComputer Use 在对话历史中显示可读的操作名称和图标，成功的截图可直接展开查看。 @Tuyixiang\n调整模型目录与默认模型初始化接口。 @Dudu-0223\n调整工具定义接口：新增可选的 environment 声明，用于说明工具与执行机器的关系。 @turtle2099\n添加对话用户操作扩展槽，插件可在开启轮次的用户消息下添加操作。 @liukx0205\n调整目录选择器：新增可复用的 directory.browser 等插槽实现，自定义组合需按升级指南适配。 @imccyu\n迁移消息反馈逻辑实现至会话投影维护。 @imccyu\n桌面版更新设置新增正式版、开发版、每日构建版渠道。 @winewill\n实现 Environment 插件基础能力，可通过 SSH 让工具（文件读写、搜索、Shell 与程序化调用）在远端主机上遵循沙箱策略运行。 @turtle2099, @turtle1999\n\nNew Features\n\nAdd an experimental session auto-resume plugin. After a restart, it can resume interrupted sessions either automatically or after explicit confirmation. by @turtle2099, @CreatixChu, @LegGasai, @imccyu, @tianyicui, @turtle1999\n\nImprovements\n\nThe workspace menu now includes Archive all sessions, which archives every unarchived session in the workspace at once. by @std4453\nSpeed up startup and session loading when there are many sessions, retry records, or historical images. The Plugins page also loads faster. by @turtle2099, @imccyu\nImprove the smoothness of page interactions: the interface responds faster when switching right-sidebar tabs, opening or closing the session panel, or adjusting the input area. by @imccyu\nThe IM QQ bot adapter now parses merged-forward records and attachments, stops adding blank captions to media-only messages, and clarifies why proactive messages were refused. by @std-microblock\nAdd a Telegram adapter to IM so bot and user accounts can send and receive text, rich text, and media messages, with support for streaming replies. by @std-microblock\nIM now supports bot management, letting you create or link Feishu/Lark and QQ bots by scanning a QR code. by @shigma\nImprove how PTC tools are presented in work details: tool rows use a consistent layout, collapsed program calls summarize subcall activity and count in their title, and Verbose mode shows the code and subcall list directly. by @Tuyixiang\nReduce texture synchronization overhead for native Office previews on Desktop. by @yudshj\nThe model selectors for the DeepSeek account and DeepSeek API providers no longer list Off as a reasoning level. by @LegGasai\nMarkdown links to directories in reply messages now open the directory in the sidebar. by @shigma\nWhen the session panel is collapsed, ongoing work is now shown on the pill using icons, names, counts, and other indicators. by @Tuyixiang\nImprove the visual layout of added and deleted line counts and the review page status bar in Forge. by @LegGasai\n\nBug Fixes\n\nAdjust how DeepSeek Messages handles invalid tool arguments: it now retries the request instead of ending the turn immediately. by @turtle2099, @LegGasai\nFix plugin popovers being clipped by the edge of the fully open sidebar drawer on narrow screens. by @yudshj\nFix error diagnostics so nested errors include their stack traces and errors without a stack trace are explicitly marked. by @turtle2099\nFix replies misrendering dollar amounts as math formulas and unclosed $$ delimiters causing later body text to display incorrectly. by @Tuyixiang\nFix the Web client getting stuck reconnecting after a dropout on a slow network. by @turtle2099, @imccyu\nLiveShare links open faster for viewers. by @mektpoy\nFix the Enable now button being pushed out of view when plugin installation details are expanded. by @turtle2099\nFix spaces and punctuation submitted by some Chinese input methods not reaching the sidebar terminal on mobile devices. by @turtle2099, @LegGasai, @mektpoy\nFix unhandled async errors in PTC programs that terminated the worker and lost retained variables. by @kermanx\nWhen a session is resumed or forked, or a persistent PTC program environment is lost, the system recreates variables and object handles before continuing. by @kermanx\nFix the trajectory page and timeline placing the continued turn before imported turns after resuming an imported conversation. by @LegGasai\nFix submitted answers from Web question cards retaining the Recommended suffix on the selected option. by @turtle2099\nFix the first click on an inactive macOS Desktop workspace window only activating the window instead of also performing the action. by @turtle2099, @Saafo\nFix tool calls cancelled without a message showing [object Object]. They now report tool call aborted. by @turtle2099\nImprove the Forge changes view layout and review experience in narrow sidebars and the desktop app, clarify change request status and creation confirmations, and let reviewers open outdated discussions at the original commit. by @LegGasai\nFix a case where pi-ai routes could misclassify upstream errors relayed by a gateway as non-retryable. by @LegGasai\nFix local subagent settlement notices leaving the parent without a reason when a model request failed or the user stopped the child. The notice now includes the error code and HTTP status, or says that the user stopped the subagent. by @turtle2099\nImprove the custom MCP server interface with more prominent delete and add controls and full connection test results. by @grllll\nPersistent PTC programs can now easily rebuild their environment when the session workspace changes and no longer reuse the old directory permissions. by @kermanx\nFix local Markdown images not displaying on the LiveShare viewer page. by @mektpoy\nFix the running status row being included when copying an assistant reply. Copying now includes only the reply text. by @turtle2099\nFix the reasoning level for disabling thinking on pi-ai models. by @LegGasai\nFix line breaks typed beside quoted messages in the composer being lost after sending, which merged follow-up text and multiple quote groups into one block. by @turtle2099\nFix being unable to quote the final paragraph of an assistant message when it is selected. by @turtle2099, @imccyu, @lsdsjy\nFix the context menu actions Copy link address, Copy file path, and Copy folder path failing when DSH is accessed over a LAN HTTP address. by @turtle2099\nFix HTTP streaming requests failing on GET/HEAD when a request body was still attached. by @std-microblock\n\nChores\n\nSplit the implementation of the dsh-session module across SessionStore and SessionData, and deprecate interfaces such as Session.create. Custom configurations and extensions must follow the upgrade guide to adapt. by @imccyu\nDevelopers can now swap out the React implementation loaded by the client. by @imccyu\nBuilds can use TypeScript 6, TypeScript 7, or tsrs. TypeScript 6 remains the default. by @imccyu\nUpdate model provider support by upgrading pi-ai to 1.8.0. Gemini supports the xhigh reasoning level, and the model catalog and some request defaults follow upstream changes. by @LegGasai\nDesktop now fetches remote configuration and keeps a persistent local cache, loading the existing snapshot at startup and refreshing it in the background. by @winewill\nSession logs are no longer sent with model requests to third-party gateways that are not explicitly allowed. by @tianyicui\nUpdate the session log reporting format and attributes so each event batch is combined into one record by default. by @kurisu-2002\nAdjust how Cordis generates service access errors. Plugins that handle these error stacks should follow the upgrade guide to adapt. by @turtle2099, @shigma\nUpdate Cordis event dispatch: ctx.emit() now runs every listener, then throws synchronous errors together as an AggregateError, while asynchronous rejections are logged against their own listeners. Affected plugins should consult the upgrade guides to review their error handling. by @shigma\nUpdate HMR to read plugins only from evaluated modules. by @shigma\nAdd the dsh-upgrade-plugin skill for repairing installed plugins that fail to load after an upgrade due to compatibility requirements. by @turtle1999\nSide conversations (experimental) can now branch from the main session\'s current progress and be reopened from the session panel to show their own content. Nesting is no longer supported. by @liukx0205, @turtle2099, @Dudu-0223, @Magolor, @Yifffan\nThe native Computer Use helper now ships with release artifacts and has a smaller distribution size. by @huoyaoyuan, @yudshj\nImprove how Computer Use handles keyboard, mouse, and window control. It supports background keyboard and mouse input, does not request control of the system mouse or keyboard by default, and can suppress action commands while the user is operating the computer. by @huoyaoyuan, @CreatixChu\nImprove how Computer Use handles windows across multiple desktops and windows that are minimized or obscured, and update its app authorization protocol. by @huoyaoyuan, @Tuyixiang, @sjw1231, @CreatixChu, @Dudu-0223, @yudshj\nComputer Use actions in the chat history now have readable labels and icons, and successful screenshots can be expanded to view the captured image. by @Tuyixiang\nAdjust the model catalog and default-model initialization interfaces. by @Dudu-0223\nTool definitions now accept an optional environment declaration that describes how a tool relates to the execution machine. by @turtle2099\nAdd a user-actions extension slot so plugins can add actions to the user message that starts a turn. by @liukx0205\nUpdate the directory picker with reusable slot implementations such as directory.browser. Custom compositions must follow the upgrade guide to adapt. by @imccyu\nMove message feedback handling into a session projection. by @imccyu\nDesktop update settings now offer stable, develop, and nightly channels. by @winewill\nImplement the foundational capabilities of the Environment plugin, enabling file reads and writes, search, shell commands, and programmatic calls to run on a remote host over SSH under the sandbox policy. by @turtle2099, @turtle1999\n\nFull Changelog: dsh-v0.2.3-alpha.3...dsh-v0.2.3-alpha.4',
          'h': 'f61cfbf5'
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
      'lastOkAt': '2026-12-12 07:48',
      'entryCount': 40,
      'entries': [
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
        },
        {
          'version': '0.6.6',
          'title': '跨设备协作与新版内置浏览器',
          'date': '2026-12-08',
          'dateRaw': '2026年12月8日',
          'tags': [
            '功能',
            '内置浏览器',
            '云端文件预览',
            '远程设备设置',
            '智能体私聊与讨论',
            '优化'
          ],
          'url': 'https://docs.qoder.cn/product-overview/qoder-update-log',
          'body': '跨设备协作与新版内置浏览器\n功能\n- 内置浏览器 ：可清理缓存、搜索浏览记录和管理下载。在 macOS 上，还可经授权从受支持的本机浏览器导入网站登录状态。\n- 云端文件预览 ：可在云端任务中以只读方式预览 PDF、DOCX、XLSX 和 PPTX 文件。\n- Qoder Bot 任务授权 ：当 Qoder Bot 请求在本机执行任务时，可直接在对话卡片中允许或拒绝。\n- 远程设备设置 ：经电脑授权后，可从手机调整这台电脑的远控和保持唤醒设置。\n- 智能体私聊与讨论 ：在 「讨论」中，使用同一账号登录另一台设备，即可继续与智能体的私聊。也可让自己设备上的智能体回复未 @ 它的消息。\n优化\n- 侧边导航坞 ：导航坞位于应用内时，导航入口默认在上，用量和头像在下。合并两区后，可拖动调整大小和位置。\n- 扩展 ：扩展管理入口已从「设置」移至「扩展」侧栏。\n- 技能启停 ：本机安装的用户级技能可设为「启用」「仅手动调用」或「禁用」。\n- 项目置顶 ：在「项目」侧栏置顶的协作项目，会同步到同一账号的其他设备。\n- 知识中心 ：刷新知识库后，可从上次读到的位置继续阅读。知识卡片会列出其覆盖的文件路径。\n修复\n- 修复 SSH 会话重连失败时，远端已接收的任务可能意外中断的问题。\n- 修复保存项目时因更改冲突而无法关联本机文件夹的问题。\n- 修复连接 Qoder Bot 云电脑时，部分额度不足提示未显示账单入口的问题。\n- 修复刷新 Word 文档后可能丢失未保存更改的问题。\n- 修复部分情况下无法在远端设备上预览或分享 Sites 站点的问题。\n2026年12月2日'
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
      'lastOkAt': '2026-12-12 07:48',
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
      'lastOkAt': '2026-12-12 07:48',
      'entryCount': 19,
      'entries': [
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
        },
        {
          'version': '4.1.2',
          'title': '4.1.2',
          'date': '2026-12-01',
          'dateRaw': '发布于 2026年12月1日',
          'tags': [
            '新功能',
            '问题修复'
          ],
          'url': 'https://zcode.z.ai/changelog',
          'body': '新功能\n- 远程项目支持工作树，并可在设置的「工作树」页面统一管理\n- 右侧面板新建标签页时新增搜索和访问，可快速访问浏览器或查找文件和功能\n- 文本、PDF、视频和 Office 附件可直接在右侧面板预览\n- MCP 设置新增开关，同项目的会话可共用一个进程\n- 主智能体选择 GLM-5.4 模型，内置子智能体选择「默认」时自动组合采用 GLM-5.3-Flash 模型\n- 后台子智能体回复后可继续执行自身任务，状态显示更准确\n- 超过 10 页的 PDF 改为分页引用，由模型按需读取\n- 浏览器任务可操控你的 Chrome 或 Edge，并支持设置默认浏览器\n- 智能体最新一轮的文件改动会保留，可直接进入审查\n- 并行任务显示各阶段数量与失败汇总\n- 目录和「变更」区新增 Git 菜单，可快速提交和推送\n- 新增西班牙语、巴西葡语等五种界面语言\n- 大文本预览上限提升到 512 KB，超出时可打开原文件\n- 内置浏览器的「最近访问」显示页面预览图\n- 对话注释不再限制最多 8 条\n- JS 代码引用了跨调用的变量时，结果会附加提示\n- 停止或删除分享前会提示附件访问的剩余时限\n- 优化图标、间距、滚动条等界面细节\n问题修复\n- 修复特殊字符文本导致会话卡死、无法继续的问题\n- 修复技能目录含无法读取条目时应用崩溃的问题\n- 修复切换深浅色主题后代码块颜色不刷新的问题\n- 修复恢复待安装更新时可能下载已下架版本的问题\n- 修复 Windows 更新校验偶发失败导致无法安装的问题\n- 修复「复制到新工作树」在文件变更后失败的问题\n- 修复工作树任务中浏览器接管报错的问题\n- 手机和网页远程控制可正常打开工作树中的任务\n- 重新发送编辑内容时，可选择是否回退文件改动\n- 修复草稿恢复时输入框已有内容被清空的问题\n- 修复编辑后重发的消息执行内容不正确的问题\n- 修复新建会话后侧边栏未定位到新会话的问题\n- 修复 Windows 旧版源工作区会话无法恢复的问题\n- 远程连接能正确识别 Windows 自带的命令行\n- 修复 .ts 文件被误当作视频打开的问题\n- 修复本机链接紧贴中文标点时预览卡吞掉后文的问题\n- 修复代码评论遇特殊引号时正文显示异常的问题\n- 修复评论框输入中点击外部被误关闭的问题\n- 修复文件右键菜单加载打开方式时选项跳动的问题\n- 打开配置了 Git 过滤器的仓库不再触发外部程序\n- 修复未推送改动统计遗漏未提交文件的问题\n- 修复手动取消归档的会话又被自动归档的问题\n- 修复自定义模型档位失效时新建任务的显示问题\n- 修复创建会话接口无法指定思考档位的问题\n- 修复窄窗口下仓库导航位置跳动的问题\n- 修复部分报错固定显示中文、不跟随界面语言的问题\n- 修复自动化与插件市场页缺少窗口按钮的问题\n- 修复会话中模型切换提示显示不准确的问题\n- 内置浏览器打开本地非网页文件时改为文件预览\n- 修复预览页面打开与写回文件缺少校验的问题'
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
      'lastOkAt': '2026-12-12 07:48',
      'entryCount': 98,
      'entries': [
        {
          'version': '5.13.1',
          'title': '5.13.1 版本发布 🚀（2026-12-10）[灰度中]',
          'date': '2026-12-10',
          'dateRaw': '2026-12-10',
          'tags': [],
          'url': 'https://www.codebuddy.cn/docs/workbuddy/Changelog#_5-13-1-版本发布-🚀-2026-12-10-灰度中',
          'body': '- 修复专家团任务终止后子成员详情页仍在计时的问题\n- 修复关闭锁屏运行后定时任务仍在锁屏状态下执行的问题\n- 修复升级后部分会话无法打开的问题\n- 修复 AI 编辑 HTML 页面时重复打开新页签、标签栏堆积，以及使用 Cmd+Enter 发送后对话输入框残留选区和指令的问题\n- 修复侧边任务栏移动历史会话分组失败但显示成功的问题\n- 修复历史会话恢复失败时错误提示信息不足的问题\n- 修复网络盘工作区中会话加载失败、无法发起对话的问题\n- 修复项目任务加载状态显示位置偏移到内容区左上角的问题'
        },
        {
          'version': '5.13.0',
          'title': '5.13.0 版本发布 🚀（2026-12-09）[灰度中]',
          'date': '2026-12-09',
          'dateRaw': '2026-12-09',
          'tags': [],
          'url': 'https://www.codebuddy.cn/docs/workbuddy/Changelog#_5-13-0-版本发布-🚀-2026-12-09-灰度中',
          'body': '- 新增自定义菜单打开方式配置，支持内嵌页面或跳转浏览器打开，自建应用在浏览器打开时免授权\n- 新增临时对话，继承主对话上下文且可共享工作文件，适合名词解释、方案对照等不中断主对话的场景\n- 新增连接器推荐与安装引导，对话中可直接唤起使用\n- 新增语音输入错误提示，录音异常时给出明确说明\n- 新增资料库文档与文件夹快捷方式\n- 新增移动端登录与远程连接的独立开关，可按渠道配置生效范围\n- 新增高级用量策略，可在总用量限额基础上叠加单个模型的最高限额\n- 新增企业网盘容量展示\n- 新增企业智能体唤起并预填提示词\n- 新增云端任务创建时选择分组\n- 新增套件强制下发\n- 新增自定义智能体多模型配置，发布后可自行切换模型\n- 新增企业版意见反馈弹窗智能诊断，可管控该入口\n- 优化企业智能体对话页交互，对齐任务场景体验\n- 优化团队工作台的分享与发布，分享与发布分开，发布后可停用或更新，分享内容可置顶找回，并支持发布到灵感社区\n- 优化专家、技能、连接器与套件配置的多语言支持\n- 优化会话分享内容，不再带出模型切换提示\n- 优化启动后侧栏出现较慢的问题\n- 优化专家团同一成员的多次执行，收拢为一行展示\n- 修复切换到 Ask 后新消息被拒绝发送的问题\n- 修复本地模型长时间无响应时对话被显示为中断的问题\n- 修复鸿蒙 PC 窗口最大化与最小化按钮顺序颠倒、窗口控制图标偏小未对齐的问题\n- 修复错误提示未跟随语言显示，仅显示英文的问题\n- 修复专家团子成员详情页只显示单侧问答、一问一答不成对的问题\n- 修复专家团成员派单与回复错位、任务结束后仍显示执行中的问题\n- 修复插件授权成功后仍提示失败，并重复弹出提醒的问题\n- 修复本地数据异常导致应用无法启动的问题\n- 修复旧会话切换后新会话找不到工具的问题\n- 修复偶现消息发送后短暂显示思考中、随后没有任何输出的问题\n- 修复深色模式下内置浏览器页面界面分层异常的问题\n- 修复云电脑会话出现未知错误导致任务失败的问题\n- 修复侧边任务列表出现同名重复分组的问题\n- 修复长任务调用超过 60 秒必定失败的问题\n- 修复付费模型使用内置音频转写时未弹出计费确认的问题\n- 修复右侧面板收起再展开后应用内容消失、并出现两个同名标签的问题\n- 修复卸载插件时勾选同时取消连接器授权、实际未撤销的问题\n- 修复共享路径下文档图片提取失败、修改文件报错的问题\n- 修复远程桌面远端程序被误关闭的问题\n- 修复云任务网络波动断连后卡在思考中的问题\n- 修复连续调用工具陷入循环的问题\n- 修复云端任务创建失败并提示检查网络的问题\n- 修复海外版语言设置缺少西班牙语（欧洲）、越南语、泰语、阿拉伯语的问题\n- 修复偶现进入插件列表显示加载失败的问题\n- 修复多个插件无法安装的问题'
        }
      ]
    }
  ]
};
