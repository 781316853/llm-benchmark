// 数据源:LMArena Code Arena | WebDev(前端 Web 开发权威竞技场,Elo 评分)
// 官方:https://arena.ai/leaderboard/code(Cloudflare 防护,直连 403);主抓源(2026-11-26 起):
//     https://llmbenchmark.ai/benchmarks/lmarena-webdev (源页数据日期 2026-12-10)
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
  'updated': '2026-12-10',
  'version': 'overall',
  'metric': 'Elo score',
  'desc': 'LMArena Code Arena 前端竞技场:社区匿名盲测投票,衡量模型生成可交互 Web 应用的能力,Elo 评分(0-2000 区间)。',
  'stats': {
    'models': 117
  },
  'models': [
    {
      'name': 'Claude Fable 5.2',
      'org': 'Anthropic',
      'score': 1817,
      'ci': 13.4,
      'votes': 2856,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 5.5',
      'org': 'Anthropic',
      'score': 1817,
      'ci': 10,
      'votes': 5914,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 5.5',
      'org': 'Anthropic',
      'score': 1772,
      'ci': 8.6,
      'votes': 7945,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.2 Astra',
      'org': 'OpenAI',
      'score': 1769,
      'ci': 11.8,
      'votes': 3447,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Astra',
      'org': 'OpenAI',
      'score': 1764,
      'ci': 7.7,
      'votes': 10559,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Neon',
      'org': 'Google',
      'score': 1759,
      'ci': 10.8,
      'votes': 3933,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Carbon',
      'org': 'Google',
      'score': 1758,
      'ci': 10.8,
      'votes': 4255,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.2 Sol',
      'org': 'OpenAI',
      'score': 1753,
      'ci': 11.7,
      'votes': 3481,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.1 Sol',
      'org': 'OpenAI',
      'score': 1747,
      'ci': 8.6,
      'votes': 7556,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen4 Max',
      'org': 'Qwen',
      'score': 1744,
      'ci': 14.1,
      'votes': 2188,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5.1',
      'org': 'Anthropic',
      'score': 1741,
      'ci': 7.3,
      'votes': 11594,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Hydrogen',
      'org': 'Google',
      'score': 1700,
      'ci': 10.9,
      'votes': 3611,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 5',
      'org': 'Anthropic',
      'score': 1692,
      'ci': 6.1,
      'votes': 19341,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6.1 Terra',
      'org': 'OpenAI',
      'score': 1690,
      'ci': 8.7,
      'votes': 6553,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.4',
      'org': 'Z.ai',
      'score': 1688,
      'ci': 11.7,
      'votes': 2871,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 4 Argon',
      'org': 'Google',
      'score': 1682,
      'ci': 8.2,
      'votes': 7345,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K3.1 Pro',
      'org': 'Moonshot AI',
      'score': 1680,
      'ci': 8.3,
      'votes': 7164,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Sol',
      'org': 'OpenAI',
      'score': 1674,
      'ci': 7.4,
      'votes': 9508,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.8 Max (0902)',
      'org': 'Qwen',
      'score': 1671,
      'ci': 12.1,
      'votes': 3332,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K3',
      'org': 'Moonshot AI',
      'score': 1660,
      'ci': 5.5,
      'votes': 24345,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4.1 Flash 1017',
      'org': 'DeepSeek',
      'score': 1659,
      'ci': 5.9,
      'votes': 22094,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy4',
      'org': 'Tencent',
      'score': 1655,
      'ci': 9.2,
      'votes': 5264,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark 1.3',
      'org': 'Meta',
      'score': 1651,
      'ci': 6.4,
      'votes': 14713,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Wonder',
      'org': 'Meta',
      'score': 1644,
      'ci': 7.9,
      'votes': 7917,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.7',
      'org': 'xAI',
      'score': 1640,
      'ci': 7.2,
      'votes': 10494,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling 2 Small',
      'org': 'Thinking Machines',
      'score': 1640,
      'ci': 17.5,
      'votes': 1235,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.6-Flash',
      'org': 'Xiaomi',
      'score': 1636,
      'ci': 7.1,
      'votes': 11173,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy4 preview',
      'org': 'Tencent',
      'score': 1632,
      'ci': 9.8,
      'votes': 4527,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.6-Pro',
      'org': 'Xiaomi',
      'score': 1625,
      'ci': 6.9,
      'votes': 11670,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Fable 5',
      'org': 'Anthropic',
      'score': 1625,
      'ci': 6,
      'votes': 16725,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.3',
      'org': 'Z.ai',
      'score': 1622,
      'ci': 6.4,
      'votes': 15025,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.6',
      'org': 'xAI',
      'score': 1618,
      'ci': 6.9,
      'votes': 12012,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Amazon Ergo',
      'org': 'Amazon',
      'score': 1617,
      'ci': 16.2,
      'votes': 1399,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Sol',
      'org': 'OpenAI',
      'score': 1616,
      'ci': 5.7,
      'votes': 18653,
      'src': 'llmbenchmark'
    },
    {
      'name': 'ERNIE-5.5-Flash-Preview',
      'org': 'Baidu',
      'score': 1613,
      'ci': 16.9,
      'votes': 1374,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.3 Flash',
      'org': 'Z.ai',
      'score': 1612,
      'ci': 5.9,
      'votes': 26041,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.2',
      'org': 'Z.ai',
      'score': 1608,
      'ci': 5.9,
      'votes': 17712,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Haiku 5.5',
      'org': 'Anthropic',
      'score': 1593,
      'ci': 7.2,
      'votes': 10429,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.8 27B',
      'org': 'Qwen',
      'score': 1590,
      'ci': 5.8,
      'votes': 23301,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.7 Flash',
      'org': 'Google',
      'score': 1589,
      'ci': 6.5,
      'votes': 14402,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.8 Flash',
      'org': 'Google',
      'score': 1584,
      'ci': 6.2,
      'votes': 16467,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M3.1 Flash',
      'org': 'MiniMax',
      'score': 1584,
      'ci': 8.2,
      'votes': 7203,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Ember',
      'org': 'Meta',
      'score': 1583,
      'ci': 7.4,
      'votes': 9407,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4 Flash 0423',
      'org': 'DeepSeek',
      'score': 1582,
      'ci': 9.4,
      'votes': 4777,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V4 Pro 0813',
      'org': 'DeepSeek',
      'score': 1582,
      'ci': 9.5,
      'votes': 4572,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-6 Luna',
      'org': 'OpenAI',
      'score': 1578,
      'ci': 5.7,
      'votes': 34170,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Step 5 Preview',
      'org': 'StepFun',
      'score': 1574,
      'ci': 7.5,
      'votes': 9163,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Mistral Large 4',
      'org': 'Mistral AI',
      'score': 1569,
      'ci': 10.7,
      'votes': 3938,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen4 35B A3B',
      'org': 'Qwen',
      'score': 1563,
      'ci': 18.8,
      'votes': 1065,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling 2 Mini',
      'org': 'Thinking Machines',
      'score': 1559,
      'ci': 12.8,
      'votes': 2519,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.7',
      'org': 'Anthropic',
      'score': 1557,
      'ci': 5.8,
      'votes': 17454,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.8',
      'org': 'Anthropic',
      'score': 1555,
      'ci': 5.8,
      'votes': 17829,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.5',
      'org': 'xAI',
      'score': 1552,
      'ci': 6.7,
      'votes': 10678,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.6',
      'org': 'Anthropic',
      'score': 1547,
      'ci': 5.5,
      'votes': 18941,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark 1.1',
      'org': 'Meta',
      'score': 1542,
      'ci': 7.7,
      'votes': 7755,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 5',
      'org': 'Anthropic',
      'score': 1540,
      'ci': 5.8,
      'votes': 16580,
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
      'score': 1533,
      'ci': 13.8,
      'votes': 2096,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Muse Spark Open',
      'org': 'Meta',
      'score': 1524,
      'ci': 13.6,
      'votes': 2219,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Sonnet 4.6',
      'org': 'Anthropic',
      'score': 1522,
      'ci': 5.2,
      'votes': 22439,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Terra',
      'org': 'OpenAI',
      'score': 1521,
      'ci': 6.1,
      'votes': 15256,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.6 Luna',
      'org': 'OpenAI',
      'score': 1520,
      'ci': 6.5,
      'votes': 12061,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.7 Max',
      'org': 'Qwen',
      'score': 1516,
      'ci': 7.4,
      'votes': 8676,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.5',
      'org': 'OpenAI',
      'score': 1512,
      'ci': 6,
      'votes': 15247,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.6',
      'org': 'Moonshot AI',
      'score': 1509,
      'ci': 7.3,
      'votes': 9954,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5.1',
      'org': 'Z.ai',
      'score': 1508,
      'ci': 6.8,
      'votes': 10446,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Hy3',
      'org': 'Tencent',
      'score': 1508,
      'ci': 7.6,
      'votes': 7913,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.5 Flash',
      'org': 'Google',
      'score': 1500,
      'ci': 7.3,
      'votes': 9079,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.5',
      'org': 'Anthropic',
      'score': 1494,
      'ci': 8.4,
      'votes': 10957,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M3',
      'org': 'MiniMax',
      'score': 1484,
      'ci': 5.4,
      'votes': 20793,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.5-Pro',
      'org': 'Xiaomi',
      'score': 1479,
      'ci': 5.3,
      'votes': 21828,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Kimi K2.7 Code',
      'org': 'Moonshot AI',
      'score': 1475,
      'ci': 9.5,
      'votes': 4839,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.6 Plus',
      'org': 'Qwen',
      'score': 1462,
      'ci': 5.6,
      'votes': 18148,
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
      'votes': 13658,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.1 Pro Preview',
      'org': 'Google',
      'score': 1447,
      'ci': 5.1,
      'votes': 23721,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiMo-V2.5',
      'org': 'Xiaomi',
      'score': 1438,
      'ci': 6.1,
      'votes': 14498,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Beam 1.0 501B A23B',
      'org': 'Reflection',
      'score': 1437,
      'ci': 13.8,
      'votes': 2447,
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
      'ci': 12,
      'votes': 3984,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GLM 5',
      'org': 'Z.ai',
      'score': 1435,
      'ci': 8.2,
      'votes': 7413,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.5 Flash Lite',
      'org': 'Google',
      'score': 1434,
      'ci': 41.5,
      'votes': 229,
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
      'votes': 3073,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling',
      'org': 'Thinking Machines',
      'score': 1414,
      'ci': 6,
      'votes': 16959,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Inkling Small',
      'org': 'Thinking Machines',
      'score': 1408,
      'ci': 9.2,
      'votes': 5150,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.3-Codex',
      'org': 'OpenAI',
      'score': 1407,
      'ci': 13.7,
      'votes': 2628,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5 397B A17B',
      'org': 'Qwen',
      'score': 1400,
      'ci': 5.2,
      'votes': 20742,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2.7',
      'org': 'MiniMax',
      'score': 1398,
      'ci': 5.8,
      'votes': 15612,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.4 Mini',
      'org': 'OpenAI',
      'score': 1398,
      'ci': 6.6,
      'votes': 11747,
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
      'votes': 13144,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Opus 4.1',
      'org': 'Anthropic',
      'score': 1391,
      'ci': 10.8,
      'votes': 6877,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2.5',
      'org': 'MiniMax',
      'score': 1386,
      'ci': 8.4,
      'votes': 7584,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemma 4 31B',
      'org': 'Google',
      'score': 1371,
      'ci': 6,
      'votes': 16421,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Solar Pro 4',
      'org': 'Upstage',
      'score': 1369,
      'ci': 10.5,
      'votes': 4443,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V3.2',
      'org': 'DeepSeek',
      'score': 1362,
      'ci': 9.2,
      'votes': 6870,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-122B-A10B',
      'org': 'Qwen',
      'score': 1361,
      'ci': 7.7,
      'votes': 8193,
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
      'score': 1359,
      'ci': 17,
      'votes': 1484,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Grok 4.3',
      'org': 'xAI',
      'score': 1358,
      'ci': 6.3,
      'votes': 14586,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3.5-27B',
      'org': 'Qwen',
      'score': 1358,
      'ci': 8.1,
      'votes': 7733,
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
      'votes': 6658,
      'src': 'llmbenchmark'
    },
    {
      'name': 'GPT-5.1-Codex',
      'org': 'OpenAI',
      'score': 1338,
      'ci': 11.6,
      'votes': 4964,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Claude Haiku 4.5',
      'org': 'Anthropic',
      'score': 1330,
      'ci': 5,
      'votes': 28637,
      'src': 'llmbenchmark'
    },
    {
      'name': 'MiniMax M2',
      'org': 'MiniMax',
      'score': 1299,
      'ci': 11,
      'votes': 6655,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Qwen3 Coder 480B A35B',
      'org': 'Qwen',
      'score': 1275,
      'ci': 7.9,
      'votes': 12623,
      'src': 'llmbenchmark'
    },
    {
      'name': 'DeepSeek V3.2 Exp',
      'org': 'DeepSeek',
      'score': 1272,
      'ci': 13.6,
      'votes': 3935,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Mistral Medium 3.5',
      'org': 'Mistral AI',
      'score': 1263,
      'ci': 14.9,
      'votes': 2267,
      'src': 'llmbenchmark'
    },
    {
      'name': 'Gemini 3.1 Flash Lite Preview',
      'org': 'Google',
      'score': 1256,
      'ci': 6.9,
      'votes': 14209,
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
      'votes': 2704,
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
