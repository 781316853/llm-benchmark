// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每 2 小时)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-12-12',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察',
    '产品应用',
    '行业动态'
  ],
  'items': [
    {
      'date': '2026-12-12',
      'title': 'OpenAI 发布 GPT-6.3 Astra，支持原生音视频理解与持续推理',
      'brief': 'OpenAI 发布旗舰模型 GPT-6.3 Astra ，重点提升编程、视觉设计与专业工作能力。在日常中等推理强度下，Astra 在代码迁移、命令行编程、科学研究、法律与金融分析等多项官方基准测试中表现领先，单任务平均成本显著低于同类竞品；在通用能力与部分前沿编程测试中略逊于部分竞品，但成本优势明显。',
      'url': 'https://openai.com/index/introducing-gpt-6-3-astra/',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-12',
      'title': 'OpenAI Codex 将重置订阅用户使用额度',
      'brief': 'OpenAI Codex 负责人 Tibo 宣布， OpenAI 将为订阅用户重置一次使用额度。重置将于太平洋标准时间 12 月 11 日 20 时 （东八区时间 12 月 12 日 12 时 ）前生效。',
      'url': 'https://x.com/thsottiaux/status/2131494304573215049',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-12',
      'title': 'Thinking Machines 开源 Inkling 2 Mini Base',
      'brief': 'Thinking Machines 发布并开源多模态基础模型 Inkling 2 Mini Base ，供研究者探索模型性格、对齐和后训练方法。该模型接受文本和图像输入，输出文本，总参数为 26.4B ，激活参数为 5.4B ，训练时使用的上下文窗口最高为 512K token 。',
      'url': 'https://thinkingmachines.ai/news/inkling-2-mini-base/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-12',
      'title': 'MiniMax 内部模型 MIM 开启小范围内测',
      'brief': 'MiniMax 宣布，内部模型 MiniMax Internal Model（MIM） 向受信任的机构、企业和研究人员开放小范围内测。',
      'url': 'https://platform.minimax.cn/activity/MIM_Companies_Institutions',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-12',
      'title': 'ACE-Music-V1-Flash 发布，代码开源、权重开放下载',
      'brief': '音乐生成模型 ACE-Music-V1-Flash 已发布，代码已开源，模型权重可从 Hugging Face 下载。用户只需描述想要的曲风，就能在自己的电脑上生成最长 10 分钟 的歌曲，也可以填入自己写的歌词。',
      'url': 'https://acemusic.ai/acemusic-v1-flash/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-12',
      'title': '商汤科技发布并开源 SenseNova-Realita',
      'brief': '商汤科技 发布并开源实时交互数字人模型 SenseNova-Realita ，公开模型权重和代码，并提供 API。',
      'url': 'https://nia.sensetime.com/',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-12',
      'title': 'DeepSeek Harness 预发布版新增聊天模式',
      'brief': 'DeepSeek Harness 在 v0.3.0-alpha.1 预发布版中新增了聊天模式。用户可以新建会话，也可以导入 DeepSeek 官网的历史对话，接着之前的话题提问。聊天模式支持思考和联网搜索，用户能查看思考过程和搜索记录。',
      'url': 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-12',
      'title': 'OpenCode Go 订阅支持赠送',
      'brief': '开源 AI 编程工具 OpenCode 支持把 OpenCode Go 订阅送给他人。',
      'url': 'https://x.com/opencode/status/2131442151129018728',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-12',
      'title': 'Earendil 正式开放 Pi 配套服务 Radius 并推出会员',
      'brief': '编程工具 Pi 开发商 Earendil 宣布，为开源 AI 编程 Agent 工具 Pi 打造的商业配套服务平台 Radius 结束数月内测，正式全面开放并推出月度会员。',
      'url': 'https://docs.earendil.com/radius/latest/membership',
      'source': '橘鸦AI早报',
      'type': '产品应用'
    },
    {
      'date': '2026-12-12',
      'title': 'Meta 推出个人 AI 助手评测基准 PSIVal',
      'brief': 'Meta Superintelligence Labs 推出个人 AI agent 评测基准 PSIVal ，在持续数周至数月的模拟生活场景中考察 agent 完成用户目标的能力。',
      'url': 'https://research.meta.ai/blog/psival',
      'source': '橘鸦AI早报',
      'type': '技术与洞察'
    },
    {
      'date': '2026-12-12',
      'title': 'OpenAI 设立全资子公司奥链（上海）供应链管理有限公司',
      'brief': '据《财经》报道， OpenAI 在中国设立了首家全资子公司 奥链（上海）供应链管理有限公司 ，注册地位于 上海自贸试验区 。',
      'url': 'https://zhidx.com/p/619606.html',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-12',
      'title': 'Anthropic 联合创始人 Tom Brown 宣布向美国儿童赠送股份',
      'brief': 'Anthropic 联合创始人 Tom Brown 宣布，他和妻子 Michelle 将把个人持有的部分 Anthropic 股份赠给近 2000 万 名美国儿童。按 Brown 的说法， 2022 年至 2026 年 出生的孩子将通过各自的 Trump Accounts 收到股份。他说，这只是夫妻俩捐赠的开始，希望更多人参与。',
      'url': 'https://x.com/NotTomBrown/status/2131402783832056235',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    },
    {
      'date': '2026-12-11',
      'title': 'Anthropic 宣布 Claude Duet 正式向订阅用户开放',
      'brief': 'Anthropic 宣布工作 agent Claude Duet 结束研究预览，向 150 多个 国家和地区的 Claude Pro 、 Max 、 Ultra 和 Team 订阅用户开放，无需排队。',
      'url': 'https://claude.com/resources/articles/claude-duet-waitlist-lifted',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-11',
      'title': 'Muse AI 宣布在中国香港上线',
      'brief': 'Muse AI 团队宣布， Muse AI 现已在中国香港上线，用户可以通过 Muse AI 官网下载应用。 Muse AI 将这款产品介绍为帮助用户完成事务的个人 AI agent 。',
      'url': 'https://x.com/Muse/status/2130847074552103313',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-11',
      'title': '硅基流动披露 siliconflow.cn 遭攻击，部分密钥有泄露风险',
      'brief': '硅基流动 披露， siliconflow.cn 平台遭遇恶意攻击，部分用户的 API Key 存在被未授权获取的风险，攻击路径目前已阻断。平台建议持有 12 月 9 日 20 点前 创建的旧版 API Key 的用户尽快更换密钥，所有未完成轮转的旧版密钥将于 2027 年 1 月 1 日 失效并清理。',
      'url': 'https://docs.siliconflow.cn/docs/release-notes/overview',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-12-11',
      'title': 'Google 推出两款 Gemini 语音转写模型',
      'brief': 'Google 发布两款语音转写模型 Gemini Transcribe 1 和 Gemini Transcribe Live 1 ，分别用于录音文件和实时对话。',
      'url': 'https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-12-11',
      'title': 'GitHub 宣布全面开放 Issue artifacts',
      'brief': 'GitHub 宣布全面开放 Issue artifacts ，用户可以将 agent 生成的内容、计划和研究等上下文直接附加到 Issue。',
      'url': 'https://blog.github.com/changelog/2026-12-10-issue-artifacts-ga',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-11',
      'title': '微信小游戏团队推出小游戏开发者助手',
      'brief': '微信小游戏团队推出 小游戏开发者助手 ，提供 VS Code 扩展和通用 Skill ，支持小游戏预览、代码上传及上线流程。',
      'url': 'https://mp.weixin.qq.com/s/2q4eTnAGBAizeR6cTXwxUw',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-12-11',
      'title': 'Google 更新 SynthID Detector，检查 C2PA 内容凭证',
      'brief': 'Google 更新 SynthID Detector ，现在会检查上传的图片、视频和音频是否带有 C2PA 内容凭证，同时继续检测 Google 及合作伙伴的 SynthID 隐形水印。合作伙伴包括 OpenAI 、 NVIDIA 、 Kakao 、 Apple 和新加入的 HeyGen 。',
      'url': 'https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    }
  ]
};
