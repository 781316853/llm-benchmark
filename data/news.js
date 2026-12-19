// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-19',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布'
  ],
  'items': [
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
    },
    {
      'date': '2026-12-19',
      'title': 'Vercel 调整 Token Pass 订阅，新增每月 5 美元和 20 美元两档',
      'brief': 'Vercel 的 Token Pass 现面向 Hobby 和 Pro 用户提供两档按团队订阅的方案。基础版每月 5 美元 ，提供最高 100 美元 的模型用量，每个 5 小时 窗口最多使用月度额度的 20% ；Plus 版每月 20 美元 ，提供最高 200 美元 的月度用量，不设 5 小时 上限。',
      'url': 'https://vercel.com/changelog/token-pass-now-starts-at-5-for-up-to-100-in-tokens',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-19',
      'title': 'Anthropic 推出自托管 Claude Managed Agents，面向符合条件的机构私测',
      'brief': 'Anthropic 推出自托管的 Claude Managed Agents ，支持机构在自己的云环境或本地数据中心运行自主 agent 。',
      'url': 'https://x.com/ClaudeDevs/status/2134007389573517371',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-18',
      'title': 'Anthropic 公开 Claude 参与提出的数百项生物学猜想，资助科学家验证',
      'brief': 'Anthropic 上线了开放目录 Claude Conjectures ，首批公布 数百项 分子生物学猜想。研究团队先使用内部模型 Model 4 开展了 7 周 研究，随后换用 Model 7 。接下来的 4 周 里，团队发现了约 75% 最终入选的猜想。按相同的输出 token 数计算，获得最高两档评分的研究线索数量也增至此前约 10 倍 。',
      'url': 'https://www.anthropic.com/conjectures',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-18',
      'title': 'Claude 测试电脑端跨应用语音输入和手机端双向翻译',
      'brief': 'Anthropic 在 Claude 桌面端推出 Quick Write 测试版。启用后，用户可以在其他应用里按住快捷键口述，文字会出现在光标处。用户也可以让 Claude 起草文本，或改写选中的文字。',
      'url': 'https://claude.com/resources/articles/talk-instead-of-type',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-18',
      'title': 'Mistral 联合 NVIDIA 推出 Mistral 5 Flash 与 Nano 预览版权重',
      'brief': 'Mistral 推出 Mistral 5 系列预览版，首批包括 Flash 和 Nano 两款模型，并开放权重。',
      'url': 'https://mistral.ai/news/mistral-5/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    }
  ]
};
