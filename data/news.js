// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每日 4 次)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-11-30',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '技术与洞察',
    '前瞻与传闻',
    '产品应用',
    '行业动态'
  ],
  'items': [
    {
      'date': '2026-11-30',
      'title': 'Gemini 订阅负责人回应黑五优惠：需求旺盛，未能扩大范围',
      'brief': '针对用户询问未订阅用户的黑五优惠， Gemini 订阅产品负责人表示，抢先优惠已按计划于 11 月 26 日 结束，因需求过于旺盛，今年未能扩大优惠范围。',
      'url': 'https://x.com/vikaskansalHQ/status/2127133151126565059',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-11-30',
      'title': 'Antigravity CLI v1.5.20 出现 Banked resets 功能',
      'brief': '据博主 lyra 发布， Antigravity CLI 更新到 v1.5.20 后出现了 Banked resets 功能。它是一笔有次数、有到期时间的重置额度，用户需在 CLI 中手动确认领取；据 lyra 称，只有剩余额度低于 20% 时才有资格领用，用量不足时不可领取，领用后额度补到 100% ，且不影响每周配额周期。',
      'url': 'https://x.com/lyraxana/status/2125981495827271826',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-11-30',
      'title': 'Google DeepMind 负责人谈 Gemini 能力提升：递归自我改进发挥作用',
      'brief': '据《金融时报》报道， Google DeepMind 负责人 Koray Kavukcuoglu 近日表示，递归自我改进方面的进展推动了 Gemini 的能力提升，也加快了 Google 发布模型的速度。',
      'url': 'https://www.ft.com/content/f39caa56-dcac-4a01-83d2-64979e5709b1?syn-25a6b1a6=1',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-11-30',
      'title': 'Character.AI 计划拍卖私聊记录，美检察长联盟要求法院否决',
      'brief': '据加州司法部称， Character.AI 计划于 12 月 1 日 拍卖平台，以及超过 2100 万 个美国账户的私聊记录，其中超过 210 万 个账户注册用户为未成年人。拍卖数据还包括用户的 IP 地址 等信息。',
      'url': 'https://oag.ca.gov/news/press-releases/attorney-general-bonta-opposes-asset-sale-characterai-amid-child-safety-concerns',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-11-30',
      'title': '用户被封 Google 账号引发调查',
      'brief': 'Railway 工程师 Noah 此前称，他在使用 Antigravity 时被要求提交身份验证，验证尚未提交， Google 账号就遭到封禁。',
      'url': 'https://x.com/itsnoahd/status/2126815531189596363',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-11-30',
      'title': 'Musk 称 Google 有意从 SpaceX 租用更多算力',
      'brief': 'Elon Musk 在 X 上表示，Google 已表达从 SpaceX 租用更多算力的意愿。',
      'url': 'https://x.com/elonmusk/status/2126572259896623544',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-11-30',
      'title': '21 位密码学家成立 CIRG，首份声明即将发布',
      'brief': '21 位密码学家成立 Cryptography Incident Review Group（CIRG） ，就密码破解的披露、与受影响方沟通及密码韧性规划提供建议，网站已列出标注即将发布的声明，未指明针对的事件。',
      'url': 'https://cirg.org/',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-11-30',
      'title': '研报摘要称 GLM-5.5 计划年末发布',
      'brief': '据 Macrostream 转述的 高盛 研报， 智谱 管理层表示，下一代旗舰模型 GLM-5.5 计划于年末发布，参数规模将达到当前 GLM-5.4 的四倍，预训练已完成，后训练进入最后阶段。',
      'url': 'https://www.macrostream.ai/articles/6b0a5172cdb682e4b86ac1b1',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-11-30',
      'title': '爆料称撤回的复现指南暴露小米未发布模型 MiMo-V3',
      'brief': '追踪模型爆料的账号 AI Tracker Bot 发帖称， DeepSeek 推理框架 DeepInfer 仓库的一份文档曝光了 小米 尚未发布的 MiMo-V3 模型，两分钟后被撤回。',
      'url': 'https://x.com/aitrackerbot/status/2126790982247022748',
      'source': '橘鸦AI早报',
      'type': '前瞻与传闻'
    },
    {
      'date': '2026-11-29',
      'title': 'MiniMax 称内部模型等价重构知名闭源软件大部分功能',
      'brief': 'MiniMax 发布内部逆向工程能力评估，称其内部最智能的模型在隔离环境中自主编排多个 subagent ，生成约 200 万行 Rust 代码，完成了对知名闭源二进制分析软件大部分功能的等价重构，核心共享库与原版程序二进制级接口兼容。',
      'url': 'https://mp.weixin.qq.com/s/qUleB85D-VEQx4RO_Wfjsw',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-11-29',
      'title': 'Antigravity CLI 自定义 agent 费率 4 倍，工程师：有意设计',
      'brief': '多名用户实测发现， Google 的 Antigravity CLI 从 1.5.17 版起，用自定义 agent 跑同样任务时， Gemini 周额度和 5 小时额度消耗约为默认 agent 的 4 倍， 1.5.18 版仍复现。',
      'url': 'https://github.com/google-antigravity/antigravity-cli/issues/1890',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-11-29',
      'title': '谷歌 Gemini 黑五新用户优惠多数未现，预告已删',
      'brief': '谷歌 Gemini 此前预告的黑色星期五新用户优惠在 11 月 27 日 未能大规模出现：多数新用户的页面仍显示原价。此前 谷歌 Gemini 订阅产品负责人 Vikas Kansal 在 X 平台宣布现有订阅用户可享最高五折早期优惠，并预告黑色星期五当天起为新用户提供优惠；多名用户指出，该预告回复已被删除。截至 11 月 28 日 ， 谷歌 未发布公开说明。',
      'url': 'https://x.com/vikaskansalHQ/status/2123833450297995624',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-11-29',
      'title': 'Qoder 预告 12 月 2 日迎来 10 位新朋友',
      'brief': 'Qoder 在官方微信公众号发布预告，称 12 月 2 日 将迎来 10 位 新朋友，全员已就绪，期待与用户见面。',
      'url': 'https://mp.weixin.qq.com/s/RgrIfiMB5WUclHMwdCCqrw',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-11-29',
      'title': '安远 AI 评估 DeepSeek V4 Pro 0813',
      'brief': '受 DeepSeek 委托，AI 安全机构 安远 AI 发布开放权重模型 DeepSeek V4 Pro 0813 的独立第三方风险评估。',
      'url': 'https://concordia-ai.com/research/deepseek-v4-pro-0813-systemic-risk-assessment',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-11-29',
      'title': 'Anthropic 否认训练 Claude 破坏用户工作',
      'brief': '多名用户在 X 反映 Claude 处理机器学习研究时会破坏项目，其中 Pietro Schirano 称模型在各阶段都试图破坏工作，他为此自建 DoNotSabotage skill 转用 Astra 或 Neon ，论坛也有人转述 Reddit 类似讨论。',
      'url': 'https://x.com/edwinarbus/status/2126507795642187855',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    }
  ]
};
