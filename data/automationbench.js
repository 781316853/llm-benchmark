// 数据源:AutomationBench(Zapier 跨应用业务工作流智能体基准,更新于 2026-12-23)
// 主渠道:https://www.datalearner.com/benchmarks/automation-bench(厂商官方发布成绩转录)
// 补充:https://llm-stats.com/benchmarks/automationbench(官方:https://zapier.com/benchmarks)
// 补充:https://benchlm.ai/benchmarks/automationbench(benchlm 镜像)
// 补充:https://aireleasetracker.com/benchmark/automationbench(第三方聚合 T3,只补缺失模型)
// 官方榜说明:zapier.com/benchmarks 原始 HTML 只渲染 Top 10(其余行由前端展开),且主榜用私有 held-out 集,故仅作来源链接
// 出处校验:datalearner 转录行中 evidence 缺 sourceUrl 的按最低层级处理(src=datalearner-unsourced,仅补缺、不覆盖有出处数据)
// 渠道优先级:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像;低层级仅补缺失模型与字段,不覆盖高层级分数
// 字段说明:model=模型名;score=严格全通过率 task_completed_correctly(%);org=厂商;size=参数量;context=上下文;cost=API 价格;effort=评测模式;date=发布日期;src=数据来源渠道(datalearner/datalearner-unsourced/llm-stats/benchlm/aireleasetracker/tencent-official)
// 用途:「权威基准测试」页展示,仅参考,不计入综合分/命中数。
window.AUTOMATIONBENCH = {
  'source': 'AutomationBench',
  'url': 'https://llm-stats.com/benchmarks/automationbench',
  'officialUrl': 'https://zapier.com/benchmarks',
  'repoUrl': 'https://github.com/zapier/AutomationBench',
  'paperUrl': 'https://arxiv.org/abs/2604.18934',
  'channelPolicy': '渠道优先级:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像;低层级仅补缺失模型与字段,不覆盖高层级分数',
  'updated': '2026-12-23',
  'refreshedAt': '2026-12-23 11:18',
  'stats': {
    'tasks': 600,
    'domains': 6,
    'tools': 47,
    'entries': 83,
    'unsourced': 6
  },
  'desc': 'AutomationBench(Zapier):跨应用业务工作流智能体基准,600 个公开任务分布在 47 个模拟 SaaS 工具、6 个业务域(销售/营销/运营/客服/财务/HR),把一个真实运营请求交给智能体、再按最终环境状态做确定性断言打分(不看回复文本、无 LLM-as-judge);主指标为严格全通过率 task_completed_correctly,越高越好。分数普遍偏低,主因是「宣称完成但环境状态错误」的假自信。',
  'models': [
    {
      'model': 'Claude Opus 5.6',
      'score': 63,
      'src': 'anthropic-official',
      'org': 'Anthropic',
      'effort': '未标注',
      'date': '2026-12-21',
      'rank': 1
    },
    {
      'model': 'MiniMax M3.1 Flash',
      'org': 'MiniMaxAI',
      'score': 62.8,
      'license': '有条件免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-10-19',
      'src': 'datalearner',
      'rank': 2
    },
    {
      'rank': 3,
      'model': 'ERNIE 5.5 Flash Preview',
      'org': 'Baidu',
      'score': 61.9,
      'size': '280B',
      'context': '1.0M',
      'cost': '$ 0.28 / $ 1.13',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'model': 'DeepSeek-V4.1-Flash-1017',
      'org': 'DeepSeek-AI',
      'score': 60.5,
      'license': '免费商用授权',
      'effort': '思考档位未公开（工具）',
      'date': '2026-10-17',
      'src': 'datalearner',
      'size': '763B',
      'context': '1.0M',
      'cost': '$ 0.30 / $ 1.20',
      'rank': 4
    },
    {
      'rank': 5,
      'model': 'Mistral Large 4',
      'org': 'Mistral AI',
      'score': 59.9,
      'size': '1.1T',
      'context': '1.0M',
      'cost': '$ 0.70 / $ 2.10',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'model': 'Gemini 4 Neon',
      'org': 'Google DeepMind',
      'score': 56.3,
      'license': '不开源',
      'effort': '极高强度思考（工具）',
      'date': '2026-11-18',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 3.00 / $ 15.00',
      'rank': 6
    },
    {
      'model': 'Hy4',
      'org': '腾讯AI实验室',
      'score': 56.2,
      'license': '有条件免费商用；大型 MaaS 服务须遵守额外授权条件',
      'effort': '思考模式 High（工具）',
      'date': '2026-11-04',
      'src': 'datalearner',
      'rank': 7
    },
    {
      'model': 'Fugu Max v2',
      'org': 'Sakana AI',
      'score': 55.3,
      'license': '不开源',
      'effort': '极高强度思考（工具）',
      'date': '2026-12-15',
      'src': 'datalearner',
      'rank': 8
    },
    {
      'model': 'DeepSeek-V4.1-Flash',
      'org': 'DeepSeek-AI',
      'score': 54.8,
      'license': '免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-09-10',
      'src': 'datalearner',
      'size': '763B',
      'context': '1.0M',
      'cost': '$ 0.22 / $ 0.66',
      'rank': 9
    },
    {
      'model': 'Gemini 4 Carbon',
      'org': 'Google DeepMind',
      'score': 53.88,
      'license': '不开源',
      'effort': '思考模式 High（工具）',
      'date': '2026-10-28',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 4.00 / $ 20.00',
      'rank': 10
    },
    {
      'model': 'Atria Dawn Preview',
      'org': 'Shanghai Artificial Intelligence Laboratory',
      'score': 53.8,
      'src': 'benchlm',
      'rank': 11
    },
    {
      'model': 'MiMo-V2.6-Pro',
      'org': '小米',
      'score': 53.1,
      'license': '免费商用授权',
      'effort': '思考模式（工具）',
      'date': '2026-09-22',
      'src': 'datalearner',
      'rank': 12
    },
    {
      'model': 'Ling 3.1 Flash',
      'org': 'InclusionAI',
      'score': 52.5,
      'src': 'benchlm',
      'rank': 13
    },
    {
      'model': 'MiMo-V2.6-Flash',
      'org': '小米',
      'score': 52.3,
      'license': '免费商用授权',
      'effort': '思考模式（工具）',
      'date': '2026-09-22',
      'src': 'datalearner',
      'rank': 14
    },
    {
      'model': 'Hy4 Flash',
      'org': '腾讯AI实验室',
      'score': 52.2,
      'license': '有条件免费商用；大型 MaaS 服务须遵守额外授权条件',
      'effort': '思考模式 High（工具）',
      'date': '2026-11-16',
      'src': 'datalearner',
      'rank': 15
    },
    {
      'rank': 16,
      'model': 'Gemini Helium',
      'org': 'Google',
      'score': 52,
      'size': '—',
      'context': '1.0M',
      'cost': '$ 1.50 / $ 7.50',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'model': 'Gemini 4 Helium',
      'score': 52,
      'src': 'google-official',
      'org': 'Google DeepMind',
      'effort': 'xhigh',
      'date': '2026-12-18',
      'rank': 17
    },
    {
      'model': 'LongCat-2.5',
      'org': 'Meituan',
      'score': 51.8,
      'src': 'benchlm',
      'rank': 18
    },
    {
      'model': 'Claude Fable 5.2',
      'org': 'Anthropic',
      'score': 51.45,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-11-09',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 8.00 / $ 40.00',
      'rank': 19
    },
    {
      'model': 'Gemini 4 Argon',
      'org': 'Google DeepMind',
      'score': 51.3,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-10-13',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 4.00 / $ 20.00',
      'rank': 20
    },
    {
      'model': 'Gemini 4 Hydrogen',
      'org': 'Google DeepMind',
      'score': 51.14,
      'license': '不开源',
      'effort': '思考模式 High（工具）',
      'date': '2026-11-12',
      'src': 'datalearner',
      'rank': 21
    },
    {
      'model': 'Qwen3.8-Max-0902',
      'org': '阿里巴巴',
      'score': 50.8,
      'license': '不开源',
      'effort': '极高强度思考（工具）',
      'date': '2026-09-02',
      'src': 'datalearner-unsourced',
      'rank': 22
    },
    {
      'model': 'Ultramarine 1 Flash',
      'org': 'Paper Instruments',
      'score': 50.2,
      'src': 'benchlm',
      'rank': 23
    },
    {
      'model': 'Claude Sonnet 5.6',
      'score': 50,
      'src': 'anthropic-official',
      'org': 'Anthropic',
      'effort': '未标注',
      'date': '2026-12-21',
      'rank': 24
    },
    {
      'model': 'Qwen3.8-Flash-Next',
      'org': '阿里巴巴',
      'score': 49.3,
      'license': '有条件免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-08-26',
      'src': 'datalearner',
      'rank': 25
    },
    {
      'model': 'GLM-5.3-Flash',
      'org': '智谱AI',
      'score': 48.8,
      'license': '免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-08-26',
      'src': 'datalearner',
      'size': '320B',
      'context': '1.0M',
      'cost': '$ 0.15 / $ 0.50',
      'rank': 26
    },
    {
      'model': 'GLM-5.3',
      'org': '智谱AI',
      'score': 48.2,
      'license': '有条件免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-08-14',
      'src': 'datalearner',
      'size': '753B',
      'context': '1.0M',
      'cost': '$ 1.20 / $ 4.00',
      'rank': 27
    },
    {
      'model': 'Muse Wonder Full',
      'score': 45.4,
      'org': null,
      'src': 'aireleasetracker',
      'rank': 28
    },
    {
      'model': 'Claude Sonnet 5.5',
      'org': 'Anthropic',
      'score': 44.75,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-09-28',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 2.00 / $ 10.00',
      'rank': 29
    },
    {
      'model': 'Step 5 Preview',
      'org': 'StepFunAI',
      'score': 44,
      'license': '有条件免费商用授权（Apache-2.0 风格，附署名与商用许可条件）',
      'effort': '思考模式 High（工具）',
      'date': '2026-09-20',
      'src': 'datalearner',
      'rank': 30
    },
    {
      'model': 'Claude Opus 5.5',
      'org': 'Anthropic',
      'score': 42.47,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-09-22',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 4.00 / $ 20.00',
      'rank': 31
    },
    {
      'model': 'GPT-6 Astra',
      'org': 'OpenAI',
      'score': 41.4,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-09-03',
      'src': 'datalearner',
      'size': '—',
      'context': '1.1M',
      'cost': '$ 10.00 / $ 50.00',
      'rank': 32
    },
    {
      'model': 'GPT-6.2 Sol',
      'org': 'OpenAI',
      'score': 41.3,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-11-17',
      'src': 'datalearner',
      'rank': 33
    },
    {
      'rank': 34,
      'model': 'LFM3-1.7B',
      'org': 'Liquid AI',
      'score': 41.3,
      'size': '2B',
      'context': '—',
      'cost': '—',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'rank': 35,
      'model': 'Beam 1.0',
      'org': 'Reflection AI',
      'score': 39.3,
      'size': '501B',
      'context': '1.0M',
      'cost': '$ 0.40 / $ 1.20',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'model': 'Muse Wonder',
      'score': 39.1,
      'org': null,
      'src': 'aireleasetracker',
      'rank': 36
    },
    {
      'model': 'Muse Spark 1.2',
      'score': 38.2,
      'org': null,
      'src': 'aireleasetracker',
      'rank': 37
    },
    {
      'model': 'GPT-6 Luna',
      'org': 'OpenAI',
      'score': 38.1,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-09-22',
      'src': 'datalearner',
      'rank': 38
    },
    {
      'model': 'Beam',
      'org': 'Reflection AI',
      'score': 37,
      'license': '免费商用授权',
      'effort': '思考档位未公开（工具）',
      'date': '2026-10-05',
      'src': 'datalearner',
      'rank': 39
    },
    {
      'model': 'Ripple-65B Preview',
      'org': 'Ricursive Intelligence',
      'score': 36.4,
      'src': 'benchlm',
      'rank': 40
    },
    {
      'model': 'GPT-6 Sol',
      'org': 'OpenAI',
      'score': 33.2,
      'license': '不开源',
      'effort': '极高强度思考（工具）',
      'date': '2026-09-22',
      'src': 'datalearner',
      'rank': 41
    },
    {
      'model': 'Hy4 preview',
      'org': '腾讯AI实验室',
      'score': 32.1,
      'license': '免费商用授权',
      'effort': '思考模式 High（工具）',
      'date': '2026-08-28',
      'src': 'datalearner',
      'size': '770B',
      'context': '—',
      'cost': '—',
      'rank': 42
    },
    {
      'model': 'DeepSeek V4 Pro 0813',
      'org': 'DeepSeek-AI',
      'score': 31.8,
      'license': '免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-08-13',
      'src': 'datalearner',
      'size': '1.6T',
      'context': '1.0M',
      'cost': '$ 1.30 / $ 2.60',
      'rank': 43
    },
    {
      'model': 'GPT-6.1 Sol',
      'org': 'OpenAI',
      'score': 31.7,
      'license': '不开源',
      'effort': '思考模式 Medium（工具）',
      'date': '2026-09-29',
      'src': 'datalearner',
      'rank': 44
    },
    {
      'model': 'Claude Fable 5.1',
      'org': 'Anthropic',
      'score': 31.4,
      'license': '不开源',
      'effort': 'Max（各子任务工具配置不同）',
      'date': '2026-09-01',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 10.00 / $ 50.00',
      'rank': 45
    },
    {
      'model': 'Gemini 3.7 Flash',
      'org': 'Google DeepMind',
      'score': 30.44,
      'license': '不开源',
      'effort': '思考模式 High（工具）',
      'date': '2026-08-13',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 0.75 / $ 3.75',
      'rank': 46
    },
    {
      'model': 'Gemini 3.8 Flash',
      'org': 'Google DeepMind',
      'score': 29.68,
      'license': '不开源',
      'effort': '思考模式 Medium（工具）',
      'date': '2026-09-02',
      'src': 'datalearner',
      'rank': 47
    },
    {
      'model': 'GPT-5.6 Sol',
      'org': 'OpenAI',
      'score': 28.77,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-06-26',
      'src': 'datalearner',
      'size': '—',
      'context': '1.1M',
      'cost': '$ 5.00 / $ 30.00',
      'rank': 48
    },
    {
      'model': 'LFM2.5-24B-A2B',
      'org': 'LiquidAI',
      'score': 27.69,
      'src': 'benchlm',
      'rank': 49
    },
    {
      'model': 'Qwen3.8-Max',
      'org': '阿里巴巴',
      'score': 27.3,
      'license': '有条件免费商用授权',
      'effort': '极高强度思考（工具）',
      'date': '2026-08-03',
      'src': 'datalearner',
      'size': '2.4T',
      'context': '1.0M',
      'cost': '$ 1.65 / $ 4.95',
      'rank': 50
    },
    {
      'model': 'Claude Opus 5',
      'org': 'Anthropic',
      'score': 26.94,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-07-24',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 5.00 / $ 25.00',
      'rank': 51
    },
    {
      'model': 'DeepSeek-V4-Flash-Vision-Exp',
      'org': 'DeepSeek-AI',
      'score': 25.7,
      'license': '免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-08-21',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 0.44 / $ 1.32',
      'rank': 52
    },
    {
      'rank': 53,
      'model': 'K2 Horizon 375B-A23B',
      'org': 'Institute of Foundation Models',
      'score': 25.3,
      'size': '375B',
      'context': '—',
      'cost': '—',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'model': 'DeepSeek V4 Flash 0731',
      'org': 'DeepSeek-AI',
      'score': 25.1,
      'license': '免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-07-31',
      'src': 'datalearner',
      'size': '304B',
      'context': '1.0M',
      'cost': '$ 0.06 / $ 0.18',
      'rank': 54
    },
    {
      'model': 'GPT-5.6 Terra',
      'org': 'OpenAI',
      'score': 23.59,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-06-26',
      'src': 'datalearner',
      'size': '—',
      'context': '1.1M',
      'cost': '$ 2.00 / $ 12.00',
      'rank': 55
    },
    {
      'model': 'Kimi K3',
      'org': 'Moonshot AI',
      'score': 22.68,
      'license': '有条件免费商用授权',
      'effort': '官方报告最高值（具体推理档位未注明）',
      'date': '2026-07-16',
      'src': 'datalearner',
      'size': '2.8T',
      'context': '1.0M',
      'cost': '$ 2.85 / $ 14.25',
      'rank': 56
    },
    {
      'model': 'Muse Spark 1.3',
      'org': 'Facebook AI研究实验室',
      'score': 20.7,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-09-02',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 0.10 / $ 0.20',
      'rank': 57
    },
    {
      'model': 'DeepSeek-V4-Flash',
      'org': 'DeepSeek-AI',
      'score': 18.11,
      'license': '免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-04-24',
      'src': 'datalearner',
      'rank': 58
    },
    {
      'model': 'Claude Fable 5',
      'org': 'Anthropic',
      'score': 17.05,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-06-09',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 10.00 / $ 50.00',
      'rank': 59
    },
    {
      'model': 'GPT-5.6 Luna',
      'org': 'OpenAI',
      'score': 17.05,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-06-26',
      'src': 'datalearner',
      'size': '—',
      'context': '1.1M',
      'cost': '$ 0.20 / $ 1.20',
      'rank': 60
    },
    {
      'model': 'Gemini 3.6 Flash',
      'org': 'Google DeepMind',
      'score': 17.05,
      'license': '不开源',
      'effort': '思考模式 High（工具）',
      'date': '2026-07-21',
      'src': 'datalearner',
      'rank': 61
    },
    {
      'model': 'Claude Opus 4.8',
      'org': 'Anthropic',
      'score': 16.89,
      'license': '不开源',
      'effort': '极高强度思考（工具）',
      'date': '2026-05-28',
      'src': 'datalearner',
      'rank': 62
    },
    {
      'model': 'GPT-5.5',
      'org': 'OpenAI',
      'score': 16.59,
      'license': '不开源',
      'effort': '极高强度思考（工具）',
      'date': '2026-04-23',
      'src': 'datalearner',
      'rank': 63
    },
    {
      'model': 'Opus 4.7',
      'org': 'Anthropic',
      'score': 13.39,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-04-16',
      'src': 'datalearner',
      'rank': 64
    },
    {
      'model': 'Gemini 3.5 Flash',
      'org': 'Google DeepMind',
      'score': 13.39,
      'license': '不开源',
      'effort': '思考模式 High（工具）',
      'date': '2026-05-19',
      'src': 'datalearner',
      'rank': 65
    },
    {
      'model': 'DeepSeek-V4-Pro',
      'org': 'DeepSeek-AI',
      'score': 12.8,
      'license': '免费商用授权',
      'effort': '极高强度思考（工具）',
      'date': '2026-08-13',
      'src': 'datalearner',
      'rank': 66
    },
    {
      'model': 'Claude Haiku 5.5',
      'org': 'Anthropic',
      'score': 12.02,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-10-07',
      'src': 'datalearner',
      'rank': 67
    },
    {
      'model': 'GPT-5.4',
      'org': 'OpenAI',
      'score': 11.57,
      'license': '不开源',
      'effort': '极高强度思考（工具）',
      'date': '2026-03-05',
      'src': 'datalearner',
      'rank': 68
    },
    {
      'model': 'Claude Sonnet 5',
      'org': 'Anthropic',
      'score': 10.65,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-06-30',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 2.00 / $ 10.00',
      'rank': 69
    },
    {
      'model': 'Gemini 3.1 Pro Preview',
      'org': 'Google DeepMind',
      'score': 8.68,
      'license': '不开源',
      'effort': '思考模式 High（工具）',
      'date': '2026-02-20',
      'src': 'datalearner',
      'rank': 70
    },
    {
      'model': 'GLM-5.2',
      'org': '智谱AI',
      'score': 7.76,
      'license': '免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-06-13',
      'src': 'datalearner',
      'rank': 71
    },
    {
      'model': 'GLM 5.1',
      'org': '智谱AI',
      'score': 6.2,
      'license': '免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-03-27',
      'src': 'datalearner',
      'rank': 72
    },
    {
      'model': 'Claude Sonnet 4.6',
      'org': 'Anthropic',
      'score': 5.33,
      'license': '不开源',
      'effort': '最高（工具）',
      'date': '2026-02-17',
      'src': 'datalearner',
      'rank': 73
    },
    {
      'model': 'MiniMax M3',
      'org': 'MiniMaxAI',
      'score': 4.87,
      'license': '不可以商用',
      'effort': '最高（工具）',
      'date': '2026-06-01',
      'src': 'datalearner',
      'rank': 74
    },
    {
      'model': 'Qwen3.6-Plus',
      'org': '阿里巴巴',
      'score': 4.3,
      'license': '不开源',
      'effort': '思考模式 High（工具）',
      'date': '2026-04-01',
      'src': 'datalearner',
      'rank': 75
    },
    {
      'model': 'Gemini 3.5 Flash-Lite',
      'org': 'Google DeepMind',
      'score': 3.96,
      'license': '不开源',
      'effort': '思考模式 Medium（工具）',
      'date': '2026-07-21',
      'src': 'datalearner',
      'rank': 76
    },
    {
      'model': 'Qwen3.7-Plus',
      'org': '阿里巴巴',
      'score': 3.7,
      'license': '不开源',
      'effort': '官方报告最高值（具体推理档位未注明）',
      'date': '2026-05-31',
      'src': 'datalearner',
      'rank': 77
    },
    {
      'model': 'Kimi K2.7 Code',
      'org': 'Moonshot AI',
      'score': 3.2,
      'license': '免费商用授权',
      'effort': '官方报告最高值（具体推理档位未注明）',
      'date': '2026-06-12',
      'src': 'datalearner',
      'rank': 78
    },
    {
      'model': 'Kimi K2.6',
      'org': 'Moonshot AI',
      'score': 2.59,
      'license': '免费商用授权',
      'effort': '官方报告最高值（具体推理档位未注明）',
      'date': '2026-04-20',
      'src': 'datalearner',
      'rank': 79
    },
    {
      'model': 'Gemma 4 31B',
      'org': 'Google DeepMind',
      'score': 1.7,
      'license': '免费商用授权',
      'effort': '最高（工具）',
      'date': '2026-04-02',
      'src': 'datalearner',
      'rank': 80
    },
    {
      'model': 'Haiku 4.5',
      'org': 'Anthropic',
      'score': 0.46,
      'license': '不开源',
      'effort': '官方报告最高值（具体推理档位未注明）',
      'date': '2025-10-15',
      'src': 'datalearner',
      'rank': 81
    },
    {
      'model': 'MiniMax-M2.7',
      'org': 'MiniMaxAI',
      'score': 0.46,
      'license': '不可以商用',
      'effort': '思考模式 High（工具）',
      'date': '2026-03-18',
      'src': 'datalearner',
      'rank': 82
    },
    {
      'model': 'GPT OSS 120B',
      'org': 'OpenAI',
      'score': 0.15,
      'license': '免费商用授权',
      'effort': '思考模式 High（工具）',
      'date': '2025-08-06',
      'src': 'datalearner',
      'rank': 83
    }
  ]
};
