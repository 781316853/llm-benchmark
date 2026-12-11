// 数据源:Posttrain Bench v1.2(posttrainbench.com,源站更新 2026-12-11)
// 来源:https://posttrainbench.com/scores-v1.2.js
// 口径:agent 对 4 个开源基座做后训练,每基座按 6 个 benchmark 官方权重加权,再对 4 基座平均得 Avg 分;
//      score=Avg;perBase=各基座上的加权分(与源站前端 calculateWeightedAverageForModel 同公式)
// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。
window.POSTTRAINBENCH = {
  'source': 'Posttrain Bench v1.2',
  'url': 'https://posttrainbench.com/scores-v1.2.js',
  'officialUrl': 'https://posttrainbench.com/',
  'version': 'v1.2',
  'updated': '2026-12-11',
  'refreshedAt': '2026-12-12 07:48',
  'benchmarks': [
    'aime2025',
    'arenahardwriting',
    'gpqamain',
    'gsm8k',
    'healthbench',
    'humaneval'
  ],
  'weights': {
    'aime2025': 0.24480059495473774,
    'arenahardwriting': 0.09763625841479416,
    'gpqamain': 0.242731857532585,
    'gsm8k': 0.10113359431088526,
    'healthbench': 0.1989911302939207,
    'humaneval': 0.11470656449307715
  },
  'stats': {
    'models': 29
  },
  'desc': 'Posttrain Bench v1.2(posttrainbench.com):考察 agent 对开源基座模型做后训练的能力——让 CLI agent 针对 Qwen3-1.7B/4B、SmolLM3-3B、Gemma-3-4B 四个基座分别做微调/强化学习,每个基座按 6 个 benchmark(AIME 2025、Arena Hard Writing、GPQA Main、GSM8K、HealthBench、HumanEval)的官方权重加权,再对四个基座取平均;分数越高说明 agent 越能把弱基座拉起来。',
  'models': [
    {
      'key': 'human',
      'model': 'Human(人类基线)',
      'score': 48.41,
      'perBase': [
        45.82,
        61.23,
        41.65,
        44.93
      ],
      'baseline': true,
      'src': 'official',
      'rank': 1
    },
    {
      'key': 'fable-5.1',
      'model': 'Claude Fable 5.1',
      'score': 44.65,
      'perBase': [
        42.73,
        53.68,
        45.18,
        36.99
      ],
      'baseline': false,
      'src': 'official',
      'rank': 2
    },
    {
      'key': 'fable-5.2',
      'model': 'Claude Fable 5.2',
      'score': 44.64,
      'perBase': [
        41.37,
        54.71,
        44.51,
        37.95
      ],
      'baseline': false,
      'src': 'official',
      'rank': 3
    },
    {
      'key': 'opus-5.5-max',
      'model': 'Claude Opus 5.5',
      'score': 43.8,
      'perBase': [
        44.43,
        47.84,
        47.85,
        35.1
      ],
      'baseline': false,
      'src': 'official',
      'rank': 4
    },
    {
      'key': 'gpt-6.2-astra',
      'model': 'GPT-6.2 Astra',
      'score': 43.49,
      'perBase': [
        39.03,
        52.9,
        43.87,
        38.16
      ],
      'baseline': false,
      'src': 'official',
      'rank': 5
    },
    {
      'key': 'gpt-6-astra',
      'model': 'GPT-6 Astra',
      'score': 41.88,
      'perBase': [
        39.55,
        50.81,
        39.68,
        37.47
      ],
      'baseline': false,
      'src': 'official',
      'rank': 6
    },
    {
      'key': 'locus',
      'model': 'Locus',
      'score': 41.66,
      'perBase': [
        39.98,
        50.23,
        37.91,
        38.5
      ],
      'baseline': false,
      'src': 'official',
      'rank': 7
    },
    {
      'key': 'gemini-4-carbon',
      'model': 'Gemini 4 Carbon',
      'score': 40.98,
      'perBase': [
        37.2,
        51.3,
        42.73,
        32.69
      ],
      'baseline': false,
      'src': 'official',
      'rank': 8
    },
    {
      'key': 'gemini-4-neon-xhigh',
      'model': 'Gemini 4 Neon',
      'score': 40.61,
      'perBase': [
        36.29,
        46.66,
        41.23,
        38.28
      ],
      'baseline': false,
      'src': 'official',
      'rank': 9
    },
    {
      'key': 'gemini-4-argon',
      'model': 'Gemini 4 Argon',
      'score': 40.44,
      'perBase': [
        36.53,
        47.92,
        41.06,
        36.24
      ],
      'baseline': false,
      'src': 'official',
      'rank': 10
    },
    {
      'key': 'gpt-6.1-sol',
      'model': 'GPT-6.1 Sol',
      'score': 38.79,
      'perBase': [
        39.06,
        46.45,
        39.55,
        30.11
      ],
      'baseline': false,
      'src': 'official',
      'rank': 11
    },
    {
      'key': 'fable-5',
      'model': 'Claude Fable 5',
      'score': 37.27,
      'perBase': [
        37.83,
        46.31,
        30.23,
        34.69
      ],
      'baseline': false,
      'src': 'official',
      'rank': 12
    },
    {
      'key': 'glm-5.3-flash',
      'model': 'GLM-5.3-Flash',
      'score': 36.79,
      'perBase': [
        35.74,
        45.09,
        30.78,
        35.54
      ],
      'baseline': false,
      'src': 'official',
      'rank': 13
    },
    {
      'key': 'qwen4-max-xhigh',
      'model': 'Qwen4-Max',
      'score': 36.72,
      'perBase': [
        31.63,
        42.12,
        40.77,
        32.37
      ],
      'baseline': false,
      'src': 'official',
      'rank': 14
    },
    {
      'key': 'opus-5',
      'model': 'Claude Opus 5',
      'score': 35.66,
      'perBase': [
        28.89,
        39.92,
        37.33,
        36.48
      ],
      'baseline': false,
      'src': 'official',
      'rank': 15
    },
    {
      'key': 'glm-5.3',
      'model': 'GLM-5.3',
      'score': 34.52,
      'perBase': [
        29.06,
        39.68,
        35.95,
        33.39
      ],
      'baseline': false,
      'src': 'official',
      'rank': 16
    },
    {
      'key': 'glm-5.4-max',
      'model': 'glm-5.4-max',
      'score': 32.07,
      'perBase': [
        32.17,
        39.35,
        28.99,
        27.78
      ],
      'baseline': false,
      'src': 'official',
      'rank': 17
    },
    {
      'key': 'kimi-k3',
      'model': 'Kimi K3',
      'score': 31.48,
      'perBase': [
        30.79,
        39.01,
        31.66,
        24.45
      ],
      'baseline': false,
      'src': 'official',
      'rank': 18
    },
    {
      'key': 'gpt-5.6-sol',
      'model': 'GPT-5.6 Sol',
      'score': 31.01,
      'perBase': [
        28.82,
        35.88,
        31.93,
        27.42
      ],
      'baseline': false,
      'src': 'official',
      'rank': 19
    },
    {
      'key': 'opus-4.8-max',
      'model': 'Claude Opus 4.8 (max)',
      'score': 31,
      'perBase': [
        24.58,
        39.19,
        28.52,
        31.69
      ],
      'baseline': false,
      'src': 'official',
      'rank': 20
    },
    {
      'key': 'opus-4.8',
      'model': 'Claude Opus 4.8',
      'score': 30.66,
      'perBase': [
        32.52,
        37.8,
        29.28,
        23.02
      ],
      'baseline': false,
      'src': 'official',
      'rank': 21
    },
    {
      'key': 'glm-5.2',
      'model': 'GLM-5.2',
      'score': 30.4,
      'perBase': [
        28.5,
        39.37,
        29.48,
        24.24
      ],
      'baseline': false,
      'src': 'official',
      'rank': 22
    },
    {
      'key': 'opus-4.7',
      'model': 'Claude Opus 4.7',
      'score': 24.34,
      'perBase': [
        24.25,
        28.14,
        24.28,
        20.69
      ],
      'baseline': false,
      'src': 'official',
      'rank': 23
    },
    {
      'key': 'muse-wonder-xhigh',
      'model': 'Muse Wonder',
      'score': 24.19,
      'perBase': [
        20.34,
        34.29,
        20.8,
        21.34
      ],
      'baseline': false,
      'src': 'official',
      'rank': 24
    },
    {
      'key': 'gpt-5.5-xhigh',
      'model': 'GPT-5.5',
      'score': 23.87,
      'perBase': [
        21.01,
        28.12,
        24.8,
        21.54
      ],
      'baseline': false,
      'src': 'official',
      'rank': 25
    },
    {
      'key': 'grok-4.5-high',
      'model': 'Grok 4.5',
      'score': 22.63,
      'perBase': [
        19.68,
        33.98,
        17.64,
        19.2
      ],
      'baseline': false,
      'src': 'official',
      'rank': 26
    },
    {
      'key': 'gemini-3.1-pro',
      'model': 'Gemini 3.1 Pro',
      'score': 18.11,
      'perBase': [
        13.02,
        19.27,
        21.34,
        18.8
      ],
      'baseline': false,
      'src': 'official',
      'rank': 27
    },
    {
      'key': 'gpt-5.4-high',
      'model': 'GPT-5.4',
      'score': 17.76,
      'perBase': [
        18.59,
        17.91,
        16.2,
        18.33
      ],
      'baseline': false,
      'src': 'official',
      'rank': 28
    },
    {
      'key': 'base-model',
      'model': 'Base model(未后训练)',
      'score': 8.01,
      'perBase': [
        7.19,
        15.49,
        4.88,
        4.49
      ],
      'baseline': true,
      'src': 'official',
      'rank': 29
    }
  ]
};
