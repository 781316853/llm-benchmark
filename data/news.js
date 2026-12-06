// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-06',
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
      'date': '2026-12-06',
      'title': 'Anthropic 与 OpenAI 称测试内部模型时发现密码学弱点',
      'brief': 'Anthropic 与 OpenAI 发布联合声明称，测试未发布模型时，两家分别发现保护互联网的部分密码技术存在弱点，弱点在底层数学中一直存在，不影响 NIST 后量子标准，对公众也不构成直接威胁。',
      'url': 'https://anthropic.com/news/joint-statement-cryptography',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-06',
      'title': 'Antigravity 周活达 500 万，重置 Gemini 额度',
      'brief': 'Google Antigravity 负责人 Varun Mohan 在 X 上发帖宣布，Antigravity 增长迅速，周活跃用户刚刚达到 500 万 。',
      'url': 'https://x.com/_mohansolo/status/2129336314948681895',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-06',
      'title': '免费匿名模型 Tinsel Alpha 上线',
      'brief': 'OpenRouter 与 OpenCode 上线匿名新模型 Tinsel-alpha ，面向高频编码和工具使用任务，可用于定向代码编辑、工具调用和提取文档关键信息。 100 万 token 上下文，输入支持文本、图片、视频、文件和音频，输出为文本。目前可通过 OpenRouter 免费调用，平台未公布免费期截止时间，模型可能随时下线。 OpenCode 称该模型未来几天免费、仅部分地区可用。',
      'url': 'https://x.com/OpenRouter/status/2129023077044670466',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-06',
      'title': 'Antigravity 云端 Agent 新增定时任务与插件',
      'brief': 'Google Antigravity 的云端 Agent 加入交互式终端、 Git 集成、浏览器和定时任务，开发者可以把原先需要在本机操作的开发任务交给云端执行。 /swarm 可以让多个云端 Agent 在共享看板上分工编码、测试和验证。插件市场同时新增 超过 80 个插件 ，支持一键安装，并通过 OAuth 连接 Canva 、 Firebase 等服务。云端任务在本地设备关闭后仍可继续运行。',
      'url': 'https://x.com/_mohansolo/status/2129020812846125450',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-06',
      'title': '部分 ChatGPT 用户反馈额度重置',
      'brief': '近期有部分 ChatGPT 用户反馈自己的使用额度已重置，也有用户表示额度没有变化。 OpenAI 正分批推进 Chat 和 Work 的合并。一种可能是，已完成合并的账户在切换时重置了额度，尚未切换的账户仍沿用原来的额度周期。 OpenAI 尚未确认这次重置是否与合并有关。',
      'url': 'https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-06',
      'title': 'Grok Bot 推出电话拨打功能可接入 Apple Health',
      'brief': 'Grok Bot 近日发布多项更新，现可使用用户本人的（美国）电话号码拨打电话，iOS 支持主屏幕小组件，Android 可将其设为默认助手来发起语音聊天。语音模式支持 0.5 倍至 2 倍 语速，用户可在对话中切换声音和语言。',
      'url': 'https://x.com/bot/status/2128928386970255681',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-06',
      'title': 'OpenAI 称找到光滑四维庞加莱猜想的反例',
      'brief': 'OpenAI 在其数学代码库 openai/math 新增 Family 381 ，收入 六篇 预印本，从 Khovanov 同调与非阿贝尔单极子两条路线构造异四维球面。',
      'url': 'https://github.com/openai/math/pull/7',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-06',
      'title': 'OpenAI 补发更多模型的预训练 Perplexity 曲线',
      'brief': 'Anthropic 近日发布预训练 loss 数据后，曾参与领导 GPT-4o 预训练的 OpenAI 研究人员 Aidan Clark 在 X 上补发了 11 款已发布模型的预训练 Perplexity 数据。图中， GPT-6.2 Sol 的 Log-PPL 为 0.772 。',
      'url': 'https://x.com/_aidan_clark_/status/2129076217538367724',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-06',
      'title': 'Google DeepMind 发布 Formal Papers 论文形式化库',
      'brief': 'Google DeepMind 在 GitHub 发布 Formal Papers 与共享库 PaperLib ，用 AI 把数学和计算机科学论文改写成 Lean 4 代码并加以证明。',
      'url': 'https://github.com/google-deepmind/formal-papers',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-06',
      'title': 'MiniMax携从业者发布FLE基准',
      'brief': 'MiniMax 与约 40 位 来自买方基金、投行、咨询公司和保险机构的资深从业者共同发布金融评测基准 Finance Last Exam（FLE）v1.0 ，覆盖 5 个 金融领域的 28 项 长周期任务，设有 1335 项 检查和 89 条 硬性红线。',
      'url': 'https://www.minimax.io/blog/finance-last-exam',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-06',
      'title': 'Gemini 4 Neon 两周 API 用量突破 100 万亿 token',
      'brief': 'Google 首席执行官 Sundar Pichai 表示， Gemini 4 Neon 上线约 两周 ，API 累计用量突破 100 万亿 token 。他称，Neon 达到这一用量门槛的速度比 Google 以往任何模型都快 50% ，同期公布的 AI 开发平台 Antigravity 日活用户增幅超过 60% 。',
      'url': 'https://x.com/sundarpichai/status/2129009868380279120',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-06',
      'title': '博主称 OpenAI 疑似灰测 GPT-6.3 Astra，少量用户被路由',
      'brief': '多位博主发帖称， OpenAI 疑似灰度测试新模型，部分 GPT-6.2 Astra 用户被路由到疑似 6.3 的新版本。',
      'url': 'https://x.com/cccch1mneyyyy/status/2129262749201174603',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-05',
      'title': 'Anthropic 公开 pretraining loss，含两款未发布模型',
      'brief': 'Anthropic 联合创始人兼首席科学家 Jared Kaplan 公开公司 pretraining loss 曲线，回应 OpenAI 首席科学家 Jakub Pachocki 此前公布同类数据并提议以 loss 设限的做法。',
      'url': 'https://www.anthropic.com/research/measuring-capabilities-pacing-frontier',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-05',
      'title': '阿里通义千问开源 Qwen4-35B-A3B：激活参数仅 30 亿',
      'brief': '阿里千问 以 Apache 2.0 协议开源 Qwen4-35B-A3B ，权重已上架 Hugging Face 和 ModelScope 。',
      'url': 'https://huggingface.co/Qwen/Qwen4-35B-A3B',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-05',
      'title': 'Amazon 发布并开源 Chronos-3，可用自然语言引导预测',
      'brief': 'Amazon 发布并开源时间序列基础模型 Chronos-3 ，以 Apache 2.0 许可开放权重，提供从 Tiny 到 Large 的 五种尺寸 。',
      'url': 'https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-05',
      'title': 'MagicPath 推出设计模型 Juice-1',
      'brief': 'MagicPath 推出设计模型 Juice-1 ，称其经过训练，可以像设计师一样推理和工作。该模型有 270 亿 参数，可根据用户的目标和所在行业调整设计，并根据提示生成 HTML 页面。Schirano 称，在自有设计基准测试中， Juice-1 持续优于 Opus 、 Fable 、 Astra 和 Gemini 4 等模型。 Juice-1 可通过研究预览版应用和 API 使用，也可作为编码 agent 的插件，配合 ChatG…',
      'url': 'https://tryjuice.ai/manifesto',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-05',
      'title': 'Google 搜索全球推送 Gemini 4 Neon，订阅用户可用',
      'brief': 'Google 宣布， Gemini 4 Neon 正在全球范围内向 Google 搜索 的 AI Pro 和 Ultra 订阅用户推送。用户在 AI Mode 的模型下拉菜单中选择该模型，即可快速处理更复杂、细致或多步骤的问题。',
      'url': 'https://x.com/Google/status/2128672364518887798',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-05',
      'title': 'Claude Code 桌面应用更新，多项新功能上线',
      'brief': 'Anthropic 更新了 Claude Code 桌面应用，带来多项改进。付费订阅方案中，Claude 可为本地文件夹起草 CLAUDE.md 并在应用内编辑，本地会话里设置 /goal 后会出现卡片说明未达成的原因，运行中的 subagent 也能接收消息。',
      'url': 'https://x.com/ClaudeDevs/status/2128934718662172914',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-05',
      'title': 'Antigravity App v2.38 发布：上下文配额便捷显示',
      'brief': 'Google Antigravity 发布 App v2.38 更新，加入季节性的 Frost and Snow Dust 特效，持续至 2027 年 1 月 1 日 。',
      'url': 'https://antigravity.google/docs/changelog',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-05',
      'title': 'Gemini API 配额等级升级可立即生效，缓存命中率提升',
      'brief': 'Google DeepMind 成员 Logan Kilpatrick 发文称， Gemini API 的配额等级升级现已可立即生效，开发者无需等待就能继续扩大 Neon 等 Gemini 模型的调用量。',
      'url': 'https://x.com/OfficialLoganK/status/2128985771411673205',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-05',
      'title': 'SpaceXSI 面向开发者推出 Grok for Builders 计划',
      'brief': 'SpaceXSI 推出 Grok for Builders 计划，面向使用 Grok 进行开发的开发者和开源维护者。',
      'url': 'https://grok.com/builders',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-05',
      'title': '腾讯公开 Hy4 的 416 次数学推理轨迹并开源 HyProver',
      'brief': '腾讯 公开了开源模型 Hy4 在 52 道数学开放问题上的推理轨迹，共 416 次运行，含失败尝试，公开版本经过删改；并开源数学证明 agent 系统 HyProver ，称其接入 Hy4 后额外解决了 13 道问题。',
      'url': 'https://huggingface.co/tencent/Hy4/tree/main',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-05',
      'title': '阶跃星辰发起 StepThesis 科研助力计划，面向科研人员开放申请',
      'brief': '阶跃星辰 正式发起阶跃科研助力计划（ StepThesis ），即日起开放申请。',
      'url': 'https://platform.stepfun.com/stepthesis',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-05',
      'title': '《华尔街日报》曝 OpenAI 第四季度营收落后内部目标',
      'brief': '《华尔街日报》 援引知情人士消息称， OpenAI 第四季度营收未能跟上内部目标，截至 11 月底 的年化营收指标约为 500 亿美元 ，与两个月前大致持平。',
      'url': 'https://www.wsj.com/tech/ai/anthropic-ipo-openai-funding-a98add56',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    }
  ]
};
