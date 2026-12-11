// 数据源:LMArena Code Arena | WebDev(前端 Web 开发权威竞技场,Elo 评分)
// 官方:https://arena.ai/leaderboard/code(Cloudflare 防护,直连 403);主抓源(2026-11-26 起):
//     https://llmbenchmark.ai/benchmarks/lmarena-webdev (源页数据日期 2026-12-11)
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
  'updated': '2026-12-11',
  'version': 'overall',
  'metric': 'Elo score',
  'desc': 'LMArena Code Arena 前端竞技场:社区匿名盲测投票,衡量模型生成可交互 Web 应用的能力,Elo 评分(0-2000 区间)。',
  'stats': {
    'models': 118
  },
  'models': [
    {
      'name': 'Claude Opus 5.5',
      'org': 'Anthropic',
      'score': 1817,
      'ci': 9.8,
      'votes': 6167,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5.2',
      'org': 'Anthropic',
      'score': 1815,
      'ci': 12.9,
      'votes': 3113,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.2 Astra',
      'org': 'OpenAI',
      'score': 1772,
      'ci': 11.3,
      'votes': 3787,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 5.5',
      'org': 'Anthropic',
      'score': 1772,
      'ci': 8.5,
      'votes': 8278,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Astra',
      'org': 'OpenAI',
      'score': 1765,
      'ci': 7.6,
      'votes': 10857,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Neon',
      'org': 'Google',
      'score': 1761,
      'ci': 10.3,
      'votes': 4311,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Carbon',
      'org': 'Google',
      'score': 1758,
      'ci': 10.4,
      'votes': 4592,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.2 Sol',
      'org': 'OpenAI',
      'score': 1753,
      'ci': 11.2,
      'votes': 3830,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.1 Sol',
      'org': 'OpenAI',
      'score': 1748,
      'ci': 8.4,
      'votes': 7897,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5.1',
      'org': 'Anthropic',
      'score': 1742,
      'ci': 7.2,
      'votes': 11903,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen4 Max',
      'org': 'Qwen',
      'score': 1741,
      'ci': 13.2,
      'votes': 2481,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M4',
      'org': 'MiniMax',
      'score': 1732,
      'ci': 13.1,
      'votes': 2459,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Hydrogen',
      'org': 'Google',
      'score': 1700,
      'ci': 10.4,
      'votes': 3982,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 5',
      'org': 'Anthropic',
      'score': 1692,
      'ci': 6.1,
      'votes': 19384,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.1 Terra',
      'org': 'OpenAI',
      'score': 1692,
      'ci': 8.5,
      'votes': 6923,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.4',
      'org': 'Z.ai',
      'score': 1691,
      'ci': 11.2,
      'votes': 3213,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Argon',
      'org': 'Google',
      'score': 1685,
      'ci': 8.1,
      'votes': 7736,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K3.1 Pro',
      'org': 'Moonshot AI',
      'score': 1681,
      'ci': 8.2,
      'votes': 7509,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Sol',
      'org': 'OpenAI',
      'score': 1674,
      'ci': 7.3,
      'votes': 9875,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.8 Max (0902)',
      'org': 'Qwen',
      'score': 1671,
      'ci': 12.1,
      'votes': 3341,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K3',
      'org': 'Moonshot AI',
      'score': 1660,
      'ci': 5.5,
      'votes': 24685,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4.1 Flash 1017',
      'org': 'DeepSeek',
      'score': 1657,
      'ci': 5.8,
      'votes': 23114,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy4',
      'org': 'Tencent',
      'score': 1655,
      'ci': 9,
      'votes': 5611,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark 1.3',
      'org': 'Meta',
      'score': 1652,
      'ci': 6.3,
      'votes': 15138,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Wonder',
      'org': 'Meta',
      'score': 1643,
      'ci': 7.8,
      'votes': 8278,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.7',
      'org': 'xAI',
      'score': 1640,
      'ci': 7.1,
      'votes': 10841,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling 2 Small',
      'org': 'Thinking Machines',
      'score': 1639,
      'ci': 17.4,
      'votes': 1238,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.6-Flash',
      'org': 'Xiaomi',
      'score': 1636,
      'ci': 7,
      'votes': 11426,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy4 preview',
      'org': 'Tencent',
      'score': 1632,
      'ci': 9.8,
      'votes': 4548,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.6-Pro',
      'org': 'Xiaomi',
      'score': 1626,
      'ci': 6.8,
      'votes': 12064,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5',
      'org': 'Anthropic',
      'score': 1626,
      'ci': 6,
      'votes': 16781,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.3',
      'org': 'Z.ai',
      'score': 1622,
      'ci': 6.3,
      'votes': 15395,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.6',
      'org': 'xAI',
      'score': 1618,
      'ci': 6.9,
      'votes': 12032,
      'src': 'llmbenchmark'
    },
    {
      'name': 'ERNIE-5.5-Flash-Preview',
      'org': 'Baidu',
      'score': 1616,
      'ci': 16.9,
      'votes': 1361,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Sol',
      'org': 'OpenAI',
      'score': 1616,
      'ci': 5.7,
      'votes': 18693,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Amazon Ergo',
      'org': 'Amazon',
      'score': 1616,
      'ci': 14.5,
      'votes': 1784,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.3 Flash',
      'org': 'Z.ai',
      'score': 1612,
      'ci': 5.8,
      'votes': 26429,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.2',
      'org': 'Z.ai',
      'score': 1608,
      'ci': 5.9,
      'votes': 17773,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Haiku 5.5',
      'org': 'Anthropic',
      'score': 1595,
      'ci': 7.1,
      'votes': 10957,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.8 27B',
      'org': 'Qwen',
      'score': 1590,
      'ci': 5.8,
      'votes': 23327,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.7 Flash',
      'org': 'Google',
      'score': 1589,
      'ci': 6.5,
      'votes': 14430,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.8 Flash',
      'org': 'Google',
      'score': 1584,
      'ci': 6.1,
      'votes': 16823,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M3.1 Flash',
      'org': 'MiniMax',
      'score': 1583,
      'ci': 8.1,
      'votes': 7579,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4 Flash 0423',
      'org': 'DeepSeek',
      'score': 1582,
      'ci': 9.4,
      'votes': 4789,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Ember',
      'org': 'Meta',
      'score': 1582,
      'ci': 7.1,
      'votes': 10370,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4 Pro 0813',
      'org': 'DeepSeek',
      'score': 1581,
      'ci': 9.5,
      'votes': 4582,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Luna',
      'org': 'OpenAI',
      'score': 1578,
      'ci': 5.6,
      'votes': 34719,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Step 5 Preview',
      'org': 'StepFun',
      'score': 1576,
      'ci': 7.4,
      'votes': 9525,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Mistral Large 4',
      'org': 'Mistral AI',
      'score': 1571,
      'ci': 10.3,
      'votes': 4289,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen4 35B A3B',
      'org': 'Qwen',
      'score': 1565,
      'ci': 18.7,
      'votes': 1078,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling 2 Mini',
      'org': 'Thinking Machines',
      'score': 1560,
      'ci': 11.9,
      'votes': 2907,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.7',
      'org': 'Anthropic',
      'score': 1558,
      'ci': 5.8,
      'votes': 17493,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.8',
      'org': 'Anthropic',
      'score': 1556,
      'ci': 5.8,
      'votes': 17861,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.5',
      'org': 'xAI',
      'score': 1552,
      'ci': 6.7,
      'votes': 10709,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.6',
      'org': 'Anthropic',
      'score': 1546,
      'ci': 5.5,
      'votes': 18970,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark 1.1',
      'org': 'Meta',
      'score': 1541,
      'ci': 7.7,
      'votes': 7766,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 5',
      'org': 'Anthropic',
      'score': 1540,
      'ci': 5.8,
      'votes': 16605,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.6 Flash',
      'org': 'Google',
      'score': 1538,
      'ci': 7.6,
      'votes': 8434,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark 1.2',
      'org': 'Meta',
      'score': 1534,
      'ci': 13.8,
      'votes': 2101,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark Open',
      'org': 'Meta',
      'score': 1523,
      'ci': 13.4,
      'votes': 2285,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 4.6',
      'org': 'Anthropic',
      'score': 1522,
      'ci': 5.2,
      'votes': 22460,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Terra',
      'org': 'OpenAI',
      'score': 1521,
      'ci': 6.1,
      'votes': 15302,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Luna',
      'org': 'OpenAI',
      'score': 1520,
      'ci': 6.5,
      'votes': 12093,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.7 Max',
      'org': 'Qwen',
      'score': 1516,
      'ci': 7.4,
      'votes': 8702,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.5',
      'org': 'OpenAI',
      'score': 1513,
      'ci': 6,
      'votes': 15306,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.6',
      'org': 'Moonshot AI',
      'score': 1509,
      'ci': 7.3,
      'votes': 9971,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.1',
      'org': 'Z.ai',
      'score': 1508,
      'ci': 6.8,
      'votes': 10471,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy3',
      'org': 'Tencent',
      'score': 1507,
      'ci': 7.5,
      'votes': 7997,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.5 Flash',
      'org': 'Google',
      'score': 1500,
      'ci': 7.3,
      'votes': 9093,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.5',
      'org': 'Anthropic',
      'score': 1494,
      'ci': 8.4,
      'votes': 10949,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M3',
      'org': 'MiniMax',
      'score': 1484,
      'ci': 5.4,
      'votes': 20832,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.5-Pro',
      'org': 'Xiaomi',
      'score': 1480,
      'ci': 5.3,
      'votes': 21859,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.7 Code',
      'org': 'Moonshot AI',
      'score': 1475,
      'ci': 9.5,
      'votes': 4854,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.6 Plus',
      'org': 'Qwen',
      'score': 1462,
      'ci': 5.6,
      'votes': 18170,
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
      'votes': 13706,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.1 Pro Preview',
      'org': 'Google',
      'score': 1447,
      'ci': 5.1,
      'votes': 23753,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.5',
      'org': 'Xiaomi',
      'score': 1438,
      'ci': 6.1,
      'votes': 14530,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Beam 1.0 501B A23B',
      'org': 'Reflection',
      'score': 1438,
      'ci': 13.8,
      'votes': 2450,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.5',
      'org': 'Moonshot AI',
      'score': 1436,
      'ci': 5.3,
      'votes': 19726,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 4.7',
      'org': 'Z.ai',
      'score': 1436,
      'ci': 12.1,
      'votes': 3981,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5',
      'org': 'Z.ai',
      'score': 1435,
      'ci': 8.2,
      'votes': 7414,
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
      'score': 1417,
      'ci': 15.6,
      'votes': 3075,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling',
      'org': 'Thinking Machines',
      'score': 1414,
      'ci': 6,
      'votes': 17001,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling Small',
      'org': 'Thinking Machines',
      'score': 1408,
      'ci': 9.2,
      'votes': 5177,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.3-Codex',
      'org': 'OpenAI',
      'score': 1406,
      'ci': 13.7,
      'votes': 2628,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5 397B A17B',
      'org': 'Qwen',
      'score': 1400,
      'ci': 5.2,
      'votes': 20756,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.4 Mini',
      'org': 'OpenAI',
      'score': 1398,
      'ci': 6.6,
      'votes': 11759,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2.7',
      'org': 'MiniMax',
      'score': 1398,
      'ci': 5.8,
      'votes': 15629,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.1',
      'org': 'OpenAI',
      'score': 1397,
      'ci': 11.6,
      'votes': 4879,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 4.5',
      'org': 'Anthropic',
      'score': 1394,
      'ci': 7.8,
      'votes': 13137,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.1',
      'org': 'Anthropic',
      'score': 1391,
      'ci': 10.8,
      'votes': 6876,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2.5',
      'org': 'MiniMax',
      'score': 1386,
      'ci': 8.4,
      'votes': 7567,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemma 4 31B',
      'org': 'Google',
      'score': 1371,
      'ci': 6,
      'votes': 16477,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Solar Pro 4',
      'org': 'Upstage',
      'score': 1369,
      'ci': 10.5,
      'votes': 4457,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V3.2',
      'org': 'DeepSeek',
      'score': 1362,
      'ci': 9.2,
      'votes': 6861,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-122B-A10B',
      'org': 'Qwen',
      'score': 1361,
      'ci': 7.7,
      'votes': 8185,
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
      'votes': 1484,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.3',
      'org': 'xAI',
      'score': 1358,
      'ci': 6.3,
      'votes': 14621,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-27B',
      'org': 'Qwen',
      'score': 1357,
      'ci': 8.1,
      'votes': 7732,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 4.6',
      'org': 'Z.ai',
      'score': 1342,
      'ci': 10.9,
      'votes': 6716,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.2-Codex',
      'org': 'OpenAI',
      'score': 1339,
      'ci': 9,
      'votes': 6648,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.1-Codex',
      'org': 'OpenAI',
      'score': 1338,
      'ci': 11.7,
      'votes': 4966,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Haiku 4.5',
      'org': 'Anthropic',
      'score': 1330,
      'ci': 5,
      'votes': 28655,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2',
      'org': 'MiniMax',
      'score': 1299,
      'ci': 11,
      'votes': 6652,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3 Coder 480B A35B',
      'org': 'Qwen',
      'score': 1274,
      'ci': 7.9,
      'votes': 12617,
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
      'ci': 14.9,
      'votes': 2263,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.1 Flash Lite Preview',
      'org': 'Google',
      'score': 1256,
      'ci': 6.9,
      'votes': 14198,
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
      'score': 1243,
      'ci': 19.7,
      'votes': 1322,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Trinity Large Thinking',
      'org': 'Arcee AI',
      'score': 1237,
      'ci': 20.1,
      'votes': 1344,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 2.5 Pro',
      'org': 'Google',
      'score': 1227,
      'ci': 15.9,
      'votes': 2703,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Mercury 2',
      'org': 'Inception',
      'score': 1170,
      'ci': 24.8,
      'votes': 937,
      'src': 'llmbenchmark'
    }
  ]
};
