// 注:本文件供页面加载,由 scripts/lib/changelog.js 每次抓取后自动派生,请勿手改。
// 每个工具只保留最近 2 条(页面显示上限)+ entryCount(全量条数);
// 全量历史见同目录 changelog.js(抓取端合并基线,页面不加载)。
window.CHANGELOG = {
  'updated': '2026-12-10',
  'refreshedAt': '2026-12-10 18:36',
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
      'lastOkAt': '2026-12-10 18:36',
      'entryCount': 129,
      'entries': [
        {
          'version': '0.177.0-alpha.2.1',
          'title': '0.177.0-alpha.2.1',
          'date': '2026-12-10',
          'dateRaw': '2026-12-10T05:34:54Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.177.0-alpha.2.1',
          'body': '版本 0.177.0-alpha.2.1',
          'h': 'f38813f0'
        },
        {
          'version': '0.176.0-alpha.10.1',
          'title': '0.176.0-alpha.10.1',
          'date': '2026-12-09',
          'dateRaw': '2026-12-09T20:35:46Z',
          'tags': [],
          'url': 'https://github.com/openai/codex/releases/tag/rust-v0.176.0-alpha.10.1',
          'body': '版本 0.176.0-alpha.10.1',
          'h': '8c5893e0'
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
      'lastOkAt': '2026-12-10 18:36',
      'entryCount': 279,
      'entries': [
        {
          'version': '2.1.341',
          'title': 'v2.1.341',
          'date': '2026-12-09',
          'dateRaw': '2026-12-09T20:25:55Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.341',
          'body': '## What\'s changed\n\n- Added `customHeadersHelper`, a setting for a command that adds HTTP headers to model requests, for gateways that need a short-lived token\n- Fixed sessions starting in auto mode when `\'defaultMode\': \'default\'` is at the top level of your managed or user settings; they now start in manual mode\n- Fixed plugins and skills from your claude.ai account not syncing when `DISABLE_TELEMETRY` or `DO_NOT_TRACK` is set, or when your editor\'s telemetry is off in VS Code\n- Fixed remote MCP servers asking you to sign in again after several sessions used them at once, and your answer to a server\'s question sometimes being lost\n- Fixed images sometimes being dropped from the conversation\n- Fixed compaction failing in conversations with many large images, and some turns that read many large files ending with \'Autocompact is thrashing\'\n- Fixed scheduled tasks sometimes running in several sessions at once, or not running in a background session that was restarted\n- Fixed background sessions sometimes repeating their first prompt or a tool call after a restart\n- Fixed background sessions on macOS losing their sign-in and network access after you log out of your Mac; they now restart the next time you open `claude agents`\n- Fixed auto mode denying some actions on models such as Sonnet 5.5 and Haiku 5.5; its notice about billed safety checks now waits for your answer\n- Fixed \'Always allow\' rules being asked for again after you accept a plan in the desktop app or an IDE\n- Fixed resumed sessions sometimes missing earlier messages in `claude -p`, and refusing edits to files that hadn\'t changed\n- Fixed `claude -p` printing a blank line, instead of the error, when a built-in command such as `/compact` fails\n- Fixed `/model` and `/fast` sometimes saying that fast mode is on when it isn\'t\n- Fixed memory growing by a gigabyte or more when Claude edits large files many times in one turn, in the desktop app, VS Code and `claude -p`\n- Fixed Claude working outside its worktree after you rewind or edit a message in the desktop app\n- Fixed Claude\'s `pkill` commands on macOS sometimes ending other sessions in the desktop app\n- Fixed `claude doctor`, `claude update`, `/status` and plugin installs hanging for up to 10 minutes when npm or git doesn\'t respond\n- Fixed freezes when you expand a very large diff, import another agent\'s settings with thousands of MCP servers, or change thousands of files that a `FileChanged` hook watches\n- Fixed finished subagents not getting your messages after you move a session to the background\n- Fixed the agents view forgetting your `/model`, `/effort` and `/fast` choices for new sessions after an update\n- Fixed failed Xcode, Swift and Android Gradle test runs not being marked as failed when their output was piped through another command\n- Fixed Claude Code sometimes undoing another program\'s edit to `settings.json`, and deleting mistyped permission rules before it could warn you about them\n- Fixed MDM and `managed-settings.json` rules, except `cleanupPeriodDays`, being ignored when server settings hold nothing valid; they can now stop startup (`sandbox.failIfUnavailable`)\n- Fixed settings in a macOS managed preferences profile being ignored when they\'re under a `Settings` key; a `cleanupPeriodDays` there now deletes older conversations\n- Fixed Vertex requests being refused since 2.1.340 when your credential file names your own token service; if they still are, set `CLAUDE_CODE_GOOGLE_CREDENTIAL_HOSTS` to its host in the environment\n- Fixed Bedrock requests failing in the desktop app on networks that need a proxy, when your AWS profile assumes a role\n- Fixed `claude --teleport` not accepting session links, and `/teleport` asking you to sign in again when it didn\'t need to\n- Fixed `/code-review` not following a repository\'s REVIEW.md in cloud sessions\n- Fixed cloud sessions sometimes leaving a message unanswered, ignoring Stop, or bringing back a message that a rewind had removed\n- Fixed Claude in Chrome switching to another session\'s browser, and saying that no browser is connected when the connection had stopped answering\n- Fixed the terminal being left unusable when `claude attach` is killed, and the keyboard staying stuck after another program exits; pressing Enter now brings it back\n- Fixed words like \'down\' or \'escape\' acting as keys in menus and questions when you type quickly or dictate\n- Fixed fullscreen mode sometimes not copying the text you selected, and not following new output after you scroll to the bottom\n- Fixed missing items in very long lists, tables inside lists showing as plain text, and Hindi, Bengali and similar text being cut at the right edge of the window\n- Remote Control: Fixed the connection ending after one refused request, and Claude starting again by itself after you press Stop all tasks\n- Remote Control: Fixed session titles changing after a reconnect, and new names not reaching VS Code or the Claude apps\n- Remote Control: Fixed phones and the web not telling you when a safeguard switched the conversation to another model\n- Windows: Fixed commands that Claude runs continuing after you quit the app, and background commands after you rewind\n- Windows: Fixed folders that you trusted in VS Code being asked about again in a terminal, and the other way round\n- Improved compaction speed: `/compact`, auto-compact and `/rewind` now write the summary directly, without a draft first\n- Improved how quickly plugins load when you have many, especially on Windows\n- Improved the agents view: while it\'s open, agents that have finished usually stay ready for up to 4 hours instead of one\n- Improved plan approval: if you start typing while \'Yes\' is selected, your words now go to Claude as feedback\n- Improved Linux and WSL: Claude Code now says why when the sandbox can\'t start\n- Improved cloud sessions: Claude can now tell when your network settings blocked a site, so it\'s less likely to try other sites\n- Improved managed settings: turning auto mode off for your organization now also applies to running sessions, soon after they next enter auto mode\n- Changed sandboxed commands to no longer read saved SSH, cloud and similar logins by default; allow one with `sandbox.filesystem.allowRead`, or all with `sandbox.credentials.preset` set to `\'none\'`\n- Changed for Claude Desktop admins: hiding saved logins is paused in Desktop, except with telemetry off, or on third-party providers where Claude Code\'s own settings turn on the sandbox\n- Changed for Claude Desktop admins: to keep access, set `sandbox.credentials.preset` to `\'none\'` in managed settings; without `parentSettingsBehavior: \'merge\'`, any setting there turns the sandbox off\n- Changed demo mode (`IS_DEMO`) and background sessions to ask for folder trust; to skip it, set `projects[\'<path>\'].hasTrustDialogAccepted` to `true` in `~/.claude.json` (use `/` in Windows paths)\n- Changed Claude to ask before it uses a worktree of another repository, such as a submodule, that you haven\'t trusted\n- Changed `claude -p` to stop before continuing another account\'s or API key\'s session (rolling out). `--allow-account-switch` or `CLAUDE_CODE_DISABLE_ACCOUNT_DIALOG=1` lets it continue\n- Changed auto mode to tell Claude to stop only the programs it started, unless you ask it to stop another\n- Changed claude.ai connectors that your organization limits: tools without a setting of their own now ask before every use\n- Changed how MCP sign-in picks its local port: if your provider accepts only one port, set it with `--callback-port`\n- Changed the \'You should know\' plugin to show notes less often\n- Changed key hints in dialogs to lower case, such as `enter to confirm`; update any scripts that look for the old text\n- Gateway: Changed the gateway to start with a warning, instead of not starting, when a `desktop` setting is one that Claude Desktop has removed\n- Windows: Changed Bash to refuse most commands whose backslashes a `PreToolUse` hook doubled. Remove such a hook: since 2.1.340 it isn\'t needed, and it can make `rm` delete the wrong files\n- Windows: Changed Bash commands to ask before they write, move or delete shortcuts (`.lnk`) and system files\n- Self-hosted runner: Added `--health-host 127.0.0.1`, a `/readyz` page on the orchestrator, and metrics for refused model requests and for how sessions are released\n- Self-hosted runner: Added startup warnings for hooks that can\'t run and host config that can\'t be read\n- Self-hosted runner: Fixed sessions failing to start when Anthropic\'s API asked the runner to wait, when their tool lists were very long, and after some failed or leftover git fetches\n- Self-hosted runner: Fixed all sessions ending when the runner ran out of open files, and sessions left running after the runner had an internal error\n- Self-hosted runner: Fixed sessions\' worktrees being deleted when the server or a proxy refused the session, and sessions picking up another conversation\n- Self-hosted runner: Fixed the runner not exiting while a program that a post-session hook started still runs, and ignoring time limits and shutdowns when a hook prints without end\n- Self-hosted runner: Changed the git commands that start a session; a `git` wrapper must allow new ones, such as `symbolic-ref`, `for-each-ref`, `version` and fetches into `refs/worktree/`\n- Self-hosted runner: Changed how sessions with very long tool lists start: a wrapper script must pass on `--session-args-file`, `--sdk-url` and `CLAUDE_CONFIG_DIR`, and start this version or newer\n- [VSCode] Fixed text in the message box being lost when a session reopens after a window reload, or when the Claude tab moves to another window\n- [VSCode] Fixed chats and session history going missing when the open folder is the top of a Windows network share\n- [VSCode] Fixed chats not starting on Amazon Bedrock when the AWS sign-in takes longer than a minute; its link and code now show while you wait\n- [VSCode] Fixed pasted text over 50,000 characters being refused: up to about 150 KB is now attached\n- [VSCode] Fixed \'Something went wrong\' errors when another extension or a page translator changes the chat\'s text\n- [VSCode] Fixed new sessions starting at Extra high effort after you moved the effort slider up to Max\n- [VSCode] Fixed `@terminal` mentions sending another terminal\'s output, or none\n- [VSCode] Fixed links that open Claude Code cutting off or garbling their prompt\n- [VSCode] Fixed Claude in the terminal not knowing which file is open until you click in it\n- [VSCode] Fixed Claude continuing to run after you archive an idle chat from Session history\n- [VSCode] Improved the speed of long chats, and of session history with many sessions\n- [VSCode] Changed permission prompts and questions to leave the keyboard in the message box, so you can keep typing when one appears\n- [VSCode] Changed chats to start only in folders that you trust, including your home folder\n- [Claude Code on the web] Added automatic resuming of subagents after a cloud session restarts; you can still answer their permission prompts\n- [Claude Code on the web] Fixed recurring scheduled tasks sometimes being skipped when their session couldn\'t start, and showing as finished while subagents were still working\n- [Claude Code on the web] Fixed the working indicator and Stop button disappearing after you set a goal with `/goal`\n- [Claude Code on the web] Improved the error when a session can\'t start in a self-hosted environment: it can now say that the repository couldn\'t be prepared or the branch or tag couldn\'t be found\n- [Remote Control] Added \'Compare against\' to a session\'s Changes pane at claude.ai/code, to compare its pushed commits with another GitHub branch\n- [Remote Control] Improved choosing where a new session starts at claude.ai/code: you now pick a computer first, then one of its folders\n- [Claude Tag] Added a read-only level for github.com repositories in admin settings, so Claude can read a repository from Slack but can\'t push or comment\n- [Code Review] Fixed placeholder names in angle brackets, such as an ID in a URL path, sometimes missing from review comments on GitHub'
        },
        {
          'version': '2.1.340',
          'title': 'v2.1.340',
          'date': '2026-12-08',
          'dateRaw': '2026-12-08T22:05:51Z',
          'tags': [],
          'url': 'https://github.com/anthropics/claude-code/releases/tag/v2.1.340',
          'body': '## 有哪些变化\n\n- 在托管设置中添加了`lockedEffortLevel` ，以便管理员可以锁定其组织的努力级别\n- 为使用 Vertex AI 且在 Anthropic 的企业管理控制台中进行管理的组织在 `/login` 中添加了 Google 登录功能；该功能将取代您自己的 gcloud 凭据\n- 新增了以下情况的警告：当您所在组织设置的插件无法安装时，以及当`claude -p`无法保存其记录时。\n- Gateway：新增了`managed.require_loaded_settings`，用于拒绝来自其 Claude Code 未加载您组织设置的用户的请求\n- Gateway：将登录以及每个请求的IP地址和用户代理添加到审计事件中\n- Gateway：为 Claude Desktop 于 2026 年 12 月 17 日停止接受的四项设置（例如 `chatTabEnabled`）添加了启动警告\n- 修复了 Claude Code 在搭载 Apple 芯片的 Mac 上运行 Intel (x64) Linux 容器时崩溃的问题\n- 修复了在 Claude Code在回复过程中被终止后，恢复的对话中有时会缺少消息的问题\n- 修复了当 git 不响应时（例如当您退出、恢复会话或使用工作树时）Claude Code 挂起的问题\n- 修复了在短时间内连续粘贴两次时粘贴的文本丢失以及某些非英文字符乱码的问题\n- 修复了您在启动时输入的消息被视为您对有关远程控制的问题的回答的问题\n- 修复了登录后无法使用计算机，直到重新启动 Claude Code 才可使用的问题\n- 修复了代码模式有时会在您回答之前关闭问题和权限提示，并在后台代理忙碌时阻止您发送消息的问题\n- 修复了代码模式在读取或编辑文件超过 20 秒时停止的问题；现在最多等待 5 分钟\n- 修复了在遥测功能关闭时，发生 API 错误后屏幕上长时间无显示的问题\n- 修复了自动模式拒绝您的某个钩子已更改的许多操作的问题\n- 修复了以下问题：远程服务器回复缓慢后 MCP 工具仍不可用；收到错误回复后调用被挂起；结果中许多图像被截断\n- 修复了在某些计算机上`localhost`的HTTP钩子被拒绝的问题，以及在桌面应用中编辑较早的消息后，SessionStart钩子的输出无法送达Claude的问题\n- 修复了以下问题：在执行`/clear`、回溯或分叉后无法发布工件；在切换账户后无法打开工件；或错误地将工件报告为缺失。\n- 修复了 Claude 运行的 `pkill` 和 `kill` 命令有时会导致桌面应用崩溃或结束其自身会话的问题\n- 修复了在桌面应用的侧边聊天和分支中，Claude被告知后台命令已停止运行的问题\n- 修复了在 Claude 工作时，桌面应用中的`/goal clear`命令无任何作用的问题\n- 修复了被终止的`grep`或`diff`被报告为“未找到匹配项”或“文件存在差异”的问题\n- 修复了在云会话中按下 Esc 键有时也会停止后台代理的问题\n- 修复了在启用安全指导插件的组织中，发送给正在运行的子代理的消息被拒绝的问题\n- 修复了某些插件因更新而被关闭的问题（2.1.339 中的回归）\n- 修复了`claude respawn --all`重复执行已运行的 shell 命令，以及更新后在旧版本上保留已完成的后台会话的问题\n- 修复了 Ctrl+C 和 Ctrl+D 在某些提示（例如有关 Chrome 和远程控制的提示）下无反应的问题\n- 修复了托管设置中键入错误的 `maxEffortLevel` 或 `forceLoginMethod` 被忽略且未发出警告的问题\n- 修复了在 Anthropic 的企业管理控制台中管理的组织中，Bedrock、Vertex 和 Foundry 上无法使用 `/logout` 的问题\n- 修复了`~/.claude.json`包含无效值时Claude Code崩溃的问题\n- 修复了当`NODE_OPTIONS`中包含`--inspect`时，Claude Code无法启动的问题\n- 修复了工作流有时因“文件描述符错误”而停止的问题\n- 修复了在非常窄的窗口中显示长文件或笔记本单元格时发生的卡顿问题\n- 修复了正在运行的命令的描述未显示为印地语、泰语和其他一些语言的问题\n- 远程控制：修复了在 Claude 读取消息之前，Claude Code 关闭或重启时消息丢失的问题\n- Windows：修复了本地 Python MCP 服务器的工具在启动其他程序（如 Git）时挂起的问题\n- Windows：修复了在无法访问的网络驱动器上或通过 SSH 停止命令后，命令仍会挂起或继续运行的问题\n- 提高了对超大文件进行小幅编辑时的差异比较速度\n- 改进了云端计划任务：如果 Claude 要求打开网页时无人应答，现在它会改为搜索该网页\n- Windows：改进了内存使用情况，每个会话的内存使用量减少了约四分之一，并提高了钩子在 Bedrock、Vertex 和 Foundry 上的启动速度\n- 已将“接受编辑”模式更改为在每次`mv`之前进行询问；在该模式下，无头、后台和计划运行现在需要一条允许规则，例如`Bash(mv *)`\n- 更改了自动模式，以便在安全检查标记浏览器和模拟器操作（例如 Playwright 点击）时，即使规则允许这些操作，也会阻止来自 MCP 服务器的此类操作\n- 已将 macOS 15 或更高版本上的计算机使用方式更改为在后台运行，以便您可以继续使用 Mac；要恢复原状，请在 `/config` 中更改“Claude 如何使用您允许的应用程序”\n- 已将 Claude Code 改为在团队或企业登录过期时通常停止运行，而不是继续使用已保存的控制台登录信息\n- 更改了远程控制，使其在计算机登录到其他账户时停止，并在桌面应用中更改为在启动时不显示属于其他账户的早期消息\n- 更改了来自第三方应用商店的插件：现在，对插件应用商店条目的多数编辑只有在新版本或重新安装时才会通知您\n- 更改了插件下载行为，当 git 无法应用来自您的 git 模板的地址重写（`insteadOf`）时，下载将失败\n- 更改了项目或插件的技能、命令和代理，如果其文件顶部的 frontmatter 超过 64 KB，则不加载；`/status` 为文件命名\n- 更改了 Esc 键的功能，使其在 Claude 工作时也能取消您要求恢复的工作流\n- 更改了“您应该知道”插件，使其仅在五分之一的情况下询问您为何忽略某条提示\n- Windows：更改了 Bash 命令处理反斜杠的方式，以与 Git Bash 保持一致；请查看有关连续两个反斜杠的命令的技能和说明\n- 自托管 Runner：更改了（破坏性）会话，以便在您的云账单上使用 `managed-settings.json` 中的云提供商和登录命令；在更新之前，请删除其中您不想要的任何内容\n- 自托管 Runner：更改了编排器，使其在退出时删除其写入“--debug-dir”的文件\n- [VSCode] 修复了聊天面板中输入的文本丢失和点击被忽略的问题，以及在您回答提示后键盘快捷键对打开的文件产生作用的问题\n- [VSCode]修复了会话列表显示已删除会话的问题，以及有时无法加载 Web 会话的问题\n- [VSCode]修复了建议任务在默认模式下启动，而不是在其会话所用模式下启动的问题\n- [VSCode] 改进了内存使用情况（主要是在长时间会话中），并修复了打开非常长的会话时短暂卡顿的问题\n- [VSCode] 在 macOS 14 或更高版本上，改进了安装扩展后 Claude Code 首次启动的速度\n- [VSCode] 改进了新外观的启动屏幕：最近的会话现在会显示哪个会话需要您的输入\n- [网页版 Claude Code] 在一些云会话中为更多命令添加了实时输出，以便您在命令运行时跟踪它们\n- [网页版 Claude Code] 修复了在云会话中按下“停止”后，Claude 有时会再次启动的问题\n- [网页版 Claude Code] 修复了草稿拉取请求的计划任务经常不运行的问题，以及一次性任务在运行时未显示在“计划任务”页面上的问题\n- [Claude Code网页版] 修复了长命令的完整输出以及没有代码仓库的会话中的文件通常无法打开的问题\n- [网页版 Claude Code] 修复了云会话和远程控制会话中 `/output-style` 被拒绝的问题\n- [网页版Claude Code] 改进了您已打开的文件：现在，这些文件通常会在Claude编辑时更新，而不仅仅是在编辑完成后更新\n- [Claude Code网页版] 改进了云会话，使一条消息中可以接受更多图像\n- [网页版 Claude Code] 改进了因未连接 GitHub 而无法运行的计划任务：其页面现在通常会显示此信息\n- [网页版 Claude Code] 更改了对空闲云会话的归档操作，通常在后台任务运行时会跳过确认；归档操作可能会停止这些任务\n- [远程控制] 修复了会话在等待您只能在计算机上提供的答案时看似卡住的问题；现在会话会显示此信息（需要 Claude Code v2.1.326 或更高版本）\n- [远程控制] 修复了“在终端中打开”和`/teleport`有时会提供一个打开空会话的命令的问题\n- [远程控制] 修复了 claude.ai/code 显示终端会话的成本为 $0.00，以及隐藏未更改的行且无法显示这些行的问题\n- [Claude 标签] 在 Enterprise 计划中，当 Claude 首次被添加到 Slack 频道或在 Slack 频道中使用时，在合规性 API 中添加了一条记录，并附有 Slack ID。\n- [Claude 标签] 修复了对于大多数新的 Slack 线程，环境的设置脚本会再次运行的问题，因此 Claude 通常可以更快地启动\n- [Claude 标签] 修复了在网络访问受限的环境中，Claude 有时无法使用频道的 GitHub 仓库的问题',
          'h': '68368515'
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
      'lastOkAt': '2026-12-10 18:36',
      'entryCount': 500,
      'entries': [
        {
          'version': '2.5.1',
          'title': 'v2.5.1',
          'date': '2026-12-09',
          'dateRaw': '2026-12-09T20:39:51Z',
          'tags': [
            'Highlights',
            'Core',
            'Improvements',
            'Bug fixes',
            'TUI',
            'Desktop'
          ],
          'url': 'https://github.com/anomalyco/opencode/releases/tag/v2.5.1',
          'body': '### Highlights\n\n- **Faster desktop tab strip**: The titlebar tab strip no longer does work per tab for every other tab, so windows with many open tabs stay responsive. ([#69411](https://github.com/anomalyco/opencode/pull/69411))\n- **Model picker follows other clients**: The composer\'s model and agent pickers update when another client changes the session\'s model or agent. ([#69482](https://github.com/anomalyco/opencode/pull/69482))\n\n### Core\n\n#### Improvements\n\n- Report Claude Agent plan limits as quota errors with their reset time instead of retrying them. ([#69369](https://github.com/anomalyco/opencode/pull/69369))\n- Keep MCP Apps `ui://` resources out of the model\'s resource list. ([#69443](https://github.com/anomalyco/opencode/pull/69443))\n\n#### Bug fixes\n\n- Finish OpenAI structured refusals as a content-filter result, so a refused step shows \'Provider blocked the response\' instead of ending as normal text. ([#69281](https://github.com/anomalyco/opencode/pull/69281))\n- Record interrupted Code Mode sub-calls separately from errors, and repair top-level calls against Code Mode\'s input schema. ([#68000](https://github.com/anomalyco/opencode/pull/68000), [#69414](https://github.com/anomalyco/opencode/pull/69414))\n- Retry the blob hash migration on the next start after a temporary file read error instead of dropping the file. ([#69195](https://github.com/anomalyco/opencode/pull/69195))\n- Only send a string `provider` setting to OpenAI-compatible hosts. ([#69248](https://github.com/anomalyco/opencode/pull/69248))\n- Fail cleanly on Windows when a `.cmd` or `.bat` command gets an argument with a line break (cross-spawn 7.1.2). ([#68515](https://github.com/anomalyco/opencode/pull/68515))\n\n### TUI\n\n#### Bug fixes\n\n- Cut reverts at the reverted message\'s place, so queued and steered prompts after it stay correct. ([#68219](https://github.com/anomalyco/opencode/pull/68219))\n\n### Desktop\n\n#### Bug fixes\n\n- Cut reverts at the reverted message\'s place, so queued and steered prompts after it stay correct. ([#68219](https://github.com/anomalyco/opencode/pull/68219))'
        },
        {
          'version': '2.5.0',
          'title': 'v2.5.0',
          'date': '2026-12-09',
          'dateRaw': '2026-12-09T05:18:41Z',
          'tags': [
            'Highlights',
            'Core',
            'Improvements',
            'Bug fixes',
            'TUI',
            'Desktop'
          ],
          'url': 'https://github.com/anomalyco/opencode/releases/tag/v2.5.0',
          'body': '### Highlights\n\n- **One connection per remote MCP server**: Remote MCP servers now share one connection across all your open directories instead of opening one per directory, which with many directories open added up to hundreds of connections. Set `pool: false` on a server to opt out. ([#68977](https://github.com/anomalyco/opencode/pull/68977))\n- **Copilot Auto tiers**: Copilot Auto adds Efficiency, Balance and Intelligence variants, and models load for `COPILOT_GITHUB_TOKEN` connections. ([#63093](https://github.com/anomalyco/opencode/pull/63093), [#69152](https://github.com/anomalyco/opencode/pull/69152))\n- **Home search across the server**: Desktop Home search finds sessions by title across the whole server, not only the recent ones. ([#68892](https://github.com/anomalyco/opencode/pull/68892), [#69099](https://github.com/anomalyco/opencode/pull/69099))\n\n### Upgrade notes\n\n- **`plugin.use` policy is stricter.** It now checks what npm actually installs, so a Git or URL plugin needs an allow rule for its exact source (`github:acme/plugin`, `git+https://…`): wildcards such as `allow acme-*` no longer match Git or URL sources, and under `deny *` they\'re blocked. Aliases are checked as the real package (`x@npm:pkg` as `pkg`), and a spec npm can\'t parse is blocked whenever any `plugin.use` deny exists. ([#69172](https://github.com/anomalyco/opencode/pull/69172))\n\n### Core\n\n#### Improvements\n\n- Add Copilot Auto tier variants and stop advertising PDF input for Gemini on Copilot chat completions. ([#63093](https://github.com/anomalyco/opencode/pull/63093), [#69148](https://github.com/anomalyco/opencode/pull/69148))\n- Pool remote MCP servers that use the 2026-07-28 protocol across directories with the same config. Set `pool: false` on a server to keep one connection per directory. ([#68977](https://github.com/anomalyco/opencode/pull/68977))\n- Match non-ASCII words in Code Mode tool search, honor `redirect: \'manual\'` and `\'error\'` in Code Mode `fetch`, and shorten the `execute` description to fit under 2048 characters. ([#69020](https://github.com/anomalyco/opencode/pull/69020), [#69042](https://github.com/anomalyco/opencode/pull/69042), [#69169](https://github.com/anomalyco/opencode/pull/69169))\n\n#### Bug fixes\n\n- Load the Copilot model list for `COPILOT_GITHUB_TOKEN` connections. ([#69152](https://github.com/anomalyco/opencode/pull/69152))\n- Resolve managed config from the machine instead of the launch environment: Windows `ProgramData` on the system drive, and the macOS account name from the OS. ([#69132](https://github.com/anomalyco/opencode/pull/69132), [#69173](https://github.com/anomalyco/opencode/pull/69173))\n- Check `plugin.use` policy against what npm actually installs, including aliases, `..` paths and Git sources. ([#69172](https://github.com/anomalyco/opencode/pull/69172))\n- Start forks and reverts from the instruction state at their boundary, so a revert keeps its prompt cache. ([#69000](https://github.com/anomalyco/opencode/pull/69000))\n- Drop `temperature`, `top_p` and `top_k` for models that reject them, sign Bedrock requests with the provider\'s region, and send empty assistant content on Workers AI tool calls. ([#69016](https://github.com/anomalyco/opencode/pull/69016), [#69242](https://github.com/anomalyco/opencode/pull/69242), [#69017](https://github.com/anomalyco/opencode/pull/69017))\n- Treat Copilot\'s `user_request_timeout` as a request that is too large, so compaction shrinks it instead of retrying. ([#69149](https://github.com/anomalyco/opencode/pull/69149))\n- Report failed, cancelled and expired video jobs as clear failures, and read Google\'s `queued`, `idle`, `requires_action` and `budget_exceeded` video statuses. ([#69276](https://github.com/anomalyco/opencode/pull/69276), [#69300](https://github.com/anomalyco/opencode/pull/69300))\n\n### TUI\n\n#### Improvements\n\n- In the media viewer, `←`/`→` move between items and `⇧` plus the arrows seek 5 seconds or pan a zoomed image. Other app keys stay off while the viewer is open. ([#69107](https://github.com/anomalyco/opencode/pull/69107), [#69212](https://github.com/anomalyco/opencode/pull/69212))\n- Show where `artifact_publish` publishes in its permission prompt. ([#69153](https://github.com/anomalyco/opencode/pull/69153))\n\n#### Bug fixes\n\n- Save pasted images in prompt history to disk instead of inline. ([#69123](https://github.com/anomalyco/opencode/pull/69123), [#69213](https://github.com/anomalyco/opencode/pull/69213))\n\n### Desktop\n\n#### Improvements\n\n- Search sessions by title across the whole server from Home. ([#68892](https://github.com/anomalyco/opencode/pull/68892), [#69099](https://github.com/anomalyco/opencode/pull/69099))\n- Close a project from Settings → Workspaces. Closing a project there or from Home also closes its tabs. ([#69108](https://github.com/anomalyco/opencode/pull/69108), [#69113](https://github.com/anomalyco/opencode/pull/69113))\n\n#### Bug fixes\n\n- Keep Home search from clearing while server results load. ([#69099](https://github.com/anomalyco/opencode/pull/69099))\n- Show the touch composer\'s action bar only while writing, with Stop always reachable. ([#69175](https://github.com/anomalyco/opencode/pull/69175))\n- Leave Settings for another open tab or Home when the tab you came from was closed. ([#69108](https://github.com/anomalyco/opencode/pull/69108))\n\n### SDK\n\n#### Improvements\n\n- Paired sessions stay signed in until the server password changes. ([#69039](https://github.com/anomalyco/opencode/pull/69039))\n- Add the experimental `experimental.mcp.app.resource` and `experimental.mcp.app.call` endpoints, off unless `mcp_apps` is on. ([#68890](https://github.com/anomalyco/opencode/pull/68890))\n\n### Extensions\n\n#### Bug fixes\n\n- Make artifact provider retries safer: Vercel no longer decrypts env values to resume, and Cloudflare rejects bindings that map to the same resource name. ([#69154](https://github.com/anomalyco/opencode/pull/69154))'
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
      'lastOkAt': '2026-12-10 18:36',
      'entryCount': 104,
      'entries': [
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
        },
        {
          'version': '2.9.0',
          'title': '2.9.0（2026-12-03）',
          'date': '2026-12-03',
          'dateRaw': '2026-12-03',
          'tags': [
            '功能',
            '修复'
          ],
          'url': 'https://www.kimi.com/code/docs/kimi-code-cli/changelog.html#_2-9-0-2026-12-03',
          'body': '功能\n- 新增 Git worktree 支持，可运行 kimi -w 在独立工作树中启动会话，或使用 /worktree 查看、创建、切换和删除工作树。\n- 新增 /workspace 斜杠命令，用于在个人空间与企业空间之间切换。\n- 终端界面默认以全屏模式启动，可在 /settings → TUI mode 中切换回 Regular。\n- 全屏模式支持按 Ctrl+F 或使用 /find 搜索对话内容。\n- 全屏模式鼠标滚轮滚动速度默认改为 auto ，可在 /settings 的 Scroll speed 中调整。\n- MCP 工具默认改为按需加载。\n- 实验室命令改为 /lab ，并优化选项和交互。\n修复\n- 修复外部 Hooks 已知问题。\n- 修复 loop_control.compaction_trigger_ratio 设置为低于 0.85 时，自动压缩结果被丢弃且回合意外结束为已取消的问题。\n- 修复重新打开旧会话或创建会话分支时，撤回或跟进消息重复出现、归属错乱，以及回合刚结束时 /undo 失败的问题。\n- 修复 ACP 的已知问题。\n- 优化了一些功能和修复了已知问题。'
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
      'lastOkAt': '2026-12-10 18:36',
      'entryCount': 47,
      'entries': [
        {
          'version': '0.2.3-alpha.4',
          'title': 'v0.2.3-alpha.4',
          'date': '2026-12-08',
          'dateRaw': '2026-12-08T07:57:13Z',
          'tags': [],
          'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4',
          'body': '中文 | English\n\n新增功能\n\n新增会话续跑插件（实验性），可在重启后自动或显式确认被中断需要继续的会话。 @turtle2099, @CreatixChu, @LegGasai, @imccyu, @tianyicui, @turtle1999\n\n体验优化\n\n工作区菜单新增“归档所有会话”，可一次归档该工作区的全部未归档会话。 @std4453\n改善会话数量多、重试记录或历史图片较多时的启动与会话加载速度，改善插件页加载速度。 @turtle2099, @imccyu\n改善页面交互流畅度：切换右侧栏标签、开合会话面板或调整输入区时，界面响应更快。 @imccyu\nIM QQ 机器人适配器支持合并转发及附件解析，并改进媒体消息发送与拒发提示。 @std-microblock\nIM 添加 Telegram 适配器支持机器人和用户账号收发文本、富文本及媒体消息，并支持流式回复。 @std-microblock\nIM 添加机器人管理，可扫码创建或绑定飞书 / Lark、QQ 机器人。 @shigma\n改进工作步骤中的 PTC 工具展示：工具行采用统一布局，折叠的程序调用在标题行概括子调用的活动与次数，“完全展开”时则直接呈现代码和子调用列表。 @Tuyixiang\n优化桌面端 Office 原生预览纹理同步开销。 @yudshj\nDeepSeek 账号和 DeepSeek API 的模型选择器不再列出 Off 推理等级。 @LegGasai\n回复消息中指向目录的 Markdown 链接会在侧栏打开目录。 @shigma\n会话面板收起时通过图标、名称与数量等方式在胶囊处显示正在进行的工作。 @Tuyixiang\n优化 Forge 中文件新增和删除、评审页状态栏的视觉布局。 @LegGasai\n\n问题修复\n\n调整 DeepSeek Messages 收到无效工具参数时的行为，由直接结束回合调整为重试请求。 @turtle2099, @LegGasai\n修复窄屏上侧栏抽屉完全打开后，插件浮层仍被抽屉边缘截断的问题。 @yudshj\n修复错误诊断遗漏嵌套错误堆栈的问题，并明确标记没有堆栈的错误。 @turtle2099\n修复回复中的 $ 金额容易被误排成公式、未闭合的 $$ 会导致后续正文显示异常的问题。 @Tuyixiang\n修复 Web 客户端在弱网断线后可能一直停在重连状态的问题。 @turtle2099, @imccyu\n改善 LiveShare 读者打开分享的速度。 @mektpoy\n修复展开插件安装详情后“立即启用”按钮被挤出可视区域的问题。 @turtle2099\n修复移动端侧栏终端中，部分中文输入法提交的空格和标点未送达终端的问题。 @turtle2099, @LegGasai, @mektpoy\n修复 PTC 程序中的未处理异步异常导致进程退出、保留变量丢失的问题。 @kermanx\n恢复或派生会话，以及 PTC 持久程序环境失效时，系统会先重建变量和对象句柄再继续执行。 @kermanx\n修复导入的对话续聊后，轨迹页和时间条把续聊轮次排在早先轮次之前的问题。 @LegGasai\n修复 Web 提问卡片提交带“推荐”标记的选项时，将推荐后缀一并写入答案的问题。 @turtle2099\n修复 macOS 桌面版的工作区窗口未激活时，第一次点击只激活窗口、不执行操作的问题。 @turtle2099, @Saafo\n修复工具调用的取消原因不含消息文本时，错误显示为 [object Object] 的问题；现在会明确报告 tool call aborted。 @turtle2099\n改进 Forge 变更视图在窄侧栏及桌面端下的布局与评审体验，同时优化变更请求的状态查看与创建确认，并支持按原提交查看过期讨论。 @LegGasai\n修复 pi-ai 路由可能将网关转发的上游错误误判为不可重试的问题。 @LegGasai\n修复本地子智能体因模型请求失败或被用户停止而结束时，父智能体收不到具体原因的问题。结算通知现在会包含错误码、HTTP 状态或用户停止说明。 @turtle2099\n改进自定义 MCP 服务器界面：删除与添加入口更醒目，连接测试结果显示完整内容。 @grllll\n在持久 PTC 程序在会话工作区变化后轻松重建环境，不再沿用旧目录权限。 @kermanx\n修复 LiveShare 观看者页面无法显示本地 Markdown 图片的问题。 @mektpoy\n修复对话运行时的状态行会被随回复一起选中的问题，复制内容现在只包含回复正文。 @turtle2099\n修正 pi-ai 模型关闭思考的推理档位。 @LegGasai\n修复输入框里写在引用消息旁的换行在发送后消失、追问与多组引用被拼成一段的问题。 @turtle2099\n修复选中助手消息最后一段时无法引用的问题。 @turtle2099, @imccyu, @lsdsjy\n修复通过局域网 HTTP 地址访问时，右键菜单的“复制链接地址”“复制文件路径”和“复制文件夹路径”提示失败的问题。 @turtle2099\n修复 HTTP 流式请求在 GET/HEAD 时仍附带 body、导致请求失败的问题。 @std-microblock\n\n其他变更\n\n拆分 dsh-session 模块相关实现至 SessionStore / SessionData，并弃用 Session.create 等接口，自定义配置与扩展需按升级指南适配。 @imccyu\n调整 React 模块加载方式，支持开发者替换注入实现。 @imccyu\n调整构建模式同时支持 TypeScript 6 / TypeScript 7 / tsrs 实现可切换，当前仍保持 TypeScript 6。 @imccyu\n调整模型提供方适配 pi-ai 升级至 1.8.0：Gemini 支持 xhigh 推理等级，模型目录与部分请求默认值随上游更新。 @LegGasai\n桌面版新增远程配置的获取与持久缓存，启动时读取已有快照并在后台刷新。 @winewill\n会话日志不再随模型请求发往未经明确允许的第三方网关。 @tianyicui\n调整会话日志上报格式和属性，默认每批事件合并为一条记录。 @kurisu-2002\n调整 Cordis 服务访问错误的生成方式，建议操作错误栈的插件按升级指南适配。 @turtle2099, @shigma\n调整 Cordis 事件分发：ctx.emit() 现在会执行全部监听器，再把同步错误聚合为 AggregateError 抛出，异步拒绝则记入各自监听器的日志。相关插件需按升级指南检查错误处理。 @shigma\n调整 HMR 机制：仅从已求值的模块读取插件。 @shigma\n添加 dsh-upgrade-plugin 技能，引导修复升级后因兼容性要求无法加载的已安装插件。 @turtle1999\n侧边会话（实验性）调整支持从主会话当前进度派生、从会话面板重新打开并查看自身内容，不再嵌套。 @liukx0205, @turtle2099, @Dudu-0223, @Magolor, @Yifffan\nComputer Use 原生辅助程序随发布产物打包，并优化程序体积。 @huoyaoyuan, @yudshj\nComputer Use 改进键鼠输入与窗口控制：支持后台发送键盘和鼠标输入，默认不请求占用系统键鼠，支持在用户操作时抑制操作指令发送。 @huoyaoyuan, @CreatixChu\nComputer Use 改进窗口在多桌面、最小化、受遮挡情况的处理行为，更新应用授权协议。 @huoyaoyuan, @Tuyixiang, @sjw1231, @CreatixChu, @Dudu-0223, @yudshj\nComputer Use 在对话历史中显示可读的操作名称和图标，成功的截图可直接展开查看。 @Tuyixiang\n调整模型目录与默认模型初始化接口。 @Dudu-0223\n调整工具定义接口：新增可选的 environment 声明，用于说明工具与执行机器的关系。 @turtle2099\n添加对话用户操作扩展槽，插件可在开启轮次的用户消息下添加操作。 @liukx0205\n调整目录选择器：新增可复用的 directory.browser 等插槽实现，自定义组合需按升级指南适配。 @imccyu\n迁移消息反馈逻辑实现至会话投影维护。 @imccyu\n桌面版更新设置新增正式版、开发版、每日构建版渠道。 @winewill\n实现 Environment 插件基础能力，可通过 SSH 让工具（文件读写、搜索、Shell 与程序化调用）在远端主机上遵循沙箱策略运行。 @turtle2099, @turtle1999\n\nNew Features\n\nAdd an experimental session auto-resume plugin. After a restart, it can resume interrupted sessions either automatically or after explicit confirmation. by @turtle2099, @CreatixChu, @LegGasai, @imccyu, @tianyicui, @turtle1999\n\nImprovements\n\nThe workspace menu now includes Archive all sessions, which archives every unarchived session in the workspace at once. by @std4453\nSpeed up startup and session loading when there are many sessions, retry records, or historical images. The Plugins page also loads faster. by @turtle2099, @imccyu\nImprove the smoothness of page interactions: the interface responds faster when switching right-sidebar tabs, opening or closing the session panel, or adjusting the input area. by @imccyu\nThe IM QQ bot adapter now parses merged-forward records and attachments, stops adding blank captions to media-only messages, and clarifies why proactive messages were refused. by @std-microblock\nAdd a Telegram adapter to IM so bot and user accounts can send and receive text, rich text, and media messages, with support for streaming replies. by @std-microblock\nIM now supports bot management, letting you create or link Feishu/Lark and QQ bots by scanning a QR code. by @shigma\nImprove how PTC tools are presented in work details: tool rows use a consistent layout, collapsed program calls summarize subcall activity and count in their title, and Verbose mode shows the code and subcall list directly. by @Tuyixiang\nReduce texture synchronization overhead for native Office previews on Desktop. by @yudshj\nThe model selectors for the DeepSeek account and DeepSeek API providers no longer list Off as a reasoning level. by @LegGasai\nMarkdown links to directories in reply messages now open the directory in the sidebar. by @shigma\nWhen the session panel is collapsed, ongoing work is now shown on the pill using icons, names, counts, and other indicators. by @Tuyixiang\nImprove the visual layout of added and deleted line counts and the review page status bar in Forge. by @LegGasai\n\nBug Fixes\n\nAdjust how DeepSeek Messages handles invalid tool arguments: it now retries the request instead of ending the turn immediately. by @turtle2099, @LegGasai\nFix plugin popovers being clipped by the edge of the fully open sidebar drawer on narrow screens. by @yudshj\nFix error diagnostics so nested errors include their stack traces and errors without a stack trace are explicitly marked. by @turtle2099\nFix replies misrendering dollar amounts as math formulas and unclosed $$ delimiters causing later body text to display incorrectly. by @Tuyixiang\nFix the Web client getting stuck reconnecting after a dropout on a slow network. by @turtle2099, @imccyu\nLiveShare links open faster for viewers. by @mektpoy\nFix the Enable now button being pushed out of view when plugin installation details are expanded. by @turtle2099\nFix spaces and punctuation submitted by some Chinese input methods not reaching the sidebar terminal on mobile devices. by @turtle2099, @LegGasai, @mektpoy\nFix unhandled async errors in PTC programs that terminated the worker and lost retained variables. by @kermanx\nWhen a session is resumed or forked, or a persistent PTC program environment is lost, the system recreates variables and object handles before continuing. by @kermanx\nFix the trajectory page and timeline placing the continued turn before imported turns after resuming an imported conversation. by @LegGasai\nFix submitted answers from Web question cards retaining the Recommended suffix on the selected option. by @turtle2099\nFix the first click on an inactive macOS Desktop workspace window only activating the window instead of also performing the action. by @turtle2099, @Saafo\nFix tool calls cancelled without a message showing [object Object]. They now report tool call aborted. by @turtle2099\nImprove the Forge changes view layout and review experience in narrow sidebars and the desktop app, clarify change request status and creation confirmations, and let reviewers open outdated discussions at the original commit. by @LegGasai\nFix a case where pi-ai routes could misclassify upstream errors relayed by a gateway as non-retryable. by @LegGasai\nFix local subagent settlement notices leaving the parent without a reason when a model request failed or the user stopped the child. The notice now includes the error code and HTTP status, or says that the user stopped the subagent. by @turtle2099\nImprove the custom MCP server interface with more prominent delete and add controls and full connection test results. by @grllll\nPersistent PTC programs can now easily rebuild their environment when the session workspace changes and no longer reuse the old directory permissions. by @kermanx\nFix local Markdown images not displaying on the LiveShare viewer page. by @mektpoy\nFix the running status row being included when copying an assistant reply. Copying now includes only the reply text. by @turtle2099\nFix the reasoning level for disabling thinking on pi-ai models. by @LegGasai\nFix line breaks typed beside quoted messages in the composer being lost after sending, which merged follow-up text and multiple quote groups into one block. by @turtle2099\nFix being unable to quote the final paragraph of an assistant message when it is selected. by @turtle2099, @imccyu, @lsdsjy\nFix the context menu actions Copy link address, Copy file path, and Copy folder path failing when DSH is accessed over a LAN HTTP address. by @turtle2099\nFix HTTP streaming requests failing on GET/HEAD when a request body was still attached. by @std-microblock\n\nChores\n\nSplit the implementation of the dsh-session module across SessionStore and SessionData, and deprecate interfaces such as Session.create. Custom configurations and extensions must follow the upgrade guide to adapt. by @imccyu\nDevelopers can now swap out the React implementation loaded by the client. by @imccyu\nBuilds can use TypeScript 6, TypeScript 7, or tsrs. TypeScript 6 remains the default. by @imccyu\nUpdate model provider support by upgrading pi-ai to 1.8.0. Gemini supports the xhigh reasoning level, and the model catalog and some request defaults follow upstream changes. by @LegGasai\nDesktop now fetches remote configuration and keeps a persistent local cache, loading the existing snapshot at startup and refreshing it in the background. by @winewill\nSession logs are no longer sent with model requests to third-party gateways that are not explicitly allowed. by @tianyicui\nUpdate the session log reporting format and attributes so each event batch is combined into one record by default. by @kurisu-2002\nAdjust how Cordis generates service access errors. Plugins that handle these error stacks should follow the upgrade guide to adapt. by @turtle2099, @shigma\nUpdate Cordis event dispatch: ctx.emit() now runs every listener, then throws synchronous errors together as an AggregateError, while asynchronous rejections are logged against their own listeners. Affected plugins should consult the upgrade guides to review their error handling. by @shigma\nUpdate HMR to read plugins only from evaluated modules. by @shigma\nAdd the dsh-upgrade-plugin skill for repairing installed plugins that fail to load after an upgrade due to compatibility requirements. by @turtle1999\nSide conversations (experimental) can now branch from the main session\'s current progress and be reopened from the session panel to show their own content. Nesting is no longer supported. by @liukx0205, @turtle2099, @Dudu-0223, @Magolor, @Yifffan\nThe native Computer Use helper now ships with release artifacts and has a smaller distribution size. by @huoyaoyuan, @yudshj\nImprove how Computer Use handles keyboard, mouse, and window control. It supports background keyboard and mouse input, does not request control of the system mouse or keyboard by default, and can suppress action commands while the user is operating the computer. by @huoyaoyuan, @CreatixChu\nImprove how Computer Use handles windows across multiple desktops and windows that are minimized or obscured, and update its app authorization protocol. by @huoyaoyuan, @Tuyixiang, @sjw1231, @CreatixChu, @Dudu-0223, @yudshj\nComputer Use actions in the chat history now have readable labels and icons, and successful screenshots can be expanded to view the captured image. by @Tuyixiang\nAdjust the model catalog and default-model initialization interfaces. by @Dudu-0223\nTool definitions now accept an optional environment declaration that describes how a tool relates to the execution machine. by @turtle2099\nAdd a user-actions extension slot so plugins can add actions to the user message that starts a turn. by @liukx0205\nUpdate the directory picker with reusable slot implementations such as directory.browser. Custom compositions must follow the upgrade guide to adapt. by @imccyu\nMove message feedback handling into a session projection. by @imccyu\nDesktop update settings now offer stable, develop, and nightly channels. by @winewill\nImplement the foundational capabilities of the Environment plugin, enabling file reads and writes, search, shell commands, and programmatic calls to run on a remote host over SSH under the sandbox policy. by @turtle2099, @turtle1999\n\nFull Changelog: dsh-v0.2.3-alpha.3...dsh-v0.2.3-alpha.4',
          'h': 'f61cfbf5'
        },
        {
          'version': '0.2.3-alpha.4',
          'title': 'v0.2.3-alpha.4',
          'date': '2026-12-05',
          'dateRaw': '2026-12-05T14:16:33Z',
          'tags': [
            '新增功能',
            'New Features',
            '体验优化',
            '问题修复',
            '其他变更',
            'Improvements'
          ],
          'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4',
          'body': '新增功能\n\n- 新增会话续跑插件（实验性），可在重启后自动或显式确认被中断需要继续的会话。 @turtle2099, @CreatixChu, @LegGasai, @imccyu, @tianyicui, @turtle1999\n\n### 体验优化\n\n- 工作区菜单新增“归档所有会话”，可一次归档该工作区的全部未归档会话。 @std4453\n- 改善会话数量多、重试记录或历史图片较多时的启动与会话加载速度，改善插件页加载速度。 @turtle2099, @imccyu\n- 改善页面交互流畅度：切换右侧栏标签、开合会话面板或调整输入区时，界面响应更快。 @imccyu\n- IM QQ 机器人适配器支持合并转发及附件解析，并改进媒体消息发送与拒发提示。 @std-microblock\n- IM 添加 Telegram 适配器支持机器人和用户账号收发文本、富文本及媒体消息，并支持流式回复。 @std-microblock\n- IM 添加机器人管理，可扫码创建或绑定飞书 / Lark、QQ 机器人。 @shigma\n- 改进工作步骤中的 PTC 工具展示：工具行采用统一布局，折叠的程序调用在标题行概括子调用的活动与次数，“完全展开”时则直接呈现代码和子调用列表。 @Tuyixiang\n- 优化桌面端 Office 原生预览纹理同步开销。 @yudshj\n- DeepSeek 账号和 DeepSeek API 的模型选择器不再列出 Off 推理等级。 @LegGasai\n- 回复消息中指向目录的 Markdown 链接会在侧栏打开目录。 @shigma\n- 会话面板收起时通过图标、名称与数量等方式在胶囊处显示正在进行的工作。 @Tuyixiang\n- 优化 Forge 中文件新增和删除、评审页状态栏的视觉布局。 @LegGasai\n\n### 问题修复\n\n- 调整 DeepSeek Messages 收到无效工具参数时的行为，由直接结束回合调整为重试请求。 @turtle2099, @LegGasai\n- 修复窄屏上侧栏抽屉完全打开后，插件浮层仍被抽屉边缘截断的问题。 @yudshj\n- 修复错误诊断遗漏嵌套错误堆栈的问题，并明确标记没有堆栈的错误。 @turtle2099\n- 修复回复中的 $ 金额容易被误排成公式、未闭合的 `$$` 会导致后续正文显示异常的问题。 @Tuyixiang\n- 修复 Web 客户端在弱网断线后可能一直停在重连状态的问题。 @turtle2099, @imccyu\n- 改善 LiveShare 读者打开分享的速度。 @mektpoy\n- 修复展开插件安装详情后“立即启用”按钮被挤出可视区域的问题。 @turtle2099\n- 修复移动端侧栏终端中，部分中文输入法提交的空格和标点未送达终端的问题。 @turtle2099, @LegGasai, @mektpoy\n- 修复 PTC 程序中的未处理异步异常导致进程退出、保留变量丢失的问题。 @kermanx\n- 恢复或派生会话，以及 PTC 持久程序环境失效时，系统会先重建变量和对象句柄再继续执行。 @kermanx\n- 修复导入的对话续聊后，轨迹页和时间条把续聊轮次排在早先轮次之前的问题。 @LegGasai\n- 修复 Web 提问卡片提交带“推荐”标记的选项时，将推荐后缀一并写入答案的问题。 @turtle2099\n- 修复 macOS 桌面版的工作区窗口未激活时，第一次点击只激活窗口、不执行操作的问题。 @turtle2099, @Saafo\n- 修复工具调用的取消原因不含消息文本时，错误显示为 `[object Object]` 的问题；现在会明确报告 `tool call aborted`。 @turtle2099\n- 改进 Forge 变更视图在窄侧栏及桌面端下的布局与评审体验，同时优化变更请求的状态查看与创建确认，并支持按原提交查看过期讨论。 @LegGasai\n- 修复 pi-ai 路由可能将网关转发的上游错误误判为不可重试的问题。 @LegGasai\n- 修复本地子智能体因模型请求失败或被用户停止而结束时，父智能体收不到具体原因的问题。结算通知现在会包含错误码、HTTP 状态或用户停止说明。 @turtle2099\n- 改进自定义 MCP 服务器界面：删除与添加入口更醒目，连接测试结果显示完整内容。 @grllll\n- 在持久 PTC 程序在会话工作区变化后轻松重建环境，不再沿用旧目录权限。 @kermanx\n- 修复 LiveShare 观看者页面无法显示本地 Markdown 图片的问题。 @mektpoy\n- 修复对话运行时的状态行会被随回复一起选中的问题，复制内容现在只包含回复正文。 @turtle2099\n- 修正 pi-ai 模型关闭思考的推理档位。 @LegGasai\n- 修复输入框里写在引用消息旁的换行在发送后消失、追问与多组引用被拼成一段的问题。 @turtle2099\n- 修复选中助手消息最后一段时无法引用的问题。 @turtle2099, @imccyu, @lsdsjy\n- 修复通过局域网 HTTP 地址访问时，右键菜单的“复制链接地址”“复制文件路径”和“复制文件夹路径”提示失败的问题。 @turtle2099\n- 修复 HTTP 流式请求在 GET/HEAD 时仍附带 body、导致请求失败的问题。 @std-microblock\n\n### 其他变更\n\n- 拆分 dsh-session 模块相关实现至 SessionStore / SessionData，并弃用 Session.create 等接口，自定义配置与扩展需按升级指南适配。 @imccyu\n- 调整 React 模块加载方式，支持开发者替换注入实现。 @imccyu\n- 调整构建模式同时支持 TypeScript 6 / TypeScript 7 / tsrs 实现可切换，当前仍保持 TypeScript 6。 @imccyu\n- 调整模型提供方适配 pi-ai 升级至 1.8.0：Gemini 支持 `xhigh` 推理等级，模型目录与部分请求默认值随上游更新。 @LegGasai\n- 桌面版新增远程配置的获取与持久缓存，启动时读取已有快照并在后台刷新。 @winewill\n- 会话日志不再随模型请求发往未经明确允许的第三方网关。 @tianyicui\n- 调整会话日志上报格式和属性，默认每批事件合并为一条记录。 @kurisu-2002\n- 调整 Cordis 服务访问错误的生成方式，建议操作错误栈的插件按升级指南适配。 @turtle2099, @shigma\n- 调整 Cordis 事件分发：`ctx.emit()` 现在会执行全部监听器，再把同步错误聚合为 `AggregateError` 抛出，异步拒绝则记入各自监听器的日志。相关插件需按升级指南检查错误处理。 @shigma\n- 调整 HMR 机制：仅从已求值的模块读取插件。 @shigma\n- 添加 `dsh-upgrade-plugin` 技能，引导修复升级后因兼容性要求无法加载的已安装插件。 @turtle1999\n- 侧边会话（实验性）调整支持从主会话当前进度派生、从会话面板重新打开并查看自身内容，不再嵌套。 @liukx0205, @turtle2099, @Dudu-0223, @Magolor, @Yifffan\n- Computer Use 原生辅助程序随发布产物打包，并优化程序体积。 @huoyaoyuan, @yudshj\n- Computer Use 改进键鼠输入与窗口控制：支持后台发送键盘和鼠标输入，默认不请求占用系统键鼠，支持在用户操作时抑制操作指令发送。 @huoyaoyuan, @CreatixChu\n- Computer Use 改进窗口在多桌面、最小化、受遮挡情况的处理行为，更新应用授权协议。 @huoyaoyuan, @Tuyixiang, @sjw1231, @CreatixChu, @Dudu-0223, @yudshj\n- Computer Use 在对话历史中显示可读的操作名称和图标，成功的截图可直接展开查看。 @Tuyixiang\n- 调整模型目录与默认模型初始化接口。 @Dudu-0223\n- 调整工具定义接口：新增可选的 `environment` 声明，用于说明工具与执行机器的关系。 @turtle2099\n- 添加对话用户操作扩展槽，插件可在开启轮次的用户消息下添加操作。 @liukx0205\n- 调整目录选择器：新增可复用的 `directory.browser` 等插槽实现，自定义组合需按升级指南适配。 @imccyu\n- 迁移消息反馈逻辑实现至会话投影维护。 @imccyu\n- 桌面版更新设置新增正式版、开发版、每日构建版渠道。 @winewill\n- 实现 Environment 插件基础能力，可通过 SSH 让工具（文件读写、搜索、Shell 与程序化调用）在远端主机上遵循沙箱策略运行。 @turtle2099, @turtle1999\n\nNew Features\n\n- Add an experimental session auto-resume plugin. After a restart, it can resume interrupted sessions either automatically or after explicit confirmation. by @turtle2099, @CreatixChu, @LegGasai, @imccyu, @tianyicui, @turtle1999\n\n### Improvements\n\n- The workspace menu now includes Archive all sessions, which archives every unarchived session in the workspace at once. by @std4453\n- Speed up startup and session loading when there are many sessions, retry records, or historical images. The Plugins page also loads faster. by @turtle2099, @imccyu\n- Improve the smoothness of page interactions: the interface responds faster when switching right-sidebar tabs, opening or closing the session panel, or adjusting the input area. by @imccyu\n- The IM QQ bot adapter now parses merged-forward records and attachments, stops adding blank captions to media-only messages, and clarifies why proactive messages were refused. by @std-microblock\n- Add a Telegram adapter to IM so bot and user accounts can send and receive text, rich text, and media messages, with support for streaming replies. by @std-microblock\n- IM now supports bot management, letting you create or link Feishu/Lark and QQ bots by scanning a QR code. by @shigma\n- Improve how PTC tools are presented in work details: tool rows use a consistent layout, collapsed program calls summarize subcall activity and count in their title, and Verbose mode shows the code and subcall list directly. by @Tuyixiang\n- Reduce texture synchronization overhead for native Office previews on Desktop. by @yudshj\n- The model selectors for the DeepSeek account and DeepSeek API providers no longer list Off as a reasoning level. by @LegGasai\n- Markdown links to directories in reply messages now open the directory in the sidebar. by @shigma\n- When the session panel is collapsed, ongoing work is now shown on the pill using icons, names, counts, and other indicators. by @Tuyixiang\n- Improve the visual layout of added and deleted line counts and the review page status bar in Forge. by @LegGasai\n\n### Bug Fixes\n\n- Adjust how DeepSeek Messages handles invalid tool arguments: it now retries the request instead of ending the turn immediately. by @turtle2099, @LegGasai\n- Fix plugin popovers being clipped by the edge of the fully open sidebar drawer on narrow screens. by @yudshj\n- Fix error diagnostics so nested errors include their stack traces and errors without a stack trace are explicitly marked. by @turtle2099\n- Fix replies misrendering dollar amounts as math formulas and unclosed `$$` delimiters causing later body text to display incorrectly. by @Tuyixiang\n- Fix the Web client getting stuck reconnecting after a dropout on a slow network. by @turtle2099, @imccyu\n- LiveShare links open faster for viewers. by @mektpoy\n- Fix the Enable now button being pushed out of view when plugin installation details are expanded. by @turtle2099\n- Fix spaces and punctuation submitted by some Chinese input methods not reaching the sidebar terminal on mobile devices. by @turtle2099, @LegGasai, @mektpoy\n- Fix unhandled async errors in PTC programs that terminated the worker and lost retained variables. by @kermanx\n- When a session is resumed or forked, or a persistent PTC program environment is lost, the system recreates variables and object handles before continuing. by @kermanx\n- Fix the trajectory page and timeline placing the continued turn before imported turns after resuming an imported conversation. by @LegGasai\n- Fix submitted answers from Web question cards retaining the Recommended suffix on the selected option. by @turtle2099\n- Fix the first click on an inactive macOS Desktop workspace window only activating the window instead of also performing the action. by @turtle2099, @Saafo\n- Fix tool calls cancelled without a message showing `[object Object]`. They now report `tool call aborted`. by @turtle2099\n- Improve the Forge changes view layout and review experience in narrow sidebars and the desktop app, clarify change request status and creation confirmations, and let reviewers open outdated discussions at the original commit. by @LegGasai\n- Fix a case where pi-ai routes could misclassify upstream errors relayed by a gateway as non-retryable. by @LegGasai\n- Fix local subagent settlement notices leaving the parent without a reason when a model request failed or the user stopped the child. The notice now includes the error code and HTTP status, or says that the user stopped the subagent. by @turtle2099\n- Improve the custom MCP server interface with more prominent delete and add controls and full connection test results. by @grllll\n- Persistent PTC programs can now easily rebuild their environment when the session workspace changes and no longer reuse the old directory permissions. by @kermanx\n- Fix local Markdown images not displaying on the LiveShare viewer page. by @mektpoy\n- Fix the running status row being included when copying an assistant reply. Copying now includes only the reply text. by @turtle2099\n- Fix the reasoning level for disabling thinking on pi-ai models. by @LegGasai\n- Fix line breaks typed beside quoted messages in the composer being lost after sending, which merged follow-up text and multiple quote groups into one block. by @turtle2099\n- Fix being unable to quote the final paragraph of an assistant message when it is selected. by @turtle2099, @imccyu, @lsdsjy\n- Fix the context menu actions Copy link address, Copy file path, and Copy folder path failing when DSH is accessed over a LAN HTTP address. by @turtle2099\n- Fix HTTP streaming requests failing on GET/HEAD when a request body was still attached. by @std-microblock\n\n### Chores\n\n- Split the implementation of the `dsh-session` module across SessionStore and SessionData, and deprecate interfaces such as `Session.create`. Custom configurations and extensions must follow the upgrade guide to adapt. by @imccyu\n- Developers can now swap out the React implementation loaded by the client. by @imccyu\n- Builds can use TypeScript 6, TypeScript 7, or tsrs. TypeScript 6 remains the default. by @imccyu\n- Update model provider support by upgrading pi-ai to 1.8.0. Gemini supports the `xhigh` reasoning level, and the model catalog and some request defaults follow upstream changes. by @LegGasai\n- Desktop now fetches remote configuration and keeps a persistent local cache, loading the existing snapshot at startup and refreshing it in the background. by @winewill\n- Session logs are no longer sent with model requests to third-party gateways that are not explicitly allowed. by @tianyicui\n- Update the session log reporting format and attributes so each event batch is combined into one record by default. by @kurisu-2002\n- Adjust how Cordis generates service access errors. Plugins that handle these error stacks should follow the upgrade guide to adapt. by @turtle2099, @shigma\n- Update Cordis event dispatch: `ctx.emit()` now runs every listener, then throws synchronous errors together as an `AggregateError`, while asynchronous rejections are logged against their own listeners. Affected plugins should consult the upgrade guides to review their error handling. by @shigma\n- Update HMR to read plugins only from evaluated modules. by @shigma\n- Add the `dsh-upgrade-plugin` skill for repairing installed plugins that fail to load after an upgrade due to compatibility requirements. by @turtle1999\n- Side conversations (experimental) can now branch from the main session\'s current progress and be reopened from the session panel to show their own content. Nesting is no longer supported. by @liukx0205, @turtle2099, @Dudu-0223, @Magolor, @Yifffan\n- The native Computer Use helper now ships with release artifacts and has a smaller distribution size. by @huoyaoyuan, @yudshj\n- Improve how Computer Use handles keyboard, mouse, and window control. It supports background keyboard and mouse input, does not request control of the system mouse or keyboard by default, and can suppress action commands while the user is operating the computer. by @huoyaoyuan, @CreatixChu\n- Improve how Computer Use handles windows across multiple desktops and windows that are minimized or obscured, and update its app authorization protocol. by @huoyaoyuan, @Tuyixiang, @sjw1231, @CreatixChu, @Dudu-0223, @yudshj\n- Computer Use actions in the chat history now have readable labels and icons, and successful screenshots can be expanded to view the captured image. by @Tuyixiang\n- Adjust the model catalog and default-model initialization interfaces. by @Dudu-0223\n- Tool definitions now accept an optional `environment` declaration that describes how a tool relates to the execution machine. by @turtle2099\n- Add a user-actions extension slot so plugins can add actions to the user message that starts a turn. by @liukx0205\n- Update the directory picker with reusable slot implementations such as `directory.browser`. Custom compositions must follow the upgrade guide to adapt. by @imccyu\n- Move message feedback handling into a session projection. by @imccyu\n- Desktop update settings now offer stable, develop, and nightly channels. by @winewill\n- Implement the foundational capabilities of the Environment plugin, enabling file reads and writes, search, shell commands, and programmatic calls to run on a remote host over SSH under the sandbox policy. by @turtle2099, @turtle1999\n\nFull Changelog: https://github.com/deepseek-ai/deepseek-harness/compare/dsh-v0.2.3-alpha.3...dsh-v0.2.3-alpha.4',
          'h': 'd80d1804'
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
      'lastOkAt': '2026-12-10 18:36',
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
      'lastOkAt': '2026-12-10 18:36',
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
      'lastOkAt': '2026-12-10 18:36',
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
      'lastOkAt': '2026-12-10 18:36',
      'entryCount': 97,
      'entries': [
        {
          'version': '5.13.0',
          'title': '5.13.0 版本发布 🚀（2026-12-09）[灰度中]',
          'date': '2026-12-09',
          'dateRaw': '2026-12-09',
          'tags': [],
          'url': 'https://www.codebuddy.cn/docs/workbuddy/Changelog#_5-13-0-版本发布-🚀-2026-12-09-灰度中',
          'body': '- 新增自定义菜单打开方式配置，支持内嵌页面或跳转浏览器打开，自建应用在浏览器打开时免授权\n- 新增临时对话，继承主对话上下文且可共享工作文件，适合名词解释、方案对照等不中断主对话的场景\n- 新增连接器推荐与安装引导，对话中可直接唤起使用\n- 新增语音输入错误提示，录音异常时给出明确说明\n- 新增资料库文档与文件夹快捷方式\n- 新增移动端登录与远程连接的独立开关，可按渠道配置生效范围\n- 新增高级用量策略，可在总用量限额基础上叠加单个模型的最高限额\n- 新增企业网盘容量展示\n- 新增企业智能体唤起并预填提示词\n- 新增云端任务创建时选择分组\n- 新增套件强制下发\n- 新增自定义智能体多模型配置，发布后可自行切换模型\n- 新增企业版意见反馈弹窗智能诊断，可管控该入口\n- 优化企业智能体对话页交互，对齐任务场景体验\n- 优化团队工作台的分享与发布，分享与发布分开，发布后可停用或更新，分享内容可置顶找回，并支持发布到灵感社区\n- 优化专家、技能、连接器与套件配置的多语言支持\n- 优化会话分享内容，不再带出模型切换提示\n- 优化启动后侧栏出现较慢的问题\n- 优化专家团同一成员的多次执行，收拢为一行展示\n- 修复切换到 Ask 后新消息被拒绝发送的问题\n- 修复本地模型长时间无响应时对话被显示为中断的问题\n- 修复鸿蒙 PC 窗口最大化与最小化按钮顺序颠倒、窗口控制图标偏小未对齐的问题\n- 修复错误提示未跟随语言显示，仅显示英文的问题\n- 修复专家团子成员详情页只显示单侧问答、一问一答不成对的问题\n- 修复专家团成员派单与回复错位、任务结束后仍显示执行中的问题\n- 修复插件授权成功后仍提示失败，并重复弹出提醒的问题\n- 修复本地数据异常导致应用无法启动的问题\n- 修复旧会话切换后新会话找不到工具的问题\n- 修复偶现消息发送后短暂显示思考中、随后没有任何输出的问题\n- 修复深色模式下内置浏览器页面界面分层异常的问题\n- 修复云电脑会话出现未知错误导致任务失败的问题\n- 修复侧边任务列表出现同名重复分组的问题\n- 修复长任务调用超过 60 秒必定失败的问题\n- 修复付费模型使用内置音频转写时未弹出计费确认的问题\n- 修复右侧面板收起再展开后应用内容消失、并出现两个同名标签的问题\n- 修复卸载插件时勾选同时取消连接器授权、实际未撤销的问题\n- 修复共享路径下文档图片提取失败、修改文件报错的问题\n- 修复远程桌面远端程序被误关闭的问题\n- 修复云任务网络波动断连后卡在思考中的问题\n- 修复连续调用工具陷入循环的问题\n- 修复云端任务创建失败并提示检查网络的问题\n- 修复海外版语言设置缺少西班牙语（欧洲）、越南语、泰语、阿拉伯语的问题\n- 修复偶现进入插件列表显示加载失败的问题\n- 修复多个插件无法安装的问题'
        },
        {
          'version': '5.12.3',
          'title': '5.12.3 版本发布 🚀（2026-12-04）',
          'date': '2026-12-04',
          'dateRaw': '2026-12-04',
          'tags': [],
          'url': 'https://www.codebuddy.cn/docs/workbuddy/Changelog#_5-12-3-版本发布-🚀-2026-12-04',
          'body': '- 修复升级后首次点击桌面快捷方式反复弹出「无法安全启动」、需多次重试才能打开的问题\n- 修复 macOS 更新重启后仍停留在旧版本、任务进行中升级后重启失败，以及未安装在「应用程序」目录时升级失败的问题\n- 修复将数据目录迁移到其他磁盘或 iCloud 后，资料库提示网络异常、无法正常打开的问题\n- 修复离线或网络异常时发送消息提示「请求参数无效」、无法继续对话的问题\n- 修复部分历史会话发送消息失败、提示「服务出错了，请稍后重试」且任务中断的问题\n- 修复重新打开含专家团的历史会话时任务意外中断、提示需恢复会话的问题\n- 修复单条消息包含多张图片或内容较长时任务意外提前结束的问题\n- 修复任务异常中止或历史会话恢复失败时误显示「用户已取消」、看不到真实失败原因的问题\n- 修复生成文件后首轮回复不显示产物卡片、需再次追问或预览才能看到文件的问题\n- 修复部分插件工具调用失败、依赖插件的任务无法继续，以及企业微信插件关闭「自动触发」后在会话中引用不可用的问题\n- 修复 MCP 应用发送带文件链接的消息失败、历史消息无法回放的问题\n- 修复命令确认弹窗不显示将要执行的命令、确认后才出现在对话中的问题\n- 修复后台任务运行期间切换权限模式后，下一轮任务无法继续的问题'
        }
      ]
    }
  ]
};
