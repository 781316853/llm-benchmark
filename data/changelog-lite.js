// 注:本文件供页面加载,由 scripts/lib/changelog.js 每次抓取后自动派生,请勿手改。
// 每个工具只保留最近 2 条(页面显示上限)+ entryCount(全量条数);
// 全量历史见同目录 changelog.js(抓取端合并基线,页面不加载)。
window.CHANGELOG = {
  'updated': '2026-12-14',
  'refreshedAt': '2026-12-14 22:40',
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
      'lastOkAt': '2026-12-14 22:40',
      'entryCount': 135,
      'entries': [
        {
          'version': '0.177.4',
          'title': '0.177.4',
          'date': '2026-12-12',
          'dateRaw': '2026-12-12T22:01:05Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.177.4',
          'body': '更新日志\n完整变更日志：rust-v0.177.3...rust-v0.177.4',
          'h': '75a41e5c'
        },
        {
          'version': '0.177.3',
          'title': '0.177.3',
          'date': '2026-12-11',
          'dateRaw': '2026-12-11T23:28:18Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.177.3',
          'body': '新功能\n- GPT-6.3 Astra 现在是捆绑目录中的默认模型，可在 Amazon Bedrock 和 Google Vertex AI 上使用。( #67276 )\n错误修复\n- 隐藏 Bedrock 和 Vertex AI 上不受支持的“持续推理”选项，以及 Vertex AI 上的“快速”模式。（#67276）\n变更日志\n完整变更日志：rust-v0.177.1...rust-v0.177.3',
          'h': 'afad62d1'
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
      'lastOkAt': '2026-12-14 22:40',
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
      'lastOkAt': '2026-12-14 22:40',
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
      'lastOkAt': '2026-12-14 22:40',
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
      'lastOkAt': '2026-12-14 22:40',
      'entryCount': 51,
      'entries': [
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
        },
        {
          'version': '0.3.0-rc.1',
          'title': 'v0.3.0-rc.1',
          'date': '2026-12-12',
          'dateRaw': '2026-12-12T12:06:13Z',
          'tags': [
            '新增功能',
            'New Features',
            '体验优化',
            '问题修复',
            '其他变更',
            'Improvements'
          ],
          'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1',
          'body': '作为 0.3.0 系列的首个候选版本，本版本汇总了自 v0.2.2-rc.5 以来的主要用户和开发者相关变更。\n\n新增功能\n\n- 新增代码审阅页面：可集中查看和处理本人相关的 PR，页面内可打开会话与智能体协作审阅，单个变更请求也可在右侧边栏标签中打开。 @LegGasai, @shigma, @imccyu, @turtle2099, @ZiyaZhang\n- 新增安装和管理 MCP 与 CLI 连接器能力，提供 Linear、Notion、腾讯文档、飞书、企业微信、腾讯会议和钉钉等官方连接器。支持统一管理账号与授权，按需加载 MCP 工具、从 Codex 和 Claude Code 导入 MCP 服务器。 @grllll, @ZiyaZhang\n- 新增 Web 远程连接设置，支持二维码、登录链接和设备配对管理，同时提供插件标准化连接鉴权 API。 @EricMoin, @imccyu, @LegGasai\n- 新增会话状态面板，可将环境、变更请求、子智能体、侧栏对话、后台任务等领域信息聚合或明细展示。 @LegGasai, @Tuyixiang, @imccyu\n- 新增会话已读/未读状态，完成后提醒未读，可用菜单或快捷键切换；改善最近会话切换并保留侧栏状态。 @Saafo, @imccyu\n- 支持导入已登录的 DeepSeek 账号的 DeepSeek 会话，并提供 \'聊天模式\' 对话体验，详见 导入 DeepSeek 对话指南 (https://deepseek-harness.github.io/deepseek-harness/guide/deepseek-chat-import)。 @LegGasai\n- 添加语音输入 DeepSeek 云端识别能力。 @LegGasai\n- 插件市场支持添加 Git 仓库作为插件来源，私有仓库中的插件也能浏览和安装。 @acehinnnqru\n- 添加语音朗读插件（实验性），可用 DeepSeek 语音合成朗读已完成的助手回复。 @LegGasai\n- 新增会话续跑插件（实验性），可在重启后自动或显式确认被中断需要继续的会话。 @turtle2099, @CreatixChu, @LegGasai, @imccyu, @tianyicui, @turtle1999\n- 新增时间线插件（实验性）：可查看智能体任务树、阻塞事项和进展报告，会话讨论记录。 @Magolor\n- 新增侧栏对话（实验性）：可用 `/side` 从当前会话派生并在右侧栏继续对话，支持重命名、归档和重新打开。 @liukx0205, @turtle2099, @Dudu-0223, @Magolor, @Yifffan, @imccyu\n- 新增 IM 即时通讯插件（实验性）：支持 QQ、Telegram、飞书和 Lark，可扫码创建或绑定机器人，在群聊和私聊中向智能体发起任务、收发文本、富文本及媒体消息。 @shigma, @std-microblock\n\n### 体验优化\n\n- 工作区菜单新增“归档所有会话”，可一次归档该工作区的全部未归档会话。 @std4453\n- 支持将侧栏会话、指定文件作为引用添加到对话草稿中。 @turtle2099, @Kaige-Gao, @liukx0205, @mektpoy\n- 右侧栏文件目录树支持打开消息中指向目录的链接，并支持展开工作树外目录。 @shigma, @LegGasai\n- 在空白输入框按 ↑ 可召回本会话已发送的消息文本，再用 ↑/↓ 浏览，不覆盖正在编辑的草稿。 @std4453\n- 可从会话标题的「更多」菜单直接复制当前会话 ID。 @turtle2099, @CreatixChu, @mektpoy, @tianyicui\n- 对话和轨迹按来源显示系统指令更新，轨迹还可查看当时生效的提示词和工具增删。 @Tuyixiang\n- 可开启待办提醒：任务清单仍有未完成项且连续多条助手消息未更新清单时，提醒智能体核对进度；默认关闭。 @kermanx\n- 可在对话中用 `@` 查找并引用已安装的插件，让智能体获知插件的版本、安装位置和启用状态。 @turtle1999\n- 优化搜索列表的模糊与跨语言匹配，例如输入 cpt 可找到 /compact；新建会话时可按名称或目录路径搜索工作区。 @turtle1999, @acehinnnqru\n- 改善 web_fetch 网络失败时的提示，显示可读的失败原因和处理建议。 @turtle2099, @Elevator14B\n- Office 技能统一通过 /office 提供 Word、PowerPoint 和 Excel 指引，旧格式命令和自定义配置需迁移；内置 Python 提供 pypdf，Office 指引也说明如何用它处理已有 PDF。 @yudshj\n- 可从对话中的压缩记录在右侧栏预览手动或自动生成的上下文压缩摘要。 @yudshj\n- 可将普通会话从列表拖到右侧栏打开并继续对话，无需离开当前会话。 @turtle2099, @Yifffan, @liukx0205\n- 优化工作树与本地变更体验：工作树内可在 workspace-write 模式暂存和提交，支持从远端分支创建、自定义分支名及首条消息后创建；本地变更支持暂存、还原和查看其他分支与工作树；同时完善变更请求状态反馈、窄窗口布局和差异评审，并修复工作树基准比较及 PTC 内操作的 PR 未绑定问题。 @LegGasai, @imccyu, @turtle2099\n- 完善子智能体对话体验与主对话一致：支持选择图片附件、切换当前会话模型和更新可用模型，并且优化父子消息来源/通知、授权设置等使用体验。 @Dudu-0223, @turtle2099, @Yifffan\n- 完善子智能体与父会话的交互和状态同步，优化侧栏状态、消息继承分割标志、停止原因、等待期间提醒体验。 @turtle2099, @Dudu-0223, @Kaige-Gao, @imccyu, @Yifffan, @yudshj, @Magolor, @koalazf99\n- 改进 PTC 展示：工作步骤中的工具行采用统一布局，折叠的程序调用会概括子调用活动与次数，会话中的 `run_code` 与 `cua_run_code` 默认折叠为可展开摘要。 @Tuyixiang, @Dudu-0223, @imccyu\n- 统一交付、模型重试与工具行的显示和查看入口，可从重试记录直接打开对应请求的轨迹。 @turtle2099, @Yifffan, @imccyu, @std4453\n- 优化 DeepSeek 模型多张图片并发上传、限流重试、上传无响应问题，pi-ai 适配器会按尺寸和字节上限缩图，并正确估算图片 token。自定义图片配置需按升级指南适配。 @CreatixChu, @LegGasai, @Dudu-0223\n- 改善整体性能：加快首页、插件页和会话的启动与加载，提升流式输出、长会话滚动与轮次导航、拖动右侧栏、工作区文件搜索、子智能体列表、会话列表的响应，并减少内存占用与 Markdown 大表格、列表卡顿。 @turtle2099, @imccyu, @yudshj, @std-microblock, @turtle1999\n- 通用设置按用途分组；模型设置支持拖动排序，并可直接更换或清除 API 密钥。 @Yifffan, @LegGasai\n- 改进插件页与插件管理体验：完善安装、更新、失败提示和重启指引，插件刷新会显示进度与计数，插件页提供设置与启停入口；设置窗口不再提供插件管理入口。 @turtle2099, @LegGasai, @turtle1999, @Yifffan, @ZiyaZhang\n- 改进侧栏终端：用户接管 Agent 终端后可点击“交还给 Agent”恢复 Agent 的输入权。 @LegGasai\n- 优化自动化任务的推荐、删除确认和会话标记，新增「每周回顾」推荐。 @ZiyaZhang, @turtle2099, @turtle1999\n- 桌面版可从应用菜单直接打开「设置」，菜单同步显示当前生效的单步快捷键。 @lsdsjy\n- 优化界面显示与列表交互，统一图标、对齐和间距，改善侧栏滚动与拖动排序，修复多处显示问题。 @turtle2099, @grllll, @yixiangihsiang, @shigma, @std4453, @oraluben, @winewill, @07akioni\n\n### 问题修复\n\n- 修复步骤开始前非预期异常可能导致待处理消息丢失的问题。 @liukx0205\n- 修正提问卡片提前关闭时已填写的答案丢失、编辑中的排队消息被取走时修改丢失的问题，丢失内容暂存至草稿框 @turtle2099, @liukx0205, @mektpoy\n- 修复切换会话时草稿附件丢失的问题，上传和图片预览也会保留。 @mektpoy\n- 修复切换模型后首个请求超出上下文时会话卡住的问题，自动恢复和 /compact 改用最近回答的模型生成摘要。 @LegGasai\n- 修复开启配置热重载时，修改人设或沙箱配置会导致插件重启、SDK 连接握手丢失以及已打开会话不可用的问题。 @LegGasai\n- 修复会话重新出现在 Host 列表后输入框仍锁定为“会话不可用”、需刷新页面的问题。 @turtle2099\n- 修复自定义 Anthropic 路由在工具列表变化后因 thinking 签名失效被拒绝的问题。 @LegGasai\n- 修复回复中的多列表格超出正文宽度的问题：优先在正文内换行，仍放不下时在表格内横向滚动。 @turtle2099, @ZiyaZhang\n- 修复 Web 客户端在弱网断线后可能一直停在重连状态的问题。 @turtle2099, @imccyu\n- 修复 HTTP 流式请求在 GET/HEAD 时仍附带 body、导致请求失败的问题。 @std-microblock\n- 修复部分 Linux 环境中 CLI 输出版本号后偶发卡住导致 SDK 启动预检超时的问题。 @koalazf99\n- 修复仅使用 DeepSeek 账号重新登录时，新会话的默认模型和推理强度被重置的问题。 @LegGasai\n- DeepSeek Messages 和 pi-ai 适配器遇到无效工具参数时会重试请求，并继续当前回合。 @turtle2099, @LegGasai\n- 修复 read 和 glob 在处理大文件或大量结果后持续占用过多内存的问题。 @turtle2099, @imccyu\n- 修复回复中的 $ 金额容易被误排成公式、未闭合的 `$$` 会导致后续正文显示异常的问题。 @Tuyixiang\n- 修复 macOS 桌面版的工作区窗口未激活时，第一次点击只激活窗口、不执行操作的问题。 @turtle2099, @Saafo\n- 修复 macOS 上输入框按 Home/End 会滚动对话的问题，现在移到当前行首或行末。 @ZiyaZhang\n- 修复移动端侧栏终端中，部分中文输入法提交的空格和标点未送达终端的问题。 @turtle2099, @LegGasai, @mektpoy\n- 修复导入的对话续聊后，轨迹页和时间条把续聊轮次排在早先轮次之前的问题。 @LegGasai\n- 修复输入框里写在引用消息旁的换行在发送后消失、追问与多组引用被拼成一段的问题。 @turtle2099\n- 修复消息引用选中消息最后一段时无法引用，选区跨过行内代码时按钮偏移的问题。 @turtle2099, @imccyu, @lsdsjy, @Yifffan\n- 修复文件引用 @ 可能显示不存在的路径为文件引用，以及会话切换时指向错误的问题。 @LegGasai\n- 修复通过局域网 HTTP 地址访问时，右键菜单的“复制链接地址”“复制文件路径”和“复制文件夹路径”提示失败的问题。 @turtle2099\n- 修复浏览器拒绝剪贴板写入时复制按钮无效的问题。 @turtle2099, @turtle1999\n- 修复 Desktop 中放大 Office 文档或拖宽右侧面板后，文档预览会退回简化渲染、显示效果变差的问题。 @yudshj\n- 修复智能体思考下一步时工作步骤未显示已完成操作的问题。 @turtle2099, @imccyu\n- 修复只创建或编辑过自动化任务的会话也显示时钟标记的问题。 @Magolor\n- 修复从会话标题打开菜单时，侧栏行误显示操作按钮并截断标题的问题。 @turtle2099, @lsdsjy, @winewill\n- 修复手动排序时本页新建的分支会话落到列表底部的问题，分支会话会排在来源会话上方。 @turtle2099, @std4453\n- 修复对话中的气泡和连续预览图片间距，以及宽表格左侧空白和滚动条错位问题。 @shigma, @turtle2099, @imccyu, @Yifffan\n- 修复实验性统计视图加载较早轮次时阅读位置跳动的问题，统计偏好会在浏览器内保留。 @mektpoy\n- 修复流式输出时浮动界面的位置漂移。 @turtle2099, @shigma, @imccyu\n- 修复设置页无法保存被 home patch 覆盖的配置项的问题，保存时会更新该覆盖，重置后回到当前配置组合继承的值。 @turtle2099, @LegGasai, @turtle1999\n- 修复 Windows 安装完成时拖动导致输入卡住和关闭按钮失效，以及卸载后残留系统登记、清理失败未报告的问题。 @winewill\n- 修复 pi-ai 路由可能将网关转发的上游错误误判为不可重试的问题。 @LegGasai\n- 修复窄屏上侧栏抽屉完全打开后，插件浮层仍被抽屉边缘截断的问题。 @yudshj\n- 修复工具请求低于当前沙箱权限时被拒绝的问题：调用沿用当前权限，请求更高权限仍需审批。 @turtle2099\n- 修复 Windows 桌面版用「在应用中打开」启动 VS Code、Cursor 等编辑器失败的问题。 @turtle2099, @huoyaoyuan, @turtle1999\n- 修复桌面版打开用量、充值页面后 Cmd+W 无法关闭窗口的问题。 @turtle2099, @turtle1999\n- 修复错误诊断遗漏嵌套错误堆栈的问题，并明确标记没有堆栈的错误。 @turtle2099\n- 修复 Web 应用通用安装图标显示为直角方块的问题，改用透明圆角。 @EricMoin\n- 修复 run_code 超时或中断时取消操作未及时传给进行中的工具调用的问题。 @kermanx\n- 修复手动输入 @ 路径时字符顺序打乱、光标位置错误的问题。 @LegGasai\n- 修复在 Python wheel 等单文件运行时中恢复旧版会话失败的问题。 @Magolor\n- 修复在多协议内置模型提供商中手动添加目录外模型时的报错，改为说明原因并引导使用自定义模型 API。 @LegGasai\n- 修复点击模型选择菜单里的分组标题或空白处时，菜单意外关闭的问题。 @shigma\n- 修复实验性个性化页面无法在后台创建的问题。 @Dudu-0223\n- 修复桌面诊断历史因文件身份误判或 Windows 临时打开失败而遗漏部分操作记录的问题。 @Chinesezjc\n- 修正 pi-ai 模型关闭思考的推理档位。 @LegGasai\n- 修复左侧留白足够时历史跳转条仍隐藏的问题，现在会根据可用空间自动显示或隐藏。 @turtle2099, @Magolor, @Yifffan\n- 修复对话运行时的状态行会被随回复一起选中的问题，复制内容现在只包含回复正文。 @turtle2099\n- 发送消息、搜索工作区文件等操作失败时返回包含具体原因的错误信息 @turtle2099\n- 修复 Web 提问卡片提交带“推荐”标记的选项时，将推荐后缀一并写入答案的问题。 @turtle2099\n- 工具调用失败时会返回结构化错误名与错误码，取消原因会显示明确说明；部分已有错误码已改名，需按升级指南适配。 @sjw1231, @turtle2099\n- 修正 macOS 桌面应用全屏时侧栏使用由毛玻璃效果调整为不透明背景。 @turtle2099, @Yifffan, @std4453\n- 修复系统时间读数未标记为系统提醒的问题。 @turtle2099, @kermanx\n- 调整 grep / glob 在部分路径无法读取时的行为，由丢弃已找到结果调整为返回部分结果并标注搜索不完整。 @turtle2099\n- 修复通过 npm 安装 DSH 时重复安装 Zod 的问题，减少安装占用的磁盘空间。 @LegGasai\n\n### 其他变更\n\n- Node.js 最低要求调整为 24.22.3 / 26.13.1，前端升级至 React 19，构建同时支持 TypeScript 6、TypeScript 7。 @imccyu\n- 升级 Cordis 上游至 4.0.0-rc.12 并适配 Loader/Include API、YAML 解析与配置校验，统一服务访问错误，`ctx.emit()` 改为执行完全部监听器后聚合抛错，HMR 只读取已求值模块。 @shigma, @turtle2099\n- 调整同名插件的加载规则：按 Bundle 配置声明的依赖路径加载，不再因插件引入同名包导致启动失败。 @imccyu\n- 移除 `agent-loop` 工厂方法和声明式 `agents` 配置，统一经 `ctx.agents` 创建与恢复 Agent，相关插件需按升级指南适配。 @Dudu-0223\n- 调整 Session 上下游插件职责，拆分生命周期、数据状态、前端投影，弃用 Session.create 等接口，自定义配置与扩展需按升级指南适配。 @imccyu, @mektpoy\n- 调整模型目录与默认模型初始化接口。 @Dudu-0223\n- 调整分支会话创建接口，自定义分支调用需同时提供完整历史和父会话来源（parentSource）。 @liukx0205\n- 调整 SDK 恢复会话接口，支持指定 permissionMode 覆盖原有权限。 @koalazf99\n- SDK 添加 `sdk-preset` profile，适配与 Web 相同的 Agent 预设，并支持配置热重载。 @LegGasai\n- 标准化前端插件包的产物加载形式，样式由框架在挂载时安装：ui-slots、ui-primitives、ui-dockkit、ui-react 以插件包提供并支持替换。 @imccyu\n- Web 插件支持按包启用实验性 JavaScript 与样式隔离，开发者需更新依赖旧插槽 DOM 层级的选择器，并适配全局 Hook 的变化。 @imccyu\n- 原 Cordis 插件配置由仅支持后端读取调整为同时支持前端读取，并对 volatile 类型配置支持实时同步 @imccyu\n- Cordis 创造模式下的检查工具已合并为 `cordis_inspect`，支持查询运行中的 DSH 版本；标准模式和 SDK 默认组合均提供该工具，SDK 默认组合还支持连接 MCP 服务器，`sdk-minimal` 保持精简。 @sjw1231, @imccyu, @turtle1999, @turtle2099, @Dudu-0223\n- 调整插件开发指引：用户等待或持续关注耗时操作时，界面需显示进度条。 @turtle1999\n- 调整系统提示词与 SDK 时区处理：系统指令按来源增量更新，压缩后重建；SDK 普通提示可逐条指定时区，未指定时使用可识别的运行时时区，自定义集成需按升级指南适配。 @Tuyixiang, @yudshj\n- 升级 pi-ai 适配器至 1.9.0，同步更新模型目录与请求默认值。 @LegGasai\n- 调整 pi-ai 模型提供商配置，部署方可追加模型路由而不覆盖用户的配置，模型设置会同时列出两者。 @LegGasai\n- DeepSeek 的 API 密钥提供方现显示为「DeepSeek API」，以区别于 DeepSeek 账号；模型、搜索和网页抓取统一通过 ctx.deepseekAuth 获取授权，自定义组合与相关插件需按升级指南迁移。 @turtle2099, @LegGasai, @liyao, @yudshj\n- DeepSeek 请求包含平台和版本信息，模型选择器移除 Off 档位，并支持自定义推理档位。 @turtle2099, @Dudu-0223, @LegGasai, @lsdsjy\n- 调整工具扩展接口，原工具执行器改为可组合的 Native/PTC 注册表，自定义插件和配置需按新接口迁移。 @turtle1999\n- 调整 PTC 运行机制：Node PTC 默认使用持久 scoped REPL，支持重复声明并用 inspect 展示结果、截断超限输出、可配置禁用 node 内置模块，移除 Python PTC；同时修复持久程序在异常、会话恢复或派生、工作区切换后的状态重建。 @kermanx, @imccyu, @turtle1999, @turtle2099, @Dudu-0223, @sjw1231, @tianyicui\n- 文件编辑模式切换为 `apply_patch` 工具。 @sjw1231\n- 调整文件系统 API，新增 `writeBytes`，支持在本地、沙箱及 SSH 环境中原样写入字节。 @shigma\n- 扩展会话工具，提供可选的只读工作区和会话列表；Web 的跨会话消息工具默认关闭，启用后智能体可按用户要求向同一运行时的其他普通会话发送文本，支持跨工作区。 @Dudu-0223\n- 调整 list_agents，同时返回子智能体并发占用、上限和成员列表；读取结构化结果的调用方需改从 agents 字段查找成员。 @Dudu-0223\n- 调整 Office 工具命名为 `document_*`，PDF 渲染可指定后端并优先使用可用的 Poppler；Linux 平台使用原生二进制替换 WASM。 @yudshj\n- 改进 Computer Use（实验性）：统一并完善键鼠输入授权，支持后台输入与拖拽，并在用户操作时抑制自动操作；改进跨桌面、最小化与遮挡时的窗口处理，完善应用启动、跨会话授权与权限提示。 @huoyaoyuan, @CreatixChu, @agicy, @Dudu-0223, @kermanx, @yudshj, @Tuyixiang, @sjw1231, @ZiyaZhang, @koalazf99\n- Computer Use 支持在桌面端以浮窗形式预览当前回合 Computer Use 最近操作的系统窗口。 @yudshj, @Tuyixiang\n- 调整 Computer Use 的接入方式，可通过 cua-mcp 以 MCP 服务器形式提供外部调用，标准模式以及 SDK、headless 等接入也默认可用 cua_run_code。 @LegGasai, @turtle1999\n- 调整代码审阅与工作树的扩展接口：代码审阅插件可注册自定义透镜、行注解以及工具栏、文件菜单和评论框操作；扩展客户端插槽，可为侧栏行添加行尾内容并自定义首页标题，嵌入对话需显式处理工作区选择；会话 cwd 决定文件视图和 workspace-write 边界，工作树 Git 写操作需额外授权，工作树改用 enter_worktree / exit_worktree，移除 working_directory 与委派 cwd 参数。 @LegGasai\n- 调整工作区改动记录的默认 Git 命令超时为 3 秒，减少工具调用等待；超时后会跳过本轮改动卡片。 @turtle2099, @CreatixChu\n- 新增（实验性）Office 文档的桌面原生预览：可在侧栏或浮窗中预览、缩放、选取内容并全屏放映，使用原生共享纹理和帧转发渲染，优化纹理同步开销，并修复 Windows 上损坏文档导致的渲染卡死。 @yudshj\n- 添加“文件预览” CodeMirror 实现，开启后代码文件预览支持文件内查找、匹配导航与一键复制。 @turtle1999\n- 默认开启个性化推荐插件，推荐直接显示在智能体回答中 @ZiyaZhang, @Dudu-0223\n- 恢复实验性「持久终端」的启停与详情入口，安装后默认关闭。 @LegGasai\n- 调整可选的 SQLite 会话存储：需手动启用，支持从 JSONL 导入、压缩帧存储、按行事件存储及 SQL 查询、调用统计、闲置会话归档和按需压缩；提交时让出事件循环并合并同批提交，默认仍使用 JSONL。 @liukx0205, @Magolor\n- 优化共享会话（LiveShare）：扩大读者可参与的操作范围，提升打开分享速度，并修复观看者 Markdown 图片显示、桌面端分享者登录和断线重连问题。 @mektpoy\n- 调整（实验性） 开发者工具：新增主线程卡顿检测能力、Slot 声明及布局定位能力。 @turtle1999, @imccyu\n- 调整源码启动诊断：主进程接近堆上限时保存堆快照，发生致命错误时保存诊断报告。 @turtle2099\n- 调整会话状态迁到新包 dsh-client-ui-session-status，读取会话状态的插件需在 inject 中声明。 @imccyu\n- 调整自动化任务接口，插件可向现有任务提交观测数据，与已保存的任务指令一起投递。 @Chinesezjc\n- 添加对话用户操作扩展槽，插件可在开启轮次的用户消息下添加操作。 @liukx0205\n- 调整目录选择器：新增可复用的 `directory.browser` 等插槽实现，自定义组合需按升级指南适配。 @imccyu\n- 扩展输入框接口，插件可为不同会话的空白输入框提供行内提示，不改动用户草稿。 @EricMoin\n- 添加 `dsh-upgrade-plugin` 技能，引导修复升级后因兼容性要求无法加载的已安装插件。 @turtle1999\n- 桌面版支持更新渠道，支持正式版、开发版、每日构建版切换。 @winewill\n- 桌面版新增远程配置的获取与持久缓存，启动时读取已有快照并在后台刷新。 @winewill\n- 支持 Linux 桌面版 x64 AppImage 打包与应用内更新。 @winewill\n- 会话日志不再随模型请求发往未经明确允许的第三方网关。 @tianyicui\n- 调整会话日志与反馈遥测的环境字段一致性：操作系统版本、架构，统一采用按批次上报。 @kurisu-2002, @mektpoy\n\nThis first release candidate for 0.3.0 summarizes the major user- and developer-facing changes since v0.2.2-rc.5.\n\nNew Features\n\n- Add a code review page for your related pull requests: view and act on them in one place, open a conversation with the agent inside the page, and open a single change request as a right-sidebar tab. by @LegGasai, @shigma, @imccyu, @turtle2099, @ZiyaZhang\n- Add the ability to install and manage MCP and CLI connectors, with official connectors for Linear, Notion, Tencent Docs, Feishu, WeCom, Tencent Meeting, and DingTalk. Manage accounts and authorization in one place, load MCP tools on demand, and import MCP servers from Codex and Claude Code. by @grllll, @ZiyaZhang\n- Add Web remote connection settings with QR codes, sign-in links, and device pairing management, plus a standard connection authentication API for plugins. by @EricMoin, @imccyu, @LegGasai\n- Add the Session panel: view environment, change requests, subagents, side conversations, background jobs, and other details in summary or detail views. by @LegGasai, @Tuyixiang, @imccyu\n- Add read/unread status for sessions, mark finished sessions unread, and switch the status from the session menu or a keyboard shortcut; improve returning to recent sessions while preserving sidebar state. by @Saafo, @imccyu\n- Import DeepSeek conversations from your signed-in DeepSeek account and use the built-in Chat mode; see the Import DeepSeek chats guide (https://deepseek-harness.github.io/deepseek-harness/en/guide/deepseek-chat-import). by @LegGasai\n- Voice input now supports DeepSeek cloud transcription. by @LegGasai\n- The plugin market can add Git repositories, including private ones, as plugin sources. by @acehinnnqru\n- The experimental Read aloud plugin uses DeepSeek text-to-speech to read completed assistant replies aloud. by @LegGasai\n- Add an experimental session auto-resume plugin. After a restart, it can resume interrupted sessions either automatically or after explicit confirmation. by @turtle2099, @CreatixChu, @LegGasai, @imccyu, @tianyicui, @turtle1999\n- Add an experimental Timeline plugin to view the agent task tree, blockers, progress reports, and Session discussions. by @Magolor\n- Add experimental side conversations: use `/side` to branch the current conversation into the right sidebar, then rename, archive, or reopen it. by @liukx0205, @turtle2099, @Dudu-0223, @Magolor, @Yifffan, @imccyu\n- Add an experimental IM plugin for QQ, Telegram, Feishu, and Lark. Create or bind bots by QR code, and start tasks and exchange text, rich text, and media in group and private chats. by @shigma, @std-microblock\n\n### Improvements\n\n- The workspace menu now includes Archive all sessions, which archives every unarchived session in the workspace at once. by @std4453\n- Insert references to sidebar Sessions or selected files into the conversation draft. by @turtle2099, @Kaige-Gao, @liukx0205, @mektpoy\n- The right-sidebar file tree can open directory links from messages and expand directories outside the worktree. by @shigma, @LegGasai\n- Press ↑ in an empty composer to recall sent text from this conversation, then use ↑ or ↓ to browse it without overwriting a draft you are editing. by @std4453\n- Copy the current session ID from the session header’s More menu. by @turtle2099, @CreatixChu, @mektpoy, @tianyicui\n- Chat and Trajectory show system instruction updates by source. Trajectory also shows the prompt in effect and which tools were added or removed. by @Tuyixiang\n- Opt in to reminders that prompt the agent to review unfinished tasks after a configurable number of assistant messages without a list update. by @kermanx\n- Use `@` in chat to find and reference installed plugins, so the agent can see their versions, install locations, and whether they’re enabled. by @turtle1999\n- Improve fuzzy and cross-language matching in search lists (for example, cpt finds /compact), and add name and path search to the workspace picker for new sessions. by @turtle1999, @acehinnnqru\n- web_fetch shows readable causes and suggested actions for network failures. by @turtle2099, @Elevator14B\n- The /office command now covers Word, PowerPoint, and Excel. Migrate old format-specific commands and custom settings. Office guidance also explains how to work with existing PDFs using pypdf, included with Python. by @yudshj\n- Preview manual or automatic compaction summaries in the right sidebar from the compaction entry in the conversation. by @yudshj\n- Drag another regular session from the list into the right sidebar to continue chatting without leaving the current session. by @turtle2099, @Yifffan, @liukx0205\n- Improve worktrees and local changes: worktrees can stage and commit changes in workspace-write mode, be created from remote branches with custom names, or be created after the first message; local changes support staging, restoring, and viewing other branches and worktrees. Also improve change request status feedback, narrow-window layouts, and diff review, and fix worktree base comparisons and PRs touched inside PTC programs not being bound. by @LegGasai, @imccyu, @turtle2099\n- Improve the subagent conversation experience to match main conversations: attach images, switch the current session model, and update available models, with clearer parent/child message attribution and notifications plus smoother authorization settings. by @Dudu-0223, @turtle2099, @Yifffan\n- Improve subagent–parent interaction and state sync, refining sidebar selection, inherited-message dividers, stop reasons, and reminders shown while waiting. by @turtle2099, @Dudu-0223, @Kaige-Gao, @imccyu, @Yifffan, @yudshj, @Magolor, @koalazf99\n- Improve PTC presentation: tool rows in work steps use a consistent layout, collapsed program calls summarize subcall activity and count, and `run_code` and `cua_run_code` calls in conversations collapse into expandable summaries by default. by @Tuyixiang, @Dudu-0223, @imccyu\n- Delivery and model-retry rows now share the display and Inspect actions of tool rows. Retry records can open the corresponding request directly in Trajectory. by @turtle2099, @Yifffan, @imccyu, @std4453\n- Improve DeepSeek image uploads with concurrent transfers, rate-limit retries, and handling for unresponsive uploads; the pi-ai adapter now resizes images within size and byte limits and estimates image tokens correctly. Custom image configs need migration per the upgrade guide. by @CreatixChu, @LegGasai, @Dudu-0223\n- Improve overall performance: speed up startup and loading for the home page, Plugin page, and Sessions; make streaming, long-conversation scrolling and turn navigation, right-sidebar resizing, workspace file search, subagent lists, and Session lists more responsive; and reduce memory use and Markdown table/list jank. by @turtle2099, @imccyu, @yudshj, @std-microblock, @turtle1999\n- General settings are grouped by purpose. In model settings, drag to reorder models or use dedicated controls to replace or clear API keys. by @Yifffan, @LegGasai\n- Improve the Plugin page and plugin management: refine install, update, failure, and restart flows; plugin refresh shows progress and counts; plugin settings and enable/disable entry points are available from the Plugin page; remove the Plugin Manager entry from Settings. by @turtle2099, @LegGasai, @turtle1999, @Yifffan, @ZiyaZhang\n- Improve the sidebar terminal: hand a taken-over Agent terminal back to the Agent to restore its input control. by @LegGasai\n- Improve automation task recommendations, deletion dialogs, and session indicators, and add a Weekly review recommendation. by @ZiyaZhang, @turtle2099, @turtle1999\n- Open Settings from the desktop application menu and see its current shortcut when it uses a single key combination. by @lsdsjy\n- Improve interface display and list interactions with consistent icons, alignment, and spacing, improved sidebar scrolling and drag-and-drop ordering, and fixes for display issues. by @turtle2099, @grllll, @yixiangihsiang, @shigma, @std4453, @oraluben, @winewill, @07akioni\n\n### Bug Fixes\n\n- Fix pending messages being lost after unexpected errors before a step starts. by @liukx0205\n- Fix typed answers being lost when a question card closes early and edits being lost when a queued message is taken; the lost content is now kept in the composer draft. by @turtle2099, @liukx0205, @mektpoy\n- Fix draft attachments being lost when switching sessions; uploads and image previews are retained. by @mektpoy\n- Fix sessions getting stuck after switching models when the first request overflows the context; recovery and /compact summarize with the model that last answered. by @LegGasai\n- Fix live configuration reloads restarting plugins and invalidating SDK handshakes or open Sessions when persona or sandbox settings change. by @LegGasai\n- Fix the composer staying locked as Session unavailable after the Host lists a Session again, which required a page reload. by @turtle2099\n- Fix custom Anthropic routes being rejected when tool-list changes invalidate the thinking signature. by @LegGasai\n- Fix multi-column tables in replies overflowing the message width: they now wrap within the text and scroll horizontally inside the table only when still too wide. by @turtle2099, @ZiyaZhang\n- Fix the Web client getting stuck reconnecting after a dropout on a slow network. by @turtle2099, @imccyu\n- Fix HTTP streaming requests failing on GET/HEAD when a request body was still attached. by @std-microblock\n- Fix an intermittent SDK startup check timeout on some Linux systems caused by the CLI hanging after printing its version. by @koalazf99\n- Fix the default model and reasoning effort for new sessions being reset when signing back in with only a DeepSeek account. by @LegGasai\n- DeepSeek Messages and pi-ai adapters retry requests with invalid tool arguments and keep the turn going. by @turtle2099, @LegGasai\n- Fix excessive memory retention after read and glob process large files or result sets. by @turtle2099, @imccyu\n- Fix replies misrendering dollar amounts as math formulas and unclosed `$$` delimiters causing later body text to display incorrectly. by @Tuyixiang\n- Fix the first click on an inactive macOS Desktop workspace window only activating the window instead of also performing the action. by @turtle2099, @Saafo\n- On macOS, Home and End in the composer move to the start or end of the line instead of scrolling. by @ZiyaZhang\n- Fix spaces and punctuation submitted by some Chinese input methods not reaching the sidebar terminal on mobile devices. by @turtle2099, @LegGasai, @mektpoy\n- Fix the trajectory page and timeline placing the continued turn before imported turns after resuming an imported conversation. by @LegGasai\n- Fix line breaks typed beside quoted messages in the composer being lost after sending, which merged follow-up text and multiple quote groups into one block. by @turtle2099\n- Fix message quoting: the final paragraph of a message can now be quoted, and the quote button stays aligned when the selection crosses inline code. by @turtle2099, @imccyu, @lsdsjy, @Yifffan\n- Fix file references so nonexistent @ paths are not shown as references and references no longer point to the wrong file when switching sessions. by @LegGasai\n- Fix the context menu actions Copy link address, Copy file path, and Copy folder path failing when DSH is accessed over a LAN HTTP address. by @turtle2099\n- Fix copy buttons doing nothing when the browser refuses clipboard writes. by @turtle2099, @turtle1999\n- Fix Desktop Office previews switching to a simplified view after zooming in or widening the side panel. by @yudshj\n- Keep completed work visible in the step summary while the agent thinks about what to do next. by @turtle2099, @imccyu\n- Fix schedule clocks appearing on sessions that only created or edited a task. by @Magolor\n- Fix sidebar row actions appearing and truncating the title when a menu is opened from the session header. by @turtle2099, @lsdsjy, @winewill\n- Fix forks created in this browser appearing at the bottom of manually ordered lists. New forks are placed above their source session. by @turtle2099, @std4453\n- Fix spacing around chat bubbles and between rows of preview images, as well as empty space and misaligned scrollbars beside wide tables. by @shigma, @turtle2099, @imccyu, @Yifffan\n- Fix scroll-position jumps when loading earlier turns in the experimental Statistics view. Display preferences are remembered in the browser. by @mektpoy\n- Fix floating UI drifting during streaming. by @turtle2099, @shigma, @imccyu\n- Fix settings forms being unable to save entries whose config is overridden by a home patch. Saving now updates that override, and resetting returns to the value inherited by the current profile. by @turtle2099, @LegGasai, @turtle1999\n- Fix input freezes and an unresponsive close button when dragging the Windows installer at completion, and fix leftover system registrations and unreported cleanup failures after uninstalling. by @winewill\n- Fix a case where pi-ai routes could misclassify upstream errors relayed by a gateway as non-retryable. by @LegGasai\n- Fix plugin popovers being clipped by the edge of the fully open sidebar drawer on narrow screens. by @yudshj\n- Tool calls that request fewer sandbox permissions now use their current permissions instead of being rejected. Requests for broader access still require approval. by @turtle2099\n- Fix Open in app failing to launch VS Code, Cursor, and other Electron editors on Windows desktop. by @turtle2099, @huoyaoyuan, @turtle1999\n- Fix Cmd+W not closing the desktop window while the usage or top-up page is open. by @turtle2099, @turtle1999\n- Fix error diagnostics so nested errors include their stack traces and errors without a stack trace are explicitly marked. by @turtle2099\n- Fix generic Web app install icons appearing square by adding transparent rounded corners. by @EricMoin\n- Fix run_code timeouts and interruptions not promptly cancelling in-flight tool calls. by @kermanx\n- Fix characters getting out of order or the cursor moving to the wrong position when typing an @ path. by @LegGasai\n- Fix restoring older sessions in single-file runtimes such as the Python wheel. by @Magolor\n- Fix the error when adding an uncataloged model to a built-in provider that offers multiple protocols; it now explains the reason and points to the custom model API. by @LegGasai\n- Fix the model picker closing unexpectedly when you click a group heading or blank space. by @shigma\n- Fix experimental personalized pages failing to be created in the background. by @Dudu-0223\n- Fix missing entries in desktop diagnostic operation history when distinct log files are mistaken for duplicates or Windows temporarily cannot open a file. by @Chinesezjc\n- Fix the reasoning level for disabling thinking on pi-ai models. by @LegGasai\n- Fix the history turn rail staying hidden when there is enough gutter space; it now shows or hides according to the available space. by @turtle2099, @Magolor, @Yifffan\n- Fix the running status row being included when copying an assistant reply. Copying now includes only the reply text. by @turtle2099\n- Error messages now explain why operations such as sending a message or searching workspace files failed. by @turtle2099\n- Fix submitted answers from Web question cards retaining the Recommended suffix on the selected option. by @turtle2099\n- Tool failures now return structured error names and codes, and cancellation reasons display a clear explanation. Some existing error codes have been renamed; follow the upgrade guide. by @sjw1231, @turtle2099\n- Use an opaque sidebar background instead of frosted glass in fullscreen on the macOS desktop app. by @turtle2099, @Yifffan, @std4453\n- Fix missing system-reminder markers on injected time readings. by @turtle2099, @kermanx\n- Update grep and glob so unreadable paths no longer discard matches: return partial results and mark the search incomplete. by @turtle2099\n- Fix duplicate Zod installations when installing DSH with npm, reducing disk usage. by @LegGasai\n\n### Chores\n\n- Raise the Node.js minimum to 24.22.3 / 26.13.1, upgrade clients to React 19, and support both TypeScript 6 and TypeScript 7 for builds. by @imccyu\n- Upgrade to Cordis 4.0.0-rc.12 and adapt Loader/Include APIs, YAML parsing, and config validation; unify service access errors; make ctx.emit() run all listeners and aggregate thrown errors; restrict HMR to evaluated modules. by @shigma, @turtle2099\n- Plugins now load from the dependency paths declared by their bundles, preventing startup failures when another plugin brings in a package with the same name. by @imccyu\n- Remove the `agent-loop` factory methods and declarative `agents` config; Agent creation and resumption now go through `ctx.agents`, and plugins should follow the upgrade guide. by @Dudu-0223\n- Adjust responsibilities across Session plugins: separate lifecycle, data state, and client-side projections. Session.create and related APIs are deprecated; custom configs and extensions must follow the upgrade guide. by @imccyu, @mektpoy\n- Adjust the model catalog and default-model initialization interfaces. by @Dudu-0223\n- Adjust branched-session creation APIs: custom fork calls must supply both the full history and parentSource. by @liukx0205\n- SDK session resume accepts a permissionMode that overrides stored permissions. by @koalazf99\n- Add an `sdk-preset` profile to the SDK with the same Agent presets as Web and live configuration reloads. by @LegGasai\n- Standardize how frontend plugin packages are loaded, with the framework installing styles on mount; provide ui-slots, ui-primitives, ui-dockkit, and ui-react as replaceable plugin packages. by @imccyu\n- Web plugins can enable experimental JavaScript and style isolation per package. Update selectors that depend on the old slot DOM hierarchy and adjust code that uses the changed global hooks. by @imccyu\n- Support Cordis plugin configuration on the frontend as well as the backend, with live synchronization for volatile fields. by @imccyu\n- The Cordis creation-mode inspection tools are now merged into cordis_inspect, which can report the running DSH version. The tool is available in standard profiles and SDK defaults, SDK defaults can also connect to MCP servers, and sdk-minimal stays lean. by @sjw1231, @imccyu, @turtle1999, @turtle2099, @Dudu-0223\n- Update the plugin development guidance to require progress bars for long operations that users wait for or monitor. by @turtle1999\n- Update system instructions incrementally by source and rebuild them after compaction. SDK user prompts accept a per-message time zone and fall back to the runtime time zone when available; custom integrations must follow the upgrade guide. by @Tuyixiang, @yudshj\n- Upgrade the pi-ai adapter to 1.9.0, updating the model catalog and request defaults. by @LegGasai\n- Deployments can add pi-ai model routes without replacing user configuration. Both appear in model settings. by @LegGasai\n- The API-key provider is now labeled DeepSeek API to distinguish it from the DeepSeek account provider. Model, search, and web-fetch requests use ctx.deepseekAuth for authorization; custom compositions and related plugins must follow the upgrade guide. by @turtle2099, @LegGasai, @liyao, @yudshj\n- DeepSeek requests include platform and version information; the model selector removes the Off option and supports custom reasoning levels. by @turtle2099, @Dudu-0223, @LegGasai, @lsdsjy\n- Tool extensibility now uses composable Native and PTC registries instead of tool executors. Custom plugins and configurations need to migrate to the new APIs. by @turtle1999\n- Adjust PTC runtime: Node PTC now uses a persistent scoped REPL by default, supports redeclaration and inspect-based result display, truncates oversized output, and lets you disable Node built-in modules through configuration; Python PTC is removed. Also fix persistent programs rebuilding their state after errors, Session restore or fork, and workspace changes. by @kermanx, @imccyu, @turtle1999, @turtle2099, @Dudu-0223, @sjw1231, @tianyicui\n- File editing mode now uses `apply_patch`. by @sjw1231\n- Add `writeBytes` to the filesystem API to write bytes unchanged locally, in a sandbox, or over SSH. by @shigma\n- Add optional read-only tools for listing workspaces and sessions. Web also offers an opt-in tool for agents to send text on request to other regular sessions in the same runtime, including across workspaces. by @Dudu-0223\n- Adjust list_agents to also return subagent concurrency usage, the limit, and member lists; callers reading structured results must look up members in the agents field. by @Dudu-0223\n- Office tools are now named `document_*`. PDF rendering supports backend selection and prefers Poppler when available; Linux builds use native LibreOffice binaries instead of WASM. by @yudshj\n- Improve Computer Use (experimental): unify and refine keyboard and mouse input authorization, support background input and dragging, and suppress automated actions while the user is interacting. Improve window handling across desktops and for minimized or occluded windows, and refine app launching, cross-session authorization, and permission prompts. by @huoyaoyuan, @CreatixChu, @agicy, @Dudu-0223, @kermanx, @yudshj, @Tuyixiang, @sjw1231, @ZiyaZhang, @koalazf99\n- Computer Use previews the system window it most recently operated in the current turn as a floating window on desktop. by @yudshj, @Tuyixiang\n- Computer Use can be served to external harnesses as an MCP server through cua-mcp, and cua_run_code is available by default in Standard mode and in SDK, headless, and similar integrations. by @LegGasai, @turtle1999\n- Adjust code review and worktree extension interfaces: plugins can register review lenses, line annotations, and toolbar, file-menu, and comment-box actions; frontend slots add sidebar row trailing content and custom home-page headings, while embedded conversations must handle workspace selection explicitly. Session cwd now controls file views and workspace-write scope, Git writes in worktrees require additional authorization, worktrees use enter_worktree / exit_worktree, and working_directory and delegated cwd parameters are removed. by @LegGasai\n- Workspace change recording now times out each Git command after 3 seconds by default, reducing delays to tool calls. Timed-out recording skips that turn’s change cards. by @turtle2099, @CreatixChu\n- Add experimental native Office document previews on Desktop: preview in the sidebar or a floating window, zoom in or out, select content, and present slides in full screen using native shared textures and frame forwarding. Reduce texture synchronization overhead and fix rendering deadlocks on corrupted documents on Windows. by @yudshj\n- Add an optional CodeMirror file preview: once enabled, code previews gain in-file search, match navigation, and one-click copy. by @turtle1999\n- The personalized recommendations plugin is enabled by default, and recommendations appear directly in the agent’s replies. by @ZiyaZhang, @Dudu-0223\n- Restore enable/disable controls and access to details for the experimental persistent terminal plugin; it remains disabled by default after installation. by @LegGasai\n- Adjust the optional SQLite session store: enable it manually, import from JSONL, and use compressed frames plus row-based event storage with SQL queries, call statistics, idle-session archiving, and on-demand compaction. Commits yield the event loop and coalesce concurrent batches; JSONL remains the default. by @liukx0205, @Magolor\n- Improve LiveShare shared sessions: let viewers take part in more actions, speed up opening shares, and fix local Markdown images for viewers, desktop presenter sign-in, and reconnecting with the same link after disconnects. by @mektpoy\n- Update the experimental developer tools: add main-thread stall detection, slot declarations, and layout positioning. by @turtle1999, @imccyu\n- When launched from source, the main process saves a heap snapshot as it nears its heap limit and a diagnostic report on fatal errors. by @turtle2099\n- Session status moves to dsh-client-ui-session-status; plugins reading it must add it to inject. by @imccyu\n- Plugins can submit observations to existing automation tasks, where the data is delivered alongside the saved task instruction. by @Chinesezjc\n- Add a user-actions extension slot so plugins can add actions to the user message that starts a turn. by @liukx0205\n- Update the directory picker with reusable slot implementations such as `directory.browser`. Custom compositions must follow the upgrade guide to adapt. by @imccyu\n- Plugins can provide session-specific inline hints in an empty composer without modifying the draft. by @EricMoin\n- Add the `dsh-upgrade-plugin` skill for repairing installed plugins that fail to load after an upgrade due to compatibility requirements. by @turtle1999\n- Desktop builds now support switching update channels: stable, development, and daily. by @winewill\n- Desktop now fetches remote configuration and keeps a persistent local cache, loading the existing snapshot at startup and refreshing it in the background. by @winewill\n- Support Linux desktop x64 AppImage packaging and in-app updates. by @winewill\n- Session logs are no longer sent with model requests to third-party gateways that are not explicitly allowed. by @tianyicui\n- Unify environment fields across session logs and feedback telemetry, including OS version and architecture, and use batched reporting. by @kurisu-2002, @mektpoy\n\nFull Changelog: https://github.com/deepseek-ai/deepseek-harness/compare/dsh-v0.2.2-rc.5...dsh-v0.3.0-rc.1'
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
      'lastOkAt': '2026-12-14 22:40',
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
      'lastOkAt': '2026-12-14 22:40',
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
      'lastOkAt': '2026-12-14 22:40',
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
      'lastOkAt': '2026-12-14 22:40',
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
