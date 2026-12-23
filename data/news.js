// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-23',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '产品应用'
  ],
  'items': [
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
      'title': 'OpenAI 为 Dot 推出会议笔记功能，支持私密提问与自动跟进',
      'brief': 'OpenAI 为 ChatGPT 助手 Dot 推出会议笔记功能，通过电脑麦克风和系统音频记录线上或线下会议，不作为参会者加入。会中可向 Dot 私密提问，Dot 也能主动处理行动项；笔记和行动项存入 ChatGPT Space，默认仅自己可见。',
      'url': 'https://help.openai.com/en/articles/20001530-getting-started-with-your-dot',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-23',
      'title': 'Grok Bot 将所有用户每周用量上限翻倍，持续至 1 月 4 日',
      'brief': 'SpaceX Super Intelligence 旗下 Grok Bot 宣布，将所有用户的每周用量上限翻倍，活动持续至 1 月 4 日，覆盖假期窗口。',
      'url': 'https://x.com/bot/status/2135511441415491678',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-23',
      'title': '腾讯混元发布世界模型 Hy World 3，支持生成可编辑 3D 世界',
      'brief': '腾讯混元发布世界模型 Hy World 3，可将文本、参考图或全景图转为可探索、可编辑的 3D 世界。该模型整合生成、重建与编排三个模块，支持生成 8K 全景图及新视角，并借助 Camera-indexed RoPE 在数百帧后识别已见视角。',
      'url': 'https://3d-models.hunyuan.tencent.com/world/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-23',
      'title': 'Zyphra 发布并开源音频语言模型 ZONOS3-Small',
      'brief': 'Zyphra 发布并开源音频语言模型 ZONOS3-Small，权重采用 Apache 2.0 许可。该模型采用 MoE 架构，总参数 61B、激活参数 3.9B，在单一模型中整合语音合成、转写和音频理解能力，覆盖 100 多种主要语音语言和 195 种翻译语言。',
      'url': 'https://www.zyphra.com/our-work/zonos3-small',
      'source': '橘鸦AI早报',
      'type': '模型发布'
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
      'title': 'Earendil 发布开源 agent 平台 Pi Roam 公开 alpha 版',
      'brief': 'Earendil 发布开源 AI agent 平台 Pi Roam 公开 alpha 版，并完成由 USV、Accel 和 Balderton 领投的 2500 万美元种子轮融资。',
      'url': 'https://docs.earendil.com/pi/latest/roam',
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
    },
    {
      'date': '2026-12-22',
      'title': 'Anthropic 发布 Claude Opus 5.6 和 Sonnet 5.6',
      'brief': 'Anthropic 发布 Claude Opus 5.6 和 Sonnet 5.6 ，称编程、分析和设计较前代明显提升。官方最高推理强度基准显示， Opus 5.6 在 FrontierCode 2.0 Main 得 57.6% ， Terminal-Bench 4.1 为 73.0% ， BenchCAD 2.1 （带工具）达 91.4% ； Sonnet 5.6 分别为 52.1% 、 67.9% 和 82.0% 。两者支持 100…',
      'url': 'https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-22',
      'title': '腾讯混元轻量级模型 Hy4.1 flash 开放公测申请',
      'brief': '腾讯混元 轻量级模型 Hy4.1 flash 完成研发，开放公测体验申请，主要面向日常办公等生产力场景。',
      'url': 'https://mp.weixin.qq.com/s/URURdBeEfEbU5AUZYgT4sw',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-22',
      'title': 'World Labs 分享 Martel 研究，从单图生成持久 3D 世界',
      'brief': 'World Labs 分享了持久 3D 世界生成模型 Martel 的研究。该模型基于旗下 Atlas 扩展，几何与外观模型均为 14B 参数的扩散 Transformer 。',
      'url': 'https://worldlabs.ai/blog/martel',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-22',
      'title': 'Mistral 发布 Voxtral 3.1 转录与语音模型并公开预览',
      'brief': 'Mistral 发布 Voxtral 3.1 四款模型并开启公开预览，支持欧美托管 API 及自有部署。',
      'url': 'https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-22',
      'title': 'Kiro 向 12 月付费个人订阅用户赠送 1 万积分',
      'brief': 'Kiro 宣布向 12 月 付费个人订阅用户（ Pro 、 Pro+ 、 Pro Max 、 Power ）赠送 10,000 积分 ，积分自动发放，可用于任何模型，目前已有用户反馈收到该积分。',
      'url': 'https://kiro.dev/2026/holiday-terms/?sc_channel=sm&amp;sc_publisher=TWITTER&amp;sc_country=global&amp;sc_geo=GLOBAL&amp;sc_outcome=awareness&amp;trk=kiro',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    }
  ]
};
