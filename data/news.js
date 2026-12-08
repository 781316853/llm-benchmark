// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-08',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察',
    '前瞻与传闻',
    '产品应用'
  ],
  'items': [
    {
      'date': '2026-12-08',
      'title': '阿里发布 HappyWan：单次 45 秒、支持 70 个参考',
      'brief': '阿里 ATH 团队推出新一代统一视频生成模型 HappyWan ，此前曾以 Black Falcon 代号在 Higgsfield Arena 排名第一。',
      'url': 'https://x.com/HappyWanAI/status/2129968179116113926',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-08',
      'title': 'Qoder 限时免费开放 MiniMax M4，每日提供免费额度',
      'brief': 'Qoder 宣布， 12 月 8 日至 12 日 ， MiniMax M4 在 Qoder 和 Qoder CN 全系列产品限时免费，新注册用户和个人版付费老用户每天可使用专属免费额度。',
      'url': 'https://mp.weixin.qq.com/s/Q71_NbeTMLBI_svFJQhNwg',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-08',
      'title': 'OpenAI 等公司发起 Interoperable Context 工作组',
      'brief': 'OpenAI 、 Notion 、 Microsoft 和 NVIDIA 共同发起 Interoperable Context 工作组，推动用户在不同 AI 工具和 agent 之间共享知识库、文档、指令及 Skills 等信息。',
      'url': 'https://interoperable-context.org/letter',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-08',
      'title': 'Vidu AI 团队发布并开源 Vidu S3 模型',
      'brief': 'Vidu AI 团队发布并开源 Vidu S3 模型，提供数字人实时互动和视频编辑能力。',
      'url': 'https://github.com/shengshu-ai/Vidu-S3',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-08',
      'title': 'Cohere 发布并开源语音识别模型 Transcribe 2',
      'brief': 'Cohere 发布并开源语音识别模型 Transcribe 2 及 Nano 版本，参数分别为 20 亿 和 4.5 亿 ，均采用 Apache 2.0 许可。',
      'url': 'https://cohere.com/research/papers/cohere-transcribe-2-0-robust-speech-recognition-with-timestamps-2026-12-07',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-08',
      'title': 'Mistral 发布并开源 Mistral Multimodal Embed',
      'brief': 'Mistral 发布并开源多模态 embedding 模型 Mistral Multimodal Embed ，该模型也称 Clipstral ，拥有 12.4 亿参数 。该模型将图像、视频和多语言文本映射到同一 embedding 空间，支持跨模态检索、分类和去重，可按原始分辨率处理图像与视频，文本没有固定长度上限。',
      'url': 'https://mistral.ai/news/mistral-multimodal-embed/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-08',
      'title': 'OpenCode 为 OpenCode Go 推出 Step5 限时优惠',
      'brief': 'OpenCode 宣布，未来 两周 内， OpenCode Go 用户可获得价值 60 美元 的 Step5 使用额度。',
      'url': 'https://x.com/opencode/status/2129969714910884194',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-08',
      'title': 'Kimi Code 桌面端支持 Remote SSH，像操作本地一样操作服务器',
      'brief': 'Kimi Code 桌面端现已支持 Remote SSH ，用户可以在桌面端向远程开发机下达任务、管理会话、编辑文件和查看代码变更，项目文件的读写与 Agent 任务执行都在远程机器上进行。',
      'url': 'https://mp.weixin.qq.com/s/S8GEbFD0q377eAZ1NaSvqA',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-08',
      'title': 'Google 为 Gemini 4 新增 SSD 缓存，全局未命中次数减半',
      'brief': 'Google 为 Gemini API 中的 Gemini 4 模型新增了基于 SSD 的持久化隐式缓存。此前仅存于内存的缓存前缀在移出内存后，可加密保存至 SSD 最多 12 小时 ，且不另收存储费。命中 SSD 缓存的输入 token 同样享受比普通输入低 95% 的费率，缓存按项目隔离。',
      'url': 'https://x.com/patloeber/status/2129906548365287800',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-08',
      'title': 'Google DeepMind 员工称 Gemini API 速率限制将提至 3 倍',
      'brief': 'Google DeepMind 工作人员 Logan Kilpatrick 表示，他要求团队将 Gemini API 的所有速率限制提高至原来的 3 倍 ，预计太平洋时间 12 月 7 日上午 生效。',
      'url': 'https://x.com/JackWoth98/status/2129920471621853320',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-08',
      'title': 'Meta 宣布个人 AI agent Muse 在欧盟 27 国上线',
      'brief': 'Meta 宣布个人 AI agent Muse 在欧盟 27 个国家上线， 18 岁及以上用户可通过 iOS、Android 和网页端使用。',
      'url': 'https://x.com/Muse/status/2129940740986098044',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-08',
      'title': 'Google Labs 为 Pomelli 新增 3 种视频格式',
      'brief': 'Google Labs 为 Pomelli 新增 3 种视频格式 ，分别是多场景宣传片、精彩集锦和产品实操演示。用户可以将照片和手机拍摄的视频片段制作成商业宣传视频。Pomelli 还能利用这些素材生成动态图片。',
      'url': 'https://labs.google/pomelli',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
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
    }
  ]
};
