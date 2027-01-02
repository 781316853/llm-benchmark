// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2027-01-02',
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
      'date': '2027-01-02',
      'title': 'Anthropic 工程负责人就 Claude 隐私事件致歉',
      'brief': 'Anthropic 工程负责人 Rahul Patil 通过官方账号发帖，就 Claude 近期的两起隐私事件以及沟通迟缓向用户公开致歉，并重点说明了未来几天到几周内的整改安排。',
      'url': 'https://x.com/AnthropicAI/status/2138823724597948788',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2027-01-02',
      'title': 'Google Antigravity 重置所有 Gemini 额度',
      'brief': '北京时间 1 月 2 日早上，Google Antigravity 负责人 Varun Mohan 在 X 上发帖宣布，Antigravity 上的所有 Gemini 额度都已重置。他随后在回复用户时补充， 这次重置不会改变原有的每周刷新时间 。',
      'url': 'https://x.com/_mohansolo/status/2139131737057951781',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2027-01-02',
      'title': 'DeepSeek Harness 发布 v0.4.1-alpha.2 更新',
      'brief': 'DeepSeek Harness 发布 v0.4.1-alpha.2，网页搜索新增以文搜图和以图搜图，搜索结果会显示缩略图。新版本支持删除会话，同时清理关联的 subagent、侧边对话和定时任务；用户也能在侧栏编辑并保存 UTF-8 文件。',
      'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.2',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2027-01-02',
      'title': 'Arcee AI 发布 Neo-Flash-Base 和 Neo-Lite-Base',
      'brief': 'Arcee AI 发布第二代预训练语言模型 Neo-Flash-Base 和 Neo-Lite-Base，并以 OpenMDW 1.1 许可证开放权重。Neo-Flash-Base 总参数 426B，单次运行全部模型层时激活参数 7.04B，通过循环运行中间层将有效深度从 48 层提高到 96 层；Neo-Lite-Base 总参数 206B、激活参数 4.07B，此前用于内部研究。',
      'url': 'https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2027-01-02',
      'title': '用户称调用 Gemini 4 Neon 疑似被静默切换至轻量模型',
      'brief': '针对近期用户反映 Gemini 4 Neon 表现变弱的质疑，两位开发者分别排查 Google Antigravity 日志和 Gemini API 抓包后称， 调用 Neon 时后台疑似在无提示的情况下切换到了更轻量的模型 。',
      'url': 'https://x.com/Enigmatograph/status/2138716699830755676',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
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
    }
  ]
};
