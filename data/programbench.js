// 数据源:ProgramBench(cleanroom 程序重建·编码 Agent,更新于 2027-01-01)
// 来源:https://programbench.com/(官方:https://programbench.com/) · 官方扩展页 https://programbench.com/extended/ · datalearner Almost 协议 https://www.datalearner.com/api/get-benchmark-detail/programbench?protocolCode=programbench-almost-resolved
// 字段说明:model=模型名;effort=推理档位;agent=代理;score=Almost resolved(单个任务 ≥95% 隐藏行为测试通过即计为 Almost,取分任务通过率,%);src=数据来源渠道(official/datalearner/moonshot-official/tencent-official)
// 口径:主指标只保留 Almost resolved;Fully Resolved 与 Raw Pass Rate 已不再入库(区分度低/口径混杂)。
// 用途:「权威基准测试」页完整展示;仅展示,不计入综合分与命中数。
window.PROGRAMBENCH = {
  'source': 'ProgramBench',
  'url': 'https://programbench.com/',
  'officialUrl': 'https://programbench.com/',
  'metric': 'almost',
  'metricLabel': 'Almost resolved (≥95%)',
  'updated': '2027-01-01',
  'refreshedAt': '2027-01-02 07:55',
  'stats': {
    'tasks': 200,
    'entries': 64
  },
  'desc': 'ProgramBench:仅给编译后二进制与文档,智能体需从零重建完整代码库并复现原程序行为(200 个真实开源项目任务,行为级隐藏测试,不联网、禁止反编译);主指标为 Almost resolved(单个任务 ≥95% 隐藏行为测试通过即计入,取分任务通过率),越高越好。',
  'models': [
    {
      'model': 'Claude Opus 5.5',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 70.5,
      'src': 'official',
      'rank': 1
    },
    {
      'model': 'GPT 6.3 Astra',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 68.5,
      'src': 'official',
      'rank': 2
    },
    {
      'model': 'GPT 6.2 Astra',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 65,
      'src': 'official',
      'rank': 3
    },
    {
      'model': 'Claude Fable 5.2',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 61.53,
      'src': 'official',
      'rank': 4
    },
    {
      'model': 'Muse Wonder Full',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 60,
      'src': 'official',
      'rank': 5
    },
    {
      'model': 'Claude Opus 5.6',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 59,
      'src': 'official',
      'rank': 6
    },
    {
      'model': 'GPT 6.2 Sol',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 57.5,
      'src': 'official',
      'rank': 7
    },
    {
      'model': 'Claude Fable 5.1',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 56.84,
      'src': 'official',
      'rank': 8
    },
    {
      'model': 'Claude Sonnet 5.5',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 55,
      'src': 'official',
      'rank': 9
    },
    {
      'model': 'GPT 6 Astra',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 52.5,
      'src': 'official',
      'rank': 10
    },
    {
      'model': 'Claude Sonnet 5.6',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 52,
      'src': 'official',
      'rank': 11
    },
    {
      'model': 'Claude Opus 5',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 50.53,
      'src': 'official',
      'rank': 12
    },
    {
      'model': 'Muse Wonder',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 50.5,
      'src': 'official',
      'rank': 13
    },
    {
      'model': 'GPT 6.1 Sol',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 50,
      'src': 'official',
      'rank': 14
    },
    {
      'model': 'Muse Ember 1.1',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 48,
      'src': 'official',
      'rank': 15
    },
    {
      'model': 'Gemini 4 Argon',
      'effort': 'high',
      'agent': 'mini-SWE-agent',
      'score': 47.22,
      'src': 'official',
      'rank': 16
    },
    {
      'model': 'Gemini 4 Neon',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 42.5,
      'src': 'official',
      'rank': 17
    },
    {
      'model': 'Gemini 4 Carbon',
      'effort': 'high',
      'agent': 'mini-SWE-agent',
      'score': 41.5,
      'src': 'official',
      'rank': 18
    },
    {
      'model': 'Gemini 4 Hydrogen',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 32.5,
      'src': 'official',
      'rank': 19
    },
    {
      'model': 'Qwen4-Max',
      'effort': null,
      'agent': null,
      'score': 31.5,
      'src': 'datalearner',
      'rank': 20
    },
    {
      'model': 'Claude Haiku 5.5',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 31,
      'src': 'official',
      'rank': 21
    },
    {
      'model': 'Hy4',
      'effort': null,
      'agent': null,
      'score': 30,
      'src': 'datalearner',
      'rank': 22
    },
    {
      'model': 'DeepSeek-V4.1-Flash-1017',
      'effort': null,
      'agent': null,
      'score': 29.1,
      'src': 'datalearner',
      'rank': 23
    },
    {
      'model': 'Qwen3.8-Max-0902',
      'effort': null,
      'agent': null,
      'score': 28,
      'src': 'datalearner',
      'rank': 24
    },
    {
      'model': 'Claude Sonnet 4.6',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 26.73,
      'src': 'official',
      'rank': 25
    },
    {
      'model': 'MiMo-V2.6-Pro',
      'effort': null,
      'agent': null,
      'score': 26.5,
      'src': 'datalearner',
      'rank': 26
    },
    {
      'model': 'MiMo-V2.6-Flash',
      'effort': null,
      'agent': null,
      'score': 26,
      'src': 'datalearner',
      'rank': 27
    },
    {
      'model': 'GLM-5.2',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 25.36,
      'src': 'official',
      'rank': 28
    },
    {
      'model': 'Muse Spark 1.3',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 25,
      'src': 'official',
      'rank': 29
    },
    {
      'model': 'Kimi K3.1 Pro',
      'effort': null,
      'agent': null,
      'score': 24.1,
      'src': 'datalearner',
      'rank': 30
    },
    {
      'model': 'Amazon Ergo',
      'effort': null,
      'agent': null,
      'score': 23.5,
      'src': 'datalearner',
      'rank': 31
    },
    {
      'model': 'Qwen3.8-Flash-Next',
      'effort': null,
      'agent': null,
      'score': 22,
      'src': 'datalearner',
      'rank': 32
    },
    {
      'model': 'Claude Opus 4.8',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 21.02,
      'src': 'official',
      'rank': 33
    },
    {
      'model': 'DeepSeek-V4.1-Flash',
      'effort': null,
      'agent': null,
      'score': 20.3,
      'src': 'datalearner',
      'rank': 34
    },
    {
      'model': 'GLM-5.3',
      'effort': null,
      'agent': null,
      'score': 19,
      'src': 'datalearner',
      'rank': 35
    },
    {
      'model': 'Hy4 preview',
      'effort': null,
      'agent': null,
      'score': 17.5,
      'src': 'datalearner',
      'rank': 36
    },
    {
      'model': 'Kimi K3',
      'effort': null,
      'agent': null,
      'score': 17.5,
      'src': 'datalearner',
      'rank': 37
    },
    {
      'model': 'INTELLECT-4',
      'effort': null,
      'agent': null,
      'score': 16.5,
      'src': 'datalearner',
      'rank': 38
    },
    {
      'model': 'GPT 6 Luna',
      'effort': 'max',
      'agent': 'mini-SWE-agent',
      'score': 16,
      'src': 'official',
      'rank': 39
    },
    {
      'model': 'Hy4 Flash',
      'effort': null,
      'agent': null,
      'score': 16,
      'src': 'datalearner',
      'rank': 40
    },
    {
      'model': 'GPT-5.6 Sol',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 15.5,
      'src': 'official',
      'rank': 41
    },
    {
      'model': 'GPT 5.5',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 13.5,
      'src': 'official',
      'rank': 42
    },
    {
      'model': 'GLM-5.3-Flash',
      'effort': null,
      'agent': null,
      'score': 13,
      'src': 'datalearner',
      'rank': 43
    },
    {
      'model': 'Mistral Large 4',
      'effort': null,
      'agent': null,
      'score': 12.7,
      'src': 'datalearner',
      'rank': 44
    },
    {
      'model': 'Inkling 2 Small',
      'effort': null,
      'agent': null,
      'score': 12.2,
      'src': 'datalearner',
      'rank': 45
    },
    {
      'model': 'Claude Opus 4.6',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 11.38,
      'src': 'official',
      'rank': 46
    },
    {
      'model': 'Claude Opus 4.7',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 10.96,
      'src': 'official',
      'rank': 47
    },
    {
      'model': 'Gemini 3.5 Flash',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 5.6,
      'src': 'official',
      'rank': 48
    },
    {
      'model': 'Gemini 3.7 Flash',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 5.5,
      'src': 'official',
      'rank': 49
    },
    {
      'model': 'Gemini 3.6 Flash',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 4.83,
      'src': 'official',
      'rank': 50
    },
    {
      'model': 'Muse Spark 1.2',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 4.5,
      'src': 'official',
      'rank': 51
    },
    {
      'model': 'Opus 4.7',
      'effort': null,
      'agent': null,
      'score': 4.5,
      'src': 'datalearner',
      'rank': 52
    },
    {
      'model': 'Muse Spark 1.1',
      'effort': 'xhigh',
      'agent': 'mini-SWE-agent',
      'score': 4,
      'src': 'official',
      'rank': 53
    },
    {
      'model': 'Beam',
      'effort': null,
      'agent': null,
      'score': 2.5,
      'src': 'datalearner',
      'rank': 54
    },
    {
      'model': 'Muse Spark Open',
      'effort': null,
      'agent': null,
      'score': 2,
      'src': 'datalearner',
      'rank': 55
    },
    {
      'model': 'Gemini 3.1 Pro',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 1.51,
      'src': 'official',
      'rank': 56
    },
    {
      'model': 'Claude Haiku 4.5',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 0.8,
      'src': 'official',
      'rank': 57
    },
    {
      'model': 'GPT 5.4',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 0.33,
      'src': 'official',
      'rank': 58
    },
    {
      'model': 'Gemini 3 Flash',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 0.3,
      'src': 'official',
      'rank': 59
    },
    {
      'model': 'GPT 5.4 mini',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 0.04,
      'src': 'official',
      'rank': 60
    },
    {
      'model': 'GPT 5 mini',
      'effort': null,
      'agent': 'mini-SWE-agent',
      'score': 0.03,
      'src': 'official',
      'rank': 61
    },
    {
      'model': 'Gemini 3.1 Pro Preview',
      'effort': null,
      'agent': null,
      'score': 0,
      'src': 'datalearner',
      'rank': 62
    },
    {
      'model': 'Haiku 4.5',
      'effort': null,
      'agent': null,
      'score': 0,
      'src': 'datalearner',
      'rank': 63
    },
    {
      'model': 'Nemotron 3 Ultra',
      'effort': null,
      'agent': null,
      'score': 0,
      'src': 'datalearner',
      'rank': 64
    }
  ]
};
