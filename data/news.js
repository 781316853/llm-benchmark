// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-07',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '技术与洞察',
    '前瞻与传闻',
    '产品应用',
    '行业动态'
  ],
  'items': [
    {
      'date': '2026-12-07',
      'title': 'OpenCode 上线 SubQ Savant 1.4，支持 400 万上下文',
      'brief': 'OpenCode 宣布，Subquadratic 的模型 SubQ Savant 1.4 现已在其平台上线，支持 400 万 上下文，接受文本、图像和 PDF 输入，并称该模型不使用数据进行训练。',
      'url': 'https://x.com/opencode/status/2129650503659483168',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-07',
      'title': 'MiniMax 推出 AI 助手 Bunny，已在 MiniMax Code 开放',
      'brief': 'MiniMax 推出 AI 助手 Bunny ，已在 MiniMax Code 向所有用户开放，可使用最新的 M4 模型，目前处于早期 beta 阶段。',
      'url': 'https://x.com/MiniMax_Code/status/2129555398558634484',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-07',
      'title': 'MiniMax 创始人：M3 失败后全公司转向大模型，M4 或为国内最好模型',
      'brief': 'MiniMax 创始人兼 CEO 闫俊杰 在伙伴日表示， M3 表现不佳是因为当时只有一个部门在做语言模型，此后公司重构组织、技术与基础设施，全公司投入大语言模型研发。',
      'url': 'https://mp.weixin.qq.com/s/YID6kupZiGt030gAmuwd3A',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-07',
      'title': '微软 CEO 纳德拉发文：AI 落地别只追最强模型，要按任务算性价比',
      'brief': '微软 CEO Satya Nadella 发表长文《 The Two Frontiers of Intelligence 》，指出人工智能除了继续推高模型能力上限，更要打通以成本换成果的经济效用。',
      'url': 'https://snscratchpad.com/posts/two-frontiers-of-intelligence/',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-07',
      'title': 'OpenCode 合并 Google AI Ultra 登录功能，仅限开发构建',
      'brief': '有用户发现 OpenCode 桌面应用里出现 Google AI Ultra 选项， Google AI Studio 成员 Evan Otero 随后转帖暗示。',
      'url': 'https://x.com/EvanOtero/status/2129387587781673245',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-07',
      'title': '美国国家安全局据报考虑广泛限制 AI 企业借助 AI 开展密码学研究',
      'brief': '据路透社援引知情人士报道，美国国家安全局（ NSA ）正考虑对 AI 企业借助 AI 开展的密码学研究实施广泛限制。潜在措施包括要求从事敏感研究的 AI 行业人员取得美国政府安全许可，限制商业用户使用 AI 寻找密码算法弱点，并要求 NSA 优先审阅 AI 辅助破译的重大发现。',
      'url': 'https://reuters.com/world/us-nsa-weighing-restrictions-ai-powered-cryptography-work-2026-12-06',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-06',
      'title': 'Anthropic 与 OpenAI 称测试内部模型时发现密码学弱点',
      'brief': 'Anthropic 与 OpenAI 发布联合声明称，测试未发布模型时，两家分别发现保护互联网的部分密码技术存在弱点，弱点在底层数学中一直存在，不影响 NIST 后量子标准，对公众也不构成直接威胁。',
      'url': 'https://anthropic.com/news/joint-statement-cryptography',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-06',
      'title': 'Antigravity 周活达 500 万，重置 Gemini 额度',
      'brief': 'Google Antigravity 负责人 Varun Mohan 在 X 上发帖宣布，Antigravity 增长迅速，周活跃用户刚刚达到 500 万 。',
      'url': 'https://x.com/_mohansolo/status/2129336314948681895',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-06',
      'title': '免费匿名模型 Tinsel Alpha 上线',
      'brief': 'OpenRouter 与 OpenCode 上线匿名新模型 Tinsel-alpha ，面向高频编码和工具使用任务，可用于定向代码编辑、工具调用和提取文档关键信息。 100 万 token 上下文，输入支持文本、图片、视频、文件和音频，输出为文本。目前可通过 OpenRouter 免费调用，平台未公布免费期截止时间，模型可能随时下线。 OpenCode 称该模型未来几天免费、仅部分地区可用。',
      'url': 'https://x.com/OpenRouter/status/2129023077044670466',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-06',
      'title': 'Antigravity 云端 Agent 新增定时任务与插件',
      'brief': 'Google Antigravity 的云端 Agent 加入交互式终端、 Git 集成、浏览器和定时任务，开发者可以把原先需要在本机操作的开发任务交给云端执行。 /swarm 可以让多个云端 Agent 在共享看板上分工编码、测试和验证。插件市场同时新增 超过 80 个插件 ，支持一键安装，并通过 OAuth 连接 Canva 、 Firebase 等服务。云端任务在本地设备关闭后仍可继续运行。',
      'url': 'https://x.com/_mohansolo/status/2129020812846125450',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-06',
      'title': '部分 ChatGPT 用户反馈额度重置',
      'brief': '近期有部分 ChatGPT 用户反馈自己的使用额度已重置，也有用户表示额度没有变化。 OpenAI 正分批推进 Chat 和 Work 的合并。一种可能是，已完成合并的账户在切换时重置了额度，尚未切换的账户仍沿用原来的额度周期。 OpenAI 尚未确认这次重置是否与合并有关。',
      'url': 'https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-06',
      'title': 'Grok Bot 推出电话拨打功能可接入 Apple Health',
      'brief': 'Grok Bot 近日发布多项更新，现可使用用户本人的（美国）电话号码拨打电话，iOS 支持主屏幕小组件，Android 可将其设为默认助手来发起语音聊天。语音模式支持 0.5 倍至 2 倍 语速，用户可在对话中切换声音和语言。',
      'url': 'https://x.com/bot/status/2128928386970255681',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-06',
      'title': 'OpenAI 称找到光滑四维庞加莱猜想的反例',
      'brief': 'OpenAI 在其数学代码库 openai/math 新增 Family 381 ，收入 六篇 预印本，从 Khovanov 同调与非阿贝尔单极子两条路线构造异四维球面。',
      'url': 'https://github.com/openai/math/pull/7',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-06',
      'title': 'OpenAI 补发更多模型的预训练 Perplexity 曲线',
      'brief': 'Anthropic 近日发布预训练 loss 数据后，曾参与领导 GPT-4o 预训练的 OpenAI 研究人员 Aidan Clark 在 X 上补发了 11 款已发布模型的预训练 Perplexity 数据。图中， GPT-6.2 Sol 的 Log-PPL 为 0.772 。',
      'url': 'https://x.com/_aidan_clark_/status/2129076217538367724',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-06',
      'title': 'Google DeepMind 发布 Formal Papers 论文形式化库',
      'brief': 'Google DeepMind 在 GitHub 发布 Formal Papers 与共享库 PaperLib ，用 AI 把数学和计算机科学论文改写成 Lean 4 代码并加以证明。',
      'url': 'https://github.com/google-deepmind/formal-papers',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-06',
      'title': 'Gemini 4 Neon 两周 API 用量突破 100 万亿 token',
      'brief': 'Google 首席执行官 Sundar Pichai 表示， Gemini 4 Neon 上线约 两周 ，API 累计用量突破 100 万亿 token 。他称，Neon 达到这一用量门槛的速度比 Google 以往任何模型都快 50% ，同期公布的 AI 开发平台 Antigravity 日活用户增幅超过 60% 。',
      'url': 'https://x.com/sundarpichai/status/2129009868380279120',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-06',
      'title': '博主称 OpenAI 疑似灰测 GPT-6.3 Astra，少量用户被路由',
      'brief': '多位博主发帖称， OpenAI 疑似灰度测试新模型，部分 GPT-6.2 Astra 用户被路由到疑似 6.3 的新版本。',
      'url': 'https://x.com/cccch1mneyyyy/status/2129262749201174603',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    }
  ]
};
