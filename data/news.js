// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-16',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布'
  ],
  'items': [
    {
      'date': '2026-12-16',
      'title': 'ChatGPT dotmail 向 Plus 用户开放，dot 现可向他人收发邮件',
      'brief': 'OpenAI 宣布 ChatGPT 的 dotmail 现已向 Plus 用户开放，此前该功能已面向 Pro 、 Business 推出并在 Enterprise 开启预览。',
      'url': 'https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-16',
      'title': 'Antigravity 更新修复后台磁盘写入过多问题',
      'brief': 'Antigravity 团队成员 Varun Mohan 表示， Google 的 AI 开发工具 Antigravity 推出 2.40.1 版本，修复后台磁盘写入过多的问题。',
      'url': 'https://x.com/rodydavis/status/2132622219469853165',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-16',
      'title': 'Google 发布 Lyria 4 音乐模型，支持歌曲编辑',
      'brief': 'Google 发布音乐生成和编辑模型 Lyria 4 ，可生成最长 5 分钟 的 48 kHz 立体声歌曲，支持基于录音创作、编辑片段和 stem ，以及改写或翻译歌词。',
      'url': 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-16',
      'title': 'Google 发布决策模型 Gemini Decision 2',
      'brief': 'Google 发布决策模型 Gemini Decision 2 ，支持文本、图像、音频、视频和 PDF 输入。',
      'url': 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-16',
      'title': '爱诗科技发布视频生成模型 PixVerse V7',
      'brief': '爱诗科技发布视频生成模型 PixVerse V7 ，用户可通过 PixVerse 的网页、移动 App 和 API 使用。 PixVerse 表示， V7 的测试模式可一次生成最长 60 秒 、最高 2K 且带原生音频的连续视频，单次最多包含 40 个镜头 。 V7 支持以 0.1 秒 为粒度设置画面和声音的时间点，也可组合文本、图像、音频与视频作为参考。',
      'url': 'https://pixverse.ai/en/blog/pixverse-unveils-v7',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-16',
      'title': '腾讯混元上线 3D 生成模型 Hy3D 3.6 flash',
      'brief': '腾讯 混元上线 3D 生成模型 Hy3D 3.6 flash ，可将文本或图片转化为三维资产，目前可通过 腾讯云 TokenHub 和 腾讯游戏 旗下资产生成平台 LAP 使用。',
      'url': 'https://mp.weixin.qq.com/s/Bxr2mzynpsHg9uM_XoeDxA',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-16',
      'title': 'OpenCode 免费提供 DeepSeek V4.1 Flash 1214',
      'brief': 'OpenCode 宣布，深度求索的 DeepSeek V4.1 Flash 1214 现可在 OpenCode 中免费使用。官方未说明免费截止日期。',
      'url': 'https://x.com/opencode/status/2132808706794668426',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-16',
      'title': 'Anthropic 恢复 Claude Code 虚拟伙伴功能',
      'brief': 'Anthropic 恢复 Claude Code 的虚拟伙伴功能， Pro、Max 和 Ultra 订阅用户可在终端、桌面 App 的 Code 标签页及网页端使用，开放至 2027 年 1 月 3 日（UTC） 。',
      'url': 'https://code.claude.com/docs/en/buddy',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-16',
      'title': 'Anthropic 为 Claude Code 推出语音对话，开启公测',
      'brief': 'Anthropic 为 Claude Code 推出语音对话功能，面向 Pro、Max、Ultra 和 Team 订阅用户开启公开测试。',
      'url': 'https://claude.com/changelog',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-16',
      'title': 'Google 为部分 Workspace 用户开放 Antigravity',
      'brief': 'Google 向符合条件的 Workspace 用户开放 Antigravity ，开发者可用工作账号登录，无需配置 Google Cloud 。',
      'url': 'https://workspace.google.com/blog/product-announcements/google-antigravity-and-new-ai-discovery-hub-come-to-google-workspace',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-16',
      'title': 'Google 开始为 AI Studio 推出数据库查看与应用分析',
      'brief': 'Google 正在为 AI Studio 推出 Cloud Firestore 数据库查看器和应用分析功能，并提高应用免费发布的数量上限。',
      'url': 'https://developers.googleblog.com/publish-more-apps-google-ai-studio/',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-15',
      'title': '深度求索发布并开源 DeepSeek-V4.1-Flash-1214',
      'brief': '深度求索发布并开源 DeepSeek-V4.1-Flash-1214 ，官方网页端、App 与 API 已同步切换，开发者仍以 deepseek-flash 调用，方式和价格不变。',
      'url': 'https://api-docs.deepseek.com/zh-cn/news/news261214',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-15',
      'title': 'OpenAI 正式合并 ChatGPT 的 Chat 和 Work',
      'brief': 'OpenAI 将 ChatGPT 的 Chat 和 Work 合并，用户可在同一对话中提问，以中等或更高推理建站、制作幻灯片和操作网页。',
      'url': 'https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-15',
      'title': 'OpenAI 推出 ChatGPT Mac 版 Skydive',
      'brief': 'OpenAI 在 ChatGPT macOS 桌面应用推出 Skydive ，基于 GPT-6.1 Terra 重构底层传输，用持续的桌面实时视频流与语音流取代过去的逐次截图循环。',
      'url': 'https://openai.com/index/meet-skydive',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-15',
      'title': '可灵推出视频模型 Kling 4.5 Preview',
      'brief': '快手 旗下可灵推出视频模型 Kling 4.5 Preview ，向订阅用户开放体验，并向部分企业客户和开发者开放 API 接入，支持 MCP 和 CLI 调用。',
      'url': 'https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    }
  ]
};
