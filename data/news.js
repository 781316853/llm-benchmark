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
    '前瞻与传闻',
    '产品应用',
    '行业动态'
  ],
  'items': [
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
      'title': '面壁智能正式开源 MiniCPM-o 5.5 权重',
      'brief': '继此前开放 API 与线上体验后，OpenBMB 与面壁智能正式按 Apache-2.0 协议开源原生全双工全模态智能体模型 MiniCPM-o 5.5 的权重与代码，并同步上架 Hugging Face、GitHub 与 ModelScope。该模型采用 35B-A3B MoE 架构，依托 OmniAgent-Flow 机制在持续接收音视频流时同步完成语音对话、思考推理与工具调用，并支持通过 DuFlex 定制交互策略与通过 CPM-…',
      'url': 'https://huggingface.co/openbmb/MiniCPM-o-5_5',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-30',
      'title': '蚂蚁集团发布并开源语音模型 LLaDA3.0-Live',
      'brief': '蚂蚁集团发布并开源中英双语全双工语音模型 LLaDA3.0-Live，支持在说话时持续听取用户输入，并根据打断调整回应。接入外部工具后，模型可将搜索等任务交给后台处理，用户能在任务执行时通过语音补充或修改要求。',
      'url': 'https://github.com/inclusionAI/LLaDA3.0-Live',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-30',
      'title': 'kevinzhow 发布并开源中文语音合成系统 mili-tts',
      'brief': '开发者 kevinzhow 发布并开源中文语音合成系统 mili-tts，可在浏览器中运行。系统提供苏晴、林溪两个女声和陆川男声，每个声音的模型有 450 万个参数，Q8_0 文件为 5.1 MB；可选模型 mili-yomi-zh 用于判断多音字读音和预测停顿。',
      'url': 'https://kevinzhow.github.io/mili-tts/',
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
      'title': 'Meta 首席 AI 官 Wang 回应 AI 取代工作言论',
      'brief': 'Meta 首席 AI 官 Alexandr Wang 针对其在私人活动上的用语发文道歉。此前，《纽约时报》援引录音报道，Wang 称 AI 将取代人类劳动者，并用侮辱性词语形容人类。',
      'url': 'https://x.com/alexandr_wang/status/2138041488231879045',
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
