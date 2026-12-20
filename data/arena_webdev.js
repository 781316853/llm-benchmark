// 数据源:LMArena Code Arena | WebDev(前端 Web 开发权威竞技场,Elo 评分)
// 官方:https://arena.ai/leaderboard/code(Cloudflare 防护,直连 403);主抓源(2026-11-26 起):
//     https://llmbenchmark.ai/benchmarks/lmarena-webdev (源页数据日期 2026-12-20)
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
  'updated': '2026-12-20',
  'version': 'overall',
  'metric': 'Elo score',
  'desc': 'LMArena Code Arena 前端竞技场:社区匿名盲测投票,衡量模型生成可交互 Web 应用的能力,Elo 评分(0-2000 区间)。',
  'stats': {
    'models': 123
  },
  'models': [
    {
      'name': 'GPT-6.3 Astra',
      'org': 'OpenAI',
      'score': 1942,
      'ci': 19.4,
      'votes': 1875,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 5.5',
      'org': 'Anthropic',
      'score': 1819,
      'ci': 9.6,
      'votes': 6453,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5.2',
      'org': 'Anthropic',
      'score': 1818,
      'ci': 12.3,
      'votes': 3433,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.2 Astra',
      'org': 'OpenAI',
      'score': 1777,
      'ci': 10.7,
      'votes': 4273,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 5.5',
      'org': 'Anthropic',
      'score': 1771,
      'ci': 8.3,
      'votes': 8650,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Astra',
      'org': 'OpenAI',
      'score': 1766,
      'ci': 7.5,
      'votes': 11196,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Neon',
      'org': 'Google',
      'score': 1759,
      'ci': 9.8,
      'votes': 4846,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Carbon',
      'org': 'Google',
      'score': 1757,
      'ci': 9.9,
      'votes': 5014,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini Helium',
      'org': 'Google',
      'score': 1755,
      'ci': 13.9,
      'votes': 3062,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.2 Sol',
      'org': 'OpenAI',
      'score': 1755,
      'ci': 10.7,
      'votes': 4300,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.1 Sol',
      'org': 'OpenAI',
      'score': 1751,
      'ci': 8.3,
      'votes': 8249,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5.1',
      'org': 'Anthropic',
      'score': 1743,
      'ci': 7.1,
      'votes': 12220,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen4 Max',
      'org': 'Qwen',
      'score': 1738,
      'ci': 12.1,
      'votes': 2944,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M4',
      'org': 'MiniMax',
      'score': 1732,
      'ci': 12.4,
      'votes': 2791,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4.1 Flash 1214',
      'org': 'DeepSeek',
      'score': 1710,
      'ci': 14.9,
      'votes': 2558,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Hydrogen',
      'org': 'Google',
      'score': 1698,
      'ci': 10,
      'votes': 4421,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 5',
      'org': 'Anthropic',
      'score': 1692,
      'ci': 6.1,
      'votes': 19324,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.1 Terra',
      'org': 'OpenAI',
      'score': 1692,
      'ci': 8.3,
      'votes': 7319,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.4',
      'org': 'Z.ai',
      'score': 1691,
      'ci': 10.6,
      'votes': 3599,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Argon',
      'org': 'Google',
      'score': 1684,
      'ci': 8,
      'votes': 7985,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K3.1 Pro',
      'org': 'Moonshot AI',
      'score': 1682,
      'ci': 8,
      'votes': 7859,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Sol',
      'org': 'OpenAI',
      'score': 1673,
      'ci': 7.2,
      'votes': 10229,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.8 Max (0902)',
      'org': 'Qwen',
      'score': 1671,
      'ci': 12.2,
      'votes': 3337,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K3',
      'org': 'Moonshot AI',
      'score': 1660,
      'ci': 5.4,
      'votes': 25027,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4.1 Flash 1017',
      'org': 'DeepSeek',
      'score': 1657,
      'ci': 5.5,
      'votes': 25726,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy4',
      'org': 'Tencent',
      'score': 1652,
      'ci': 8.8,
      'votes': 5952,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Ember 1.1',
      'org': 'Meta',
      'score': 1652,
      'ci': 11.5,
      'votes': 3082,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark 1.3',
      'org': 'Meta',
      'score': 1651,
      'ci': 6.3,
      'votes': 15524,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Wonder',
      'org': 'Meta',
      'score': 1643,
      'ci': 7.6,
      'votes': 8671,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.7',
      'org': 'xAI',
      'score': 1640,
      'ci': 7,
      'votes': 11178,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling 2 Small',
      'org': 'Thinking Machines',
      'score': 1639,
      'ci': 17.6,
      'votes': 1224,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.6-Flash',
      'org': 'Xiaomi',
      'score': 1636,
      'ci': 6.9,
      'votes': 11698,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy4 preview',
      'org': 'Tencent',
      'score': 1631,
      'ci': 9.8,
      'votes': 4541,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.8 Flash Next',
      'org': 'Qwen',
      'score': 1627,
      'ci': 6.5,
      'votes': 14063,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.6-Pro',
      'org': 'Xiaomi',
      'score': 1626,
      'ci': 6.7,
      'votes': 12837,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5',
      'org': 'Anthropic',
      'score': 1626,
      'ci': 6,
      'votes': 16734,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.3',
      'org': 'Z.ai',
      'score': 1621,
      'ci': 6.2,
      'votes': 15802,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.6',
      'org': 'xAI',
      'score': 1619,
      'ci': 6.9,
      'votes': 12013,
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
      'votes': 18644,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Amazon Ergo',
      'org': 'Amazon',
      'score': 1614,
      'ci': 13.3,
      'votes': 2204,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.3 Flash',
      'org': 'Z.ai',
      'score': 1612,
      'ci': 5.7,
      'votes': 27117,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.2',
      'org': 'Z.ai',
      'score': 1608,
      'ci': 5.9,
      'votes': 17723,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Haiku 5.5',
      'org': 'Anthropic',
      'score': 1595,
      'ci': 6.8,
      'votes': 12559,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.8 27B',
      'org': 'Qwen',
      'score': 1591,
      'ci': 5.8,
      'votes': 23273,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.7 Flash',
      'org': 'Google',
      'score': 1589,
      'ci': 6.5,
      'votes': 14388,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.8 Flash',
      'org': 'Google',
      'score': 1584,
      'ci': 6,
      'votes': 17224,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4 Flash 0423',
      'org': 'DeepSeek',
      'score': 1582,
      'ci': 9.4,
      'votes': 4780,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4 Pro 0813',
      'org': 'DeepSeek',
      'score': 1582,
      'ci': 9.5,
      'votes': 4574,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M3.1 Flash',
      'org': 'MiniMax',
      'score': 1581,
      'ci': 7.9,
      'votes': 7973,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Step 5 Preview',
      'org': 'StepFun',
      'score': 1580,
      'ci': 7.4,
      'votes': 9803,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Luna',
      'org': 'OpenAI',
      'score': 1580,
      'ci': 5.5,
      'votes': 36292,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy4 flash',
      'org': 'Tencent',
      'score': 1576,
      'ci': 11,
      'votes': 3623,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Mistral Large 4',
      'org': 'Mistral AI',
      'score': 1571,
      'ci': 10,
      'votes': 4696,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen4 35B A3B',
      'org': 'Qwen',
      'score': 1564,
      'ci': 18.8,
      'votes': 1069,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling 2 Mini',
      'org': 'Thinking Machines',
      'score': 1561,
      'ci': 11.4,
      'votes': 3287,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.7',
      'org': 'Anthropic',
      'score': 1558,
      'ci': 5.8,
      'votes': 17438,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.8',
      'org': 'Anthropic',
      'score': 1556,
      'ci': 5.8,
      'votes': 17808,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.5',
      'org': 'xAI',
      'score': 1553,
      'ci': 6.7,
      'votes': 10677,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.6',
      'org': 'Anthropic',
      'score': 1546,
      'ci': 5.5,
      'votes': 18907,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark 1.1',
      'org': 'Meta',
      'score': 1541,
      'ci': 7.7,
      'votes': 7735,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 5',
      'org': 'Anthropic',
      'score': 1540,
      'ci': 5.8,
      'votes': 16548,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.6 Flash',
      'org': 'Google',
      'score': 1538,
      'ci': 7.6,
      'votes': 8407,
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
      'score': 1522,
      'ci': 13.2,
      'votes': 2341,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 4.6',
      'org': 'Anthropic',
      'score': 1522,
      'ci': 5.2,
      'votes': 22385,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Terra',
      'org': 'OpenAI',
      'score': 1521,
      'ci': 6.1,
      'votes': 15243,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Luna',
      'org': 'OpenAI',
      'score': 1520,
      'ci': 6.5,
      'votes': 12063,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.7 Max',
      'org': 'Qwen',
      'score': 1516,
      'ci': 7.4,
      'votes': 8690,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.5',
      'org': 'OpenAI',
      'score': 1513,
      'ci': 6,
      'votes': 15257,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.6',
      'org': 'Moonshot AI',
      'score': 1509,
      'ci': 7.3,
      'votes': 9957,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.1',
      'org': 'Z.ai',
      'score': 1509,
      'ci': 6.8,
      'votes': 10444,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy3',
      'org': 'Tencent',
      'score': 1507,
      'ci': 7.5,
      'votes': 8059,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.5 Flash',
      'org': 'Google',
      'score': 1500,
      'ci': 7.3,
      'votes': 9065,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.5',
      'org': 'Anthropic',
      'score': 1494,
      'ci': 8.4,
      'votes': 10931,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M3',
      'org': 'MiniMax',
      'score': 1484,
      'ci': 5.4,
      'votes': 20803,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.5-Pro',
      'org': 'Xiaomi',
      'score': 1480,
      'ci': 5.3,
      'votes': 21838,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.7 Code',
      'org': 'Moonshot AI',
      'score': 1475,
      'ci': 9.5,
      'votes': 4846,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.6 Plus',
      'org': 'Qwen',
      'score': 1462,
      'ci': 5.6,
      'votes': 18150,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.4',
      'org': 'OpenAI',
      'score': 1462,
      'ci': 19,
      'votes': 1326,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4 Pro 0423',
      'org': 'DeepSeek',
      'score': 1449,
      'ci': 6.4,
      'votes': 13680,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.1 Pro Preview',
      'org': 'Google',
      'score': 1447,
      'ci': 5.1,
      'votes': 23692,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.5',
      'org': 'Xiaomi',
      'score': 1438,
      'ci': 6.1,
      'votes': 14522,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Beam 1.0 501B A23B',
      'org': 'Reflection',
      'score': 1438,
      'ci': 13.8,
      'votes': 2445,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.5',
      'org': 'Moonshot AI',
      'score': 1436,
      'ci': 5.3,
      'votes': 19695,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 4.7',
      'org': 'Z.ai',
      'score': 1436,
      'ci': 12.1,
      'votes': 3971,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5',
      'org': 'Z.ai',
      'score': 1435,
      'ci': 8.2,
      'votes': 7403,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.5 Flash Lite',
      'org': 'Google',
      'score': 1435,
      'ci': 41.5,
      'votes': 229,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.2',
      'org': 'OpenAI',
      'score': 1419,
      'ci': 22.7,
      'votes': 1073,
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
      'votes': 16963,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling Small',
      'org': 'Thinking Machines',
      'score': 1407,
      'ci': 9.2,
      'votes': 5167,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.3-Codex',
      'org': 'OpenAI',
      'score': 1406,
      'ci': 13.7,
      'votes': 2624,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5 397B A17B',
      'org': 'Qwen',
      'score': 1400,
      'ci': 5.2,
      'votes': 20699,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2.7',
      'org': 'MiniMax',
      'score': 1398,
      'ci': 5.9,
      'votes': 15614,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.4 Mini',
      'org': 'OpenAI',
      'score': 1398,
      'ci': 6.6,
      'votes': 11717,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.1',
      'org': 'OpenAI',
      'score': 1397,
      'ci': 11.6,
      'votes': 4874,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 4.5',
      'org': 'Anthropic',
      'score': 1394,
      'ci': 7.8,
      'votes': 13128,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.1',
      'org': 'Anthropic',
      'score': 1391,
      'ci': 10.8,
      'votes': 6868,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2.5',
      'org': 'MiniMax',
      'score': 1386,
      'ci': 8.4,
      'votes': 7557,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemma 4 31B',
      'org': 'Google',
      'score': 1371,
      'ci': 6,
      'votes': 16432,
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
      'score': 1362,
      'ci': 9.2,
      'votes': 6850,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-122B-A10B',
      'org': 'Qwen',
      'score': 1360,
      'ci': 7.7,
      'votes': 8169,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy3 preview',
      'org': 'Tencent',
      'score': 1359,
      'ci': 17.5,
      'votes': 1423,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemma 4 26B A4B',
      'org': 'Google',
      'score': 1358,
      'ci': 17,
      'votes': 1483,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.3',
      'org': 'xAI',
      'score': 1357,
      'ci': 6.3,
      'votes': 14581,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-27B',
      'org': 'Qwen',
      'score': 1357,
      'ci': 8.1,
      'votes': 7706,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 4.6',
      'org': 'Z.ai',
      'score': 1342,
      'ci': 10.9,
      'votes': 6710,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.2-Codex',
      'org': 'OpenAI',
      'score': 1339,
      'ci': 9,
      'votes': 6644,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.1-Codex',
      'org': 'OpenAI',
      'score': 1338,
      'ci': 11.7,
      'votes': 4962,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Haiku 4.5',
      'org': 'Anthropic',
      'score': 1330,
      'ci': 5,
      'votes': 28584,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2',
      'org': 'MiniMax',
      'score': 1299,
      'ci': 11,
      'votes': 6642,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3 Coder 480B A35B',
      'org': 'Qwen',
      'score': 1274,
      'ci': 7.9,
      'votes': 12594,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V3.2 Exp',
      'org': 'DeepSeek',
      'score': 1272,
      'ci': 13.6,
      'votes': 3933,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Mistral Medium 3.5',
      'org': 'Mistral AI',
      'score': 1263,
      'ci': 15,
      'votes': 2257,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.1 Flash Lite Preview',
      'org': 'Google',
      'score': 1256,
      'ci': 6.9,
      'votes': 14162,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-35B-A3B',
      'org': 'Qwen',
      'score': 1253,
      'ci': 17.5,
      'votes': 1608,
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
      'votes': 1321,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Trinity Large Thinking',
      'org': 'Arcee AI',
      'score': 1237,
      'ci': 20.1,
      'votes': 1340,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 2.5 Pro',
      'org': 'Google',
      'score': 1227,
      'ci': 15.9,
      'votes': 2700,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Mercury 2',
      'org': 'Inception',
      'score': 1169,
      'ci': 24.9,
      'votes': 934,
      'src': 'llmbenchmark'
    }
  ]
};
