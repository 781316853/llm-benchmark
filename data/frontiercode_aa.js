// 数据源:FrontierCode-AA 2.0(Artificial Analysis 复测 · 生产级代码质量,抓取于 2027-01-01)
// 来源:https://www.benchleader.com/zh/benchmarks/aa_frontiercode_20(官方:https://artificialanalysis.ai/evaluations/frontiercode-2-0)
// 字段:models[]=模型级主榜(每模型取最优档位);configs[]=源站全表 model×档位配置
//      score=FrontierCode-AA 2.0 分(%,0-100);effort=推理档位;configs=该模型配置数
// 口径:AA 按自有协议复测 Cognition FrontierCode 2.0(132 题,按维护者是否愿意合并改动评分),
//      与 Cognition 官方 FrontierCode 2.0 分数不可直接比较。
// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。
window.FRONTIERCODE_AA = {
  'source': 'FrontierCode-AA 2.0',
  'url': 'https://www.benchleader.com/zh/benchmarks/aa_frontiercode_20',
  'officialUrl': 'https://artificialanalysis.ai/evaluations/frontiercode-2-0',
  'boardUrl': 'https://www.benchleader.com/zh/benchmarks/aa_frontiercode_20',
  'version': '2.0',
  'updated': '2027-01-01',
  'refreshedAt': '2027-01-02 00:51',
  'dataDate': '2027-01-01',
  'stats': {
    'tasks': 132,
    'entries': 225,
    'models': 115
  },
  'desc': 'FrontierCode-AA 2.0(Artificial Analysis):Cognition FrontierCode 2.0 的 AA 复测版,132 道来自真实开源仓库的编程任务,以维护者是否愿意合并改动来评分,用于 AA Intelligence Index v5;本表每模型取最优档位,展开可看全部 model×档位配置,分数越高越好。',
  'models': [
    {
      'model': 'Claude Opus 5.6',
      'effort': 'low',
      'score': 54.3,
      'developer': 'Anthropic',
      'configs': 5,
      'src': 'aggregate',
      'rank': 1
    },
    {
      'model': 'Claude Sonnet 5.6',
      'effort': 'high',
      'score': 52.4,
      'developer': 'Anthropic',
      'configs': 5,
      'src': 'aggregate',
      'rank': 2
    },
    {
      'model': 'Claude Fable 5.2',
      'effort': 'high',
      'score': 49.1,
      'developer': 'Anthropic',
      'configs': 5,
      'src': 'aggregate',
      'rank': 3
    },
    {
      'model': 'GPT-6.2 Astra',
      'effort': 'xhigh',
      'score': 49,
      'developer': 'OpenAI',
      'configs': 5,
      'src': 'aggregate',
      'rank': 4
    },
    {
      'model': 'GPT-6.3 Astra',
      'effort': 'max',
      'score': 48.4,
      'developer': 'OpenAI',
      'configs': 6,
      'src': 'aggregate',
      'rank': 5
    },
    {
      'model': 'Grok 5',
      'effort': 'high',
      'score': 47.8,
      'developer': 'SpaceXSI',
      'configs': 4,
      'src': 'aggregate',
      'rank': 6
    },
    {
      'model': 'Claude Opus 5.5',
      'effort': 'max',
      'score': 46.9,
      'developer': 'Anthropic',
      'configs': 5,
      'src': 'aggregate',
      'rank': 7
    },
    {
      'model': 'Gemini 4 Neon',
      'effort': 'xhigh',
      'score': 44.4,
      'developer': 'Google',
      'configs': 4,
      'src': 'aggregate',
      'rank': 8
    },
    {
      'model': 'GPT-6.2 Sol',
      'effort': 'max',
      'score': 44.4,
      'developer': 'OpenAI',
      'configs': 5,
      'src': 'aggregate',
      'rank': 9
    },
    {
      'model': 'GPT-6 Astra',
      'effort': 'max',
      'score': 42.4,
      'developer': 'OpenAI',
      'configs': 5,
      'src': 'aggregate',
      'rank': 10
    },
    {
      'model': 'GPT-6.1 Terra',
      'effort': 'max',
      'score': 42.1,
      'developer': 'OpenAI',
      'configs': 6,
      'src': 'aggregate',
      'rank': 11
    },
    {
      'model': 'Claude Sonnet 5.5',
      'effort': 'max',
      'score': 41.9,
      'developer': 'Anthropic',
      'configs': 5,
      'src': 'aggregate',
      'rank': 12
    },
    {
      'model': 'Gemini 4 Carbon',
      'effort': 'high',
      'score': 40.6,
      'developer': 'Google',
      'configs': 3,
      'src': 'aggregate',
      'rank': 13
    },
    {
      'model': 'GPT-6.1 Sol',
      'effort': 'max',
      'score': 40.6,
      'developer': 'OpenAI',
      'configs': 5,
      'src': 'aggregate',
      'rank': 14
    },
    {
      'model': 'Gemini Helium',
      'effort': 'xhigh',
      'score': 40.2,
      'developer': 'Google',
      'configs': 5,
      'src': 'aggregate',
      'rank': 15
    },
    {
      'model': 'Gemini 4 Hydrogen',
      'effort': 'xhigh',
      'score': 39,
      'developer': 'Google',
      'configs': 4,
      'src': 'aggregate',
      'rank': 16
    },
    {
      'model': 'Muse Wonder Full',
      'effort': 'max',
      'score': 37.8,
      'developer': 'Meta',
      'configs': 1,
      'src': 'aggregate',
      'rank': 17
    },
    {
      'model': 'GPT-6 Sol',
      'effort': 'max',
      'score': 35.6,
      'developer': 'OpenAI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 18
    },
    {
      'model': 'Claude Fable 5.1',
      'effort': 'xhigh',
      'score': 35.5,
      'developer': 'Anthropic',
      'configs': 5,
      'src': 'aggregate',
      'rank': 19
    },
    {
      'model': 'Claude Haiku 5.5',
      'effort': 'max',
      'score': 34.9,
      'developer': 'Anthropic',
      'configs': 5,
      'src': 'aggregate',
      'rank': 20
    },
    {
      'model': 'MiniMax M4',
      'effort': 'max',
      'score': 32.9,
      'developer': 'MiniMax',
      'configs': 5,
      'src': 'aggregate',
      'rank': 21
    },
    {
      'model': 'SubQ Savant 1.5',
      'effort': 'max',
      'score': 31.9,
      'developer': 'Subquadratic',
      'configs': 1,
      'src': 'aggregate',
      'rank': 22
    },
    {
      'model': 'Claude Opus 5',
      'effort': 'max',
      'score': 31.2,
      'developer': 'Anthropic',
      'configs': 1,
      'src': 'aggregate',
      'rank': 23
    },
    {
      'model': 'Hy4',
      'effort': 'high',
      'score': 31.2,
      'developer': 'Tencent',
      'configs': 1,
      'src': 'aggregate',
      'rank': 24
    },
    {
      'model': 'Kimi K3.2 Flash',
      'effort': 'max',
      'score': 30.3,
      'developer': 'Moonshot AI',
      'configs': 5,
      'src': 'aggregate',
      'rank': 25
    },
    {
      'model': 'Muse Ember 1.1',
      'effort': 'max',
      'score': 29.7,
      'developer': 'Meta',
      'configs': 3,
      'src': 'aggregate',
      'rank': 26
    },
    {
      'model': 'Grok 4.7',
      'effort': 'xhigh',
      'score': 28.9,
      'developer': 'SpaceXSI',
      'configs': 3,
      'src': 'aggregate',
      'rank': 27
    },
    {
      'model': 'Ergo 1.0',
      'effort': 'default',
      'score': 28.8,
      'developer': 'Amazon',
      'configs': 1,
      'src': 'aggregate',
      'rank': 28
    },
    {
      'model': 'DeepSeek V4.1 Flash 1214',
      'effort': 'max',
      'score': 28.4,
      'developer': 'DeepSeek',
      'configs': 4,
      'src': 'aggregate',
      'rank': 29
    },
    {
      'model': 'DeepSeek V4.1 Flash 1017',
      'effort': 'max',
      'score': 28.2,
      'developer': 'DeepSeek',
      'configs': 3,
      'src': 'aggregate',
      'rank': 30
    },
    {
      'model': 'GLM-5.4',
      'effort': 'max',
      'score': 28.2,
      'developer': 'Zhipu AI',
      'configs': 3,
      'src': 'aggregate',
      'rank': 31
    },
    {
      'model': 'Mistral 5 Nano',
      'effort': 'max',
      'score': 28.2,
      'developer': 'Mistral AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 32
    },
    {
      'model': 'Muse Wonder',
      'effort': 'max',
      'score': 27.9,
      'developer': 'Meta',
      'configs': 2,
      'src': 'aggregate',
      'rank': 33
    },
    {
      'model': 'Qwen3.8 Flash Next',
      'effort': 'default',
      'score': 27.1,
      'developer': 'Alibaba',
      'configs': 1,
      'src': 'aggregate',
      'rank': 34
    },
    {
      'model': 'Muse Ember',
      'effort': 'max',
      'score': 27,
      'developer': 'Meta',
      'configs': 2,
      'src': 'aggregate',
      'rank': 35
    },
    {
      'model': 'Qwen4 Max',
      'effort': 'xhigh',
      'score': 26.5,
      'developer': 'Alibaba',
      'configs': 1,
      'src': 'aggregate',
      'rank': 36
    },
    {
      'model': 'Muse Glimmer 1.5',
      'effort': 'xhigh',
      'score': 26.2,
      'developer': 'Meta',
      'configs': 1,
      'src': 'aggregate',
      'rank': 37
    },
    {
      'model': 'Gemini 4 Argon',
      'effort': 'high',
      'score': 25.7,
      'developer': 'Google',
      'configs': 2,
      'src': 'aggregate',
      'rank': 38
    },
    {
      'model': 'Kimi K3.1 Pro',
      'effort': 'max',
      'score': 25.5,
      'developer': 'Moonshot AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 39
    },
    {
      'model': 'Inkling 2 Small',
      'effort': 'xhigh',
      'score': 25.4,
      'developer': 'Thinking Machines',
      'configs': 1,
      'src': 'aggregate',
      'rank': 40
    },
    {
      'model': 'GPT-6 Luna',
      'effort': 'max',
      'score': 25.2,
      'developer': 'OpenAI',
      'configs': 6,
      'src': 'aggregate',
      'rank': 41
    },
    {
      'model': 'Step 5',
      'effort': 'default',
      'score': 25.1,
      'developer': 'StepFun',
      'configs': 1,
      'src': 'aggregate',
      'rank': 42
    },
    {
      'model': 'Mistral 5 Flash',
      'effort': 'max',
      'score': 24.9,
      'developer': 'Mistral AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 43
    },
    {
      'model': 'MiMo-V2.6-Pro',
      'effort': 'default',
      'score': 24,
      'developer': 'Xiaomi',
      'configs': 1,
      'src': 'aggregate',
      'rank': 44
    },
    {
      'model': 'GPT-5.6 Terra',
      'effort': 'max',
      'score': 23.9,
      'developer': 'OpenAI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 45
    },
    {
      'model': 'Ling 3.3 Flash',
      'effort': 'default',
      'score': 23.9,
      'developer': 'Ant Group',
      'configs': 1,
      'src': 'aggregate',
      'rank': 46
    },
    {
      'model': 'Qwen3.8 Max 0902',
      'effort': 'xhigh',
      'score': 23.6,
      'developer': 'Alibaba',
      'configs': 1,
      'src': 'aggregate',
      'rank': 47
    },
    {
      'model': 'Muse Spark 1.3',
      'effort': 'max',
      'score': 23.1,
      'developer': 'Meta',
      'configs': 1,
      'src': 'aggregate',
      'rank': 48
    },
    {
      'model': 'MiniMax M3',
      'effort': 'default',
      'score': 23,
      'developer': 'MiniMax',
      'configs': 1,
      'src': 'aggregate',
      'rank': 49
    },
    {
      'model': 'ERNIE 5.5 Flash Preview',
      'effort': 'high',
      'score': 22.6,
      'developer': 'Baidu',
      'configs': 1,
      'src': 'aggregate',
      'rank': 50
    },
    {
      'model': 'Nex N3-Flash-Preview',
      'effort': 'max',
      'score': 22.5,
      'developer': 'Nex-AGI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 51
    },
    {
      'model': 'GLM-5.3',
      'effort': 'max',
      'score': 21.6,
      'developer': 'Zhipu AI',
      'configs': 2,
      'src': 'aggregate',
      'rank': 52
    },
    {
      'model': 'MiMo-V2.6-Flash',
      'effort': 'default',
      'score': 21.6,
      'developer': 'Xiaomi',
      'configs': 1,
      'src': 'aggregate',
      'rank': 53
    },
    {
      'model': 'MiniMax M3.1 Flash',
      'effort': 'max',
      'score': 20.8,
      'developer': 'MiniMax',
      'configs': 1,
      'src': 'aggregate',
      'rank': 54
    },
    {
      'model': 'Hy4 Flash',
      'effort': 'high',
      'score': 20,
      'developer': 'Tencent',
      'configs': 1,
      'src': 'aggregate',
      'rank': 55
    },
    {
      'model': 'Grok 4.6',
      'effort': 'xhigh',
      'score': 19.8,
      'developer': 'SpaceXSI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 56
    },
    {
      'model': 'Beam 2.0 (Pre-RL Checkpoint)',
      'effort': 'default',
      'score': 19.2,
      'developer': 'Reflection',
      'configs': 1,
      'src': 'aggregate',
      'rank': 57
    },
    {
      'model': 'Gemini 3.8 Flash',
      'effort': 'high',
      'score': 18.7,
      'developer': 'Google',
      'configs': 3,
      'src': 'aggregate',
      'rank': 58
    },
    {
      'model': 'JoyAI-VL Preview',
      'effort': 'max',
      'score': 18.6,
      'developer': 'Joy Future Academy',
      'configs': 1,
      'src': 'aggregate',
      'rank': 59
    },
    {
      'model': 'Xing4.1-flash',
      'effort': 'default',
      'score': 18,
      'developer': 'China Telecom AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 60
    },
    {
      'model': 'GPT-5.6 Luna',
      'effort': 'max',
      'score': 17.6,
      'developer': 'OpenAI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 61
    },
    {
      'model': 'Claude Sonnet 5',
      'effort': 'max',
      'score': 17.6,
      'developer': 'Anthropic',
      'configs': 1,
      'src': 'aggregate',
      'rank': 62
    },
    {
      'model': 'Ling 3.2 Flash',
      'effort': 'default',
      'score': 17.4,
      'developer': 'Ant Group',
      'configs': 1,
      'src': 'aggregate',
      'rank': 63
    },
    {
      'model': 'GLM-5.3-Flash',
      'effort': 'max',
      'score': 17.2,
      'developer': 'Zhipu AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 64
    },
    {
      'model': 'Ling 3.1 Flash 1019',
      'effort': 'default',
      'score': 17.2,
      'developer': 'Ant Group',
      'configs': 1,
      'src': 'aggregate',
      'rank': 65
    },
    {
      'model': 'DeepSeek V4 Pro',
      'effort': 'max',
      'score': 17.1,
      'developer': 'DeepSeek',
      'configs': 3,
      'src': 'aggregate',
      'rank': 66
    },
    {
      'model': 'Qwen4 35B A3B',
      'effort': 'low',
      'score': 16.9,
      'developer': 'Alibaba',
      'configs': 4,
      'src': 'aggregate',
      'rank': 67
    },
    {
      'model': 'Solar Mini 4.5',
      'effort': 'max',
      'score': 16.8,
      'developer': 'Upstage',
      'configs': 1,
      'src': 'aggregate',
      'rank': 68
    },
    {
      'model': 'Agnes 2.5 Pro Theta',
      'effort': 'default',
      'score': 16.6,
      'developer': 'Sapiens AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 69
    },
    {
      'model': 'Inkling 2 Mini',
      'effort': 'default',
      'score': 15.1,
      'developer': 'Thinking Machines',
      'configs': 1,
      'src': 'aggregate',
      'rank': 70
    },
    {
      'model': 'Mistral Large 4 1029',
      'effort': 'high',
      'score': 15,
      'developer': 'Mistral AI',
      'configs': 2,
      'src': 'aggregate',
      'rank': 71
    },
    {
      'model': 'Qwen3.8 27B',
      'effort': 'xhigh',
      'score': 14.9,
      'developer': 'Alibaba',
      'configs': 4,
      'src': 'aggregate',
      'rank': 72
    },
    {
      'model': 'Quasar 1.2 358B',
      'effort': 'max',
      'score': 14,
      'developer': 'Multiverse Computing',
      'configs': 1,
      'src': 'aggregate',
      'rank': 73
    },
    {
      'model': 'Mistral Large 4 Preview',
      'effort': 'default',
      'score': 13.6,
      'developer': 'Mistral AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 74
    },
    {
      'model': 'Step 5 Preview',
      'effort': 'default',
      'score': 11.6,
      'developer': 'StepFun',
      'configs': 1,
      'src': 'aggregate',
      'rank': 75
    },
    {
      'model': 'K2 Horizon 375B A23B',
      'effort': 'high',
      'score': 11.6,
      'developer': 'MBZUAI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 76
    },
    {
      'model': 'Kimi K3',
      'effort': 'low',
      'score': 10.9,
      'developer': 'Moonshot AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 77
    },
    {
      'model': 'Nanbeige4.3-33B',
      'effort': 'default',
      'score': 10.7,
      'developer': 'Nanbeige',
      'configs': 1,
      'src': 'aggregate',
      'rank': 78
    },
    {
      'model': 'Ling 3.2 Air',
      'effort': 'default',
      'score': 8.1,
      'developer': 'Ant Group',
      'configs': 1,
      'src': 'aggregate',
      'rank': 79
    },
    {
      'model': 'Muse Spark Open',
      'effort': 'xhigh',
      'score': 7.6,
      'developer': 'Meta',
      'configs': 1,
      'src': 'aggregate',
      'rank': 80
    },
    {
      'model': 'JT-4.1 Flash 236B A21B',
      'effort': 'default',
      'score': 7,
      'developer': 'China Mobile',
      'configs': 1,
      'src': 'aggregate',
      'rank': 81
    },
    {
      'model': 'Apodex 1.1',
      'effort': 'default',
      'score': 6.9,
      'developer': 'Apodex',
      'configs': 1,
      'src': 'aggregate',
      'rank': 82
    },
    {
      'model': 'Nemotron 3.5 Super VL 120B A12B',
      'effort': 'high',
      'score': 6.1,
      'developer': 'NVIDIA',
      'configs': 1,
      'src': 'aggregate',
      'rank': 83
    },
    {
      'model': 'Gemini 3.5 Flash-Lite',
      'effort': 'high',
      'score': 6,
      'developer': 'Google',
      'configs': 1,
      'src': 'aggregate',
      'rank': 84
    },
    {
      'model': 'Beam 1.0',
      'effort': 'max',
      'score': 5.1,
      'developer': 'Reflection',
      'configs': 1,
      'src': 'aggregate',
      'rank': 85
    },
    {
      'model': 'Inkling Small',
      'effort': 'default',
      'score': 4.8,
      'developer': 'Thinking Machines',
      'configs': 2,
      'src': 'aggregate',
      'rank': 86
    },
    {
      'model': 'K2 Horizon MoVA 36B A4B',
      'effort': 'default',
      'score': 4.5,
      'developer': 'MBZUAI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 87
    },
    {
      'model': 'Solar Pro 4',
      'effort': 'default',
      'score': 4.1,
      'developer': 'Upstage',
      'configs': 1,
      'src': 'aggregate',
      'rank': 88
    },
    {
      'model': 'Inkling',
      'effort': 'xhigh',
      'score': 3.9,
      'developer': 'Thinking Machines',
      'configs': 2,
      'src': 'aggregate',
      'rank': 89
    },
    {
      'model': 'Nanbeige4.3-3B',
      'effort': 'default',
      'score': 3.9,
      'developer': 'Nanbeige',
      'configs': 1,
      'src': 'aggregate',
      'rank': 90
    },
    {
      'model': 'MiniCPM5-15B-A2.5B',
      'effort': 'default',
      'score': 2.8,
      'developer': 'OpenBMB',
      'configs': 1,
      'src': 'aggregate',
      'rank': 91
    },
    {
      'model': 'K2 Horizon 32B',
      'effort': 'default',
      'score': 2.3,
      'developer': 'MBZUAI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 92
    },
    {
      'model': 'Mi:dm K 3.0 Pro',
      'effort': 'high',
      'score': 2.2,
      'developer': 'KT',
      'configs': 1,
      'src': 'aggregate',
      'rank': 93
    },
    {
      'model': 'Mistral Medium 3.5',
      'effort': 'high',
      'score': 1.8,
      'developer': 'Mistral AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 94
    },
    {
      'model': 'Muse Glimmer',
      'effort': 'high',
      'score': 1.3,
      'developer': 'Meta',
      'configs': 1,
      'src': 'aggregate',
      'rank': 95
    },
    {
      'model': 'K2 Horizon 7B',
      'effort': 'default',
      'score': 1.2,
      'developer': 'MBZUAI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 96
    },
    {
      'model': 'Nemotron 3 Ultra',
      'effort': 'thinking',
      'score': 1.1,
      'developer': 'NVIDIA',
      'configs': 1,
      'src': 'aggregate',
      'rank': 97
    },
    {
      'model': 'K2 Horizon 3.7B',
      'effort': 'default',
      'score': 0.9,
      'developer': 'MBZUAI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 98
    },
    {
      'model': 'K-EXAONE 2.0',
      'effort': 'default',
      'score': 0.8,
      'developer': 'LG AI Research',
      'configs': 1,
      'src': 'aggregate',
      'rank': 99
    },
    {
      'model': 'Gemini 3.1 Flash-Lite',
      'effort': 'high',
      'score': 0.6,
      'developer': 'Google',
      'configs': 1,
      'src': 'aggregate',
      'rank': 100
    },
    {
      'model': 'Claude Haiku 4.5',
      'effort': 'thinking',
      'score': 0.4,
      'developer': 'Anthropic',
      'configs': 1,
      'src': 'aggregate',
      'rank': 101
    },
    {
      'model': 'North Mini Code',
      'effort': 'default',
      'score': 0.2,
      'developer': 'Cohere',
      'configs': 1,
      'src': 'aggregate',
      'rank': 102
    },
    {
      'model': 'Gemma 4 31B',
      'effort': 'thinking',
      'score': 0,
      'developer': 'Google',
      'configs': 1,
      'src': 'aggregate',
      'rank': 103
    },
    {
      'model': 'gpt-oss-120b',
      'effort': 'high',
      'score': 0,
      'developer': 'OpenAI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 104
    },
    {
      'model': 'A.X K2',
      'effort': 'default',
      'score': 0,
      'developer': 'SK Telecom',
      'configs': 1,
      'src': 'aggregate',
      'rank': 105
    },
    {
      'model': 'Gemma 4 26B A4B',
      'effort': 'thinking',
      'score': 0,
      'developer': 'Google',
      'configs': 1,
      'src': 'aggregate',
      'rank': 106
    },
    {
      'model': 'Gemma 4 12B',
      'effort': 'thinking',
      'score': 0,
      'developer': 'Google',
      'configs': 1,
      'src': 'aggregate',
      'rank': 107
    },
    {
      'model': 'Command A+',
      'effort': 'default',
      'score': 0,
      'developer': 'Cohere',
      'configs': 1,
      'src': 'aggregate',
      'rank': 108
    },
    {
      'model': 'Mistral Small 4',
      'effort': 'thinking',
      'score': 0,
      'developer': 'Mistral AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 109
    },
    {
      'model': 'Nemotron 3.5 Lightning',
      'effort': 'default',
      'score': 0,
      'developer': 'NVIDIA',
      'configs': 1,
      'src': 'aggregate',
      'rank': 110
    },
    {
      'model': 'Gemma 4 E4B',
      'effort': 'thinking',
      'score': 0,
      'developer': 'Google',
      'configs': 1,
      'src': 'aggregate',
      'rank': 111
    },
    {
      'model': 'Nemotron 3 Nano 4B',
      'effort': 'default',
      'score': 0,
      'developer': 'NVIDIA',
      'configs': 1,
      'src': 'aggregate',
      'rank': 112
    },
    {
      'model': 'LFM3-VL-2B',
      'effort': 'default',
      'score': 0,
      'developer': 'Liquid AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 113
    },
    {
      'model': 'K2 Horizon 0.9B',
      'effort': 'default',
      'score': 0,
      'developer': 'MBZUAI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 114
    },
    {
      'model': 'LFM3-1.7B',
      'effort': 'default',
      'score': 0,
      'developer': 'Liquid AI',
      'configs': 1,
      'src': 'aggregate',
      'rank': 115
    }
  ],
  'configs': [
    {
      'key': 'claude-opus-5-6@low',
      'model': 'Claude Opus 5.6',
      'effort': 'low',
      'score': 54.3,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5-6',
      'src': 'aggregate',
      'rank': 1
    },
    {
      'key': 'claude-opus-5-6@xhigh',
      'model': 'Claude Opus 5.6',
      'effort': 'xhigh',
      'score': 53.2,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5-6',
      'src': 'aggregate',
      'rank': 2
    },
    {
      'key': 'claude-opus-5-6@high',
      'model': 'Claude Opus 5.6',
      'effort': 'high',
      'score': 53.2,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5-6',
      'src': 'aggregate',
      'rank': 3
    },
    {
      'key': 'claude-opus-5-6@medium',
      'model': 'Claude Opus 5.6',
      'effort': 'medium',
      'score': 52.9,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5-6',
      'src': 'aggregate',
      'rank': 4
    },
    {
      'key': 'claude-sonnet-5-6@high',
      'model': 'Claude Sonnet 5.6',
      'effort': 'high',
      'score': 52.4,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5-6',
      'src': 'aggregate',
      'rank': 5
    },
    {
      'key': 'claude-sonnet-5-6@xhigh',
      'model': 'Claude Sonnet 5.6',
      'effort': 'xhigh',
      'score': 51.1,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5-6',
      'src': 'aggregate',
      'rank': 6
    },
    {
      'key': 'claude-opus-5-6@max',
      'model': 'Claude Opus 5.6',
      'effort': 'max',
      'score': 50.9,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5-6',
      'src': 'aggregate',
      'rank': 7
    },
    {
      'key': 'claude-fable-5-2@high',
      'model': 'Claude Fable 5.2',
      'effort': 'high',
      'score': 49.1,
      'developer': 'Anthropic',
      'modelId': 'claude-fable-5-2',
      'src': 'aggregate',
      'rank': 8
    },
    {
      'key': 'gpt-6-2-astra@xhigh',
      'model': 'GPT-6.2 Astra',
      'effort': 'xhigh',
      'score': 49,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-2-astra',
      'src': 'aggregate',
      'rank': 9
    },
    {
      'key': 'claude-sonnet-5-6@max',
      'model': 'Claude Sonnet 5.6',
      'effort': 'max',
      'score': 48.9,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5-6',
      'src': 'aggregate',
      'rank': 10
    },
    {
      'key': 'claude-fable-5-2@max',
      'model': 'Claude Fable 5.2',
      'effort': 'max',
      'score': 48.8,
      'developer': 'Anthropic',
      'modelId': 'claude-fable-5-2',
      'src': 'aggregate',
      'rank': 11
    },
    {
      'key': 'gpt-6-3-astra@max',
      'model': 'GPT-6.3 Astra',
      'effort': 'max',
      'score': 48.4,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-3-astra',
      'src': 'aggregate',
      'rank': 12
    },
    {
      'key': 'claude-sonnet-5-6@medium',
      'model': 'Claude Sonnet 5.6',
      'effort': 'medium',
      'score': 48.2,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5-6',
      'src': 'aggregate',
      'rank': 13
    },
    {
      'key': 'gpt-6-3-astra@persistent',
      'model': 'GPT-6.3 Astra',
      'effort': 'persistent',
      'score': 48.1,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-3-astra',
      'src': 'aggregate',
      'rank': 14
    },
    {
      'key': 'grok-5@high',
      'model': 'Grok 5',
      'effort': 'high',
      'score': 47.8,
      'developer': 'SpaceXSI',
      'modelId': 'grok-5',
      'src': 'aggregate',
      'rank': 15
    },
    {
      'key': 'claude-fable-5-2@xhigh',
      'model': 'Claude Fable 5.2',
      'effort': 'xhigh',
      'score': 47.6,
      'developer': 'Anthropic',
      'modelId': 'claude-fable-5-2',
      'src': 'aggregate',
      'rank': 16
    },
    {
      'key': 'gpt-6-2-astra@high',
      'model': 'GPT-6.2 Astra',
      'effort': 'high',
      'score': 47.1,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-2-astra',
      'src': 'aggregate',
      'rank': 17
    },
    {
      'key': 'claude-opus-5-5@max',
      'model': 'Claude Opus 5.5',
      'effort': 'max',
      'score': 46.9,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5-5',
      'src': 'aggregate',
      'rank': 18
    },
    {
      'key': 'gpt-6-2-astra@medium',
      'model': 'GPT-6.2 Astra',
      'effort': 'medium',
      'score': 46.6,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-2-astra',
      'src': 'aggregate',
      'rank': 19
    },
    {
      'key': 'gpt-6-2-astra@max',
      'model': 'GPT-6.2 Astra',
      'effort': 'max',
      'score': 45.4,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-2-astra',
      'src': 'aggregate',
      'rank': 20
    },
    {
      'key': 'grok-5@medium',
      'model': 'Grok 5',
      'effort': 'medium',
      'score': 45.2,
      'developer': 'SpaceXSI',
      'modelId': 'grok-5',
      'src': 'aggregate',
      'rank': 21
    },
    {
      'key': 'gpt-6-3-astra@high',
      'model': 'GPT-6.3 Astra',
      'effort': 'high',
      'score': 45,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-3-astra',
      'src': 'aggregate',
      'rank': 22
    },
    {
      'key': 'gpt-6-3-astra@medium',
      'model': 'GPT-6.3 Astra',
      'effort': 'medium',
      'score': 44.8,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-3-astra',
      'src': 'aggregate',
      'rank': 23
    },
    {
      'key': 'grok-5@max',
      'model': 'Grok 5',
      'effort': 'max',
      'score': 44.7,
      'developer': 'SpaceXSI',
      'modelId': 'grok-5',
      'src': 'aggregate',
      'rank': 24
    },
    {
      'key': 'gpt-6-3-astra@xhigh',
      'model': 'GPT-6.3 Astra',
      'effort': 'xhigh',
      'score': 44.6,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-3-astra',
      'src': 'aggregate',
      'rank': 25
    },
    {
      'key': 'claude-sonnet-5-6@low',
      'model': 'Claude Sonnet 5.6',
      'effort': 'low',
      'score': 44.6,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5-6',
      'src': 'aggregate',
      'rank': 26
    },
    {
      'key': 'gemini-4-neon@xhigh',
      'model': 'Gemini 4 Neon',
      'effort': 'xhigh',
      'score': 44.4,
      'developer': 'Google',
      'modelId': 'gemini-4-neon',
      'src': 'aggregate',
      'rank': 27
    },
    {
      'key': 'gpt-6-2-sol@max',
      'model': 'GPT-6.2 Sol',
      'effort': 'max',
      'score': 44.4,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-2-sol',
      'src': 'aggregate',
      'rank': 28
    },
    {
      'key': 'claude-opus-5-5@xhigh',
      'model': 'Claude Opus 5.5',
      'effort': 'xhigh',
      'score': 44.2,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5-5',
      'src': 'aggregate',
      'rank': 29
    },
    {
      'key': 'gemini-4-neon@high',
      'model': 'Gemini 4 Neon',
      'effort': 'high',
      'score': 43.3,
      'developer': 'Google',
      'modelId': 'gemini-4-neon',
      'src': 'aggregate',
      'rank': 30
    },
    {
      'key': 'gpt-6-2-sol@xhigh',
      'model': 'GPT-6.2 Sol',
      'effort': 'xhigh',
      'score': 42.8,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-2-sol',
      'src': 'aggregate',
      'rank': 31
    },
    {
      'key': 'gpt-6-astra@max',
      'model': 'GPT-6 Astra',
      'effort': 'max',
      'score': 42.4,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-astra',
      'src': 'aggregate',
      'rank': 32
    },
    {
      'key': 'gpt-6-1-terra@max',
      'model': 'GPT-6.1 Terra',
      'effort': 'max',
      'score': 42.1,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-terra',
      'src': 'aggregate',
      'rank': 33
    },
    {
      'key': 'claude-sonnet-5-5@max',
      'model': 'Claude Sonnet 5.5',
      'effort': 'max',
      'score': 41.9,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5-5',
      'src': 'aggregate',
      'rank': 34
    },
    {
      'key': 'gpt-6-astra@xhigh',
      'model': 'GPT-6 Astra',
      'effort': 'xhigh',
      'score': 41.4,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-astra',
      'src': 'aggregate',
      'rank': 35
    },
    {
      'key': 'gpt-6-2-sol@medium',
      'model': 'GPT-6.2 Sol',
      'effort': 'medium',
      'score': 41.4,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-2-sol',
      'src': 'aggregate',
      'rank': 36
    },
    {
      'key': 'claude-fable-5-2@medium',
      'model': 'Claude Fable 5.2',
      'effort': 'medium',
      'score': 41.3,
      'developer': 'Anthropic',
      'modelId': 'claude-fable-5-2',
      'src': 'aggregate',
      'rank': 37
    },
    {
      'key': 'grok-5@low',
      'model': 'Grok 5',
      'effort': 'low',
      'score': 40.9,
      'developer': 'SpaceXSI',
      'modelId': 'grok-5',
      'src': 'aggregate',
      'rank': 38
    },
    {
      'key': 'gemini-4-carbon@high',
      'model': 'Gemini 4 Carbon',
      'effort': 'high',
      'score': 40.6,
      'developer': 'Google',
      'modelId': 'gemini-4-carbon',
      'src': 'aggregate',
      'rank': 39
    },
    {
      'key': 'gpt-6-1-sol@max',
      'model': 'GPT-6.1 Sol',
      'effort': 'max',
      'score': 40.6,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-sol',
      'src': 'aggregate',
      'rank': 40
    },
    {
      'key': 'gemini-helium@xhigh',
      'model': 'Gemini Helium',
      'effort': 'xhigh',
      'score': 40.2,
      'developer': 'Google',
      'modelId': 'gemini-helium',
      'src': 'aggregate',
      'rank': 41
    },
    {
      'key': 'gpt-6-2-sol@high',
      'model': 'GPT-6.2 Sol',
      'effort': 'high',
      'score': 40.2,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-2-sol',
      'src': 'aggregate',
      'rank': 42
    },
    {
      'key': 'gpt-6-astra@high',
      'model': 'GPT-6 Astra',
      'effort': 'high',
      'score': 40.1,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-astra',
      'src': 'aggregate',
      'rank': 43
    },
    {
      'key': 'gemini-4-carbon@medium',
      'model': 'Gemini 4 Carbon',
      'effort': 'medium',
      'score': 39.5,
      'developer': 'Google',
      'modelId': 'gemini-4-carbon',
      'src': 'aggregate',
      'rank': 44
    },
    {
      'key': 'gemini-4-hydrogen@xhigh',
      'model': 'Gemini 4 Hydrogen',
      'effort': 'xhigh',
      'score': 39,
      'developer': 'Google',
      'modelId': 'gemini-4-hydrogen',
      'src': 'aggregate',
      'rank': 45
    },
    {
      'key': 'gpt-6-1-sol@xhigh',
      'model': 'GPT-6.1 Sol',
      'effort': 'xhigh',
      'score': 38.5,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-sol',
      'src': 'aggregate',
      'rank': 46
    },
    {
      'key': 'claude-fable-5-2@low',
      'model': 'Claude Fable 5.2',
      'effort': 'low',
      'score': 38.4,
      'developer': 'Anthropic',
      'modelId': 'claude-fable-5-2',
      'src': 'aggregate',
      'rank': 47
    },
    {
      'key': 'muse-wonder-full@max',
      'model': 'Muse Wonder Full',
      'effort': 'max',
      'score': 37.8,
      'developer': 'Meta',
      'modelId': 'muse-wonder-full',
      'src': 'aggregate',
      'rank': 48
    },
    {
      'key': 'gpt-6-1-terra@high',
      'model': 'GPT-6.1 Terra',
      'effort': 'high',
      'score': 37.5,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-terra',
      'src': 'aggregate',
      'rank': 49
    },
    {
      'key': 'gemini-helium@high',
      'model': 'Gemini Helium',
      'effort': 'high',
      'score': 37.1,
      'developer': 'Google',
      'modelId': 'gemini-helium',
      'src': 'aggregate',
      'rank': 50
    },
    {
      'key': 'gpt-6-1-terra@xhigh',
      'model': 'GPT-6.1 Terra',
      'effort': 'xhigh',
      'score': 36.9,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-terra',
      'src': 'aggregate',
      'rank': 51
    },
    {
      'key': 'gemini-4-neon@medium',
      'model': 'Gemini 4 Neon',
      'effort': 'medium',
      'score': 36.9,
      'developer': 'Google',
      'modelId': 'gemini-4-neon',
      'src': 'aggregate',
      'rank': 52
    },
    {
      'key': 'gpt-6-1-sol@high',
      'model': 'GPT-6.1 Sol',
      'effort': 'high',
      'score': 36.7,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-sol',
      'src': 'aggregate',
      'rank': 53
    },
    {
      'key': 'gpt-6-astra@medium',
      'model': 'GPT-6 Astra',
      'effort': 'medium',
      'score': 36.6,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-astra',
      'src': 'aggregate',
      'rank': 54
    },
    {
      'key': 'gemini-4-hydrogen@high',
      'model': 'Gemini 4 Hydrogen',
      'effort': 'high',
      'score': 36.3,
      'developer': 'Google',
      'modelId': 'gemini-4-hydrogen',
      'src': 'aggregate',
      'rank': 55
    },
    {
      'key': 'claude-opus-5-5@high',
      'model': 'Claude Opus 5.5',
      'effort': 'high',
      'score': 35.9,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5-5',
      'src': 'aggregate',
      'rank': 56
    },
    {
      'key': 'claude-sonnet-5-5@xhigh',
      'model': 'Claude Sonnet 5.5',
      'effort': 'xhigh',
      'score': 35.6,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5-5',
      'src': 'aggregate',
      'rank': 57
    },
    {
      'key': 'gpt-6-sol@max',
      'model': 'GPT-6 Sol',
      'effort': 'max',
      'score': 35.6,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-sol',
      'src': 'aggregate',
      'rank': 58
    },
    {
      'key': 'claude-fable-5-1@xhigh',
      'model': 'Claude Fable 5.1',
      'effort': 'xhigh',
      'score': 35.5,
      'developer': 'Anthropic',
      'modelId': 'claude-fable-5-1',
      'src': 'aggregate',
      'rank': 59
    },
    {
      'key': 'claude-haiku-5-5@max',
      'model': 'Claude Haiku 5.5',
      'effort': 'max',
      'score': 34.9,
      'developer': 'Anthropic',
      'modelId': 'claude-haiku-5-5',
      'src': 'aggregate',
      'rank': 60
    },
    {
      'key': 'gpt-6-1-terra@medium',
      'model': 'GPT-6.1 Terra',
      'effort': 'medium',
      'score': 34.5,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-terra',
      'src': 'aggregate',
      'rank': 61
    },
    {
      'key': 'gpt-6-1-sol@medium',
      'model': 'GPT-6.1 Sol',
      'effort': 'medium',
      'score': 33.4,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-sol',
      'src': 'aggregate',
      'rank': 62
    },
    {
      'key': 'gpt-6-1-terra@none',
      'model': 'GPT-6.1 Terra',
      'effort': 'none',
      'score': 33.4,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-terra',
      'src': 'aggregate',
      'rank': 63
    },
    {
      'key': 'claude-opus-5-5@medium',
      'model': 'Claude Opus 5.5',
      'effort': 'medium',
      'score': 33.1,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5-5',
      'src': 'aggregate',
      'rank': 64
    },
    {
      'key': 'minimax-m4@max',
      'model': 'MiniMax M4',
      'effort': 'max',
      'score': 32.9,
      'developer': 'MiniMax',
      'modelId': 'minimax-m4',
      'src': 'aggregate',
      'rank': 65
    },
    {
      'key': 'gpt-6-2-astra@low',
      'model': 'GPT-6.2 Astra',
      'effort': 'low',
      'score': 32.7,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-2-astra',
      'src': 'aggregate',
      'rank': 66
    },
    {
      'key': 'subq-savant-1-5@max',
      'model': 'SubQ Savant 1.5',
      'effort': 'max',
      'score': 31.9,
      'developer': 'Subquadratic',
      'modelId': 'subq-savant-1-5',
      'src': 'aggregate',
      'rank': 67
    },
    {
      'key': 'gemini-4-hydrogen@medium',
      'model': 'Gemini 4 Hydrogen',
      'effort': 'medium',
      'score': 31.5,
      'developer': 'Google',
      'modelId': 'gemini-4-hydrogen',
      'src': 'aggregate',
      'rank': 68
    },
    {
      'key': 'claude-fable-5-1@max',
      'model': 'Claude Fable 5.1',
      'effort': 'max',
      'score': 31.4,
      'developer': 'Anthropic',
      'modelId': 'claude-fable-5-1',
      'src': 'aggregate',
      'rank': 69
    },
    {
      'key': 'gpt-6-2-sol@low',
      'model': 'GPT-6.2 Sol',
      'effort': 'low',
      'score': 31.4,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-2-sol',
      'src': 'aggregate',
      'rank': 70
    },
    {
      'key': 'claude-opus-5@max',
      'model': 'Claude Opus 5',
      'effort': 'max',
      'score': 31.2,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5',
      'src': 'aggregate',
      'rank': 71
    },
    {
      'key': 'hy4@high',
      'model': 'Hy4',
      'effort': 'high',
      'score': 31.2,
      'developer': 'Tencent',
      'modelId': 'hy4',
      'src': 'aggregate',
      'rank': 72
    },
    {
      'key': 'claude-fable-5-1@high',
      'model': 'Claude Fable 5.1',
      'effort': 'high',
      'score': 30.3,
      'developer': 'Anthropic',
      'modelId': 'claude-fable-5-1',
      'src': 'aggregate',
      'rank': 73
    },
    {
      'key': 'kimi-k3-2-flash@max',
      'model': 'Kimi K3.2 Flash',
      'effort': 'max',
      'score': 30.3,
      'developer': 'Moonshot AI',
      'modelId': 'kimi-k3-2-flash',
      'src': 'aggregate',
      'rank': 74
    },
    {
      'key': 'minimax-m4@xhigh',
      'model': 'MiniMax M4',
      'effort': 'xhigh',
      'score': 30.1,
      'developer': 'MiniMax',
      'modelId': 'minimax-m4',
      'src': 'aggregate',
      'rank': 75
    },
    {
      'key': 'claude-haiku-5-5@xhigh',
      'model': 'Claude Haiku 5.5',
      'effort': 'xhigh',
      'score': 29.9,
      'developer': 'Anthropic',
      'modelId': 'claude-haiku-5-5',
      'src': 'aggregate',
      'rank': 76
    },
    {
      'key': 'muse-ember-1-1@max',
      'model': 'Muse Ember 1.1',
      'effort': 'max',
      'score': 29.7,
      'developer': 'Meta',
      'modelId': 'muse-ember-1-1',
      'src': 'aggregate',
      'rank': 77
    },
    {
      'key': 'gemini-4-carbon@low',
      'model': 'Gemini 4 Carbon',
      'effort': 'low',
      'score': 29.6,
      'developer': 'Google',
      'modelId': 'gemini-4-carbon',
      'src': 'aggregate',
      'rank': 78
    },
    {
      'key': 'kimi-k3-2-flash@xhigh',
      'model': 'Kimi K3.2 Flash',
      'effort': 'xhigh',
      'score': 29.3,
      'developer': 'Moonshot AI',
      'modelId': 'kimi-k3-2-flash',
      'src': 'aggregate',
      'rank': 79
    },
    {
      'key': 'grok-4-7@xhigh',
      'model': 'Grok 4.7',
      'effort': 'xhigh',
      'score': 28.9,
      'developer': 'SpaceXSI',
      'modelId': 'grok-4-7',
      'src': 'aggregate',
      'rank': 80
    },
    {
      'key': 'claude-fable-5-1@medium',
      'model': 'Claude Fable 5.1',
      'effort': 'medium',
      'score': 28.8,
      'developer': 'Anthropic',
      'modelId': 'claude-fable-5-1',
      'src': 'aggregate',
      'rank': 81
    },
    {
      'key': 'ergo-1-0',
      'model': 'Ergo 1.0',
      'effort': 'default',
      'score': 28.8,
      'developer': 'Amazon',
      'modelId': 'ergo-1-0',
      'src': 'aggregate',
      'rank': 82
    },
    {
      'key': 'deepseek-v4-1-flash-1214@max',
      'model': 'DeepSeek V4.1 Flash 1214',
      'effort': 'max',
      'score': 28.4,
      'developer': 'DeepSeek',
      'modelId': 'deepseek-v4-1-flash-1214',
      'src': 'aggregate',
      'rank': 83
    },
    {
      'key': 'deepseek-v4-1-flash-1017@max',
      'model': 'DeepSeek V4.1 Flash 1017',
      'effort': 'max',
      'score': 28.2,
      'developer': 'DeepSeek',
      'modelId': 'deepseek-v4-1-flash-1017',
      'src': 'aggregate',
      'rank': 84
    },
    {
      'key': 'glm-5-4@max',
      'model': 'GLM-5.4',
      'effort': 'max',
      'score': 28.2,
      'developer': 'Zhipu AI',
      'modelId': 'glm-5-4',
      'src': 'aggregate',
      'rank': 85
    },
    {
      'key': 'mistral-5-nano@max',
      'model': 'Mistral 5 Nano',
      'effort': 'max',
      'score': 28.2,
      'developer': 'Mistral AI',
      'modelId': 'mistral-5-nano',
      'src': 'aggregate',
      'rank': 86
    },
    {
      'key': 'minimax-m4@medium',
      'model': 'MiniMax M4',
      'effort': 'medium',
      'score': 28.1,
      'developer': 'MiniMax',
      'modelId': 'minimax-m4',
      'src': 'aggregate',
      'rank': 87
    },
    {
      'key': 'minimax-m4@high',
      'model': 'MiniMax M4',
      'effort': 'high',
      'score': 28.1,
      'developer': 'MiniMax',
      'modelId': 'minimax-m4',
      'src': 'aggregate',
      'rank': 88
    },
    {
      'key': 'muse-wonder@max',
      'model': 'Muse Wonder',
      'effort': 'max',
      'score': 27.9,
      'developer': 'Meta',
      'modelId': 'muse-wonder',
      'src': 'aggregate',
      'rank': 89
    },
    {
      'key': 'grok-4-7@high',
      'model': 'Grok 4.7',
      'effort': 'high',
      'score': 27.5,
      'developer': 'SpaceXSI',
      'modelId': 'grok-4-7',
      'src': 'aggregate',
      'rank': 90
    },
    {
      'key': 'qwen3-8-flash-next',
      'model': 'Qwen3.8 Flash Next',
      'effort': 'default',
      'score': 27.1,
      'developer': 'Alibaba',
      'modelId': 'qwen3-8-flash-next',
      'src': 'aggregate',
      'rank': 91
    },
    {
      'key': 'muse-ember-1-1@xhigh',
      'model': 'Muse Ember 1.1',
      'effort': 'xhigh',
      'score': 27,
      'developer': 'Meta',
      'modelId': 'muse-ember-1-1',
      'src': 'aggregate',
      'rank': 92
    },
    {
      'key': 'muse-ember@max',
      'model': 'Muse Ember',
      'effort': 'max',
      'score': 27,
      'developer': 'Meta',
      'modelId': 'muse-ember',
      'src': 'aggregate',
      'rank': 93
    },
    {
      'key': 'deepseek-v4-1-flash-1214@high',
      'model': 'DeepSeek V4.1 Flash 1214',
      'effort': 'high',
      'score': 26.9,
      'developer': 'DeepSeek',
      'modelId': 'deepseek-v4-1-flash-1214',
      'src': 'aggregate',
      'rank': 94
    },
    {
      'key': 'gemini-4-neon@low',
      'model': 'Gemini 4 Neon',
      'effort': 'low',
      'score': 26.9,
      'developer': 'Google',
      'modelId': 'gemini-4-neon',
      'src': 'aggregate',
      'rank': 95
    },
    {
      'key': 'muse-wonder@high',
      'model': 'Muse Wonder',
      'effort': 'high',
      'score': 26.6,
      'developer': 'Meta',
      'modelId': 'muse-wonder',
      'src': 'aggregate',
      'rank': 96
    },
    {
      'key': 'qwen4@xhigh',
      'model': 'Qwen4 Max',
      'effort': 'xhigh',
      'score': 26.5,
      'developer': 'Alibaba',
      'modelId': 'qwen4',
      'src': 'aggregate',
      'rank': 97
    },
    {
      'key': 'gpt-6-astra@low',
      'model': 'GPT-6 Astra',
      'effort': 'low',
      'score': 26.2,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-astra',
      'src': 'aggregate',
      'rank': 98
    },
    {
      'key': 'muse-glimmer-1-5@xhigh',
      'model': 'Muse Glimmer 1.5',
      'effort': 'xhigh',
      'score': 26.2,
      'developer': 'Meta',
      'modelId': 'muse-glimmer-1-5',
      'src': 'aggregate',
      'rank': 99
    },
    {
      'key': 'muse-ember-1-1@high',
      'model': 'Muse Ember 1.1',
      'effort': 'high',
      'score': 25.9,
      'developer': 'Meta',
      'modelId': 'muse-ember-1-1',
      'src': 'aggregate',
      'rank': 100
    },
    {
      'key': 'gemini-4-argon@high',
      'model': 'Gemini 4 Argon',
      'effort': 'high',
      'score': 25.7,
      'developer': 'Google',
      'modelId': 'gemini-4-argon',
      'src': 'aggregate',
      'rank': 101
    },
    {
      'key': 'kimi-k3-1-pro@max',
      'model': 'Kimi K3.1 Pro',
      'effort': 'max',
      'score': 25.5,
      'developer': 'Moonshot AI',
      'modelId': 'kimi-k3-1-pro',
      'src': 'aggregate',
      'rank': 102
    },
    {
      'key': 'claude-sonnet-5-5@high',
      'model': 'Claude Sonnet 5.5',
      'effort': 'high',
      'score': 25.5,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5-5',
      'src': 'aggregate',
      'rank': 103
    },
    {
      'key': 'inkling-2-small@xhigh',
      'model': 'Inkling 2 Small',
      'effort': 'xhigh',
      'score': 25.4,
      'developer': 'Thinking Machines',
      'modelId': 'inkling-2-small',
      'src': 'aggregate',
      'rank': 104
    },
    {
      'key': 'gpt-6-luna@max',
      'model': 'GPT-6 Luna',
      'effort': 'max',
      'score': 25.2,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-luna',
      'src': 'aggregate',
      'rank': 105
    },
    {
      'key': 'deepseek-v4-1-flash-1214@low',
      'model': 'DeepSeek V4.1 Flash 1214',
      'effort': 'low',
      'score': 25.2,
      'developer': 'DeepSeek',
      'modelId': 'deepseek-v4-1-flash-1214',
      'src': 'aggregate',
      'rank': 106
    },
    {
      'key': 'step-5',
      'model': 'Step 5',
      'effort': 'default',
      'score': 25.1,
      'developer': 'StepFun',
      'modelId': 'step-5',
      'src': 'aggregate',
      'rank': 107
    },
    {
      'key': 'gemini-4-argon@medium',
      'model': 'Gemini 4 Argon',
      'effort': 'medium',
      'score': 25,
      'developer': 'Google',
      'modelId': 'gemini-4-argon',
      'src': 'aggregate',
      'rank': 108
    },
    {
      'key': 'kimi-k3-2-flash@high',
      'model': 'Kimi K3.2 Flash',
      'effort': 'high',
      'score': 25,
      'developer': 'Moonshot AI',
      'modelId': 'kimi-k3-2-flash',
      'src': 'aggregate',
      'rank': 109
    },
    {
      'key': 'mistral-5-flash@max',
      'model': 'Mistral 5 Flash',
      'effort': 'max',
      'score': 24.9,
      'developer': 'Mistral AI',
      'modelId': 'mistral-5-flash',
      'src': 'aggregate',
      'rank': 110
    },
    {
      'key': 'gpt-6-1-terra@low',
      'model': 'GPT-6.1 Terra',
      'effort': 'low',
      'score': 24.5,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-terra',
      'src': 'aggregate',
      'rank': 111
    },
    {
      'key': 'glm-5-4@high',
      'model': 'GLM-5.4',
      'effort': 'high',
      'score': 24.3,
      'developer': 'Zhipu AI',
      'modelId': 'glm-5-4',
      'src': 'aggregate',
      'rank': 112
    },
    {
      'key': 'mimo-v2-6-pro',
      'model': 'MiMo-V2.6-Pro',
      'effort': 'default',
      'score': 24,
      'developer': 'Xiaomi',
      'modelId': 'mimo-v2-6-pro',
      'src': 'aggregate',
      'rank': 113
    },
    {
      'key': 'gpt-5-6-terra@max',
      'model': 'GPT-5.6 Terra',
      'effort': 'max',
      'score': 23.9,
      'developer': 'OpenAI',
      'modelId': 'gpt-5-6-terra',
      'src': 'aggregate',
      'rank': 114
    },
    {
      'key': 'ling-3-3-flash',
      'model': 'Ling 3.3 Flash',
      'effort': 'default',
      'score': 23.9,
      'developer': 'Ant Group',
      'modelId': 'ling-3-3-flash',
      'src': 'aggregate',
      'rank': 115
    },
    {
      'key': 'gemini-helium@medium',
      'model': 'Gemini Helium',
      'effort': 'medium',
      'score': 23.8,
      'developer': 'Google',
      'modelId': 'gemini-helium',
      'src': 'aggregate',
      'rank': 116
    },
    {
      'key': 'qwen3-8-max-0902@xhigh',
      'model': 'Qwen3.8 Max 0902',
      'effort': 'xhigh',
      'score': 23.6,
      'developer': 'Alibaba',
      'modelId': 'qwen3-8-max-0902',
      'src': 'aggregate',
      'rank': 117
    },
    {
      'key': 'gpt-6-3-astra@low',
      'model': 'GPT-6.3 Astra',
      'effort': 'low',
      'score': 23.3,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-3-astra',
      'src': 'aggregate',
      'rank': 118
    },
    {
      'key': 'claude-haiku-5-5@high',
      'model': 'Claude Haiku 5.5',
      'effort': 'high',
      'score': 23.2,
      'developer': 'Anthropic',
      'modelId': 'claude-haiku-5-5',
      'src': 'aggregate',
      'rank': 119
    },
    {
      'key': 'muse-spark-1-3@max',
      'model': 'Muse Spark 1.3',
      'effort': 'max',
      'score': 23.1,
      'developer': 'Meta',
      'modelId': 'muse-spark-1-3',
      'src': 'aggregate',
      'rank': 120
    },
    {
      'key': 'minimax-m3',
      'model': 'MiniMax M3',
      'effort': 'default',
      'score': 23,
      'developer': 'MiniMax',
      'modelId': 'minimax-m3',
      'src': 'aggregate',
      'rank': 121
    },
    {
      'key': 'claude-fable-5-1@low',
      'model': 'Claude Fable 5.1',
      'effort': 'low',
      'score': 22.8,
      'developer': 'Anthropic',
      'modelId': 'claude-fable-5-1',
      'src': 'aggregate',
      'rank': 122
    },
    {
      'key': 'ernie-5-5-flash@high',
      'model': 'ERNIE 5.5 Flash Preview',
      'effort': 'high',
      'score': 22.6,
      'developer': 'Baidu',
      'modelId': 'ernie-5-5-flash',
      'src': 'aggregate',
      'rank': 123
    },
    {
      'key': 'nex-n3-flash@max',
      'model': 'Nex N3-Flash-Preview',
      'effort': 'max',
      'score': 22.5,
      'developer': 'Nex-AGI',
      'modelId': 'nex-n3-flash',
      'src': 'aggregate',
      'rank': 124
    },
    {
      'key': 'minimax-m4@low',
      'model': 'MiniMax M4',
      'effort': 'low',
      'score': 22.4,
      'developer': 'MiniMax',
      'modelId': 'minimax-m4',
      'src': 'aggregate',
      'rank': 125
    },
    {
      'key': 'muse-ember@xhigh',
      'model': 'Muse Ember',
      'effort': 'xhigh',
      'score': 22,
      'developer': 'Meta',
      'modelId': 'muse-ember',
      'src': 'aggregate',
      'rank': 126
    },
    {
      'key': 'grok-4-7@low',
      'model': 'Grok 4.7',
      'effort': 'low',
      'score': 21.8,
      'developer': 'SpaceXSI',
      'modelId': 'grok-4-7',
      'src': 'aggregate',
      'rank': 127
    },
    {
      'key': 'glm-5-3@max',
      'model': 'GLM-5.3',
      'effort': 'max',
      'score': 21.6,
      'developer': 'Zhipu AI',
      'modelId': 'glm-5-3',
      'src': 'aggregate',
      'rank': 128
    },
    {
      'key': 'mimo-v2-6-flash',
      'model': 'MiMo-V2.6-Flash',
      'effort': 'default',
      'score': 21.6,
      'developer': 'Xiaomi',
      'modelId': 'mimo-v2-6-flash',
      'src': 'aggregate',
      'rank': 129
    },
    {
      'key': 'minimax-m3-1-flash@max',
      'model': 'MiniMax M3.1 Flash',
      'effort': 'max',
      'score': 20.8,
      'developer': 'MiniMax',
      'modelId': 'minimax-m3-1-flash',
      'src': 'aggregate',
      'rank': 130
    },
    {
      'key': 'gpt-6-1-sol@low',
      'model': 'GPT-6.1 Sol',
      'effort': 'low',
      'score': 20.2,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-1-sol',
      'src': 'aggregate',
      'rank': 131
    },
    {
      'key': 'hy4-flash@high',
      'model': 'Hy4 Flash',
      'effort': 'high',
      'score': 20,
      'developer': 'Tencent',
      'modelId': 'hy4-flash',
      'src': 'aggregate',
      'rank': 132
    },
    {
      'key': 'grok-4-6@xhigh',
      'model': 'Grok 4.6',
      'effort': 'xhigh',
      'score': 19.8,
      'developer': 'SpaceXSI',
      'modelId': 'grok-4-6',
      'src': 'aggregate',
      'rank': 133
    },
    {
      'key': 'reflection-beam-2-0-pre-rl-checkpoint',
      'model': 'Beam 2.0 (Pre-RL Checkpoint)',
      'effort': 'default',
      'score': 19.2,
      'developer': 'Reflection',
      'modelId': 'reflection-beam-2-0-pre-rl-checkpoint',
      'src': 'aggregate',
      'rank': 134
    },
    {
      'key': 'kimi-k3-2-flash@medium',
      'model': 'Kimi K3.2 Flash',
      'effort': 'medium',
      'score': 18.9,
      'developer': 'Moonshot AI',
      'modelId': 'kimi-k3-2-flash',
      'src': 'aggregate',
      'rank': 135
    },
    {
      'key': 'gemini-3-8-flash@high',
      'model': 'Gemini 3.8 Flash',
      'effort': 'high',
      'score': 18.7,
      'developer': 'Google',
      'modelId': 'gemini-3-8-flash',
      'src': 'aggregate',
      'rank': 136
    },
    {
      'key': 'gpt-6-luna@high',
      'model': 'GPT-6 Luna',
      'effort': 'high',
      'score': 18.6,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-luna',
      'src': 'aggregate',
      'rank': 137
    },
    {
      'key': 'joyai-vl@max',
      'model': 'JoyAI-VL Preview',
      'effort': 'max',
      'score': 18.6,
      'developer': 'Joy Future Academy',
      'modelId': 'joyai-vl',
      'src': 'aggregate',
      'rank': 138
    },
    {
      'key': 'gpt-6-luna@xhigh',
      'model': 'GPT-6 Luna',
      'effort': 'xhigh',
      'score': 18.4,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-luna',
      'src': 'aggregate',
      'rank': 139
    },
    {
      'key': 'xing4-1-flash',
      'model': 'Xing4.1-flash',
      'effort': 'default',
      'score': 18,
      'developer': 'China Telecom AI',
      'modelId': 'xing4-1-flash',
      'src': 'aggregate',
      'rank': 140
    },
    {
      'key': 'gpt-5-6-luna@max',
      'model': 'GPT-5.6 Luna',
      'effort': 'max',
      'score': 17.6,
      'developer': 'OpenAI',
      'modelId': 'gpt-5-6-luna',
      'src': 'aggregate',
      'rank': 141
    },
    {
      'key': 'claude-sonnet-5@max',
      'model': 'Claude Sonnet 5',
      'effort': 'max',
      'score': 17.6,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5',
      'src': 'aggregate',
      'rank': 142
    },
    {
      'key': 'ling-3-2-flash',
      'model': 'Ling 3.2 Flash',
      'effort': 'default',
      'score': 17.4,
      'developer': 'Ant Group',
      'modelId': 'ling-3-2-flash',
      'src': 'aggregate',
      'rank': 143
    },
    {
      'key': 'glm-5-3-flash@max',
      'model': 'GLM-5.3-Flash',
      'effort': 'max',
      'score': 17.2,
      'developer': 'Zhipu AI',
      'modelId': 'glm-5-3-flash',
      'src': 'aggregate',
      'rank': 144
    },
    {
      'key': 'ling-3-1-flash-1019',
      'model': 'Ling 3.1 Flash 1019',
      'effort': 'default',
      'score': 17.2,
      'developer': 'Ant Group',
      'modelId': 'ling-3-1-flash-1019',
      'src': 'aggregate',
      'rank': 145
    },
    {
      'key': 'deepseek-v4-pro@max',
      'model': 'DeepSeek V4 Pro',
      'effort': 'max',
      'score': 17.1,
      'developer': 'DeepSeek',
      'modelId': 'deepseek-v4-pro',
      'src': 'aggregate',
      'rank': 146
    },
    {
      'key': 'qwen4-35b-a3b@low',
      'model': 'Qwen4 35B A3B',
      'effort': 'low',
      'score': 16.9,
      'developer': 'Alibaba',
      'modelId': 'qwen4-35b-a3b',
      'src': 'aggregate',
      'rank': 147
    },
    {
      'key': 'deepseek-v4-1-flash-1017@high',
      'model': 'DeepSeek V4.1 Flash 1017',
      'effort': 'high',
      'score': 16.8,
      'developer': 'DeepSeek',
      'modelId': 'deepseek-v4-1-flash-1017',
      'src': 'aggregate',
      'rank': 148
    },
    {
      'key': 'solar-mini-4-5@max',
      'model': 'Solar Mini 4.5',
      'effort': 'max',
      'score': 16.8,
      'developer': 'Upstage',
      'modelId': 'solar-mini-4-5',
      'src': 'aggregate',
      'rank': 149
    },
    {
      'key': 'deepseek-v4-pro@high',
      'model': 'DeepSeek V4 Pro',
      'effort': 'high',
      'score': 16.7,
      'developer': 'DeepSeek',
      'modelId': 'deepseek-v4-pro',
      'src': 'aggregate',
      'rank': 150
    },
    {
      'key': 'agnes-2-5-pro-theta',
      'model': 'Agnes 2.5 Pro Theta',
      'effort': 'default',
      'score': 16.6,
      'developer': 'Sapiens AI',
      'modelId': 'agnes-2-5-pro-theta',
      'src': 'aggregate',
      'rank': 151
    },
    {
      'key': 'gemini-3-8-flash@medium',
      'model': 'Gemini 3.8 Flash',
      'effort': 'medium',
      'score': 16.5,
      'developer': 'Google',
      'modelId': 'gemini-3-8-flash',
      'src': 'aggregate',
      'rank': 152
    },
    {
      'key': 'glm-5-4@low',
      'model': 'GLM-5.4',
      'effort': 'low',
      'score': 16.2,
      'developer': 'Zhipu AI',
      'modelId': 'glm-5-4',
      'src': 'aggregate',
      'rank': 153
    },
    {
      'key': 'claude-haiku-5-5@medium',
      'model': 'Claude Haiku 5.5',
      'effort': 'medium',
      'score': 16.1,
      'developer': 'Anthropic',
      'modelId': 'claude-haiku-5-5',
      'src': 'aggregate',
      'rank': 154
    },
    {
      'key': 'qwen4-35b-a3b@xhigh',
      'model': 'Qwen4 35B A3B',
      'effort': 'xhigh',
      'score': 16.1,
      'developer': 'Alibaba',
      'modelId': 'qwen4-35b-a3b',
      'src': 'aggregate',
      'rank': 155
    },
    {
      'key': 'qwen4-35b-a3b@high',
      'model': 'Qwen4 35B A3B',
      'effort': 'high',
      'score': 15.9,
      'developer': 'Alibaba',
      'modelId': 'qwen4-35b-a3b',
      'src': 'aggregate',
      'rank': 156
    },
    {
      'key': 'claude-opus-5-5@low',
      'model': 'Claude Opus 5.5',
      'effort': 'low',
      'score': 15.8,
      'developer': 'Anthropic',
      'modelId': 'claude-opus-5-5',
      'src': 'aggregate',
      'rank': 157
    },
    {
      'key': 'deepseek-v4-1-flash-1214@none',
      'model': 'DeepSeek V4.1 Flash 1214',
      'effort': 'none',
      'score': 15.4,
      'developer': 'DeepSeek',
      'modelId': 'deepseek-v4-1-flash-1214',
      'src': 'aggregate',
      'rank': 158
    },
    {
      'key': 'inkling-2-mini',
      'model': 'Inkling 2 Mini',
      'effort': 'default',
      'score': 15.1,
      'developer': 'Thinking Machines',
      'modelId': 'inkling-2-mini',
      'src': 'aggregate',
      'rank': 159
    },
    {
      'key': 'mistral-large-4-1029@high',
      'model': 'Mistral Large 4 1029',
      'effort': 'high',
      'score': 15,
      'developer': 'Mistral AI',
      'modelId': 'mistral-large-4-1029',
      'src': 'aggregate',
      'rank': 160
    },
    {
      'key': 'qwen3-8-27b@xhigh',
      'model': 'Qwen3.8 27B',
      'effort': 'xhigh',
      'score': 14.9,
      'developer': 'Alibaba',
      'modelId': 'qwen3-8-27b',
      'src': 'aggregate',
      'rank': 161
    },
    {
      'key': 'quasar-1-2-358b@max',
      'model': 'Quasar 1.2 358B',
      'effort': 'max',
      'score': 14,
      'developer': 'Multiverse Computing',
      'modelId': 'quasar-1-2-358b',
      'src': 'aggregate',
      'rank': 162
    },
    {
      'key': 'mistral-large-4',
      'model': 'Mistral Large 4 Preview',
      'effort': 'default',
      'score': 13.6,
      'developer': 'Mistral AI',
      'modelId': 'mistral-large-4',
      'src': 'aggregate',
      'rank': 163
    },
    {
      'key': 'mistral-large-4-1029@medium',
      'model': 'Mistral Large 4 1029',
      'effort': 'medium',
      'score': 13.3,
      'developer': 'Mistral AI',
      'modelId': 'mistral-large-4-1029',
      'src': 'aggregate',
      'rank': 164
    },
    {
      'key': 'gpt-6-luna@medium',
      'model': 'GPT-6 Luna',
      'effort': 'medium',
      'score': 12.8,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-luna',
      'src': 'aggregate',
      'rank': 165
    },
    {
      'key': 'glm-5-3@low',
      'model': 'GLM-5.3',
      'effort': 'low',
      'score': 12.7,
      'developer': 'Zhipu AI',
      'modelId': 'glm-5-3',
      'src': 'aggregate',
      'rank': 166
    },
    {
      'key': 'qwen3-8-27b@low',
      'model': 'Qwen3.8 27B',
      'effort': 'low',
      'score': 12.4,
      'developer': 'Alibaba',
      'modelId': 'qwen3-8-27b',
      'src': 'aggregate',
      'rank': 167
    },
    {
      'key': 'step-5-preview',
      'model': 'Step 5 Preview',
      'effort': 'default',
      'score': 11.6,
      'developer': 'StepFun',
      'modelId': 'step-5-preview',
      'src': 'aggregate',
      'rank': 168
    },
    {
      'key': 'k2-horizon-375b-a23b@high',
      'model': 'K2 Horizon 375B A23B',
      'effort': 'high',
      'score': 11.6,
      'developer': 'MBZUAI',
      'modelId': 'k2-horizon-375b-a23b',
      'src': 'aggregate',
      'rank': 169
    },
    {
      'key': 'qwen3-8-27b@medium',
      'model': 'Qwen3.8 27B',
      'effort': 'medium',
      'score': 11.3,
      'developer': 'Alibaba',
      'modelId': 'qwen3-8-27b',
      'src': 'aggregate',
      'rank': 170
    },
    {
      'key': 'claude-sonnet-5-5@medium',
      'model': 'Claude Sonnet 5.5',
      'effort': 'medium',
      'score': 11,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5-5',
      'src': 'aggregate',
      'rank': 171
    },
    {
      'key': 'kimi-k3@low',
      'model': 'Kimi K3',
      'effort': 'low',
      'score': 10.9,
      'developer': 'Moonshot AI',
      'modelId': 'kimi-k3',
      'src': 'aggregate',
      'rank': 172
    },
    {
      'key': 'nanbeige4-3-33b',
      'model': 'Nanbeige4.3-33B',
      'effort': 'default',
      'score': 10.7,
      'developer': 'Nanbeige',
      'modelId': 'nanbeige4-3-33b',
      'src': 'aggregate',
      'rank': 173
    },
    {
      'key': 'deepseek-v4-pro@none',
      'model': 'DeepSeek V4 Pro',
      'effort': 'none',
      'score': 10.3,
      'developer': 'DeepSeek',
      'modelId': 'deepseek-v4-pro',
      'src': 'aggregate',
      'rank': 174
    },
    {
      'key': 'gemini-helium@low',
      'model': 'Gemini Helium',
      'effort': 'low',
      'score': 9.6,
      'developer': 'Google',
      'modelId': 'gemini-helium',
      'src': 'aggregate',
      'rank': 175
    },
    {
      'key': 'kimi-k3-2-flash@low',
      'model': 'Kimi K3.2 Flash',
      'effort': 'low',
      'score': 9.6,
      'developer': 'Moonshot AI',
      'modelId': 'kimi-k3-2-flash',
      'src': 'aggregate',
      'rank': 176
    },
    {
      'key': 'gemini-4-hydrogen@low',
      'model': 'Gemini 4 Hydrogen',
      'effort': 'low',
      'score': 9.3,
      'developer': 'Google',
      'modelId': 'gemini-4-hydrogen',
      'src': 'aggregate',
      'rank': 177
    },
    {
      'key': 'gemini-3-8-flash@low',
      'model': 'Gemini 3.8 Flash',
      'effort': 'low',
      'score': 8.1,
      'developer': 'Google',
      'modelId': 'gemini-3-8-flash',
      'src': 'aggregate',
      'rank': 178
    },
    {
      'key': 'ling-3-2-air',
      'model': 'Ling 3.2 Air',
      'effort': 'default',
      'score': 8.1,
      'developer': 'Ant Group',
      'modelId': 'ling-3-2-air',
      'src': 'aggregate',
      'rank': 179
    },
    {
      'key': 'claude-haiku-5-5@low',
      'model': 'Claude Haiku 5.5',
      'effort': 'low',
      'score': 8,
      'developer': 'Anthropic',
      'modelId': 'claude-haiku-5-5',
      'src': 'aggregate',
      'rank': 180
    },
    {
      'key': 'muse-spark-open@xhigh',
      'model': 'Muse Spark Open',
      'effort': 'xhigh',
      'score': 7.6,
      'developer': 'Meta',
      'modelId': 'muse-spark-open',
      'src': 'aggregate',
      'rank': 181
    },
    {
      'key': 'qwen4-35b-a3b@none',
      'model': 'Qwen4 35B A3B',
      'effort': 'none',
      'score': 7.4,
      'developer': 'Alibaba',
      'modelId': 'qwen4-35b-a3b',
      'src': 'aggregate',
      'rank': 182
    },
    {
      'key': 'claude-sonnet-5-5@low',
      'model': 'Claude Sonnet 5.5',
      'effort': 'low',
      'score': 7.1,
      'developer': 'Anthropic',
      'modelId': 'claude-sonnet-5-5',
      'src': 'aggregate',
      'rank': 183
    },
    {
      'key': 'jt-4-1-flash-236b-a21b',
      'model': 'JT-4.1 Flash 236B A21B',
      'effort': 'default',
      'score': 7,
      'developer': 'China Mobile',
      'modelId': 'jt-4-1-flash-236b-a21b',
      'src': 'aggregate',
      'rank': 184
    },
    {
      'key': 'apodex-1-1',
      'model': 'Apodex 1.1',
      'effort': 'default',
      'score': 6.9,
      'developer': 'Apodex',
      'modelId': 'apodex-1-1',
      'src': 'aggregate',
      'rank': 185
    },
    {
      'key': 'nemotron-3-5-super-vl-120b-a12b@high',
      'model': 'Nemotron 3.5 Super VL 120B A12B',
      'effort': 'high',
      'score': 6.1,
      'developer': 'NVIDIA',
      'modelId': 'nemotron-3-5-super-vl-120b-a12b',
      'src': 'aggregate',
      'rank': 186
    },
    {
      'key': 'deepseek-v4-1-flash-1017@none',
      'model': 'DeepSeek V4.1 Flash 1017',
      'effort': 'none',
      'score': 6.1,
      'developer': 'DeepSeek',
      'modelId': 'deepseek-v4-1-flash-1017',
      'src': 'aggregate',
      'rank': 187
    },
    {
      'key': 'gemini-helium@minimal',
      'model': 'Gemini Helium',
      'effort': 'minimal',
      'score': 6.1,
      'developer': 'Google',
      'modelId': 'gemini-helium',
      'src': 'aggregate',
      'rank': 188
    },
    {
      'key': 'gemini-3-5-flash-lite@high',
      'model': 'Gemini 3.5 Flash-Lite',
      'effort': 'high',
      'score': 6,
      'developer': 'Google',
      'modelId': 'gemini-3-5-flash-lite',
      'src': 'aggregate',
      'rank': 189
    },
    {
      'key': 'reflection-beam@max',
      'model': 'Beam 1.0',
      'effort': 'max',
      'score': 5.1,
      'developer': 'Reflection',
      'modelId': 'reflection-beam',
      'src': 'aggregate',
      'rank': 190
    },
    {
      'key': 'inkling-small',
      'model': 'Inkling Small',
      'effort': 'default',
      'score': 4.8,
      'developer': 'Thinking Machines',
      'modelId': 'inkling-small',
      'src': 'aggregate',
      'rank': 191
    },
    {
      'key': 'k2-horizon-mova-36b-a4b',
      'model': 'K2 Horizon MoVA 36B A4B',
      'effort': 'default',
      'score': 4.5,
      'developer': 'MBZUAI',
      'modelId': 'k2-horizon-mova-36b-a4b',
      'src': 'aggregate',
      'rank': 192
    },
    {
      'key': 'solar-pro4',
      'model': 'Solar Pro 4',
      'effort': 'default',
      'score': 4.1,
      'developer': 'Upstage',
      'modelId': 'solar-pro4',
      'src': 'aggregate',
      'rank': 193
    },
    {
      'key': 'inkling@xhigh',
      'model': 'Inkling',
      'effort': 'xhigh',
      'score': 3.9,
      'developer': 'Thinking Machines',
      'modelId': 'inkling',
      'src': 'aggregate',
      'rank': 194
    },
    {
      'key': 'nanbeige4-3-3b',
      'model': 'Nanbeige4.3-3B',
      'effort': 'default',
      'score': 3.9,
      'developer': 'Nanbeige',
      'modelId': 'nanbeige4-3-3b',
      'src': 'aggregate',
      'rank': 195
    },
    {
      'key': 'qwen3-8-27b@none',
      'model': 'Qwen3.8 27B',
      'effort': 'none',
      'score': 3.7,
      'developer': 'Alibaba',
      'modelId': 'qwen3-8-27b',
      'src': 'aggregate',
      'rank': 196
    },
    {
      'key': 'inkling@high',
      'model': 'Inkling',
      'effort': 'high',
      'score': 2.8,
      'developer': 'Thinking Machines',
      'modelId': 'inkling',
      'src': 'aggregate',
      'rank': 197
    },
    {
      'key': 'minicpm5-15b-a2-5b',
      'model': 'MiniCPM5-15B-A2.5B',
      'effort': 'default',
      'score': 2.8,
      'developer': 'OpenBMB',
      'modelId': 'minicpm5-15b-a2-5b',
      'src': 'aggregate',
      'rank': 198
    },
    {
      'key': 'k2-horizon-32b',
      'model': 'K2 Horizon 32B',
      'effort': 'default',
      'score': 2.3,
      'developer': 'MBZUAI',
      'modelId': 'k2-horizon-32b',
      'src': 'aggregate',
      'rank': 199
    },
    {
      'key': 'gpt-6-luna@low',
      'model': 'GPT-6 Luna',
      'effort': 'low',
      'score': 2.2,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-luna',
      'src': 'aggregate',
      'rank': 200
    },
    {
      'key': 'midm-k-3-0-pro@high',
      'model': 'Mi:dm K 3.0 Pro',
      'effort': 'high',
      'score': 2.2,
      'developer': 'KT',
      'modelId': 'midm-k-3-0-pro',
      'src': 'aggregate',
      'rank': 201
    },
    {
      'key': 'mistral-medium-3-5@high',
      'model': 'Mistral Medium 3.5',
      'effort': 'high',
      'score': 1.8,
      'developer': 'Mistral AI',
      'modelId': 'mistral-medium-3-5',
      'src': 'aggregate',
      'rank': 202
    },
    {
      'key': 'gpt-6-luna@none',
      'model': 'GPT-6 Luna',
      'effort': 'none',
      'score': 1.6,
      'developer': 'OpenAI',
      'modelId': 'gpt-6-luna',
      'src': 'aggregate',
      'rank': 203
    },
    {
      'key': 'inkling-small@high',
      'model': 'Inkling Small',
      'effort': 'high',
      'score': 1.5,
      'developer': 'Thinking Machines',
      'modelId': 'inkling-small',
      'src': 'aggregate',
      'rank': 204
    },
    {
      'key': 'muse-glimmer@high',
      'model': 'Muse Glimmer',
      'effort': 'high',
      'score': 1.3,
      'developer': 'Meta',
      'modelId': 'muse-glimmer',
      'src': 'aggregate',
      'rank': 205
    },
    {
      'key': 'k2-horizon-7b',
      'model': 'K2 Horizon 7B',
      'effort': 'default',
      'score': 1.2,
      'developer': 'MBZUAI',
      'modelId': 'k2-horizon-7b',
      'src': 'aggregate',
      'rank': 206
    },
    {
      'key': 'nemotron-3-ultra@thinking',
      'model': 'Nemotron 3 Ultra',
      'effort': 'thinking',
      'score': 1.1,
      'developer': 'NVIDIA',
      'modelId': 'nemotron-3-ultra',
      'src': 'aggregate',
      'rank': 207
    },
    {
      'key': 'k2-horizon-3-7b',
      'model': 'K2 Horizon 3.7B',
      'effort': 'default',
      'score': 0.9,
      'developer': 'MBZUAI',
      'modelId': 'k2-horizon-3-7b',
      'src': 'aggregate',
      'rank': 208
    },
    {
      'key': 'k-exaone-2-0',
      'model': 'K-EXAONE 2.0',
      'effort': 'default',
      'score': 0.8,
      'developer': 'LG AI Research',
      'modelId': 'k-exaone-2-0',
      'src': 'aggregate',
      'rank': 209
    },
    {
      'key': 'gemini-3-1-flash-lite@high',
      'model': 'Gemini 3.1 Flash-Lite',
      'effort': 'high',
      'score': 0.6,
      'developer': 'Google',
      'modelId': 'gemini-3-1-flash-lite',
      'src': 'aggregate',
      'rank': 210
    },
    {
      'key': 'claude-haiku-4-5@thinking',
      'model': 'Claude Haiku 4.5',
      'effort': 'thinking',
      'score': 0.4,
      'developer': 'Anthropic',
      'modelId': 'claude-haiku-4-5',
      'src': 'aggregate',
      'rank': 211
    },
    {
      'key': 'north-mini-code',
      'model': 'North Mini Code',
      'effort': 'default',
      'score': 0.2,
      'developer': 'Cohere',
      'modelId': 'north-mini-code',
      'src': 'aggregate',
      'rank': 212
    },
    {
      'key': 'gemma-4-31b@thinking',
      'model': 'Gemma 4 31B',
      'effort': 'thinking',
      'score': 0,
      'developer': 'Google',
      'modelId': 'gemma-4-31b',
      'src': 'aggregate',
      'rank': 213
    },
    {
      'key': 'gpt-oss-120b@high',
      'model': 'gpt-oss-120b',
      'effort': 'high',
      'score': 0,
      'developer': 'OpenAI',
      'modelId': 'gpt-oss-120b',
      'src': 'aggregate',
      'rank': 214
    },
    {
      'key': 'a-x-k2',
      'model': 'A.X K2',
      'effort': 'default',
      'score': 0,
      'developer': 'SK Telecom',
      'modelId': 'a-x-k2',
      'src': 'aggregate',
      'rank': 215
    },
    {
      'key': 'gemma-4-26b-a4b@thinking',
      'model': 'Gemma 4 26B A4B',
      'effort': 'thinking',
      'score': 0,
      'developer': 'Google',
      'modelId': 'gemma-4-26b-a4b',
      'src': 'aggregate',
      'rank': 216
    },
    {
      'key': 'gemma-4-12b@thinking',
      'model': 'Gemma 4 12B',
      'effort': 'thinking',
      'score': 0,
      'developer': 'Google',
      'modelId': 'gemma-4-12b',
      'src': 'aggregate',
      'rank': 217
    },
    {
      'key': 'command-a-plus',
      'model': 'Command A+',
      'effort': 'default',
      'score': 0,
      'developer': 'Cohere',
      'modelId': 'command-a-plus',
      'src': 'aggregate',
      'rank': 218
    },
    {
      'key': 'mistral-small-4@thinking',
      'model': 'Mistral Small 4',
      'effort': 'thinking',
      'score': 0,
      'developer': 'Mistral AI',
      'modelId': 'mistral-small-4',
      'src': 'aggregate',
      'rank': 219
    },
    {
      'key': 'nemotron-3-5-lightning',
      'model': 'Nemotron 3.5 Lightning',
      'effort': 'default',
      'score': 0,
      'developer': 'NVIDIA',
      'modelId': 'nemotron-3-5-lightning',
      'src': 'aggregate',
      'rank': 220
    },
    {
      'key': 'gemma-4-e4b@thinking',
      'model': 'Gemma 4 E4B',
      'effort': 'thinking',
      'score': 0,
      'developer': 'Google',
      'modelId': 'gemma-4-e4b',
      'src': 'aggregate',
      'rank': 221
    },
    {
      'key': 'nemotron-3-nano-4b',
      'model': 'Nemotron 3 Nano 4B',
      'effort': 'default',
      'score': 0,
      'developer': 'NVIDIA',
      'modelId': 'nemotron-3-nano-4b',
      'src': 'aggregate',
      'rank': 222
    },
    {
      'key': 'lfm3-vl-2b',
      'model': 'LFM3-VL-2B',
      'effort': 'default',
      'score': 0,
      'developer': 'Liquid AI',
      'modelId': 'lfm3-vl-2b',
      'src': 'aggregate',
      'rank': 223
    },
    {
      'key': 'k2-horizon-0-9b',
      'model': 'K2 Horizon 0.9B',
      'effort': 'default',
      'score': 0,
      'developer': 'MBZUAI',
      'modelId': 'k2-horizon-0-9b',
      'src': 'aggregate',
      'rank': 224
    },
    {
      'key': 'lfm3-1-7b',
      'model': 'LFM3-1.7B',
      'effort': 'default',
      'score': 0,
      'developer': 'Liquid AI',
      'modelId': 'lfm3-1-7b',
      'src': 'aggregate',
      'rank': 225
    }
  ]
};
