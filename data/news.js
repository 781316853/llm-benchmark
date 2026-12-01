// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每日 4 次)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-01',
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
      'date': '2026-12-01',
      'title': 'Anthropic CEO 宣布推迟下一代模型预训练，提出 5 项 AI 立法原则',
      'brief': 'Anthropic CEO Dario Amodei 发文呼吁为前沿 AI 研发降速，提出风险评估、强制审计、嵌入式评估员、限制递归自我改进及调控节奏 5 项立法原则，建议设 60 至 90 天 等待期，限制能力大幅提升的模型立即用于强化后续模型。',
      'url': 'https://darioamodei.com/post/we-must-pace-the-frontier-part-2',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-01',
      'title': 'OpenAI 呼吁为超级智能设动态上限，跨能力阈值前须证明安全措施',
      'brief': 'OpenAI 首席执行官 Sam Altman 与总裁 Greg Brockman 发文，提出对超级智能相对人类的智能水平设置动态上限，并要求企业跨越模型能力阈值前证明具备充分的安全保障措施。两人表示，上限可随业界对安全、防护与对齐技术的信心提升而调整，统一安全标准可避免更谨慎的企业在竞争中陷入劣势。',
      'url': 'https://openai.com/index/people-must-remain-in-control-of-the-future',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-01',
      'title': 'Google 官方正式回应封号风波',
      'brief': 'Google 回应用户 Noah 的账号被锁一事，承认自动安全系统发生误判，此次临时封禁与 Gemini 和 Antigravity 的使用无关。',
      'url': 'https://x.com/NewsFromGoogle/status/2127222026578563134',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-01',
      'title': '阶跃星辰上线旗舰模型 Step 5',
      'brief': '阶跃星辰 旗舰模型 Step 5 北京时间 12 月 1 日 0 点 起正式上线开放平台，面向 agentic work ，官方称其 token 消耗和任务成本更低。它支持 100 万 token 上下文和文本、图片、视频输入，最大输出 64K token 。 API 价格为输入 7 元／百万 token 、输出 20 元／百万 token ，与 Preview 定价一致， Plus 、 Pro 、 Max 订阅用户可直接使用。 Qod…',
      'url': 'https://platform.stepfun.ai/docs/en/guides/models/step-5',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-01',
      'title': 'SpaceXSI 将 Cursor 更名为 Grok Build，保留原标志',
      'brief': 'SpaceXSI 宣布将 Cursor 与旗下 AI 编程产品统一命名为 Grok Build ， Cursor 桌面应用同步更名并保留 Cursor 标志， IDE 、 agent 会话和第三方模型照常可用。',
      'url': 'https://grok.com/news/cursor-is-now-grok-build',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-01',
      'title': '千问发布实时语音模型Qwen-Audio-3.1-Live',
      'brief': '千问 发布全双工实时语音模型 Qwen-Audio-3.1-Live 。模型在回答时仍能听到用户补充的信息，并据此调整后续回答。',
      'url': 'https://mp.weixin.qq.com/s/4c2RjOa39oAhC9LMTjZiwQ',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-01',
      'title': '千问提升 Qwen4-Max API 输出速度，价格不变',
      'brief': '千问 宣布提升 Qwen4-Max 的 API 输出速度。千问称，该模型每秒可输出超过 100 个 token ，调用价格不变，缓存命中输入的优惠价低至每百万 token 0.5 元 。用户可通过千问 AI 平台调用 Qwen4-Max 的 API。该模型此前发布，拥有 2.4 万亿 总参数，支持原生视觉能力和百万 token 上下文窗口。',
      'url': 'https://mp.weixin.qq.com/s/Mk-TfpZz_ZgCYw9U3gAPPg',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-01',
      'title': '火山引擎推出 Seed Audio 1.5，支持参考视频配音',
      'brief': '火山引擎 推出音频创作模型 Seed Audio 1.5 ，新增视频参考能力，可根据画面生成匹配的对白、音效与音乐。',
      'url': 'https://mp.weixin.qq.com/s/uwwYZN_zCVQyOt0Y9pEZwA',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-01',
      'title': 'Mistral 发布开放权重多模态嵌入模型 Clipstral',
      'brief': 'Mistral AI 发布开放权重模型 Mistral Multimodal Embed ，又称 Clipstral ，拥有 12.4 亿 参数。',
      'url': 'https://mistral.ai/news/mistral-multimodal-embed/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-01',
      'title': '小米开源 Xiaomi-Lens-0，支持定位与图像分割',
      'brief': '小米开源 40 亿参数 的多模态模型 Xiaomi-Lens-0 ，模型基于 Qwen3.5-4B ，支持目标定位、像素级分割和视觉推理。',
      'url': 'https://xiaomi-research.github.io/xiaomi-lens-0/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-01',
      'title': 'Claude Projects 向 Team 和 Enterprise 开放公测',
      'brief': 'Claude 宣布将 Claude Projects 公开测试扩展至 Team 和 Enterprise 订阅方案。',
      'url': 'https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-01',
      'title': 'CapCut 宣布 ChatGPT 插件在美国上线',
      'brief': 'CapCut 宣布其 ChatGPT 插件现已在美国上线。',
      'url': 'https://capcut.com/resource/how-to-use-capcut-in-chatgpt',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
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
    }
  ]
};
