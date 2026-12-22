// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-22',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察',
    '前瞻与传闻',
    '行业动态'
  ],
  'items': [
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
      'title': 'OpenAI 推出 Voyager 计划与首款前沿模型 GPT-Ada',
      'brief': 'OpenAI 推出 Voyager 合作计划与首款前沿模型 GPT-Ada ，向选定企业与研究机构开放未公开能力。入选客户可通过 Codex 、 API 及合作平台使用， GitHub Copilot 同步开启限量私有预览，部分场景由研究人员代跑在研实验。',
      'url': 'https://openai.com/zh-Hans-CN/index/voyager/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-22',
      'title': 'OpenAI 推出网络安全模型 GPT-6.2 Cyber',
      'brief': 'OpenAI 推出 GPT-6.2 Cyber ，称其在自家模型中找漏洞、写补丁及红队测试最强，无源代码也可分析并修补二进制文件。官方评测中，该模型在 ExploitBench Plus 的任意代码执行率为 82.7% ，高于 Gemini Titanium 的 63.5% 与 Claude Mythos 5.2 的 36.5% 。',
      'url': 'https://openai.com/index/introducing-gpt-6-2-cyber/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-22',
      'title': 'Anthropic 完成 AI 自我改进限速试点：Model 8 试行 14 天等待期',
      'brief': 'Anthropic 公布了首次 AI 自我改进“限速”试点结果并公开删节版政策。该公司于 12 月 3 日 完成内部模型 Model 8 训练；早期评估显示其整体能力与 Model 7 相当，机器学习略优、编写底层 kernel 代码的能力显著提升，后续测试也在部分 AI 研究领域推进了前沿。 Anthropic 随即启动截至 12 月 16 日 的 14 天 等待期。',
      'url': 'https://www.anthropic.com/news/piloting-a-speed-limit',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-22',
      'title': 'Google 推出 Google Antigravity 原生移动应用',
      'brief': 'Google 推出 Google Antigravity 原生移动应用，登陆 iOS 和 Android 。用户可在手机上管理编程 agent ，查看进度与代码变更、审批终端命令，连接 GitHub 仓库并接收推送通知。应用支持配对桌面端或 CLI 操控本地工作区，也可在 Google 管理的环境中运行远程 agent 。',
      'url': 'https://play.google.com/store/apps/details?id=com.google.android.apps.antigravity',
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
      'title': 'Jina AI 发布 jina-embeddings-v5.1-omni',
      'brief': 'Jina AI 推出多模态嵌入模型 jina-embeddings-v5.1-omni ，提供 nano （ 0.95B ）和 small （ 1.56B ）两个版本，支持文本、图像、视觉文档、音频和视频，沿用前代架构。',
      'url': 'https://jina.ai/news/jina-embeddings-v5-1-omni-stronger-image-audio-and-video-embeddings-at-the-same-size/',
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
    },
    {
      'date': '2026-12-21',
      'title': 'Google Antigravity 开放 Remote Agents',
      'brief': 'Google Antigravity 向 Free 、 Plus 及 Pro 试用用户开放 Remote Agents ，此前这项能力仅限付费 Pro 和 Ultra 用户。',
      'url': 'https://antigravity.google/docs/remote-agents/',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-21',
      'title': 'OpenAI 的 Thariq 宣布 Codex 上线 streamer mode',
      'brief': 'OpenAI 的 Thariq 宣布， Codex 已上线 streamer mode （直播模式），可隐藏敏感设置，并在线程中遮蔽密码、 API 密钥、邮箱、 IP 地址 和电话号码。',
      'url': 'https://x.com/trq212/status/2134383291226787907',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-21',
      'title': 'DeepSeek 更新 3FS 并公开部分生产数据',
      'brief': 'DeepSeek 更新了 2025 年 2 月 首次开源的分布式文件系统 3FS 仓库，将 GitHub 默认分支迁至 vnext ，新增 纠删码 和专用 KVCache client ，并首次公开系统论文。',
      'url': 'https://github.com/deepseek-ai/3FS/tree/vnext',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-21',
      'title': 'Anthropic 建议启动 7 项安全工程，应对 AI 加速攻击',
      'brief': 'Anthropic 网络安全负责人 Michael Moore 发文建议安全团队启动 7 项 中长期工程，应对 AI 加速攻击，涵盖 可观测性 、持续更新的 资产地图 、 基础设施韧性 、缩短 漏洞修复周期 、 AI 安全审查 、 并发事件应急响应 和 后量子密码迁移 。',
      'url': 'https://claude.com/resources/articles/seven-security-projects-defenders-start-now',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-21',
      'title': 'Microsoft CEO Satya Nadella 呼吁 AI 防御',
      'brief': '针对 JPMorgan Chase CEO Jamie Dimon 将向前沿 AI 实验室购买网络防御比作“向纵火犯买灭火器”， Microsoft 董事长兼 CEO Satya Nadella 发文称， AI 模型 正在加速发现漏洞，网络攻击门槛已经降低，攻击者可能仅需向 AI agent 发送一条消息，就获得过去只有国家级行动者具备的攻击能力。',
      'url': 'https://x.com/satyanadella/article/2134674194805731805',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-21',
      'title': 'OpenAI 新增四篇手稿，声称证明有理数域上 BSD 秩猜想',
      'brief': 'OpenAI 的 math 仓库新增 四篇 数学手稿，声称给出了有理数域上所有椭圆曲线的 BSD 秩猜想 （ Birch and Swinnerton-Dyer 秩猜想 ）证明。',
      'url': 'https://github.com/openai/math/blob/main/history.md',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-21',
      'title': 'Anthropic 遭发起 #DeClaude 抵制与退订潮',
      'brief': '据报道，因不满 Anthropic 限制外部用户用 Claude 做 预训练研究 、豁免内部模型并承认此前曾未告知用户就拦截降级，硅谷周末爆发 #DeClaude 抵制潮。',
      'url': 'https://x.com/ylecun/status/2134295429923676256',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-21',
      'title': 'The Shop 发布 MITNC-1.0 自定义许可证',
      'brief': '一个名为 The Shop 的机构发布了自定义许可证 MITNC-1.0 。它允许用户复制、修改、发布、分发、再许可和销售代码、研究、文档、基准、数据集与权重等内容，但排除了 Anthropic 及其关联方和相关系统。',
      'url': 'https://github.com/the-shop/mitnc',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-21',
      'title': '据称 DeepSeek 出现 DeepSeek Security 网络安全模型入口',
      'brief': '近日有用户反馈，自己刷新 DeepSeek API 平台企业账号后台后，出现了名为 DeepSeek Security 的网络安全模型申请入口。',
      'url': 'https://linux.do/t/topic/3396117',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-21',
      'title': 'OpenAI 据称被要求将芯片贷款期限缩至最短 3 年',
      'brief': '据《金融时报》报道， OpenAI 在以 AI芯片 作抵押的融资谈判中面临更严格条件，放贷机构要求把通常 5 年 的贷款期限缩短至最短 3 年 ，私募机构还要求在 芯片租约 到期时全额偿还债务。',
      'url': 'https://the-decoder.com/nervous-lenders-are-reportedly-closing-the-door-on-five-year-loans-for-openai/',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    }
  ]
};
