// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-20',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察',
    '产品应用',
    '行业动态',
    '其他'
  ],
  'items': [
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
    },
    {
      'date': '2026-12-19',
      'title': 'Google 正式发布 Gemini Helium：输出更省，编码最快提速 2 倍',
      'brief': 'Google 发布了 Gemini Helium ，接替 Gemini 4 Hydrogen ，主打高频工作流、编码和并行 subagent 。官方称，它在部分测试中默认 high 档持平 Hydrogen 最高分，输出 token 少 40% 以上； xhigh 档编码速度最快达 2 倍 。',
      'url': 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-19',
      'title': 'OpenAI 发布 GPT-Live-1.2：支持全双工实时视频与 API 新特性',
      'brief': 'OpenAI 正式发布 GPT-Live-1.2 ，将全双工架构扩展至实时视频，可同时听、说和看。它已成为 ChatGPT 、 Codex 和 Dots 付费用户默认语音模型，手机端支持摄像头和屏幕共享，取代退役的 Advanced Voice ；Free 和 Go 用户默认用 Quip 版。',
      'url': 'https://openai.com/index/introducing-gpt-live-1-2/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-19',
      'title': 'Skydive 上线 Windows 并向 Plus 等部分订阅用户限免开放',
      'brief': 'OpenAI 宣布将 Skydive 带到 Windows 版 ChatGPT，并向 Windows 和 Mac 用户推出限时免费体验。 Plus 和 Business Standard 订阅用户在 1 月 2 日 前，每周可获赠最多 1 小时 独立免费额度，不占用原有套餐用量。 OpenAI 表示，这项体验活动正在推送。',
      'url': 'https://x.com/ChatGPT/status/2134029835479499198',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-19',
      'title': 'Meta 发布并开放 Muse Glimmer 1.5 模型权重',
      'brief': 'Meta 发布多模态模型 Muse Glimmer 1.5 ，并以 Apache 2.0 许可开放权重。',
      'url': 'https://research.meta.ai/blog/muse-glimmer-1-5',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-19',
      'title': 'PixVerse 推出视频生成模型 V7，探索连接 DeepSeek Harness',
      'brief': 'PixVerse 推出视频生成模型 PixVerse V7 ，称该模型速度更快、效率更高，对提示词的响应更加灵敏，能让创作者更好地控制视频生成过程。',
      'url': 'https://x.com/PixVerse/status/2133914126258995582',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-19',
      'title': 'General Reasoning 发布 Relic-Y2K 模型并开放权重，推出 ChatY2K',
      'brief': 'General Reasoning 发布了 Relic-Y2K-20B-Chat ，并开放模型权重。这款 20B 参数模型属于 Relic 系列，知识截止于 1999 年 12 月 31 日 ，可用于研究如何根据历史知识预测后来的科学发现和事件。用户可通过 ChatY2K 与模型对话，也可通过 GR API 调用，或从 Hugging Face 下载权重。模型预训练使用截止日期之前的文本，中间训练则使用经过筛选的现代模型合成数据。 Ge…',
      'url': 'https://x.com/GenReasoning/status/2133585368536465850',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-19',
      'title': '美团上线 LongCat-2.6-Flash-Preview 预览模型',
      'brief': '美团在 LongCat API 平台上线 LongCat-2.6-Flash-Preview 预览模型，并提供聊天入口。美团称，该模型具备旗舰级能力和较快的响应与推理速度，兼容 Claude Code 、 Codex 、 Hermes 等 agent 开发工具。',
      'url': 'https://longcat.ai/platform/docs/ChangeLog.html',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-19',
      'title': 'Google Antigravity 推出五项远程体验更新，支持跨电脑继续对话',
      'brief': 'Google Antigravity 正向个人 Google 账号推送五项远程更新。配对电脑在线时，用户可从应用侧边栏继续对话或新建会话。',
      'url': 'https://x.com/antigravity/status/2133725794681725145',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-19',
      'title': 'SpaceXSI 推出 Grok Build 安卓版',
      'brief': 'SpaceXSI 推出了 Grok Build 安卓版，用户可以通过手机启动持续运行的云端 agent ，或接续正在进行的任务。',
      'url': 'https://x.com/build/status/2133598724538744852',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-19',
      'title': 'Stencil 宣布被 fal 收购，上线 omp pass',
      'brief': 'Stencil 宣布被 fal 收购，并将继续开发旗下工具 omp 和 Tern 。',
      'url': 'https://pass.omp.sh/',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    }
  ]
};
