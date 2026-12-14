// 数据源:LMArena Code Arena | WebDev(前端 Web 开发权威竞技场,Elo 评分)
// 官方:https://arena.ai/leaderboard/code(Cloudflare 防护,直连 403);主抓源(2026-11-26 起):
//     https://llmbenchmark.ai/benchmarks/lmarena-webdev (源页数据日期 2026-12-14)
// 回退源:https://m.aitntnews.com/arena/code/(快照停在 2026-11-14,仅主源失败时兜底,不混排)
// 说明:updated 取源页 JSON-LD 的 dateModified/temporalCoverage(榜单数据日期),不是抓取日。
// 补充:Arena 官方公告(2026-10-19)转录 DeepSeek-V4.1-Flash-20261017 (Max) 1670 分;
//     主源已收录同名条目后按 seedKey 自动去重。
// 字段说明:name=模型原始名;org=厂商;score=Elo 得分;ci=±95% 置信区间;votes=投票数(近似)
// 用途:总览页「第三方实测」组基准之一,十组等权计入综合分与命中数;前端按 canonical 取最高分归入。
window.ARENA_WEBDEV = {
  'source': 'Code Arena WebDev (LMArena)',
  'officialUrl': 'https://arena.ai/leaderboard/code',
  'url': 'https://llmbenchmark.ai/benchmarks/lmarena-webdev',
  'updated': '2026-12-14',
  'version': 'overall',
  'metric': 'Elo score',
  'desc': 'LMArena Code Arena 前端竞技场:社区匿名盲测投票,衡量模型生成可交互 Web 应用的能力,Elo 评分(0-2000 区间)。',
  'stats': {
    'models': 119
  },
  'models': [
    {
      'name': 'GPT-6.3 Astra',
      'org': 'OpenAI',
      'score': 1951,
      'ci': 21.8,
      'votes': 1576,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 5.5',
      'org': 'Anthropic',
      'score': 1818,
      'ci': 9.7,
      'votes': 6292,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5.2',
      'org': 'Anthropic',
      'score': 1817,
      'ci': 12.6,
      'votes': 3259,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.2 Astra',
      'org': 'OpenAI',
      'score': 1774,
      'ci': 11,
      'votes': 4001,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 5.5',
      'org': 'Anthropic',
      'score': 1771,
      'ci': 8.4,
      'votes': 8432,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Astra',
      'org': 'OpenAI',
      'score': 1765,
      'ci': 7.6,
      'votes': 10981,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Carbon',
      'org': 'Google',
      'score': 1759,
      'ci': 10.3,
      'votes': 4719,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Neon',
      'org': 'Google',
      'score': 1757,
      'ci': 10,
      'votes': 4572,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.2 Sol',
      'org': 'OpenAI',
      'score': 1754,
      'ci': 11,
      'votes': 4016,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.1 Sol',
      'org': 'OpenAI',
      'score': 1749,
      'ci': 8.3,
      'votes': 8041,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5.1',
      'org': 'Anthropic',
      'score': 1743,
      'ci': 7.2,
      'votes': 12024,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen4 Max',
      'org': 'Qwen',
      'score': 1741,
      'ci': 12.8,
      'votes': 2669,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M4',
      'org': 'MiniMax',
      'score': 1733,
      'ci': 12.8,
      'votes': 2589,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Hydrogen',
      'org': 'Google',
      'score': 1701,
      'ci': 10.3,
      'votes': 4144,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.4',
      'org': 'Z.ai',
      'score': 1693,
      'ci': 11,
      'votes': 3351,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.1 Terra',
      'org': 'OpenAI',
      'score': 1692,
      'ci': 8.5,
      'votes': 7052,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 5',
      'org': 'Anthropic',
      'score': 1692,
      'ci': 6.1,
      'votes': 19348,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Argon',
      'org': 'Google',
      'score': 1685,
      'ci': 8,
      'votes': 7872,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K3.1 Pro',
      'org': 'Moonshot AI',
      'score': 1682,
      'ci': 8.1,
      'votes': 7626,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Sol',
      'org': 'OpenAI',
      'score': 1673,
      'ci': 7.3,
      'votes': 9998,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.8 Max (0902)',
      'org': 'Qwen',
      'score': 1671,
      'ci': 12.1,
      'votes': 3340,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K3',
      'org': 'Moonshot AI',
      'score': 1660,
      'ci': 5.4,
      'votes': 24814,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4.1 Flash 1017',
      'org': 'DeepSeek',
      'score': 1656,
      'ci': 5.6,
      'votes': 25011,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy4',
      'org': 'Tencent',
      'score': 1653,
      'ci': 8.9,
      'votes': 5749,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark 1.3',
      'org': 'Meta',
      'score': 1652,
      'ci': 6.3,
      'votes': 15260,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Wonder',
      'org': 'Meta',
      'score': 1642,
      'ci': 7.7,
      'votes': 8398,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.7',
      'org': 'xAI',
      'score': 1640,
      'ci': 7,
      'votes': 10946,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling 2 Small',
      'org': 'Thinking Machines',
      'score': 1639,
      'ci': 17.6,
      'votes': 1225,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.6-Flash',
      'org': 'Xiaomi',
      'score': 1636,
      'ci': 7,
      'votes': 11528,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy4 preview',
      'org': 'Tencent',
      'score': 1632,
      'ci': 9.8,
      'votes': 4544,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.6-Pro',
      'org': 'Xiaomi',
      'score': 1626,
      'ci': 6.8,
      'votes': 12307,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5',
      'org': 'Anthropic',
      'score': 1625,
      'ci': 6,
      'votes': 16742,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.3',
      'org': 'Z.ai',
      'score': 1622,
      'ci': 6.3,
      'votes': 15530,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.6',
      'org': 'xAI',
      'score': 1619,
      'ci': 6.9,
      'votes': 12020,
      'src': 'llmbenchmark'
    },
    {
      'name': 'ERNIE-5.5-Flash-Preview',
      'org': 'Baidu',
      'score': 1617,
      'ci': 16.9,
      'votes': 1358,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Sol',
      'org': 'OpenAI',
      'score': 1616,
      'ci': 5.7,
      'votes': 18656,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Amazon Ergo',
      'org': 'Amazon',
      'score': 1615,
      'ci': 14.1,
      'votes': 1928,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.3 Flash',
      'org': 'Z.ai',
      'score': 1613,
      'ci': 5.8,
      'votes': 26673,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.2',
      'org': 'Z.ai',
      'score': 1608,
      'ci': 5.9,
      'votes': 17742,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Haiku 5.5',
      'org': 'Anthropic',
      'score': 1595,
      'ci': 7,
      'votes': 11496,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.8 27B',
      'org': 'Qwen',
      'score': 1591,
      'ci': 5.8,
      'votes': 23300,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.7 Flash',
      'org': 'Google',
      'score': 1589,
      'ci': 6.5,
      'votes': 14401,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.8 Flash',
      'org': 'Google',
      'score': 1585,
      'ci': 6.1,
      'votes': 16946,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4 Flash 0423',
      'org': 'DeepSeek',
      'score': 1582,
      'ci': 9.4,
      'votes': 4786,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M3.1 Flash',
      'org': 'MiniMax',
      'score': 1582,
      'ci': 8,
      'votes': 7680,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4 Pro 0813',
      'org': 'DeepSeek',
      'score': 1582,
      'ci': 9.5,
      'votes': 4578,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Ember',
      'org': 'Meta',
      'score': 1581,
      'ci': 6.9,
      'votes': 12322,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Luna',
      'org': 'OpenAI',
      'score': 1579,
      'ci': 5.6,
      'votes': 35196,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Step 5 Preview',
      'org': 'StepFun',
      'score': 1577,
      'ci': 7.4,
      'votes': 9613,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Mistral Large 4',
      'org': 'Mistral AI',
      'score': 1570,
      'ci': 10.2,
      'votes': 4440,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen4 35B A3B',
      'org': 'Qwen',
      'score': 1565,
      'ci': 18.7,
      'votes': 1074,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling 2 Mini',
      'org': 'Thinking Machines',
      'score': 1562,
      'ci': 11.8,
      'votes': 3040,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.7',
      'org': 'Anthropic',
      'score': 1558,
      'ci': 5.8,
      'votes': 17427,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.8',
      'org': 'Anthropic',
      'score': 1556,
      'ci': 5.8,
      'votes': 17813,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.5',
      'org': 'xAI',
      'score': 1553,
      'ci': 6.7,
      'votes': 10690,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.6',
      'org': 'Anthropic',
      'score': 1547,
      'ci': 5.5,
      'votes': 18911,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark 1.1',
      'org': 'Meta',
      'score': 1541,
      'ci': 7.7,
      'votes': 7738,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 5',
      'org': 'Anthropic',
      'score': 1540,
      'ci': 5.8,
      'votes': 16568,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.6 Flash',
      'org': 'Google',
      'score': 1538,
      'ci': 7.6,
      'votes': 8424,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark 1.2',
      'org': 'Meta',
      'score': 1534,
      'ci': 13.8,
      'votes': 2097,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark Open',
      'org': 'Meta',
      'score': 1524,
      'ci': 13.3,
      'votes': 2306,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 4.6',
      'org': 'Anthropic',
      'score': 1522,
      'ci': 5.2,
      'votes': 22389,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Terra',
      'org': 'OpenAI',
      'score': 1521,
      'ci': 6.1,
      'votes': 15260,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Luna',
      'org': 'OpenAI',
      'score': 1520,
      'ci': 6.5,
      'votes': 12071,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.7 Max',
      'org': 'Qwen',
      'score': 1516,
      'ci': 7.4,
      'votes': 8689,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.5',
      'org': 'OpenAI',
      'score': 1512,
      'ci': 6,
      'votes': 15246,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.6',
      'org': 'Moonshot AI',
      'score': 1509,
      'ci': 7.3,
      'votes': 9964,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.1',
      'org': 'Z.ai',
      'score': 1509,
      'ci': 6.8,
      'votes': 10455,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy3',
      'org': 'Tencent',
      'score': 1507,
      'ci': 7.5,
      'votes': 8016,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.5 Flash',
      'org': 'Google',
      'score': 1500,
      'ci': 7.3,
      'votes': 9068,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.5',
      'org': 'Anthropic',
      'score': 1494,
      'ci': 8.4,
      'votes': 10939,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M3',
      'org': 'MiniMax',
      'score': 1484,
      'ci': 5.4,
      'votes': 20822,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.5-Pro',
      'org': 'Xiaomi',
      'score': 1480,
      'ci': 5.3,
      'votes': 21847,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.7 Code',
      'org': 'Moonshot AI',
      'score': 1475,
      'ci': 9.5,
      'votes': 4850,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.6 Plus',
      'org': 'Qwen',
      'score': 1462,
      'ci': 5.6,
      'votes': 18155,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.4',
      'org': 'OpenAI',
      'score': 1462,
      'ci': 18.9,
      'votes': 1335,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4 Pro 0423',
      'org': 'DeepSeek',
      'score': 1449,
      'ci': 6.4,
      'votes': 13674,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.1 Pro Preview',
      'org': 'Google',
      'score': 1447,
      'ci': 5.1,
      'votes': 23683,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.5',
      'org': 'Xiaomi',
      'score': 1438,
      'ci': 6.1,
      'votes': 14512,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Beam 1.0 501B A23B',
      'org': 'Reflection',
      'score': 1438,
      'ci': 13.8,
      'votes': 2443,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.5',
      'org': 'Moonshot AI',
      'score': 1437,
      'ci': 5.3,
      'votes': 19708,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 4.7',
      'org': 'Z.ai',
      'score': 1436,
      'ci': 12.1,
      'votes': 3977,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5',
      'org': 'Z.ai',
      'score': 1435,
      'ci': 8.2,
      'votes': 7407,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.5 Flash Lite',
      'org': 'Google',
      'score': 1434,
      'ci': 41.4,
      'votes': 230,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.2',
      'org': 'OpenAI',
      'score': 1419,
      'ci': 22.7,
      'votes': 1074,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5',
      'org': 'OpenAI',
      'score': 1418,
      'ci': 15.6,
      'votes': 3075,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling',
      'org': 'Thinking Machines',
      'score': 1414,
      'ci': 6,
      'votes': 16988,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling Small',
      'org': 'Thinking Machines',
      'score': 1408,
      'ci': 9.2,
      'votes': 5171,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.3-Codex',
      'org': 'OpenAI',
      'score': 1406,
      'ci': 13.7,
      'votes': 2625,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5 397B A17B',
      'org': 'Qwen',
      'score': 1400,
      'ci': 5.2,
      'votes': 20706,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2.7',
      'org': 'MiniMax',
      'score': 1398,
      'ci': 5.8,
      'votes': 15621,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.4 Mini',
      'org': 'OpenAI',
      'score': 1398,
      'ci': 6.6,
      'votes': 11727,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.1',
      'org': 'OpenAI',
      'score': 1397,
      'ci': 11.6,
      'votes': 4877,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 4.5',
      'org': 'Anthropic',
      'score': 1394,
      'ci': 7.8,
      'votes': 13133,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.1',
      'org': 'Anthropic',
      'score': 1391,
      'ci': 10.8,
      'votes': 6873,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2.5',
      'org': 'MiniMax',
      'score': 1386,
      'ci': 8.4,
      'votes': 7564,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemma 4 31B',
      'org': 'Google',
      'score': 1371,
      'ci': 6,
      'votes': 16434,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Solar Pro 4',
      'org': 'Upstage',
      'score': 1369,
      'ci': 10.5,
      'votes': 4451,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V3.2',
      'org': 'DeepSeek',
      'score': 1363,
      'ci': 9.2,
      'votes': 6857,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-122B-A10B',
      'org': 'Qwen',
      'score': 1361,
      'ci': 7.7,
      'votes': 8167,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy3 preview',
      'org': 'Tencent',
      'score': 1359,
      'ci': 17.5,
      'votes': 1418,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemma 4 26B A4B',
      'org': 'Google',
      'score': 1358,
      'ci': 17,
      'votes': 1484,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-27B',
      'org': 'Qwen',
      'score': 1358,
      'ci': 8.1,
      'votes': 7703,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.3',
      'org': 'xAI',
      'score': 1358,
      'ci': 6.3,
      'votes': 14574,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 4.6',
      'org': 'Z.ai',
      'score': 1342,
      'ci': 10.9,
      'votes': 6712,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.2-Codex',
      'org': 'OpenAI',
      'score': 1339,
      'ci': 9,
      'votes': 6647,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.1-Codex',
      'org': 'OpenAI',
      'score': 1338,
      'ci': 11.7,
      'votes': 4964,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Haiku 4.5',
      'org': 'Anthropic',
      'score': 1330,
      'ci': 5,
      'votes': 28596,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2',
      'org': 'MiniMax',
      'score': 1299,
      'ci': 11,
      'votes': 6647,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3 Coder 480B A35B',
      'org': 'Qwen',
      'score': 1275,
      'ci': 7.9,
      'votes': 12608,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V3.2 Exp',
      'org': 'DeepSeek',
      'score': 1272,
      'ci': 13.6,
      'votes': 3934,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Mistral Medium 3.5',
      'org': 'Mistral AI',
      'score': 1263,
      'ci': 15,
      'votes': 2256,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.1 Flash Lite Preview',
      'org': 'Google',
      'score': 1256,
      'ci': 6.9,
      'votes': 14158,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-35B-A3B',
      'org': 'Qwen',
      'score': 1253,
      'ci': 17.5,
      'votes': 1609,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.1-Codex-Mini',
      'org': 'OpenAI',
      'score': 1244,
      'ci': 22.3,
      'votes': 1134,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-Flash',
      'org': 'Qwen',
      'score': 1242,
      'ci': 19.7,
      'votes': 1322,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Trinity Large Thinking',
      'org': 'Arcee AI',
      'score': 1238,
      'ci': 20.1,
      'votes': 1342,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 2.5 Pro',
      'org': 'Google',
      'score': 1227,
      'ci': 15.9,
      'votes': 2702,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Mercury 2',
      'org': 'Inception',
      'score': 1170,
      'ci': 24.8,
      'votes': 936,
      'src': 'llmbenchmark'
    }
  ]
};
