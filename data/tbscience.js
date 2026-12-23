// 数据源:Terminal-Bench-Science 0.1(斯坦福/Laude 科研工作流评测,更新于 2026-12-23)
// 来源:https://hub.harborframework.com/datasets/terminal-bench-science/terminal-bench-science/latest?tab=leaderboard&leaderboard=v0-1-eval(官方:https://www.terminal-bench-science.ai/announcement)
// 回退:https://www.explainx.ai/blog/terminal-bench-science-ai-scientific-research-benchmark-august-2026(explainx 博客镜像 T3,仅官方榜不可用时使用)
// 补充:https://aireleasetracker.com/benchmark/terminal-bench-science-0.1(第三方聚合 T3,只补缺失模型)
// 渠道优先级:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像;低层级仅补缺失模型与字段,不覆盖高层级分数(主源 Harbor Hub 官方榜 T1;厂商官方发布自测分走种子层 T2,仅补缺)
// 字段说明:model=模型名;agent=Agent 框架;score=解决率(%);ci=标准误(±%);effort=推理档位;
//   releaseDate=模型发布日期;costUsd/totalTokens=整轮 210 次运行的总成本/总 tokens;runs/passes=运行数/通过数;
//   agentOrg/modelOrg=Agent / 模型的厂商;
//   src=数据来源渠道(official/mirror/moonshot-official/tencent-official/anthropic-official/aireleasetracker)
// actionId=Harbor Server Action 的构建标识(仅网络层缓存,非榜单数据;站点重新部署后自动重发现)
// 用途:「权威基准测试」页展示,仅参考,不计入综合分/命中数。
window.TBSCIENCE = {
  'source': 'Terminal-Bench-Science',
  'url': 'https://hub.harborframework.com/datasets/terminal-bench-science/terminal-bench-science/latest?tab=leaderboard&leaderboard=v0-1-eval',
  'datasetUrl': 'https://hub.harborframework.com/datasets/terminal-bench-science/terminal-bench-science/latest',
  'announcementUrl': 'https://www.terminal-bench-science.ai/announcement',
  'explainxUrl': 'https://www.explainx.ai/blog/terminal-bench-science-ai-scientific-research-benchmark-august-2026',
  'channelPolicy': '渠道优先级:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像;低层级仅补缺失模型与字段,不覆盖高层级分数',
  'version': '0.1',
  'leaderboard': 'mirror',
  'actionId': '40d4165d2db225603adb98bf66cbe6fee358edb2d4',
  'updated': '2026-12-23',
  'refreshedAt': '2026-12-23 10:24',
  'stats': {
    'tasks': 70,
    'trialsPerTask': 3,
    'entries': 41
  },
  'desc': 'Terminal-Bench-Science 0.1:由斯坦福与 Laude 团队联合各学科专家构建的科研工作流评测(70 个任务,来自真实研究流程,每任务 3 次独立试验),解决率越高越好。',
  'models': [
    {
      'model': 'Claude Opus 5',
      'agent': 'Claude Code',
      'score': 30,
      'src': 'mirror',
      'rank': 1
    },
    {
      'model': 'GPT-5.6 Sol',
      'agent': 'Codex',
      'score': 22.4,
      'src': 'mirror',
      'rank': 2
    },
    {
      'model': 'Claude Fable 5',
      'agent': 'Claude Code',
      'score': 21.4,
      'src': 'mirror',
      'rank': 3
    },
    {
      'model': 'Claude Opus 4.8',
      'agent': 'Claude Code',
      'score': 10.5,
      'src': 'mirror',
      'rank': 4
    },
    {
      'model': 'GPT-5.6 Terra',
      'agent': 'Codex',
      'score': 8.6,
      'src': 'mirror',
      'rank': 5
    },
    {
      'model': 'GLM 5.3',
      'agent': 'Claude Code',
      'score': 8.1,
      'src': 'mirror',
      'rank': 6
    },
    {
      'model': 'Kimi K3',
      'agent': 'Claude Code',
      'score': 7.1,
      'src': 'mirror',
      'rank': 7
    },
    {
      'model': 'Grok 4.6',
      'agent': 'Grok Build',
      'score': 7.1,
      'src': 'mirror',
      'rank': 8
    },
    {
      'model': 'GPT-5.6 Luna',
      'agent': 'Codex',
      'score': 3.3,
      'src': 'mirror',
      'rank': 9
    },
    {
      'model': 'Kimi K3.1 Pro',
      'agent': 'Claude Code',
      'score': 38.1,
      'src': 'moonshot-official',
      'rank': null,
      'effort': 'max',
      'releaseDate': '2026-10-24'
    },
    {
      'model': 'Kimi K3.2 Flash',
      'agent': 'Claude Code',
      'score': 47.1,
      'src': 'moonshot-official',
      'rank': null,
      'effort': 'max',
      'releaseDate': '2026-12-22'
    },
    {
      'model': 'MiniMax M4',
      'agent': null,
      'score': 42.9,
      'src': 'minimax-official',
      'rank': null,
      'effort': 'max',
      'releaseDate': '2026-12-03'
    },
    {
      'model': 'Hy4',
      'agent': 'Claude Code',
      'score': 19.8,
      'src': 'tencent-official',
      'rank': null,
      'releaseDate': '2026-11-04'
    },
    {
      'model': 'Claude Fable 5.2',
      'agent': null,
      'score': 74.6,
      'src': 'anthropic-official',
      'rank': null,
      'releaseDate': '2026-11-10'
    },
    {
      'model': 'Claude Opus 5.6',
      'agent': null,
      'score': 79.3,
      'src': 'anthropic-official',
      'rank': null,
      'releaseDate': '2026-12-21'
    },
    {
      'model': 'Claude Sonnet 5.6',
      'agent': null,
      'score': 74.9,
      'src': 'anthropic-official',
      'rank': null,
      'releaseDate': '2026-12-21'
    },
    {
      'model': 'Gemini 4 Helium',
      'agent': 'native harness',
      'score': 61,
      'src': 'google-official',
      'rank': null,
      'effort': 'xhigh',
      'releaseDate': '2026-12-18'
    },
    {
      'model': 'GPT-6.3 Astra',
      'agent': null,
      'score': 78.9,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'GPT-6.2 Astra',
      'agent': null,
      'score': 77.1,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Claude Mythos 5.2',
      'agent': null,
      'score': 75.3,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Gemini 4 Neon',
      'agent': null,
      'score': 70.5,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'GPT-6.2 Sol',
      'agent': null,
      'score': 68,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Gemini 4 Carbon',
      'agent': null,
      'score': 64.8,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'GPT-6 Astra',
      'agent': null,
      'score': 64.6,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Claude Sonnet 5.5',
      'agent': null,
      'score': 59.9,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Claude Opus 5.5',
      'agent': null,
      'score': 58.7,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'GPT-6.1 Terra',
      'agent': null,
      'score': 58.3,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Gemini 4 Argon',
      'agent': null,
      'score': 57.6,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'GPT-6.1 Sol',
      'agent': null,
      'score': 57.1,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Claude Fable 5.1',
      'agent': null,
      'score': 52.6,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Gemini 4 Hydrogen',
      'agent': null,
      'score': 51.4,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'DeepSeek-V4.1-Flash-1214',
      'agent': null,
      'score': 46.5,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Mistral 5 Flash',
      'agent': null,
      'score': 22.9,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Ergo',
      'agent': null,
      'score': 21.3,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Claude Haiku 5.5',
      'agent': null,
      'score': 20.6,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Mistral 5 Nano',
      'agent': null,
      'score': 18.1,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Muse Glimmer 1.5',
      'agent': null,
      'score': 18.1,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Qwen4-35B-A3B',
      'agent': null,
      'score': 5.2,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Qwen3.8-27B',
      'agent': null,
      'score': 0.5,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Claude Haiku 4.5',
      'agent': null,
      'score': 0.1,
      'src': 'aireleasetracker',
      'rank': null
    },
    {
      'model': 'Muse Glimmer',
      'agent': null,
      'score': 0,
      'src': 'aireleasetracker',
      'rank': null
    }
  ]
};
