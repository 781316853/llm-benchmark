// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-05',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察',
    '产品应用',
    '行业动态'
  ],
  'items': [
    {
      'date': '2026-12-05',
      'title': 'Anthropic 公开 pretraining loss，含两款未发布模型',
      'brief': 'Anthropic 联合创始人兼首席科学家 Jared Kaplan 公开公司 pretraining loss 曲线，回应 OpenAI 首席科学家 Jakub Pachocki 此前公布同类数据并提议以 loss 设限的做法。',
      'url': 'https://www.anthropic.com/research/measuring-capabilities-pacing-frontier',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-05',
      'title': '阿里通义千问开源 Qwen4-35B-A3B：激活参数仅 30 亿',
      'brief': '阿里千问 以 Apache 2.0 协议开源 Qwen4-35B-A3B ，权重已上架 Hugging Face 和 ModelScope 。',
      'url': 'https://huggingface.co/Qwen/Qwen4-35B-A3B',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-05',
      'title': 'Amazon 发布并开源 Chronos-3，可用自然语言引导预测',
      'brief': 'Amazon 发布并开源时间序列基础模型 Chronos-3 ，以 Apache 2.0 许可开放权重，提供从 Tiny 到 Large 的 五种尺寸 。',
      'url': 'https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-05',
      'title': 'MagicPath 推出设计模型 Juice-1',
      'brief': 'MagicPath 推出设计模型 Juice-1 ，称其经过训练，可以像设计师一样推理和工作。该模型有 270 亿 参数，可根据用户的目标和所在行业调整设计，并根据提示生成 HTML 页面。Schirano 称，在自有设计基准测试中， Juice-1 持续优于 Opus 、 Fable 、 Astra 和 Gemini 4 等模型。 Juice-1 可通过研究预览版应用和 API 使用，也可作为编码 agent 的插件，配合 ChatG…',
      'url': 'https://tryjuice.ai/manifesto',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-05',
      'title': 'Google 搜索全球推送 Gemini 4 Neon，订阅用户可用',
      'brief': 'Google 宣布， Gemini 4 Neon 正在全球范围内向 Google 搜索 的 AI Pro 和 Ultra 订阅用户推送。用户在 AI Mode 的模型下拉菜单中选择该模型，即可快速处理更复杂、细致或多步骤的问题。',
      'url': 'https://x.com/Google/status/2128672364518887798',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-05',
      'title': 'Claude Code 桌面应用更新，多项新功能上线',
      'brief': 'Anthropic 更新了 Claude Code 桌面应用，带来多项改进。付费订阅方案中，Claude 可为本地文件夹起草 CLAUDE.md 并在应用内编辑，本地会话里设置 /goal 后会出现卡片说明未达成的原因，运行中的 subagent 也能接收消息。',
      'url': 'https://x.com/ClaudeDevs/status/2128934718662172914',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-05',
      'title': 'Antigravity App v2.38 发布：上下文配额便捷显示',
      'brief': 'Google Antigravity 发布 App v2.38 更新，加入季节性的 Frost and Snow Dust 特效，持续至 2027 年 1 月 1 日 。',
      'url': 'https://antigravity.google/docs/changelog',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-05',
      'title': 'Gemini API 配额等级升级可立即生效，缓存命中率提升',
      'brief': 'Google DeepMind 成员 Logan Kilpatrick 发文称， Gemini API 的配额等级升级现已可立即生效，开发者无需等待就能继续扩大 Neon 等 Gemini 模型的调用量。',
      'url': 'https://x.com/OfficialLoganK/status/2128985771411673205',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-05',
      'title': 'SpaceXSI 面向开发者推出 Grok for Builders 计划',
      'brief': 'SpaceXSI 推出 Grok for Builders 计划，面向使用 Grok 进行开发的开发者和开源维护者。',
      'url': 'https://grok.com/builders',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-05',
      'title': '腾讯公开 Hy4 的 416 次数学推理轨迹并开源 HyProver',
      'brief': '腾讯 公开了开源模型 Hy4 在 52 道数学开放问题上的推理轨迹，共 416 次运行，含失败尝试，公开版本经过删改；并开源数学证明 agent 系统 HyProver ，称其接入 Hy4 后额外解决了 13 道问题。',
      'url': 'https://huggingface.co/tencent/Hy4/tree/main',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-05',
      'title': '阶跃星辰发起 StepThesis 科研助力计划，面向科研人员开放申请',
      'brief': '阶跃星辰 正式发起阶跃科研助力计划（ StepThesis ），即日起开放申请。',
      'url': 'https://platform.stepfun.com/stepthesis',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-05',
      'title': '《华尔街日报》曝 OpenAI 第四季度营收落后内部目标',
      'brief': '《华尔街日报》 援引知情人士消息称， OpenAI 第四季度营收未能跟上内部目标，截至 11 月底 的年化营收指标约为 500 亿美元 ，与两个月前大致持平。',
      'url': 'https://www.wsj.com/tech/ai/anthropic-ipo-openai-funding-a98add56',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-04',
      'title': 'MiniMax 发布旗舰模型 M4：2.74T 参数',
      'brief': 'MiniMax 发布旗舰模型 M4 ，已上线 MiniMax API、M Plan 和 MiniMax Code。官方介绍， M4 是原生多模态 MoE 模型，总参数 2.74 万亿 ，每个 token 激活 660 亿 ，支持 100 万 token 上下文；深度思考不可关闭，可通过 effort 调节五档深度。',
      'url': 'https://mp.weixin.qq.com/s/W7QO62j4ltKKipv5VIgD9w',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-04',
      'title': 'Google Antigravity 向香港和澳门开放',
      'brief': 'Google Antigravity 现已向 香港 和 澳门 开放， Google Antigravity 在官方文档的支持地区名单中加入了这两个地区。',
      'url': 'https://antigravity.google/docs/faq',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-04',
      'title': 'TRAE 独家上线匿名模型 Kuka-T，全部用户限免两周',
      'brief': 'TRAE 宣布，匿名模型 Kuka-T 独家上线 TRAE 中国版。',
      'url': 'https://mp.weixin.qq.com/s/ulzv3V4s3beInUaRj1eZ_A',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-04',
      'title': 'PaddleOCR 发布 VL-1.8 模型，新增支持 8 种少数民族文字',
      'brief': 'PaddleOCR 发布文档解析模型 PaddleOCR-VL-1.8 ，已在 百度千帆 、 PaddleOCR 官网 及开源社区上线。',
      'url': 'https://mp.weixin.qq.com/s/XWTqe6OM2BylOjAo6--HcA',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-04',
      'title': 'OpenBMB 发布并开源 MiniCPM5-15B-A2.5B',
      'brief': 'OpenBMB 发布并按 Apache-2.0 协议开源面向端侧智能体的稀疏 MoE 模型 MiniCPM5-15B-A2.5B 。',
      'url': 'https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-04',
      'title': 'Google 发布开放医疗模型 MedGemma 2，手机可完全离线运行',
      'brief': 'Google 发布基于 Gemma 4 的开放医疗多模态模型 MedGemma 2 ，已在 Hugging Face、Ollama、Google AI Edge Gallery 和 Gemini 平台等渠道提供。',
      'url': 'https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    }
  ]
};
