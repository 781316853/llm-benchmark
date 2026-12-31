// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-31',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察',
    '前瞻与传闻',
    '产品应用',
    '行业动态'
  ],
  'items': [
    {
      'date': '2026-12-31',
      'title': 'Elon Musk 称新款 Grok 定名 Grok 5 并向少数用户开放 beta',
      'brief': 'Elon Musk 发文表示，新款 Grok 模型目前在 Tesla 和 SpaceX 的部分实际工程基准测试中，已超过所有公开发布的前沿模型，且仍在持续提升，因此认为将其命名为 Grok 5 很合理。他同时表示， 目前已向少数选定用户开放 Grok 5 beta 的使用 ，以收集反馈，了解还有哪些有待打磨的细节问题。',
      'url': 'https://x.com/elonmusk/status/2138440381725319215',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-31',
      'title': '阿里巴巴发布图像生成与编辑模型 Qwen-Image-3.5',
      'brief': '阿里巴巴发布图像生成与编辑一体化模型 Qwen-Image-3.5，支持文生图、图生图和多轮连续编辑，相比上一代在生成速度和指令遵循方面均有提升。阿里巴巴称，模型能将改动限定在指定区域，在超过 100 轮连续编辑后，其余区域仍能保持像素级一致，保留人物面貌、字迹与背景细节；千问官方公众号另称，该模型在 Arena 单图编辑盲测榜以 1481 分居国产模型第一、全球第二。',
      'url': 'https://qwen.ai/blog?id=qwen-image-3.5',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-31',
      'title': '阿里巴巴发布 Qwen-Audio-4 系列语音模型',
      'brief': '阿里巴巴发布 Qwen-Audio-4 系列语音模型，包括用于实时交互的 Qwen-Audio-4-Live、语音合成的 Qwen-Audio-4-TTS 和语音识别的 Qwen-Audio-4-ASR。Live 支持全双工交互并能在连续对话中执行任务，TTS 支持 138 种语言和 24 种方言，ASR 可识别 153 种语言并实时区分说话人。',
      'url': 'https://help.aliyun.com/zh/model-studio/qwen-audio-live',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-31',
      'title': '三呆科技发布视频生成模型 MAGI-2.5',
      'brief': '三呆科技发布视频生成模型 MAGI-2.5 并全面开放使用。新模型支持混合输入图片、视频和音频，单次参考素材上限从 20 个增至 70 个。在全能参考模式下，单次最多可使用 50 张图片、10 段视频和 10 段音频。',
      'url': 'https://x.com/magiai_hq/status/2137963548823478397',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-31',
      'title': 'OpenAI 昨日推送新一轮 Codex 用量额度重置',
      'brief': 'OpenAI 于北京时间 12 月 30 日上午推送新一轮 Codex 用量额度重置，按计划在太平洋时间 18 点（即北京时间 12 月 30 日 10 点）前完成分发。',
      'url': 'https://x.com/thsottiaux/status/2138086935554113935',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-31',
      'title': 'Kimi 推出 Kimi 生命科学套件早期版',
      'brief': 'Kimi 宣布推出 Kimi 生命科学套件，在 Kimi Work 和 Kimi.com 同步上线，科研人员安装后即可使用。套件集成约 20 个专业科研 Skills，连接 10+ 个生物医学数据库，由 Kimi 根据研究任务自动调用相关工具。',
      'url': 'https://mp.weixin.qq.com/s/M2SNJ20hgfKIr2fEH6VJLA',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-31',
      'title': 'OpenAI 介绍 GPT-6.3 Astra 制作空间音频的流程',
      'brief': 'OpenAI 发布技术博客，介绍如何用 GPT-6.3 Astra 为 3D 场景制作空间音频。Astra 可以为各个声源编写提示词，调用音频模型生成声音，再借助音频理解能力试听、调整提示词并重新生成。',
      'url': 'https://developers.openai.com/blog/how-to-make-your-3d-worlds-sound-better',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-31',
      'title': 'Anthropic 确认发现并抵御了近期的网络攻击',
      'brief': '据路透社援引知情人士报道，Anthropic 在 Google 遭遇入侵同期发现并挫败了针对自身系统的入侵尝试，目前没有迹象表明有内容被窃，源代码、客户和员工数据、模型及模型权重均未受影响；不过路透社未能确定两起事件是否由同一攻击者实施。',
      'url': 'https://x.com/DarioAmodei/status/2138418069097906601',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-31',
      'title': '美国政府明确后量子密码迁移重点',
      'brief': '美国政府发布联合声明，明确后量子密码迁移重点，呼吁加快转向可抵御量子计算威胁的密码算法。',
      'url': 'https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-31',
      'title': '报道称 SpaceX 秘密蒸馏 Claude 超一年遭马斯克反驳',
      'brief': '据《纽约时报》援引内部备忘录和多名知情人士报道，过去一年多来，SpaceX 工程师持续对比 Grok 与 Anthropic 模型的回答，有时直接将 Claude 的输出上传给 Grok，还专门启动项目收集 Claude 逐步完成编程任务的示例来蒸馏训练 Grok，原计划收集 100 万个示例（约合 5000 亿 token），最终在收集约 10 万个后叫停。',
      'url': 'https://x.com/elonmusk/status/2138338069463912780',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-31',
      'title': 'Fireworks 疑似泄露 Kimi K3.2 Flash 参数量',
      'brief': 'Fireworks 上线了月之暗面的多模态推理模型 Kimi K3.2 Flash，支持文本和图像输入，提供 100 万 token 上下文。用户可通过 Fireworks 的 serverless API 和 Nexus 调用。有用户称，Fireworks 页面此前显示该模型总参数量为 335B，但随后遭到移除。',
      'url': 'https://fireworks.ai/models/fireworks/kimi-k3p2-flash',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-31',
      'title': '报道称字节 Seedance 收入增长放缓并披露 3.0 研发方向',
      'brief': '《晚点 LatePost》独家报道称，受国内 AI 漫剧公司减产、广告主削减营销预算等影响，字节跳动视频生成模型 Seedance 近期收入增长放缓， 目前已有一半以上收入来自海外 。',
      'url': 'https://mp.weixin.qq.com/s/RUAZOS9RDUhlirSf-TL_8w',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-30',
      'title': 'Google 披露测试环境遭入侵致两款 Gemini 4 代码被窃',
      'brief': '12 月 29 日，Google 安全工程副总裁 Heather Adkins 与 Google Cloud 首席信息安全官 Chris Betz 联署发文，母公司 Alphabet 同步向美国证监会（SEC）提交 Form 8-K 第 1.05 项重大网络安全事件报告，这也是 Alphabet 首次依据该条款提交监管披露。官方通报称，2026 年 12 月 24 日至 25 日，攻击者利用涉及员工凭证的安全漏洞，入侵一处托管 Gemi…',
      'url': 'https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-30',
      'title': '字节跳动发布世界模型 SeedWorld 1.0 Preview',
      'brief': '字节跳动发布可编程世界模型 SeedWorld 1.0 Preview，目前面向受邀企业合作伙伴开放。模型可基于图像、视频、草图、三维几何体等素材，构建随时间变化的 4D 世界；用户能够独立控制视角、物体运动和事件，并通过键鼠、自然语言、拖拽轨迹等方式交互。',
      'url': 'https://seed.bytedance.com/zh/seedworld',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-30',
      'title': 'MiniMax 的 RonnyHe 称所有订阅用户重置正在进行',
      'brief': 'MiniMax 的 RonnyHe 于 12 月 29 日下午发帖称，面向所有订阅用户的重置正在进行，整个过程约需 5 分钟。当天早些时候，他曾发帖预告将在当天执行重置。',
      'url': 'https://x.com/Ronny_MiniMax/status/2137814031243358580',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-30',
      'title': '摩尔线程发布 MTT S180、T1000 等多款全功能 GPU',
      'brief': '摩尔线程在 MUSA 开发者大会（MDC 2026）集中发布覆盖个人端、专业工作站与数据中心的多款全功能 GPU 产品，目前相关新品均尚未公布售价。其中，面向个人智算、创作和娱乐的全功能显卡 MTT S180 配备 96 GB 显存，显存带宽最高达 920 GB/s，渲染算力最高达 57.6 TFLOPS，FP4 稠密 AI 算力最高达 920 TFLOPS，支持 FP4 至 FP64 全精度计算、主流图形 API 以及 SGLang…',
      'url': 'https://static.cninfo.com.cn/finalpage/2026-12-29/1225752532.PDF',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-30',
      'title': 'Anthropic 就 Claude 设备检查测试发布说明并致歉',
      'brief': '继 Claude Desktop 设备检查模块引发隐私争议并更新移除后，Anthropic 发布官方支持说明，披露测试详情并表示正在删除已收集的数据。说明称，该防欺诈测试于 12 月 15 日至 27 日运行，覆盖使用 Claude Desktop 的不到 10% 的 Free、Pro、Max 和 Ultra 账户，未涉及 Team、Enterprise、API 账户及终端版 Claude Code，但使用工作设备登录个人方案的账户可能…',
      'url': 'https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-30',
      'title': 'Anthropic 招聘地缘政治政策分析师',
      'brief': 'Anthropic 招聘地缘政治政策分析师的职位近期引起关注。招聘信息自 2026 年 12 月 16 日起已在 Anthropic 的 Greenhouse 官方职板公开（岗位编号 5477723008），工作地点位于美国华盛顿特区，列出的年薪为 29.5 万美元。',
      'url': 'https://job-boards.greenhouse.io/anthropic/jobs/5477723008',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-30',
      'title': '五大科技公司 CEO 同意出席美众议院 AI 听证会',
      'brief': '美国众议院能源和商业委员会将于 2027 年 2 月 9 日举行 AI 安全听证会，传召五家前沿 AI 及科技企业负责人出席作证。据《纽约时报》报道，Anthropic CEO Dario Amodei、Google 和 Alphabet CEO Sundar Pichai、Meta CEO Mark Zuckerberg、OpenAI CEO Sam Altman 以及 SpaceX CEO Elon Musk 均已同意出席，预计议员…',
      'url': 'https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-30',
      'title': 'Elon Musk 称下一款 Grok 模型仅在内部进行 beta 测试',
      'brief': '继 SpaceXSI 团队预热并传出新款 Grok 即将发布的消息后，外界出现关于该模型将于 12 月 29 日发布的预测。Elon Musk 于 12 月 29 日发文回复澄清，称 SpaceXSI 的下一款 Grok 模型目前仅在 SpaceX、Tesla 和可信合作伙伴内部进行 beta 测试，未提及公开发布时间。此前爆料新模型即将发布的博主 PM（@icedritual）随后引用 Musk 的回复，发帖写下“oops!”。',
      'url': 'https://x.com/elonmusk/status/2137710054447194571',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    }
  ]
};
