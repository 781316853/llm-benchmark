// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-17',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布'
  ],
  'items': [
    {
      'date': '2026-12-17',
      'title': 'Google 推出网络安全模型 Gemini Titanium',
      'brief': 'Google 推出网络安全模型 Gemini Titanium ，支持漏洞发现、修复、渗透测试及恶意软件逆向分析等任务。 Google 称，早期测试的研究人员和团队在 48 小时 内借助模型发现并报告了 100 多个 零日漏洞。',
      'url': 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-17',
      'title': 'Google 发布 Gemini Live 1 和 Live Duplex 1',
      'brief': 'Google 推出了实时音视频对话模型 Gemini Live 1 和 Gemini Live Duplex 1 ，后者主要针对英语优化。',
      'url': 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-17',
      'title': 'Google 更新 Windows 版 Gemini，支持连接本地文件夹',
      'brief': 'Google 为 Windows 桌面端 Gemini 推出迷你聊天、窗口共享和连接本地文件夹功能。',
      'url': 'https://x.com/GeminiApp/status/2133248076739661946',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-17',
      'title': '字节跳动发布 Seedance 2.6，双版本并行并预告 3.0 春节前后推出',
      'brief': '字节跳动旗下 火山引擎 在原动力大会发布视频生成模型 Seedance 2.6 ，推出旗舰版和 Flash 版。火山引擎总裁 谭待 表示，团队在训练下一代模型时发现部分能力可直接平移，因此决定先推出 2.6；模型 API 将于近期上线。',
      'url': 'https://mp.weixin.qq.com/s/-zMuO5BAnWieU9AL2IoIJg',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-17',
      'title': '字节发布 Seed 与 Coze 2.2 Turbo，Kuka-T 身份公开',
      'brief': '字节跳动 在 火山方舟 上线了 Seed-2.2-turbo 与 Coze-2.2-turbo 两款深度思考模型。',
      'url': 'https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement?cb=20261216',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-17',
      'title': '字节跳动发布 Doubao Seed World 1.0 Preview，邀测中',
      'brief': '字节跳动 在 火山方舟 发布实时交互世界模型 Doubao Seed World 1.0 Preview ，目前正在邀测。',
      'url': 'https://ark.volcengine.com/region:cn-beijing/docs/seed-world-1-0',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-17',
      'title': 'TypeSafe AI 发布 Jev 1.16，改进图像和长上下文处理',
      'brief': 'TypeSafe AI 推出决策模型 Jev 1.16 ，新版本改进了图像和长上下文处理，并已接入 Vercel AI Gateway 。',
      'url': 'https://x.com/typesafeai/status/2133332272858415115',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-17',
      'title': 'Comfy 发布 Comfy Tatami 并开放模型权重',
      'brief': 'Comfy 发布材质估计模型 Comfy Tatami ，并以 Apache 2.0 许可开放权重，允许免费商用。',
      'url': 'https://blog.comfy.org/p/comfy-tatami-open-weight-pbr-material',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-17',
      'title': 'ElevenLabs 发布 Eleven Dubbing v2.5 配音模型',
      'brief': 'ElevenLabs 发布配音模型 Eleven Dubbing v2.5 ，支持 90 多种语言 ，可保留原说话者的声音、情绪和表演。',
      'url': 'https://elevenlabs.io/blog/eleven-dubbing-v2-5',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-17',
      'title': 'Perplexity 发布 Hydra 1 Flash 并开放权重',
      'brief': 'Perplexity 发布研究模型 Hydra 1 Flash 并开放权重，同时开源配套运行框架和命令行工具。模型基于智谱 GLM-5.3-Flash ，拥有 321B 参数，通过异步强化学习训练，支持多个智能体利用共享消息板分工、搜索网页并核查资料。',
      'url': 'https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research',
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
    }
  ]
};
