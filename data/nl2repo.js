// 数据源:NL2Repo-Bench(长程仓库生成·编码 Agent,更新于 2027-01-02)
// 来源:https://llm-stats.com/benchmarks/nl2repo(官方:https://github.com/multimodal-art-projection/NL2RepoBench)
// 主渠道:官方论文评测表 https://arxiv.org/html/2512.12730v2(Table 2) · https://www.datalearner.com/benchmarks/nl2repo-bench(厂商官方发布)
// 补充:llm-stats 聚合表 · https://www.benchlm.ai/benchmarks/nl2repo(benchlm 镜像)
// 补充:Qwen 官方博客/模型卡(厂商官方发布 T2,人工转录,仅补缺失模型,见 https://developer.aliyun.com/article/1763215)
// 渠道优先级:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像;低层级仅补缺失模型与字段,不覆盖高层级分数
// 字段说明:model=模型名;score=test-pass-rate(%);org=厂商;size=参数量;context=上下文;cost=API 价格;src=数据来源渠道(paper/datalearner/qwen-official/deepseek-official/llm-stats/benchlm)
// 用途:自 2026-09-19 起不再计入总览综合分与命中数,仅「权威基准测试」页完整展示。
window.NL2REPO = {
  'source': 'NL2Repo-Bench',
  'url': 'https://llm-stats.com/benchmarks/nl2repo',
  'officialUrl': 'https://github.com/multimodal-art-projection/NL2RepoBench',
  'channelPolicy': '渠道优先级:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像;低层级仅补缺失模型与字段,不覆盖高层级分数',
  'updated': '2027-01-02',
  'refreshedAt': '2027-01-02 14:54',
  'stats': {
    'tasks': 103,
    'entries': 70
  },
  'desc': 'NL2Repo-Bench:自然语言到完整代码仓库的长程生成基准(字节 Seed / M-A-P 等),给定单一 NL 需求文档与空工作区,智能体需自主设计架构、管理依赖、实现多模块并产出可安装的 Python 库,以测试通过率衡量;得越高越好。',
  'models': [
    {
      'model': 'Claude Opus 5',
      'org': 'Anthropic',
      'score': 75.3,
      'license': '不开源',
      'src': 'datalearner',
      'rank': 1
    },
    {
      'model': 'Claude Fable 5',
      'org': 'Anthropic',
      'score': 70.2,
      'license': '不开源',
      'src': 'datalearner',
      'rank': 2
    },
    {
      'model': 'Claude Opus 4.8',
      'org': 'Anthropic',
      'score': 69.7,
      'license': '不开源',
      'src': 'datalearner',
      'rank': 3
    },
    {
      'model': 'DeepSeek-V4.1-Flash-1017',
      'org': 'DeepSeek-AI',
      'score': 68.2,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '763B',
      'context': '1.0M',
      'cost': '$ 0.30 / $ 1.20',
      'rank': 4
    },
    {
      'model': 'DeepSeek-V4.1-Flash',
      'org': 'DeepSeek-AI',
      'score': 65.4,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '763B',
      'context': '1.0M',
      'cost': '$ 0.22 / $ 0.66',
      'rank': 5
    },
    {
      'model': 'Qwen3.8-Max-0902',
      'org': '阿里巴巴',
      'score': 64.9,
      'license': '不开源',
      'src': 'datalearner',
      'rank': 6
    },
    {
      'model': 'ERNIE 5.5 Flash Preview',
      'org': '百度',
      'score': 64.8,
      'license': '已宣布开源（权重待发布）',
      'src': 'datalearner',
      'size': '280B',
      'context': '1.0M',
      'cost': '$ 0.28 / $ 1.13',
      'rank': 7
    },
    {
      'model': 'DeepSeek V4 Pro 0813',
      'org': 'DeepSeek-AI',
      'score': 61.5,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '1.6T',
      'context': '1.0M',
      'cost': '$ 1.30 / $ 2.60',
      'rank': 8
    },
    {
      'model': 'MiniMax M3.1 Flash',
      'org': 'MiniMaxAI',
      'score': 61.2,
      'license': '有条件免费商用授权',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 0.15 / $ 0.60',
      'rank': 9
    },
    {
      'model': 'LongCat-2.5',
      'org': 'Meituan',
      'score': 60.5,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '1.6T',
      'context': '1.0M',
      'cost': '$ 0.30 / $ 1.20',
      'rank': 10
    },
    {
      'model': 'Ornith-1.5-397B',
      'org': 'Ornith AI',
      'score': 59.5,
      'src': 'benchlm',
      'rank': 11
    },
    {
      'model': 'Hy4 preview',
      'org': '腾讯AI实验室',
      'score': 58.9,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '770B',
      'context': '—',
      'cost': '—',
      'rank': 12
    },
    {
      'model': 'GLM-5.3',
      'org': '智谱AI',
      'score': 58,
      'license': '有条件免费商用授权',
      'src': 'datalearner',
      'size': '753B',
      'context': '1.0M',
      'cost': '$ 1.20 / $ 4.00',
      'rank': 13
    },
    {
      'model': 'Kimi K3',
      'org': 'Moonshot AI',
      'score': 58,
      'license': '有条件免费商用授权',
      'src': 'datalearner',
      'rank': 14
    },
    {
      'model': 'DeepSeek-V4-Flash-Vision-Exp',
      'org': 'DeepSeek-AI',
      'score': 57.7,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 0.44 / $ 1.32',
      'rank': 15
    },
    {
      'model': 'GPT-5.6 Sol',
      'org': 'OpenAI',
      'score': 56.8,
      'license': '不开源',
      'src': 'datalearner',
      'rank': 16
    },
    {
      'model': 'GLM-5.3-Flash',
      'org': '智谱AI',
      'score': 56.3,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '320B',
      'context': '1.0M',
      'cost': '$ 0.15 / $ 0.50',
      'rank': 17
    },
    {
      'rank': 18,
      'model': 'Ling 3.3 Flash',
      'org': 'InclusionAI',
      'score': 56.2,
      'size': '560B',
      'context': '—',
      'cost': '—',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'model': 'Qwen3.8-Max',
      'org': '阿里巴巴',
      'score': 55.9,
      'license': '有条件免费商用授权',
      'src': 'datalearner',
      'size': '2.4T',
      'context': '1.0M',
      'cost': '$ 1.65 / $ 4.95',
      'rank': 19
    },
    {
      'rank': 20,
      'model': 'Nemotron Labs Cascade-3 (30B A3B)',
      'org': 'NVIDIA',
      'score': 55.6,
      'size': '32B',
      'context': '—',
      'cost': '—',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'model': 'DeepSeek V4 Flash 0731',
      'org': 'DeepSeek-AI',
      'score': 54.2,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '304B',
      'context': '1.0M',
      'cost': '$ 0.06 / $ 0.18',
      'rank': 21
    },
    {
      'rank': 22,
      'model': 'Solar Mini 4.5',
      'org': 'Upstage',
      'score': 51.9,
      'size': '34B',
      'context': '524K',
      'cost': '$ 0.10 / $ 0.40',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'model': 'Qwen4-35B-A3B',
      'org': '阿里巴巴',
      'score': 51.7,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '35B',
      'context': '983K',
      'cost': '$ 0.06 / $ 0.36',
      'rank': 23
    },
    {
      'model': 'GPT-5.5',
      'org': 'OpenAI',
      'score': 50.7,
      'license': '不开源',
      'src': 'datalearner',
      'rank': 24
    },
    {
      'model': 'dots3-note Preview',
      'org': 'Dots Studio',
      'score': 49.8,
      'src': 'benchlm',
      'rank': 25
    },
    {
      'model': 'GLM-5.2',
      'org': '智谱AI',
      'score': 48.9,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '753B',
      'context': '1.0M',
      'cost': '$ 0.75 / $ 2.40',
      'rank': 26
    },
    {
      'model': 'Qwen3.8-Omni-Flash',
      'org': '阿里巴巴',
      'score': 48.9,
      'license': '不开源',
      'src': 'datalearner',
      'rank': 27
    },
    {
      'model': 'Ornith-1.0-397B',
      'org': 'DeepReinforce AI',
      'score': 48.2,
      'src': 'benchlm',
      'rank': 28
    },
    {
      'model': 'Qwen3.8-Flash-Next',
      'org': '阿里巴巴',
      'score': 48.1,
      'license': '有条件免费商用授权',
      'src': 'datalearner',
      'size': '125B',
      'context': '—',
      'cost': '—',
      'rank': 29
    },
    {
      'rank': 30,
      'model': 'Qwen3.8 Flash',
      'org': 'Alibaba Cloud / Qwen Team',
      'score': 48.1,
      'size': '125B',
      'context': '1.0M',
      'cost': '$ 0.15 / $ 0.47',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'model': 'Claude Opus 4.6',
      'org': 'Anthropic',
      'score': 47.6,
      'license': '不开源',
      'src': 'datalearner',
      'rank': 31
    },
    {
      'model': 'Qwen3.7 Max',
      'org': '阿里巴巴',
      'score': 47.2,
      'license': '不开源',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 1.25 / $ 3.75',
      'rank': 32
    },
    {
      'model': 'Seed 2.1 Pro',
      'org': '字节跳动Seed团队',
      'score': 47,
      'license': '不开源',
      'src': 'datalearner',
      'size': '—',
      'context': '—',
      'cost': '—',
      'rank': 33
    },
    {
      'model': 'Ornith-1.5-35B-A3B',
      'org': 'Ornith AI',
      'score': 46.2,
      'src': 'benchlm',
      'rank': 34
    },
    {
      'model': 'Hy3',
      'org': '腾讯AI实验室',
      'score': 45.6,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '295B',
      'context': '262K',
      'cost': '$ 0.14 / $ 0.58',
      'rank': 35
    },
    {
      'rank': 36,
      'model': 'Seed 2.1 Turbo',
      'org': 'ByteDance',
      'score': 43.7,
      'size': '—',
      'context': '—',
      'cost': '—',
      'license': null,
      'src': 'llm-stats'
    },
    {
      'model': 'Claude Opus 4.5',
      'org': 'Anthropic',
      'score': 43.2,
      'src': 'benchlm',
      'rank': 37
    },
    {
      'model': 'Qwen 3.6 Max (preview)',
      'org': 'Alibaba',
      'score': 42.9,
      'src': 'benchlm',
      'rank': 38
    },
    {
      'model': 'Kimi K2.6',
      'org': 'Moonshot AI',
      'score': 42.8,
      'license': '免费商用授权',
      'src': 'datalearner',
      'rank': 39
    },
    {
      'model': 'GLM 5.1',
      'org': '智谱AI',
      'score': 42.7,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '754B',
      'context': '203K',
      'cost': '$ 1.05 / $ 3.50',
      'rank': 40
    },
    {
      'model': 'Qwen3.8-27B',
      'org': '阿里巴巴',
      'score': 42.3,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '28B',
      'context': '262K',
      'cost': '$ 0.40 / $ 3.00',
      'rank': 41
    },
    {
      'model': 'MiniMax M3',
      'org': 'MiniMaxAI',
      'score': 42.1,
      'license': '不可以商用',
      'src': 'datalearner',
      'size': '428B',
      'context': '1.0M',
      'cost': '$ 0.28 / $ 1.10',
      'rank': 42
    },
    {
      'model': 'Inkling 2 Mini',
      'org': 'Thinking Machines Lab',
      'score': 41.8,
      'license': '免费商用授权',
      'src': 'datalearner',
      'rank': 43
    },
    {
      'model': 'Qwen3.7-Plus',
      'org': '阿里巴巴',
      'score': 41.1,
      'license': '不开源',
      'src': 'datalearner',
      'size': '—',
      'context': '—',
      'cost': '—',
      'rank': 44
    },
    {
      'model': 'LongCat-2.0',
      'org': 'Meituan',
      'score': 40.9,
      'license': '免费商用授权',
      'src': 'datalearner',
      'rank': 45
    },
    {
      'model': 'Claude-Sonnet-4.5 (Claude Code)',
      'org': null,
      'score': 40.2,
      'src': 'paper',
      'rank': 46
    },
    {
      'model': 'Claude-Sonnet-4.5',
      'org': null,
      'score': 39.9,
      'src': 'paper',
      'rank': 47
    },
    {
      'model': 'MiniMax-M2.7',
      'org': 'MiniMaxAI',
      'score': 39.8,
      'license': '不可以商用',
      'src': 'datalearner',
      'size': '—',
      'context': '205K',
      'cost': '$ 0.30 / $ 1.20',
      'rank': 48
    },
    {
      'model': 'Claude-Sonnet-4.5 (Cursor)',
      'org': null,
      'score': 39.2,
      'src': 'paper',
      'rank': 49
    },
    {
      'model': 'DeepSeek-V4 Pro Preview',
      'org': 'DeepSeek-AI',
      'score': 38.5,
      'license': '免费商用授权',
      'src': 'datalearner',
      'rank': 50
    },
    {
      'model': 'Qwen3.6-Plus',
      'org': '阿里巴巴',
      'score': 37.9,
      'license': '不开源',
      'src': 'datalearner',
      'size': '—',
      'context': '1.0M',
      'cost': '$ 0.50 / $ 3.00',
      'rank': 51
    },
    {
      'model': 'Claude-Sonnet-4',
      'org': null,
      'score': 37,
      'src': 'paper',
      'rank': 52
    },
    {
      'model': 'Qwen3.6-27B',
      'org': '阿里巴巴',
      'score': 36.2,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '28B',
      'context': '262K',
      'cost': '$ 0.32 / $ 3.20',
      'rank': 53
    },
    {
      'model': 'GLM-5',
      'org': 'Z.AI',
      'score': 35.9,
      'src': 'benchlm',
      'rank': 54
    },
    {
      'model': 'Ornith-1.0-35B',
      'org': 'DeepReinforce AI',
      'score': 34.6,
      'src': 'benchlm',
      'rank': 55
    },
    {
      'model': 'Gemini-3-pro (Cursor)',
      'org': null,
      'score': 34.2,
      'src': 'paper',
      'rank': 56
    },
    {
      'model': 'Ornith-1.5-9B',
      'org': 'Ornith AI',
      'score': 32.4,
      'src': 'benchlm',
      'rank': 57
    },
    {
      'model': 'Qwen3.5 397B',
      'org': 'Alibaba',
      'score': 32.2,
      'src': 'benchlm',
      'rank': 58
    },
    {
      'model': 'Kimi K2.5',
      'org': 'Moonshot AI',
      'score': 32,
      'src': 'benchlm',
      'rank': 59
    },
    {
      'model': 'Qwen3.6-35B-A3B',
      'org': '阿里巴巴',
      'score': 29.4,
      'license': '免费商用授权',
      'src': 'datalearner',
      'size': '35B',
      'context': '262K',
      'cost': '$ 0.10 / $ 0.95',
      'rank': 60
    },
    {
      'model': 'Doubao Seed 2.0 Pro',
      'org': '字节跳动Seed团队',
      'score': 27.9,
      'license': '不开源',
      'src': 'datalearner',
      'rank': 61
    },
    {
      'model': 'DeepSeek-V3.2',
      'org': 'DeepSeek-AI',
      'score': 27.6,
      'src': 'paper',
      'license': '免费商用授权',
      'rank': 62
    },
    {
      'model': 'Ornith-1.0-9B',
      'org': 'DeepReinforce AI',
      'score': 27.2,
      'src': 'benchlm',
      'rank': 63
    },
    {
      'model': 'MiniMax M2.5',
      'org': 'MiniMaxAI',
      'score': 26.6,
      'license': '免费商用授权',
      'src': 'datalearner',
      'rank': 64
    },
    {
      'model': 'Kimi-k2',
      'org': null,
      'score': 22.7,
      'src': 'paper',
      'rank': 65
    },
    {
      'model': 'DeepSeek-V3.1',
      'org': 'DeepSeek-AI',
      'score': 22.2,
      'src': 'paper',
      'license': '免费商用授权',
      'rank': 66
    },
    {
      'model': 'GPT-5',
      'org': 'OpenAI',
      'score': 21.7,
      'src': 'paper',
      'license': '不开源',
      'rank': 67
    },
    {
      'model': 'Qwen3-Instruct',
      'org': null,
      'score': 17.9,
      'src': 'paper',
      'rank': 68
    },
    {
      'model': 'GLM-4.6',
      'org': null,
      'score': 17.5,
      'src': 'paper',
      'rank': 69
    },
    {
      'model': 'Qwen3-thinking',
      'org': null,
      'score': 13.8,
      'src': 'paper',
      'rank': 70
    }
  ]
};
