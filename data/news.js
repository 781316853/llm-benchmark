// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-14',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '前瞻与传闻',
    '行业动态'
  ],
  'items': [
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
    },
    {
      'date': '2026-12-13',
      'title': 'OpenAI 发布 12 篇数学手稿，涉及 abc 猜想和广义黎曼猜想',
      'brief': 'OpenAI 在数学研究仓库新增 12 篇 手稿，并提交了 Lean 形式化材料。根据仓库更新说明，其中一篇手稿尝试证明，对任意数域，其戴德金 ζ 函数的所有非平凡零点都位于临界线上。当数域取有理数域时，这一命题就是黎曼猜想。',
      'url': 'https://github.com/openai/math/blob/main/history.md',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-13',
      'title': 'OpenAI：GPT-6.3 Astra 使用增长迅速，一度掉速，已恢复',
      'brief': 'OpenAI 员工 Tibo 表示， GPT-6.3 Astra 在订阅方案中的默认和快速两档速度一度略有下降，目前恢复至目标范围。',
      'url': 'https://x.com/thsottiaux/status/2131869234397696476',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-13',
      'title': 'OpenAI 工作人员称 GPT-6.3 Astra 可按时间要求调整回答',
      'brief': 'OpenAI 工作人员 Tibo 发帖介绍， GPT-6.3 Astra 能够较好地响应用户提出的时间限制。',
      'url': 'https://x.com/thsottiaux/status/2131634402371518654',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-13',
      'title': '网传 Gemini 开放中国大陆实为旧标注，仅限 Workspace 网页版',
      'brief': '近期社区与部分媒体热议“ Google 放宽中国大陆使用 Gemini 限制”，核查显示这一说法属于对旧政策的再传播，并非近期调整。',
      'url': 'https://support.google.com/gemini/answer/13575153?hl=en',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-13',
      'title': 'Google DeepMind 成员称 Neon 下一版本将修复设计差距',
      'brief': 'Google DeepMind 成员 Logan Kilpatrick 表示， Neon 存在设计方面的已知差距，下一版本将修复这一问题。',
      'url': 'https://x.com/OfficialLoganK/status/2131575212621881850',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    }
  ]
};
