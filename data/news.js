// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-18',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布'
  ],
  'items': [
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
    },
    {
      'date': '2026-12-18',
      'title': '腾讯发布 Hy Image3.5 正式版，新增视觉指代、透明图与组图生成',
      'brief': '腾讯发布混元新一代图像生成与编辑模型 Hy Image3.5 正式版。相比 9 月 预览版，正式版提升了文生图可控性与细节真实感，大幅增强多轮编辑一致性，能更好地保留未改动区域与此前修改，并支持更多小语种。',
      'url': 'https://hy.tencent.com/research/hy-image35',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-18',
      'title': '千问 AI 平台上线 HappyWan 4K 与 4K HDR 模式',
      'brief': '千问 AI 平台上线了视频生成模型 HappyWan 的 4K 与 4K HDR 模式，创作者及企业用户可申请通过 API 接入。',
      'url': 'https://mp.weixin.qq.com/s/HR1bdnHNxNe48HyYfoLv9w',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-18',
      'title': 'Meta 推出语音模型 Muse Realtime Voice 并开放 API',
      'brief': 'Meta 推出语音到语音模型 Muse Realtime Voice ，开发者可以通过 Meta Model API 将其接入应用，构建语音助手。',
      'url': 'https://research.meta.ai/blog/muse-realtime-voice',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-18',
      'title': 'Meta 发布音乐分离模型 DeFormer，开放代码和权重供非商用',
      'brief': 'Meta 发布了音乐分离模型 DeFormer ，可将立体声混合音频拆分为 12 条音轨，覆盖人声、鼓、贝斯、钢琴、吉他和弦乐等。',
      'url': 'https://github.com/facebookresearch/DeFormer',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-18',
      'title': 'Google 更新 Antigravity CLI 1.6.0，新增 Agent View',
      'brief': 'Google 将 Antigravity CLI 更新至 1.6.0 ，新增 Agent View 和共享本地服务器，方便用户在终端管理并行的 agent 会话。',
      'url': 'https://antigravity.google/blog/agent-view-in-antigravity-cli/',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-18',
      'title': 'Claude Code 桌面版可在不中断任务的情况下回复消息',
      'brief': 'Claude 开发团队宣布，桌面版 Claude Code 正在逐步支持边执行任务边回复消息。用户可以在任务进行中询问进度或提出新的要求，无需暂停任务或等到任务结束。 Claude 收到消息后会快速回复，原有任务会继续运行。',
      'url': 'https://x.com/ClaudeDevs/status/2133656801111679125',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-18',
      'title': 'OpenCode 宣布桌面版从零重写，支持三大系统',
      'brief': 'OpenCode 宣布， OpenCode Desktop 已从零重写为原生应用，支持 macOS 、 Windows 和 Linux ，不再使用 Electron 。',
      'url': 'https://x.com/opencode/status/2133552919609778442',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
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
    }
  ]
};
