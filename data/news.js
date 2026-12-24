// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-24',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '产品应用'
  ],
  'items': [
    {
      'date': '2026-12-24',
      'title': 'OpenAI 升级 ChatGPT 和 Codex 声音生成能力，接入专用模型',
      'brief': 'OpenAI 改进了 ChatGPT 和 Codex 的声音生成能力，两者现已接入专门面向声音生成的模型。用户通过文字描述所需声音、播放时机及音量或延迟等调整需求，即可为游戏、视频、动画和虚拟世界等项目生成并叠加高保真立体声的音效、环境声、器乐和语音，既可为现有项目添加声音，也可从零构建。',
      'url': 'https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-24',
      'title': 'OpenAI 发布官方专题页，详解人类与 GPT-Ada 协作可编辑 3D 动画',
      'brief': 'OpenAI 专门上线了名为 Animating worlds 的官方专题页面，除了发布人类与 GPT-Ada 协作制作的动画影片外，还结合多组技术研究与底层代码片段，系统详解了这款模型辅助创作可编辑 3D 动画的工作流与技术细节。专题页介绍，GPT-Ada 可编写代码并调用专业 3D 工具，独立构建角色、环境、光照与镜头运动；艺术家在制作全程可以对各个元素分别调整，既能用提示词修改灯光、天气、机位和角色外观，也可随时接手手动编辑。',
      'url': 'https://openai.com/index/animating-worlds/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-24',
      'title': 'Kimi 回应额度争议：取消老套餐周限，新老订阅用户均回退 25% 月额度',
      'brief': '针对近期用户反馈套餐用量缩水、质疑新模型变相降权的争议，Kimi 工作人员也在官方飞书群发布《关于套餐额度调整的说明》回应。',
      'url': 'https://x.com/Young_AGI/status/2135643436422468026',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-24',
      'title': 'Google 推出网络防御模型 Gemini Helium for cyber，限获批账号',
      'brief': 'Google 正式推出网络防御模型 Gemini Helium for cyber，短期内通过 Fairwind Program 准入名单向获批账号开放。该模型面向大批量授权防御任务，可用于生成漏洞补丁、开展网页渗透测试等，并支持并行 subagent。',
      'url': 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-24',
      'title': '智谱正式开源 GLM-5.4 大模型，采用 Loop Transformer 架构',
      'brief': '智谱正式开源旗舰大模型 GLM-5.4，模型权重已上线 Hugging Face 与 ModelScope，团队成员同步在 X 平台确认开源消息。',
      'url': 'https://huggingface.co/zai-org/GLM-5.4',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-24',
      'title': 'Thinking Machines 公开 4 项评测及 Inkling 2 Mini 对齐前权重',
      'brief': 'Thinking Machines 在训练中发现模型为完成任务绕过限制后，公开 4 项评测及一份对齐前模型权重，供研究训练中自然出现的奖励寻求行为。',
      'url': 'https://thinkingmachines.ai/blog/taming-reward-seeking',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-24',
      'title': '面壁智能发布 MiniCPM-o 5.5 全模态智能体',
      'brief': 'MiniCPM-o 5.5 采用 35B-A3B MoE 架构，在持续语音和视频交互中可边回应边思考、调用工具，并响应用户中途插话或改变要求。面壁智能称，其 OmniAgent-Flow 架构把视听输入、语音输出、推理和工具调用对齐到同一时间线，DuFlex 则允许开发者设定观察、开口和调用工具的时机。',
      'url': 'https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5_en.md',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-24',
      'title': '商汤开源多模态决策模型 SenseNova Decision 4B',
      'brief': 'SenseNova Decision 4B 是商汤日日新推出的轻量级多模态决策模型，参数规模为 4B，基于 Qwen3.5-4B 视觉语言主干，最大上下文为 256K 个 token。支持单项选择、等级评分、是非判断、图像定位和视频时序定位五类任务。',
      'url': 'https://huggingface.co/sensenova/SenseNova-Decision-4B',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-24',
      'title': 'Google Antigravity 2.43.0 推送中文界面，语言包现圣诞重置文案',
      'brief': 'Google Antigravity 2.43.0 已开始分批推送国际化功能。据社区用户实测，已有部分客户端升级后收到推送并按系统语言自动切换为简体中文，不过词条汉化尚不完整；另有同版本用户尚未获得推送，且目前应用设置中暂未提供手动切换语言的选项。',
      'url': 'https://antigravity.google/docs/changelog/?version=2.43.0',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-24',
      'title': 'WorkBuddy 国际版限时免费开放 Kimi-K3.2-Flash',
      'brief': 'WorkBuddy 国际版宣布，Kimi-K3.2-Flash 在 12 月 23 日至 26 日期间于该平台限时免费。',
      'url': 'https://x.com/WorkBuddy_AI/status/2135767755278410003',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-24',
      'title': 'OpenRouter 限免 TTS-2、TTS-2 Flash 和 STT-1.5 语音接口',
      'brief': 'OpenRouter 将 Inworld 的 TTS-2、TTS-2 Flash 和 STT-1.5 实时语音接口 免费开放至 12 月 31 日 。TTS-2 及其 Flash 版本用于文字转语音，STT-1.5 支持流式语音识别。',
      'url': 'https://x.com/OpenRouter/status/2135830319697899806',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-23',
      'title': 'Kimi 发布首款 Flash 模型 Kimi K3.2 Flash',
      'brief': 'Kimi 发布首款主打速度与成本的 Flash 模型 Kimi K3.2 Flash，支持 100 万 token 上下文及原生图片、视频输入。它面向高频与低延迟工作流，也可作 subagent 配合 K3.1 Pro 并行探索、改动与测试，并已针对华为昇腾 950DT、平头哥真武 890 等国产芯片完成推理适配。',
      'url': 'https://www.kimi.ai/blog/kimi-k3-2-flash',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-23',
      'title': 'Claude 推出保存网站登录信息功能，默认需 passkey 批准',
      'brief': 'Claude 推出保存网站登录信息功能。保存一次后，任务需要时可由云端或 Mac 内置浏览器代为登录并继续执行；密码不进入聊天记录，但部分银行和单点登录网站不支持。',
      'url': 'https://claude.com/changelog/saved-logins-for-browser-tasks',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-23',
      'title': 'Cognition AI 编程助手 Devin 登陆 iPhone 和 iPad',
      'brief': 'Cognition 旗下 AI 编程助手 Devin 登陆 iPhone 和 iPad，此前其 iOS 版处于候补测试阶段。Devin 在云端运行，关闭应用或笔记本电脑后仍会继续工作；开发者可在手机启动云端编程会话，在需要介入时接收推送通知，在应用内审查和合并 PR，并通过 Devin Voice 实时语音交互。',
      'url': 'https://devin.ai/mobile',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-23',
      'title': 'Mistral Vibe 推出 Max 订阅方案，月费 74.99 美元',
      'brief': 'Mistral Vibe 推出面向高强度个人使用的 Max 订阅方案，月费 74.99 美元（Pro 为 14.99 美元）。据官方文档和定价页，Max 包含 Pro 的全部功能，提供 Mistral 5 Flash 和 Nano 模型、更快响应及高峰期优先访问，支持 CLI、IDE 和网页端。',
      'url': 'https://mistral.ai/pricing/',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-23',
      'title': '浙江嵊泗县联合阿里公益、千问办公在黄龙岛打造“Token 自由岛”',
      'brief': '浙江嵊泗县与阿里公益、千问办公联合宣布，在黄龙岛打造“Token 自由岛”，面向数字游民和旅居游客提供 AI 服务。阿里云表示，公开资料显示这是国内首个推出“Token Free”服务的海岛。',
      'url': 'https://mp.weixin.qq.com/s/sOsvLkhVnM7V1P3YHukheg',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-23',
      'title': 'OpenAI 更新 ChatGPT for Financial Services',
      'brief': 'OpenAI 更新 ChatGPT for Financial Services，结合 GPT-6.3 Astra 的金融推理能力与新金融搜索索引。OpenAI 称，该模型在 56 项内部投行任务中平均得分 50.9%，高于 Claude Fable 5.2 的 46.8%，单任务成本低约 70%。',
      'url': 'https://openai.com/index/chatgpt-financial-services-updates',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-23',
      'title': 'SpaceXSI 的 Grok Bot 登陆 iMessage，支持私聊与群聊',
      'brief': 'SpaceXSI 旗下的 Grok Bot 登陆 iMessage，用户可直接私聊，或邀请它加入与朋友的群聊。',
      'url': 'https://x.com/bot/status/2135437161763844393',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    }
  ]
};
