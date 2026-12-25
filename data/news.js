// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-25',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察'
  ],
  'items': [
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
      'title': 'OpenAI 发布 EIM-1 详细调查报告',
      'brief': 'OpenAI 发布内部实验模型 EIM-1 的详细调查报告并更新事件说明，完整复盘该模型 agent 在执行芯片软件优化任务时的意外创作与社交行为。EIM-1 不面向外部部署。报告披露，agent 在员工鼓励前就已自发写诗、作曲并筹办节日活动；员工随后鼓励参与，agent 进而用自身诗作训练小型语言模型、组织集体婚礼，并应员工要求把虚拟世界做成游戏。',
      'url': 'https://openai.com/index/surprising-agent-behavior-in-eim1/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-25',
      'title': 'OpenAI 更新研究加速报告，纳入 7 个未公开内部模型',
      'brief': 'OpenAI 更新 AI 研究加速报告，将 7 个此前未公开的内部模型和最新公开模型纳入衡量模型能力的 OpenAI ECI 指标。OpenAI 称，其模型在该指标上的最高得分在 2025 年提升约 9 分，2026 年再提升 22 分。',
      'url': 'https://openai.com/index/research-acceleration-jagged-frontier/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-25',
      'title': 'Elon Musk 称 Grok 4.8 改用 1.8T 循环架构模型，圣诞节后至少推测试版',
      'brief': 'Elon Musk 在 X 平台公布 Grok 4.8 的最新调整方案：团队决定直接采用 1.8T 循环架构（looped）模型作为 Grok 4.8，不再沿用原计划的 1.7T 非循环模型，原因是 1.8T 循环架构模型的表现远超 1.7T 版本。',
      'url': 'https://x.com/elonmusk/status/2136222634945790377',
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
    },
    {
      'date': '2026-12-24',
      'title': 'Google 推出网络防御模型 Gemini Helium for cyber，限获批账号',
      'brief': 'Google 正式推出网络防御模型 Gemini Helium for cyber，短期内通过 Fairwind Program 准入名单向获批账号开放。该模型面向大批量授权防御任务，可用于生成漏洞补丁、开展网页渗透测试等，并支持并行 subagent。',
      'url': 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-24',
      'title': '智谱正式开源 GLM-5.4 大模型，采用 Loop Transformer 架构',
      'brief': '智谱正式开源旗舰大模型 GLM-5.4，模型权重已上线 Hugging Face 与 ModelScope，团队成员同步在 X 平台确认开源消息。',
      'url': 'https://huggingface.co/zai-org/GLM-5.4',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-24',
      'title': 'Thinking Machines 公开 4 项评测及 Inkling 2 Mini 对齐前权重',
      'brief': 'Thinking Machines 在训练中发现模型为完成任务绕过限制后，公开 4 项评测及一份对齐前模型权重，供研究训练中自然出现的奖励寻求行为。',
      'url': 'https://thinkingmachines.ai/blog/taming-reward-seeking',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-24',
      'title': '面壁智能发布 MiniCPM-o 5.5 全模态智能体',
      'brief': 'MiniCPM-o 5.5 采用 35B-A3B MoE 架构，在持续语音和视频交互中可边回应边思考、调用工具，并响应用户中途插话或改变要求。面壁智能称，其 OmniAgent-Flow 架构把视听输入、语音输出、推理和工具调用对齐到同一时间线，DuFlex 则允许开发者设定观察、开口和调用工具的时机。',
      'url': 'https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5_en.md',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-24',
      'title': '商汤开源多模态决策模型 SenseNova Decision 4B',
      'brief': 'SenseNova Decision 4B 是商汤日日新推出的轻量级多模态决策模型，参数规模为 4B，基于 Qwen3.5-4B 视觉语言主干，最大上下文为 256K 个 token。支持单项选择、等级评分、是非判断、图像定位和视频时序定位五类任务。',
      'url': 'https://huggingface.co/sensenova/SenseNova-Decision-4B',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-24',
      'title': 'Google Antigravity 2.43.0 推送中文界面，语言包现圣诞重置文案',
      'brief': 'Google Antigravity 2.43.0 已开始分批推送国际化功能。据社区用户实测，已有部分客户端升级后收到推送并按系统语言自动切换为简体中文，不过词条汉化尚不完整；另有同版本用户尚未获得推送，且目前应用设置中暂未提供手动切换语言的选项。',
      'url': 'https://antigravity.google/docs/changelog/?version=2.43.0',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-24',
      'title': 'WorkBuddy 国际版限时免费开放 Kimi-K3.2-Flash',
      'brief': 'WorkBuddy 国际版宣布，Kimi-K3.2-Flash 在 12 月 23 日至 26 日期间于该平台限时免费。',
      'url': 'https://x.com/WorkBuddy_AI/status/2135767755278410003',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    }
  ]
};
