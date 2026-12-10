// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-10',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '产品应用'
  ],
  'items': [
    {
      'date': '2026-12-10',
      'title': 'Google 启动 Google AI Ultra 第三方编程工具接入试点',
      'brief': 'Google 启动为期 30 天 的试点（截至 2027 年 1 月 9 日 ），允许个人 Google AI Ultra 订阅者在第三方编程工具和 agent 中直接调用 Gemini 模型，Google 不额外收费。首批支持 Amp 、 Vercel 的 fx 、 Hermes Agent 、 omp 、 OpenClaw 、 OpenCode 和 Pi 共 7 款 应用，开放 Gemini 4 Neon 、 Carbon 、 Hy…',
      'url': 'https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-10',
      'title': 'Google 修复 Antigravity 的 system proxy 问题',
      'brief': 'Google Antigravity 最新版修复了在 Windows 和 macOS 上忽略 system proxy 设置的问题。根据 Antigravity 更新日志，此前应用的登录和后端请求会忽略操作系统的 system proxy 设置。',
      'url': 'https://antigravity.google/docs/changelog/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-10',
      'title': 'OpenAI 披露未发布内部模型，仿真任务得分较前代翻倍',
      'brief': 'OpenAI 在与 Mazda 的汽车工程合作报告中，公布了尚未公开的 内部模型测试结果 ，并称这一进展为下一代模型解锁了新的前沿能力。',
      'url': 'https://openai.com/index/mazda-openai-automotive-design-astra',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-10',
      'title': '南北阁实验室发布并开源 Nanbeige4.3-3B',
      'brief': '南北阁实验室 发布并开源 Nanbeige4.3-3B ，模型采用 Looped Transformer 架构，拥有 3B 非 Embedding 参数，支持最高 512K 上下文及低延迟非思考模式。实验室称，该模型在 Artificial Analysis 智能指数中取得 15 分 ，位列 20B 以下开源模型第一；在覆盖代码、办公、搜索和推理的 41 项 基准测试中，整体领先多款 9B 和 15B 开源模型。模型权重可通过 Hugg…',
      'url': 'https://mp.weixin.qq.com/s/Q0tHqVS5GxU3rNl2XHVNng',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-10',
      'title': 'Ideogram 发布 Ideogram 4.6 Dev 并开放权重',
      'brief': 'Ideogram 发布图像模型 Ideogram 4.6 Dev 并开放权重，该模型拥有 9.3B 参数，支持自然语言和 JSON 指令，可根据文字生成图像，也能参考多张图片进行多轮编辑。模型可在本地运行和微调，量化版本可装入单张 24 GB GPU 。权重允许非商业使用，以及年收入总计低于 100 万美元 的企业用于商业用途；向他人提供 API 或托管服务需要与 Ideogram 另行签约。',
      'url': 'https://ideogram.ai/models/4.6-dev',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-10',
      'title': 'Midjourney 发布 V9 图像模型并更新网站',
      'brief': 'Midjourney 发布 V9 图像模型并更新网站。 Midjourney 称， V9 改进了图像细节和文字排版，能够理解更长、更复杂的提示词，还新增用于处理高难度任务的 thinking mode 。网站支持用户输入提示词时实时预览图像，并推出新的编辑模型，用 4K 放大器替代原有的 2K 放大器。曾订阅 Midjourney 但目前没有付费订阅的用户，可使用 25 张免费图像额度试用 V9 。',
      'url': 'https://midjourney.com/updates/version-9',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-10',
      'title': 'Black Forest Labs 发布 FLUX 3.1 Video',
      'brief': 'Black Forest Labs 发布视频生成模型 FLUX 3.1 Video ，支持结合图像、音频和视频作为参考，生成视频并保留角色和产品细节。',
      'url': 'https://x.com/bfl_ai/status/2130707248989307321',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-10',
      'title': '腾讯混元 3D 发布 Hy3D PolyGen 3.0',
      'brief': '腾讯混元 3D 发布智能拓扑模型 Hy3D PolyGen 3.0 ，旗舰版与 flash 快速版同步上线，可从图片或高模生成以四边面为主的中低模。 腾讯混元 3D 称，flash 版最快 15 秒 出模；新版空间精度提升至每轴 4096 级，面数上限从 2 万面 提升至 6 万面 ，并支持自动拆分组件。',
      'url': 'https://mp.weixin.qq.com/s/7OFHe9OYdxh-OrPnpN5d2A',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-10',
      'title': 'Claude Code 使用 Bun 提前编译，Bun 团队成员称内存占用下降',
      'brief': 'Bun 团队成员 Jarred Sumner 表示， Claude Code 现在使用 Bun 提前编译为原生代码，内存和 CPU 占用各降低 40% ，启动速度加快 20% ，二进制文件缩小 22% 。配图将采用提前编译的版本标为 Claude Code 2.1.339 。',
      'url': 'https://x.com/jarredsumner/status/2130417324733948187',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-10',
      'title': 'Anthropic 为 Messages API 推出 async tools',
      'brief': 'Anthropic 为 Messages API 推出 async tools ，支持开发者定义的自定义工具异步运行，让 Claude 在耗时调用期间继续工作并回复用户。开发者可添加 wait 工具，先返回工具仍在运行的状态，待结果就绪后再为同一次调用发送结果。 Claude Managed Agents 的 async tools 同时进入公开测试，启用后，agent 可在内置、 MCP 和自定义工具运行期间继续工作并回复消息。',
      'url': 'https://platform.claude.com/docs/en/release-notes/overview',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-10',
      'title': 'Claude 推出 Explore 页面，支持查找和制作 Artifacts',
      'brief': 'Claude 推出 Explore 页面，供用户查找他人分享的 Artifacts ，并制作自己的版本，网页端和桌面端目前处于测试阶段。',
      'url': 'https://claude.com/resources/articles/explore-artifacts',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-10',
      'title': 'OpenAI 与 Moonshot 为 ChatGPT 推出暴力风险干预措施',
      'brief': 'OpenAI 与在线安全机构 Moonshot 合作，逐步为全球 ChatGPT 个人账户的 Chat 模式推出暴力风险干预措施。当对话引发对暴力或伤害他人的严重担忧时，ChatGPT 会先发出警告；如果风险持续，可能结束对话。多次对话被结束后，如果后续对话仍出现严重风险，账户可能被暂停使用 24 小时 。',
      'url': 'https://openai.com/index/violence-interventions-in-chatgpt',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-09',
      'title': 'Google 发布 Nano Banana 3：支持图层拆分与透明背景',
      'brief': 'Google 正式发布图像模型 Nano Banana 3 ，主打像素级控图与多轮编辑。',
      'url': 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-09',
      'title': 'OpenAI 推出 dotmail，dot 可获得邮箱地址',
      'brief': 'OpenAI 推出 ChatGPT 的 dotmail 功能，让用户的 dot 拥有自己的邮箱地址。用户可以发送任务、转发邮件或在邮件往来中抄送 dot，让它处理工作并用自己的地址回复，无需将收件箱连接到 ChatGPT。',
      'url': 'https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-09',
      'title': 'Command Code 上线匿名模型 Crux-Alpha',
      'brief': 'Command Code 团队推出匿名模型 Crux-Alpha ，订阅用户可在 Command Code 中免费使用，同时向 MOAT 会员免费开放，后者可通过 API 在外部工具或程序中调用。',
      'url': 'https://x.com/CommandCodeAI/status/2130329522214187352',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-09',
      'title': 'TRAE 中国版为新用户提供 MiniMax-M4 限免',
      'brief': 'TRAE 宣布为中国版的新用户 MiniMax-M4 限免活动加场 7 天 。',
      'url': 'https://mp.weixin.qq.com/s/IJYbFUa6Kei1rbB87gfUMQ',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-09',
      'title': 'OpenCode Go 和 Go Plus 推出多月订阅优惠',
      'brief': 'OpenCode 开发人员 Alan Rice 表示， OpenCode 的 Go 和 Go Plus 订阅方案现提供多月优惠。',
      'url': 'https://x.com/alan__rice/status/2130157379740377522',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    }
  ]
};
