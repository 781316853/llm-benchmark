// 数据源:LMArena Code Arena | WebDev(前端 Web 开发权威竞技场,Elo 评分)
// 官方榜:https://arena.ai/leaderboard/code(Cloudflare 防护,直连 403)
// 官方数据集:https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset · config=webdev · split=latest · category=overall
// 主抓源(2026-12-24 起):官方数据集 webdev/latest parquet;ModelScope / Hugging Face / hf-mirror 三源并行,按 leaderboard_publish_date 选最新批次
// 批次:数据集批次 2026-12-29(官方 webdev/latest,category=overall)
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
  'updated': '2026-12-29',
  'datasetUpdated': '2026-12-29',
  'version': 'overall',
  'metric': 'Elo score',
  'desc': 'LMArena Code Arena 前端竞技场:社区匿名盲测投票,衡量模型生成可交互 Web 应用的能力,Elo 评分(0-2000 区间)。',
  'stats': {
    'models': 180
  },
  'models': [
    {
      'name': 'GPT-6.3 Astra (Max)',
      'org': 'openai',
      'score': 1932.92,
      'ci': 17.89,
      'votes': 2279,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5.6 (Max)',
      'org': 'anthropic',
      'score': 1913.78,
      'ci': 20.32,
      'votes': 1844,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5.6 (High)',
      'org': 'anthropic',
      'score': 1862.21,
      'ci': 17.06,
      'votes': 2170,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5.5 (Max)',
      'org': 'anthropic',
      'score': 1820.81,
      'ci': 9.16,
      'votes': 7148,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Fable 5.2 (xHigh)',
      'org': 'anthropic',
      'score': 1815.71,
      'ci': 11.3,
      'votes': 4090,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.2 Astra (Max)',
      'org': 'openai',
      'score': 1778.39,
      'ci': 10.41,
      'votes': 4575,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K3.2 Flash (Max)',
      'org': 'moonshot',
      'score': 1771.52,
      'ci': 12.62,
      'votes': 3545,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 5.5 (xHigh)',
      'org': 'anthropic',
      'score': 1769.35,
      'ci': 7.96,
      'votes': 9305,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6 Astra (Max)',
      'org': 'openai',
      'score': 1765.82,
      'ci': 7.44,
      'votes': 11328,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Neon (xHigh)',
      'org': 'google',
      'score': 1759.85,
      'ci': 9.15,
      'votes': 5624,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Carbon (High)',
      'org': 'google',
      'score': 1757.88,
      'ci': 9.24,
      'votes': 6001,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.2 Sol (Max)',
      'org': 'openai',
      'score': 1756.04,
      'ci': 10.33,
      'votes': 4585,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini Helium (xHigh)',
      'org': 'google',
      'score': 1754.36,
      'ci': 13.8,
      'votes': 3089,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.1 Sol (Max)',
      'org': 'openai',
      'score': 1750.23,
      'ci': 8.02,
      'votes': 8788,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MAI-Code-2.1',
      'org': 'microsoft-ai',
      'score': 1742.01,
      'ci': 16.6,
      'votes': 1562,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Fable 5.1 (Max)',
      'org': 'anthropic',
      'score': 1740.18,
      'ci': 6.88,
      'votes': 12821,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M4',
      'org': 'minimax',
      'score': 1734.62,
      'ci': 11.18,
      'votes': 3522,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen4-Max (xHigh)',
      'org': 'alibaba',
      'score': 1733.66,
      'ci': 11,
      'votes': 3648,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Wonder Full (Max)',
      'org': 'meta',
      'score': 1721.6,
      'ci': 14.49,
      'votes': 2021,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 5.5 (High)',
      'org': 'anthropic',
      'score': 1710.14,
      'ci': 7.06,
      'votes': 11469,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Hydrogen (xHigh)',
      'org': 'google',
      'score': 1698.01,
      'ci': 9.35,
      'votes': 5189,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4.1-Flash-20261214 (Max)',
      'org': 'deepseek',
      'score': 1695.49,
      'ci': 7.78,
      'votes': 10372,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6.1 Terra (Max)',
      'org': 'openai',
      'score': 1694.04,
      'ci': 8.22,
      'votes': 7530,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.4 (Max)',
      'org': 'zai',
      'score': 1693.29,
      'ci': 9.83,
      'votes': 4406,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5 (Max)',
      'org': 'anthropic',
      'score': 1691.75,
      'ci': 6.09,
      'votes': 19255,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 4 Argon (High)',
      'org': 'google',
      'score': 1684.07,
      'ci': 7.97,
      'votes': 7938,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K3.1 Pro (Max)',
      'org': 'moonshot',
      'score': 1681.78,
      'ci': 7.74,
      'votes': 8588,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6 Sol (Max)',
      'org': 'openai',
      'score': 1673.95,
      'ci': 7.18,
      'votes': 10323,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Seed-2.2-turbo',
      'org': 'bytedance',
      'score': 1671.43,
      'ci': 12.95,
      'votes': 2399,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-Max',
      'org': 'alibaba',
      'score': 1670.47,
      'ci': 12.16,
      'votes': 3328,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-Max (0902)',
      'org': 'alibaba',
      'score': 1668.08,
      'ci': 4.94,
      'votes': 37247,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K3 (Max)',
      'org': 'moonshot',
      'score': 1658.71,
      'ci': 5.3,
      'votes': 25762,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4.1-Flash-20261017 (Max)',
      'org': 'deepseek',
      'score': 1657.02,
      'ci': 5.53,
      'votes': 25545,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 5 (High)',
      'org': 'anthropic',
      'score': 1656.74,
      'ci': 5.25,
      'votes': 26412,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral 5 Flash (max)',
      'org': 'mistral',
      'score': 1655.94,
      'ci': 13.04,
      'votes': 2829,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Ember 1.1 (Max)',
      'org': 'meta',
      'score': 1655.69,
      'ci': 10.41,
      'votes': 3944,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.3 (Max)',
      'org': 'meta',
      'score': 1651.66,
      'ci': 6.14,
      'votes': 16284,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4',
      'org': 'tencent',
      'score': 1651.31,
      'ci': 8.34,
      'votes': 6670,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Wonder (Max)',
      'org': 'meta',
      'score': 1642.41,
      'ci': 7.36,
      'votes': 9564,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.7 (xHigh)',
      'org': 'xai',
      'score': 1641.16,
      'ci': 6.84,
      'votes': 11776,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling 2 Small',
      'org': 'thinky',
      'score': 1639.5,
      'ci': 17.62,
      'votes': 1220,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.6-Flash',
      'org': 'xiaomi',
      'score': 1635.46,
      'ci': 6.81,
      'votes': 12010,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4.1 Flash (High)',
      'org': 'tencent',
      'score': 1632.3,
      'ci': 14.11,
      'votes': 2253,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4 preview',
      'org': 'tencent',
      'score': 1630.55,
      'ci': 9.83,
      'votes': 4512,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-Flash-Next',
      'org': 'alibaba',
      'score': 1627.97,
      'ci': 6.35,
      'votes': 14822,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.6-Pro',
      'org': 'xiaomi',
      'score': 1626.86,
      'ci': 6.55,
      'votes': 13669,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Fable 5 (High)',
      'org': 'anthropic',
      'score': 1625.5,
      'ci': 5.98,
      'votes': 16669,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.3 (Max)',
      'org': 'zai',
      'score': 1619.92,
      'ci': 6.05,
      'votes': 16608,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.6 (High)',
      'org': 'xai',
      'score': 1618.51,
      'ci': 6.92,
      'votes': 11942,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Ernie 5.5 Flash Preview',
      'org': 'baidu',
      'score': 1618.02,
      'ci': 17.06,
      'votes': 1336,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.3 (xHigh)',
      'org': 'meta',
      'score': 1616.43,
      'ci': 6.13,
      'votes': 15707,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.6 Sol (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1615.46,
      'ci': 5.72,
      'votes': 18575,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Ergo',
      'org': 'amazon',
      'score': 1612.98,
      'ci': 11.53,
      'votes': 3057,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.3-Flash',
      'org': 'zai',
      'score': 1612.05,
      'ci': 5.57,
      'votes': 28517,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.2 (Max)',
      'org': 'zai',
      'score': 1608.12,
      'ci': 5.88,
      'votes': 17663,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral 5 Nano (max)',
      'org': 'mistral',
      'score': 1606.65,
      'ci': 13.05,
      'votes': 2911,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'U2 Flash',
      'org': 'unisound',
      'score': 1603.66,
      'ci': 16.53,
      'votes': 1476,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Haiku 5.5 (High)',
      'org': 'anthropic',
      'score': 1593.28,
      'ci': 6.2,
      'votes': 15818,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.8-27B',
      'org': 'alibaba',
      'score': 1590.74,
      'ci': 5.76,
      'votes': 23105,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.7 Flash (High)',
      'org': 'google',
      'score': 1589.31,
      'ci': 6.46,
      'votes': 14304,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Glimmer 1.5 (xhigh)',
      'org': 'meta',
      'score': 1589.1,
      'ci': 15.55,
      'votes': 1934,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.8 Flash (High)',
      'org': 'google',
      'score': 1585.25,
      'ci': 5.91,
      'votes': 17993,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy4 Flash',
      'org': 'tencent',
      'score': 1584.78,
      'ci': 10.1,
      'votes': 4467,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Step 5 Preview (High)',
      'org': 'stepfun',
      'score': 1582.67,
      'ci': 7.29,
      'votes': 10064,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Pro (High, 20260813)',
      'org': 'deepseek',
      'score': 1581.88,
      'ci': 9.56,
      'votes': 4551,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Flash (High)',
      'org': 'deepseek',
      'score': 1581.86,
      'ci': 9.44,
      'votes': 4767,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M3.1-Flash',
      'org': 'minimax',
      'score': 1581.82,
      'ci': 7.62,
      'votes': 8688,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Ember 1.0 (Max)',
      'org': 'meta',
      'score': 1581.45,
      'ci': 5.28,
      'votes': 27614,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-6 Luna (Max)',
      'org': 'openai',
      'score': 1580.71,
      'ci': 5.35,
      'votes': 37079,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral Large 4',
      'org': 'mistral',
      'score': 1574.45,
      'ci': 9.31,
      'votes': 5512,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen4-35B-A3B',
      'org': 'alibaba',
      'score': 1563.57,
      'ci': 18.98,
      'votes': 1051,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling 2 Mini',
      'org': 'thinky',
      'score': 1561.29,
      'ci': 10.41,
      'votes': 4164,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.7 (High)',
      'org': 'anthropic',
      'score': 1557.54,
      'ci': 5.82,
      'votes': 17397,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.7',
      'org': 'anthropic',
      'score': 1555.76,
      'ci': 5.68,
      'votes': 17724,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.8 (High)',
      'org': 'anthropic',
      'score': 1555.71,
      'ci': 5.81,
      'votes': 17774,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.5',
      'org': 'xai',
      'score': 1552.71,
      'ci': 6.73,
      'votes': 10644,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.6 (High)',
      'org': 'anthropic',
      'score': 1546.87,
      'ci': 5.55,
      'votes': 18850,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.1',
      'org': 'meta',
      'score': 1541.33,
      'ci': 7.71,
      'votes': 7718,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 5 (High)',
      'org': 'anthropic',
      'score': 1540.27,
      'ci': 5.81,
      'votes': 16500,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.6 Flash (High)',
      'org': 'google',
      'score': 1537.89,
      'ci': 7.61,
      'votes': 8384,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.8',
      'org': 'anthropic',
      'score': 1536.72,
      'ci': 5.74,
      'votes': 16722,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.6',
      'org': 'anthropic',
      'score': 1536.71,
      'ci': 5.42,
      'votes': 20204,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark 1.2 (xHigh)',
      'org': 'meta',
      'score': 1533.48,
      'ci': 13.84,
      'votes': 2097,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 4.6',
      'org': 'anthropic',
      'score': 1522.3,
      'ci': 5.23,
      'votes': 22346,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.6 Terra (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1520.9,
      'ci': 6.08,
      'votes': 15152,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Spark Open (Max)',
      'org': 'meta',
      'score': 1520.14,
      'ci': 12.55,
      'votes': 2614,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.6 Luna (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1519.79,
      'ci': 6.47,
      'votes': 12018,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Seed2.1 Pro Preview',
      'org': 'bytedance',
      'score': 1517.55,
      'ci': 5.22,
      'votes': 20803,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.7-Max (20260517)',
      'org': 'alibaba',
      'score': 1516.19,
      'ci': 7.44,
      'votes': 8655,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.5 (xHigh, Codex Harness)',
      'org': 'openai',
      'score': 1512.61,
      'ci': 6.03,
      'votes': 15232,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5.1',
      'org': 'zai',
      'score': 1508.91,
      'ci': 6.85,
      'votes': 10416,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.6',
      'org': 'moonshot',
      'score': 1508.66,
      'ci': 7.3,
      'votes': 9926,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy3',
      'org': 'tencent',
      'score': 1508.32,
      'ci': 7.31,
      'votes': 8480,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.5 Flash (High)',
      'org': 'google',
      'score': 1499.62,
      'ci': 7.34,
      'votes': 9047,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.5 (High, 32K, 20251101)',
      'org': 'anthropic',
      'score': 1494.46,
      'ci': 8.4,
      'votes': 10922,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.5 Flash (Medium)',
      'org': 'google',
      'score': 1490.41,
      'ci': 6.72,
      'votes': 11769,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.5 (High, Codex Harness)',
      'org': 'openai',
      'score': 1487.67,
      'ci': 5.97,
      'votes': 17432,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Spark-X2.6',
      'org': 'synlan',
      'score': 1486.3,
      'ci': 19.21,
      'votes': 1161,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M3',
      'org': 'minimax',
      'score': 1484.35,
      'ci': 5.41,
      'votes': 20707,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.6-Max-Preview',
      'org': 'alibaba',
      'score': 1481.68,
      'ci': 12.6,
      'votes': 2661,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.5-Pro',
      'org': 'xiaomi',
      'score': 1479.21,
      'ci': 5.27,
      'votes': 21739,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.7 Code',
      'org': 'moonshot',
      'score': 1474.59,
      'ci': 9.49,
      'votes': 4830,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.5 (20251101)',
      'org': 'anthropic',
      'score': 1468.82,
      'ci': 7.34,
      'votes': 13262,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Pro Preview (High)',
      'org': 'deepseek',
      'score': 1463.68,
      'ci': 6.38,
      'votes': 12823,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.6-Plus',
      'org': 'alibaba',
      'score': 1462.31,
      'ci': 5.64,
      'votes': 18115,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4 (High, Codex Harness)',
      'org': 'openai',
      'score': 1462.02,
      'ci': 19.01,
      'votes': 1327,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.5 (Codex Harness)',
      'org': 'openai',
      'score': 1455.74,
      'ci': 5.95,
      'votes': 15399,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Pro',
      'org': 'deepseek',
      'score': 1449.02,
      'ci': 6.4,
      'votes': 13641,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.1 Pro Preview',
      'org': 'google',
      'score': 1446.67,
      'ci': 5.14,
      'votes': 23633,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4 (Medium, Codex Harness)',
      'org': 'openai',
      'score': 1442.45,
      'ci': 18.52,
      'votes': 1348,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3 Pro',
      'org': 'google',
      'score': 1441.58,
      'ci': 8.56,
      'votes': 13911,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3 Flash',
      'org': 'google',
      'score': 1440.42,
      'ci': 8.73,
      'votes': 10748,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Beam 1.0 501B A23B',
      'org': 'reflection',
      'score': 1438.47,
      'ci': 13.74,
      'votes': 2437,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2.5',
      'org': 'xiaomi',
      'score': 1438.28,
      'ci': 6.1,
      'votes': 14446,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.5 (Thinking)',
      'org': 'moonshot',
      'score': 1436.47,
      'ci': 5.3,
      'votes': 19638,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-4.7',
      'org': 'zai',
      'score': 1435.89,
      'ci': 12.09,
      'votes': 3970,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.5 Flash-Lite',
      'org': 'google',
      'score': 1435.25,
      'ci': 41.26,
      'votes': 230,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-5',
      'org': 'zai',
      'score': 1435.01,
      'ci': 8.24,
      'votes': 7400,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2-Pro',
      'org': 'xiaomi',
      'score': 1434.6,
      'ci': 8.24,
      'votes': 7131,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V4-Flash Preview (High)',
      'org': 'deepseek',
      'score': 1430.89,
      'ci': 7.03,
      'votes': 9885,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.2',
      'org': 'openai',
      'score': 1419.25,
      'ci': 22.79,
      'votes': 1071,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5 (Medium)',
      'org': 'openai',
      'score': 1417.68,
      'ci': 15.6,
      'votes': 3073,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling',
      'org': 'thinky',
      'score': 1414.64,
      'ci': 5.97,
      'votes': 16885,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'NVIDIA-Nemotron-3.5-Super-VL-120B-A12B (NVFP4)',
      'org': 'nvidia',
      'score': 1408.64,
      'ci': 8.77,
      'votes': 8991,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Inkling-Small',
      'org': 'thinky',
      'score': 1407.59,
      'ci': 9.2,
      'votes': 5154,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.3-Codex (Codex Harness)',
      'org': 'openai',
      'score': 1406.25,
      'ci': 13.73,
      'votes': 2621,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2.5 (Instant)',
      'org': 'moonshot',
      'score': 1405.49,
      'ci': 12.16,
      'votes': 3229,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-397B-A17B',
      'org': 'alibaba',
      'score': 1400.26,
      'ci': 5.21,
      'votes': 20641,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2.7',
      'org': 'minimax',
      'score': 1398.72,
      'ci': 5.87,
      'votes': 15561,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4',
      'org': 'openai',
      'score': 1398.56,
      'ci': 9.89,
      'votes': 4569,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.4 mini (High)',
      'org': 'openai',
      'score': 1398.05,
      'ci': 6.62,
      'votes': 11697,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1 (Medium)',
      'org': 'openai',
      'score': 1397.66,
      'ci': 11.64,
      'votes': 4870,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 4.5 (High, 32K, 20250929)',
      'org': 'anthropic',
      'score': 1393.59,
      'ci': 7.84,
      'votes': 13110,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Opus 4.1 (20250805)',
      'org': 'anthropic',
      'score': 1390.95,
      'ci': 10.84,
      'votes': 6857,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2.5',
      'org': 'minimax',
      'score': 1386.31,
      'ci': 8.43,
      'votes': 7539,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3 Flash (Minimal)',
      'org': 'google',
      'score': 1385.07,
      'ci': 5.33,
      'votes': 21794,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Sonnet 4.5 (20250929)',
      'org': 'anthropic',
      'score': 1384.98,
      'ci': 7.42,
      'votes': 15534,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2.1 Preview',
      'org': 'minimax',
      'score': 1384.12,
      'ci': 9.65,
      'votes': 7571,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.20 Beta (Reasoning, 0309)',
      'org': 'xai',
      'score': 1376.65,
      'ci': 6.16,
      'votes': 15143,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.3-Codex (Codex Harness)',
      'org': 'openai',
      'score': 1371.55,
      'ci': 11.41,
      'votes': 3617,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemma 4 31B',
      'org': 'google',
      'score': 1370.8,
      'ci': 5.99,
      'votes': 16353,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Solar Pro 4',
      'org': 'upstage',
      'score': 1370.09,
      'ci': 10.52,
      'votes': 4427,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V3.2 (Thinking)',
      'org': 'deepseek',
      'score': 1362.65,
      'ci': 9.19,
      'votes': 6838,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-122B-A10B',
      'org': 'alibaba',
      'score': 1360.58,
      'ci': 7.74,
      'votes': 8152,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Hy3 preview',
      'org': 'tencent',
      'score': 1358.48,
      'ci': 17.53,
      'votes': 1413,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-27B',
      'org': 'alibaba',
      'score': 1357.91,
      'ci': 8.12,
      'votes': 7686,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.3',
      'org': 'xai',
      'score': 1357.47,
      'ci': 6.31,
      'votes': 14526,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemma 4 26B A4B',
      'org': 'google',
      'score': 1356.93,
      'ci': 17.04,
      'votes': 1481,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Muse Glimmer',
      'org': 'meta',
      'score': 1351.84,
      'ci': 15.77,
      'votes': 1613,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Laguna M.1',
      'org': 'poolside',
      'score': 1349.93,
      'ci': 9.39,
      'votes': 5250,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1',
      'org': 'openai',
      'score': 1342.91,
      'ci': 8.63,
      'votes': 10586,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GLM-4.6',
      'org': 'zai',
      'score': 1341.84,
      'ci': 10.92,
      'votes': 6700,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.2-Codex',
      'org': 'openai',
      'score': 1339.45,
      'ci': 9.04,
      'votes': 6636,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1-Codex',
      'org': 'openai',
      'score': 1338.54,
      'ci': 11.7,
      'votes': 4950,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2-Flash (Non-Thinking)',
      'org': 'xiaomi',
      'score': 1332.61,
      'ci': 9.86,
      'votes': 5615,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Claude Haiku 4.5 (20251001)',
      'org': 'anthropic',
      'score': 1330.14,
      'ci': 5.05,
      'votes': 28530,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V3.2',
      'org': 'deepseek',
      'score': 1326.15,
      'ci': 8.08,
      'votes': 9267,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Kimi K2 Thinking Turbo',
      'org': 'moonshot',
      'score': 1322.29,
      'ci': 7.58,
      'votes': 12949,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Laguna XS.2',
      'org': 'poolside',
      'score': 1303.71,
      'ci': 10.8,
      'votes': 4111,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiniMax-M2',
      'org': 'minimax',
      'score': 1298.92,
      'ci': 11.04,
      'votes': 6628,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'MiMo-V2-Flash (Thinking)',
      'org': 'xiaomi',
      'score': 1291.37,
      'ci': 16.54,
      'votes': 1660,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3-Coder-480B-A35B-Instruct',
      'org': 'alibaba',
      'score': 1274.6,
      'ci': 7.93,
      'votes': 12583,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'DeepSeek-V3.2-Exp',
      'org': 'deepseek',
      'score': 1271.78,
      'ci': 13.66,
      'votes': 3926,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mistral Medium 3.5',
      'org': 'mistral',
      'score': 1262.92,
      'ci': 14.99,
      'votes': 2248,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'KAT-Coder-Pro V1',
      'org': 'kwaikat',
      'score': 1256.88,
      'ci': 19.61,
      'votes': 1492,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Gemini 3.1 Flash-Lite Preview',
      'org': 'google',
      'score': 1256.24,
      'ci': 6.94,
      'votes': 14150,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-35B-A3B',
      'org': 'alibaba',
      'score': 1252.75,
      'ci': 17.51,
      'votes': 1607,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'GPT-5.1-Codex-Mini',
      'org': 'openai',
      'score': 1244.03,
      'ci': 22.29,
      'votes': 1134,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Qwen3.5-Flash',
      'org': 'alibaba',
      'score': 1242.74,
      'ci': 19.71,
      'votes': 1318,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.1 Fast (Reasoning)',
      'org': 'xai',
      'score': 1241.55,
      'ci': 11.23,
      'votes': 5431,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Trinity Large Thinking',
      'org': 'arcee-ai',
      'score': 1236.83,
      'ci': 20.1,
      'votes': 1341,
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
      'score': 1227.31,
      'ci': 15.9,
      'votes': 2700,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok 4.1 (Thinking)',
      'org': 'xai',
      'score': 1216.55,
      'ci': 24.99,
      'votes': 954,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Devstral 2',
      'org': 'mistral',
      'score': 1195.84,
      'ci': 20.88,
      'votes': 1172,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Granite 4.1 8B',
      'org': 'ibm',
      'score': 1192.28,
      'ci': 18.67,
      'votes': 1731,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Mercury 2',
      'org': 'inception-ai',
      'score': 1169.08,
      'ci': 24.9,
      'votes': 935,
      'src': 'lmarena-webdev'
    },
    {
      'name': 'Grok Code Fast 1',
      'org': 'xai',
      'score': 1166.07,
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
      'score': 1073.25,
      'ci': 30.59,
      'votes': 834,
      'src': 'lmarena-webdev'
    }
  ]
};
