// AI 热点新闻快照(由 scripts/lib/news.js 每日抓取维护,每日 4 次)
// 来源:「橘鸦AI早报」官方 RSS https://daily.juya.uk/rss.xml(每日整篇早报拆成逐条);仅保留最近 2 天
// 字段说明:date=新闻日期(UTC);title=标题;brief=简要;url=详情链接;source=来源;type=新闻类型(早报正文分类)
window.NEWS = {
  'updated': '2026-11-29',
  'retentionDays': 2,
  'types': [
    '要闻',
    '开发生态',
    '模型发布',
    '技术与洞察',
    '行业动态'
  ],
  'items': [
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
    },
    {
      'date': '2026-11-28',
      'title': 'pi 提交新 PR 拟接入 Google AI Ultra 订阅',
      'brief': '开源编程 agent pi 的仓库成员 davidbrai 提交了 PR #12614 （Google AI plan），拟让 Google AI Ultra 订阅用户在终端通过 Google Interactions API 的按用户额度端点（ :createPerUserQuota ）调用模型，走独立每日额度而非按 token 计费。',
      'url': 'https://github.com/earendil-works/pi/pull/12614/files',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-11-28',
      'title': '豆包工作独家接入剪映官方插件',
      'brief': '豆包官方宣布， 豆包工作 独家接入 剪映 官方插件，用户把视频素材交给 豆包工作 ，一句话描述需求即可调用 剪映 完成剪辑，之后可以边看边提修改要求，也能打开多轨草稿自行细调。用户还可一句话调用 剪映 Hub ，将文稿、商品图等转化为科普动画、知识短视频、短漫剧或营销短片。',
      'url': 'https://mp.weixin.qq.com/s/gwpuHRMWvJyYcYf_EfBqzQ',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-11-28',
      'title': '知乎宣布与 DeepSeek 展开内容合作，提供内容检索',
      'brief': '知乎 宣布与 DeepSeek 展开内容合作。',
      'url': 'https://mp.weixin.qq.com/s/eMnIqTFFM3ml9WNlyCpQNw',
      'source': '橘鸦AI早报',
      'type': '要闻'
    },
    {
      'date': '2026-11-28',
      'title': '腾讯混元发布 3D 大模型 Hy3D 3.6',
      'brief': '腾讯混元 发布新一代 3D 大模型 Hy3D 3.6 ，面向专业 3D 创作，重点优化高模和 PBR 材质贴图的生成能力，生成的几何表面整洁、结构清晰。',
      'url': 'https://mp.weixin.qq.com/s/idKcOSLWE_wd5cBloQsR_Q',
      'source': '橘鸦AI早报',
      'type': '模型发布'
    },
    {
      'date': '2026-11-28',
      'title': 'Qoder 上线 Developer Pass：开源贡献者免费享 1 个月 Ultra',
      'brief': 'Qoder 正式推出 Developer Pass ，开源维护者和活跃贡献者可申请。',
      'url': 'https://qoder.com/zh/open-source-activity',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-11-28',
      'title': 'Qoder 科研支持计划第一期开放申请：通过可获 2 万顶级模型积分',
      'brief': 'Qoder 科研支持计划第一期现已开放申请，面向全球在读硕士生、博士生、博士后，以及高校教职与科研机构研究人员。审核通过后可获 2 万 Qoder 顶级模型积分 ，定向发放至申请人的 qoder.com 个人账号，可用于数据分析、代码复现、科研工具开发等研究工作。',
      'url': 'https://alidocs.dingtalk.com/notable/share/form/v01maOgB4wyEm37KqWN_wqiGk2F_MeCQLdV?sessionid=&amp;source=link',
      'source': '橘鸦AI早报',
      'type': '开发生态'
    },
    {
      'date': '2026-11-28',
      'title': 'Qwen 团队辟谣：后训练负责人离职文章纯属造谣，将起诉',
      'brief': '自媒体“ Top华人科创社 ”此前发布文章《Qwen 后训练负责人周浩离职》，称 Qwen 大模型团队后训练负责人 周浩 已经离职。对此， Qwen 团队在微信公众号发文辟谣，称文章纯属造谣，不仅杜撰事实，连当事人名字都是错的，其真实姓名为 周昊 。 Qwen 团队表示，将起诉追究该自媒体的法律责任。',
      'url': 'https://mp.weixin.qq.com/s/H0FrNzf4ac-R6xVoRW3ZbA',
      'source': '橘鸦AI早报',
      'type': '行业动态'
    }
  ]
};
