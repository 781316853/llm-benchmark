// 数据源:CursorBench(Cursor 官方 · 编码 Agent 实测,更新于 2027-01-02)
// 来源:https://cursor.com/cursorbench(官方:https://cursor.com/cursorbench)
// 字段:models[]=模型级主榜(每模型取最优档位);configs[]=源站全表 model×档位配置
//      score=CursorBench 4.1 分(%);costUsd=平均每任务成本(USD);tokens/steps=每任务平均
// 用途:「权威基准测试」页完整展示;仅展示,不计入综合分与命中数(harness 绑定 Cursor 自家 agent,口径不可比)。
window.CURSORBENCH = {
  'source': 'CursorBench',
  'url': 'https://cursor.com/cursorbench',
  'officialUrl': 'https://cursor.com/cursorbench',
  'version': '4.1',
  'updated': '2027-01-02',
  'refreshedAt': '2027-01-02 14:54',
  'stats': {
    'entries': 106,
    'models': 25
  },
  'desc': 'CursorBench 4.1(Cursor 官方):在 Cursor 自家 agent harness 上评测来自真实 Cursor 会话的模糊、跨文件任务(编辑/重构/排查/意图理解/长任务管理/设计一致性),agentic grader 判定、允许多种正确答案;分数越高越好,成本/耗时越低越优。',
  'models': [
    {
      'model': 'GPT-6.3 Astra',
      'effort': 'Max',
      'score': 67.7,
      'costUsd': 11.36,
      'tokens': 57249,
      'steps': 86,
      'configs': 5,
      'src': 'official',
      'rank': 1
    },
    {
      'model': 'Grok 5 Beta',
      'effort': 'Max',
      'score': 67.5,
      'costUsd': 8.25,
      'tokens': 63464,
      'steps': 190,
      'configs': 4,
      'src': 'official',
      'rank': 2
    },
    {
      'model': 'Gemini Neon',
      'effort': 'Extra High',
      'score': 65.4,
      'costUsd': 10.67,
      'tokens': 136273,
      'steps': 73,
      'configs': 4,
      'src': 'official',
      'rank': 3
    },
    {
      'model': 'GPT-6.2 Astra',
      'effort': 'Max',
      'score': 65.2,
      'costUsd': 8.12,
      'tokens': 44536,
      'steps': 80,
      'configs': 5,
      'src': 'official',
      'rank': 4
    },
    {
      'model': 'Opus 5.6',
      'effort': 'Max',
      'score': 63.9,
      'costUsd': 15.62,
      'tokens': 281635,
      'steps': 111,
      'configs': 5,
      'src': 'official',
      'rank': 5
    },
    {
      'model': 'Gemini Carbon',
      'effort': 'High',
      'score': 61.5,
      'costUsd': 8.52,
      'tokens': 114518,
      'steps': 97,
      'configs': 3,
      'src': 'official',
      'rank': 6
    },
    {
      'model': 'Gemini Hydrogen',
      'effort': 'Extra High',
      'score': 61.4,
      'costUsd': 8.09,
      'tokens': 205981,
      'steps': 113,
      'configs': 4,
      'src': 'official',
      'rank': 7
    },
    {
      'model': 'Fable 5.2',
      'effort': 'Max',
      'score': 61.3,
      'costUsd': 48.11,
      'tokens': 541003,
      'steps': 295,
      'configs': 5,
      'src': 'official',
      'rank': 8
    },
    {
      'model': 'Sonnet 5.6',
      'effort': 'Max',
      'score': 58.9,
      'costUsd': 6.24,
      'tokens': 206904,
      'steps': 148,
      'configs': 5,
      'src': 'official',
      'rank': 9
    },
    {
      'model': 'Opus 5.5',
      'effort': 'Max',
      'score': 58.1,
      'costUsd': 11.88,
      'tokens': 213070,
      'steps': 144,
      'configs': 5,
      'src': 'official',
      'rank': 10
    },
    {
      'model': 'Gemini Helium',
      'effort': 'Extra High',
      'score': 57.4,
      'costUsd': 2.01,
      'tokens': 78188,
      'steps': 46,
      'configs': 5,
      'src': 'official',
      'rank': 11
    },
    {
      'model': 'GPT-6.2 Sol',
      'effort': 'Max',
      'score': 57.3,
      'costUsd': 1.67,
      'tokens': 37923,
      'steps': 78,
      'configs': 5,
      'src': 'official',
      'rank': 12
    },
    {
      'model': 'Gemini Argon',
      'effort': 'High',
      'score': 56.5,
      'costUsd': 9.14,
      'tokens': 135038,
      'steps': 118,
      'configs': 3,
      'src': 'official',
      'rank': 13
    },
    {
      'model': 'GPT-6.1 Terra',
      'effort': 'Max',
      'score': 54.6,
      'costUsd': 1.56,
      'tokens': 61488,
      'steps': 163,
      'configs': 5,
      'src': 'official',
      'rank': 14
    },
    {
      'model': 'Sonnet 5.5',
      'effort': 'Max',
      'score': 54.4,
      'costUsd': 8.63,
      'tokens': 342273,
      'steps': 199,
      'configs': 5,
      'src': 'official',
      'rank': 15
    },
    {
      'model': 'Grok 4.7',
      'effort': 'Extra High',
      'score': 48.6,
      'costUsd': 10.19,
      'tokens': 90268,
      'steps': 110,
      'configs': 4,
      'src': 'official',
      'rank': 16
    },
    {
      'model': 'Haiku 5.5',
      'effort': 'Max',
      'score': 48.4,
      'costUsd': 1.14,
      'tokens': 344890,
      'steps': 166,
      'configs': 5,
      'src': 'official',
      'rank': 17
    },
    {
      'model': 'Muse Ember 1.1',
      'effort': 'Max',
      'score': 47.1,
      'costUsd': 0.06,
      'tokens': 54930,
      'steps': 112,
      'configs': 5,
      'src': 'official',
      'rank': 18
    },
    {
      'model': 'Amazon Ergo',
      'effort': null,
      'score': 46.6,
      'costUsd': 1.57,
      'tokens': 102180,
      'steps': 188,
      'configs': 1,
      'src': 'official',
      'rank': 19
    },
    {
      'model': 'GPT-6.1 Sol',
      'effort': 'Max',
      'score': 45.2,
      'costUsd': 1.13,
      'tokens': 26786,
      'steps': 38,
      'configs': 5,
      'src': 'official',
      'rank': 20
    },
    {
      'model': 'Muse Spark 1.3',
      'effort': 'Max',
      'score': 41.9,
      'costUsd': 2.89,
      'tokens': 56572,
      'steps': 113,
      'configs': 6,
      'src': 'official',
      'rank': 21
    },
    {
      'model': 'GPT-5.6 Sol',
      'effort': 'Max',
      'score': 40.9,
      'costUsd': 7.6,
      'tokens': 40466,
      'steps': 100,
      'configs': 5,
      'src': 'official',
      'rank': 22
    },
    {
      'model': 'GPT-6 Luna',
      'effort': 'Max',
      'score': 32.8,
      'costUsd': 0.15,
      'tokens': 71153,
      'steps': 75,
      'configs': 5,
      'src': 'official',
      'rank': 23
    },
    {
      'model': 'GPT-6.1 Terra None',
      'effort': null,
      'score': 32.5,
      'costUsd': 0.39,
      'tokens': 7070,
      'steps': 54,
      'configs': 1,
      'src': 'official',
      'rank': 24
    },
    {
      'model': 'GPT-6 Luna None',
      'effort': null,
      'score': 12.1,
      'costUsd': 0.1,
      'tokens': 8001,
      'steps': 96,
      'configs': 1,
      'src': 'official',
      'rank': 25
    }
  ],
  'configs': [
    {
      'rank': 1,
      'model': 'GPT-6.3 Astra',
      'effort': 'Max',
      'score': 67.7,
      'costUsd': 11.36,
      'tokens': 57249,
      'steps': 86,
      'src': 'official'
    },
    {
      'rank': 2,
      'model': 'Grok 5 Beta',
      'effort': 'Max',
      'score': 67.5,
      'costUsd': 8.25,
      'tokens': 63464,
      'steps': 190,
      'src': 'official'
    },
    {
      'rank': 3,
      'model': 'Grok 5 Beta',
      'effort': 'High',
      'score': 66.1,
      'costUsd': 4.27,
      'tokens': 35897,
      'steps': 105,
      'src': 'official'
    },
    {
      'rank': 4,
      'model': 'Gemini Neon',
      'effort': 'Extra High',
      'score': 65.4,
      'costUsd': 10.67,
      'tokens': 136273,
      'steps': 73,
      'src': 'official'
    },
    {
      'rank': 5,
      'model': 'GPT-6.2 Astra',
      'effort': 'Max',
      'score': 65.2,
      'costUsd': 8.12,
      'tokens': 44536,
      'steps': 80,
      'src': 'official'
    },
    {
      'rank': 6,
      'model': 'GPT-6.3 Astra',
      'effort': 'Extra High',
      'score': 64.4,
      'costUsd': 6.49,
      'tokens': 22159,
      'steps': 60,
      'src': 'official'
    },
    {
      'rank': 7,
      'model': 'Grok 5 Beta',
      'effort': 'Medium',
      'score': 64.3,
      'costUsd': 2.29,
      'tokens': 22461,
      'steps': 63,
      'src': 'official'
    },
    {
      'rank': 8,
      'model': 'Opus 5.6',
      'effort': 'Max',
      'score': 63.9,
      'costUsd': 15.62,
      'tokens': 281635,
      'steps': 111,
      'src': 'official'
    },
    {
      'rank': 9,
      'model': 'Gemini Neon',
      'effort': 'High',
      'score': 63.7,
      'costUsd': 6.54,
      'tokens': 88596,
      'steps': 56,
      'src': 'official'
    },
    {
      'rank': 10,
      'model': 'GPT-6.2 Astra',
      'effort': 'Extra High',
      'score': 63.1,
      'costUsd': 6.44,
      'tokens': 30190,
      'steps': 66,
      'src': 'official'
    },
    {
      'rank': 11,
      'model': 'GPT-6.2 Astra',
      'effort': 'High',
      'score': 62.8,
      'costUsd': 5.36,
      'tokens': 23886,
      'steps': 61,
      'src': 'official'
    },
    {
      'rank': 12,
      'model': 'GPT-6.3 Astra',
      'effort': 'High',
      'score': 62.1,
      'costUsd': 4.27,
      'tokens': 15757,
      'steps': 50,
      'src': 'official'
    },
    {
      'rank': 13,
      'model': 'Gemini Carbon',
      'effort': 'High',
      'score': 61.5,
      'costUsd': 8.52,
      'tokens': 114518,
      'steps': 97,
      'src': 'official'
    },
    {
      'rank': 14,
      'model': 'Gemini Hydrogen',
      'effort': 'Extra High',
      'score': 61.4,
      'costUsd': 8.09,
      'tokens': 205981,
      'steps': 113,
      'src': 'official'
    },
    {
      'rank': 15,
      'model': 'Fable 5.2',
      'effort': 'Max',
      'score': 61.3,
      'costUsd': 48.11,
      'tokens': 541003,
      'steps': 295,
      'src': 'official'
    },
    {
      'rank': 16,
      'model': 'Opus 5.6',
      'effort': 'High',
      'score': 61,
      'costUsd': 3.25,
      'tokens': 45108,
      'steps': 24,
      'src': 'official'
    },
    {
      'rank': 17,
      'model': 'Opus 5.6',
      'effort': 'Extra High',
      'score': 60.9,
      'costUsd': 4.62,
      'tokens': 69463,
      'steps': 36,
      'src': 'official'
    },
    {
      'rank': 18,
      'model': 'Gemini Carbon',
      'effort': 'Medium',
      'score': 60.4,
      'costUsd': 7.22,
      'tokens': 103189,
      'steps': 83,
      'src': 'official'
    },
    {
      'rank': 19,
      'model': 'Grok 5 Beta',
      'effort': 'Low',
      'score': 59.8,
      'costUsd': 0.87,
      'tokens': 10515,
      'steps': 33,
      'src': 'official'
    },
    {
      'rank': 20,
      'model': 'Opus 5.6',
      'effort': 'Low',
      'score': 58.9,
      'costUsd': 2.27,
      'tokens': 29529,
      'steps': 17,
      'src': 'official'
    },
    {
      'rank': 21,
      'model': 'Sonnet 5.6',
      'effort': 'Max',
      'score': 58.9,
      'costUsd': 6.24,
      'tokens': 206904,
      'steps': 148,
      'src': 'official'
    },
    {
      'rank': 22,
      'model': 'Fable 5.2',
      'effort': 'Extra High',
      'score': 58.8,
      'costUsd': 17.84,
      'tokens': 194918,
      'steps': 122,
      'src': 'official'
    },
    {
      'rank': 23,
      'model': 'GPT-6.2 Astra',
      'effort': 'Medium',
      'score': 58.8,
      'costUsd': 3.17,
      'tokens': 13362,
      'steps': 47,
      'src': 'official'
    },
    {
      'rank': 24,
      'model': 'Opus 5.6',
      'effort': 'Medium',
      'score': 58.6,
      'costUsd': 2.56,
      'tokens': 33599,
      'steps': 19,
      'src': 'official'
    },
    {
      'rank': 25,
      'model': 'Opus 5.5',
      'effort': 'Max',
      'score': 58.1,
      'costUsd': 11.88,
      'tokens': 213070,
      'steps': 144,
      'src': 'official'
    },
    {
      'rank': 26,
      'model': 'Gemini Neon',
      'effort': 'Medium',
      'score': 57.7,
      'costUsd': 3.07,
      'tokens': 47059,
      'steps': 41,
      'src': 'official'
    },
    {
      'rank': 27,
      'model': 'Gemini Helium',
      'effort': 'Extra High',
      'score': 57.4,
      'costUsd': 2.01,
      'tokens': 78188,
      'steps': 46,
      'src': 'official'
    },
    {
      'rank': 28,
      'model': 'GPT-6.2 Sol',
      'effort': 'Max',
      'score': 57.3,
      'costUsd': 1.67,
      'tokens': 37923,
      'steps': 78,
      'src': 'official'
    },
    {
      'rank': 29,
      'model': 'Gemini Hydrogen',
      'effort': 'High',
      'score': 57.3,
      'costUsd': 4.57,
      'tokens': 113807,
      'steps': 77,
      'src': 'official'
    },
    {
      'rank': 30,
      'model': 'Sonnet 5.6',
      'effort': 'Extra High',
      'score': 57,
      'costUsd': 2.57,
      'tokens': 81730,
      'steps': 59,
      'src': 'official'
    },
    {
      'rank': 31,
      'model': 'Opus 5.5',
      'effort': 'Extra High',
      'score': 56.7,
      'costUsd': 6.54,
      'tokens': 104901,
      'steps': 95,
      'src': 'official'
    },
    {
      'rank': 32,
      'model': 'Fable 5.2',
      'effort': 'High',
      'score': 56.5,
      'costUsd': 10.51,
      'tokens': 108213,
      'steps': 77,
      'src': 'official'
    },
    {
      'rank': 33,
      'model': 'GPT-6.3 Astra',
      'effort': 'Medium',
      'score': 56.5,
      'costUsd': 1.86,
      'tokens': 7355,
      'steps': 37,
      'src': 'official'
    },
    {
      'rank': 34,
      'model': 'Gemini Argon',
      'effort': 'High',
      'score': 56.5,
      'costUsd': 9.14,
      'tokens': 135038,
      'steps': 118,
      'src': 'official'
    },
    {
      'rank': 35,
      'model': 'Gemini Argon',
      'effort': 'Medium',
      'score': 55.8,
      'costUsd': 7.64,
      'tokens': 128231,
      'steps': 101,
      'src': 'official'
    },
    {
      'rank': 36,
      'model': 'Gemini Carbon',
      'effort': 'Low',
      'score': 55,
      'costUsd': 8.64,
      'tokens': 48526,
      'steps': 127,
      'src': 'official'
    },
    {
      'rank': 37,
      'model': 'Gemini Helium',
      'effort': 'High',
      'score': 54.7,
      'costUsd': 2.04,
      'tokens': 56819,
      'steps': 46,
      'src': 'official'
    },
    {
      'rank': 38,
      'model': 'GPT-6.1 Terra',
      'effort': 'Max',
      'score': 54.6,
      'costUsd': 1.56,
      'tokens': 61488,
      'steps': 163,
      'src': 'official'
    },
    {
      'rank': 39,
      'model': 'Opus 5.5',
      'effort': 'High',
      'score': 54.5,
      'costUsd': 3.87,
      'tokens': 56162,
      'steps': 64,
      'src': 'official'
    },
    {
      'rank': 40,
      'model': 'Sonnet 5.5',
      'effort': 'Max',
      'score': 54.4,
      'costUsd': 8.63,
      'tokens': 342273,
      'steps': 199,
      'src': 'official'
    },
    {
      'rank': 41,
      'model': 'Fable 5.2',
      'effort': 'Medium',
      'score': 54.2,
      'costUsd': 5.01,
      'tokens': 47678,
      'steps': 40,
      'src': 'official'
    },
    {
      'rank': 42,
      'model': 'GPT-6.2 Sol',
      'effort': 'Extra High',
      'score': 53.8,
      'costUsd': 1.23,
      'tokens': 24471,
      'steps': 54,
      'src': 'official'
    },
    {
      'rank': 43,
      'model': 'Sonnet 5.6',
      'effort': 'High',
      'score': 53.7,
      'costUsd': 1.57,
      'tokens': 46013,
      'steps': 36,
      'src': 'official'
    },
    {
      'rank': 44,
      'model': 'Fable 5.2',
      'effort': 'Low',
      'score': 53.4,
      'costUsd': 4.26,
      'tokens': 40384,
      'steps': 34,
      'src': 'official'
    },
    {
      'rank': 45,
      'model': 'GPT-6.2 Sol',
      'effort': 'High',
      'score': 53,
      'costUsd': 1.06,
      'tokens': 20196,
      'steps': 52,
      'src': 'official'
    },
    {
      'rank': 46,
      'model': 'Sonnet 5.6',
      'effort': 'Medium',
      'score': 51.1,
      'costUsd': 0.92,
      'tokens': 25252,
      'steps': 21,
      'src': 'official'
    },
    {
      'rank': 47,
      'model': 'GPT-6.2 Sol',
      'effort': 'Medium',
      'score': 50.5,
      'costUsd': 0.79,
      'tokens': 14394,
      'steps': 46,
      'src': 'official'
    },
    {
      'rank': 48,
      'model': 'Opus 5.5',
      'effort': 'Medium',
      'score': 50,
      'costUsd': 2.85,
      'tokens': 39736,
      'steps': 52,
      'src': 'official'
    },
    {
      'rank': 49,
      'model': 'Sonnet 5.5',
      'effort': 'Extra High',
      'score': 49.9,
      'costUsd': 3.13,
      'tokens': 112299,
      'steps': 87,
      'src': 'official'
    },
    {
      'rank': 50,
      'model': 'GPT-6.1 Terra',
      'effort': 'Extra High',
      'score': 49.4,
      'costUsd': 0.78,
      'tokens': 25362,
      'steps': 68,
      'src': 'official'
    },
    {
      'rank': 51,
      'model': 'Grok 4.7',
      'effort': 'Extra High',
      'score': 48.6,
      'costUsd': 10.19,
      'tokens': 90268,
      'steps': 110,
      'src': 'official'
    },
    {
      'rank': 52,
      'model': 'Sonnet 5.6',
      'effort': 'Low',
      'score': 48.5,
      'costUsd': 0.72,
      'tokens': 19403,
      'steps': 18,
      'src': 'official'
    },
    {
      'rank': 53,
      'model': 'Haiku 5.5',
      'effort': 'Max',
      'score': 48.4,
      'costUsd': 1.14,
      'tokens': 344890,
      'steps': 166,
      'src': 'official'
    },
    {
      'rank': 54,
      'model': 'Gemini Argon',
      'effort': 'Low',
      'score': 47.9,
      'costUsd': 7.96,
      'tokens': 40541,
      'steps': 121,
      'src': 'official'
    },
    {
      'rank': 55,
      'model': 'Muse Ember 1.1',
      'effort': 'Max',
      'score': 47.1,
      'costUsd': 0.06,
      'tokens': 54930,
      'steps': 112,
      'src': 'official'
    },
    {
      'rank': 56,
      'model': 'GPT-6.1 Terra',
      'effort': 'High',
      'score': 46.7,
      'costUsd': 0.55,
      'tokens': 16969,
      'steps': 52,
      'src': 'official'
    },
    {
      'rank': 57,
      'model': 'Amazon Ergo',
      'effort': null,
      'score': 46.6,
      'costUsd': 1.57,
      'tokens': 102180,
      'steps': 188,
      'src': 'official'
    },
    {
      'rank': 58,
      'model': 'Gemini Hydrogen',
      'effort': 'Medium',
      'score': 46.4,
      'costUsd': 1.28,
      'tokens': 43606,
      'steps': 45,
      'src': 'official'
    },
    {
      'rank': 59,
      'model': 'Muse Ember 1.1',
      'effort': 'Extra High',
      'score': 46.2,
      'costUsd': 0.05,
      'tokens': 45276,
      'steps': 98,
      'src': 'official'
    },
    {
      'rank': 60,
      'model': 'Grok 4.7',
      'effort': 'High',
      'score': 46,
      'costUsd': 6.88,
      'tokens': 65850,
      'steps': 84,
      'src': 'official'
    },
    {
      'rank': 61,
      'model': 'Muse Ember 1.1',
      'effort': 'High',
      'score': 45.8,
      'costUsd': 0.04,
      'tokens': 36704,
      'steps': 87,
      'src': 'official'
    },
    {
      'rank': 62,
      'model': 'GPT-6.2 Astra',
      'effort': 'Low',
      'score': 45.7,
      'costUsd': 1.57,
      'tokens': 5407,
      'steps': 43,
      'src': 'official'
    },
    {
      'rank': 63,
      'model': 'Gemini Neon',
      'effort': 'Low',
      'score': 45.5,
      'costUsd': 1.26,
      'tokens': 19580,
      'steps': 26,
      'src': 'official'
    },
    {
      'rank': 64,
      'model': 'Gemini Helium',
      'effort': 'Medium',
      'score': 45.3,
      'costUsd': 0.78,
      'tokens': 24094,
      'steps': 29,
      'src': 'official'
    },
    {
      'rank': 65,
      'model': 'GPT-6.1 Sol',
      'effort': 'Max',
      'score': 45.2,
      'costUsd': 1.13,
      'tokens': 26786,
      'steps': 38,
      'src': 'official'
    },
    {
      'rank': 66,
      'model': 'Haiku 5.5',
      'effort': 'Extra High',
      'score': 45.2,
      'costUsd': 0.56,
      'tokens': 149314,
      'steps': 94,
      'src': 'official'
    },
    {
      'rank': 67,
      'model': 'GPT-6.3 Astra',
      'effort': 'Low',
      'score': 44.5,
      'costUsd': 0.71,
      'tokens': 2948,
      'steps': 33,
      'src': 'official'
    },
    {
      'rank': 68,
      'model': 'Sonnet 5.5',
      'effort': 'High',
      'score': 43.8,
      'costUsd': 1.41,
      'tokens': 43088,
      'steps': 48,
      'src': 'official'
    },
    {
      'rank': 69,
      'model': 'GPT-6.1 Terra',
      'effort': 'Medium',
      'score': 43.6,
      'costUsd': 0.37,
      'tokens': 11023,
      'steps': 39,
      'src': 'official'
    },
    {
      'rank': 70,
      'model': 'Opus 5.5',
      'effort': 'Low',
      'score': 42.7,
      'costUsd': 1.43,
      'tokens': 19497,
      'steps': 32,
      'src': 'official'
    },
    {
      'rank': 71,
      'model': 'Grok 4.7',
      'effort': 'Medium',
      'score': 42.5,
      'costUsd': 5.52,
      'tokens': 41173,
      'steps': 70,
      'src': 'official'
    },
    {
      'rank': 72,
      'model': 'Muse Ember 1.1',
      'effort': 'Medium',
      'score': 42.5,
      'costUsd': 0.03,
      'tokens': 28416,
      'steps': 72,
      'src': 'official'
    },
    {
      'rank': 73,
      'model': 'GPT-6.1 Sol',
      'effort': 'Extra High',
      'score': 42.1,
      'costUsd': 0.86,
      'tokens': 16963,
      'steps': 36,
      'src': 'official'
    },
    {
      'rank': 74,
      'model': 'Muse Spark 1.3',
      'effort': 'Max',
      'score': 41.9,
      'costUsd': 2.89,
      'tokens': 56572,
      'steps': 113,
      'src': 'official'
    },
    {
      'rank': 75,
      'model': 'GPT-6.1 Sol',
      'effort': 'High',
      'score': 41.6,
      'costUsd': 0.82,
      'tokens': 15429,
      'steps': 35,
      'src': 'official'
    },
    {
      'rank': 76,
      'model': 'GPT-6.1 Sol',
      'effort': 'Medium',
      'score': 41.4,
      'costUsd': 0.69,
      'tokens': 11878,
      'steps': 38,
      'src': 'official'
    },
    {
      'rank': 77,
      'model': 'GPT-5.6 Sol',
      'effort': 'Max',
      'score': 40.9,
      'costUsd': 7.6,
      'tokens': 40466,
      'steps': 100,
      'src': 'official'
    },
    {
      'rank': 78,
      'model': 'Muse Ember 1.1',
      'effort': 'Low',
      'score': 38.6,
      'costUsd': 0.02,
      'tokens': 20240,
      'steps': 57,
      'src': 'official'
    },
    {
      'rank': 79,
      'model': 'GPT-6.2 Sol',
      'effort': 'Low',
      'score': 38.4,
      'costUsd': 0.36,
      'tokens': 5498,
      'steps': 44,
      'src': 'official'
    },
    {
      'rank': 80,
      'model': 'Haiku 5.5',
      'effort': 'High',
      'score': 37.5,
      'costUsd': 0.31,
      'tokens': 77196,
      'steps': 61,
      'src': 'official'
    },
    {
      'rank': 81,
      'model': 'GPT-5.6 Sol',
      'effort': 'Extra High',
      'score': 37.4,
      'costUsd': 4.32,
      'tokens': 23921,
      'steps': 58,
      'src': 'official'
    },
    {
      'rank': 82,
      'model': 'GPT-6.1 Sol',
      'effort': 'Low',
      'score': 36.7,
      'costUsd': 0.43,
      'tokens': 6377,
      'steps': 34,
      'src': 'official'
    },
    {
      'rank': 83,
      'model': 'GPT-6.1 Terra',
      'effort': 'Low',
      'score': 34.9,
      'costUsd': 0.17,
      'tokens': 4826,
      'steps': 23,
      'src': 'official'
    },
    {
      'rank': 84,
      'model': 'Muse Spark 1.3',
      'effort': 'Extra High',
      'score': 34.6,
      'costUsd': 2.33,
      'tokens': 47142,
      'steps': 96,
      'src': 'official'
    },
    {
      'rank': 85,
      'model': 'Sonnet 5.5',
      'effort': 'Medium',
      'score': 34.3,
      'costUsd': 0.63,
      'tokens': 19144,
      'steps': 26,
      'src': 'official'
    },
    {
      'rank': 86,
      'model': 'Haiku 5.5',
      'effort': 'Medium',
      'score': 34.2,
      'costUsd': 0.17,
      'tokens': 43441,
      'steps': 41,
      'src': 'official'
    },
    {
      'rank': 87,
      'model': 'GPT-5.6 Sol',
      'effort': 'High',
      'score': 33.2,
      'costUsd': 3,
      'tokens': 16319,
      'steps': 44,
      'src': 'official'
    },
    {
      'rank': 88,
      'model': 'GPT-6 Luna',
      'effort': 'Max',
      'score': 32.8,
      'costUsd': 0.15,
      'tokens': 71153,
      'steps': 75,
      'src': 'official'
    },
    {
      'rank': 89,
      'model': 'GPT-6.1 Terra None',
      'effort': null,
      'score': 32.5,
      'costUsd': 0.39,
      'tokens': 7070,
      'steps': 54,
      'src': 'official'
    },
    {
      'rank': 90,
      'model': 'Muse Spark 1.3',
      'effort': 'High',
      'score': 32.1,
      'costUsd': 1.97,
      'tokens': 36562,
      'steps': 85,
      'src': 'official'
    },
    {
      'rank': 91,
      'model': 'Sonnet 5.5',
      'effort': 'Low',
      'score': 31.8,
      'costUsd': 0.44,
      'tokens': 13798,
      'steps': 21,
      'src': 'official'
    },
    {
      'rank': 92,
      'model': 'Grok 4.7',
      'effort': 'Low',
      'score': 31.5,
      'costUsd': 2.73,
      'tokens': 14493,
      'steps': 42,
      'src': 'official'
    },
    {
      'rank': 93,
      'model': 'Muse Spark 1.3',
      'effort': 'Medium',
      'score': 31.3,
      'costUsd': 1.75,
      'tokens': 32034,
      'steps': 77,
      'src': 'official'
    },
    {
      'rank': 94,
      'model': 'GPT-6 Luna',
      'effort': 'Extra High',
      'score': 31,
      'costUsd': 0.11,
      'tokens': 40859,
      'steps': 62,
      'src': 'official'
    },
    {
      'rank': 95,
      'model': 'Gemini Helium',
      'effort': 'Low',
      'score': 29,
      'costUsd': 0.21,
      'tokens': 7941,
      'steps': 15,
      'src': 'official'
    },
    {
      'rank': 96,
      'model': 'GPT-6 Luna',
      'effort': 'High',
      'score': 28.9,
      'costUsd': 0.1,
      'tokens': 33026,
      'steps': 56,
      'src': 'official'
    },
    {
      'rank': 97,
      'model': 'GPT-5.6 Sol',
      'effort': 'Medium',
      'score': 28.7,
      'costUsd': 1.97,
      'tokens': 10554,
      'steps': 34,
      'src': 'official'
    },
    {
      'rank': 98,
      'model': 'Haiku 5.5',
      'effort': 'Low',
      'score': 27.8,
      'costUsd': 0.08,
      'tokens': 23673,
      'steps': 27,
      'src': 'official'
    },
    {
      'rank': 99,
      'model': 'Muse Spark 1.3',
      'effort': 'Low',
      'score': 27.5,
      'costUsd': 1.13,
      'tokens': 20673,
      'steps': 58,
      'src': 'official'
    },
    {
      'rank': 100,
      'model': 'GPT-6 Luna',
      'effort': 'Medium',
      'score': 25.5,
      'costUsd': 0.07,
      'tokens': 20108,
      'steps': 46,
      'src': 'official'
    },
    {
      'rank': 101,
      'model': 'Gemini Helium',
      'effort': 'Minimal',
      'score': 25.4,
      'costUsd': 0.17,
      'tokens': 6210,
      'steps': 13,
      'src': 'official'
    },
    {
      'rank': 102,
      'model': 'Gemini Hydrogen',
      'effort': 'Low',
      'score': 23.9,
      'costUsd': 0.28,
      'tokens': 10497,
      'steps': 22,
      'src': 'official'
    },
    {
      'rank': 103,
      'model': 'GPT-5.6 Sol',
      'effort': 'Low',
      'score': 23,
      'costUsd': 0.98,
      'tokens': 5206,
      'steps': 22,
      'src': 'official'
    },
    {
      'rank': 104,
      'model': 'Muse Spark 1.3',
      'effort': 'Minimal',
      'score': 21.3,
      'costUsd': 0.69,
      'tokens': 12789,
      'steps': 42,
      'src': 'official'
    },
    {
      'rank': 105,
      'model': 'GPT-6 Luna',
      'effort': 'Low',
      'score': 15.6,
      'costUsd': 0.02,
      'tokens': 4638,
      'steps': 22,
      'src': 'official'
    },
    {
      'rank': 106,
      'model': 'GPT-6 Luna None',
      'effort': null,
      'score': 12.1,
      'costUsd': 0.1,
      'tokens': 8001,
      'steps': 96,
      'src': 'official'
    }
  ]
};
