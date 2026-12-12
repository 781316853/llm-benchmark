// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-11',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '产品应用'
  ],
  'items': [
    {
      'date': '2026-12-11',
      'title': 'Anthropic 宣布 Claude Duet 正式向订阅用户开放',
      'brief': 'Anthropic 宣布工作 agent Claude Duet 结束研究预览，向 150 多个 国家和地区的 Claude Pro 、 Max 、 Ultra 和 Team 订阅用户开放，无需排队。',
      'url': 'https://claude.com/resources/articles/claude-duet-waitlist-lifted',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-11',
      'title': 'Muse AI 宣布在中国香港上线',
      'brief': 'Muse AI 团队宣布， Muse AI 现已在中国香港上线，用户可以通过 Muse AI 官网下载应用。 Muse AI 将这款产品介绍为帮助用户完成事务的个人 AI agent 。',
      'url': 'https://x.com/Muse/status/2130847074552103313',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-11',
      'title': '硅基流动披露 siliconflow.cn 遭攻击，部分密钥有泄露风险',
      'brief': '硅基流动 披露， siliconflow.cn 平台遭遇恶意攻击，部分用户的 API Key 存在被未授权获取的风险，攻击路径目前已阻断。平台建议持有 12 月 9 日 20 点前 创建的旧版 API Key 的用户尽快更换密钥，所有未完成轮转的旧版密钥将于 2027 年 1 月 1 日 失效并清理。',
      'url': 'https://docs.siliconflow.cn/docs/release-notes/overview',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-11',
      'title': 'Google 推出两款 Gemini 语音转写模型',
      'brief': 'Google 发布两款语音转写模型 Gemini Transcribe 1 和 Gemini Transcribe Live 1 ，分别用于录音文件和实时对话。',
      'url': 'https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-11',
      'title': 'Google DeepMind 发布 AlphaFold Kinome',
      'brief': 'Google DeepMind 发布基于 AlphaFold 3 的模型 AlphaFold Kinome ，可预测哪些激酶会修饰蛋白质上的特定位点，帮助研究细胞信号。',
      'url': 'https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-11',
      'title': 'Black Forest Labs 发布并开源 FLUNG 8B',
      'brief': 'Black Forest Labs 发布并开放了其首款语言模型 FLUNG 8B 的权重和代码，供非商业研究使用。',
      'url': 'https://bfl.ai/research/flung',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-11',
      'title': 'Zyphra 发布并开源 ZAYA1.5-8B-Diffusion',
      'brief': 'Zyphra 发布并开源扩散语言模型 ZAYA1.5-8B-Diffusion ，总参数为 8.8B ，激活参数为 1.3B 。该模型采用 Apache 2.0 许可证，支持通过 vLLM 在 NVIDIA Blackwell 、 H200 、 DGX Spark 等硬件上运行。',
      'url': 'https://zyphra.com/our-work/zaya1.5-8b-diffusion',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-11',
      'title': '微信视觉团队发布并开源 WeMM-Embedding-Omni',
      'brief': '微信视觉团队发布并开源全模态向量模型系列 WeMM-Embedding-Omni ，可将文本、图像、视觉文档、音频和视频映射到同一向量空间，支持视频画面与音轨联合编码，以及跨模态交错输入。',
      'url': 'https://github.com/Tencent/WeMM-Embedding',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-11',
      'title': 'GitHub 宣布全面开放 Issue artifacts',
      'brief': 'GitHub 宣布全面开放 Issue artifacts ，用户可以将 agent 生成的内容、计划和研究等上下文直接附加到 Issue。',
      'url': 'https://blog.github.com/changelog/2026-12-10-issue-artifacts-ga',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-11',
      'title': '微信小游戏团队推出小游戏开发者助手',
      'brief': '微信小游戏团队推出 小游戏开发者助手 ，提供 VS Code 扩展和通用 Skill ，支持小游戏预览、代码上传及上线流程。',
      'url': 'https://mp.weixin.qq.com/s/2q4eTnAGBAizeR6cTXwxUw',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-11',
      'title': 'Google 更新 SynthID Detector，检查 C2PA 内容凭证',
      'brief': 'Google 更新 SynthID Detector ，现在会检查上传的图片、视频和音频是否带有 C2PA 内容凭证，同时继续检测 Google 及合作伙伴的 SynthID 隐形水印。合作伙伴包括 OpenAI 、 NVIDIA 、 Kakao 、 Apple 和新加入的 HeyGen 。',
      'url': 'https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-10',
      'title': 'Google 启动 Google AI Ultra 第三方编程工具接入试点',
      'brief': 'Google 启动为期 30 天 的试点（截至 2027 年 1 月 9 日 ），允许个人 Google AI Ultra 订阅者在第三方编程工具和 agent 中直接调用 Gemini 模型，Google 不额外收费。首批支持 Amp 、 Vercel 的 fx 、 Hermes Agent 、 omp 、 OpenClaw 、 OpenCode 和 Pi 共 7 款 应用，开放 Gemini 4 Neon 、 Carbon 、 Hy…',
      'url': 'https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-10',
      'title': 'Google 修复 Antigravity 的 system proxy 问题',
      'brief': 'Google Antigravity 最新版修复了在 Windows 和 macOS 上忽略 system proxy 设置的问题。根据 Antigravity 更新日志，此前应用的登录和后端请求会忽略操作系统的 system proxy 设置。',
      'url': 'https://antigravity.google/docs/changelog/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-10',
      'title': 'Claude Code 使用 Bun 提前编译，Bun 团队成员称内存占用下降',
      'brief': 'Bun 团队成员 Jarred Sumner 表示， Claude Code 现在使用 Bun 提前编译为原生代码，内存和 CPU 占用各降低 40% ，启动速度加快 20% ，二进制文件缩小 22% 。配图将采用提前编译的版本标为 Claude Code 2.1.339 。',
      'url': 'https://x.com/jarredsumner/status/2130417324733948187',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-10',
      'title': 'Anthropic 为 Messages API 推出 async tools',
      'brief': 'Anthropic 为 Messages API 推出 async tools ，支持开发者定义的自定义工具异步运行，让 Claude 在耗时调用期间继续工作并回复用户。开发者可添加 wait 工具，先返回工具仍在运行的状态，待结果就绪后再为同一次调用发送结果。 Claude Managed Agents 的 async tools 同时进入公开测试，启用后，agent 可在内置、 MCP 和自定义工具运行期间继续工作并回复消息。',
      'url': 'https://platform.claude.com/docs/en/release-notes/overview',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-10',
      'title': 'Claude 推出 Explore 页面，支持查找和制作 Artifacts',
      'brief': 'Claude 推出 Explore 页面，供用户查找他人分享的 Artifacts ，并制作自己的版本，网页端和桌面端目前处于测试阶段。',
      'url': 'https://claude.com/resources/articles/explore-artifacts',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-10',
      'title': 'OpenAI 与 Moonshot 为 ChatGPT 推出暴力风险干预措施',
      'brief': 'OpenAI 与在线安全机构 Moonshot 合作，逐步为全球 ChatGPT 个人账户的 Chat 模式推出暴力风险干预措施。当对话引发对暴力或伤害他人的严重担忧时，ChatGPT 会先发出警告；如果风险持续，可能结束对话。多次对话被结束后，如果后续对话仍出现严重风险，账户可能被暂停使用 24 小时 。',
      'url': 'https://openai.com/index/violence-interventions-in-chatgpt',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    }
  ]
};
