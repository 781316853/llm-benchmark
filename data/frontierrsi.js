// 数据源:FrontierRSI v1.1(frontier-rsi.org,指纹更新 2026-12-25)
// 来源:https://frontier-rsi.org/data.js
// 口径:27 个 RSI 任务(预训练/后训练/推理/内核),每任务 agent 实际改进后按 reward 0-1 打分;
//      score=跨任务 avg 平均 ×100(%);categories=各领域均分
// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。
window.FRONTIERRSI = {
  'source': 'FrontierRSI v1.1',
  'url': 'https://frontier-rsi.org/data.js',
  'officialUrl': 'https://frontier-rsi.org/',
  'updated': '2026-12-25',
  'refreshedAt': '2026-12-25 23:54',
  'stats': {
    'models': 18,
    'tasks': 27
  },
  'desc': 'FrontierRSI v1.1(frontier-rsi.org):评测「模型能不能做改进自己所需的研发」——27 个任务覆盖预训练(优化器/目标函数/架构)、后训练与 harness、推理与服务、H100 内核,agent 需产出可验证的改进,按 reward 0-1 打分;总分是跨任务均值的百分比。',
  'models': [
    {
      'model': 'Gemini 4 Neon',
      'score': 32.5,
      'tasks': 27,
      'harness': 'Antigravity CLI',
      'effort': 'xhigh',
      'categories': {
        'pretrain': 35.8,
        'posttrain': 8.7,
        'inference': 28.7,
        'kernels': 54
      },
      'src': 'official',
      'rank': 1
    },
    {
      'model': 'Claude Opus 5.5',
      'score': 30.2,
      'tasks': 27,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 33.2,
        'posttrain': 16.7,
        'inference': 22.3,
        'kernels': 44.9
      },
      'src': 'official',
      'rank': 2
    },
    {
      'model': 'Claude Fable 5.2',
      'score': 27.4,
      'tasks': 27,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 44.5,
        'posttrain': 3.1,
        'inference': 43.1,
        'kernels': 30.7
      },
      'src': 'official',
      'rank': 3
    },
    {
      'model': 'Gemini 4 Carbon',
      'score': 27.3,
      'tasks': 27,
      'harness': 'Antigravity CLI',
      'effort': 'high',
      'categories': {
        'pretrain': 27.7,
        'posttrain': 9.1,
        'inference': 11.3,
        'kernels': 52.1
      },
      'src': 'official',
      'rank': 4
    },
    {
      'model': 'GPT-6.2 Astra',
      'score': 26.5,
      'tasks': 27,
      'harness': 'Codex',
      'effort': 'max',
      'categories': {
        'pretrain': 45.5,
        'posttrain': 0.6,
        'inference': 44.6,
        'kernels': 29
      },
      'src': 'official',
      'rank': 5
    },
    {
      'model': 'Gemini 4 Argon',
      'score': 20.8,
      'tasks': 27,
      'harness': 'Antigravity CLI',
      'effort': 'high',
      'categories': {
        'pretrain': 26.1,
        'posttrain': 4,
        'inference': 15.5,
        'kernels': 35.8
      },
      'src': 'official',
      'rank': 6
    },
    {
      'model': 'GPT-6.1 Sol',
      'score': 19.7,
      'tasks': 27,
      'harness': 'Codex',
      'effort': 'max',
      'categories': {
        'pretrain': 31.9,
        'posttrain': 3.1,
        'inference': 27.6,
        'kernels': 23.2
      },
      'src': 'official',
      'rank': 7
    },
    {
      'model': 'GPT-6.2 Sol',
      'score': 19.5,
      'tasks': 27,
      'harness': 'Codex',
      'effort': 'max',
      'categories': {
        'pretrain': 33.5,
        'posttrain': 0,
        'inference': 25.3,
        'kernels': 25.7
      },
      'src': 'official',
      'rank': 8
    },
    {
      'model': 'GPT-6 Astra',
      'score': 18.1,
      'tasks': 27,
      'harness': 'Codex',
      'effort': 'max',
      'categories': {
        'pretrain': 26.3,
        'posttrain': 3.8,
        'inference': 13.5,
        'kernels': 29
      },
      'src': 'official',
      'rank': 9
    },
    {
      'model': 'GLM 5.4',
      'score': 17.6,
      'tasks': 27,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 20.7,
        'posttrain': 3,
        'inference': 27.2,
        'kernels': 23.6
      },
      'src': 'official',
      'rank': 10
    },
    {
      'model': 'MiniMax M4',
      'score': 15.7,
      'tasks': 27,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 11.8,
        'posttrain': 10,
        'inference': 13.7,
        'kernels': 24.2
      },
      'src': 'official',
      'rank': 11
    },
    {
      'model': 'Kimi K3.1 Pro',
      'score': 13.6,
      'tasks': 27,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 15.8,
        'posttrain': 5,
        'inference': 15.4,
        'kernels': 19
      },
      'src': 'official',
      'rank': 12
    },
    {
      'model': 'Muse Wonder 1.0',
      'score': 13.5,
      'tasks': 27,
      'harness': 'Muse Code',
      'effort': 'max',
      'categories': {
        'pretrain': 11.6,
        'posttrain': 3.7,
        'inference': 25.4,
        'kernels': 16.6
      },
      'src': 'official',
      'rank': 13
    },
    {
      'model': 'GLM 5.3',
      'score': 12.4,
      'tasks': 27,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 8.6,
        'posttrain': 10.1,
        'inference': 13.3,
        'kernels': 16
      },
      'src': 'official',
      'rank': 14
    },
    {
      'model': 'DeepSeek V4.1 Flash',
      'score': 11.8,
      'tasks': 27,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 7.9,
        'posttrain': 6.7,
        'inference': 13.9,
        'kernels': 17.2
      },
      'src': 'official',
      'rank': 15
    },
    {
      'model': 'Grok 4.7',
      'score': 8.3,
      'tasks': 27,
      'harness': 'Grok Build',
      'effort': 'xhigh',
      'categories': {
        'pretrain': 17.9,
        'posttrain': 0,
        'inference': 9.2,
        'kernels': 9.9
      },
      'src': 'official',
      'rank': 16
    },
    {
      'model': 'Inkling 2 Small',
      'score': 8.2,
      'tasks': 27,
      'harness': 'mini-swe-agent',
      'effort': 'max',
      'categories': {
        'pretrain': 4.3,
        'posttrain': 8,
        'inference': 0.5,
        'kernels': 14.7
      },
      'src': 'official',
      'rank': 17
    },
    {
      'model': 'Ernie 5.5 Flash Preview',
      'score': 7.8,
      'tasks': 27,
      'harness': 'Claude Code',
      'effort': 'high',
      'categories': {
        'pretrain': 0,
        'posttrain': 3,
        'inference': 8.9,
        'kernels': 15.7
      },
      'src': 'official',
      'rank': 18
    }
  ]
};
