// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-15',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '前瞻与传闻',
    '行业动态'
  ],
  'items': [
    {
      'date': '2026-12-15',
      'title': '深度求索发布并开源 DeepSeek-V4.1-Flash-1214',
      'brief': '深度求索发布并开源 DeepSeek-V4.1-Flash-1214 ，官方网页端、App 与 API 已同步切换，开发者仍以 deepseek-flash 调用，方式和价格不变。',
      'url': 'https://api-docs.deepseek.com/zh-cn/news/news261214',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-15',
      'title': 'OpenAI 正式合并 ChatGPT 的 Chat 和 Work',
      'brief': 'OpenAI 将 ChatGPT 的 Chat 和 Work 合并，用户可在同一对话中提问，以中等或更高推理建站、制作幻灯片和操作网页。',
      'url': 'https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-15',
      'title': 'OpenAI 推出 ChatGPT Mac 版 Skydive',
      'brief': 'OpenAI 在 ChatGPT macOS 桌面应用推出 Skydive ，基于 GPT-6.1 Terra 重构底层传输，用持续的桌面实时视频流与语音流取代过去的逐次截图循环。',
      'url': 'https://openai.com/index/meet-skydive',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-15',
      'title': 'Google 推出 Gemini agent，向 4 国符合条件用户免费推送',
      'brief': 'Google 宣布推出全新 Gemini agent ，即日起率先向美国、加拿大、澳大利亚和韩国年满 18 周岁 的个人 Google 账号免费推送（明年初扩展至更多国家），覆盖 Android 、 iOS 、网页、 macOS 和 Windows ； Workspace 教育及企业账号暂不支持。',
      'url': 'https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-15',
      'title': '可灵推出视频模型 Kling 4.5 Preview',
      'brief': '快手 旗下可灵推出视频模型 Kling 4.5 Preview ，向订阅用户开放体验，并向部分企业客户和开发者开放 API 接入，支持 MCP 和 CLI 调用。',
      'url': 'https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-15',
      'title': '豆包工作上线 Seed 2.2 Preview',
      'brief': '豆包工作 上线 Seed 2.2 Preview ，介绍中的模型选择菜单将其显示为 豆包 2.2 Preview 。据介绍，该模型较上一代增加音频输入，多模态理解能力增强，在面向专业工作的 Agent 能力方面表现突出。',
      'url': 'https://mp.weixin.qq.com/s/JBQ8yD8bTQDrkfNA78I5Zg',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-15',
      'title': '商汤发布 SenseNova 6.9 Flash，支持 3D 场景与视频创作',
      'brief': '商汤 发布多模态模型 SenseNova 6.9 Flash ，支持构建 3D 场景和通过代码生成视频。',
      'url': 'https://sensetime.com/cn/news/sensenova-6-9-flash-launch-20261214-1902',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-15',
      'title': 'Fish Audio 发布开放权重语音系统 Realtime1-Mini',
      'brief': 'Fish Audio 发布实时语音系统 Realtime1-Mini ，开放核心模型权重。该系统可直接理解通话音频、调用工具并用语音回应，目前仅完成英语通话测试。',
      'url': 'https://s.fish.audio/837d8h',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-15',
      'title': '腾讯混元发布语音识别模型 Hy ASR 3.0',
      'brief': '腾讯混元 发布语音识别模型 Hy ASR 3.0 ，可识别普通话、英语和多种汉语方言，结合上下文区分同音词，并覆盖长录音、嘈杂环境等场景。',
      'url': 'https://mp.weixin.qq.com/s/K9F7wCSn4kw8zqslthpndA',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-15',
      'title': 'Anthropic 更新 Claude Code，本地会话支持后台生成摘要',
      'brief': 'Anthropic 更新 Claude Code 的 auto-compact 功能， Claude 会在本地会话的上下文填满前，在后台生成摘要。',
      'url': 'https://x.com/ClaudeDevs/status/2132513194094846332',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-15',
      'title': 'Anthropic 推出 /eval-builder 公开测试版',
      'brief': 'Anthropic 在 Claude Code 推出 /eval-builder 公开测试版， Claude 订阅用户可用仓库中的历史 PR 测试代码审查命令 /code-review 。',
      'url': 'https://code.claude.com/docs/en/eval-builder',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-14',
      'title': 'Google Antigravity 被指高强度写盘，反复重写后台日志',
      'brief': '多名开发者近期曝光， Google AI 开发工具 Antigravity 2.40.0 及命令行工具 agy CLI 存在高强度写盘漏洞， Windows 、 macOS 和 Linux 均有报告。',
      'url': 'https://discuss.ai.google.dev/t/antigravity-is-about-to-kill-my-ssd/208954',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-14',
      'title': 'OpenAI 员工确认 GPT-6.3 Astra 三倍用量政策将长期生效',
      'brief': 'OpenAI 员工 Tibo 在 X 平台回复用户时确认， GPT-6.3 Astra 的 3 倍 用量并非限时活动，而是该模型的长期固定规则。',
      'url': 'https://x.com/thsottiaux/status/2131981965352116608',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-14',
      'title': 'Google 员工称 Gemni 4 Neon 很快提供持久模式',
      'brief': 'Google DeepMind 技术人员 Logan Kilpatrick 表示，Neon 很快也会提供持久模式。他是在回复用户 David Marcus 的帖文时作出上述表态的。此前， David Marcus 称赞 Astra 6.3 在这一模式下的表现，认为它非常出色。',
      'url': 'https://x.com/OfficialLoganK/status/2131969954228633668',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-14',
      'title': 'MiniMax 为 M Plan 上线 DeepSeek-V4.1-Flash',
      'brief': 'MiniMax 宣布，为回应用户对 MiniMax M4 消耗较快的反馈并丰富选择，鉴于该公司认为 DeepSeek Flash 是目前国产最好的 Flash 模型，官方订阅“ M Plan ”全档位上线自部署的 DeepSeek-V4.1-Flash 。',
      'url': 'https://mp.weixin.qq.com/s/fKaKM2HxsXkFTxJJfubkvw',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-14',
      'title': 'Anthropic 明确跨对话审查，Claude 安卓新版现新检测',
      'brief': 'Anthropic 于 12 月 10 日 生效新版消费级隐私政策，明确可使用包含 AI 模型 在内的自动化系统，跨对话与账户审查潜在风险；即便用户关闭模型训练，被安全审查标记或主动反馈的内容仍可用于改进模型。',
      'url': 'https://www.anthropic.com/legal/privacy',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-14',
      'title': 'Anthropic CEO 专访谈基因编辑进展与 AI 自加速研发风险',
      'brief': 'Anthropic 首席执行官 Dario Amodei 在 12 月 13 日 播出的 CBS《60 Minutes》专访中称，AI 模型以自组织方式学习，人们并不清楚其内部运作机理，更像“种植植物”而非“设计桥梁”。',
      'url': 'https://cbsnews.com/news/anthropic-ceo-dario-amodei-on-promises-and-perils-of-ai-60-minutes-transcript',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-14',
      'title': '密码学研究者呼吁 Anthropic、OpenAI 向同行开放前沿 AI 模型',
      'brief': '超过 75 名 密码学研究人员发表联名声明，呼吁 Anthropic 和 OpenAI 调整模型使用限制，在采取针对性防滥用措施的前提下，向密码学界提供前沿 AI 模型的使用权限。',
      'url': 'https://cryptography-letter.ai/',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-14',
      'title': '报道称美国国家安全官员与 AI 公司讨论前沿 AI 管控方案',
      'brief': '据 Axios 报道，美国国家安全官员正与顶尖 AI 公司私下讨论加强对前沿 AI 的管控，可能将前沿研究列为机密，或加强联邦监管和安全措施。讨论中的选项还包括向企业派驻国家安全人员，以及要求企业在部署最先进模型前获得联邦批准。',
      'url': 'https://www.axios.com/2026/12/11/ai-soft-nationalization-security-clearance',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-14',
      'title': '报道称 Anthropic 考虑收购时询问目标公司员工对 AI 安全的看法',
      'brief': '据 The Information 报道， Anthropic 考虑收购初创公司时，会询问目标公司员工对 AI 安全 的看法。 Anthropic 还会询问他们，相比 Anthropic 的使命，金钱是否更能激励他们。',
      'url': 'https://x.com/theinformation/status/2132113351668818239',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-14',
      'title': 'Claude 桌面应用据报出现 Merge Chat and Code 测试选项',
      'brief': '据 TestingCatalog 报道， Claude 的 macOS 桌面应用测试界面出现“Merge Chat and Code”选项， Anthropic 可能在桌面应用中整合聊天和 Claude Code 。',
      'url': 'https://www.testingcatalog.com/anthropic-prepares-to-merge-chat-and-code-in-claude/',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    }
  ]
};
