// 数据质量报告(由 scripts/lib/quality-report.js 生成)
// 三维交叉验证:一致性(跨源分数标准差)/ 完整性(必填字段齐全率)/ 时效性(数据新鲜度)
// generatedAt=2026-12-04;overallScore 为各源完整性均权(0-1)
// 注:前端暂不展示,仅供抓取端记录与 CI 日志溯源。
window.QUALITY = {
  'generatedAt': '2026-12-04',
  'overallScore': 0.972,
  'sources': [
    {
      'id': 'aa_coding_agents',
      'name': 'AA Coding Agent Index v2.0',
      'status': 'error',
      'modelCount': 36,
      'updated': '2026-11-13',
      'ageDays': 21,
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arenaofbias',
      'name': '亿模亿样 模型效果对比',
      'status': 'ok',
      'modelCount': 98,
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'designarena',
      'name': 'DesignArena',
      'status': 'ok',
      'modelCount': 209,
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'ageDays': 4,
      'completeness': null,
      'fetchAttempts': 1,
      'errors': [
        'HTTP 404 https://cognition.com/data/frontiercode-leaderboard/data.json'
      ]
    },
    {
      'id': 'frontiercs',
      'name': 'FrontierCS 2',
      'status': 'ok',
      'modelCount': 26,
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontiermath_v2',
      'name': 'FrontierMath v2',
      'status': 'ok',
      'modelCount': 76,
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontierrsi',
      'name': 'FrontierRSI',
      'status': 'ok',
      'modelCount': 14,
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'gpqa_diamond',
      'name': 'GPQA Diamond',
      'status': 'ok',
      'modelCount': 270,
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'hle_diamond',
      'name': 'HLE-Diamond',
      'status': 'ok',
      'modelCount': 106,
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 0,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'modeldial',
      'name': 'ModelDial 雷达',
      'status': 'ok',
      'modelCount': 58,
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'nl2repo',
      'name': 'NL2Repo-Bench',
      'status': 'ok',
      'modelCount': 62,
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'octathlon',
      'name': 'AI 十项全能',
      'status': 'ok',
      'modelCount': 29,
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'posttrainbench',
      'name': 'Posttrain Bench v1.2',
      'status': 'ok',
      'modelCount': 28,
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbench',
      'name': 'Terminal-Bench',
      'status': 'ok',
      'modelCount': 110,
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbench_v21',
      'name': 'Terminal-Bench 2.1',
      'status': 'ok',
      'modelCount': 85,
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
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
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_index',
      'name': 'Vals Index',
      'status': 'ok',
      'modelCount': 45,
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_finance_agent',
      'name': 'Finance Agent v2.1',
      'status': 'ok',
      'modelCount': 48,
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_finance_index',
      'name': 'Vals Finance Index',
      'status': 'ok',
      'modelCount': 48,
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_emb',
      'name': 'Excel Modeling Benchmark v1.1',
      'status': 'ok',
      'modelCount': 50,
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_tax_agent',
      'name': 'Tax Agent Bench',
      'status': 'ok',
      'modelCount': 93,
      'updated': '2026-12-04',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_vibe_code',
      'name': 'Vibe Code Bench v1.1',
      'status': 'error',
      'modelCount': 134,
      'updated': '2026-11-19',
      'ageDays': 15,
      'completeness': null,
      'fetchAttempts': 1,
      'errors': [
        'benchmark_id 不匹配:vibe_code_bench_v1_1_1 != vibe_code_bench'
      ]
    }
  ],
  'consistency': [
    {
      'canonId': 'Meta Muse Spark 1.2',
      'name': 'muse-spark-1-2',
      'vendor': 'Meta',
      'sources': [
        'deepswe_v11',
        'designarena',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 55,
        'designarena': 1358,
        'vals_tax_agent': 32.8
      },
      'mean': 481.9,
      'stddev': 619.54,
      'flag': 'alert'
    },
    {
      'canonId': 'MiMo-V2.5-Pro',
      'name': 'mimo-v2-5-pro',
      'vendor': 'Xiaomi',
      'sources': [
        'deepswe_v10',
        'designarena',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 19,
        'designarena': 1315,
        'vals_tax_agent': 11.5
      },
      'mean': 448.5,
      'stddev': 612.72,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.3',
      'name': 'grok-4.3',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1226,
        'vals_tax_agent': 6.18
      },
      'mean': 616.1,
      'stddev': 609.91,
      'flag': 'alert'
    },
    {
      'canonId': 'MiMo-V2.5',
      'name': 'mimo-v2.5',
      'vendor': 'Xiaomi',
      'sources': [
        'designarena',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1304,
        'lastexam_v10': 23.6,
        'vals_tax_agent': 7.77
      },
      'mean': 445.1,
      'stddev': 607.35,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling 2 Mini',
      'name': 'inkling-2-mini',
      'vendor': 'Thinking Machines Lab',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1336,
        'gpqa_diamond': 86.9,
        'hle_diamond': 15.2
      },
      'mean': 479.4,
      'stddev': 606.44,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM 5',
      'name': 'glm-5',
      'vendor': 'zAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1288,
        'gpqa_diamond': 86
      },
      'mean': 687,
      'stddev': 601,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi-K2.7-Code',
      'name': 'kimi-k2-7-code',
      'vendor': 'Moonshot',
      'sources': [
        'deepswe_v11',
        'designarena',
        'hle_diamond'
      ],
      'scores': {
        'deepswe_v11': 31,
        'designarena': 1295,
        'hle_diamond': 14.8
      },
      'mean': 446.9,
      'stddev': 599.71,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 4.6',
      'name': 'claude-opus-4-6',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v10',
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'deepswe_v10': 28,
        'designarena': 1329.5,
        'gpqa_diamond': 91.31
      },
      'mean': 482.9,
      'stddev': 599.17,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 4.5',
      'name': 'claude-opus-4-5',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1284,
        'gpqa_diamond': 87
      },
      'mean': 685.5,
      'stddev': 598.5,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi K2.5',
      'name': 'kimi-k2.5',
      'vendor': 'Moonshot',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1278,
        'gpqa_diamond': 87.6
      },
      'mean': 682.8,
      'stddev': 595.2,
      'flag': 'alert'
    },
    {
      'canonId': 'Nemotron 3.5 Super VL',
      'name': 'nemotron-3.5-super-vl',
      'vendor': 'NVIDIA',
      'sources': [
        'designarena',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1186,
        'hle_diamond': 8.8
      },
      'mean': 597.4,
      'stddev': 588.6,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM 4.7',
      'name': 'glm-4.7',
      'vendor': 'zAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1258,
        'gpqa_diamond': 85.7
      },
      'mean': 671.9,
      'stddev': 586.15,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3 Flash Preview',
      'name': 'gemini-3-flash-preview',
      'vendor': 'Google',
      'sources': [
        'deepswe_v10',
        'designarena',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 5,
        'designarena': 1229,
        'vals_tax_agent': 11.84
      },
      'mean': 415.3,
      'stddev': 575.39,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 4.5',
      'name': 'claude-sonnet-4-5',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1224,
        'gpqa_diamond': 73.7
      },
      'mean': 648.9,
      'stddev': 575.15,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-4.7-Flash',
      'name': 'glm-4.7-flash',
      'vendor': '智谱AI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1219,
        'gpqa_diamond': 75.2
      },
      'mean': 647.1,
      'stddev': 571.9,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 4',
      'name': 'claude-opus-4',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1202,
        'gpqa_diamond': 70.1
      },
      'mean': 636.1,
      'stddev': 565.95,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-4.5',
      'name': 'glm-4.5',
      'vendor': '智谱AI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1206,
        'gpqa_diamond': 79.1
      },
      'mean': 642.6,
      'stddev': 563.45,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM 4.6',
      'name': 'glm-4.6',
      'vendor': 'zAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1207,
        'gpqa_diamond': 81
      },
      'mean': 644,
      'stddev': 563,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V3.2',
      'name': 'deepseek-v3p2',
      'vendor': 'DeepSeek',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1204,
        'gpqa_diamond': 82.4
      },
      'mean': 643.2,
      'stddev': 560.8,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5',
      'name': 'gpt-5-high',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1205.5,
        'gpqa_diamond': 86.17
      },
      'mean': 645.8,
      'stddev': 559.66,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.1',
      'name': 'gpt-5.1-high',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1201.33,
        'gpqa_diamond': 88.1
      },
      'mean': 644.7,
      'stddev': 556.62,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.6 Flash',
      'name': 'gemini-3-6-flash',
      'vendor': 'Google',
      'sources': [
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 47,
        'designarena': 1332,
        'gpqa_diamond': 94.13,
        'vals_tax_agent': 18.04
      },
      'mean': 372.8,
      'stddev': 554.46,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 2.5 Pro',
      'name': 'gemini-2.5-pro',
      'vendor': 'Google',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1193,
        'gpqa_diamond': 86.4
      },
      'mean': 639.7,
      'stddev': 553.3,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.5 397B A17B',
      'name': 'qwen3.5-397b-a17b',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1222,
        'gpqa_diamond': 88.4,
        'hle_diamond': 12.4
      },
      'mean': 440.9,
      'stddev': 553.17,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.7-Plus',
      'name': 'qwen3.7-plus',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1311,
        'gpqa_diamond': 81.82,
        'hle_diamond': 13.9,
        'vals_tax_agent': 10.47
      },
      'mean': 354.3,
      'stddev': 553.09,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 4',
      'name': 'claude-sonnet-4',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1179.5,
        'gpqa_diamond': 75.4
      },
      'mean': 627.5,
      'stddev': 552.05,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-4.5-Air',
      'name': 'glm-4.5-air',
      'vendor': '智谱AI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1178,
        'gpqa_diamond': 75
      },
      'mean': 626.5,
      'stddev': 551.5,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 5',
      'name': 'claude-sonnet-5',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 54,
        'designarena': 1320,
        'gpqa_diamond': 90.53,
        'vals_tax_agent': 29.37
      },
      'mean': 373.5,
      'stddev': 546.91,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Glimmer',
      'name': 'muse-glimmer-30b',
      'vendor': 'Meta',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1203,
        'gpqa_diamond': 83.5,
        'hle_diamond': 9.1
      },
      'mean': 431.9,
      'stddev': 546.12,
      'flag': 'alert'
    },
    {
      'canonId': 'Mistral Medium 3.5',
      'name': 'mistral-medium-3.5',
      'vendor': 'Mistral',
      'sources': [
        'designarena',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1162,
        'hle_diamond': 4.7,
        'vals_tax_agent': 4.48
      },
      'mean': 390.4,
      'stddev': 545.61,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5 Mini',
      'name': 'gpt-5-mini',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1153,
        'gpqa_diamond': 69
      },
      'mean': 611,
      'stddev': 542,
      'flag': 'alert'
    },
    {
      'canonId': 'Nemotron 3 Ultra',
      'name': 'nemotron-3-ultra-550b-a55b',
      'vendor': 'NVIDIA',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1182,
        'gpqa_diamond': 87,
        'hle_diamond': 8.5
      },
      'mean': 425.8,
      'stddev': 535.65,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5 Nano',
      'name': 'gpt-5-nano',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1123,
        'gpqa_diamond': 57.58
      },
      'mean': 590.3,
      'stddev': 532.71,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3-Max',
      'name': 'qwen3-max',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1150,
        'gpqa_diamond': 87.4
      },
      'mean': 618.7,
      'stddev': 531.3,
      'flag': 'alert'
    },
    {
      'canonId': 'Trinity Large',
      'name': 'trinity-large-thinking',
      'vendor': 'Arcee AI',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1158,
        'gpqa_diamond': 76.3,
        'hle_diamond': 6
      },
      'mean': 413.4,
      'stddev': 527.27,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.7 Flash',
      'name': 'gemini-3-7-flash',
      'vendor': 'Google',
      'sources': [
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 65,
        'designarena': 1350,
        'gpqa_diamond': 94.82,
        'lastexam_v10': 26.3,
        'vals_tax_agent': 22.8
      },
      'mean': 311.8,
      'stddev': 519.78,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6 Sol',
      'name': 'gpt-6-sol',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1347,
        'gpqa_diamond': 94.32,
        'hle_diamond': 32.8,
        'lastexam_v10': 58.6,
        'vals_tax_agent': 15
      },
      'mean': 309.5,
      'stddev': 519.41,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Neon',
      'name': 'gemini-4-neon',
      'vendor': 'Google',
      'sources': [
        'designarena',
        'frontiercs',
        'frontierrsi',
        'gpqa_diamond',
        'hle_diamond',
        'posttrainbench'
      ],
      'scores': {
        'designarena': 1436,
        'frontiercs': 57,
        'frontierrsi': 32.5,
        'gpqa_diamond': 96.28,
        'hle_diamond': 65.2,
        'posttrainbench': 40.61
      },
      'mean': 287.9,
      'stddev': 513.83,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.7-Max',
      'name': 'qwen3-7-max',
      'vendor': 'Alibaba',
      'sources': [
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 18,
        'designarena': 1317,
        'gpqa_diamond': 92.4,
        'lastexam_v10': 31.6,
        'vals_tax_agent': 15.83
      },
      'mean': 295,
      'stddev': 511.78,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi-K2.6',
      'name': 'kimi-k2-6',
      'vendor': 'Moonshot',
      'sources': [
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 24,
        'designarena': 1314,
        'gpqa_diamond': 90.5,
        'lastexam_v10': 21.7,
        'vals_tax_agent': 12.4
      },
      'mean': 292.5,
      'stddev': 511.5,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 4.6',
      'name': 'claude-sonnet-4-6',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 30,
        'deepswe_v10': 32,
        'designarena': 1318,
        'gpqa_diamond': 89.9,
        'vals_tax_agent': 25.84
      },
      'mean': 299.1,
      'stddev': 509.97,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 2.5 Flash',
      'name': 'gemini-2.5-flash',
      'vendor': 'Google',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1099,
        'gpqa_diamond': 82.8
      },
      'mean': 590.9,
      'stddev': 508.1,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.5 Flash',
      'name': 'gemini-3-5-flash',
      'vendor': 'Google',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 36,
        'deepswe_v10': 28,
        'designarena': 1309,
        'gpqa_diamond': 92.8,
        'vals_tax_agent': 21.65
      },
      'mean': 297.5,
      'stddev': 506.39,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 3',
      'name': 'grok-3',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1093,
        'gpqa_diamond': 80.4
      },
      'mean': 586.7,
      'stddev': 506.3,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4 Fast',
      'name': 'grok-4-fast-reasoning',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1091,
        'gpqa_diamond': 85.7
      },
      'mean': 588.4,
      'stddev': 502.65,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-4.1',
      'name': 'gpt-4.1',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1066,
        'gpqa_diamond': 66.3
      },
      'mean': 566.2,
      'stddev': 499.85,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.6-Plus',
      'name': 'qwen3-6-plus',
      'vendor': 'Alibaba',
      'sources': [
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 3,
        'designarena': 1277,
        'gpqa_diamond': 90.4,
        'lastexam_v10': 24.6,
        'vals_tax_agent': 7.68
      },
      'mean': 280.5,
      'stddev': 499.21,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Haiku 4.5',
      'name': 'claude-haiku-4-5',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v10',
        'designarena',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 0,
        'designarena': 1155,
        'hle_diamond': 4.5,
        'vals_tax_agent': 5.86
      },
      'mean': 291.3,
      'stddev': 498.64,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3-235B-A22B-Thinking-2507',
      'name': 'qwen3-235B-a22B-thinking-2507',
      'vendor': '阿里巴巴',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1072,
        'gpqa_diamond': 81.1
      },
      'mean': 576.6,
      'stddev': 495.45,
      'flag': 'alert'
    },
    {
      'canonId': 'Mercury 2',
      'name': 'mercury-2',
      'vendor': 'Inception',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1044,
        'gpqa_diamond': 73.6
      },
      'mean': 558.8,
      'stddev': 485.2,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3 235B',
      'name': 'qwen3-235b-a22b',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1041,
        'gpqa_diamond': 71.1
      },
      'mean': 556.1,
      'stddev': 484.95,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-4.1 Mini',
      'name': 'gpt-4.1-mini',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1034,
        'gpqa_diamond': 65
      },
      'mean': 549.5,
      'stddev': 484.5,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4',
      'name': 'grok-4',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1055,
        'gpqa_diamond': 87
      },
      'mean': 571,
      'stddev': 484,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Fable 5',
      'name': 'claude-fable-5',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 70,
        'designarena': 1353,
        'gpqa_diamond': 85.86,
        'lastexam_v10': 48.7,
        'posttrainbench': 37.27,
        'vals_tax_agent': 38.28
      },
      'mean': 272.2,
      'stddev': 483.67,
      'flag': 'alert'
    },
    {
      'canonId': 'mistral-large-4-oss',
      'name': 'mistral-large-4-oss',
      'vendor': '其他',
      'sources': [
        'designarena',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1333,
        'vals_index': 54.35,
        'vals_finance_agent': 61.72,
        'vals_finance_index': 56.98,
        'vals_emb': 68.67,
        'vals_tax_agent': 30.67
      },
      'mean': 267.6,
      'stddev': 476.62,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-4.1 Nano',
      'name': 'gpt-4.1-nano',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1003,
        'gpqa_diamond': 50.3
      },
      'mean': 526.7,
      'stddev': 476.35,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Spark 1.3',
      'name': 'Muse Spark 1.3',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'designarena',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 75.4,
        'designarena': 1404,
        'frontiercs': 22.1,
        'gpqa_diamond': 94.14,
        'hle_diamond': 24.6,
        'lastexam_v10': 55.8,
        'vals_tax_agent': 40.17
      },
      'mean': 245.2,
      'stddev': 473.71,
      'flag': 'alert'
    },
    {
      'canonId': 'Tencent Hy3',
      'name': 'Hy3',
      'vendor': 'Tencent',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'deepswe_v11': 28,
        'deepswe_v10': 28,
        'designarena': 1217,
        'gpqa_diamond': 90.4,
        'hle_diamond': 11.6
      },
      'mean': 275,
      'stddev': 471.77,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.1 Flash Lite',
      'name': 'gemini-3.1-flash-lite-preview',
      'vendor': 'Google',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1113,
        'gpqa_diamond': 81.82,
        'hle_diamond': 9,
        'vals_tax_agent': 3.11
      },
      'mean': 301.7,
      'stddev': 469.41,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Fable 5.1',
      'name': 'claude-fable-5-1',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'posttrainbench',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1383,
        'frontiercs': 40.1,
        'gpqa_diamond': 93.74,
        'hle_diamond': 51.6,
        'posttrainbench': 44.65,
        'vals_emb': 76.73,
        'vals_tax_agent': 50.75
      },
      'mean': 248.7,
      'stddev': 463.44,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.1 Pro Preview',
      'name': 'gemini-3-1-pro-preview',
      'vendor': 'Google',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 12,
        'deepswe_v10': 10,
        'designarena': 1272,
        'gpqa_diamond': 94.3,
        'lastexam_v10': 32.7,
        'vals_tax_agent': 9.3
      },
      'mean': 238.4,
      'stddev': 463.2,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3-30B-A3B',
      'name': 'qwen3-30b-a3b',
      'vendor': '阿里巴巴',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 981,
        'gpqa_diamond': 54.8
      },
      'mean': 517.9,
      'stddev': 463.1,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-OSS 120B',
      'name': 'gpt-oss-120b',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1002,
        'gpqa_diamond': 80.1,
        'hle_diamond': 3.8
      },
      'mean': 362,
      'stddev': 453.64,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 3 Mini',
      'name': 'grok-3-mini',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 970,
        'gpqa_diamond': 66.2
      },
      'mean': 518.1,
      'stddev': 451.9,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4 Flash 0731',
      'name': 'DeepSeek-V4-Flash-0731',
      'vendor': 'DeepSeek',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 53.7,
        'deepswe_v10': 54.4,
        'designarena': 1259,
        'gpqa_diamond': 82.23,
        'lastexam_v10': 25.2,
        'vals_tax_agent': 28.07
      },
      'mean': 250.4,
      'stddev': 451.44,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Haiku 5.5',
      'name': 'claude-haiku-5-5',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1336,
        'hle_diamond': 20.8,
        'vals_index': 57.04,
        'vals_finance_agent': 65.37,
        'vals_finance_index': 57.45,
        'vals_emb': 65.48,
        'vals_tax_agent': 31.92
      },
      'mean': 233.4,
      'stddev': 450.4,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.2',
      'name': 'glm-5-2',
      'vendor': 'zAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench'
      ],
      'scores': {
        'deepswe_v11': 44,
        'deepswe_v10': 42,
        'designarena': 1328,
        'gpqa_diamond': 91.86,
        'hle_diamond': 17.7,
        'lastexam_v10': 41.1,
        'posttrainbench': 30.4
      },
      'mean': 227.9,
      'stddev': 449.63,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.5',
      'name': 'gpt-5-5',
      'vendor': 'OpenAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 67,
        'deepswe_v10': 70,
        'designarena': 1302,
        'gpqa_diamond': 94,
        'lastexam_v10': 47.9,
        'posttrainbench': 23.87,
        'vals_tax_agent': 21.76
      },
      'mean': 232.4,
      'stddev': 437.33,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.4',
      'name': 'gpt-5-4',
      'vendor': 'OpenAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'posttrainbench'
      ],
      'scores': {
        'deepswe_v11': 52,
        'deepswe_v10': 56,
        'designarena': 1220,
        'gpqa_diamond': 89.9,
        'lastexam_v10': 37.3,
        'posttrainbench': 17.76
      },
      'mean': 245.5,
      'stddev': 436.35,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 4.8',
      'name': 'claude-opus-4-8',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 59,
        'deepswe_v10': 58,
        'designarena': 1296,
        'gpqa_diamond': 93.6,
        'lastexam_v10': 45.1,
        'posttrainbench': 30.83,
        'vals_tax_agent': 30
      },
      'mean': 230.4,
      'stddev': 435.5,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 5',
      'name': 'Claude Opus 5',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 73.23,
        'deepswe_v11': 74,
        'designarena': 1370,
        'gpqa_diamond': 93.74,
        'hle_diamond': 38.1,
        'lastexam_v10': 55.9,
        'posttrainbench': 35.66,
        'vals_tax_agent': 47.1
      },
      'mean': 223.5,
      'stddev': 433.75,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Spark Open',
      'name': 'muse-spark-open',
      'vendor': 'Meta',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1348,
        'gpqa_diamond': 89,
        'hle_diamond': 24.9,
        'vals_index': 45.43,
        'vals_finance_agent': 60.67,
        'vals_finance_index': 52.99,
        'vals_emb': 61.98,
        'vals_tax_agent': 26.32
      },
      'mean': 213.7,
      'stddev': 429.17,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.6 Terra',
      'name': 'gpt-5-6-terra',
      'vendor': 'OpenAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 70,
        'deepswe_v10': 69.6,
        'designarena': 1281,
        'gpqa_diamond': 93.31,
        'hle_diamond': 28.8,
        'lastexam_v10': 50.7,
        'vals_tax_agent': 30.04
      },
      'mean': 231.9,
      'stddev': 428.82,
      'flag': 'alert'
    },
    {
      'canonId': 'Mercury 3',
      'name': 'mercury-3',
      'vendor': 'Inception',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1275,
        'gpqa_diamond': 89.23,
        'vals_index': 41.38,
        'vals_finance_agent': 54.71,
        'vals_finance_index': 47.22,
        'vals_emb': 57.88,
        'vals_tax_agent': 18.17
      },
      'mean': 226.2,
      'stddev': 428.61,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.6 Luna',
      'name': 'gpt-5-6-luna',
      'vendor': 'OpenAI',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 67,
        'deepswe_v10': 67.2,
        'designarena': 1271,
        'gpqa_diamond': 91.6,
        'hle_diamond': 20.9,
        'lastexam_v10': 50.4,
        'vals_tax_agent': 24.82
      },
      'mean': 227.6,
      'stddev': 426.61,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 5.5',
      'name': 'claude-sonnet-5-5',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1417,
        'frontiercs': 52.8,
        'gpqa_diamond': 95.58,
        'hle_diamond': 33.1,
        'vals_index': 69.45,
        'vals_finance_agent': 67.28,
        'vals_finance_index': 64.53,
        'vals_emb': 75.9,
        'vals_tax_agent': 41.96
      },
      'mean': 213.1,
      'stddev': 426.01,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.2 Sol',
      'name': 'gpt-6.2-sol',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'frontiercs',
        'frontierrsi',
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1465,
        'frontiercs': 53.1,
        'frontierrsi': 19.5,
        'gpqa_diamond': 96,
        'hle_diamond': 58.3,
        'vals_index': 65.07,
        'vals_finance_agent': 58.91,
        'vals_finance_index': 56.66,
        'vals_emb': 74.29,
        'vals_tax_agent': 24.84
      },
      'mean': 197.2,
      'stddev': 423.12,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.7',
      'name': 'grok-4.7',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'frontierrsi',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1319,
        'frontierrsi': 8.3,
        'hle_diamond': 22.8,
        'vals_index': 56.53,
        'vals_finance_agent': 60.59,
        'vals_finance_index': 58.83,
        'vals_emb': 71.5,
        'vals_tax_agent': 35.75
      },
      'mean': 204.2,
      'stddev': 421.84,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6 Luna',
      'name': 'gpt-6-luna',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'hle_diamond',
        'lastexam_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1309,
        'hle_diamond': 22.2,
        'lastexam_v10': 50.9,
        'vals_index': 50.33,
        'vals_finance_agent': 56.84,
        'vals_finance_index': 53.05,
        'vals_emb': 69.95,
        'vals_tax_agent': 19.95
      },
      'mean': 204,
      'stddev': 417.94,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-4o',
      'name': 'gpt-4o',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 901,
        'gpqa_diamond': 70.1
      },
      'mean': 485.6,
      'stddev': 415.45,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Hydrogen',
      'name': 'gemini-4-hydrogen',
      'vendor': 'Google',
      'sources': [
        'designarena',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1385,
        'frontiercs': 46.8,
        'gpqa_diamond': 96.78,
        'hle_diamond': 52.6,
        'vals_index': 67.07,
        'vals_finance_agent': 65.12,
        'vals_finance_index': 66.14,
        'vals_emb': 75.8,
        'vals_tax_agent': 52.31
      },
      'mean': 212,
      'stddev': 414.97,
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
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 72.7,
        'deepswe_v11': 73,
        'deepswe_v10': 72.7,
        'designarena': 1375.5,
        'gpqa_diamond': 94.14,
        'hle_diamond': 30.4,
        'lastexam_v10': 53.6,
        'posttrainbench': 31.01,
        'vals_tax_agent': 31.09
      },
      'mean': 203.8,
      'stddev': 414.82,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniMax-M3',
      'name': 'minimax-m3',
      'vendor': 'MiniMax',
      'sources': [
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 20,
        'designarena': 1287,
        'gpqa_diamond': 81.31,
        'hle_diamond': 16,
        'vals_finance_agent': 54.34,
        'vals_finance_index': 48.37,
        'vals_emb': 59.75,
        'vals_tax_agent': 20.59
      },
      'mean': 198.4,
      'stddev': 412,
      'flag': 'alert'
    },
    {
      'canonId': 'Tencent Hy4 Flash',
      'name': 'Hy4 flash',
      'vendor': 'Tencent',
      'sources': [
        'deepswe_v11',
        'designarena',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 64.6,
        'designarena': 1274,
        'hle_diamond': 17.9,
        'vals_index': 49.16,
        'vals_finance_agent': 60.81,
        'vals_finance_index': 52.69,
        'vals_emb': 62.97,
        'vals_tax_agent': 23.25
      },
      'mean': 200.7,
      'stddev': 406.02,
      'flag': 'alert'
    },
    {
      'canonId': 'Beam',
      'name': 'beam-1.0',
      'vendor': 'Reflection AI',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1270,
        'gpqa_diamond': 90.6,
        'hle_diamond': 12.8,
        'vals_index': 41.6,
        'vals_finance_agent': 51.83,
        'vals_finance_index': 46.5,
        'vals_emb': 64.73,
        'vals_tax_agent': 8.81
      },
      'mean': 198.4,
      'stddev': 405.79,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Fable 5.2',
      'name': 'Claude Fable 5.2',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontierrsi',
        'hle_diamond',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 74.3,
        'deepswe_v11': 74.3,
        'designarena': 1460,
        'frontierrsi': 28.1,
        'hle_diamond': 74.3,
        'posttrainbench': 44.64,
        'vals_index': 70.06,
        'vals_finance_agent': 69.47,
        'vals_finance_index': 63.58,
        'vals_emb': 77.38,
        'vals_tax_agent': 32.09
      },
      'mean': 188,
      'stddev': 402.59,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.2 Astra',
      'name': 'gpt-6.2-astra',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'frontiercs',
        'frontierrsi',
        'gpqa_diamond',
        'hle_diamond',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1454,
        'frontiercs': 61.9,
        'frontierrsi': 26.5,
        'gpqa_diamond': 97,
        'hle_diamond': 66.6,
        'posttrainbench': 43.49,
        'vals_index': 66.36,
        'vals_finance_agent': 60.75,
        'vals_finance_index': 57.9,
        'vals_emb': 76.03,
        'vals_tax_agent': 24.33
      },
      'mean': 185,
      'stddev': 401.79,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling',
      'name': 'inkling',
      'vendor': 'Thinking Machines',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1244,
        'gpqa_diamond': 88.26,
        'hle_diamond': 10.6,
        'vals_index': 28.12,
        'vals_finance_agent': 49.87,
        'vals_finance_index': 38.25,
        'vals_emb': 40.97,
        'vals_tax_agent': 15.29
      },
      'mean': 189.4,
      'stddev': 399.23,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Carbon',
      'name': 'gemini-4-carbon',
      'vendor': 'Google',
      'sources': [
        'designarena',
        'frontiercs',
        'frontierrsi',
        'gpqa_diamond',
        'hle_diamond',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1433,
        'frontiercs': 53.8,
        'frontierrsi': 27.3,
        'gpqa_diamond': 96.53,
        'hle_diamond': 63.6,
        'posttrainbench': 40.98,
        'vals_index': 68.83,
        'vals_finance_agent': 67.16,
        'vals_finance_index': 67.05,
        'vals_emb': 76.47,
        'vals_tax_agent': 51.79
      },
      'mean': 186,
      'stddev': 394.7,
      'flag': 'alert'
    },
    {
      'canonId': 'Tencent Hy4',
      'name': 'Hy4',
      'vendor': 'Tencent',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 74.9,
        'deepswe_v11': 74.9,
        'designarena': 1311,
        'hle_diamond': 32.7,
        'vals_index': 57.87,
        'vals_finance_agent': 64.71,
        'vals_finance_index': 58.05,
        'vals_emb': 66.18,
        'vals_tax_agent': 34.4
      },
      'mean': 197.2,
      'stddev': 394.06,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.1 Terra',
      'name': 'gpt-6.1-terra',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1353,
        'frontiercs': 44.8,
        'gpqa_diamond': 94.32,
        'hle_diamond': 47.3,
        'lastexam_v10': 60,
        'vals_index': 59.5,
        'vals_finance_agent': 55.96,
        'vals_finance_index': 53.32,
        'vals_emb': 73.33,
        'vals_tax_agent': 17.08
      },
      'mean': 185.9,
      'stddev': 389.5,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Wonder',
      'name': 'Muse Wonder',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'frontierrsi',
        'hle_diamond',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 78.8,
        'deepswe_v11': 78.8,
        'designarena': 1446,
        'frontiercs': 34.1,
        'frontierrsi': 13.5,
        'hle_diamond': 34.7,
        'posttrainbench': 24.19,
        'vals_index': 62.93,
        'vals_finance_agent': 65.55,
        'vals_finance_index': 61.23,
        'vals_emb': 72.5,
        'vals_tax_agent': 36.27
      },
      'mean': 167.4,
      'stddev': 386.1,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.8 Flash',
      'name': 'Gemini 3.8 Flash',
      'vendor': 'Google',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 73.75,
        'deepswe_v11': 74,
        'designarena': 1344,
        'gpqa_diamond': 95.25,
        'hle_diamond': 33.3,
        'vals_index': 53.54,
        'vals_finance_agent': 65.76,
        'vals_finance_index': 60.46,
        'vals_emb': 72.87,
        'vals_tax_agent': 32.12
      },
      'mean': 190.5,
      'stddev': 384.93,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4.1 Flash',
      'name': 'DeepSeek-V4.1-Flash',
      'vendor': 'DeepSeek',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 74.2,
        'deepswe_v11': 74.2,
        'designarena': 1361,
        'frontiercs': 28.3,
        'gpqa_diamond': 90.9,
        'hle_diamond': 19.1,
        'lastexam_v10': 31.8,
        'vals_finance_agent': 65.43,
        'vals_finance_index': 57.08,
        'vals_emb': 67.76,
        'vals_tax_agent': 26.63
      },
      'mean': 172.4,
      'stddev': 376.55,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 5.5',
      'name': 'Claude Opus 5.5',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'frontierrsi',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 74.2,
        'deepswe_v11': 74.2,
        'designarena': 1444,
        'frontiercs': 53.7,
        'frontierrsi': 31,
        'hle_diamond': 54.6,
        'lastexam_v10': 63.2,
        'posttrainbench': 43.8,
        'vals_index': 68.7,
        'vals_finance_agent': 67.85,
        'vals_finance_index': 65.34,
        'vals_emb': 75.84,
        'vals_tax_agent': 44.54
      },
      'mean': 166.2,
      'stddev': 369.09,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi K3',
      'name': 'kimi-k3',
      'vendor': 'Moonshot',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 69,
        'deepswe_v10': 67.5,
        'designarena': 1408,
        'frontiercs': 27.3,
        'gpqa_diamond': 93.54,
        'hle_diamond': 21.7,
        'lastexam_v10': 51.6,
        'posttrainbench': 31.48,
        'vals_index': 50.95,
        'vals_finance_agent': 60.01,
        'vals_finance_index': 57.96,
        'vals_emb': 71.26,
        'vals_tax_agent': 33.37
      },
      'mean': 157.2,
      'stddev': 361.61,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6 Astra',
      'name': 'GPT-6 Astra',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'frontierrsi',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 73.33,
        'deepswe_v11': 74,
        'designarena': 1444,
        'frontiercs': 51.2,
        'frontierrsi': 18.1,
        'gpqa_diamond': 96.26,
        'hle_diamond': 59.9,
        'lastexam_v10': 59.3,
        'posttrainbench': 41.88,
        'vals_index': 63.55,
        'vals_finance_agent': 60.43,
        'vals_finance_index': 55.64,
        'vals_emb': 72.68,
        'vals_tax_agent': 20.72
      },
      'mean': 156.5,
      'stddev': 357.64,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4.1 Flash 1017',
      'name': 'DeepSeek-V4.1-Flash-1017',
      'vendor': 'DeepSeek',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 75.4,
        'deepswe_v11': 77,
        'designarena': 1341,
        'frontiercs': 26.3,
        'gpqa_diamond': 90.9,
        'hle_diamond': 21.6,
        'lastexam_v10': 35.4,
        'vals_index': 59.66,
        'vals_finance_agent': 62.93,
        'vals_finance_index': 60.89,
        'vals_emb': 69.17,
        'vals_tax_agent': 44.35
      },
      'mean': 163.7,
      'stddev': 355.54,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4 Pro 0813',
      'name': 'DeepSeek V4 Pro 0813',
      'vendor': 'DeepSeek',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 63,
        'deepswe_v10': 35.35,
        'designarena': 1282,
        'gpqa_diamond': 81,
        'hle_diamond': 13.4,
        'lastexam_v10': 27.6,
        'vals_index': 50.81,
        'vals_finance_agent': 57.12,
        'vals_finance_index': 52.94,
        'vals_emb': 65.13,
        'vals_tax_agent': 25.97
      },
      'mean': 159.5,
      'stddev': 355.48,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.1 Sol',
      'name': 'GPT-6.1 Sol',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'frontierrsi',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 75.2,
        'deepswe_v11': 75.2,
        'designarena': 1414,
        'frontiercs': 44,
        'frontierrsi': 19.7,
        'gpqa_diamond': 95.39,
        'hle_diamond': 53.2,
        'lastexam_v10': 58.6,
        'posttrainbench': 38.79,
        'vals_index': 62.26,
        'vals_finance_agent': 61.82,
        'vals_finance_index': 55.81,
        'vals_emb': 71.09,
        'vals_tax_agent': 21.75
      },
      'mean': 153.3,
      'stddev': 350.21,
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
        'designarena',
        'frontiercs',
        'frontierrsi',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 75.5,
        'deepswe_v11': 75.5,
        'deepswe_v10': 75.5,
        'designarena': 1402,
        'frontiercs': 32.3,
        'frontierrsi': 13.6,
        'gpqa_diamond': 94.2,
        'hle_diamond': 29.5,
        'lastexam_v10': 43.2,
        'vals_index': 60.88,
        'vals_finance_agent': 61.49,
        'vals_finance_index': 56.01,
        'vals_emb': 70,
        'vals_tax_agent': 24.87
      },
      'mean': 151,
      'stddev': 347.68,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Argon',
      'name': 'Gemini 4 Argon',
      'vendor': 'Google',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'frontierrsi',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 77.9,
        'deepswe_v11': 77.9,
        'designarena': 1381,
        'frontiercs': 50.2,
        'frontierrsi': 20.9,
        'gpqa_diamond': 96.4,
        'hle_diamond': 56.9,
        'lastexam_v10': 39.5,
        'posttrainbench': 40.44,
        'vals_index': 67.37,
        'vals_finance_agent': 67.66,
        'vals_finance_index': 66,
        'vals_emb': 74.83,
        'vals_tax_agent': 49.22
      },
      'mean': 154.7,
      'stddev': 340.62,
      'flag': 'alert'
    },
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
      'vendor': 'Alibaba',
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
      'canonId': 'Mercury 2.5',
      'name': 'Mercury 2.5',
      'vendor': 'Inception',
      'sources': [
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'gpqa_diamond': 79,
        'hle_diamond': 5.1,
        'vals_tax_agent': 2.49
      },
      'mean': 28.9,
      'stddev': 35.47,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.5 Flash Lite',
      'name': 'Gemini 3.5 Flash-Lite',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'gpqa_diamond': 83.33,
        'hle_diamond': 9.9,
        'vals_tax_agent': 7.25
      },
      'mean': 33.5,
      'stddev': 35.26,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniMax-M2.7',
      'name': 'minimax-m2-7',
      'vendor': 'MiniMax',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 0,
        'gpqa_diamond': 87,
        'lastexam_v10': 14.2,
        'vals_tax_agent': 6.87
      },
      'mean': 27,
      'stddev': 34.99,
      'flag': 'alert'
    },
    {
      'canonId': 'Ling-3.0-Flash',
      'name': 'Ling 3.0 Flash',
      'vendor': 'inclusionAI',
      'sources': [
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'gpqa_diamond': 84.97,
        'hle_diamond': 7.2,
        'vals_tax_agent': 20.6
      },
      'mean': 37.6,
      'stddev': 33.95,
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
      'canonId': 'Gemini 3.1 Pro',
      'name': 'Gemini 3.1 Pro',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond',
        'posttrainbench'
      ],
      'scores': {
        'gpqa_diamond': 94.3,
        'hle_diamond': 31.4,
        'posttrainbench': 18.11
      },
      'mean': 47.9,
      'stddev': 33.23,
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
      'canonId': 'Grok 4.6',
      'name': 'grok-4-6',
      'vendor': 'xAI',
      'sources': [
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 67,
        'gpqa_diamond': 94,
        'hle_diamond': 21.5,
        'vals_tax_agent': 33.66
      },
      'mean': 54,
      'stddev': 28.46,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.8-27B',
      'name': 'Qwen3.8-27B',
      'vendor': 'Alibaba',
      'sources': [
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'gpqa_diamond': 89.2,
        'hle_diamond': 15.3,
        'lastexam_v10': 42.9,
        'vals_tax_agent': 30.89
      },
      'mean': 44.6,
      'stddev': 27.56,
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
      'canonId': 'Claude Opus 4.7',
      'name': 'claude-opus-4-7',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 54,
        'gpqa_diamond': 94.2,
        'lastexam_v10': 42.5,
        'posttrainbench': 24.34,
        'vals_tax_agent': 23.74
      },
      'mean': 47.8,
      'stddev': 25.88,
      'flag': 'alert'
    },
    {
      'canonId': 'Nemotron 3.5 Super VL 120B A12B',
      'name': 'Nemotron 3.5 Super VL 120B A12B',
      'vendor': 'NVIDIA',
      'sources': [
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'gpqa_diamond': 89.52,
        'hle_diamond': 8.8,
        'vals_index': 29.69,
        'vals_finance_agent': 47.73,
        'vals_finance_index': 41.04,
        'vals_emb': 52.77,
        'vals_tax_agent': 11.55
      },
      'mean': 40.2,
      'stddev': 25.54,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling 2 Small',
      'name': 'Inkling 2 Small',
      'vendor': 'Thinking Machines',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'frontiercs',
        'frontierrsi',
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 72.1,
        'deepswe_v11': 72.1,
        'frontiercs': 17.1,
        'frontierrsi': 8.2,
        'gpqa_diamond': 93,
        'hle_diamond': 28.7,
        'vals_index': 54.29,
        'vals_finance_agent': 67.54,
        'vals_finance_index': 61.47,
        'vals_emb': 69.5,
        'vals_tax_agent': 38.91
      },
      'mean': 53,
      'stddev': 25.17,
      'flag': 'alert'
    },
    {
      'canonId': 'Step 5 Preview',
      'name': 'Step 5 Preview',
      'vendor': 'StepFun',
      'sources': [
        'frontiercs',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'frontiercs': 12.3,
        'gpqa_diamond': 93.5,
        'lastexam_v10': 29.5,
        'vals_index': 53.06,
        'vals_finance_agent': 58.9,
        'vals_finance_index': 55.43,
        'vals_emb': 69.55,
        'vals_tax_agent': 27.27
      },
      'mean': 49.9,
      'stddev': 24.37,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling Small',
      'name': 'Inkling-Small',
      'vendor': 'Thinking Machines',
      'sources': [
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'gpqa_diamond': 89.5,
        'hle_diamond': 12.1,
        'vals_index': 26.62,
        'vals_finance_agent': 44.78,
        'vals_finance_index': 36.27,
        'vals_emb': 40.82,
        'vals_tax_agent': 15.39
      },
      'mean': 37.9,
      'stddev': 23.97,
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
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 54,
        'deepswe_v10': 53,
        'gpqa_diamond': 93.43,
        'lastexam_v10': 51.2,
        'posttrainbench': 22.63,
        'vals_tax_agent': 24.86
      },
      'mean': 49.9,
      'stddev': 23.43,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.4 Mini',
      'name': 'gpt-5-4-mini',
      'vendor': 'OpenAI',
      'sources': [
        'deepswe_v10',
        'gpqa_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 24,
        'gpqa_diamond': 64.14,
        'vals_tax_agent': 8.81
      },
      'mean': 32.3,
      'stddev': 23.34,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.8-Max',
      'name': 'qwen3-8-max',
      'vendor': 'Alibaba',
      'sources': [
        'deepswe_v11',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 57,
        'frontiercs': 23.8,
        'gpqa_diamond': 92.6,
        'hle_diamond': 24,
        'lastexam_v10': 52.5,
        'vals_emb': 65.99,
        'vals_tax_agent': 32.1
      },
      'mean': 49.7,
      'stddev': 23.32,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniMax M3.1 Flash',
      'name': 'MiniMax M3.1 Flash',
      'vendor': 'MiniMax',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'frontiercs',
        'hle_diamond',
        'lastexam_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 72.9,
        'deepswe_v11': 73.7,
        'frontiercs': 3.7,
        'hle_diamond': 28.1,
        'lastexam_v10': 55,
        'vals_index': 51.75,
        'vals_finance_agent': 58.83,
        'vals_finance_index': 55.91,
        'vals_emb': 67.84,
        'vals_tax_agent': 32.14
      },
      'mean': 50,
      'stddev': 21.18,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.3-Flash',
      'name': 'glm-5-3-flash',
      'vendor': 'zAI',
      'sources': [
        'deepswe_v11',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 63,
        'frontiercs': 25.3,
        'gpqa_diamond': 90.15,
        'hle_diamond': 18.2,
        'lastexam_v10': 26.3,
        'posttrainbench': 36.79,
        'vals_index': 49.48,
        'vals_finance_agent': 60.59,
        'vals_finance_index': 55.83,
        'vals_emb': 66.25,
        'vals_tax_agent': 31.55
      },
      'mean': 47.6,
      'stddev': 20.94,
      'flag': 'alert'
    },
    {
      'canonId': 'Mistral Large 4',
      'name': 'Mistral Large 4',
      'vendor': 'Mistral',
      'sources': [
        'hle_diamond',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'hle_diamond': 17.3,
        'vals_finance_agent': 61.38,
        'vals_finance_index': 56.9,
        'vals_emb': 68.97,
        'vals_tax_agent': 30.39
      },
      'mean': 47,
      'stddev': 19.73,
      'flag': 'alert'
    },
    {
      'canonId': 'MiMo-V2.6-Flash',
      'name': 'MiMo-V2.6-Flash',
      'vendor': 'Xiaomi',
      'sources': [
        'hle_diamond',
        'lastexam_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'hle_diamond': 13.7,
        'lastexam_v10': 27.6,
        'vals_index': 52.09,
        'vals_finance_agent': 63.32,
        'vals_finance_index': 57.15,
        'vals_emb': 68.88,
        'vals_tax_agent': 28.51
      },
      'mean': 44.5,
      'stddev': 19.48,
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
        'lastexam_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 71.9,
        'deepswe_v11': 71.9,
        'hle_diamond': 15.2,
        'lastexam_v10': 31.6,
        'vals_index': 55.32,
        'vals_finance_agent': 64.26,
        'vals_finance_index': 57.85,
        'vals_emb': 67.35,
        'vals_tax_agent': 32.39
      },
      'mean': 52,
      'stddev': 19.37,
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
        'lastexam_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 64.3,
        'deepswe_v10': 64.3,
        'gpqa_diamond': 92.3,
        'lastexam_v10': 22.8,
        'vals_index': 51.29,
        'vals_finance_agent': 61.62,
        'vals_finance_index': 57.51,
        'vals_emb': 68.95,
        'vals_tax_agent': 32.62
      },
      'mean': 57.3,
      'stddev': 19.19,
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
      'canonId': 'MiniMax M4',
      'name': 'MiniMax M4',
      'vendor': 'MiniMax',
      'sources': [
        'frontiercs',
        'frontierrsi',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'frontiercs': 46.6,
        'frontierrsi': 15.7,
        'vals_index': 61.65,
        'vals_finance_agent': 66.67,
        'vals_finance_index': 63.74,
        'vals_emb': 72.83,
        'vals_tax_agent': 44.51
      },
      'mean': 53.1,
      'stddev': 18.03,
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
      'canonId': 'Inkling Mini 1117',
      'name': 'Inkling Mini 1117',
      'vendor': '其他',
      'sources': [
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'vals_index': 44.03,
        'vals_finance_agent': 56.54,
        'vals_finance_index': 50.05,
        'vals_emb': 66.02,
        'vals_tax_agent': 14.12
      },
      'mean': 46.2,
      'stddev': 17.6,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.3',
      'name': 'glm-5-3',
      'vendor': 'zAI',
      'sources': [
        'deepswe_v11',
        'frontiercs',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 69,
        'frontiercs': 34.3,
        'hle_diamond': 22.3,
        'lastexam_v10': 28.5,
        'posttrainbench': 34.52,
        'vals_index': 58.4,
        'vals_finance_agent': 65,
        'vals_finance_index': 61.41,
        'vals_emb': 69.11,
        'vals_tax_agent': 43.33
      },
      'mean': 48.6,
      'stddev': 17.01,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Ember',
      'name': 'Muse Ember',
      'vendor': 'Meta',
      'sources': [
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'hle_diamond': 25.1,
        'vals_index': 58.07,
        'vals_finance_agent': 63.83,
        'vals_finance_index': 60.91,
        'vals_emb': 72.17,
        'vals_tax_agent': 38.23
      },
      'mean': 53.1,
      'stddev': 16.17,
      'flag': 'alert'
    },
    {
      'canonId': 'Amazon Ergo',
      'name': 'Ergo 1.0',
      'vendor': 'Amazon',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 74.2,
        'deepswe_v10': 74.2,
        'vals_index': 56.24,
        'vals_finance_agent': 61.72,
        'vals_finance_index': 55,
        'vals_emb': 67.82,
        'vals_tax_agent': 23.73
      },
      'mean': 59,
      'stddev': 16.1,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen4-Max',
      'name': 'Qwen4-Max',
      'vendor': 'Alibaba',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'frontiercs',
        'hle_diamond',
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 75.7,
        'deepswe_v11': 75.7,
        'frontiercs': 43.7,
        'hle_diamond': 44.9,
        'posttrainbench': 36.72,
        'vals_index': 61.66,
        'vals_finance_agent': 66.68,
        'vals_finance_index': 61.99,
        'vals_emb': 70.83,
        'vals_tax_agent': 40.35
      },
      'mean': 57.8,
      'stddev': 14.27,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Wonder Full',
      'name': 'Muse Wonder Full',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 79,
        'deepswe_v11': 79,
        'hle_diamond': 48.5,
        'vals_index': 64.67,
        'vals_finance_agent': 67.58,
        'vals_finance_index': 64.55,
        'vals_emb': 75,
        'vals_tax_agent': 43
      },
      'mean': 65.2,
      'stddev': 12.53,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.8-Max Internal',
      'name': 'Qwen3.8 Max Internal',
      'vendor': 'Alibaba',
      'sources': [
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'vals_index': 57.47,
        'vals_finance_agent': 58.83,
        'vals_finance_index': 61.66,
        'vals_emb': 71.98,
        'vals_tax_agent': 49.66
      },
      'mean': 59.9,
      'stddev': 7.22,
      'flag': 'warn'
    },
    {
      'canonId': 'Cobalt C High 1p00',
      'name': 'Cobalt C High 1p00',
      'vendor': '其他',
      'sources': [
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'vals_index': 69.23,
        'vals_finance_agent': 68.56,
        'vals_finance_index': 68.32,
        'vals_emb': 76.46,
        'vals_tax_agent': 54.89
      },
      'mean': 67.5,
      'stddev': 6.99,
      'flag': 'warn'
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
      'total': 98,
      'complete': 98,
      'modelCount': 98,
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
    'designarena': {
      'rate': 1,
      'total': 209,
      'complete': 209,
      'modelCount': 209,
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
    'frontiercs': {
      'rate': 1,
      'total': 26,
      'complete': 26,
      'modelCount': 26,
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
    'frontierrsi': {
      'rate': 1,
      'total': 14,
      'complete': 14,
      'modelCount': 14,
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
      'total': 270,
      'complete': 270,
      'modelCount': 270,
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
      'total': 106,
      'complete': 106,
      'modelCount': 106,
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
      'total': 58,
      'complete': 58,
      'modelCount': 58,
      'missingFields': {},
      'flag': 'ok'
    },
    'nl2repo': {
      'rate': 1,
      'total': 62,
      'complete': 62,
      'modelCount': 62,
      'missingFields': {},
      'flag': 'ok'
    },
    'octathlon': {
      'rate': 1,
      'total': 29,
      'complete': 29,
      'modelCount': 29,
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
    'posttrainbench': {
      'rate': 1,
      'total': 28,
      'complete': 28,
      'modelCount': 28,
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
      'total': 110,
      'complete': 110,
      'modelCount': 110,
      'missingFields': {},
      'flag': 'ok'
    },
    'tbench_v21': {
      'rate': 1,
      'total': 85,
      'complete': 85,
      'modelCount': 85,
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
    'vals_index': {
      'rate': 1,
      'total': 45,
      'complete': 45,
      'modelCount': 45,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_finance_agent': {
      'rate': 1,
      'total': 48,
      'complete': 48,
      'modelCount': 48,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_finance_index': {
      'rate': 1,
      'total': 48,
      'complete': 48,
      'modelCount': 48,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_emb': {
      'rate': 1,
      'total': 50,
      'complete': 50,
      'modelCount': 50,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_tax_agent': {
      'rate': 1,
      'total': 93,
      'complete': 93,
      'modelCount': 93,
      'missingFields': {},
      'flag': 'ok'
    }
  },
  'timeliness': {
    'aa_coding_agents': {
      'updated': '2026-11-13',
      'ageDays': 21,
      'flag': 'alert',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'aicodingdaily': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 7,
      'alertAgeDays': 14
    },
    'apex': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arc_agi_2': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'datalearner': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arcagi3': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arena_agent': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 7,
      'alertAgeDays': 14
    },
    'arena_webdev': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arenaofbias': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'automationbench': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'bench_catalog': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'benchcad': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'critpt': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'cursorbench': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'deepswe_v11': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'deepswe_v10': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'designarena': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercode': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercode_v11': {
      'updated': '2026-11-30',
      'ageDays': 4,
      'flag': 'warn',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercs': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiermath_v2': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'frontierrsi': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontierswe': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'gpqa_diamond': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'hle': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'hle_diamond': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'lastexam': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'lastexam_v10': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'llm2014': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'modeldial': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'nl2repo': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'octathlon': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'osworld': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'posttrainbench': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'programbench': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench_v21': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench_v3': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbscience': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_codemigration': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'vals_index': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_finance_agent': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_finance_index': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_emb': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_tax_agent': {
      'updated': '2026-12-04',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_vibe_code': {
      'updated': '2026-11-19',
      'ageDays': 15,
      'flag': 'warn',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    }
  },
  'alerts': [
    {
      'level': 'error',
      'dimension': 'timeliness',
      'sourceId': 'aa_coding_agents',
      'message': '数据已 21 天未更新(>7 天)'
    },
    {
      'level': 'warn',
      'dimension': 'timeliness',
      'sourceId': 'frontiercode_v11',
      'message': '数据已 4 天未更新(>3 天)'
    },
    {
      'level': 'warn',
      'dimension': 'timeliness',
      'sourceId': 'vals_vibe_code',
      'message': '数据已 15 天未更新(>14 天)'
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
      'sourceId': 'deepswe_v11,designarena,vals_tax_agent',
      'message': 'muse-spark-1-2 跨源分数标准差 619.54(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,vals_tax_agent',
      'message': 'mimo-v2-5-pro 跨源分数标准差 612.72(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,vals_tax_agent',
      'message': 'grok-4.3 跨源分数标准差 609.91(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,lastexam_v10,vals_tax_agent',
      'message': 'mimo-v2.5 跨源分数标准差 607.35(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'inkling-2-mini 跨源分数标准差 606.44(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'glm-5 跨源分数标准差 601(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,hle_diamond',
      'message': 'kimi-k2-7-code 跨源分数标准差 599.71(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond',
      'message': 'claude-opus-4-6 跨源分数标准差 599.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'claude-opus-4-5 跨源分数标准差 598.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'kimi-k2.5 跨源分数标准差 595.2(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond',
      'message': 'nemotron-3.5-super-vl 跨源分数标准差 588.6(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'glm-4.7 跨源分数标准差 586.15(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,vals_tax_agent',
      'message': 'gemini-3-flash-preview 跨源分数标准差 575.39(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'claude-sonnet-4-5 跨源分数标准差 575.15(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'glm-4.7-flash 跨源分数标准差 571.9(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'claude-opus-4 跨源分数标准差 565.95(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'glm-4.5 跨源分数标准差 563.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'glm-4.6 跨源分数标准差 563(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'deepseek-v3p2 跨源分数标准差 560.8(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'gpt-5-high 跨源分数标准差 559.66(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'gpt-5.1-high 跨源分数标准差 556.62(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'gemini-3-6-flash 跨源分数标准差 554.46(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'gemini-2.5-pro 跨源分数标准差 553.3(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'qwen3.5-397b-a17b 跨源分数标准差 553.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'qwen3.7-plus 跨源分数标准差 553.09(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'claude-sonnet-4 跨源分数标准差 552.05(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'glm-4.5-air 跨源分数标准差 551.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'claude-sonnet-5 跨源分数标准差 546.91(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'muse-glimmer-30b 跨源分数标准差 546.12(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,vals_tax_agent',
      'message': 'mistral-medium-3.5 跨源分数标准差 545.61(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'gpt-5-mini 跨源分数标准差 542(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'nemotron-3-ultra-550b-a55b 跨源分数标准差 535.65(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'gpt-5-nano 跨源分数标准差 532.71(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'qwen3-max 跨源分数标准差 531.3(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'trinity-large-thinking 跨源分数标准差 527.27(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'gemini-3-7-flash 跨源分数标准差 519.78(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'gpt-6-sol 跨源分数标准差 519.41(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,posttrainbench',
      'message': 'gemini-4-neon 跨源分数标准差 513.83(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'qwen3-7-max 跨源分数标准差 511.78(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'kimi-k2-6 跨源分数标准差 511.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'claude-sonnet-4-6 跨源分数标准差 509.97(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'gemini-2.5-flash 跨源分数标准差 508.1(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'gemini-3-5-flash 跨源分数标准差 506.39(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'grok-3 跨源分数标准差 506.3(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'grok-4-fast-reasoning 跨源分数标准差 502.65(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'gpt-4.1 跨源分数标准差 499.85(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'qwen3-6-plus 跨源分数标准差 499.21(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,hle_diamond,vals_tax_agent',
      'message': 'claude-haiku-4-5 跨源分数标准差 498.64(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'qwen3-235B-a22B-thinking-2507 跨源分数标准差 495.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'mercury-2 跨源分数标准差 485.2(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'qwen3-235b-a22b 跨源分数标准差 484.95(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'gpt-4.1-mini 跨源分数标准差 484.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'grok-4 跨源分数标准差 484(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'claude-fable-5 跨源分数标准差 483.67(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'mistral-large-4-oss 跨源分数标准差 476.62(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'gpt-4.1-nano 跨源分数标准差 476.35(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'Muse Spark 1.3 跨源分数标准差 473.71(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond',
      'message': 'Hy3 跨源分数标准差 471.77(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'gemini-3.1-flash-lite-preview 跨源分数标准差 469.41(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,posttrainbench,vals_emb,vals_tax_agent',
      'message': 'claude-fable-5-1 跨源分数标准差 463.44(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'gemini-3-1-pro-preview 跨源分数标准差 463.2(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'qwen3-30b-a3b 跨源分数标准差 463.1(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'gpt-oss-120b 跨源分数标准差 453.64(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'grok-3-mini 跨源分数标准差 451.9(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'DeepSeek-V4-Flash-0731 跨源分数标准差 451.44(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'claude-haiku-5-5 跨源分数标准差 450.4(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench',
      'message': 'glm-5-2 跨源分数标准差 449.63(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'gpt-5-5 跨源分数标准差 437.33(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench',
      'message': 'gpt-5-4 跨源分数标准差 436.35(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'claude-opus-4-8 跨源分数标准差 435.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'Claude Opus 5 跨源分数标准差 433.75(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'muse-spark-open 跨源分数标准差 429.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'gpt-5-6-terra 跨源分数标准差 428.82(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'mercury-3 跨源分数标准差 428.61(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'gpt-5-6-luna 跨源分数标准差 426.61(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'claude-sonnet-5-5 跨源分数标准差 426.01(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'gpt-6.2-sol 跨源分数标准差 423.12(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontierrsi,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'grok-4.7 跨源分数标准差 421.84(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'gpt-6-luna 跨源分数标准差 417.94(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'gpt-4o 跨源分数标准差 415.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'gemini-4-hydrogen 跨源分数标准差 414.97(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'GPT-5.6 Sol 跨源分数标准差 414.82(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,hle_diamond,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'minimax-m3 跨源分数标准差 412(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Hy4 flash 跨源分数标准差 406.02(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'beam-1.0 跨源分数标准差 405.79(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontierrsi,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Fable 5.2 跨源分数标准差 402.59(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'gpt-6.2-astra 跨源分数标准差 401.79(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'inkling 跨源分数标准差 399.23(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'gemini-4-carbon 跨源分数标准差 394.7(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Hy4 跨源分数标准差 394.06(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'gpt-6.1-terra 跨源分数标准差 389.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Wonder 跨源分数标准差 386.1(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini 3.8 Flash 跨源分数标准差 384.93(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'DeepSeek-V4.1-Flash 跨源分数标准差 376.55(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Opus 5.5 跨源分数标准差 369.09(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'kimi-k3 跨源分数标准差 361.61(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6 Astra 跨源分数标准差 357.64(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'DeepSeek-V4.1-Flash-1017 跨源分数标准差 355.54(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'DeepSeek V4 Pro 0813 跨源分数标准差 355.48(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6.1 Sol 跨源分数标准差 350.21(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Kimi K3.1 Pro 跨源分数标准差 347.68(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini 4 Argon 跨源分数标准差 340.62(>10)'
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
      'message': 'Qwen3.6-35B-A3B 跨源分数标准差 38.97(>10)'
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
      'message': 'Gemma 4 26B A4B 跨源分数标准差 38.05(>10)'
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
      'sourceId': 'gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'Mercury 2.5 跨源分数标准差 35.47(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'Gemini 3.5 Flash-Lite 跨源分数标准差 35.26(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'minimax-m2-7 跨源分数标准差 34.99(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'Ling 3.0 Flash 跨源分数标准差 33.95(>10)'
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
      'sourceId': 'gpqa_diamond,hle_diamond,posttrainbench',
      'message': 'Gemini 3.1 Pro 跨源分数标准差 33.23(>10)'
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
      'message': 'glm-5-1 跨源分数标准差 30.05(>10)'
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
      'sourceId': 'deepswe_v11,gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'grok-4-6 跨源分数标准差 28.46(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'Qwen3.8-27B 跨源分数标准差 27.56(>10)'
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
      'sourceId': 'deepswe_v10,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'claude-opus-4-7 跨源分数标准差 25.88(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Nemotron 3.5 Super VL 120B A12B 跨源分数标准差 25.54(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Inkling 2 Small 跨源分数标准差 25.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'frontiercs,gpqa_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Step 5 Preview 跨源分数标准差 24.37(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Inkling-Small 跨源分数标准差 23.97(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'grok-4-5 跨源分数标准差 23.43(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,gpqa_diamond,vals_tax_agent',
      'message': 'gpt-5-4-mini 跨源分数标准差 23.34(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_emb,vals_tax_agent',
      'message': 'qwen3-8-max 跨源分数标准差 23.32(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,frontiercs,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiniMax M3.1 Flash 跨源分数标准差 21.18(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'glm-5-3-flash 跨源分数标准差 20.94(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'hle_diamond,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Mistral Large 4 跨源分数标准差 19.73(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiMo-V2.6-Flash 跨源分数标准差 19.48(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiMo-V2.6-Pro 跨源分数标准差 19.37(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Hy4 preview 跨源分数标准差 19.19(>10)'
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
      'sourceId': 'frontiercs,frontierrsi,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiniMax M4 跨源分数标准差 18.03(>10)'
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
      'sourceId': 'vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Inkling Mini 1117 跨源分数标准差 17.6(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,frontiercs,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'glm-5-3 跨源分数标准差 17.01(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Ember 跨源分数标准差 16.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Ergo 1.0 跨源分数标准差 16.1(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,frontiercs,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Qwen4-Max 跨源分数标准差 14.27(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Wonder Full 跨源分数标准差 12.53(>10)'
    }
  ]
};
