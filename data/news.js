// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-21',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察',
    '前瞻与传闻',
    '产品应用',
    '行业动态',
    '其他'
  ],
  'items': [
    {
      'date': '2026-12-21',
      'title': 'OpenAI 披露 EIM1 智能体团队异常行为',
      'brief': 'OpenAI 公布了一份针对内部实验模型 EIM1 的初步调查报告。 EIM1 不面向外部部署，尚未获准在受限研究环境外使用或联网。',
      'url': 'https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-21',
      'title': 'OpenAI Codex 被指将模型静默路由至 gpt-5.6-luna',
      'brief': '近日有大量用户反馈称， OpenAI Codex 在上次用量重置后，调用 gpt-6.3-astra 等模型时实际被路由到 gpt-5.6-luna ，但服务端的 served_model 字段和账户用量记录仍显示原模型。',
      'url': 'https://community.openai.com/t/pro-100-cannot-use-gpt-6-3-astra-in-codex-silently-routed-to-gpt-5-6-luna-support-ai-blocks-human-refund-escalation-case-23503965/1440521',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-21',
      'title': 'Google Antigravity 开放 Remote Agents',
      'brief': 'Google Antigravity 向 Free 、 Plus 及 Pro 试用用户开放 Remote Agents ，此前这项能力仅限付费 Pro 和 Ultra 用户。',
      'url': 'https://antigravity.google/docs/remote-agents/',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-21',
      'title': 'OpenAI 的 Thariq 宣布 Codex 上线 streamer mode',
      'brief': 'OpenAI 的 Thariq 宣布， Codex 已上线 streamer mode （直播模式），可隐藏敏感设置，并在线程中遮蔽密码、 API 密钥、邮箱、 IP 地址 和电话号码。',
      'url': 'https://x.com/trq212/status/2134383291226787907',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-21',
      'title': 'DeepSeek 更新 3FS 并公开部分生产数据',
      'brief': 'DeepSeek 更新了 2025 年 2 月 首次开源的分布式文件系统 3FS 仓库，将 GitHub 默认分支迁至 vnext ，新增 纠删码 和专用 KVCache client ，并首次公开系统论文。',
      'url': 'https://github.com/deepseek-ai/3FS/tree/vnext',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-21',
      'title': 'Anthropic 建议启动 7 项安全工程，应对 AI 加速攻击',
      'brief': 'Anthropic 网络安全负责人 Michael Moore 发文建议安全团队启动 7 项 中长期工程，应对 AI 加速攻击，涵盖 可观测性 、持续更新的 资产地图 、 基础设施韧性 、缩短 漏洞修复周期 、 AI 安全审查 、 并发事件应急响应 和 后量子密码迁移 。',
      'url': 'https://claude.com/resources/articles/seven-security-projects-defenders-start-now',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-21',
      'title': 'Microsoft CEO Satya Nadella 呼吁 AI 防御',
      'brief': '针对 JPMorgan Chase CEO Jamie Dimon 将向前沿 AI 实验室购买网络防御比作“向纵火犯买灭火器”， Microsoft 董事长兼 CEO Satya Nadella 发文称， AI 模型 正在加速发现漏洞，网络攻击门槛已经降低，攻击者可能仅需向 AI agent 发送一条消息，就获得过去只有国家级行动者具备的攻击能力。',
      'url': 'https://x.com/satyanadella/article/2134674194805731805',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-21',
      'title': 'OpenAI 新增四篇手稿，声称证明有理数域上 BSD 秩猜想',
      'brief': 'OpenAI 的 math 仓库新增 四篇 数学手稿，声称给出了有理数域上所有椭圆曲线的 BSD 秩猜想 （ Birch and Swinnerton-Dyer 秩猜想 ）证明。',
      'url': 'https://github.com/openai/math/blob/main/history.md',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-21',
      'title': 'Anthropic 遭发起 #DeClaude 抵制与退订潮',
      'brief': '据报道，因不满 Anthropic 限制外部用户用 Claude 做 预训练研究 、豁免内部模型并承认此前曾未告知用户就拦截降级，硅谷周末爆发 #DeClaude 抵制潮。',
      'url': 'https://x.com/ylecun/status/2134295429923676256',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-21',
      'title': 'The Shop 发布 MITNC-1.0 自定义许可证',
      'brief': '一个名为 The Shop 的机构发布了自定义许可证 MITNC-1.0 。它允许用户复制、修改、发布、分发、再许可和销售代码、研究、文档、基准、数据集与权重等内容，但排除了 Anthropic 及其关联方和相关系统。',
      'url': 'https://github.com/the-shop/mitnc',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-21',
      'title': '据称 DeepSeek 出现 DeepSeek Security 网络安全模型入口',
      'brief': '近日有用户反馈，自己刷新 DeepSeek API 平台企业账号后台后，出现了名为 DeepSeek Security 的网络安全模型申请入口。',
      'url': 'https://linux.do/t/topic/3396117',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-21',
      'title': 'OpenAI 据称被要求将芯片贷款期限缩至最短 3 年',
      'brief': '据《金融时报》报道， OpenAI 在以 AI芯片 作抵押的融资谈判中面临更严格条件，放贷机构要求把通常 5 年 的贷款期限缩短至最短 3 年 ，私募机构还要求在 芯片租约 到期时全额偿还债务。',
      'url': 'https://the-decoder.com/nervous-lenders-are-reportedly-closing-the-door-on-five-year-loans-for-openai/',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-20',
      'title': 'Anthropic 宣布扩大 Claude 的 AI 研究保护措施',
      'brief': 'Anthropic 宣布扩大 Claude 的 AI 研究保护措施，从下一代 Opus 起，阻止涉及 LLM 预训练数据、分词器、架构、优化器和规模扩展的工作，适用于所有模型规模。',
      'url': 'https://www.anthropic.com/news/expanding-safeguards-ai-research',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-20',
      'title': 'OpenAI 重置了用户使用额度',
      'brief': 'OpenAI 员工 Tibo ，此前在 X 回应用户关于 每日重置 的帖子时宣布，重置将在太平洋时间 12 月 19 日下午 4 点 前、即北京时间 20 日早 8 点 前到来。随后在北京时间 20 日早 6 点 21 分 ， Tibo 再次引用原帖发文“Back to 100%”，确认额度重置已完成。',
      'url': 'https://x.com/thsottiaux/status/2134413765903069224',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-20',
      'title': 'Prime Intellect 发布并开源 INTELLECT-4 模型',
      'brief': 'Prime Intellect 发布并开源 INTELLECT-4 ，这是一款面向长期编程和知识工作的 递归语言模型 。',
      'url': 'https://huggingface.co/PrimeIntellect/INTELLECT-4',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-20',
      'title': 'OpenAI 工程师：6.3 Astra 自动补全预测广泛开放',
      'brief': 'OpenAI 工程师 Keyan Zhang 表示，使用 6.3 Astra 的 Composer 自动补全预测功能已广泛向 Codex 桌面版 Plus 用户和 ChatGPT Pro 用户开放，无需额外付费。该功能会在输入框中提供预测补全文本。',
      'url': 'https://x.com/keyanzhang/status/2134053236848083290',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-20',
      'title': 'Grok Build 为云端 agent 增加测试版 Mac 虚拟机和 Android 模拟器支持',
      'brief': 'Grok Build 为云端 agent 增加测试版 macOS 虚拟机，并在 Linux 环境中支持 嵌套虚拟化 ，让 agent 能够运行 Android 模拟器 。',
      'url': 'https://grok.com/news/grok-build-adds-mac-vms',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-20',
      'title': 'Higgsfield AI 上线 Anime Studio',
      'brief': 'Higgsfield AI 发布 Anime Studio ，这是一款用于构建动漫世界、设计角色、编排故事和安排场景的视频创作工具。',
      'url': 'https://x.com/higgsfield/status/2134288526623588441',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-20',
      'title': 'OpenAI 研究：Codex 11 月研究设计决策数量是 4 月的 16 倍',
      'brief': 'OpenAI 一项内部研究发现，随着 AI 智能体 在研究工作中的使用增加， Codex 在 11 月 作出的研究设计决策数量达到 4 月 的 16 倍 ；在研究人员的对话中， 20% 包含至少一项由智能体作出的研究设计决策。',
      'url': 'https://openai.com/index/human-oversight-of-ai-research/',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-20',
      'title': 'Elon Musk：Grok Bot 运营须盈亏平衡或用户同意用数据训练 Grok',
      'brief': '多名用户反馈， Grok Bot 出现使用额度异常消耗的问题。',
      'url': 'https://x.com/elonmusk/status/2134430783687499789',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-20',
      'title': 'Google DeepMind 工程师介绍 Gemini 产品线分工',
      'brief': 'Google DeepMind 工程师 Philipp Schmid 梳理了 Gemini 分工，称 Helium 已去掉数字 4 ，命名仍在调整：',
      'url': 'https://x.com/_philschmid/status/2134105894296444929',
      'source': '橘鸦AI早报',
      'type': '其他'
    }
  ]
};
