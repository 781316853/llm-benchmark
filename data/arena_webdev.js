// 数据源:LMArena Code Arena | WebDev(前端 Web 开发权威竞技场,Elo 评分)
// 官方榜:https://arena.ai/leaderboard/code(Cloudflare 防护,直连 403)
// 官方数据集:https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset · config=webdev · split=latest · category=overall
// 主抓源(2026-12-24 起):官方数据集 webdev/latest parquet;ModelScope / Hugging Face / hf-mirror 三源并行,按 leaderboard_publish_date 选最新批次
// 批次:数据集批次 2026-12-28(官方 webdev/latest,category=overall)
// 回退源:https://llmbenchmark.ai/benchmarks/lmarena-webdev(仅自家 catalog,覆盖不全) → https://m.aitntnews.com/arena/code/(停在 2026-11-14),仅官方数据集三镜像全部失败时兜底,不混排
// 说明:旧主源 llmbenchmark.ai 2026-12-24 自述 catalog 内仅 126 个模型有 WebDev 成绩,官方 overall 子集为 177 行;
//      故改为官方为主。补充:Arena 官方公告转录的 ANNOUNCED 种子仅补缺,同名条目收录后按 seedKey 自动去重。
// 字段说明:name=官方原始名(含 effort 档位);org=厂商;score=Elo 得分(保留 2 位小数);ci=±95% 半置信区间;votes=投票数
// 用途:总览页「第三方实测」组基准之一,计入综合分与命中数;前端按 canonical 取最高分归入。
window.ARENA_WEBDEV = {
  'source': 'Code Arena WebDev (LMArena)',
  'officialUrl': 'https://arena.ai/leaderboard/code',
  'datasetUrl': 'https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset',
  'url': 'https://modelscope.cn/api/v1/datasets/lmarena-ai/leaderboard-dataset/resolve/master/webdev/latest-00000-of-00001.parquet',
  'fallbackUrl': 'https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/resolve/main/webdev/latest-00000-of-00001.parquet',
  'mirrorUrl': 'https://hf-mirror.com/datasets/lmarena-ai/leaderboard-dataset/resolve/main/webdev/latest-00000-of-00001.parquet',
  'updated': '2026-12-28',
  'datasetUpdated': '2026-12-28',
  'version': 'overall',
  'metric': 'Elo score',
  'desc': 'LMArena Code Arena 前端竞技场:社区匿名盲测投票,衡量模型生成可交互 Web 应用的能力,Elo 评分(0-2000 区间)。',
  'stats': {
    'models': 179
  },
  'models': [
    {
      'name': 'GPT-6.3 Astra (Max)',
      'org': 'openai',
      'score': 1936.1,
      'ci': 17.98,
      'votes': 2265,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5.6 (High)',
      'org': 'anthropic',
      'score': 1861.22,
      'ci': 17.38,
      'votes': 2070,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5.5 (Max)',
      'org': 'anthropic',
      'score': 1820.5,
      'ci': 9.19,
      'votes': 7073,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Fable 5.2 (xHigh)',
      'org': 'anthropic',
      'score': 1815.86,
      'ci': 11.38,
      'votes': 4026,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.2 Astra (Max)',
      'org': 'openai',
      'score': 1778.41,
      'ci': 10.42,
      'votes': 4558,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K3.2 Flash (Max)',
      'org': 'moonshot',
      'score': 1773.37,
      'ci': 13.13,
      'votes': 3204,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 5.5 (xHigh)',
      'org': 'anthropic',
      'score': 1769.57,
      'ci': 8.01,
      'votes': 9210,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6 Astra (Max)',
      'org': 'openai',
      'score': 1765.77,
      'ci': 7.44,
      'votes': 11313,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Neon (xHigh)',
      'org': 'google',
      'score': 1760.75,
      'ci': 9.21,
      'votes': 5562,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Carbon (High)',
      'org': 'google',
      'score': 1758.66,
      'ci': 9.31,
      'votes': 5910,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.2 Sol (Max)',
      'org': 'openai',
      'score': 1756.16,
      'ci': 10.35,
      'votes': 4577,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini Helium (xHigh)',
      'org': 'google',
      'score': 1754.52,
      'ci': 13.81,
      'votes': 3092,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.1 Sol (Max)',
      'org': 'openai',
      'score': 1749.98,
      'ci': 8.05,
      'votes': 8703,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Fable 5.1 (Max)',
      'org': 'anthropic',
      'score': 1740.86,
      'ci': 6.9,
      'votes': 12741,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MAI-Code-2.1',
      'org': 'microsoft-ai',
      'score': 1740.14,
      'ci': 16.91,
      'votes': 1477,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen4-Max (xHigh)',
      'org': 'alibaba',
      'score': 1734.94,
      'ci': 11.08,
      'votes': 3586,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M4',
      'org': 'minimax',
      'score': 1734.76,
      'ci': 11.29,
      'votes': 3445,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Wonder Full (Max)',
      'org': 'meta',
      'score': 1721.96,
      'ci': 14.54,
      'votes': 2015,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 5.5 (High)',
      'org': 'anthropic',
      'score': 1710.38,
      'ci': 7.09,
      'votes': 11358,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Hydrogen (xHigh)',
      'org': 'google',
      'score': 1697.15,
      'ci': 9.41,
      'votes': 5102,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4.1-Flash-20261214 (Max)',
      'org': 'deepseek',
      'score': 1694.49,
      'ci': 8.09,
      'votes': 9552,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.4 (Max)',
      'org': 'zai',
      'score': 1694.15,
      'ci': 9.91,
      'votes': 4326,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.1 Terra (Max)',
      'org': 'openai',
      'score': 1693.85,
      'ci': 8.22,
      'votes': 7520,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5 (Max)',
      'org': 'anthropic',
      'score': 1691.95,
      'ci': 6.1,
      'votes': 19221,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Argon (High)',
      'org': 'google',
      'score': 1684.09,
      'ci': 7.98,
      'votes': 7923,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K3.1 Pro (Max)',
      'org': 'moonshot',
      'score': 1682.67,
      'ci': 7.78,
      'votes': 8486,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6 Sol (Max)',
      'org': 'openai',
      'score': 1673.86,
      'ci': 7.18,
      'votes': 10318,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Seed-2.2-turbo',
      'org': 'bytedance',
      'score': 1670.73,
      'ci': 13.15,
      'votes': 2304,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-Max',
      'org': 'alibaba',
      'score': 1670.69,
      'ci': 12.16,
      'votes': 3327,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-Max (0902)',
      'org': 'alibaba',
      'score': 1668.04,
      'ci': 4.96,
      'votes': 36874,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K3 (Max)',
      'org': 'moonshot',
      'score': 1658.45,
      'ci': 5.31,
      'votes': 25669,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral 5 Flash (max)',
      'org': 'mistral',
      'score': 1657.89,
      'ci': 13.2,
      'votes': 2735,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4.1-Flash-20261017 (Max)',
      'org': 'deepseek',
      'score': 1657.28,
      'ci': 5.53,
      'votes': 25560,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5 (High)',
      'org': 'anthropic',
      'score': 1656.72,
      'ci': 5.25,
      'votes': 26369,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Ember 1.1 (Max)',
      'org': 'meta',
      'score': 1655.21,
      'ci': 10.52,
      'votes': 3850,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.3 (Max)',
      'org': 'meta',
      'score': 1652.21,
      'ci': 6.15,
      'votes': 16173,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4',
      'org': 'tencent',
      'score': 1651.34,
      'ci': 8.38,
      'votes': 6600,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Wonder (Max)',
      'org': 'meta',
      'score': 1642.29,
      'ci': 7.4,
      'votes': 9452,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.7 (xHigh)',
      'org': 'xai',
      'score': 1641.38,
      'ci': 6.86,
      'votes': 11704,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling 2 Small',
      'org': 'thinky',
      'score': 1639.48,
      'ci': 17.64,
      'votes': 1215,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.6-Flash',
      'org': 'xiaomi',
      'score': 1635.65,
      'ci': 6.82,
      'votes': 12000,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4.1 Flash (High)',
      'org': 'tencent',
      'score': 1632.15,
      'ci': 14.1,
      'votes': 2254,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4 preview',
      'org': 'tencent',
      'score': 1630.7,
      'ci': 9.83,
      'votes': 4511,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-Flash-Next',
      'org': 'alibaba',
      'score': 1627.88,
      'ci': 6.36,
      'votes': 14713,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.6-Pro',
      'org': 'xiaomi',
      'score': 1626.65,
      'ci': 6.55,
      'votes': 13668,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Fable 5 (High)',
      'org': 'anthropic',
      'score': 1625.35,
      'ci': 5.99,
      'votes': 16652,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.3 (Max)',
      'org': 'zai',
      'score': 1620.22,
      'ci': 6.08,
      'votes': 16461,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.6 (High)',
      'org': 'xai',
      'score': 1618.72,
      'ci': 6.93,
      'votes': 11928,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Ernie 5.5 Flash Preview',
      'org': 'baidu',
      'score': 1617.57,
      'ci': 17.02,
      'votes': 1341,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.3 (xHigh)',
      'org': 'meta',
      'score': 1616.65,
      'ci': 6.15,
      'votes': 15596,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.6 Sol (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1615.61,
      'ci': 5.72,
      'votes': 18543,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Ergo',
      'org': 'amazon',
      'score': 1612.34,
      'ci': 11.7,
      'votes': 2965,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.3-Flash',
      'org': 'zai',
      'score': 1612.19,
      'ci': 5.59,
      'votes': 28325,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.2 (Max)',
      'org': 'zai',
      'score': 1608.2,
      'ci': 5.89,
      'votes': 17633,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral 5 Nano (max)',
      'org': 'mistral',
      'score': 1604.92,
      'ci': 13.22,
      'votes': 2808,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'U2 Flash',
      'org': 'unisound',
      'score': 1604.29,
      'ci': 16.54,
      'votes': 1473,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Haiku 5.5 (High)',
      'org': 'anthropic',
      'score': 1593.3,
      'ci': 6.25,
      'votes': 15478,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-27B',
      'org': 'alibaba',
      'score': 1590.8,
      'ci': 5.77,
      'votes': 23091,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Glimmer 1.5 (xhigh)',
      'org': 'meta',
      'score': 1589.64,
      'ci': 15.83,
      'votes': 1847,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.7 Flash (High)',
      'org': 'google',
      'score': 1589.41,
      'ci': 6.46,
      'votes': 14272,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.8 Flash (High)',
      'org': 'google',
      'score': 1585.06,
      'ci': 5.93,
      'votes': 17884,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4 Flash',
      'org': 'tencent',
      'score': 1583.8,
      'ci': 10.15,
      'votes': 4421,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Step 5 Preview (High)',
      'org': 'stepfun',
      'score': 1582.25,
      'ci': 7.29,
      'votes': 10046,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Flash (High)',
      'org': 'deepseek',
      'score': 1581.93,
      'ci': 9.43,
      'votes': 4769,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M3.1-Flash',
      'org': 'minimax',
      'score': 1581.83,
      'ci': 7.65,
      'votes': 8612,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Pro (High, 20260813)',
      'org': 'deepseek',
      'score': 1581.8,
      'ci': 9.56,
      'votes': 4550,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6 Luna (Max)',
      'org': 'openai',
      'score': 1580.95,
      'ci': 5.35,
      'votes': 37005,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Ember 1.0 (Max)',
      'org': 'meta',
      'score': 1580.95,
      'ci': 5.37,
      'votes': 26397,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral Large 4',
      'org': 'mistral',
      'score': 1574.71,
      'ci': 9.37,
      'votes': 5417,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen4-35B-A3B',
      'org': 'alibaba',
      'score': 1564.33,
      'ci': 18.95,
      'votes': 1054,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling 2 Mini',
      'org': 'thinky',
      'score': 1560.81,
      'ci': 10.48,
      'votes': 4078,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.7 (High)',
      'org': 'anthropic',
      'score': 1557.67,
      'ci': 5.82,
      'votes': 17375,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.8 (High)',
      'org': 'anthropic',
      'score': 1555.88,
      'ci': 5.81,
      'votes': 17743,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.7',
      'org': 'anthropic',
      'score': 1555.58,
      'ci': 5.68,
      'votes': 17706,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.5',
      'org': 'xai',
      'score': 1552.77,
      'ci': 6.74,
      'votes': 10635,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.6 (High)',
      'org': 'anthropic',
      'score': 1546.67,
      'ci': 5.55,
      'votes': 18838,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.1',
      'org': 'meta',
      'score': 1541.37,
      'ci': 7.72,
      'votes': 7710,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 5 (High)',
      'org': 'anthropic',
      'score': 1540.23,
      'ci': 5.81,
      'votes': 16467,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.6 Flash (High)',
      'org': 'google',
      'score': 1537.83,
      'ci': 7.62,
      'votes': 8378,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.8',
      'org': 'anthropic',
      'score': 1536.79,
      'ci': 5.74,
      'votes': 16712,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.6',
      'org': 'anthropic',
      'score': 1536.61,
      'ci': 5.42,
      'votes': 20174,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.2 (xHigh)',
      'org': 'meta',
      'score': 1533.71,
      'ci': 13.86,
      'votes': 2094,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 4.6',
      'org': 'anthropic',
      'score': 1522.33,
      'ci': 5.23,
      'votes': 22336,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark Open (Max)',
      'org': 'meta',
      'score': 1521.89,
      'ci': 12.64,
      'votes': 2566,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.6 Terra (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1520.91,
      'ci': 6.09,
      'votes': 15125,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.6 Luna (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1519.81,
      'ci': 6.47,
      'votes': 12006,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Seed2.1 Pro Preview',
      'org': 'bytedance',
      'score': 1517.3,
      'ci': 5.22,
      'votes': 20706,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.7-Max (20260517)',
      'org': 'alibaba',
      'score': 1516.27,
      'ci': 7.43,
      'votes': 8665,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.5 (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1512.64,
      'ci': 6.03,
      'votes': 15216,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.1',
      'org': 'zai',
      'score': 1508.96,
      'ci': 6.85,
      'votes': 10410,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.6',
      'org': 'moonshot',
      'score': 1508.74,
      'ci': 7.3,
      'votes': 9932,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy3',
      'org': 'tencent',
      'score': 1508.37,
      'ci': 7.34,
      'votes': 8418,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.5 Flash (High)',
      'org': 'google',
      'score': 1499.62,
      'ci': 7.35,
      'votes': 9034,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.5 (High, 32K, 20251101)',
      'org': 'anthropic',
      'score': 1494.16,
      'ci': 8.4,
      'votes': 10918,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.5 Flash (Medium)',
      'org': 'google',
      'score': 1490.6,
      'ci': 6.72,
      'votes': 11748,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.5 (High, Codex Harness)',
      'org': 'openai',
      'score': 1487.77,
      'ci': 5.97,
      'votes': 17419,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Spark-X2.6',
      'org': 'synlan',
      'score': 1486.32,
      'ci': 19.28,
      'votes': 1157,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M3',
      'org': 'minimax',
      'score': 1484.37,
      'ci': 5.42,
      'votes': 20702,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.6-Max-Preview',
      'org': 'alibaba',
      'score': 1481.45,
      'ci': 12.59,
      'votes': 2669,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.5-Pro',
      'org': 'xiaomi',
      'score': 1479.23,
      'ci': 5.27,
      'votes': 21742,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.7 Code',
      'org': 'moonshot',
      'score': 1474.79,
      'ci': 9.49,
      'votes': 4832,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.5 (20251101)',
      'org': 'anthropic',
      'score': 1468.81,
      'ci': 7.34,
      'votes': 13257,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Pro Preview (High)',
      'org': 'deepseek',
      'score': 1463.63,
      'ci': 6.38,
      'votes': 12832,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.6-Plus',
      'org': 'alibaba',
      'score': 1462.52,
      'ci': 5.64,
      'votes': 18113,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4 (High, Codex Harness)',
      'org': 'openai',
      'score': 1461.96,
      'ci': 19.01,
      'votes': 1327,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.5 (Codex Harness)',
      'org': 'openai',
      'score': 1455.88,
      'ci': 5.95,
      'votes': 15386,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Pro',
      'org': 'deepseek',
      'score': 1448.8,
      'ci': 6.39,
      'votes': 13657,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.1 Pro Preview',
      'org': 'google',
      'score': 1446.69,
      'ci': 5.14,
      'votes': 23632,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4 (Medium, Codex Harness)',
      'org': 'openai',
      'score': 1442.38,
      'ci': 18.52,
      'votes': 1348,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3 Pro',
      'org': 'google',
      'score': 1441.58,
      'ci': 8.56,
      'votes': 13903,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3 Flash',
      'org': 'google',
      'score': 1440.6,
      'ci': 8.73,
      'votes': 10746,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Beam 1.0 501B A23B',
      'org': 'reflection',
      'score': 1438.54,
      'ci': 13.74,
      'votes': 2437,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.5',
      'org': 'xiaomi',
      'score': 1438.35,
      'ci': 6.09,
      'votes': 14458,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.5 (Thinking)',
      'org': 'moonshot',
      'score': 1436.42,
      'ci': 5.3,
      'votes': 19645,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-4.7',
      'org': 'zai',
      'score': 1435.92,
      'ci': 12.1,
      'votes': 3964,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.5 Flash-Lite',
      'org': 'google',
      'score': 1435.29,
      'ci': 41.26,
      'votes': 230,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5',
      'org': 'zai',
      'score': 1435.01,
      'ci': 8.24,
      'votes': 7398,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2-Pro',
      'org': 'xiaomi',
      'score': 1434.69,
      'ci': 8.24,
      'votes': 7133,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Flash Preview (High)',
      'org': 'deepseek',
      'score': 1430.8,
      'ci': 7.03,
      'votes': 9896,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.2',
      'org': 'openai',
      'score': 1419.25,
      'ci': 22.78,
      'votes': 1071,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5 (Medium)',
      'org': 'openai',
      'score': 1417.67,
      'ci': 15.6,
      'votes': 3073,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling',
      'org': 'thinky',
      'score': 1414.66,
      'ci': 5.98,
      'votes': 16869,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'NVIDIA-Nemotron-3.5-Super-VL-120B-A12B (NVFP4)',
      'org': 'nvidia',
      'score': 1408.86,
      'ci': 8.79,
      'votes': 8900,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling-Small',
      'org': 'thinky',
      'score': 1407.68,
      'ci': 9.21,
      'votes': 5147,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.3-Codex (Codex Harness)',
      'org': 'openai',
      'score': 1406.24,
      'ci': 13.73,
      'votes': 2620,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.5 (Instant)',
      'org': 'moonshot',
      'score': 1405.62,
      'ci': 12.16,
      'votes': 3231,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-397B-A17B',
      'org': 'alibaba',
      'score': 1400.25,
      'ci': 5.21,
      'votes': 20632,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4',
      'org': 'openai',
      'score': 1398.58,
      'ci': 9.91,
      'votes': 4555,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2.7',
      'org': 'minimax',
      'score': 1398.56,
      'ci': 5.87,
      'votes': 15566,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4 mini (High)',
      'org': 'openai',
      'score': 1398.06,
      'ci': 6.62,
      'votes': 11683,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1 (Medium)',
      'org': 'openai',
      'score': 1397.64,
      'ci': 11.65,
      'votes': 4868,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 4.5 (High, 32K, 20250929)',
      'org': 'anthropic',
      'score': 1393.65,
      'ci': 7.84,
      'votes': 13108,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.1 (20250805)',
      'org': 'anthropic',
      'score': 1391.26,
      'ci': 10.85,
      'votes': 6854,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2.5',
      'org': 'minimax',
      'score': 1386.21,
      'ci': 8.43,
      'votes': 7546,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3 Flash (Minimal)',
      'org': 'google',
      'score': 1384.87,
      'ci': 5.33,
      'votes': 21775,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 4.5 (20250929)',
      'org': 'anthropic',
      'score': 1384.85,
      'ci': 7.42,
      'votes': 15538,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2.1 Preview',
      'org': 'minimax',
      'score': 1384.03,
      'ci': 9.65,
      'votes': 7567,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.20 Beta (Reasoning, 0309)',
      'org': 'xai',
      'score': 1376.63,
      'ci': 6.16,
      'votes': 15123,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.3-Codex (Codex Harness)',
      'org': 'openai',
      'score': 1371.26,
      'ci': 11.42,
      'votes': 3612,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemma 4 31B',
      'org': 'google',
      'score': 1370.85,
      'ci': 5.99,
      'votes': 16357,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Solar Pro 4',
      'org': 'upstage',
      'score': 1370.06,
      'ci': 10.53,
      'votes': 4422,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V3.2 (Thinking)',
      'org': 'deepseek',
      'score': 1362.79,
      'ci': 9.19,
      'votes': 6838,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-122B-A10B',
      'org': 'alibaba',
      'score': 1360.5,
      'ci': 7.74,
      'votes': 8153,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-27B',
      'org': 'alibaba',
      'score': 1357.95,
      'ci': 8.12,
      'votes': 7684,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy3 preview',
      'org': 'tencent',
      'score': 1357.89,
      'ci': 17.5,
      'votes': 1419,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.3',
      'org': 'xai',
      'score': 1357.39,
      'ci': 6.31,
      'votes': 14524,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemma 4 26B A4B',
      'org': 'google',
      'score': 1356.92,
      'ci': 17.04,
      'votes': 1481,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Glimmer',
      'org': 'meta',
      'score': 1352,
      'ci': 15.78,
      'votes': 1612,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Laguna M.1',
      'org': 'poolside',
      'score': 1350,
      'ci': 9.4,
      'votes': 5244,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1',
      'org': 'openai',
      'score': 1342.84,
      'ci': 8.62,
      'votes': 10586,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-4.6',
      'org': 'zai',
      'score': 1341.85,
      'ci': 10.92,
      'votes': 6696,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.2-Codex',
      'org': 'openai',
      'score': 1339.24,
      'ci': 9.04,
      'votes': 6639,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1-Codex',
      'org': 'openai',
      'score': 1338.59,
      'ci': 11.71,
      'votes': 4948,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2-Flash (Non-Thinking)',
      'org': 'xiaomi',
      'score': 1332.53,
      'ci': 9.87,
      'votes': 5607,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Haiku 4.5 (20251001)',
      'org': 'anthropic',
      'score': 1330.13,
      'ci': 5.05,
      'votes': 28513,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V3.2',
      'org': 'deepseek',
      'score': 1326,
      'ci': 8.08,
      'votes': 9265,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2 Thinking Turbo',
      'org': 'moonshot',
      'score': 1322.34,
      'ci': 7.58,
      'votes': 12943,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Laguna XS.2',
      'org': 'poolside',
      'score': 1303.43,
      'ci': 10.84,
      'votes': 4097,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2',
      'org': 'minimax',
      'score': 1298.8,
      'ci': 11.05,
      'votes': 6624,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2-Flash (Thinking)',
      'org': 'xiaomi',
      'score': 1291.33,
      'ci': 16.54,
      'votes': 1660,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3-Coder-480B-A35B-Instruct',
      'org': 'alibaba',
      'score': 1274.79,
      'ci': 7.93,
      'votes': 12577,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V3.2-Exp',
      'org': 'deepseek',
      'score': 1271.77,
      'ci': 13.66,
      'votes': 3926,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral Medium 3.5',
      'org': 'mistral',
      'score': 1263.01,
      'ci': 15.02,
      'votes': 2244,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'KAT-Coder-Pro V1',
      'org': 'kwaikat',
      'score': 1256.91,
      'ci': 19.61,
      'votes': 1492,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.1 Flash-Lite Preview',
      'org': 'google',
      'score': 1256.03,
      'ci': 6.94,
      'votes': 14145,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-35B-A3B',
      'org': 'alibaba',
      'score': 1252.71,
      'ci': 17.51,
      'votes': 1607,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1-Codex-Mini',
      'org': 'openai',
      'score': 1244.04,
      'ci': 22.29,
      'votes': 1134,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-Flash',
      'org': 'alibaba',
      'score': 1242.51,
      'ci': 19.7,
      'votes': 1319,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.1 Fast (Reasoning)',
      'org': 'xai',
      'score': 1241.61,
      'ci': 11.23,
      'votes': 5430,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Trinity Large Thinking',
      'org': 'arcee-ai',
      'score': 1236.79,
      'ci': 20.13,
      'votes': 1339,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral Large 3',
      'org': 'mistral',
      'score': 1233.93,
      'ci': 26.06,
      'votes': 814,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 2.5 Pro',
      'org': 'google',
      'score': 1227,
      'ci': 15.91,
      'votes': 2699,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.1 (Thinking)',
      'org': 'xai',
      'score': 1216.57,
      'ci': 24.99,
      'votes': 954,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Devstral 2',
      'org': 'mistral',
      'score': 1195.8,
      'ci': 20.88,
      'votes': 1172,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Granite 4.1 8B',
      'org': 'ibm',
      'score': 1192.16,
      'ci': 18.6,
      'votes': 1742,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mercury 2',
      'org': 'inception-ai',
      'score': 1169.24,
      'ci': 24.91,
      'votes': 934,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok Code Fast 1',
      'org': 'xai',
      'score': 1166,
      'ci': 28.35,
      'votes': 776,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4 Fast (Reasoning)',
      'org': 'xai',
      'score': 1158.19,
      'ci': 27.53,
      'votes': 739,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Devstral Medium (2507)',
      'org': 'mistral',
      'score': 1072.13,
      'ci': 30.62,
      'votes': 832,
      'src': 'lmarena-webdev'
    }
  ]
};
