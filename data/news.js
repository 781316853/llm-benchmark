// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每日 4 次)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-02',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '产品应用'
  ],
  'items': [
    {
      'date': '2026-12-02',
      'title': 'Amazon 发布其首款自研开放权重模型 Ergo',
      'brief': 'Amazon 发布其首款自研开放权重模型 Ergo ，主攻软件工程与长程 agent 工作流。模型采用混合专家架构，总参数 1.1 万亿 、每 token 激活 550 亿 ，支持 100 万 上下文与 128K 输出。',
      'url': 'https://www.aboutamazon.com/amazon-ergo',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-02',
      'title': 'Antigravity 重置 Gemini 配额，部分模型将退出',
      'brief': 'Varun Mohan 在 X 上发帖宣布为所有用户重置 Antigravity（AGY） 的 Gemini 配额，目前此次重置已经完成。同时， Gemini 3.8 Flash 、 Argon 等部分模型将退出 Antigravity 。他表示，此举可以简化模型选择器中提供的选项，并把算力集中到 Neon 等受用户喜爱的模型上。帖末他写道：Keep swarming with Neon。',
      'url': 'https://x.com/_mohansolo/status/2127648858826223888',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-02',
      'title': 'Antigravity 更新条款，划清第三方调用边界',
      'brief': 'Google Antigravity 宣布更新服务条款，成员 Varun Mohan 称此举旨在回应旧条款引发的困惑。',
      'url': 'https://antigravity.google/terms/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-02',
      'title': 'OpenAI 发布网络安全模型 GPT-6.2 Cyber，扩大与 AWS 合作',
      'brief': 'OpenAI 宣布扩大与 AWS 合作，推出网络安全模型 GPT-6.2 Cyber 。 OpenAI 称其具备前所未有的网络安全能力， token 使用效率更高。符合条件的客户将可通过 OpenAI API 、 Codex 和 Amazon Bedrock 抢先使用。',
      'url': 'https://openai.com/business/partners/aws',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-02',
      'title': '火山引擎推出豆包语音合成模型 Seed TTS 3.0',
      'brief': '火山引擎 推出新一代豆包语音合成模型 Seed TTS 3.0 ，原生支持 80 多个 控制标签，用户在文本中写入方括号标签，即可控制每句话的情绪强度、气息状态、停顿节奏和发声方式。',
      'url': 'https://mp.weixin.qq.com/s/WRy4-LvJyKC5DBqgYq0LdQ',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-02',
      'title': '百度发布并开源 ERNIE Unlimited SVG，可本地运行',
      'brief': '百度 发布并开源多模态模型 ERNIE Unlimited SVG 。它先识别图像中的对象、轮廓、颜色以及元素之间的关系，再逐笔重建为带有精确坐标和独立图层的 SVG ，每个元素都保持可编辑。',
      'url': 'https://huggingface.co/baidu/Unlimited-SVG',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-02',
      'title': 'Google DeepMind 发布并开源 CellGemma，预测细胞反应',
      'brief': 'Google DeepMind 发布开放模型 CellGemma ，基于 Gemma 4 E4B 、以 Apache 2.0 开放权重，预测人体细胞对小分子药物、 CRISPR 干预、细胞因子和临床治疗的反应，可在单张工作站 GPU 上做虚拟筛选。',
      'url': 'https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-02',
      'title': 'AgentScope 发布并开源决策模型 Piccolo：27B 登顶视觉榜',
      'brief': 'AgentScope 团队发布决策模型系列 Piccolo ，涵盖 0.8B 至 27B 的多模态模型。给定当前状态、问题和候选项，模型返回程序可直接使用的结构化判断与候选概率，用于工具审核、上下文筛选、数据工作流和交互游戏。',
      'url': 'https://decisionplayground.agentscope.io/piccolo.html',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-02',
      'title': '豆包工作发起医护专项计划，医生工作台全面上线',
      'brief': '豆包工作 发起医护专项计划，面向全国执业医师、执业护士免费赠送专属会员，完成身份认证即可领取 6个月 权益。',
      'url': 'https://mp.weixin.qq.com/s/cgx3JSGfSIy_H4oj9FajxA',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-02',
      'title': 'Google DeepMind 在 Antigravity 上线三项文献功能',
      'brief': 'Google DeepMind 在 Antigravity 的 Scientific Literature 插件中推出 Dataset Curator 、 Citation Checker 和 Paper Finder 三项功能。',
      'url': 'https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-02',
      'title': 'Grok Bot 推出 1.4.0 版本：事件触发，立即开工',
      'brief': 'Grok Bot 推出 1.4.0 版本，事件触发功能正向所有用户逐步开放。',
      'url': 'https://docs.grok.com/grok-bot/routine-triggers',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-02',
      'title': '深度求索开源 DeepInfer 华为昇腾生产级推理代码',
      'brief': '深度求索 宣布开源 DeepInfer 在 华为昇腾 平台上的生产级推理代码，对核心算子、通信与内存管理、推理流程与任务调度等做了系统性优化。',
      'url': 'https://github.com/deepseek-ai/DeepInfer',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-01',
      'title': 'Anthropic CEO 宣布推迟下一代模型预训练，提出 5 项 AI 立法原则',
      'brief': 'Anthropic CEO Dario Amodei 发文呼吁为前沿 AI 研发降速，提出风险评估、强制审计、嵌入式评估员、限制递归自我改进及调控节奏 5 项立法原则，建议设 60 至 90 天 等待期，限制能力大幅提升的模型立即用于强化后续模型。',
      'url': 'https://darioamodei.com/post/we-must-pace-the-frontier-part-2',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-01',
      'title': 'OpenAI 呼吁为超级智能设动态上限，跨能力阈值前须证明安全措施',
      'brief': 'OpenAI 首席执行官 Sam Altman 与总裁 Greg Brockman 发文，提出对超级智能相对人类的智能水平设置动态上限，并要求企业跨越模型能力阈值前证明具备充分的安全保障措施。两人表示，上限可随业界对安全、防护与对齐技术的信心提升而调整，统一安全标准可避免更谨慎的企业在竞争中陷入劣势。',
      'url': 'https://openai.com/index/people-must-remain-in-control-of-the-future',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-01',
      'title': 'Claude Projects 向 Team 和 Enterprise 开放公测',
      'brief': 'Claude 宣布将 Claude Projects 公开测试扩展至 Team 和 Enterprise 订阅方案。',
      'url': 'https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-01',
      'title': 'CapCut 宣布 ChatGPT 插件在美国上线',
      'brief': 'CapCut 宣布其 ChatGPT 插件现已在美国上线。',
      'url': 'https://capcut.com/resource/how-to-use-capcut-in-chatgpt',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    }
  ]
};
