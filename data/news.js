// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-04',
  'retentionDays': 2,
  'types': [
    '要闻',
    '模型发布',
    '产品应用'
  ],
  'items': [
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
      'title': '抖音开放平台提供实验性 CLI，支持 Agent 授权调用创作与账号能力',
      'brief': '抖音开放平台 近日提供 douyin-open-cli ，将账号数据与创作能力接入第三方 AI 工具。用户通过 抖音 扫码授权后，可让工具调用作品投稿、评论互动、搜索和历史记录查询等接口，还可创建 AI 分身、修改人设，或上传自建 Agent 代码包并查询部署状态。',
      'url': 'https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/microapp/86028a46-aa98-44d8-96eb-7b6add11cbe9.html',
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
    },
    {
      'date': '2026-12-04',
      'title': 'BFL 发布 FLUX 3.1 Image 图像模型',
      'brief': 'Black Forest Labs 发布图像生成与编辑模型 FLUX 3.1 Image ，支持最高 4K 输出、最多 10 张 参考图、遮罩局部编辑和布局框。',
      'url': 'https://bfl.ai/blog/flux-3-1',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-04',
      'title': '微软发布语音识别模型 MAI Transcribe 2.5，开启公开预览',
      'brief': '微软 发布语音识别模型 MAI Transcribe 2.5 ，以公开预览形式通过 Microsoft Foundry 、 OpenRouter 和 Vercel 提供，定价为每小时音频 0.10 美元 。该模型支持 65 种语言 ，内置说话人区分和词级时间戳，单次请求最多支持 10000 个 偏置关键词，用于识别产品名、行业术语等专有词汇。',
      'url': 'https://microsoft.ai/news/mai-transcribe-2-5/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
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
    }
  ]
};
