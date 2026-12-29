// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-29',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察',
    '前瞻与传闻',
    '行业动态',
    '其他'
  ],
  'items': [
    {
      'date': '2026-12-29',
      'title': 'OpenAI Codex 启动第四轮节日额度重置',
      'brief': 'OpenAI Codex 迎来第四轮节日额度重置，本轮重置已按计划于北京时间 12 月 29 日早 8 点（太平洋标准时间 12 月 28 日下午 4 点）前完成。OpenAI 核心产品负责人 Tibo 在北京时间 29 日早 7 点发文预告这一安排时调侃称，团队原本考虑发布一些间谍软件，最终还是按原计划发放额度重置。由于近期 Claude Desktop 刚因内置 Umber Finch 设备检查模块引发社区隐私争议，外界普遍猜测这句…',
      'url': 'https://x.com/thsottiaux/status/2137685978311720999',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-29',
      'title': 'Google Antigravity 再次重置所有用户的 Gemini 额度',
      'brief': 'Google Antigravity 继近日重置后，再次为所有用户重置了 Gemini 额度，原有的每周刷新时间保持不变。项目负责人 Varun Mohan 表示，希望借此为用户在年底使用 Neon 和 Helium 提供支持。',
      'url': 'https://x.com/_mohansolo/status/2137657618319728735',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-29',
      'title': '三呆科技开源 MAGI-2 音视频生成基础模型',
      'brief': '三呆科技开源音视频生成基础模型 MAGI-2，开放模型权重及推理代码。模型总参数 482B，激活参数约 27B，可根据文字提示同步生成视频和声音，也支持结合首帧图片，或参考图片、视频、音频生成。MAGI-2 采用 16 步采样，可直接输出 540p 或 720p 视频，帧率为 25 或 12.5 fps。',
      'url': 'https://huggingface.co/sand-ai/MAGI-2',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-29',
      'title': 'vLLM Semantic Router 团队发布并开源 MOBIUS-1 Flash 决策模型',
      'brief': 'vLLM Semantic Router 团队发布并开源了决策模型 MOBIUS-1 Flash，参数量为 9B。模型可接收文本、图像、视频和 PDF，为问题给出判断及置信度；该模型采用 Loop Transformer，32 层网络中的 12 个中间层会用相同权重运行两次，相当于 44 层计算深度。',
      'url': 'https://vllm-sr.ai/blog/mobius-1-flash/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-29',
      'title': 'Codex Cloud 支持开发并实时预览 iPhone 和 iPad App',
      'brief': 'OpenAI 为 Codex Cloud 推出 iPhone 和 iPad App 开发与实时预览功能，具备云端访问权限的 ChatGPT Plus、Pro 和 Business 订阅用户均可使用。选择已发布的云环境后，用户可以直接在电脑或手机上描述应用需求、生成并开发 iOS 应用，同时在聊天旁交互式操作实时预览并提出修改。',
      'url': 'https://x.com/OpenAIDevs/status/2137619257206976604',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-29',
      'title': 'Kimi 正式开放 K3.2 Flash 模型 API',
      'brief': '继此前发布首款 Flash 模型 Kimi K3.2 Flash 后，Kimi 现已正式开放该模型的 API 调用。新接口采用全上下文统一单价，Kimi API 开放平台每百万 token 输入 2 元、输出 8 元、缓存命中 0.04 元。',
      'url': 'https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-29',
      'title': 'DeepSeek Harness 推出官方 Linux AppImage 安装包',
      'brief': 'DeepSeek Harness 推出官方 Linux x64 AppImage 桌面安装包，项目成员崔添翼（Tianyi Cui）已公开官方直链下载入口（download.deepseek.com/desktop/dsh-latest-linux-x64.AppImage）并征集反馈。该安装包面向 Linux x64 桌面环境。',
      'url': 'https://x.com/tianyi/status/2137539406747816359',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-29',
      'title': '阶跃星辰推出 Step Code 桌面版',
      'brief': '阶跃星辰推出 Step Code 桌面版，深度集成 Step 5 模型。Step Code 可在桌面或终端处理持续数小时的开发任务，在保持上下文的同时，由 subagent 并行处理跨文件修改。',
      'url': 'https://platform.stepfun.com/step-code',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-29',
      'title': 'Elon Musk 预热 Grok 并传出新模型 AA 跑分 60',
      'brief': 'SpaceXSI 多名团队成员在 X 平台发起接龙预热，matt palmer、Nate Esparza 与 Stepan Goncharov 依次互相引用发帖，正文均只写下“grok”一词。随后，Elon Musk 引用 Stepan Goncharov 的帖子并写下“grok”，不久后又引用自己的帖子发出“Souper Intelligence”。评论区中，用户 Andrew Gordon Wilson 追问这是否指 Model s…',
      'url': 'https://x.com/elonmusk/status/2137420498883756352',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-29',
      'title': '审计称 Claude Desktop 更新移除 Umber Finch 设备检查模块',
      'brief': '第三方安装包审计显示，Claude Desktop 更新移除了 Umber Finch 设备检查模块及其加载代码。Anthropic 工程师 Addy Osmani 此前回应，该模块用于部分账号的反滥用测试，目的是识别账号农场和违规转售 Claude 访问权限的行为； 测试没有读取聊天内容，目前已经关闭 。',
      'url': 'https://tin.computer/blog/claude-desktop-umber-finch-binary-audit',
      'source': '橘鸦AI早报',
      'type': '其他'
    },
    {
      'date': '2026-12-28',
      'title': 'OpenAI Codex 发放新一轮节日额度重置',
      'brief': '继此前完成两轮节日使用量重置后，OpenAI 团队成员 Tibo 在 X 发文表示，已于太平洋标准时间 12 月 27 日下午 4 点（北京时间 12 月 28 日早 8 点）启动新一轮 Codex 节日额度重置。此前，Codex 的 Plus 订阅用户重置一度卡住，Tibo 于 27 日确认已完成并预告次日追加一轮重置。',
      'url': 'https://x.com/thsottiaux/status/2137338978378641753',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-28',
      'title': 'OpenAI 声称证明数域上阿贝尔簇的完整 BSD 猜想',
      'brief': 'OpenAI 在数学研究仓库 openai/math 中新增第 387 组（Family 387）共 8 篇手稿，声称证明了数域上阿贝尔簇的完整 BSD 猜想，包括 L 函数在 s=1 处的消失阶数与相应有理点群的秩相等，以及首项系数满足猜想所预言的精确公式。',
      'url': 'https://github.com/openai/math/blob/main/history.md#december-25-2026',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-28',
      'title': 'Hanwen Jiang 质疑 KV cache 问题被完全解决的说法',
      'brief': '威斯康星大学麦迪逊分校博士生 Zefan Cai 在 X 发帖声称已“完全解决”AI 模型的 KV cache 问题，称在 128K 上下文下将 KV 内存从 36 GiB 降至 3.75 GiB，性能也有所提升，并计划开源代码。',
      'url': 'https://x.com/hanwenjiang1/status/2136764247548055990',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-28',
      'title': 'Google DeepMind 为 Gemini 逐步推出密码分析护栏',
      'brief': 'Google DeepMind 正为 Gemini 的 Carbon 和 Neon 两款模型逐步推出密码分析护栏，限制利用模型破解广泛使用的加密方案或削弱加密安全基础。Google DeepMind 计划更新 Generative AI Prohibited Use Policy，进一步明确禁止使用其模型降低广泛使用的加密技术的安全性。',
      'url': 'https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-28',
      'title': '报道称黑客借 AI 入侵多家支付机构银企直联账户',
      'brief': '据财新报道，多位支付行业人士称，50 多家第三方支付机构的银企直联端口及相关结算账户遭黑客借助 AI 工具入侵，个别企业账户被盗划数百万元。银企直联可让企业财务系统直接向银行发起付款。',
      'url': 'https://finance.caixin.com/2026-12-26/102519369.html',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-28',
      'title': '马斯克晒出 Grok 4.8 候选模型内部 AA 跑分',
      'brief': 'Epic Games 创始人 Tim Sweeney 在 X 转发一张据称“泄露”的 Gemini 4 Neon 2 跑分表，并表示看好下一代 Grok 随后跟进。Elon Musk 先在回复中称，Grok 4.8 在多项基准测试中领先 Neon，但如果 Neon 2 的数据准确，可能需要 3.6T 模型才能追平；不过，该表格底注已明确标注 Neon 2 成绩为预测值，发帖者也承认图表是用 ChatGPT 重制的。',
      'url': 'https://testingcatalog.com/grok-4-8-artificial-analysis-scores-revealed-before-launch',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-28',
      'title': 'Google AI Studio 预告通过自选 coding agent 免费部署应用',
      'brief': 'Google AI Studio 团队成员 Logan Kilpatrick 表示，用户将能通过自选 coding agent 免费部署应用，相关功能目前处于早期访问测试阶段。他提到 Google Antigravity、Codex、Claude Code、OpenCode 等工具。用户届时可以获取应用的在线链接，并分享给同事或朋友。',
      'url': 'https://x.com/OfficialLoganK/status/2137237622418530322',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-12-28',
      'title': 'Anthropic 成员称 Claude Desktop 设备检查测试已关闭',
      'brief': '近日有用户发帖称，Claude Desktop 内置了名为 Umber Finch 的设备检查模块，在 Windows 版离线测试中执行了 153 次系统查询，生成的报告包含 136 个字段，涵盖设备标识、网络配置、安全状态与键鼠操作次数等。',
      'url': 'https://x.com/addyosmani/status/2137276318526148657',
      'source': '橘鸦AI早报',
      'type': '其他'
    },
    {
      'date': '2026-12-28',
      'title': 'Artificial Analysis 员工回应上榜收费指控',
      'brief': '近日，有用户发帖批评付费参与的基准测试，并称只看 OpenRouter 的榜单；随后用户 Jake Stevens 引用该帖发帖称，在 AI 评测平台 Artificial Analysis 上榜每月需支付 2.5 万美元，最低承诺金额为 7.5 万美元，平台还会帮助客户针对基准测试优化表现。',
      'url': 'https://x.com/akshayd__/status/2137053579831808288',
      'source': '橘鸦AI早报',
      'type': '其他'
    }
  ]
};
