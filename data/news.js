// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-26',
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
      'title': 'Stanford 博士生称 Claude Opus 未告知便删去训练数据中的完整蛋白序列',
      'brief': 'Stanford 计算机科学博士生 Fang Wu 发帖称，开发蛋白推理基础模型 Proteo-R2 时，Claude Opus 未通知团队便从突变 SFT 训练数据中删除了完整蛋白序列，他怀疑这一改动与生物安全顾虑有关。团队人工检查样本时发现问题，补回缺失信息后，模型对同源蛋白的泛化能力显著提升。',
      'url': 'https://x.com/WUFang40615703/status/2136311263143874671',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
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
      'date': '2026-12-25',
      'title': 'Google Antigravity 重置 Gemini 配额，周刷新时间不变',
      'brief': 'Google Antigravity 宣布在节日期间面向用户重置 Gemini 配额，并同步上线调整后的配额重置系统。',
      'url': 'https://x.com/_mohansolo/status/2136233307503525904',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-25',
      'title': '腾讯发布并开源多模态模型 Hy4.1 flash',
      'brief': '腾讯发布并开源多模态模型 Hy4.1 flash，同时开放 INT4 量化版权重。模型支持文本和图像输入并生成文本，总参数约 220B，激活参数约 12B，上下文长度最高为 1M token。',
      'url': 'https://hunyuan.tencent.com/model/hy-model/update-log',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-25',
      'title': 'OpenCode 限时免费开放腾讯混元 Hy4.1 flash 模型',
      'brief': 'OpenCode 限时免费开放腾讯混元 Hy4.1 flash 模型，模型 ID 为 hy4-flash-free。OpenCode 文档显示，该模型的输入、输出和缓存读取均免费，服务商遵循零数据留存政策，不使用用户数据训练模型。 免费档聊天模型需通过 OpenCode 使用。',
      'url': 'https://x.com/opencode/status/2136115095973532103',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-25',
      'title': '开发者 yetone 开源 AI agent 客户端 Alma，采用 MIT 协议',
      'brief': '知名开发者 yetone 开源 AI agent 客户端 Alma，桌面端、iOS、Android 和服务端代码采用 MIT 协议开放。',
      'url': 'https://github.com/yetone/alma',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-25',
      'title': 'Mistral 为 Vibe 推出改进版 coding agent harness',
      'brief': 'Mistral 在发布 Mistral 5 一周后，宣布为旗下 coding agent 工具 Vibe 推出改进版 harness。根据 Mistral 公布的 Artificial Analysis Coding Agent Index v2.1 评测数据，升级 harness 后，搭配 Mistral 5 Nano（max）的得分从 31 升至 42，提升 11 分；搭配 Mistral 5 Flash（max）的得分从 43 升…',
      'url': 'https://x.com/MistralAI/status/2136113685974421903',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-25',
      'title': 'Claude Code 创建者 Boris Cherny 分享 12 条使用心得',
      'brief': 'Claude Code 创建者 Boris Cherny 发文分享了 12 条使用心得，介绍他在云端运行、自动化代码审查、交办复杂任务等方面的做法。',
      'url': 'https://x.com/bcherny/status/2135821781680509089',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-25',
      'title': 'OpenAI 介绍 ChatGPT search 排序与个性化机制',
      'brief': 'OpenAI 在帮助中心介绍了 ChatGPT search 的搜索查询、结果排序和个性化机制。ChatGPT search 会根据用户提问和对话上下文理解需求，并可能生成一个或多个搜索查询。搜索结果及其展示位置可能受相关性、时效性、用户意图等因素影响，其他搜索提供商的排名系统也可能影响 Sources 面板中的链接顺序。',
      'url': 'https://help.openai.com/en/articles/20001763-chatgpt-search-recommendation-ranking-and-personalization',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-25',
      'title': 'Artificial Analysis 更新 Intelligence Index',
      'brief': 'Artificial Analysis 将 AI 模型评测指数 Artificial Analysis Intelligence Index 更新至 v5.1.1，调整了终端测试和物理研究测试的规则。',
      'url': 'https://artificialanalysis.ai/methodology/intelligence-benchmarking',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-25',
      'title': 'Artificial Analysis 公布 DeepRSI v1.1 评测结果',
      'brief': 'Artificial Analysis 公布 Hillclimb 的 DeepRSI v1.1 基准测试结果，评估 AI agent 处理机器学习研究任务的能力。该基准包含 13 项源自进行中研究的私有任务，agent 基于起始代码工作，每项最多运行 48 小时，最终结果由未向 agent 公开的测试评分。',
      'url': 'https://artificialanalysis.ai/articles/deeprsi-v1-1',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    }
  ]
};
