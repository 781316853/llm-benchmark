// 数据源:LMArena Code Arena | WebDev(前端 Web 开发权威竞技场,Elo 评分)
// 官方榜:https://arena.ai/leaderboard/code(Cloudflare 防护,直连 403)
// 官方数据集:https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset · config=webdev · split=latest · category=overall
// 主抓源(2026-12-24 起):官方数据集 webdev/latest parquet;ModelScope / Hugging Face / hf-mirror 三源并行,按 leaderboard_publish_date 选最新批次
// 批次:数据集批次 2026-12-23(官方 webdev/latest,category=overall)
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
  'updated': '2026-12-23',
  'datasetUpdated': '2026-12-23',
  'version': 'overall',
  'metric': 'Elo score',
  'desc': 'LMArena Code Arena 前端竞技场:社区匿名盲测投票,衡量模型生成可交互 Web 应用的能力,Elo 评分(0-2000 区间)。',
  'stats': {
    'models': 177
  },
  'models': [
    {
      'name': 'GPT-6.3 Astra (Max)',
      'org': 'openai',
      'score': 1938.4,
      'ci': 18.16,
      'votes': 2226,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5.6 (High)',
      'org': 'anthropic',
      'score': 1852.91,
      'ci': 20.67,
      'votes': 1374,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5.5 (Max)',
      'org': 'anthropic',
      'score': 1819.51,
      'ci': 9.41,
      'votes': 6724,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Fable 5.2 (xHigh)',
      'org': 'anthropic',
      'score': 1815.09,
      'ci': 11.82,
      'votes': 3696,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K3.2 Flash (Max)',
      'org': 'moonshot',
      'score': 1779.79,
      'ci': 18.72,
      'votes': 1421,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.2 Astra (Max)',
      'org': 'openai',
      'score': 1779.37,
      'ci': 10.49,
      'votes': 4516,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 5.5 (xHigh)',
      'org': 'anthropic',
      'score': 1770.91,
      'ci': 8.15,
      'votes': 8872,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6 Astra (Max)',
      'org': 'openai',
      'score': 1765.93,
      'ci': 7.43,
      'votes': 11357,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Neon (xHigh)',
      'org': 'google',
      'score': 1761.69,
      'ci': 9.49,
      'votes': 5166,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Carbon (High)',
      'org': 'google',
      'score': 1758.41,
      'ci': 9.57,
      'votes': 5538,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini Helium (xHigh)',
      'org': 'google',
      'score': 1755.93,
      'ci': 13.79,
      'votes': 3114,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.2 Sol (Max)',
      'org': 'openai',
      'score': 1755.63,
      'ci': 10.36,
      'votes': 4559,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.1 Sol (Max)',
      'org': 'openai',
      'score': 1750.07,
      'ci': 8.16,
      'votes': 8429,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Fable 5.1 (Max)',
      'org': 'anthropic',
      'score': 1742.27,
      'ci': 7.01,
      'votes': 12397,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MAI-Code-2.1',
      'org': 'microsoft-ai',
      'score': 1741.6,
      'ci': 19.54,
      'votes': 1089,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen4-Max (xHigh)',
      'org': 'alibaba',
      'score': 1735.85,
      'ci': 11.54,
      'votes': 3251,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M4',
      'org': 'minimax',
      'score': 1731.68,
      'ci': 11.83,
      'votes': 3070,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Wonder Full (Max)',
      'org': 'meta',
      'score': 1722.24,
      'ci': 14.5,
      'votes': 2021,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 5.5 (High)',
      'org': 'anthropic',
      'score': 1709.95,
      'ci': 7.21,
      'votes': 10997,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4.1-Flash-20261214 (Max)',
      'org': 'deepseek',
      'score': 1700.85,
      'ci': 10.35,
      'votes': 5538,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Hydrogen (xHigh)',
      'org': 'google',
      'score': 1696.67,
      'ci': 9.7,
      'votes': 4712,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.1 Terra (Max)',
      'org': 'openai',
      'score': 1693.89,
      'ci': 8.21,
      'votes': 7547,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5 (Max)',
      'org': 'anthropic',
      'score': 1691.88,
      'ci': 6.1,
      'votes': 19297,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.4 (Max)',
      'org': 'zai',
      'score': 1691.74,
      'ci': 10.31,
      'votes': 3872,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Argon (High)',
      'org': 'google',
      'score': 1684.13,
      'ci': 7.96,
      'votes': 7960,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K3.1 Pro (Max)',
      'org': 'moonshot',
      'score': 1681.56,
      'ci': 7.92,
      'votes': 8149,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6 Sol (Max)',
      'org': 'openai',
      'score': 1673.77,
      'ci': 7.17,
      'votes': 10368,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Seed-2.2-turbo',
      'org': 'bytedance',
      'score': 1671.2,
      'ci': 14.26,
      'votes': 1905,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-Max',
      'org': 'alibaba',
      'score': 1670.69,
      'ci': 12.16,
      'votes': 3334,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-Max (0902)',
      'org': 'alibaba',
      'score': 1667.25,
      'ci': 5.02,
      'votes': 35485,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K3 (Max)',
      'org': 'moonshot',
      'score': 1659.45,
      'ci': 5.37,
      'votes': 25287,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4.1-Flash-20261017 (Max)',
      'org': 'deepseek',
      'score': 1656.85,
      'ci': 5.54,
      'votes': 25621,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral 5 Flash (max)',
      'org': 'mistral',
      'score': 1656.69,
      'ci': 14.19,
      'votes': 2290,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5 (High)',
      'org': 'anthropic',
      'score': 1656.67,
      'ci': 5.24,
      'votes': 26490,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Ember 1.1 (Max)',
      'org': 'meta',
      'score': 1652.46,
      'ci': 11.11,
      'votes': 3378,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4',
      'org': 'tencent',
      'score': 1651.94,
      'ci': 8.61,
      'votes': 6232,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.3 (Max)',
      'org': 'meta',
      'score': 1650.91,
      'ci': 6.19,
      'votes': 15806,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Wonder (Max)',
      'org': 'meta',
      'score': 1644.13,
      'ci': 7.53,
      'votes': 9007,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.7 (xHigh)',
      'org': 'xai',
      'score': 1640.74,
      'ci': 6.93,
      'votes': 11396,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling 2 Small',
      'org': 'thinky',
      'score': 1638.66,
      'ci': 17.56,
      'votes': 1224,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.6-Flash',
      'org': 'xiaomi',
      'score': 1635.68,
      'ci': 6.86,
      'votes': 11915,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4 preview',
      'org': 'tencent',
      'score': 1630.98,
      'ci': 9.83,
      'votes': 4527,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-Flash-Next',
      'org': 'alibaba',
      'score': 1627.6,
      'ci': 6.44,
      'votes': 14337,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Fable 5 (High)',
      'org': 'anthropic',
      'score': 1625.4,
      'ci': 5.98,
      'votes': 16693,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.6-Pro',
      'org': 'xiaomi',
      'score': 1624.64,
      'ci': 6.59,
      'votes': 13389,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.3 (Max)',
      'org': 'zai',
      'score': 1619.96,
      'ci': 6.15,
      'votes': 16099,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.6 (High)',
      'org': 'xai',
      'score': 1618.77,
      'ci': 6.92,
      'votes': 11965,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Ernie 5.5 Flash Preview',
      'org': 'baidu',
      'score': 1616.98,
      'ci': 16.97,
      'votes': 1345,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.3 (xHigh)',
      'org': 'meta',
      'score': 1616.85,
      'ci': 6.22,
      'votes': 15193,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.6 Sol (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1615.42,
      'ci': 5.72,
      'votes': 18619,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Ergo',
      'org': 'amazon',
      'score': 1614.08,
      'ci': 12.44,
      'votes': 2549,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.3-Flash',
      'org': 'zai',
      'score': 1612.31,
      'ci': 5.68,
      'votes': 27635,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.2 (Max)',
      'org': 'zai',
      'score': 1608.1,
      'ci': 5.88,
      'votes': 17701,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral 5 Nano (max)',
      'org': 'mistral',
      'score': 1607.05,
      'ci': 14.17,
      'votes': 2320,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'U2 Flash',
      'org': 'unisound',
      'score': 1603.59,
      'ci': 16.53,
      'votes': 1475,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Haiku 5.5 (High)',
      'org': 'anthropic',
      'score': 1594.84,
      'ci': 6.5,
      'votes': 13828,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-27B',
      'org': 'alibaba',
      'score': 1590.53,
      'ci': 5.76,
      'votes': 23192,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.7 Flash (High)',
      'org': 'google',
      'score': 1589.45,
      'ci': 6.46,
      'votes': 14328,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.8 Flash (High)',
      'org': 'google',
      'score': 1585.21,
      'ci': 5.99,
      'votes': 17487,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Ember 1.0 (Max)',
      'org': 'meta',
      'score': 1583.96,
      'ci': 5.76,
      'votes': 20570,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Flash (High)',
      'org': 'deepseek',
      'score': 1582.01,
      'ci': 9.43,
      'votes': 4775,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Pro (High, 20260813)',
      'org': 'deepseek',
      'score': 1581.68,
      'ci': 9.54,
      'votes': 4570,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M3.1-Flash',
      'org': 'minimax',
      'score': 1581.61,
      'ci': 7.78,
      'votes': 8233,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Step 5 Preview (High)',
      'org': 'stepfun',
      'score': 1581.25,
      'ci': 7.32,
      'votes': 9906,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6 Luna (Max)',
      'org': 'openai',
      'score': 1580.69,
      'ci': 5.35,
      'votes': 37163,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4 Flash',
      'org': 'tencent',
      'score': 1577.83,
      'ci': 10.55,
      'votes': 3986,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral Large 4',
      'org': 'mistral',
      'score': 1571.51,
      'ci': 9.7,
      'votes': 5011,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen4-35B-A3B',
      'org': 'alibaba',
      'score': 1563.57,
      'ci': 18.95,
      'votes': 1056,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling 2 Mini',
      'org': 'thinky',
      'score': 1559.37,
      'ci': 11.02,
      'votes': 3626,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.7 (High)',
      'org': 'anthropic',
      'score': 1557.46,
      'ci': 5.81,
      'votes': 17439,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.7',
      'org': 'anthropic',
      'score': 1555.76,
      'ci': 5.67,
      'votes': 17773,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.8 (High)',
      'org': 'anthropic',
      'score': 1555.62,
      'ci': 5.81,
      'votes': 17806,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.5',
      'org': 'xai',
      'score': 1552.83,
      'ci': 6.73,
      'votes': 10662,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.6 (High)',
      'org': 'anthropic',
      'score': 1546.47,
      'ci': 5.54,
      'votes': 18897,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.1',
      'org': 'meta',
      'score': 1541.19,
      'ci': 7.7,
      'votes': 7734,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 5 (High)',
      'org': 'anthropic',
      'score': 1540.13,
      'ci': 5.81,
      'votes': 16529,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.6 Flash (High)',
      'org': 'google',
      'score': 1538.17,
      'ci': 7.6,
      'votes': 8401,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.8',
      'org': 'anthropic',
      'score': 1536.76,
      'ci': 5.73,
      'votes': 16752,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.6',
      'org': 'anthropic',
      'score': 1536.68,
      'ci': 5.41,
      'votes': 20238,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.2 (xHigh)',
      'org': 'meta',
      'score': 1533.45,
      'ci': 13.84,
      'votes': 2097,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 4.6',
      'org': 'anthropic',
      'score': 1522.14,
      'ci': 5.23,
      'votes': 22398,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.6 Terra (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1520.92,
      'ci': 6.08,
      'votes': 15203,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark Open (Max)',
      'org': 'meta',
      'score': 1520.92,
      'ci': 13.06,
      'votes': 2399,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.6 Luna (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1519.72,
      'ci': 6.47,
      'votes': 12042,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Seed2.1 Pro Preview',
      'org': 'bytedance',
      'score': 1517.57,
      'ci': 5.26,
      'votes': 20380,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.7-Max (20260517)',
      'org': 'alibaba',
      'score': 1516.32,
      'ci': 7.43,
      'votes': 8674,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.5 (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1512.36,
      'ci': 6.02,
      'votes': 15273,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.1',
      'org': 'zai',
      'score': 1508.77,
      'ci': 6.84,
      'votes': 10439,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.6',
      'org': 'moonshot',
      'score': 1508.6,
      'ci': 7.3,
      'votes': 9948,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy3',
      'org': 'tencent',
      'score': 1507.61,
      'ci': 7.48,
      'votes': 8153,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.5 Flash (High)',
      'org': 'google',
      'score': 1499.49,
      'ci': 7.34,
      'votes': 9063,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.5 (High, 32K, 20251101)',
      'org': 'anthropic',
      'score': 1494.22,
      'ci': 8.4,
      'votes': 10926,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.5 Flash (Medium)',
      'org': 'google',
      'score': 1490.68,
      'ci': 6.71,
      'votes': 11791,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.5 (High, Codex Harness)',
      'org': 'openai',
      'score': 1487.79,
      'ci': 5.97,
      'votes': 17485,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Spark-X2.6',
      'org': 'synlan',
      'score': 1486.61,
      'ci': 19.21,
      'votes': 1161,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M3',
      'org': 'minimax',
      'score': 1484.16,
      'ci': 5.42,
      'votes': 20736,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.6-Max-Preview',
      'org': 'alibaba',
      'score': 1481.49,
      'ci': 12.58,
      'votes': 2673,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.5-Pro',
      'org': 'xiaomi',
      'score': 1479.56,
      'ci': 5.27,
      'votes': 21784,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.7 Code',
      'org': 'moonshot',
      'score': 1474.85,
      'ci': 9.49,
      'votes': 4843,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.5 (20251101)',
      'org': 'anthropic',
      'score': 1468.56,
      'ci': 7.33,
      'votes': 13270,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Pro Preview (High)',
      'org': 'deepseek',
      'score': 1463.64,
      'ci': 6.38,
      'votes': 12857,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.6-Plus',
      'org': 'alibaba',
      'score': 1462.38,
      'ci': 5.64,
      'votes': 18130,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4 (High, Codex Harness)',
      'org': 'openai',
      'score': 1461.56,
      'ci': 18.98,
      'votes': 1328,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.5 (Codex Harness)',
      'org': 'openai',
      'score': 1455.99,
      'ci': 5.94,
      'votes': 15448,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Pro',
      'org': 'deepseek',
      'score': 1448.61,
      'ci': 6.39,
      'votes': 13675,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.1 Pro Preview',
      'org': 'google',
      'score': 1446.61,
      'ci': 5.14,
      'votes': 23682,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4 (Medium, Codex Harness)',
      'org': 'openai',
      'score': 1441.84,
      'ci': 18.49,
      'votes': 1350,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3 Pro',
      'org': 'google',
      'score': 1441.48,
      'ci': 8.56,
      'votes': 13918,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3 Flash',
      'org': 'google',
      'score': 1440.3,
      'ci': 8.72,
      'votes': 10757,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.5',
      'org': 'xiaomi',
      'score': 1438.17,
      'ci': 6.09,
      'votes': 14488,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Beam 1.0 501B A23B',
      'org': 'reflection',
      'score': 1437.82,
      'ci': 13.75,
      'votes': 2445,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.5 (Thinking)',
      'org': 'moonshot',
      'score': 1436.4,
      'ci': 5.3,
      'votes': 19664,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-4.7',
      'org': 'zai',
      'score': 1435.69,
      'ci': 12.08,
      'votes': 3970,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.5 Flash-Lite',
      'org': 'google',
      'score': 1435.27,
      'ci': 41.26,
      'votes': 230,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5',
      'org': 'zai',
      'score': 1434.97,
      'ci': 8.23,
      'votes': 7406,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2-Pro',
      'org': 'xiaomi',
      'score': 1434.62,
      'ci': 8.23,
      'votes': 7140,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Flash Preview (High)',
      'org': 'deepseek',
      'score': 1430.88,
      'ci': 7.02,
      'votes': 9905,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.2',
      'org': 'openai',
      'score': 1419.11,
      'ci': 22.78,
      'votes': 1071,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5 (Medium)',
      'org': 'openai',
      'score': 1417.57,
      'ci': 15.6,
      'votes': 3073,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling',
      'org': 'thinky',
      'score': 1414.58,
      'ci': 5.97,
      'votes': 16913,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling-Small',
      'org': 'thinky',
      'score': 1407.42,
      'ci': 9.2,
      'votes': 5161,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'NVIDIA-Nemotron-3.5-Super-VL-120B-A12B (NVFP4)',
      'org': 'nvidia',
      'score': 1407.12,
      'ci': 8.94,
      'votes': 8525,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.3-Codex (Codex Harness)',
      'org': 'openai',
      'score': 1406.36,
      'ci': 13.73,
      'votes': 2621,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.5 (Instant)',
      'org': 'moonshot',
      'score': 1405.36,
      'ci': 12.16,
      'votes': 3229,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-397B-A17B',
      'org': 'alibaba',
      'score': 1400.29,
      'ci': 5.21,
      'votes': 20688,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2.7',
      'org': 'minimax',
      'score': 1398.34,
      'ci': 5.87,
      'votes': 15586,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4',
      'org': 'openai',
      'score': 1398.32,
      'ci': 9.89,
      'votes': 4585,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4 mini (High)',
      'org': 'openai',
      'score': 1398.04,
      'ci': 6.61,
      'votes': 11720,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1 (Medium)',
      'org': 'openai',
      'score': 1397.44,
      'ci': 11.63,
      'votes': 4874,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 4.5 (High, 32K, 20250929)',
      'org': 'anthropic',
      'score': 1393.54,
      'ci': 7.84,
      'votes': 13116,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.1 (20250805)',
      'org': 'anthropic',
      'score': 1390.99,
      'ci': 10.84,
      'votes': 6859,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2.5',
      'org': 'minimax',
      'score': 1386.22,
      'ci': 8.43,
      'votes': 7540,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 4.5 (20250929)',
      'org': 'anthropic',
      'score': 1384.86,
      'ci': 7.41,
      'votes': 15544,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3 Flash (Minimal)',
      'org': 'google',
      'score': 1384.84,
      'ci': 5.33,
      'votes': 21835,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2.1 Preview',
      'org': 'minimax',
      'score': 1384.05,
      'ci': 9.64,
      'votes': 7576,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.20 Beta (Reasoning, 0309)',
      'org': 'xai',
      'score': 1376.55,
      'ci': 6.15,
      'votes': 15164,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.3-Codex (Codex Harness)',
      'org': 'openai',
      'score': 1371.37,
      'ci': 11.4,
      'votes': 3619,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemma 4 31B',
      'org': 'google',
      'score': 1371.07,
      'ci': 5.99,
      'votes': 16386,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Solar Pro 4',
      'org': 'upstage',
      'score': 1369.82,
      'ci': 10.52,
      'votes': 4436,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V3.2 (Thinking)',
      'org': 'deepseek',
      'score': 1362.34,
      'ci': 9.19,
      'votes': 6843,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-122B-A10B',
      'org': 'alibaba',
      'score': 1360.47,
      'ci': 7.73,
      'votes': 8164,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy3 preview',
      'org': 'tencent',
      'score': 1357.94,
      'ci': 17.5,
      'votes': 1419,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-27B',
      'org': 'alibaba',
      'score': 1357.76,
      'ci': 8.11,
      'votes': 7707,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.3',
      'org': 'xai',
      'score': 1357.52,
      'ci': 6.3,
      'votes': 14572,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemma 4 26B A4B',
      'org': 'google',
      'score': 1357.43,
      'ci': 17.03,
      'votes': 1481,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Glimmer',
      'org': 'meta',
      'score': 1351.91,
      'ci': 15.76,
      'votes': 1615,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Laguna M.1',
      'org': 'poolside',
      'score': 1349.86,
      'ci': 9.37,
      'votes': 5263,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1',
      'org': 'openai',
      'score': 1342.71,
      'ci': 8.62,
      'votes': 10590,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-4.6',
      'org': 'zai',
      'score': 1341.72,
      'ci': 10.91,
      'votes': 6703,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.2-Codex',
      'org': 'openai',
      'score': 1339.18,
      'ci': 9.04,
      'votes': 6639,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1-Codex',
      'org': 'openai',
      'score': 1338.17,
      'ci': 11.7,
      'votes': 4955,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2-Flash (Non-Thinking)',
      'org': 'xiaomi',
      'score': 1332.33,
      'ci': 9.86,
      'votes': 5615,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Haiku 4.5 (20251001)',
      'org': 'anthropic',
      'score': 1330.09,
      'ci': 5.05,
      'votes': 28560,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V3.2',
      'org': 'deepseek',
      'score': 1325.87,
      'ci': 8.07,
      'votes': 9272,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2 Thinking Turbo',
      'org': 'moonshot',
      'score': 1322.12,
      'ci': 7.58,
      'votes': 12954,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Laguna XS.2',
      'org': 'poolside',
      'score': 1303.76,
      'ci': 10.78,
      'votes': 4121,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2',
      'org': 'minimax',
      'score': 1298.76,
      'ci': 11.03,
      'votes': 6635,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2-Flash (Thinking)',
      'org': 'xiaomi',
      'score': 1291.28,
      'ci': 16.53,
      'votes': 1662,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3-Coder-480B-A35B-Instruct',
      'org': 'alibaba',
      'score': 1274.42,
      'ci': 7.93,
      'votes': 12586,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V3.2-Exp',
      'org': 'deepseek',
      'score': 1271.72,
      'ci': 13.65,
      'votes': 3927,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral Medium 3.5',
      'org': 'mistral',
      'score': 1263.47,
      'ci': 14.96,
      'votes': 2253,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'KAT-Coder-Pro V1',
      'org': 'kwaikat',
      'score': 1256.72,
      'ci': 19.59,
      'votes': 1493,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.1 Flash-Lite Preview',
      'org': 'google',
      'score': 1256.35,
      'ci': 6.93,
      'votes': 14174,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-35B-A3B',
      'org': 'alibaba',
      'score': 1252.64,
      'ci': 17.51,
      'votes': 1607,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1-Codex-Mini',
      'org': 'openai',
      'score': 1243.89,
      'ci': 22.28,
      'votes': 1134,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-Flash',
      'org': 'alibaba',
      'score': 1242.43,
      'ci': 19.7,
      'votes': 1319,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.1 Fast (Reasoning)',
      'org': 'xai',
      'score': 1241.53,
      'ci': 11.22,
      'votes': 5433,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Trinity Large Thinking',
      'org': 'arcee-ai',
      'score': 1236.44,
      'ci': 20.13,
      'votes': 1340,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral Large 3',
      'org': 'mistral',
      'score': 1233.73,
      'ci': 26.06,
      'votes': 814,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 2.5 Pro',
      'org': 'google',
      'score': 1226.96,
      'ci': 15.91,
      'votes': 2699,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.1 (Thinking)',
      'org': 'xai',
      'score': 1216.43,
      'ci': 24.98,
      'votes': 954,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Devstral 2',
      'org': 'mistral',
      'score': 1194.72,
      'ci': 20.89,
      'votes': 1172,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Granite 4.1 8B',
      'org': 'ibm',
      'score': 1191.83,
      'ci': 18.6,
      'votes': 1744,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mercury 2',
      'org': 'inception-ai',
      'score': 1168.93,
      'ci': 24.9,
      'votes': 935,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok Code Fast 1',
      'org': 'xai',
      'score': 1165.99,
      'ci': 28.34,
      'votes': 776,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4 Fast (Reasoning)',
      'org': 'xai',
      'score': 1158.62,
      'ci': 27.47,
      'votes': 740,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Devstral Medium (2507)',
      'org': 'mistral',
      'score': 1073.8,
      'ci': 30.57,
      'votes': 833,
      'src': 'lmarena-webdev'
    }
  ]
};
