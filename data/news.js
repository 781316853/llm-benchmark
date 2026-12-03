// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每日 4 次)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-03',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '产品应用'
  ],
  'items': [
    {
      'date': '2026-12-03',
      'title': 'OpenAI 向 ChatGPT Plus 及欧洲用户开放 Dots',
      'brief': 'OpenAI 向全球 ChatGPT Plus 用户开放主动式助手 Dots ，首次覆盖欧洲经济区、英国和瑞士； Dots 现已覆盖 Pro 与全部 Business 套餐并在 Enterprise 默认启用，Plus 版由 GPT-6.2 Sol 驱动。',
      'url': 'https://openai.com/index/bringing-dots-to-more-people-in-chatgpt',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-03',
      'title': '谷歌将 Gemini Tasks 免费开放范围扩大至 190 个国家和地区',
      'brief': '谷歌将 Gemini 的任务功能 Tasks 向另外 184 个国家和地区免费开放，覆盖范围扩大至 190 个国家和地区。用户可以让 Gemini 在后台整理收件箱或跟踪机票和酒店价格。',
      'url': 'https://support.google.com/gemini/answer/17094507',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-03',
      'title': 'OpenAI Codex 额度重置已完成，Tibo 预告次日再重置',
      'brief': 'OpenAI Codex 团队成员 Tibo 12 月 2 日 中午表示， Codex 使用限额的重置传播耗时较长，目前已全部完成。他此前预告这次重置约在太平洋时间 下午 4 点 进行，并配文“We\'re so back”。',
      'url': 'https://x.com/thsottiaux/status/2127987172976529572',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-03',
      'title': 'Google 发布 Gemini 4 Live 对话与翻译模型',
      'brief': 'Google 推出实时对话模型 Gemini 4 Live 和语音翻译模型 Gemini 4 Live Translate 。',
      'url': 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-03',
      'title': '智谱上线GLM-5.4 API',
      'brief': '智谱 宣布 GLM-5.4 API正式上线 智谱开放平台 ， Vercel AI Gateway 、 OpenRouter 等平台同步提供。',
      'url': 'https://docs.bigmodel.cn/cn/guide/start/pricing',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-03',
      'title': 'Subquadratic 发布超长上下文推理模型 SubQ Savant',
      'brief': 'Subquadratic 发布 400 万 token 上下文推理模型 SubQ Savant ，现已以 early access 开放自助付费 API ，每百万输入、缓存输入和输出 token 分别收费 0.10、0.01 和 0.50 美元 。 Subquadratic 称，模型在 400 万 token 上下文下 RULER 得分 92.6% 、首 token 耗时 45 秒 ， DeepSWE 得分 66.4% ，并称其为首个将…',
      'url': 'https://subq.ai/introducing-subq-savant',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-03',
      'title': '蚂蚁百灵开源Ming-Image-0.2-Design-Layer模型',
      'brief': '蚂蚁百灵 以 MIT 许可证开源图像分层模型 Ming-Image-0.2-Design-Layer ，把平面图片转成可编辑的 RGBA 透明图层。',
      'url': 'https://modelscope.cn/models/inclusionAI/Ming-Image-0.2-Design-Layer',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-03',
      'title': 'Fish Audio 发布文字转语音模型 S3 Pro，支持 68 种语言',
      'brief': 'Fish Audio 发布文字转语音模型 S3 Pro ，已在官网、App 和 API 上线，价格为每百万 UTF-8 字节 15 美元 ，与 S2.1 Pro 持平。官方称其在 Artificial Analysis 发音稳健性评测排名 第一 ，在 Speech Arena 并列 第一 。',
      'url': 'https://docs.fish.audio/developer-guide/models-pricing/models/s3-pro',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-03',
      'title': 'ChatGPT 在美国推出电影及现场活动搜索',
      'brief': 'OpenAI 正在美国为 ChatGPT 逐步推出电影及现场活动搜索。用户可以查询电影场次、演唱会和体育赛事等信息，并跳转至票务网站购票。',
      'url': 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-03',
      'title': 'Anthropic 推出 Apple Watch 版 Claude 应用',
      'brief': 'Anthropic 推出 Apple Watch 版 Claude 应用，其 Claude 产品经理 Robert Bye 在 X 上发文介绍。',
      'url': 'https://support.claude.com/en/articles/18637277-use-claude-for-apple-watch',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-03',
      'title': '腾讯混元单日调用达 100 万亿 token，Hy4 flash 限免一个月',
      'brief': '腾讯 宣布， Hy4 和 Hy4 flash 的单日 token 调用量合计首次达到 100 万亿 ，创下混元模型的新纪录。',
      'url': 'https://x.com/TencentAI_News/status/2128107368093511899',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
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
      'title': '深度求索开源 DeepInfer 华为昇腾生产级推理代码',
      'brief': '深度求索 宣布开源 DeepInfer 在 华为昇腾 平台上的生产级推理代码，对核心算子、通信与内存管理、推理流程与任务调度等做了系统性优化。',
      'url': 'https://github.com/deepseek-ai/DeepInfer',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    }
  ]
};
