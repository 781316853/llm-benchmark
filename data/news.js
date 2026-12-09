// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-09',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '产品应用'
  ],
  'items': [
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
      'title': 'MiniMax 发布 MiniMax Code 技术报告并开源核心代码',
      'brief': 'MiniMax 发布 MiniMax Code 技术报告，并以 MIT 协议开源核心代码。该编码 agent 支持终端、 CLI 、 TypeScript 和 Python SDK ，以及通过 ACP 接入编辑器；减少上下文开销等效率优化机制已上线。 MiniMax 称，在使用同一底层模型和统一自动判分器的 230 项任务盲测中， MiniMax Code 得分为 57.59% ，与最高分 Claude Code 的 58.18% 在统…',
      'url': 'https://mp.weixin.qq.com/s/0L9RHlKzCfA6CMpDa7LLLw',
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
    },
    {
      'date': '2026-12-09',
      'title': 'OpenAI 为 Codex 推出 Capture 插件，可录制并剪辑视频',
      'brief': 'OpenAI 为 Codex 推出 Capture 插件，用户可用自然语言让 Codex 操作应用、录制并剪辑演示视频，或生成截图及修改前后的对比图，用于展示代码变更。',
      'url': 'https://help.openai.com/en/articles/20001731-capturing-screenshots-and-videos-in-codex',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-09',
      'title': 'ChatGPT 学习及开发者文档新增简体中文',
      'brief': 'OpenAI Codex 亚太区负责人 Derrick Choi 表示， ChatGPT 学习网站和 OpenAI 开发者网站的文档新增多种亚洲语言支持，包括 简体中文、繁体中文、韩语和日语 。',
      'url': 'https://developers.openai.com',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-09',
      'title': '蚂蚁百灵发布并开源 Ling-3.2-flash',
      'brief': '蚂蚁百灵 发布并开源原生多模态模型 Ling-3.2-flash 。',
      'url': 'https://huggingface.co/inclusionAI/Ling-3.2-flash',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-09',
      'title': '蚂蚁数科发布并开源 LingDT-Decision-Fast-1.0',
      'brief': '蚂蚁数科 发布并开源决策模型 LingDT-Decision-Fast-1.0 ，支持二元判断、单选、评分和信息抽取。模型基于 Ling-3.0-tiny 后训练，基座总参数为 79 亿 ，每个 token 激活约 13 亿 参数，生产环境上下文上限为 64K 。',
      'url': 'https://mp.weixin.qq.com/s/kOi9hOz-WiZU2Lm5LRhrvQ',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-09',
      'title': 'Meta 发布 Muse Ember 1.1，API 限时免费',
      'brief': 'Meta 发布 Muse Ember 1.1 ，称其在 agent 、编程和多模态任务上表现优于前代，单次任务成本约为前代的一半。',
      'url': 'https://research.meta.ai/blog/muse-ember-1-1',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-09',
      'title': '上海创智学院发布并开源 Nex N3-266B-Base',
      'brief': '上海 创智学院 发布并开源基座模型 Nex N3-266B-Base ，研究团队以学生为主力，从零完成模型预训练。该模型总参数为 2654 亿 ，每个 token 激活 138 亿 参数，原生支持 100 万 token 上下文。',
      'url': 'https://mp.weixin.qq.com/s/5_cYgk8mKQCDy6bC7ctFSg',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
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
      'title': 'Vidu AI 团队发布并开源 Vidu S3 模型',
      'brief': 'Vidu AI 团队发布并开源 Vidu S3 模型，提供数字人实时互动和视频编辑能力。',
      'url': 'https://github.com/shengshu-ai/Vidu-S3',
      'source': '橘鸦AI早报',
      'type': '模型发布'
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
    }
  ]
};
