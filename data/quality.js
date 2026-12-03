// 数据质量报告(由 scripts/lib/quality-report.js 生成)
// 三维交叉验证:一致性(跨源分数标准差)/ 完整性(必填字段齐全率)/ 时效性(数据新鲜度)
// generatedAt=2026-12-03;overallScore 为各源完整性均权(0-1)
// 注:前端暂不展示,仅供抓取端记录与 CI 日志溯源。
window.QUALITY = {
  'generatedAt': '2026-12-03',
  'overallScore': 0.965,
  'sources': [
    {
      'id': 'aa_coding_agents',
      'name': 'AA Coding Agent Index v2.0',
      'status': 'error',
      'modelCount': 36,
      'updated': '2026-11-13',
      'ageDays': 20,
      'completeness': null,
      'fetchAttempts': 1,
      'errors': [
        '30 条配置中没有任何一条包含 v2.0 三项子基准'
      ]
    },
    {
      'id': 'aicodingdaily',
      'name': 'AI Coding Daily',
      'status': 'ok',
      'modelCount': 65,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'apex',
      'name': 'APEX-1',
      'status': 'ok',
      'modelCount': 83,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arc_agi_2',
      'name': 'ARC-AGI-2',
      'status': 'ok',
      'modelCount': 148,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'datalearner',
      'name': 'datalearner DeepSWE 榜',
      'status': 'ok',
      'modelCount': 30,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arcagi3',
      'name': 'ARC-AGI-3',
      'status': 'ok',
      'modelCount': 30,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arena_agent',
      'name': 'Agent Arena (LMArena)',
      'status': 'ok',
      'modelCount': 69,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arena_webdev',
      'name': 'Code Arena WebDev (LMArena)',
      'status': 'ok',
      'modelCount': 115,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arenaofbias',
      'name': '亿模亿样 模型效果对比',
      'status': 'ok',
      'modelCount': 97,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'automationbench',
      'name': 'AutomationBench',
      'status': 'ok',
      'modelCount': 75,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'bench_catalog',
      'name': 'BenchLeader 基准目录',
      'status': 'ok',
      'modelCount': 0,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': null,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'benchcad',
      'name': 'BenchCAD',
      'status': 'ok',
      'modelCount': 17,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 0.824,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'critpt',
      'name': 'CritPt',
      'status': 'ok',
      'modelCount': 222,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'cursorbench',
      'name': 'CursorBench',
      'status': 'ok',
      'modelCount': 12,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'deepswe_v11',
      'name': 'DeepSWE v1.1',
      'status': 'ok',
      'modelCount': 54,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'deepswe_v10',
      'name': 'DeepSWE v1.0',
      'status': 'ok',
      'modelCount': 35,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontiercode',
      'name': 'FrontierCode',
      'status': 'ok',
      'modelCount': 36,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontiercode_v11',
      'name': 'FrontierCode v1.1',
      'status': 'error',
      'modelCount': 45,
      'updated': '2026-11-30',
      'ageDays': 3,
      'completeness': null,
      'fetchAttempts': 1,
      'errors': [
        'HTTP 404 https://cognition.com/data/frontiercode-leaderboard/data.json'
      ]
    },
    {
      'id': 'frontiermath_v2',
      'name': 'FrontierMath v2',
      'status': 'ok',
      'modelCount': 76,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontierswe',
      'name': 'FrontierSWE',
      'status': 'ok',
      'modelCount': 28,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'gpqa_diamond',
      'name': 'GPQA Diamond',
      'status': 'ok',
      'modelCount': 268,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'hle',
      'name': 'Humanity\'s Last Exam',
      'status': 'ok',
      'modelCount': 296,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'hle_diamond',
      'name': 'HLE-Diamond',
      'status': 'ok',
      'modelCount': 105,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'lastexam',
      'name': 'Agents\' Last Exam v1.1',
      'status': 'ok',
      'modelCount': 39,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'lastexam_v10',
      'name': 'Agents\' Last Exam v1.0',
      'status': 'ok',
      'modelCount': 45,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'llm2014',
      'name': 'llm2014',
      'status': 'ok',
      'modelCount': 161,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 0,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'modeldial',
      'name': 'ModelDial 雷达',
      'status': 'ok',
      'modelCount': 56,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'nl2repo',
      'name': 'NL2Repo-Bench',
      'status': 'ok',
      'modelCount': 61,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'octathlon',
      'name': 'AI 十项全能',
      'status': 'ok',
      'modelCount': 28,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'osworld',
      'name': 'OSWorld 2.0',
      'status': 'ok',
      'modelCount': 77,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'programbench',
      'name': 'ProgramBench',
      'status': 'ok',
      'modelCount': 47,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbench',
      'name': 'Terminal-Bench',
      'status': 'ok',
      'modelCount': 109,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbench_v21',
      'name': 'Terminal-Bench 2.1',
      'status': 'ok',
      'modelCount': 82,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbench_v3',
      'name': 'Terminal-Bench 3.0',
      'status': 'ok',
      'modelCount': 12,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbscience',
      'name': 'Terminal-Bench-Science 0.1',
      'status': 'ok',
      'modelCount': 12,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_codemigration',
      'name': 'Code Migration',
      'status': 'ok',
      'modelCount': 79,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_vibe_code',
      'name': 'Vibe Code Bench v1.1',
      'status': 'ok',
      'modelCount': 134,
      'updated': '2026-12-03',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    }
  ],
  'consistency': [
    {
      'canonId': 'Solar Pro 4',
      'name': 'Solar Pro 4',
      'vendor': 'Upstage',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 89,
        'hle_diamond': 4.7
      },
      'mean': 46.9,
      'stddev': 42.15,
      'flag': 'alert'
    },
    {
      'canonId': 'Nemotron 3.5 Super VL 120B A12B',
      'name': 'Nemotron 3.5 Super VL 120B A12B',
      'vendor': 'NVIDIA',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 89.52,
        'hle_diamond': 8.8
      },
      'mean': 49.2,
      'stddev': 40.36,
      'flag': 'alert'
    },
    {
      'canonId': 'Nemotron 3 Ultra',
      'name': 'Nemotron 3 Ultra',
      'vendor': 'NVIDIA',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 87,
        'hle_diamond': 8.5
      },
      'mean': 47.8,
      'stddev': 39.25,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.6-35B-A3B',
      'name': 'Qwen3.6-35B-A3B',
      'vendor': 'Alibaba',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 84.85,
        'hle_diamond': 6.9
      },
      'mean': 45.9,
      'stddev': 38.97,
      'flag': 'alert'
    },
    {
      'canonId': 'Beam',
      'name': 'Beam 1.0 501B-A23B',
      'vendor': 'Reflection AI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 90.6,
        'hle_diamond': 12.8
      },
      'mean': 51.7,
      'stddev': 38.9,
      'flag': 'alert'
    },
    {
      'canonId': 'Ling-3.0-Flash',
      'name': 'Ling 3.0 Flash',
      'vendor': 'inclusionAI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 84.97,
        'hle_diamond': 7.2
      },
      'mean': 46.1,
      'stddev': 38.89,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling',
      'name': 'Inkling',
      'vendor': 'Thinking Machines',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 88.26,
        'hle_diamond': 10.6
      },
      'mean': 49.4,
      'stddev': 38.83,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling Small',
      'name': 'Inkling-Small',
      'vendor': 'Thinking Machines',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 89.5,
        'hle_diamond': 12.1
      },
      'mean': 50.8,
      'stddev': 38.7,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemma 4 31B',
      'name': 'Gemma 4 31B',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 84.3,
        'hle_diamond': 7.2
      },
      'mean': 45.8,
      'stddev': 38.55,
      'flag': 'alert'
    },
    {
      'canonId': 'A.X-K2',
      'name': 'A.X K2',
      'vendor': 'SK Telecom',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 85.6,
        'hle_diamond': 8.7
      },
      'mean': 47.2,
      'stddev': 38.45,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.5-9B',
      'name': 'Qwen3.5-9B',
      'vendor': '阿里巴巴',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 81.7,
        'hle_diamond': 4.8
      },
      'mean': 43.3,
      'stddev': 38.45,
      'flag': 'alert'
    },
    {
      'canonId': 'K-EXAONE 2.0',
      'name': 'K-EXAONE 2.0',
      'vendor': 'LG AI Research',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 82.2,
        'hle_diamond': 5.7
      },
      'mean': 44,
      'stddev': 38.25,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-OSS 120B',
      'name': 'GPT OSS 120B',
      'vendor': 'OpenAI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 80.1,
        'hle_diamond': 3.8
      },
      'mean': 41.9,
      'stddev': 38.15,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniMax-M2.7',
      'name': 'minimax-m2-7',
      'vendor': 'MiniMax',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v10': 0,
        'gpqa_diamond': 87,
        'lastexam_v10': 14.2
      },
      'mean': 33.7,
      'stddev': 38.11,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemma 4 26B A4B',
      'name': 'Gemma 4 26B A4B',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 82.3,
        'hle_diamond': 6.2
      },
      'mean': 44.3,
      'stddev': 38.05,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.5 397B A17B',
      'name': 'Qwen3.5-397B-A17B',
      'vendor': '阿里巴巴',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 88.4,
        'hle_diamond': 12.4
      },
      'mean': 50.4,
      'stddev': 38,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Glimmer',
      'name': 'Muse Glimmer-30B',
      'vendor': 'Meta',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 83.5,
        'hle_diamond': 9.1
      },
      'mean': 46.3,
      'stddev': 37.2,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.6-Plus',
      'name': 'qwen3-6-plus',
      'vendor': 'Alibaba',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v10': 3,
        'gpqa_diamond': 90.4,
        'lastexam_v10': 24.6
      },
      'mean': 39.3,
      'stddev': 37.17,
      'flag': 'alert'
    },
    {
      'canonId': 'Mercury 2.5',
      'name': 'Mercury 2.5',
      'vendor': 'Inception',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 79,
        'hle_diamond': 5.1
      },
      'mean': 42.1,
      'stddev': 36.95,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.8 2.4T A95B',
      'name': 'Qwen3.8-2.4T-A95B',
      'vendor': 'Alibaba',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 93.54,
        'hle_diamond': 20.1
      },
      'mean': 56.8,
      'stddev': 36.72,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.5 Flash Lite',
      'name': 'Gemini 3.5 Flash-Lite',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 83.33,
        'hle_diamond': 9.9
      },
      'mean': 46.6,
      'stddev': 36.72,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.1 Flash Lite',
      'name': 'Gemini 3.1 Flash-Lite',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 81.82,
        'hle_diamond': 9
      },
      'mean': 45.4,
      'stddev': 36.41,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling 2 Mini',
      'name': 'Inkling 2 Mini',
      'vendor': 'Thinking Machines',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 86.6,
        'hle_diamond': 15.2
      },
      'mean': 50.9,
      'stddev': 35.7,
      'flag': 'alert'
    },
    {
      'canonId': 'Trinity Large Thinking',
      'name': 'Trinity-Large-Thinking',
      'vendor': 'Arcee AI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 76.3,
        'hle_diamond': 6
      },
      'mean': 41.2,
      'stddev': 35.15,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.1 Pro Preview',
      'name': 'gemini-3-1-pro-preview',
      'vendor': 'Google',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 12,
        'deepswe_v10': 10,
        'gpqa_diamond': 94.3,
        'lastexam_v10': 32.7
      },
      'mean': 37.3,
      'stddev': 34.12,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.7-Plus',
      'name': 'Qwen3.7-Plus',
      'vendor': 'Alibaba',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 81.82,
        'hle_diamond': 13.9
      },
      'mean': 47.9,
      'stddev': 33.96,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-OSS 20B',
      'name': 'gpt-oss-20b',
      'vendor': 'OpenAI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 71.5,
        'hle_diamond': 4.8
      },
      'mean': 38.2,
      'stddev': 33.35,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniCPM5-2B',
      'name': 'MiniCPM5-2B',
      'vendor': 'OpenBMB',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 70.2,
        'hle_diamond': 3.8
      },
      'mean': 37,
      'stddev': 33.2,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.7-Max',
      'name': 'qwen3-7-max',
      'vendor': 'Alibaba',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v10': 18,
        'gpqa_diamond': 92.4,
        'lastexam_v10': 31.6
      },
      'mean': 47.3,
      'stddev': 32.35,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Spark Open',
      'name': 'Muse Spark Open',
      'vendor': 'Meta',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 89,
        'hle_diamond': 24.9
      },
      'mean': 57,
      'stddev': 32.05,
      'flag': 'alert'
    },
    {
      'canonId': 'Step 5 Preview',
      'name': 'Step 5 Preview',
      'vendor': 'StepFun',
      'sources': [
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'gpqa_diamond': 93.5,
        'lastexam_v10': 29.5
      },
      'mean': 61.5,
      'stddev': 32,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi-K2.6',
      'name': 'kimi-k2-6',
      'vendor': 'Moonshot',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v10': 24,
        'gpqa_diamond': 90.5,
        'lastexam_v10': 21.7
      },
      'mean': 45.4,
      'stddev': 31.9,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 4.6',
      'name': 'claude-opus-4-6',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond'
      ],
      'scores': {
        'deepswe_v10': 28,
        'gpqa_diamond': 91.31
      },
      'mean': 59.7,
      'stddev': 31.66,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.1 Pro',
      'name': 'Gemini 3.1 Pro',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 94.3,
        'hle_diamond': 31.4
      },
      'mean': 62.9,
      'stddev': 31.45,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 5.5',
      'name': 'Claude Sonnet 5.5',
      'vendor': 'Anthropic',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 95.58,
        'hle_diamond': 33.1
      },
      'mean': 64.3,
      'stddev': 31.24,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.8-27B',
      'name': 'Qwen3.8-27B',
      'vendor': 'Alibaba',
      'sources': [
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'gpqa_diamond': 89.2,
        'hle_diamond': 15.3,
        'lastexam_v10': 42.9
      },
      'mean': 49.1,
      'stddev': 30.49,
      'flag': 'alert'
    },
    {
      'canonId': 'Tencent Hy3',
      'name': 'Hy3',
      'vendor': 'Tencent',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'deepswe_v11': 28,
        'deepswe_v10': 28,
        'gpqa_diamond': 90.4,
        'hle_diamond': 11.6
      },
      'mean': 39.5,
      'stddev': 30.14,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.1',
      'name': 'glm-5-1',
      'vendor': 'zAI',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v10': 18,
        'gpqa_diamond': 86.2,
        'lastexam_v10': 28.1
      },
      'mean': 44.1,
      'stddev': 30.05,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.6',
      'name': 'grok-4-6',
      'vendor': 'xAI',
      'sources': [
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'deepswe_v11': 67,
        'gpqa_diamond': 94,
        'hle_diamond': 21.5
      },
      'mean': 60.8,
      'stddev': 29.92,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniMax-M3',
      'name': 'minimax-m3',
      'vendor': 'MiniMax',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'deepswe_v10': 20,
        'gpqa_diamond': 81.31,
        'hle_diamond': 16
      },
      'mean': 39.1,
      'stddev': 29.89,
      'flag': 'alert'
    },
    {
      'canonId': 'LFM3-1.7B',
      'name': 'LFM3-1.7B',
      'vendor': 'Liquid AI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 63.37,
        'hle_diamond': 3.8
      },
      'mean': 33.6,
      'stddev': 29.79,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.3-Flash',
      'name': 'glm-5-3-flash',
      'vendor': 'zAI',
      'sources': [
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 63,
        'gpqa_diamond': 90.15,
        'hle_diamond': 18.2,
        'lastexam_v10': 26.3
      },
      'mean': 49.4,
      'stddev': 28.95,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.5 Flash',
      'name': 'gemini-3-5-flash',
      'vendor': 'Google',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond'
      ],
      'scores': {
        'deepswe_v11': 36,
        'deepswe_v10': 28,
        'gpqa_diamond': 92.8
      },
      'mean': 52.3,
      'stddev': 28.85,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.7 Flash',
      'name': 'gemini-3-7-flash',
      'vendor': 'Google',
      'sources': [
        'deepswe_v11',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 65,
        'gpqa_diamond': 94.82,
        'lastexam_v10': 26.3
      },
      'mean': 62,
      'stddev': 28.05,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 4.6',
      'name': 'claude-sonnet-4-6',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond'
      ],
      'scores': {
        'deepswe_v11': 30,
        'deepswe_v10': 32,
        'gpqa_diamond': 89.9
      },
      'mean': 50.6,
      'stddev': 27.78,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4.1 Flash',
      'name': 'DeepSeek-V4.1-Flash',
      'vendor': 'DeepSeek',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 74.2,
        'deepswe_v11': 74.2,
        'gpqa_diamond': 90.9,
        'hle_diamond': 19.1,
        'lastexam_v10': 31.8
      },
      'mean': 58,
      'stddev': 27.59,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemma 4 E4B',
      'name': 'Gemma 4 E4B',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 58.6,
        'hle_diamond': 3.7
      },
      'mean': 31.2,
      'stddev': 27.45,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.8-Flash',
      'name': 'Qwen3.8-Flash',
      'vendor': 'Alibaba',
      'sources': [
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 58.7,
        'gpqa_diamond': 91.7,
        'hle_diamond': 16.3,
        'lastexam_v10': 51.2
      },
      'mean': 54.5,
      'stddev': 26.79,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4.1 Flash 1017',
      'name': 'DeepSeek-V4.1-Flash-1017',
      'vendor': 'DeepSeek',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 75.4,
        'deepswe_v11': 77,
        'gpqa_diamond': 90.9,
        'hle_diamond': 21.6,
        'lastexam_v10': 35.4
      },
      'mean': 60.1,
      'stddev': 26.69,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Spark 1.3',
      'name': 'Muse Spark 1.3',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 75.4,
        'gpqa_diamond': 94.14,
        'hle_diamond': 24.6,
        'lastexam_v10': 55.8
      },
      'mean': 62.5,
      'stddev': 25.73,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6 Sol',
      'name': 'GPT-6 Sol',
      'vendor': 'OpenAI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'gpqa_diamond': 94.32,
        'hle_diamond': 32.8,
        'lastexam_v10': 58.6
      },
      'mean': 61.9,
      'stddev': 25.22,
      'flag': 'alert'
    },
    {
      'canonId': 'MiMo-V2.6-Pro',
      'name': 'MiMo-V2.6-Pro',
      'vendor': 'Xiaomi',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 71.9,
        'deepswe_v11': 71.9,
        'hle_diamond': 15.2,
        'lastexam_v10': 31.6
      },
      'mean': 47.7,
      'stddev': 24.93,
      'flag': 'alert'
    },
    {
      'canonId': 'Tencent Hy4 Preview',
      'name': 'Hy4 preview',
      'vendor': 'Tencent',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 64.3,
        'deepswe_v10': 64.3,
        'gpqa_diamond': 92.3,
        'lastexam_v10': 22.8
      },
      'mean': 60.9,
      'stddev': 24.8,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4 Pro 0813',
      'name': 'DeepSeek V4 Pro 0813',
      'vendor': 'DeepSeek',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 63,
        'deepswe_v10': 35.35,
        'gpqa_diamond': 81,
        'hle_diamond': 13.4,
        'lastexam_v10': 27.6
      },
      'mean': 44.1,
      'stddev': 24.54,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.8-Max',
      'name': 'qwen3-8-max',
      'vendor': 'Alibaba',
      'sources': [
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 57,
        'gpqa_diamond': 92.6,
        'hle_diamond': 24,
        'lastexam_v10': 52.5
      },
      'mean': 56.5,
      'stddev': 24.37,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.2',
      'name': 'glm-5-2',
      'vendor': 'zAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 44,
        'deepswe_v10': 42,
        'gpqa_diamond': 91.86,
        'hle_diamond': 17.7,
        'lastexam_v10': 41.1
      },
      'mean': 47.3,
      'stddev': 24.24,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi K3',
      'name': 'kimi-k3',
      'vendor': 'Moonshot',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 69,
        'deepswe_v10': 67.5,
        'gpqa_diamond': 93.54,
        'hle_diamond': 21.7,
        'lastexam_v10': 51.6
      },
      'mean': 60.7,
      'stddev': 23.65,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.6 Flash',
      'name': 'gemini-3-6-flash',
      'vendor': 'Google',
      'sources': [
        'deepswe_v11',
        'gpqa_diamond'
      ],
      'scores': {
        'deepswe_v11': 47,
        'gpqa_diamond': 94.13
      },
      'mean': 70.6,
      'stddev': 23.56,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling 2 Small',
      'name': 'Inkling 2 Small',
      'vendor': 'Thinking Machines',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 72.1,
        'deepswe_v11': 72.1,
        'gpqa_diamond': 93,
        'hle_diamond': 28.7
      },
      'mean': 66.5,
      'stddev': 23.42,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.6 Luna',
      'name': 'gpt-5-6-luna',
      'vendor': 'OpenAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 67,
        'deepswe_v10': 67.2,
        'gpqa_diamond': 91.6,
        'hle_diamond': 20.9,
        'lastexam_v10': 50.4
      },
      'mean': 59.4,
      'stddev': 23.32,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.8 Flash',
      'name': 'Gemini 3.8 Flash',
      'vendor': 'Google',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 73.75,
        'deepswe_v11': 74,
        'gpqa_diamond': 95.25,
        'hle_diamond': 33.3
      },
      'mean': 69.1,
      'stddev': 22.42,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 4.7',
      'name': 'claude-opus-4-7',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v10': 54,
        'gpqa_diamond': 94.2,
        'lastexam_v10': 42.5
      },
      'mean': 63.6,
      'stddev': 22.16,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Hydrogen',
      'name': 'Gemini 4 Hydrogen',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 96.78,
        'hle_diamond': 52.6
      },
      'mean': 74.7,
      'stddev': 22.09,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi K3.1 Pro',
      'name': 'Kimi K3.1 Pro',
      'vendor': 'Moonshot',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 75.5,
        'deepswe_v11': 75.5,
        'deepswe_v10': 75.5,
        'gpqa_diamond': 94.2,
        'hle_diamond': 29.5,
        'lastexam_v10': 43.2
      },
      'mean': 65.6,
      'stddev': 22.05,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.6 Terra',
      'name': 'gpt-5-6-terra',
      'vendor': 'OpenAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 70,
        'deepswe_v10': 69.6,
        'gpqa_diamond': 93.31,
        'hle_diamond': 28.8,
        'lastexam_v10': 50.7
      },
      'mean': 62.5,
      'stddev': 21.59,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Fable 5.1',
      'name': 'Claude Fable 5.1',
      'vendor': 'Anthropic',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 93.74,
        'hle_diamond': 51.6
      },
      'mean': 72.7,
      'stddev': 21.07,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Wonder',
      'name': 'Muse Wonder',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 78.8,
        'deepswe_v11': 78.8,
        'hle_diamond': 34.7
      },
      'mean': 64.1,
      'stddev': 20.79,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.3',
      'name': 'glm-5-3',
      'vendor': 'zAI',
      'sources': [
        'deepswe_v11',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 69,
        'hle_diamond': 22.3,
        'lastexam_v10': 28.5
      },
      'mean': 39.9,
      'stddev': 20.71,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4 Flash 0731',
      'name': 'DeepSeek-V4-Flash-0731',
      'vendor': 'DeepSeek',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 53.7,
        'deepswe_v10': 54.4,
        'gpqa_diamond': 82.23,
        'lastexam_v10': 25.2
      },
      'mean': 53.9,
      'stddev': 20.17,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.4 Mini',
      'name': 'gpt-5-4-mini',
      'vendor': 'OpenAI',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond'
      ],
      'scores': {
        'deepswe_v10': 24,
        'gpqa_diamond': 64.14
      },
      'mean': 44.1,
      'stddev': 20.07,
      'flag': 'alert'
    },
    {
      'canonId': 'Tencent Hy4',
      'name': 'Hy4',
      'vendor': 'Tencent',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 74.9,
        'deepswe_v11': 74.9,
        'hle_diamond': 32.7
      },
      'mean': 60.8,
      'stddev': 19.89,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.1 Terra',
      'name': 'GPT-6.1 Terra',
      'vendor': 'OpenAI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'gpqa_diamond': 94.32,
        'hle_diamond': 47.3,
        'lastexam_v10': 60
      },
      'mean': 67.2,
      'stddev': 19.86,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.6 Sol',
      'name': 'GPT-5.6 Sol',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 72.7,
        'deepswe_v11': 73,
        'deepswe_v10': 72.7,
        'gpqa_diamond': 94.14,
        'hle_diamond': 30.4,
        'lastexam_v10': 53.6
      },
      'mean': 66.1,
      'stddev': 19.8,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Argon',
      'name': 'Gemini 4 Argon',
      'vendor': 'Google',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 77.9,
        'deepswe_v11': 77.9,
        'gpqa_diamond': 96.4,
        'hle_diamond': 56.9,
        'lastexam_v10': 39.5
      },
      'mean': 69.7,
      'stddev': 19.61,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.4',
      'name': 'gpt-5-4',
      'vendor': 'OpenAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 52,
        'deepswe_v10': 56,
        'gpqa_diamond': 89.9,
        'lastexam_v10': 37.3
      },
      'mean': 58.8,
      'stddev': 19.26,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.2 Sol',
      'name': 'GPT-6.2 Sol',
      'vendor': 'OpenAI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 96,
        'hle_diamond': 58.3
      },
      'mean': 77.2,
      'stddev': 18.85,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 5',
      'name': 'Claude Opus 5',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 73.23,
        'deepswe_v11': 74,
        'gpqa_diamond': 93.74,
        'hle_diamond': 38.1,
        'lastexam_v10': 55.9
      },
      'mean': 67,
      'stddev': 18.77,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniMax M3.1 Flash',
      'name': 'MiniMax M3.1 Flash',
      'vendor': 'MiniMax',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 72.9,
        'deepswe_v11': 73.7,
        'hle_diamond': 28.1,
        'lastexam_v10': 55
      },
      'mean': 57.4,
      'stddev': 18.51,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 5',
      'name': 'claude-sonnet-5',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v11',
        'gpqa_diamond'
      ],
      'scores': {
        'deepswe_v11': 54,
        'gpqa_diamond': 90.53
      },
      'mean': 72.3,
      'stddev': 18.27,
      'flag': 'alert'
    },
    {
      'canonId': 'Meta Muse Spark 1.1',
      'name': 'muse-spark-1-1',
      'vendor': 'Meta',
      'sources': [
        'deepswe_v11',
        'gpqa_diamond'
      ],
      'scores': {
        'deepswe_v11': 53,
        'gpqa_diamond': 89.5
      },
      'mean': 71.3,
      'stddev': 18.25,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 4.8',
      'name': 'claude-opus-4-8',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 59,
        'deepswe_v10': 58,
        'gpqa_diamond': 93.6,
        'lastexam_v10': 45.1
      },
      'mean': 63.9,
      'stddev': 17.99,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4 Flash Vision Exp',
      'name': 'DeepSeek-V4-Flash-Vision-Exp',
      'vendor': 'DeepSeek',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 59.3,
        'deepswe_v10': 59.3,
        'hle_diamond': 21.1,
        'lastexam_v10': 27.3
      },
      'mean': 41.8,
      'stddev': 17.69,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.5',
      'name': 'grok-4-5',
      'vendor': 'xAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 54,
        'deepswe_v10': 53,
        'gpqa_diamond': 93.43,
        'lastexam_v10': 51.2
      },
      'mean': 62.9,
      'stddev': 17.65,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Carbon',
      'name': 'Gemini 4 Carbon',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 96.53,
        'hle_diamond': 63.6
      },
      'mean': 80.1,
      'stddev': 16.47,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.5',
      'name': 'gpt-5-5',
      'vendor': 'OpenAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 67,
        'deepswe_v10': 70,
        'gpqa_diamond': 94,
        'lastexam_v10': 47.9
      },
      'mean': 69.7,
      'stddev': 16.38,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Neon',
      'name': 'Gemini 4 Neon',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 96.28,
        'hle_diamond': 65.2
      },
      'mean': 80.7,
      'stddev': 15.54,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Fable 5',
      'name': 'claude-fable-5',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v11',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v11': 70,
        'gpqa_diamond': 85.86,
        'lastexam_v10': 48.7
      },
      'mean': 68.2,
      'stddev': 15.22,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.2 Astra',
      'name': 'GPT-6.2 Astra',
      'vendor': 'OpenAI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 97,
        'hle_diamond': 66.6
      },
      'mean': 81.8,
      'stddev': 15.2,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.1 Sol',
      'name': 'GPT-6.1 Sol',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 75.2,
        'deepswe_v11': 75.2,
        'gpqa_diamond': 95.39,
        'hle_diamond': 53.2,
        'lastexam_v10': 58.6
      },
      'mean': 71.5,
      'stddev': 14.83,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen4-Max',
      'name': 'Qwen4-Max',
      'vendor': 'Alibaba',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 75.7,
        'deepswe_v11': 75.7,
        'hle_diamond': 44.9
      },
      'mean': 65.4,
      'stddev': 14.52,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Wonder Full',
      'name': 'Muse Wonder Full',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 79,
        'deepswe_v11': 79,
        'hle_diamond': 48.5
      },
      'mean': 68.8,
      'stddev': 14.38,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6 Luna',
      'name': 'GPT-6 Luna',
      'vendor': 'OpenAI',
      'sources': [
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'hle_diamond': 22.2,
        'lastexam_v10': 50.9
      },
      'mean': 36.6,
      'stddev': 14.35,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6 Astra',
      'name': 'GPT-6 Astra',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 73.33,
        'deepswe_v11': 74,
        'gpqa_diamond': 96.26,
        'hle_diamond': 59.9,
        'lastexam_v10': 59.3
      },
      'mean': 72.6,
      'stddev': 13.42,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 5.5',
      'name': 'Claude Opus 5.5',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 74.2,
        'deepswe_v11': 74.2,
        'hle_diamond': 54.6,
        'lastexam_v10': 63.2
      },
      'mean': 66.6,
      'stddev': 8.23,
      'flag': 'warn'
    },
    {
      'canonId': 'Kimi-K2.7-Code',
      'name': 'kimi-k2-7-code',
      'vendor': 'Moonshot',
      'sources': [
        'deepswe_v11',
        'hle_diamond'
      ],
      'scores': {
        'deepswe_v11': 31,
        'hle_diamond': 14.8
      },
      'mean': 22.9,
      'stddev': 8.1,
      'flag': 'warn'
    },
    {
      'canonId': 'MiMo-V2.6-Flash',
      'name': 'MiMo-V2.6-Flash',
      'vendor': 'Xiaomi',
      'sources': [
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'hle_diamond': 13.7,
        'lastexam_v10': 27.6
      },
      'mean': 20.7,
      'stddev': 6.95,
      'flag': 'warn'
    },
    {
      'canonId': 'Claude Haiku 4.5',
      'name': 'claude-haiku-4-5',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v10',
        'hle_diamond'
      ],
      'scores': {
        'deepswe_v10': 0,
        'hle_diamond': 4.5
      },
      'mean': 2.3,
      'stddev': 2.25,
      'flag': 'ok'
    },
    {
      'canonId': 'Claude Fable 5.2',
      'name': 'Claude Fable 5.2',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 74.3,
        'deepswe_v11': 74.3,
        'hle_diamond': 74.3
      },
      'mean': 74.3,
      'stddev': 0,
      'flag': 'ok'
    },
    {
      'canonId': 'MAI Code 2',
      'name': 'MAI Code 2',
      'vendor': '微软',
      'sources': [
        'datalearner',
        'deepswe_v11'
      ],
      'scores': {
        'datalearner': 73.2,
        'deepswe_v11': 73.2
      },
      'mean': 73.2,
      'stddev': 0,
      'flag': 'ok'
    },
    {
      'canonId': 'SWE-2',
      'name': 'SWE-2',
      'vendor': 'Cognition',
      'sources': [
        'datalearner',
        'deepswe_v11'
      ],
      'scores': {
        'datalearner': 73,
        'deepswe_v11': 73
      },
      'mean': 73,
      'stddev': 0,
      'flag': 'ok'
    },
    {
      'canonId': 'ERNIE 5.5 Flash Preview',
      'name': 'ERNIE 5.5 Flash Preview',
      'vendor': 'Baidu',
      'sources': [
        'datalearner',
        'deepswe_v11'
      ],
      'scores': {
        'datalearner': 71.2,
        'deepswe_v11': 71.2
      },
      'mean': 71.2,
      'stddev': 0,
      'flag': 'ok'
    },
    {
      'canonId': 'Ergo 1.0',
      'name': 'Ergo 1.0',
      'vendor': '其他',
      'sources': [
        'deepswe_v11',
        'deepswe_v10'
      ],
      'scores': {
        'deepswe_v11': 74.2,
        'deepswe_v10': 74.2
      },
      'mean': 74.2,
      'stddev': 0,
      'flag': 'ok'
    },
    {
      'canonId': 'Seed 2.1 Pro',
      'name': 'Seed 2.1 Pro',
      'vendor': 'ByteDance',
      'sources': [
        'deepswe_v11',
        'deepswe_v10'
      ],
      'scores': {
        'deepswe_v11': 32.7,
        'deepswe_v10': 32.7
      },
      'mean': 32.7,
      'stddev': 0,
      'flag': 'ok'
    },
    {
      'canonId': 'Seed 2.1 Turbo',
      'name': 'Seed 2.1 Turbo',
      'vendor': 'ByteDance',
      'sources': [
        'deepswe_v11',
        'deepswe_v10'
      ],
      'scores': {
        'deepswe_v11': 23,
        'deepswe_v10': 23
      },
      'mean': 23,
      'stddev': 0,
      'flag': 'ok'
    }
  ],
  'completeness': {
    'aicodingdaily': {
      'rate': 1,
      'total': 65,
      'complete': 65,
      'modelCount': 65,
      'missingFields': {},
      'flag': 'ok'
    },
    'apex': {
      'rate': 1,
      'total': 83,
      'complete': 83,
      'modelCount': 83,
      'missingFields': {},
      'flag': 'ok'
    },
    'arc_agi_2': {
      'rate': 1,
      'total': 148,
      'complete': 148,
      'modelCount': 148,
      'missingFields': {},
      'flag': 'ok'
    },
    'datalearner': {
      'rate': 1,
      'total': 30,
      'complete': 30,
      'modelCount': 30,
      'missingFields': {},
      'flag': 'ok'
    },
    'arcagi3': {
      'rate': 1,
      'total': 30,
      'complete': 30,
      'modelCount': 30,
      'missingFields': {},
      'flag': 'ok'
    },
    'arena_agent': {
      'rate': 1,
      'total': 69,
      'complete': 69,
      'modelCount': 69,
      'missingFields': {},
      'flag': 'ok'
    },
    'arena_webdev': {
      'rate': 1,
      'total': 115,
      'complete': 115,
      'modelCount': 115,
      'missingFields': {},
      'flag': 'ok'
    },
    'arenaofbias': {
      'rate': 1,
      'total': 97,
      'complete': 97,
      'modelCount': 97,
      'missingFields': {},
      'flag': 'ok'
    },
    'automationbench': {
      'rate': 1,
      'total': 75,
      'complete': 75,
      'modelCount': 75,
      'missingFields': {},
      'flag': 'ok'
    },
    'benchcad': {
      'rate': 0.824,
      'total': 17,
      'complete': 14,
      'modelCount': 17,
      'missingFields': {
        'score': 3
      },
      'flag': 'ok'
    },
    'critpt': {
      'rate': 1,
      'total': 222,
      'complete': 222,
      'modelCount': 222,
      'missingFields': {},
      'flag': 'ok'
    },
    'cursorbench': {
      'rate': 1,
      'total': 12,
      'complete': 12,
      'modelCount': 12,
      'missingFields': {},
      'flag': 'ok'
    },
    'deepswe_v11': {
      'rate': 1,
      'total': 54,
      'complete': 54,
      'modelCount': 54,
      'missingFields': {},
      'flag': 'ok'
    },
    'deepswe_v10': {
      'rate': 1,
      'total': 35,
      'complete': 35,
      'modelCount': 35,
      'missingFields': {},
      'flag': 'ok'
    },
    'frontiercode': {
      'rate': 1,
      'total': 36,
      'complete': 36,
      'modelCount': 36,
      'missingFields': {},
      'flag': 'ok'
    },
    'frontiermath_v2': {
      'rate': 1,
      'total': 76,
      'complete': 76,
      'modelCount': 76,
      'missingFields': {},
      'flag': 'ok'
    },
    'frontierswe': {
      'rate': 1,
      'total': 28,
      'complete': 28,
      'modelCount': 28,
      'missingFields': {},
      'flag': 'ok'
    },
    'gpqa_diamond': {
      'rate': 1,
      'total': 268,
      'complete': 268,
      'modelCount': 268,
      'missingFields': {},
      'flag': 'ok'
    },
    'hle': {
      'rate': 1,
      'total': 296,
      'complete': 296,
      'modelCount': 296,
      'missingFields': {},
      'flag': 'ok'
    },
    'hle_diamond': {
      'rate': 1,
      'total': 105,
      'complete': 105,
      'modelCount': 105,
      'missingFields': {},
      'flag': 'ok'
    },
    'lastexam': {
      'rate': 1,
      'total': 39,
      'complete': 39,
      'modelCount': 39,
      'missingFields': {},
      'flag': 'ok'
    },
    'lastexam_v10': {
      'rate': 1,
      'total': 45,
      'complete': 45,
      'modelCount': 45,
      'missingFields': {},
      'flag': 'ok'
    },
    'llm2014': {
      'rate': 0,
      'total': 161,
      'complete': 0,
      'modelCount': 161,
      'missingFields': {
        'score': 161
      },
      'flag': 'warn'
    },
    'modeldial': {
      'rate': 1,
      'total': 56,
      'complete': 56,
      'modelCount': 56,
      'missingFields': {},
      'flag': 'ok'
    },
    'nl2repo': {
      'rate': 1,
      'total': 61,
      'complete': 61,
      'modelCount': 61,
      'missingFields': {},
      'flag': 'ok'
    },
    'octathlon': {
      'rate': 1,
      'total': 28,
      'complete': 28,
      'modelCount': 28,
      'missingFields': {},
      'flag': 'ok'
    },
    'osworld': {
      'rate': 1,
      'total': 77,
      'complete': 77,
      'modelCount': 77,
      'missingFields': {},
      'flag': 'ok'
    },
    'programbench': {
      'rate': 1,
      'total': 47,
      'complete': 47,
      'modelCount': 47,
      'missingFields': {},
      'flag': 'ok'
    },
    'tbench': {
      'rate': 1,
      'total': 109,
      'complete': 109,
      'modelCount': 109,
      'missingFields': {},
      'flag': 'ok'
    },
    'tbench_v21': {
      'rate': 1,
      'total': 82,
      'complete': 82,
      'modelCount': 82,
      'missingFields': {},
      'flag': 'ok'
    },
    'tbench_v3': {
      'rate': 1,
      'total': 12,
      'complete': 12,
      'modelCount': 12,
      'missingFields': {},
      'flag': 'ok'
    },
    'tbscience': {
      'rate': 1,
      'total': 12,
      'complete': 12,
      'modelCount': 12,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_codemigration': {
      'rate': 1,
      'total': 79,
      'complete': 79,
      'modelCount': 79,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_vibe_code': {
      'rate': 1,
      'total': 134,
      'complete': 134,
      'modelCount': 134,
      'missingFields': {},
      'flag': 'ok'
    }
  },
  'timeliness': {
    'aa_coding_agents': {
      'updated': '2026-11-13',
      'ageDays': 20,
      'flag': 'alert',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'aicodingdaily': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 7,
      'alertAgeDays': 14
    },
    'apex': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arc_agi_2': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'datalearner': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arcagi3': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arena_agent': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 7,
      'alertAgeDays': 14
    },
    'arena_webdev': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arenaofbias': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'automationbench': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'bench_catalog': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'benchcad': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'critpt': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'cursorbench': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'deepswe_v11': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'deepswe_v10': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercode': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercode_v11': {
      'updated': '2026-11-30',
      'ageDays': 3,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiermath_v2': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'frontierswe': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'gpqa_diamond': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'hle': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'hle_diamond': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'lastexam': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'lastexam_v10': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'llm2014': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'modeldial': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'nl2repo': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'octathlon': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'osworld': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'programbench': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench_v21': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench_v3': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbscience': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_codemigration': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'vals_vibe_code': {
      'updated': '2026-12-03',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    }
  },
  'alerts': [
    {
      'level': 'error',
      'dimension': 'timeliness',
      'sourceId': 'aa_coding_agents',
      'message': '数据已 20 天未更新(>7 天)'
    },
    {
      'level': 'warn',
      'dimension': 'completeness',
      'sourceId': 'llm2014',
      'message': '必填字段完整率 0.0%(低于 80%)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Solar Pro 4 跨源分数标准差 42.15(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Nemotron 3.5 Super VL 120B A12B 跨源分数标准差 40.36(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Nemotron 3 Ultra 跨源分数标准差 39.25(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Qwen3.6-35B-A3B 跨源分数标准差 38.97(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Beam 1.0 501B-A23B 跨源分数标准差 38.9(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Ling 3.0 Flash 跨源分数标准差 38.89(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Inkling 跨源分数标准差 38.83(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Inkling-Small 跨源分数标准差 38.7(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Gemma 4 31B 跨源分数标准差 38.55(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'A.X K2 跨源分数标准差 38.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Qwen3.5-9B 跨源分数标准差 38.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'K-EXAONE 2.0 跨源分数标准差 38.25(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'GPT OSS 120B 跨源分数标准差 38.15(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'minimax-m2-7 跨源分数标准差 38.11(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Gemma 4 26B A4B 跨源分数标准差 38.05(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Qwen3.5-397B-A17B 跨源分数标准差 38(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Muse Glimmer-30B 跨源分数标准差 37.2(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'qwen3-6-plus 跨源分数标准差 37.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Mercury 2.5 跨源分数标准差 36.95(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Qwen3.8-2.4T-A95B 跨源分数标准差 36.72(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Gemini 3.5 Flash-Lite 跨源分数标准差 36.72(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Gemini 3.1 Flash-Lite 跨源分数标准差 36.41(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Inkling 2 Mini 跨源分数标准差 35.7(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Trinity-Large-Thinking 跨源分数标准差 35.15(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'gemini-3-1-pro-preview 跨源分数标准差 34.12(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Qwen3.7-Plus 跨源分数标准差 33.96(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'gpt-oss-20b 跨源分数标准差 33.35(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'MiniCPM5-2B 跨源分数标准差 33.2(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'qwen3-7-max 跨源分数标准差 32.35(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Muse Spark Open 跨源分数标准差 32.05(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,lastexam_v10',
      'message': 'Step 5 Preview 跨源分数标准差 32(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'kimi-k2-6 跨源分数标准差 31.9(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond',
      'message': 'claude-opus-4-6 跨源分数标准差 31.66(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Gemini 3.1 Pro 跨源分数标准差 31.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Claude Sonnet 5.5 跨源分数标准差 31.24(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'Qwen3.8-27B 跨源分数标准差 30.49(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,hle_diamond',
      'message': 'Hy3 跨源分数标准差 30.14(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'glm-5-1 跨源分数标准差 30.05(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,gpqa_diamond,hle_diamond',
      'message': 'grok-4-6 跨源分数标准差 29.92(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond,hle_diamond',
      'message': 'minimax-m3 跨源分数标准差 29.89(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'LFM3-1.7B 跨源分数标准差 29.79(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'glm-5-3-flash 跨源分数标准差 28.95(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond',
      'message': 'gemini-3-5-flash 跨源分数标准差 28.85(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,gpqa_diamond,lastexam_v10',
      'message': 'gemini-3-7-flash 跨源分数标准差 28.05(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond',
      'message': 'claude-sonnet-4-6 跨源分数标准差 27.78(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'DeepSeek-V4.1-Flash 跨源分数标准差 27.59(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Gemma 4 E4B 跨源分数标准差 27.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'Qwen3.8-Flash 跨源分数标准差 26.79(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'DeepSeek-V4.1-Flash-1017 跨源分数标准差 26.69(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'Muse Spark 1.3 跨源分数标准差 25.73(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'GPT-6 Sol 跨源分数标准差 25.22(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,hle_diamond,lastexam_v10',
      'message': 'MiMo-V2.6-Pro 跨源分数标准差 24.93(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'Hy4 preview 跨源分数标准差 24.8(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'DeepSeek V4 Pro 0813 跨源分数标准差 24.54(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'qwen3-8-max 跨源分数标准差 24.37(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'glm-5-2 跨源分数标准差 24.24(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'kimi-k3 跨源分数标准差 23.65(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,gpqa_diamond',
      'message': 'gemini-3-6-flash 跨源分数标准差 23.56(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond',
      'message': 'Inkling 2 Small 跨源分数标准差 23.42(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'gpt-5-6-luna 跨源分数标准差 23.32(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond',
      'message': 'Gemini 3.8 Flash 跨源分数标准差 22.42(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'claude-opus-4-7 跨源分数标准差 22.16(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Gemini 4 Hydrogen 跨源分数标准差 22.09(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'Kimi K3.1 Pro 跨源分数标准差 22.05(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'gpt-5-6-terra 跨源分数标准差 21.59(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Claude Fable 5.1 跨源分数标准差 21.07(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,hle_diamond',
      'message': 'Muse Wonder 跨源分数标准差 20.79(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,hle_diamond,lastexam_v10',
      'message': 'glm-5-3 跨源分数标准差 20.71(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'DeepSeek-V4-Flash-0731 跨源分数标准差 20.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond',
      'message': 'gpt-5-4-mini 跨源分数标准差 20.07(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,hle_diamond',
      'message': 'Hy4 跨源分数标准差 19.89(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'GPT-6.1 Terra 跨源分数标准差 19.86(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'GPT-5.6 Sol 跨源分数标准差 19.8(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'Gemini 4 Argon 跨源分数标准差 19.61(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'gpt-5-4 跨源分数标准差 19.26(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'GPT-6.2 Sol 跨源分数标准差 18.85(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'Claude Opus 5 跨源分数标准差 18.77(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,hle_diamond,lastexam_v10',
      'message': 'MiniMax M3.1 Flash 跨源分数标准差 18.51(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,gpqa_diamond',
      'message': 'claude-sonnet-5 跨源分数标准差 18.27(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,gpqa_diamond',
      'message': 'muse-spark-1-1 跨源分数标准差 18.25(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'claude-opus-4-8 跨源分数标准差 17.99(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,hle_diamond,lastexam_v10',
      'message': 'DeepSeek-V4-Flash-Vision-Exp 跨源分数标准差 17.69(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'grok-4-5 跨源分数标准差 17.65(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Gemini 4 Carbon 跨源分数标准差 16.47(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10',
      'message': 'gpt-5-5 跨源分数标准差 16.38(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Gemini 4 Neon 跨源分数标准差 15.54(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,gpqa_diamond,lastexam_v10',
      'message': 'claude-fable-5 跨源分数标准差 15.22(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'GPT-6.2 Astra 跨源分数标准差 15.2(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'GPT-6.1 Sol 跨源分数标准差 14.83(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,hle_diamond',
      'message': 'Qwen4-Max 跨源分数标准差 14.52(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,hle_diamond',
      'message': 'Muse Wonder Full 跨源分数标准差 14.38(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'hle_diamond,lastexam_v10',
      'message': 'GPT-6 Luna 跨源分数标准差 14.35(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'GPT-6 Astra 跨源分数标准差 13.42(>10)'
    }
  ]
};
