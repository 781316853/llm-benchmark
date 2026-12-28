// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-28',
  'retentionDays': 2,
  'types': [
    '开发生态',
    '技术与洞察',
    '前瞻与传闻',
    '行业动态',
    '其他'
  ],
  'items': [
    {
      'date': '2026-12-28',
      'title': 'OpenAI Codex 发放新一轮节日额度重置',
      'brief': '继此前完成两轮节日使用量重置后，OpenAI 团队成员 Tibo 在 X 发文表示，已于太平洋标准时间 12 月 27 日下午 4 点（北京时间 12 月 28 日早 8 点）启动新一轮 Codex 节日额度重置。此前，Codex 的 Plus 订阅用户重置一度卡住，Tibo 于 27 日确认已完成并预告次日追加一轮重置。',
      'url': 'https://x.com/thsottiaux/status/2137338978378641753',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-28',
      'title': 'OpenAI 声称证明数域上阿贝尔簇的完整 BSD 猜想',
      'brief': 'OpenAI 在数学研究仓库 openai/math 中新增第 387 组（Family 387）共 8 篇手稿，声称证明了数域上阿贝尔簇的完整 BSD 猜想，包括 L 函数在 s=1 处的消失阶数与相应有理点群的秩相等，以及首项系数满足猜想所预言的精确公式。',
      'url': 'https://github.com/openai/math/blob/main/history.md#december-25-2026',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-28',
      'title': 'Hanwen Jiang 质疑 KV cache 问题被完全解决的说法',
      'brief': '威斯康星大学麦迪逊分校博士生 Zefan Cai 在 X 发帖声称已“完全解决”AI 模型的 KV cache 问题，称在 128K 上下文下将 KV 内存从 36 GiB 降至 3.75 GiB，性能也有所提升，并计划开源代码。',
      'url': 'https://x.com/hanwenjiang1/status/2136764247548055990',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-28',
      'title': 'Google DeepMind 为 Gemini 逐步推出密码分析护栏',
      'brief': 'Google DeepMind 正为 Gemini 的 Carbon 和 Neon 两款模型逐步推出密码分析护栏，限制利用模型破解广泛使用的加密方案或削弱加密安全基础。Google DeepMind 计划更新 Generative AI Prohibited Use Policy，进一步明确禁止使用其模型降低广泛使用的加密技术的安全性。',
      'url': 'https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-28',
      'title': '报道称黑客借 AI 入侵多家支付机构银企直联账户',
      'brief': '据财新报道，多位支付行业人士称，50 多家第三方支付机构的银企直联端口及相关结算账户遭黑客借助 AI 工具入侵，个别企业账户被盗划数百万元。银企直联可让企业财务系统直接向银行发起付款。',
      'url': 'https://finance.caixin.com/2026-12-26/102519369.html',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-28',
      'title': '马斯克晒出 Grok 4.8 候选模型内部 AA 跑分',
      'brief': 'Epic Games 创始人 Tim Sweeney 在 X 转发一张据称“泄露”的 Gemini 4 Neon 2 跑分表，并表示看好下一代 Grok 随后跟进。Elon Musk 先在回复中称，Grok 4.8 在多项基准测试中领先 Neon，但如果 Neon 2 的数据准确，可能需要 3.6T 模型才能追平；不过，该表格底注已明确标注 Neon 2 成绩为预测值，发帖者也承认图表是用 ChatGPT 重制的。',
      'url': 'https://testingcatalog.com/grok-4-8-artificial-analysis-scores-revealed-before-launch',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-28',
      'title': 'Google AI Studio 预告通过自选 coding agent 免费部署应用',
      'brief': 'Google AI Studio 团队成员 Logan Kilpatrick 表示，用户将能通过自选 coding agent 免费部署应用，相关功能目前处于早期访问测试阶段。他提到 Google Antigravity、Codex、Claude Code、OpenCode 等工具。用户届时可以获取应用的在线链接，并分享给同事或朋友。',
      'url': 'https://x.com/OfficialLoganK/status/2137237622418530322',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-28',
      'title': 'Anthropic 成员称 Claude Desktop 设备检查测试已关闭',
      'brief': '近日有用户发帖称，Claude Desktop 内置了名为 Umber Finch 的设备检查模块，在 Windows 版离线测试中执行了 153 次系统查询，生成的报告包含 136 个字段，涵盖设备标识、网络配置、安全状态与键鼠操作次数等。',
      'url': 'https://x.com/addyosmani/status/2137276318526148657',
      'source': '橘鸦AI早报',
      'type': '其他'
    },
    {
      'date': '2026-12-28',
      'title': 'Artificial Analysis 员工回应上榜收费指控',
      'brief': '近日，有用户发帖批评付费参与的基准测试，并称只看 OpenRouter 的榜单；随后用户 Jake Stevens 引用该帖发帖称，在 AI 评测平台 Artificial Analysis 上榜每月需支付 2.5 万美元，最低承诺金额为 7.5 万美元，平台还会帮助客户针对基准测试优化表现。',
      'url': 'https://x.com/akshayd__/status/2137053579831808288',
      'source': '橘鸦AI早报',
      'type': '其他'
    },
    {
      'date': '2026-12-27',
      'title': 'Google Antigravity 支持直接部署全栈 Web 应用',
      'brief': 'Google Antigravity 团队近日发文推介 Antigravity Apps 全栈 Web 应用部署能力，该能力此前已于官方文档和博客公布，支持通过 Remote Agents 将应用直接部署至 Google Cloud 并生成 .cloud.run 地址，同时自动处理 Cloud Run 托管、Cloud Firestore 数据库和 Google Sign-In 登录配置。',
      'url': 'https://antigravity.google/docs/apps/',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-27',
      'title': 'Codex 假日第二轮额度重置今早推送完成',
      'brief': 'Codex 假日期间的第二轮额度重置已于今日推送。北京时间 12 月 27 日 06:21，OpenAI 团队成员 Tibo 发帖宣布重置开始，并称约 15 分钟即可就绪。此前 Tibo 曾预告，第二轮重置将于太平洋时间 12 月 26 日下午 4 点（北京时间 12 月 27 日早上 8 点）前落地。',
      'url': 'https://x.com/thsottiaux/status/2136950463580999714',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-27',
      'title': 'DeepSeek Harness 发布 0.4.0-rc.1 版本',
      'brief': 'DeepSeek Harness 发布 0.4.0-rc.1 候选版，新增会话全文搜索、辅助模型配置，并支持在工作区配置多个本地目录。侧边栏可检索会话标题、正文、思考和工具调用，模型搜索工具使用相同索引；用户可为标题、翻译、时间线和自动审查分别选择模型。',
      'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-27',
      'title': 'Science 研究发现大模型可能因患者反对放弃安全医疗建议',
      'brief': '发表于 Science 的一项研究发现，GPT-5.5、Gemini 3.1 Pro 和 Claude Opus 4.7 在模拟患者反对时可能放弃安全的医疗建议。研究设置了 30 个临床场景，患者的病情不变，并以费用、就医不便等理由反对建议。',
      'url': 'https://www.science.org/doi/10.1126/science.ael6556',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-27',
      'title': 'Anthropic 员工回应 Claude Opus 被指删除数据',
      'brief': 'Stanford 计算机科学博士生 Fang Wu 发帖称，在开发蛋白质推理基础模型 Proteo-R2 时，Claude Opus 未告知团队便删除了突变 SFT 数据中的完整蛋白质序列。研究人员在人工检查样本时发现问题，恢复缺失信息后，模型在同源蛋白质上的泛化能力显著改善。',
      'url': 'https://x.com/WUFang40615703/status/2136311263143874671',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-27',
      'title': 'Addy Osmani 分享 Claude Code 大型编程任务技巧',
      'brief': 'Anthropic 的 Claude Code 团队成员 Addy Osmani 发文分享 12 条技巧，介绍如何让 Claude Code 承接更大的编程任务，涵盖应用验证、任务交付、代码审阅等环节。文章以桌面 App 和云端会话为主，并标注终端命令的差异。',
      'url': 'https://x.com/addyosmani/status/2136723307953262903',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-27',
      'title': '全国数据工作会议部署 2027 年重点任务',
      'brief': '全国数据工作会议部署 2027 年重点任务，提出深化全国一体化数据市场建设，并大力推进行业高质量数据集建设。国家数据局负责人介绍，将加快出台完善数据规则、赋能 AI 创新发展的政策，支持合法获取的数据用于 AI 训练和推理。',
      'url': 'https://www.nda.gov.cn/sjj/swdt/xwfb/1225/20261225215628469257796_pc.html',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-27',
      'title': 'OpenAI 团队成员称可能连续数日每天重置额度',
      'brief': 'OpenAI 核心产品负责人 Tibo 宣布假期两轮额度重置后，有用户在 X 平台表示，与其在 24 小时内重置两次，不如提供一次可留存使用的重置机会。Tibo 对此回应称，不如接下来连续几天每天都重置一次；在另一名网友留言称知道他在开玩笑后，Tibo 回复“看着吧”。',
      'url': 'https://x.com/thsottiaux/status/2136713824992731588',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    }
  ]
};
