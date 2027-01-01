// 数据源:FrontierRSI v1.1(frontier-rsi.org,指纹更新 2027-01-01)
// 来源:https://frontier-rsi.org/data.js
// 口径:27 个 RSI 任务(预训练/后训练/推理/内核),每任务 agent 实际改进后按 reward 0-1 打分;
//      score=跨任务 avg 平均 ×100(%);categories=各领域均分
// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。
window.FRONTIERRSI = {
  'source': 'FrontierRSI v1.1',
  'url': 'https://frontier-rsi.org/data.js',
  'officialUrl': 'https://frontier-rsi.org/',
  'updated': '2027-01-01',
  'refreshedAt': '2027-01-02 00:51',
  'stats': {
    'models': 21,
    'tasks': 24
  },
  'desc': 'FrontierRSI v1.1(frontier-rsi.org):评测「模型能不能做改进自己所需的研发」——27 个任务覆盖预训练(优化器/目标函数/架构)、后训练与 harness、推理与服务、H100 内核,agent 需产出可验证的改进,按 reward 0-1 打分;总分是跨任务均值的百分比。',
  'models': [
    {
      'model': 'Grok 5',
      'score': 8343.8,
      'tasks': 24,
      'harness': 'Grok Build',
      'effort': 'max',
      'categories': {
        'pretrain': 6864.2,
        'posttrain': 3670,
        'inference': 9606.9,
        'kernels': 10755.8
      },
      'src': 'official',
      'rank': 1
    },
    {
      'model': 'GPT-6.3 Astra',
      'score': 8041.5,
      'tasks': 24,
      'harness': 'Codex',
      'effort': 'max',
      'categories': {
        'pretrain': 8318.5,
        'posttrain': 6395.8,
        'inference': 10568.7,
        'kernels': 7147.8
      },
      'src': 'official',
      'rank': 2
    },
    {
      'model': 'Claude Opus 5.6',
      'score': 6345.1,
      'tasks': 24,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 0,
        'posttrain': 2848.7,
        'inference': 9589.7,
        'kernels': 8944.7
      },
      'src': 'official',
      'rank': 3
    },
    {
      'model': 'Gemini 4 Neon',
      'score': 5375.6,
      'tasks': 24,
      'harness': 'Antigravity CLI',
      'effort': 'xhigh',
      'categories': {
        'pretrain': 6868,
        'posttrain': 2472.1,
        'inference': 4093.1,
        'kernels': 7180.3
      },
      'src': 'official',
      'rank': 4
    },
    {
      'model': 'GPT-6.2 Astra',
      'score': 5242,
      'tasks': 24,
      'harness': 'Codex',
      'effort': 'max',
      'categories': {
        'pretrain': 4766,
        'posttrain': 1445,
        'inference': 7173.3,
        'kernels': 6275.6
      },
      'src': 'official',
      'rank': 5
    },
    {
      'model': 'Claude Opus 5.5',
      'score': 5189.8,
      'tasks': 24,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 6034.9,
        'posttrain': 3518.1,
        'inference': 3699.3,
        'kernels': 6736.6
      },
      'src': 'official',
      'rank': 6
    },
    {
      'model': 'Claude Fable 5.2',
      'score': 5005.7,
      'tasks': 24,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 6668.8,
        'posttrain': 1034,
        'inference': 6209.4,
        'kernels': 5670.5
      },
      'src': 'official',
      'rank': 7
    },
    {
      'model': 'Gemini 4 Carbon',
      'score': 4935.5,
      'tasks': 24,
      'harness': 'Antigravity CLI',
      'effort': 'high',
      'categories': {
        'pretrain': 5459.9,
        'posttrain': 3142.2,
        'inference': 3674,
        'kernels': 6539.8
      },
      'src': 'official',
      'rank': 8
    },
    {
      'model': 'GPT-6.2 Sol',
      'score': 4681,
      'tasks': 24,
      'harness': 'Codex',
      'effort': 'max',
      'categories': {
        'pretrain': 6620.8,
        'posttrain': 1267.7,
        'inference': 5383.4,
        'kernels': 5247
      },
      'src': 'official',
      'rank': 9
    },
    {
      'model': 'GPT-6 Astra',
      'score': 4503.6,
      'tasks': 24,
      'harness': 'Codex',
      'effort': 'max',
      'categories': {
        'pretrain': 5480.7,
        'posttrain': 2222.5,
        'inference': 4053.5,
        'kernels': 5636.8
      },
      'src': 'official',
      'rank': 10
    },
    {
      'model': 'GPT-6.1 Sol',
      'score': 4286.6,
      'tasks': 24,
      'harness': 'Codex',
      'effort': 'max',
      'categories': {
        'pretrain': 5650.4,
        'posttrain': 968.5,
        'inference': 5092.2,
        'kernels': 4986.8
      },
      'src': 'official',
      'rank': 11
    },
    {
      'model': 'Gemini 4 Argon',
      'score': 3967.6,
      'tasks': 24,
      'harness': 'Antigravity CLI',
      'effort': 'high',
      'categories': {
        'pretrain': 5019.3,
        'posttrain': 1925.5,
        'inference': 3326.4,
        'kernels': 5062.2
      },
      'src': 'official',
      'rank': 12
    },
    {
      'model': 'MiniMax M4',
      'score': 3884,
      'tasks': 24,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 4273.5,
        'posttrain': 2845.1,
        'inference': 3470.3,
        'kernels': 4563.8
      },
      'src': 'official',
      'rank': 13
    },
    {
      'model': 'GLM 5.4',
      'score': 3580.4,
      'tasks': 24,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 4669.3,
        'posttrain': 1586.8,
        'inference': 3666.9,
        'kernels': 4146.4
      },
      'src': 'official',
      'rank': 14
    },
    {
      'model': 'GLM 5.3',
      'score': 3233.1,
      'tasks': 24,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 3144.3,
        'posttrain': 3277.8,
        'inference': 2787.4,
        'kernels': 3544.9
      },
      'src': 'official',
      'rank': 15
    },
    {
      'model': 'Kimi K3.1 Pro',
      'score': 3224.7,
      'tasks': 24,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 3722.1,
        'posttrain': 2198,
        'inference': 2269.9,
        'kernels': 4210.5
      },
      'src': 'official',
      'rank': 16
    },
    {
      'model': 'DeepSeek V4.1 Flash',
      'score': 2990.3,
      'tasks': 24,
      'harness': 'Claude Code',
      'effort': 'max',
      'categories': {
        'pretrain': 2703.1,
        'posttrain': 2702.1,
        'inference': 2241.3,
        'kernels': 3777.3
      },
      'src': 'official',
      'rank': 17
    },
    {
      'model': 'Muse Wonder 1.0',
      'score': 2965.5,
      'tasks': 24,
      'harness': 'Muse Code',
      'effort': 'max',
      'categories': {
        'pretrain': 2963,
        'posttrain': 1612.7,
        'inference': 2730.3,
        'kernels': 3875.1
      },
      'src': 'official',
      'rank': 18
    },
    {
      'model': 'Inkling 2 Small',
      'score': 2784.2,
      'tasks': 24,
      'harness': 'mini-swe-agent',
      'effort': 'max',
      'categories': {
        'pretrain': 1502.3,
        'posttrain': 3052.5,
        'inference': 1579.7,
        'kernels': 4008
      },
      'src': 'official',
      'rank': 19
    },
    {
      'model': 'Grok 4.7',
      'score': 2752.3,
      'tasks': 24,
      'harness': 'Grok Build',
      'effort': 'xhigh',
      'categories': {
        'pretrain': 3409,
        'posttrain': 1524.6,
        'inference': 2743.6,
        'kernels': 3148.4
      },
      'src': 'official',
      'rank': 20
    },
    {
      'model': 'Ernie 5.5 Flash',
      'score': 2130.3,
      'tasks': 24,
      'harness': 'Claude Code',
      'effort': 'high',
      'categories': {
        'pretrain': 725.6,
        'posttrain': 2254.7,
        'inference': 1830.3,
        'kernels': 2885.6
      },
      'src': 'official',
      'rank': 21
    }
  ]
};
