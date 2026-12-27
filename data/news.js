// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-27',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察',
    '前瞻与传闻',
    '行业动态'
  ],
  'items': [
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
    },
    {
      'date': '2026-12-26',
      'title': 'OpenAI 宣布圣诞假期两轮额度重置，第二次将于 27 日早 8 点前落地',
      'brief': 'OpenAI 宣布在圣诞假期分两轮重置使用额度。据 OpenAI 核心产品与平台负责人 Thibault Sottiaux（Tibo）在 X 平台披露，首轮重置已于太平洋标准时间 12 月 25 日下午 1 点（北京时间 12 月 26 日凌晨 5 点）前落地并基本生效，第二次额度重置最迟将于太平洋标准时间 12 月 26 日下午 4 点（北京时间 12 月 27 日早上 8 点）前生效。',
      'url': 'https://x.com/thsottiaux/status/2136547424890200433',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-26',
      'title': 'DeepSeek 为 Search API 新增图片搜索，支持以文搜图和以图搜图',
      'brief': 'DeepSeek 为 Search API 新增图片搜索，支持用文字查找图片，或使用图片搜索相似图片。以图搜图时，用户可附加文字描述，也可指定图片中的区域进行搜索；两种方式的结果均包含图片和文字。',
      'url': 'https://api-docs.deepseek.com/guides/search/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-26',
      'title': 'Google Antigravity 应用支持 30 种界面语言，包含简体和繁体中文',
      'brief': 'Google Antigravity 应用现支持 30 种界面语言，包括简体中文、繁体中文、日语、韩语等。桌面版启动时自动匹配系统语言，用户可在设置中随时切换，无需重启。',
      'url': 'https://x.com/antigravity/status/2136339492994711864',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-26',
      'title': '蚂蚁集团开源原生多模态模型 Ling-3.3-flash，混合线性架构且吞吐大涨',
      'brief': '蚂蚁集团发布并开源原生多模态模型 Ling-3.3-flash，采用 MIT 许可，权重已上线 Hugging Face 与 ModelScope，官方 API 将于近期推出。该模型支持文本、图像和视频输入并输出文本，上下文窗口达 1M token；公告总参数为 560B、激活参数 25B，模型卡架构表列为 564B 总参数。',
      'url': 'https://huggingface.co/inclusionAI/Ling-3.3-flash',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-26',
      'title': '阿里巴巴发布音乐生成模型 HappyShrimp 2.0，最长生成 10 分钟音乐',
      'brief': '阿里巴巴发布音乐生成模型 HappyShrimp 2.0，中文名快乐虾米。新版本支持人声模仿、参考音频创作和局部编辑，单次可生成最长 10 分钟的音乐。用户最多可上传 3 段参考音频，指定其中的旋律、人声、曲风等元素，也可用自然语言修改指定片段的歌词或旋律。',
      'url': 'https://mp.weixin.qq.com/s/tyDDVzk_0ERs4qQIkepGHQ',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-26',
      'title': 'Cognition 重置 Pro 和 Max 账户下 Devin 使用量',
      'brief': 'Cognition 重置了 Devin 的使用量，以庆祝圣诞节。此次重置覆盖 Pro 和 Max 账户下的所有 Devin。',
      'url': 'https://x.com/walden_yan/status/2136508017126568265',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-26',
      'title': '蚂蚁集团发布并开源终端 coding agent Ling-Harness',
      'brief': '蚂蚁集团发布并开源终端 coding agent Ling-Harness，面向需要运行数小时的编程任务。',
      'url': 'https://github.com/inclusionAI/Ling-Harness/releases/tag/v1.0.0',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-26',
      'title': '亚马逊向 Instinct 开放购物接入，与 Meta 和 OpenAI 谈判缓慢',
      'brief': '亚马逊近期打破对第三方 AI 购物 agent 的长期封堵，与个人 AI 助手 Instinct 在美国上线购物合作；据《金融时报》报道，亚马逊目前也正与 Meta 和 OpenAI 商谈接入，但谈判进展缓慢。',
      'url': 'https://www.ft.com/content/6489947b-c3c4-41b2-a175-f8d1b5427191',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-26',
      'title': '报道称开源 AI 支持者商讨在华盛顿组建联盟',
      'brief': '据 Semafor 报道，支持开源 AI 的研究人员、非营利组织和科技企业正讨论在华盛顿组建联盟，希望向新一届美国国会介绍开源 AI，反对部分立法并提出替代方案，同时制衡 Anthropic、OpenAI 等前沿 AI 公司的影响力。知情人士称，Hugging Face 首席执行官 Clément Delangue、Mozilla 等参与推动。',
      'url': 'https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-26',
      'title': '报道称 Anthropic、OpenAI 等与美政府共拟 AI 危险事件报告框架',
      'brief': '据 The Information 报道，Anthropic、OpenAI 等 AI 开发商正通过非营利行业组织 Frontier Model Forum，与特朗普政府共同制定危险事件报告框架，预计明年初推出。',
      'url': 'https://x.com/theinformation/status/2136537517784490347',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-26',
      'title': 'Musk 披露 SpaceX 3.6T 模型训练细节：22 万块 GB300',
      'brief': '继公布 3.6T 参数循环模型启动训练后，Elon Musk 进一步披露了 SpaceX 此次训练的工程细节。他表示，该模型采用 k=2 循环设置，在 22 万块 GB300 芯片上以最低 BF16 精度覆盖约 130T token，总计算量约 2.5×10²⁶ FLOP，依托自研 C/C++ 软件栈约 20 天即可完成；若沿用无法扩展至约 4.5 万块 GPU 以上的旧版 JAX 软件栈，同样训练将耗时超过 6 个月。',
      'url': 'https://x.com/elonmusk/status/2136508265571721228',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-26',
      'title': '报道称腾讯撤销优图实验室，混元进行了组织调整',
      'brief': '据澎湃新闻报道，腾讯撤销优图实验室，相关业务和团队将并入云与智慧产业事业群（CSIG）的云三等部门。腾讯回应称，大模型技术快速发展对 AI 研发效率和业务经营提出新要求， 此次调整旨在加强研究和产品协同 。优图实验室主要研究计算机视觉技术。',
      'url': 'https://www.thepaper.cn/newsDetail_forward_34778175',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    }
  ]
};
