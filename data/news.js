// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2027-01-01',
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
      'date': '2027-01-01',
      'title': 'SpaceXSI 开放 Grok 5 Beta 测试申请',
      'brief': 'SpaceXSI 正式推出前沿模型 Grok 5 Beta 并开放测试申请，同时向 ultra 用户逐步开放。这款模型主打编程、工程和知识工作，采用 1.8T 参数的 looped transformer 架构，基于 100 万亿 token，依托自研 C++ 训练栈在 22 万块 NVIDIA GPU 上耗时 11 天完成训练；配合纯 CUDA 自研推理引擎，单卡 token 吞吐量达到 Grok 4.7 的 5 倍，在 Grok B…',
      'url': 'https://grok.com/grok-5-beta',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2027-01-01',
      'title': 'OpenAI 确认 Codex Desktop 曾误传本地代码',
      'brief': '有研究人员发现，即使关闭账号的模型训练选项和本地 analytics，在 Codex Desktop 的 Git 仓库中对话仍可能触发代码上传。测试中，即便只发一句问候、未调用工具或改文件，应用也会发送最高 1 MiB 的明文 Git diff，涵盖未提交修改、两轮对话间的外部改动及未被忽略的未跟踪文件，且不做脱敏。',
      'url': 'https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2027-01-01',
      'title': 'OpenAI Codex 团队成员 Tibo 宣布完成全量用量重置',
      'brief': 'OpenAI Codex 团队成员 Tibo 于北京时间 1 月 1 日上午在 X 平台发帖，向欧洲、亚洲及全球用户送上 2027 年新年祝福，并宣布 已再次全量重置用户的用量限额 。他引用的前一条帖子注明生效时间为太平洋标准时间 12 月 31 日 17 时（北京时间 1 月 1 日 9 时）。',
      'url': 'https://x.com/thsottiaux/status/2138805081932001443',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2027-01-01',
      'title': 'WorkBuddy 为 DeepSeek-V4.1-Flash 和 GLM-5.3-Flash 开启限免',
      'brief': '腾讯 WorkBuddy 为 DeepSeek-V4.1-Flash 和 GLM-5.3-Flash 开启限时免费，两款模型免费至 2027 年 1 月 14 日。此前参与限免的 Hy4.1 flash 免费至 2027 年 1 月 31 日。',
      'url': 'https://mp.weixin.qq.com/s/lucrf1kiRwhiLpZ7tI2JFw?poc_token=HIn7NWujXHq-ACZDU5XXCoNs2I3XHf8E8fxOVOLs',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2027-01-01',
      'title': '中电信人工智能科技发布并开源 Xing4.1-Flash 模型',
      'brief': '中电信人工智能科技（北京）有限公司发布并开源了星辰语义大模型 Xing4.1-Flash，面向 Agent 编程和长程复杂任务。该模型采用 MoE 架构，总参数 285B、激活参数 17B，原生支持 1M token 上下文。',
      'url': 'https://huggingface.co/XingChen-AGI/Xing4.1-Flash',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2027-01-01',
      'title': 'Agnes AI 发布 Agnes 3.1 系列多模态模型',
      'brief': 'Agnes AI 发布了 Agnes 3.1 Pro 和 Agnes 3.1 Flash 两款多模态模型，并开放模型权重。Pro 面向复杂 3D 建模和长程编程，Agnes AI 称它能根据文字描述生成可在浏览器运行的交互式 3D 场景；Flash 面向日常使用和快速开发，可免费试用。两款模型均支持图像、视频输入及原生工具调用，配置的上下文上限约为 100 万 token。Pro 的语言模型总参数约 147B、激活参数约 8.3B，Fl…',
      'url': 'https://agnes-ai.com/en/docs/agnes-31-flash',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2027-01-01',
      'title': 'River AI 发布基础模型 River-1-Base 并开放权重',
      'brief': 'River AI 发布了基础模型 River-1-Base，并开放权重。该模型总参数为 2.66T，激活参数为 52.8B，支持 1M token 上下文，尚未训练成聊天模型。',
      'url': 'https://river.ai/river-1-base',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2027-01-01',
      'title': 'OpenAI 更新 openai/math 数学仓库',
      'brief': 'OpenAI 更新了公开数学仓库 openai/math，新增编号 388 至 391 四组共 55 篇由未公开内部模型生成的手稿及部分 Lean 形式化材料。四组内容涵盖流体力学、广义相对论、多体引力与数论四个方向，包括在先前有外力版本基础上进一步提出的无外力三维 Navier-Stokes 方程爆破解、真空宇宙监督猜想失效、牛顿多体引力问题，以及以“算术张量曲线”推进大黎曼猜想等数论结论；官方同时注明部分结论此前已有其他证明、不主张…',
      'url': 'https://github.com/openai/math/blob/main/history.md',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2027-01-01',
      'title': 'OpenAI 向欧盟机构研究人员开放 Researcher API',
      'brief': 'OpenAI 向符合条件的研究人员开放 Researcher API，提供 ChatGPT 搜索返回的公开网页 URL，供独立研究使用。该项目依据欧盟《数字服务法》第 40 条第 12 款，目前仅面向隶属于欧盟境内非营利研究机构的研究人员；申请人须独立于商业利益，研究项目获批后才能使用。',
      'url': 'https://openai.com/researcher-program/',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2027-01-01',
      'title': '阿里巴巴向北京大学捐赠 Qoder 万亿级 Token 资源',
      'brief': '阿里巴巴向北京大学捐赠 Qoder 万亿级 Token 资源，支持师生使用这款编程 agent 开展教学和科研，阿里巴巴的 AI 高校公益支持计划在北大正式落地。此前试运营期间，近 8000 名师生开通 Qoder，使用活跃率超过 90%；北大“计算概论”课程在秋季学期引入 Qoder，超过 4000 名学生借此实操 AI 编程。',
      'url': 'https://mp.weixin.qq.com/s/V-mq3iz-G4viBEdIt52wdA',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2027-01-01',
      'title': 'MiniMax 上线 MiniMax M4 权重开放倒计时页面',
      'brief': 'MiniMax 计划开放原生多模态模型 MiniMax M4 的权重，目前已在 Hugging Face 上线倒计时页面，预计于 UTC 时间 1 月 4 日 16:00（北京时间 1 月 5 日 0:00）发布。',
      'url': 'https://huggingface.co/MiniMaxAI/MiniMax-M4',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2027-01-01',
      'title': 'Elon Musk 补充说明 Grok 5 的基础模型与能力',
      'brief': 'Elon Musk 在 Grok 5 发布后补充称，Grok 5 基于 1.8T looped 基础模型，持续补充训练和 RL 将显著改善这一模型。Musk 表示，另一款 3.6T looped 模型的训练完成 35%，各方面均优于 1.8T，预计总预训练时间仅需 18 天。',
      'url': 'https://x.com/elonmusk/status/2138747821062861268',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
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
    }
  ]
};
