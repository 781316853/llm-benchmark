// 数据源:ARC-AGI-3(ARC Prize 交互式智能体推理评测,更新于 2026-12-29)
// 主渠道:https://www.datalearner.com/benchmarks/arc-agi-3(厂商官方发布成绩,Standard harness 口径)
// 补充:https://llm-stats.com/benchmarks/arc-agi-3(官方:https://arcprize.org/leaderboard)
// 渠道优先级:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像;低层级仅补缺失模型与字段,不覆盖高层级分数
// 字段说明:model=模型名;score=RHAE 相对人类行动效率(%);org=厂商;size=参数量;context=上下文;cost=API 价格;license=许可;src=数据来源渠道(datalearner/llm-stats)
// 用途:「权威基准测试」页展示,仅参考,不计入综合分/命中数。
window.ARCAGI3 = {
  'source': 'ARC-AGI-3',
  'url': 'https://llm-stats.com/benchmarks/arc-agi-3',
  'officialUrl': 'https://arcprize.org/leaderboard',
  'channelPolicy': '渠道优先级:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像;低层级仅补缺失模型与字段,不覆盖高层级分数',
  'updated': '2026-12-29',
  'refreshedAt': '2026-12-29 20:54',
  'stats': {
    'environments': 135,
    'entries': 36
  },
  'desc': 'ARC-AGI-3:ARC Prize 第三代抽象推理基准,把智能体放入无说明书的 64×64 交互式游戏环境(135 个环境,25 公开/55 半私/55 私),考察探索、世界建模、目标推断与规划;评分指标为 RHAE(相对人类行动效率,人类基线 100%)。',
  'models': [
    {
      'model': 'GPT-6.2 Astra',
      'org': 'OpenAI',
      'score': 100,
      'license': '不开源',
      'effort': '极高强度思考（无工具）',
      'date': '2026-11-17',
      'src': 'datalearner',
      'rank': 1
    },
    {
      'model': 'Claude Opus 5.6',
      'org': 'Anthropic',
      'score': 100,
      'license': '不开源',
      'effort': '最高（无工具）',
      'date': '2026-12-21',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 4.00 / $ 20.00',
      'rank': 2
    },
    {
      'model': 'GPT-6.3 Astra',
      'org': 'OpenAI',
      'score': 100,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-12-11',
      'src': 'datalearner',
      'rank': 3
    },
    {
      'model': 'GPT-6 Astra',
      'org': 'OpenAI',
      'score': 99.95,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-09-03',
      'src': 'datalearner',
      'size': '—',
      'context': '1.1M',
      'cost': '$ 10.00 / $ 50.00',
      'rank': 4
    },
    {
      'model': 'Gemini 4 Carbon',
      'org': 'Google DeepMind',
      'score': 99.09,
      'license': '不开源',
      'effort': '思考模式 Medium（无工具）',
      'date': '2026-10-28',
      'src': 'datalearner',
      'rank': 5
    },
    {
      'model': 'Gemini 4 Neon',
      'org': 'Google DeepMind',
      'score': 98.33,
      'license': '不开源',
      'effort': '极高强度思考（无工具）',
      'date': '2026-11-18',
      'src': 'datalearner',
      'rank': 6
    },
    {
      'model': 'GPT-6.2 Sol',
      'org': 'OpenAI',
      'score': 98.21,
      'license': '不开源',
      'effort': '最高（无工具）',
      'date': '2026-11-17',
      'src': 'datalearner',
      'rank': 7
    },
    {
      'model': 'Claude Fable 5.2',
      'org': 'Anthropic',
      'score': 97.72,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-11-09',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 8.00 / $ 40.00',
      'rank': 8
    },
    {
      'model': 'Gemini 4 Argon',
      'org': 'Google DeepMind',
      'score': 97.46,
      'license': '不开源',
      'effort': '思考模式 Low（无工具）',
      'date': '2026-10-13',
      'src': 'datalearner',
      'rank': 9
    },
    {
      'model': 'GPT-6.1 Sol',
      'org': 'OpenAI',
      'score': 96.37,
      'license': '不开源',
      'effort': '极高强度思考（无工具）',
      'date': '2026-09-29',
      'src': 'datalearner',
      'rank': 10
    },
    {
      'model': 'Claude Sonnet 5.6',
      'org': 'Anthropic',
      'score': 92.76,
      'license': '不开源',
      'effort': '极高强度思考（无工具）',
      'date': '2026-12-21',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 2.00 / $ 10.00',
      'rank': 11
    },
    {
      'model': 'Claude Sonnet 5.5',
      'org': 'Anthropic',
      'score': 72.44,
      'license': '不开源',
      'effort': '极高强度思考（无工具）',
      'date': '2026-09-28',
      'src': 'datalearner',
      'rank': 12
    },
    {
      'model': 'Gemini 3.8 Flash',
      'org': 'Google DeepMind',
      'score': 35,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-09-02',
      'src': 'datalearner',
      'rank': 13
    },
    {
      'model': 'Claude Opus 5',
      'org': 'Anthropic',
      'score': 30.16,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-07-24',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 5.00 / $ 25.00',
      'rank': 14
    },
    {
      'model': 'GPT-6 Sol',
      'org': 'OpenAI',
      'score': 23.03,
      'license': '不开源',
      'effort': '最高（无工具）',
      'date': '2026-09-22',
      'src': 'datalearner',
      'rank': 15
    },
    {
      'model': 'DeepSeek-V4.1-Flash-1214',
      'org': 'DeepSeek-AI',
      'score': 16.12,
      'license': '免费商用授权',
      'effort': '最高（无工具）',
      'date': '2026-12-14',
      'src': 'datalearner',
      'size': '763B',
      'context': '1.0M',
      'cost': '$ 0.30 / $ 1.20',
      'rank': 16
    },
    {
      'model': 'Grok 4.7',
      'org': 'xAI',
      'score': 10.05,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-09-21',
      'src': 'datalearner',
      'rank': 17
    },
    {
      'model': 'GPT-5.6 Sol',
      'org': 'OpenAI',
      'score': 7.78,
      'license': '不开源',
      'effort': '最高（无工具）',
      'date': '2026-06-26',
      'src': 'datalearner',
      'size': '—',
      'context': '1.1M',
      'cost': '$ 5.00 / $ 30.00',
      'rank': 18
    },
    {
      'model': 'DeepSeek-V4.1-Flash-1017',
      'org': 'DeepSeek-AI',
      'score': 5.81,
      'license': '免费商用授权',
      'effort': '最高（无工具）',
      'date': '2026-10-17',
      'src': 'datalearner',
      'rank': 19
    },
    {
      'model': 'DeepSeek-V4.1-Flash',
      'org': 'DeepSeek-AI',
      'score': 3.26,
      'license': '免费商用授权',
      'effort': '思考模式 Low（无工具）',
      'date': '2026-09-10',
      'src': 'datalearner',
      'rank': 20
    },
    {
      'model': 'Claude Haiku 5.5',
      'org': 'Anthropic',
      'score': 2.82,
      'license': '不开源',
      'effort': '最高（无工具）',
      'date': '2026-10-07',
      'src': 'datalearner',
      'rank': 21
    },
    {
      'model': 'Inkling 2 Small',
      'org': 'Thinking Machines Lab',
      'score': 2.55,
      'license': '免费商用授权',
      'effort': '极高强度思考（无工具）',
      'date': '2026-11-05',
      'src': 'datalearner',
      'rank': 22
    },
    {
      'model': 'Grok 4.6',
      'org': 'xAI',
      'score': 2.11,
      'license': '不开源',
      'effort': '极高强度思考（无工具）',
      'date': '2026-08-12',
      'src': 'datalearner',
      'rank': 23
    },
    {
      'model': 'Claude Opus 4.8',
      'org': 'Anthropic',
      'score': 1.52,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-05-28',
      'src': 'datalearner',
      'rank': 24
    },
    {
      'model': 'GPT-5.6 Terra',
      'org': 'OpenAI',
      'score': 0.65,
      'license': '不开源',
      'effort': '极高强度思考（无工具）',
      'date': '2026-06-26',
      'src': 'datalearner',
      'size': '—',
      'context': '1.1M',
      'cost': '$ 2.00 / $ 12.00',
      'rank': 25
    },
    {
      'model': 'GPT-6 Luna',
      'org': 'OpenAI',
      'score': 0.59,
      'license': '不开源',
      'effort': '最高（无工具）',
      'date': '2026-09-22',
      'src': 'datalearner',
      'rank': 26
    },
    {
      'model': 'Claude Opus 4.6',
      'org': 'Anthropic',
      'score': 0.51,
      'license': '不开源',
      'effort': '最高（无工具）',
      'date': '2026-02-05',
      'src': 'datalearner',
      'rank': 27
    },
    {
      'model': 'GPT-5.5',
      'org': 'OpenAI',
      'score': 0.43,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-04-23',
      'src': 'datalearner',
      'rank': 28
    },
    {
      'model': 'Gemini 3.1 Pro Preview',
      'org': 'Google DeepMind',
      'score': 0.42,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-02-20',
      'src': 'datalearner',
      'rank': 29
    },
    {
      'model': 'Muse Spark Open',
      'org': 'Facebook AI研究实验室',
      'score': 0.42,
      'license': '有条件免费商用；提供模型服务且连续12个月合计营收超过2000万美元须与Meta另签协议',
      'effort': '极高强度思考（无工具）',
      'date': '2026-10-15',
      'src': 'datalearner',
      'rank': 30
    },
    {
      'model': 'Grok 4.5',
      'org': 'xAI',
      'score': 0.32,
      'license': '不开源',
      'effort': '思考模式 Medium（无工具）',
      'date': '2026-07-08',
      'src': 'datalearner',
      'rank': 31
    },
    {
      'model': 'GPT-5.4',
      'org': 'OpenAI',
      'score': 0.21,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-03-05',
      'src': 'datalearner',
      'rank': 32
    },
    {
      'model': 'Opus 4.7',
      'org': 'Anthropic',
      'score': 0.18,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-04-16',
      'src': 'datalearner',
      'rank': 33
    },
    {
      'model': 'GPT-5.6 Luna',
      'org': 'OpenAI',
      'score': 0.17,
      'license': '不开源',
      'effort': '思考模式 Medium（无工具）',
      'date': '2026-06-26',
      'src': 'datalearner',
      'size': '—',
      'context': '1.1M',
      'cost': '$ 0.20 / $ 1.20',
      'rank': 34
    },
    {
      'model': 'Mercury 3',
      'org': 'Inception Labs',
      'score': 0.17,
      'license': '不开源',
      'effort': '思考模式 High（无工具）',
      'date': '2026-10-19',
      'src': 'datalearner',
      'rank': 35
    },
    {
      'model': 'Grok 4.20',
      'org': 'xAI',
      'score': 0.09,
      'license': '不开源',
      'effort': '思考模式（无工具）',
      'date': '2026-03-09',
      'src': 'datalearner',
      'rank': 36
    }
  ]
};
