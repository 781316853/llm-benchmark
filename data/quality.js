// 数据质量报告(由 scripts/lib/quality-report.js 生成)
// 三维交叉验证:一致性(跨源分数标准差)/ 完整性(必填字段齐全率)/ 时效性(数据新鲜度)
// generatedAt=2026-12-09;overallScore 为各源完整性均权(0-1)
// 注:前端暂不展示,仅供抓取端记录与 CI 日志溯源。
window.QUALITY = {
  'generatedAt': '2026-12-09',
  'overallScore': 0.973,
  'sources': [
    {
      'id': 'aa_coding_agents',
      'name': 'AA Coding Agent Index v2.0',
      'status': 'error',
      'modelCount': 36,
      'updated': '2026-11-13',
      'ageDays': 26,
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
      'modelCount': 68,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arc_agi_2',
      'name': 'ARC-AGI-2',
      'status': 'ok',
      'modelCount': 149,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arena_agent',
      'name': 'Agent Arena (LMArena)',
      'status': 'ok',
      'modelCount': 75,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arena_webdev',
      'name': 'Code Arena WebDev (LMArena)',
      'status': 'ok',
      'modelCount': 117,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arenaofbias',
      'name': '亿模亿样 模型效果对比',
      'status': 'ok',
      'modelCount': 100,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 0.824,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'cad_arena',
      'name': 'CAD Arena',
      'status': 'ok',
      'modelCount': 13,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'critpt',
      'name': 'CritPt',
      'status': 'ok',
      'modelCount': 222,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'cursorbench',
      'name': 'CursorBench',
      'status': 'ok',
      'modelCount': 20,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'designarena',
      'name': 'DesignArena',
      'status': 'ok',
      'modelCount': 212,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'ageDays': 9,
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
      'modelCount': 27,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontiermath_v2',
      'name': 'FrontierMath v2',
      'status': 'ok',
      'modelCount': 77,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'hle_diamond',
      'name': 'HLE-Diamond',
      'status': 'ok',
      'modelCount': 112,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'lastexam_v10',
      'name': 'Agents\' Last Exam v1.0',
      'status': 'ok',
      'modelCount': 46,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'llm2014',
      'name': 'llm2014',
      'status': 'ok',
      'modelCount': 163,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 0,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'modeldial',
      'name': 'ModelDial 雷达',
      'status': 'ok',
      'modelCount': 62,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'octathlon',
      'name': 'AI 十项全能',
      'status': 'ok',
      'modelCount': 31,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbench',
      'name': 'Terminal-Bench',
      'status': 'ok',
      'modelCount': 111,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbscience',
      'name': 'Terminal-Bench-Science 0.1',
      'status': 'ok',
      'modelCount': 13,
      'updated': '2026-12-09',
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
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_index',
      'name': 'Vals Index',
      'status': 'ok',
      'modelCount': 47,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_finance_agent',
      'name': 'Finance Agent v2.1',
      'status': 'ok',
      'modelCount': 50,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_finance_index',
      'name': 'Vals Finance Index',
      'status': 'ok',
      'modelCount': 50,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_emb',
      'name': 'Excel Modeling Benchmark v1.1',
      'status': 'ok',
      'modelCount': 52,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_tax_agent',
      'name': 'Tax Agent Bench',
      'status': 'ok',
      'modelCount': 95,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_vibe_code',
      'name': 'Vibe Code Bench v1.1',
      'status': 'ok',
      'modelCount': 55,
      'updated': '2026-12-09',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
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
        'designarena': 1360,
        'vals_tax_agent': 32.8
      },
      'mean': 482.6,
      'stddev': 620.48,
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
        'designarena': 1316,
        'vals_tax_agent': 11.5
      },
      'mean': 448.8,
      'stddev': 613.19,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.3',
      'name': 'Grok 4.3',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1227,
        'vals_tax_agent': 6.18
      },
      'mean': 616.6,
      'stddev': 610.41,
      'flag': 'alert'
    },
    {
      'canonId': 'MiMo-V2.5',
      'name': 'MiMo-V2.5',
      'vendor': 'Xiaomi',
      'sources': [
        'designarena',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1305,
        'lastexam_v10': 23.6,
        'vals_tax_agent': 7.77
      },
      'mean': 445.5,
      'stddev': 607.82,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling 2 Mini',
      'name': 'Inkling 2 Mini',
      'vendor': 'Thinking Machines Lab',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1338,
        'gpqa_diamond': 86.9,
        'hle_diamond': 15.2
      },
      'mean': 480,
      'stddev': 607.38,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM 5',
      'name': 'GLM 5',
      'vendor': 'zAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1289,
        'gpqa_diamond': 86
      },
      'mean': 687.5,
      'stddev': 601.5,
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
        'designarena': 1296,
        'hle_diamond': 14.8
      },
      'mean': 447.3,
      'stddev': 600.18,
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
        'designarena': 1330.5,
        'gpqa_diamond': 91.31
      },
      'mean': 483.3,
      'stddev': 599.64,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 4.5',
      'name': 'Claude Opus 4.5',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1285,
        'gpqa_diamond': 87
      },
      'mean': 686,
      'stddev': 599,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi K2.5',
      'name': 'Kimi K2.5 (Thinking)',
      'vendor': 'Moonshot',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1279,
        'gpqa_diamond': 87.6
      },
      'mean': 683.3,
      'stddev': 595.7,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen4 35B A3B',
      'name': 'Qwen4-35B-A3B',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1298,
        'gpqa_diamond': 86.9,
        'hle_diamond': 11.1
      },
      'mean': 465.3,
      'stddev': 589.6,
      'flag': 'alert'
    },
    {
      'canonId': 'Nemotron 3.5 Super VL',
      'name': 'Nemotron 3.5 Super VL',
      'vendor': 'NVIDIA',
      'sources': [
        'designarena',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1187,
        'hle_diamond': 8.8
      },
      'mean': 597.9,
      'stddev': 589.1,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM 4.7',
      'name': 'GLM 4.7',
      'vendor': 'zAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1259,
        'gpqa_diamond': 85.7
      },
      'mean': 672.4,
      'stddev': 586.65,
      'flag': 'alert'
    },
    {
      'canonId': 'Meta Muse Spark 1.1',
      'name': 'muse-spark-1-1',
      'vendor': 'Meta',
      'sources': [
        'deepswe_v11',
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'deepswe_v11': 53,
        'designarena': 1305.5,
        'gpqa_diamond': 89.5
      },
      'mean': 482.7,
      'stddev': 582.02,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniMax M2.5',
      'name': 'MiniMax M2.5',
      'vendor': 'MiniMax',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1249,
        'gpqa_diamond': 85.2
      },
      'mean': 667.1,
      'stddev': 581.9,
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
        'designarena': 1230,
        'vals_tax_agent': 11.84
      },
      'mean': 415.6,
      'stddev': 575.87,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 4.5',
      'name': 'Claude Sonnet 4.5',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1225,
        'gpqa_diamond': 73.7
      },
      'mean': 649.4,
      'stddev': 575.65,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM 4.7 Flash',
      'name': 'GLM 4.7 Flash',
      'vendor': 'zAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1220,
        'gpqa_diamond': 75.2
      },
      'mean': 647.6,
      'stddev': 572.4,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 4',
      'name': 'Claude Opus 4',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1203,
        'gpqa_diamond': 70.1
      },
      'mean': 636.6,
      'stddev': 566.45,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V3.2 Exp',
      'name': 'DeepSeek-V3.2-Exp',
      'vendor': 'DeepSeek',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1212,
        'gpqa_diamond': 79.9
      },
      'mean': 646,
      'stddev': 566.05,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM 4.5',
      'name': 'GLM 4.5',
      'vendor': '智谱AI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1207,
        'gpqa_diamond': 79.1
      },
      'mean': 643.1,
      'stddev': 563.95,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM 4.6',
      'name': 'GLM 4.6',
      'vendor': 'zAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1208,
        'gpqa_diamond': 81
      },
      'mean': 644.5,
      'stddev': 563.5,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V3.2',
      'name': 'DeepSeek-V3.2',
      'vendor': 'DeepSeek',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1205,
        'gpqa_diamond': 82.4
      },
      'mean': 643.7,
      'stddev': 561.3,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5',
      'name': 'GPT-5 (High)',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1206.5,
        'gpqa_diamond': 86.17
      },
      'mean': 646.3,
      'stddev': 560.16,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.1',
      'name': 'GPT-5.1 (High)',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1199.25,
        'gpqa_diamond': 88.1
      },
      'mean': 643.7,
      'stddev': 555.58,
      'flag': 'alert'
    },
    {
      'canonId': 'Solar Pro 4',
      'name': 'Solar Pro 4',
      'vendor': 'Upstage',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1223,
        'gpqa_diamond': 89,
        'hle_diamond': 4.7
      },
      'mean': 438.9,
      'stddev': 555.51,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.2',
      'name': 'GPT-5.2 (Medium)',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1204,
        'gpqa_diamond': 93.2
      },
      'mean': 648.6,
      'stddev': 555.4,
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
        'designarena': 1333,
        'gpqa_diamond': 94.13,
        'vals_tax_agent': 18.04
      },
      'mean': 373,
      'stddev': 554.9,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 2.5 Pro',
      'name': 'Gemini 2.5 Pro',
      'vendor': 'Google',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1194,
        'gpqa_diamond': 86.4
      },
      'mean': 640.2,
      'stddev': 553.8,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.5 397B A17B',
      'name': 'Qwen3.5 397B A17B',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1223,
        'gpqa_diamond': 88.4,
        'hle_diamond': 12.4
      },
      'mean': 441.3,
      'stddev': 553.64,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.7-Plus',
      'name': 'Qwen3.7 Plus',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1312,
        'gpqa_diamond': 81.82,
        'hle_diamond': 13.9,
        'vals_tax_agent': 10.47
      },
      'mean': 354.5,
      'stddev': 553.52,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 4',
      'name': 'Claude Sonnet 4',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1180.5,
        'gpqa_diamond': 75.4
      },
      'mean': 628,
      'stddev': 552.55,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V3.1',
      'name': 'DeepSeek-V3.1 (Thinking)',
      'vendor': 'DeepSeek',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1184.5,
        'gpqa_diamond': 80.1
      },
      'mean': 632.3,
      'stddev': 552.2,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM 4.5 Air',
      'name': 'GLM 4.5 Air',
      'vendor': 'zAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1179,
        'gpqa_diamond': 75
      },
      'mean': 627,
      'stddev': 552,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.1',
      'name': 'glm-5-1',
      'vendor': 'zAI',
      'sources': [
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'deepswe_v10': 18,
        'designarena': 1314,
        'gpqa_diamond': 86.2,
        'lastexam_v10': 28.1
      },
      'mean': 361.6,
      'stddev': 550.5,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek-R1-0528',
      'name': 'DeepSeek-R1-0528',
      'vendor': 'DeepSeek-AI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1180,
        'gpqa_diamond': 81
      },
      'mean': 630.5,
      'stddev': 549.5,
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
        'designarena': 1321,
        'gpqa_diamond': 90.53,
        'vals_tax_agent': 29.37
      },
      'mean': 373.7,
      'stddev': 547.34,
      'flag': 'alert'
    },
    {
      'canonId': 'Mistral Medium 3.5',
      'name': 'Mistral Medium 3.5',
      'vendor': 'Mistral',
      'sources': [
        'designarena',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1163,
        'hle_diamond': 4.7,
        'vals_tax_agent': 4.48
      },
      'mean': 390.7,
      'stddev': 546.08,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Glimmer',
      'name': 'Muse Glimmer 30B (xhigh)',
      'vendor': 'Meta',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1202,
        'gpqa_diamond': 83.5,
        'hle_diamond': 9.1
      },
      'mean': 431.5,
      'stddev': 545.65,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5 Mini',
      'name': 'GPT-5 mini (Default)',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1154,
        'gpqa_diamond': 69
      },
      'mean': 611.5,
      'stddev': 542.5,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V3 0324',
      'name': 'DeepSeek-V3-0324',
      'vendor': 'DeepSeek',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1150,
        'gpqa_diamond': 68.4
      },
      'mean': 609.2,
      'stddev': 540.8,
      'flag': 'alert'
    },
    {
      'canonId': 'Nemotron 3 Ultra',
      'name': 'Nemotron 3 Ultra',
      'vendor': 'NVIDIA',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1183,
        'gpqa_diamond': 87,
        'hle_diamond': 8.5
      },
      'mean': 426.2,
      'stddev': 536.12,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5 Nano',
      'name': 'GPT-5 nano (Default)',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1124,
        'gpqa_diamond': 57.58
      },
      'mean': 590.8,
      'stddev': 533.21,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3-Max',
      'name': 'Qwen3 Max',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1151,
        'gpqa_diamond': 87.4
      },
      'mean': 619.2,
      'stddev': 531.8,
      'flag': 'alert'
    },
    {
      'canonId': 'Trinity Large',
      'name': 'Trinity Large Thinking',
      'vendor': 'Arcee AI',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1159,
        'gpqa_diamond': 76.3,
        'hle_diamond': 6
      },
      'mean': 413.8,
      'stddev': 527.74,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6 Sol',
      'name': 'GPT-6 Sol',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1351,
        'gpqa_diamond': 94.32,
        'hle_diamond': 32.8,
        'lastexam_v10': 58.6,
        'vals_tax_agent': 15
      },
      'mean': 310.3,
      'stddev': 521.01,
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
        'designarena': 1351,
        'gpqa_diamond': 94.82,
        'lastexam_v10': 26.3,
        'vals_tax_agent': 22.8
      },
      'mean': 312,
      'stddev': 520.18,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4 Fast',
      'name': 'Grok 4 Fast',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1116.5,
        'gpqa_diamond': 85.7
      },
      'mean': 601.1,
      'stddev': 515.4,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Neon',
      'name': 'Gemini 4 Neon',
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
        'designarena': 1433,
        'frontiercs': 57.2,
        'frontierrsi': 32.5,
        'gpqa_diamond': 96.28,
        'hle_diamond': 65.2,
        'posttrainbench': 40.61
      },
      'mean': 287.5,
      'stddev': 512.7,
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
        'designarena': 1315,
        'gpqa_diamond': 90.5,
        'lastexam_v10': 21.7,
        'vals_tax_agent': 12.4
      },
      'mean': 292.7,
      'stddev': 511.9,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.6',
      'name': 'grok-4-6',
      'vendor': 'xAI',
      'sources': [
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 67,
        'designarena': 1332,
        'gpqa_diamond': 94,
        'hle_diamond': 21.5,
        'vals_tax_agent': 33.66
      },
      'mean': 309.6,
      'stddev': 511.82,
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
        'designarena': 1319,
        'gpqa_diamond': 89.9,
        'vals_tax_agent': 25.84
      },
      'mean': 299.3,
      'stddev': 510.37,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 2.5 Flash',
      'name': 'Gemini 2.5 Flash',
      'vendor': 'Google',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1100,
        'gpqa_diamond': 82.8
      },
      'mean': 591.4,
      'stddev': 508.6,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 3',
      'name': 'Grok 3',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1094,
        'gpqa_diamond': 80.4
      },
      'mean': 587.2,
      'stddev': 506.8,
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
        'designarena': 1310,
        'gpqa_diamond': 92.8,
        'vals_tax_agent': 21.65
      },
      'mean': 297.7,
      'stddev': 506.79,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniMax-M2.7',
      'name': 'minimax-m2-7',
      'vendor': 'MiniMax',
      'sources': [
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 0,
        'designarena': 1276,
        'gpqa_diamond': 87,
        'lastexam_v10': 14.2,
        'vals_tax_agent': 6.87
      },
      'mean': 276.8,
      'stddev': 500.57,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-4.1',
      'name': 'GPT-4.1',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1067,
        'gpqa_diamond': 66.3
      },
      'mean': 566.7,
      'stddev': 500.35,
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
        'designarena': 1278,
        'gpqa_diamond': 90.4,
        'lastexam_v10': 24.6,
        'vals_tax_agent': 7.68
      },
      'mean': 280.7,
      'stddev': 499.61,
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
        'designarena': 1157,
        'hle_diamond': 4.5,
        'vals_tax_agent': 5.86
      },
      'mean': 291.8,
      'stddev': 499.51,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi K2',
      'name': 'Kimi K2',
      'vendor': 'Moonshot',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1074,
        'gpqa_diamond': 79.8
      },
      'mean': 576.9,
      'stddev': 497.1,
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
        'designarena': 1073,
        'gpqa_diamond': 81.1
      },
      'mean': 577.1,
      'stddev': 495.95,
      'flag': 'alert'
    },
    {
      'canonId': 'OpenAI o3',
      'name': 'o3',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1061,
        'gpqa_diamond': 83.3
      },
      'mean': 572.2,
      'stddev': 488.85,
      'flag': 'alert'
    },
    {
      'canonId': 'Mercury 2',
      'name': 'Mercury 2',
      'vendor': 'Inception',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1045,
        'gpqa_diamond': 73.6
      },
      'mean': 559.3,
      'stddev': 485.7,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3 235B',
      'name': 'Qwen3-235B-A22B',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1042,
        'gpqa_diamond': 71.1
      },
      'mean': 556.6,
      'stddev': 485.45,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-4.1 Mini',
      'name': 'GPT-4.1 mini',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1035,
        'gpqa_diamond': 65
      },
      'mean': 550,
      'stddev': 485,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4',
      'name': 'Grok 4',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1056,
        'gpqa_diamond': 87
      },
      'mean': 571.5,
      'stddev': 484.5,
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
        'designarena': 1354,
        'gpqa_diamond': 85.86,
        'lastexam_v10': 48.7,
        'posttrainbench': 37.27,
        'vals_tax_agent': 38.28
      },
      'mean': 272.4,
      'stddev': 484.04,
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
        'designarena': 1243,
        'gpqa_diamond': 90.4,
        'hle_diamond': 11.6
      },
      'mean': 280.2,
      'stddev': 482.15,
      'flag': 'alert'
    },
    {
      'canonId': 'Mistral Large 4 Oss',
      'name': 'Mistral Large 4 (OSS)',
      'vendor': 'Mistral',
      'sources': [
        'designarena',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1345,
        'vals_index': 54.35,
        'vals_finance_agent': 61.72,
        'vals_finance_index': 56.98,
        'vals_emb': 68.67,
        'vals_tax_agent': 30.67
      },
      'mean': 269.6,
      'stddev': 481.09,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-4.1 Nano',
      'name': 'GPT-4.1 nano',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1004,
        'gpqa_diamond': 50.3
      },
      'mean': 527.2,
      'stddev': 476.85,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Ember',
      'name': 'Muse Ember',
      'vendor': 'Meta',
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
        'designarena': 1407,
        'hle_diamond': 25.1,
        'vals_index': 58.07,
        'vals_finance_agent': 63.83,
        'vals_finance_index': 60.91,
        'vals_emb': 72.17,
        'vals_tax_agent': 38.23
      },
      'mean': 246.5,
      'stddev': 474.02,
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
        'designarena': 1404.5,
        'frontiercs': 22.2,
        'gpqa_diamond': 94.14,
        'hle_diamond': 24.6,
        'lastexam_v10': 55.8,
        'vals_tax_agent': 40.17
      },
      'mean': 245.3,
      'stddev': 473.88,
      'flag': 'alert'
    },
    {
      'canonId': 'Mistral Large 4',
      'name': 'Mistral Large 4 (Oct Preview)',
      'vendor': 'Mistral',
      'sources': [
        'designarena',
        'hle_diamond',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1309,
        'hle_diamond': 15.1,
        'vals_finance_agent': 61.38,
        'vals_finance_index': 56.9,
        'vals_emb': 68.97,
        'vals_tax_agent': 30.39
      },
      'mean': 257,
      'stddev': 470.86,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.1 Flash Lite',
      'name': 'Gemini 3.1 Flash-Lite Preview',
      'vendor': 'Google',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1114,
        'gpqa_diamond': 81.82,
        'hle_diamond': 9,
        'vals_tax_agent': 3.11
      },
      'mean': 302,
      'stddev': 469.84,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Fable 5.1',
      'name': 'Claude Fable 5.1',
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
        'designarena': 1384,
        'frontiercs': 40.2,
        'gpqa_diamond': 93.74,
        'hle_diamond': 51.6,
        'posttrainbench': 44.65,
        'vals_emb': 76.73,
        'vals_tax_agent': 50.75
      },
      'mean': 248.8,
      'stddev': 463.78,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3 30B-A3B',
      'name': 'Qwen3 30B-A3B',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 982,
        'gpqa_diamond': 54.8
      },
      'mean': 518.4,
      'stddev': 463.6,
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
        'designarena': 1273,
        'gpqa_diamond': 94.3,
        'lastexam_v10': 32.7,
        'vals_tax_agent': 9.3
      },
      'mean': 238.6,
      'stddev': 463.57,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-OSS 120B',
      'name': 'GPT OSS 120B',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'designarena': 1003,
        'gpqa_diamond': 80.1,
        'hle_diamond': 3.8
      },
      'mean': 362.3,
      'stddev': 454.11,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 3 Mini',
      'name': 'Grok 3 Mini',
      'vendor': 'xAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 971,
        'gpqa_diamond': 66.2
      },
      'mean': 518.6,
      'stddev': 452.4,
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
        'designarena': 1260,
        'gpqa_diamond': 82.23,
        'lastexam_v10': 25.2,
        'vals_tax_agent': 28.07
      },
      'mean': 250.6,
      'stddev': 451.82,
      'flag': 'alert'
    },
    {
      'canonId': 'Mistral Small 3.2',
      'name': 'Mistral Small 3.2',
      'vendor': 'Mistral',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 948,
        'gpqa_diamond': 46.13
      },
      'mean': 497.1,
      'stddev': 450.94,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Haiku 5.5',
      'name': 'Claude Haiku 5.5',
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
        'designarena': 1337,
        'hle_diamond': 20.8,
        'vals_index': 57.04,
        'vals_finance_agent': 65.37,
        'vals_finance_index': 57.45,
        'vals_emb': 65.48,
        'vals_tax_agent': 31.92
      },
      'mean': 233.6,
      'stddev': 450.75,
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
        'designarena': 1329,
        'gpqa_diamond': 91.86,
        'hle_diamond': 17.7,
        'lastexam_v10': 41.1,
        'posttrainbench': 30.4
      },
      'mean': 228,
      'stddev': 449.98,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.4',
      'name': 'GLM-5.4',
      'vendor': 'zAI',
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
        'designarena': 1340,
        'hle_diamond': 36.9,
        'vals_index': 56.17,
        'vals_finance_agent': 62.55,
        'vals_finance_index': 60.51,
        'vals_emb': 69.95,
        'vals_tax_agent': 42.16
      },
      'mean': 238.3,
      'stddev': 449.89,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.5',
      'name': 'grok-4-5',
      'vendor': 'xAI',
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
        'deepswe_v11': 54,
        'deepswe_v10': 53,
        'designarena': 1317,
        'gpqa_diamond': 93.43,
        'lastexam_v10': 51.2,
        'posttrainbench': 22.63,
        'vals_tax_agent': 24.86
      },
      'mean': 230.9,
      'stddev': 443.94,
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
        'designarena': 1236,
        'gpqa_diamond': 89.9,
        'lastexam_v10': 37.3,
        'posttrainbench': 17.76
      },
      'mean': 248.2,
      'stddev': 442.31,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Wonder Full',
      'name': 'Muse Wonder Full',
      'vendor': 'Meta',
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
        'datalearner': 79,
        'deepswe_v11': 79,
        'designarena': 1462,
        'hle_diamond': 48.5,
        'vals_index': 64.67,
        'vals_finance_agent': 67.58,
        'vals_finance_index': 64.55,
        'vals_emb': 75,
        'vals_tax_agent': 43
      },
      'mean': 220.4,
      'stddev': 439.14,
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
        'designarena': 1303,
        'gpqa_diamond': 94,
        'lastexam_v10': 47.9,
        'posttrainbench': 23.87,
        'vals_tax_agent': 21.76
      },
      'mean': 232.5,
      'stddev': 437.68,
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
        'designarena': 1297,
        'gpqa_diamond': 93.6,
        'lastexam_v10': 45.1,
        'posttrainbench': 30.83,
        'vals_tax_agent': 30
      },
      'mean': 230.5,
      'stddev': 435.85,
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
      'name': 'Muse Spark Open (xhigh)',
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
        'designarena': 1353,
        'gpqa_diamond': 89,
        'hle_diamond': 24.9,
        'vals_index': 45.43,
        'vals_finance_agent': 60.67,
        'vals_finance_index': 52.99,
        'vals_emb': 61.98,
        'vals_tax_agent': 26.32
      },
      'mean': 214.3,
      'stddev': 430.83,
      'flag': 'alert'
    },
    {
      'canonId': 'Mercury 3',
      'name': 'Mercury 3',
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
        'designarena': 1277,
        'gpqa_diamond': 89.23,
        'vals_index': 41.38,
        'vals_finance_agent': 54.71,
        'vals_finance_index': 47.22,
        'vals_emb': 57.88,
        'vals_tax_agent': 18.17
      },
      'mean': 226.5,
      'stddev': 429.31,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniMax M4',
      'name': 'MiniMax-M4',
      'vendor': 'MiniMax',
      'sources': [
        'designarena',
        'frontiercs',
        'frontierrsi',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1417,
        'frontiercs': 46.8,
        'frontierrsi': 15.7,
        'hle_diamond': 43.7,
        'vals_index': 61.65,
        'vals_finance_agent': 66.67,
        'vals_finance_index': 63.74,
        'vals_emb': 72.83,
        'vals_tax_agent': 44.51
      },
      'mean': 203.6,
      'stddev': 429.3,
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
        'designarena': 1282,
        'gpqa_diamond': 93.31,
        'hle_diamond': 28.8,
        'lastexam_v10': 50.7,
        'vals_tax_agent': 30.04
      },
      'mean': 232.1,
      'stddev': 429.17,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.8-Max',
      'name': 'qwen3-8-max',
      'vendor': 'Alibaba',
      'sources': [
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 57,
        'designarena': 1341,
        'frontiercs': 23.9,
        'gpqa_diamond': 92.6,
        'hle_diamond': 24,
        'lastexam_v10': 52.5,
        'vals_emb': 65.99,
        'vals_tax_agent': 32.1
      },
      'mean': 211.1,
      'stddev': 427.6,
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
        'designarena': 1272,
        'gpqa_diamond': 91.6,
        'hle_diamond': 20.9,
        'lastexam_v10': 50.4,
        'vals_tax_agent': 24.82
      },
      'mean': 227.7,
      'stddev': 426.95,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 5.5',
      'name': 'Claude Sonnet 5.5',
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
        'designarena': 1415,
        'frontiercs': 52.9,
        'gpqa_diamond': 95.58,
        'hle_diamond': 33.1,
        'vals_index': 69.45,
        'vals_finance_agent': 67.28,
        'vals_finance_index': 64.53,
        'vals_emb': 75.9,
        'vals_tax_agent': 41.96
      },
      'mean': 212.9,
      'stddev': 425.38,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.7',
      'name': 'Grok 4.7',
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
        'designarena': 1320,
        'frontierrsi': 8.3,
        'hle_diamond': 22.8,
        'vals_index': 56.53,
        'vals_finance_agent': 60.59,
        'vals_finance_index': 58.83,
        'vals_emb': 71.5,
        'vals_tax_agent': 35.75
      },
      'mean': 204.3,
      'stddev': 422.17,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.2 Sol',
      'name': 'GPT-6.2 Sol',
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
        'designarena': 1459,
        'frontiercs': 53.4,
        'frontierrsi': 19.5,
        'gpqa_diamond': 96,
        'hle_diamond': 58.3,
        'vals_index': 65.07,
        'vals_finance_agent': 58.91,
        'vals_finance_index': 56.66,
        'vals_emb': 74.29,
        'vals_tax_agent': 24.84
      },
      'mean': 196.6,
      'stddev': 421.32,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6 Luna',
      'name': 'GPT-6 Luna',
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
        'designarena': 1311,
        'hle_diamond': 22.2,
        'lastexam_v10': 50.9,
        'vals_index': 50.33,
        'vals_finance_agent': 56.84,
        'vals_finance_index': 53.05,
        'vals_emb': 69.95,
        'vals_tax_agent': 19.95
      },
      'mean': 204.3,
      'stddev': 418.6,
      'flag': 'alert'
    },
    {
      'canonId': 'Amazon Ergo',
      'name': 'Ergo 1.0',
      'vendor': 'Amazon',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v11': 74.2,
        'deepswe_v10': 74.2,
        'designarena': 1378,
        'hle_diamond': 20.5,
        'vals_index': 56.24,
        'vals_finance_agent': 61.72,
        'vals_finance_index': 55,
        'vals_emb': 67.82,
        'vals_tax_agent': 23.73
      },
      'mean': 201.3,
      'stddev': 416.45,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-4o',
      'name': 'GPT-4o',
      'vendor': 'OpenAI',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 902,
        'gpqa_diamond': 70.1
      },
      'mean': 486.1,
      'stddev': 415.95,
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
        'designarena': 1377,
        'gpqa_diamond': 94.14,
        'hle_diamond': 30.4,
        'lastexam_v10': 53.6,
        'posttrainbench': 31.01,
        'vals_tax_agent': 31.09
      },
      'mean': 204,
      'stddev': 415.29,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Hydrogen',
      'name': 'Gemini 4 Hydrogen',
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
        'designarena': 1379,
        'frontiercs': 46.9,
        'gpqa_diamond': 96.78,
        'hle_diamond': 52.6,
        'vals_index': 67.07,
        'vals_finance_agent': 65.12,
        'vals_finance_index': 66.14,
        'vals_emb': 75.8,
        'vals_tax_agent': 52.31
      },
      'mean': 211.3,
      'stddev': 413.08,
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
      'canonId': 'Beam',
      'name': 'Beam 1.0 (max)',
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
        'designarena': 1269,
        'gpqa_diamond': 90.6,
        'hle_diamond': 12.8,
        'vals_index': 41.6,
        'vals_finance_agent': 51.83,
        'vals_finance_index': 46.5,
        'vals_emb': 64.73,
        'vals_tax_agent': 8.81
      },
      'mean': 198.2,
      'stddev': 405.46,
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
        'frontierrsi': 27.4,
        'hle_diamond': 74.3,
        'posttrainbench': 44.64,
        'vals_index': 70.06,
        'vals_finance_agent': 69.47,
        'vals_finance_index': 63.58,
        'vals_emb': 77.38,
        'vals_tax_agent': 32.09
      },
      'mean': 188,
      'stddev': 402.62,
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
        'designarena': 1263,
        'hle_diamond': 17.9,
        'vals_index': 49.16,
        'vals_finance_agent': 60.81,
        'vals_finance_index': 52.69,
        'vals_emb': 62.97,
        'vals_tax_agent': 23.25
      },
      'mean': 199.3,
      'stddev': 402.38,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling',
      'name': 'Inkling',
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
        'designarena': 1245,
        'gpqa_diamond': 88.26,
        'hle_diamond': 10.6,
        'vals_index': 28.12,
        'vals_finance_agent': 49.87,
        'vals_finance_index': 38.25,
        'vals_emb': 40.97,
        'vals_tax_agent': 15.29
      },
      'mean': 189.5,
      'stddev': 399.56,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.2 Astra',
      'name': 'GPT-6.2 Astra',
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
        'designarena': 1440,
        'frontiercs': 62.2,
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
      'mean': 183.7,
      'stddev': 397.76,
      'flag': 'alert'
    },
    {
      'canonId': 'MiMo-V2.6-Pro',
      'name': 'MiMo-V2.6-Pro',
      'vendor': 'Xiaomi',
      'sources': [
        'datalearner',
        'deepswe_v11',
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
        'datalearner': 71.9,
        'deepswe_v11': 71.9,
        'designarena': 1370,
        'hle_diamond': 15.2,
        'lastexam_v10': 31.6,
        'vals_index': 55.32,
        'vals_finance_agent': 64.26,
        'vals_finance_index': 57.85,
        'vals_emb': 67.35,
        'vals_tax_agent': 32.39
      },
      'mean': 183.8,
      'stddev': 395.83,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Carbon',
      'name': 'Gemini 4 Carbon',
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
        'designarena': 1431,
        'frontiercs': 53.9,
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
      'mean': 185.9,
      'stddev': 394.13,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen4-Max',
      'name': 'Qwen4-Max',
      'vendor': 'Alibaba',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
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
        'designarena': 1424,
        'frontiercs': 43.8,
        'hle_diamond': 44.9,
        'posttrainbench': 36.72,
        'vals_index': 61.66,
        'vals_finance_agent': 66.68,
        'vals_finance_index': 61.99,
        'vals_emb': 70.83,
        'vals_tax_agent': 40.35
      },
      'mean': 182,
      'stddev': 392.98,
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
        'designarena': 1306,
        'hle_diamond': 32.7,
        'vals_index': 57.87,
        'vals_finance_agent': 64.71,
        'vals_finance_index': 58.05,
        'vals_emb': 66.18,
        'vals_tax_agent': 34.4
      },
      'mean': 196.6,
      'stddev': 392.49,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6.1 Terra',
      'name': 'GPT-6.1 Terra',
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
        'designarena': 1356,
        'frontiercs': 44.9,
        'gpqa_diamond': 94.32,
        'hle_diamond': 47.3,
        'lastexam_v10': 60,
        'vals_index': 59.5,
        'vals_finance_agent': 55.96,
        'vals_finance_index': 53.32,
        'vals_emb': 73.33,
        'vals_tax_agent': 17.08
      },
      'mean': 186.2,
      'stddev': 390.39,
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
        'frontiercs': 34.2,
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
      'stddev': 386.09,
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
        'designarena': 1345,
        'gpqa_diamond': 95.25,
        'hle_diamond': 33.3,
        'vals_index': 53.54,
        'vals_finance_agent': 65.76,
        'vals_finance_index': 60.46,
        'vals_emb': 72.87,
        'vals_tax_agent': 32.12
      },
      'mean': 190.6,
      'stddev': 385.23,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling 2 Small',
      'name': 'Inkling 2 Small',
      'vendor': 'Thinking Machines',
      'sources': [
        'datalearner',
        'deepswe_v11',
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
        'datalearner': 72.1,
        'deepswe_v11': 72.1,
        'designarena': 1434,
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
      'mean': 168.1,
      'stddev': 382.45,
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
        'designarena': 1362,
        'frontiercs': 28.2,
        'gpqa_diamond': 90.9,
        'hle_diamond': 19.1,
        'lastexam_v10': 31.8,
        'vals_finance_agent': 65.43,
        'vals_finance_index': 57.08,
        'vals_emb': 67.76,
        'vals_tax_agent': 26.63
      },
      'mean': 172.5,
      'stddev': 376.84,
      'flag': 'alert'
    },
    {
      'canonId': 'MiniMax M3.1 Flash',
      'name': 'MiniMax M3.1 Flash',
      'vendor': 'MiniMax',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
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
        'designarena': 1350,
        'frontiercs': 3.5,
        'hle_diamond': 28.1,
        'lastexam_v10': 55,
        'vals_index': 51.75,
        'vals_finance_agent': 58.83,
        'vals_finance_index': 55.91,
        'vals_emb': 67.84,
        'vals_tax_agent': 32.14
      },
      'mean': 168.2,
      'stddev': 374.28,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.3',
      'name': 'glm-5-3',
      'vendor': 'zAI',
      'sources': [
        'deepswe_v11',
        'designarena',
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
        'designarena': 1338,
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
      'mean': 165.8,
      'stddev': 371.03,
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
        'designarena': 1440,
        'frontiercs': 53.8,
        'frontierrsi': 30.2,
        'hle_diamond': 54.6,
        'lastexam_v10': 63.2,
        'posttrainbench': 43.8,
        'vals_index': 68.7,
        'vals_finance_agent': 67.85,
        'vals_finance_index': 65.34,
        'vals_emb': 75.84,
        'vals_tax_agent': 44.54
      },
      'mean': 165.9,
      'stddev': 368.05,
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
        'designarena': 1409,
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
      'mean': 157.3,
      'stddev': 361.87,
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
        'designarena': 1444.5,
        'frontiercs': 51.3,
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
      'stddev': 357.76,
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
        'designarena': 1343,
        'frontiercs': 26.2,
        'gpqa_diamond': 90.9,
        'hle_diamond': 21.6,
        'lastexam_v10': 35.4,
        'vals_index': 59.66,
        'vals_finance_agent': 62.93,
        'vals_finance_index': 60.89,
        'vals_emb': 69.17,
        'vals_tax_agent': 44.35
      },
      'mean': 163.9,
      'stddev': 356.1,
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
        'designarena': 1283,
        'gpqa_diamond': 81,
        'hle_diamond': 13.4,
        'lastexam_v10': 27.6,
        'vals_index': 50.81,
        'vals_finance_agent': 57.12,
        'vals_finance_index': 52.94,
        'vals_emb': 65.13,
        'vals_tax_agent': 25.97
      },
      'mean': 159.6,
      'stddev': 355.77,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.3-Flash',
      'name': 'glm-5-3-flash',
      'vendor': 'zAI',
      'sources': [
        'deepswe_v11',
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
        'deepswe_v11': 63,
        'designarena': 1321,
        'frontiercs': 25.5,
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
      'mean': 153.7,
      'stddev': 352.52,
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
        'designarena': 1413,
        'frontiercs': 44.1,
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
      'stddev': 349.95,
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
        'designarena': 1406,
        'frontiercs': 32.4,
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
      'mean': 151.3,
      'stddev': 348.7,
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
        'frontiercs': 50.3,
        'frontierrsi': 20.8,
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
      'canonId': 'MiniCPM5-15B-A2.5B',
      'name': 'MiniCPM5-15B-A2.5B',
      'vendor': 'OpenBMB',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 84.4,
        'hle_diamond': 8.2
      },
      'mean': 46.3,
      'stddev': 38.1,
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
      'canonId': 'Step 5 Preview',
      'name': 'Step 5 Preview',
      'vendor': 'StepFun',
      'sources': [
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
        'frontiercs': 12.2,
        'gpqa_diamond': 93.5,
        'hle_diamond': 24.3,
        'lastexam_v10': 29.5,
        'vals_index': 53.06,
        'vals_finance_agent': 58.9,
        'vals_finance_index': 55.43,
        'vals_emb': 69.55,
        'vals_tax_agent': 27.27
      },
      'mean': 47.1,
      'stddev': 24.36,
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
      'canonId': 'Muse Ember 1.1',
      'name': 'Muse Ember 1.1',
      'vendor': 'Meta',
      'sources': [
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'hle_diamond': 29,
        'lastexam_v10': 66.4
      },
      'mean': 47.7,
      'stddev': 18.7,
      'flag': 'alert'
    },
    {
      'canonId': 'Step 5',
      'name': 'Step 5',
      'vendor': 'StepFun',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'frontiercs',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 74.8,
        'deepswe_v11': 74.8,
        'frontiercs': 33.4,
        'hle_diamond': 43.5
      },
      'mean': 56.6,
      'stddev': 18.52,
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
      'canonId': 'Ember 1 1',
      'name': 'Ember 1 1',
      'vendor': '其他',
      'sources': [
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'vals_index': 61.73,
        'vals_finance_agent': 64.17,
        'vals_finance_index': 60.62,
        'vals_emb': 73.61,
        'vals_tax_agent': 34.13
      },
      'mean': 58.9,
      'stddev': 13.18,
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
      'total': 68,
      'complete': 68,
      'modelCount': 68,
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
      'total': 149,
      'complete': 149,
      'modelCount': 149,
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
      'total': 75,
      'complete': 75,
      'modelCount': 75,
      'missingFields': {},
      'flag': 'ok'
    },
    'arena_webdev': {
      'rate': 1,
      'total': 117,
      'complete': 117,
      'modelCount': 117,
      'missingFields': {},
      'flag': 'ok'
    },
    'arenaofbias': {
      'rate': 1,
      'total': 100,
      'complete': 100,
      'modelCount': 100,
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
    'cad_arena': {
      'rate': 1,
      'total': 13,
      'complete': 13,
      'modelCount': 13,
      'missingFields': {},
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
      'total': 20,
      'complete': 20,
      'modelCount': 20,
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
      'total': 212,
      'complete': 212,
      'modelCount': 212,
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
      'total': 27,
      'complete': 27,
      'modelCount': 27,
      'missingFields': {},
      'flag': 'ok'
    },
    'frontiermath_v2': {
      'rate': 1,
      'total': 77,
      'complete': 77,
      'modelCount': 77,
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
      'total': 112,
      'complete': 112,
      'modelCount': 112,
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
      'total': 46,
      'complete': 46,
      'modelCount': 46,
      'missingFields': {},
      'flag': 'ok'
    },
    'llm2014': {
      'rate': 0,
      'total': 163,
      'complete': 0,
      'modelCount': 163,
      'missingFields': {
        'score': 163
      },
      'flag': 'warn'
    },
    'modeldial': {
      'rate': 1,
      'total': 62,
      'complete': 62,
      'modelCount': 62,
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
      'total': 31,
      'complete': 31,
      'modelCount': 31,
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
      'total': 111,
      'complete': 111,
      'modelCount': 111,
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
      'total': 13,
      'complete': 13,
      'modelCount': 13,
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
      'total': 47,
      'complete': 47,
      'modelCount': 47,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_finance_agent': {
      'rate': 1,
      'total': 50,
      'complete': 50,
      'modelCount': 50,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_finance_index': {
      'rate': 1,
      'total': 50,
      'complete': 50,
      'modelCount': 50,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_emb': {
      'rate': 1,
      'total': 52,
      'complete': 52,
      'modelCount': 52,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_tax_agent': {
      'rate': 1,
      'total': 95,
      'complete': 95,
      'modelCount': 95,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_vibe_code': {
      'rate': 1,
      'total': 55,
      'complete': 55,
      'modelCount': 55,
      'missingFields': {},
      'flag': 'ok'
    }
  },
  'timeliness': {
    'aa_coding_agents': {
      'updated': '2026-11-13',
      'ageDays': 26,
      'flag': 'alert',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'aicodingdaily': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 7,
      'alertAgeDays': 14
    },
    'apex': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arc_agi_2': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'datalearner': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arcagi3': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arena_agent': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 7,
      'alertAgeDays': 14
    },
    'arena_webdev': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arenaofbias': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'automationbench': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'bench_catalog': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'benchcad': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'cad_arena': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'critpt': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'cursorbench': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'deepswe_v11': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'deepswe_v10': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'designarena': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercode': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercode_v11': {
      'updated': '2026-11-30',
      'ageDays': 9,
      'flag': 'alert',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercs': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiermath_v2': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'frontierrsi': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontierswe': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'gpqa_diamond': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'hle': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'hle_diamond': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'lastexam': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'lastexam_v10': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'llm2014': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'modeldial': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'nl2repo': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'octathlon': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'osworld': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'posttrainbench': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'programbench': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench_v21': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench_v3': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbscience': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_codemigration': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'vals_index': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_finance_agent': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_finance_index': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_emb': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_tax_agent': {
      'updated': '2026-12-09',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_vibe_code': {
      'updated': '2026-12-09',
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
      'message': '数据已 26 天未更新(>7 天)'
    },
    {
      'level': 'error',
      'dimension': 'timeliness',
      'sourceId': 'frontiercode_v11',
      'message': '数据已 9 天未更新(>7 天)'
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
      'message': 'muse-spark-1-2 跨源分数标准差 620.48(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,vals_tax_agent',
      'message': 'mimo-v2-5-pro 跨源分数标准差 613.19(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,vals_tax_agent',
      'message': 'Grok 4.3 跨源分数标准差 610.41(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,lastexam_v10,vals_tax_agent',
      'message': 'MiMo-V2.5 跨源分数标准差 607.82(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'Inkling 2 Mini 跨源分数标准差 607.38(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GLM 5 跨源分数标准差 601.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,hle_diamond',
      'message': 'kimi-k2-7-code 跨源分数标准差 600.18(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond',
      'message': 'claude-opus-4-6 跨源分数标准差 599.64(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Claude Opus 4.5 跨源分数标准差 599(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Kimi K2.5 (Thinking) 跨源分数标准差 595.7(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'Qwen4-35B-A3B 跨源分数标准差 589.6(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond',
      'message': 'Nemotron 3.5 Super VL 跨源分数标准差 589.1(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GLM 4.7 跨源分数标准差 586.65(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,gpqa_diamond',
      'message': 'muse-spark-1-1 跨源分数标准差 582.02(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'MiniMax M2.5 跨源分数标准差 581.9(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,vals_tax_agent',
      'message': 'gemini-3-flash-preview 跨源分数标准差 575.87(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Claude Sonnet 4.5 跨源分数标准差 575.65(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GLM 4.7 Flash 跨源分数标准差 572.4(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Claude Opus 4 跨源分数标准差 566.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'DeepSeek-V3.2-Exp 跨源分数标准差 566.05(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GLM 4.5 跨源分数标准差 563.95(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GLM 4.6 跨源分数标准差 563.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'DeepSeek-V3.2 跨源分数标准差 561.3(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-5 (High) 跨源分数标准差 560.16(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-5.1 (High) 跨源分数标准差 555.58(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'Solar Pro 4 跨源分数标准差 555.51(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-5.2 (Medium) 跨源分数标准差 555.4(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'gemini-3-6-flash 跨源分数标准差 554.9(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Gemini 2.5 Pro 跨源分数标准差 553.8(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'Qwen3.5 397B A17B 跨源分数标准差 553.64(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'Qwen3.7 Plus 跨源分数标准差 553.52(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Claude Sonnet 4 跨源分数标准差 552.55(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'DeepSeek-V3.1 (Thinking) 跨源分数标准差 552.2(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GLM 4.5 Air 跨源分数标准差 552(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,lastexam_v10',
      'message': 'glm-5-1 跨源分数标准差 550.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'DeepSeek-R1-0528 跨源分数标准差 549.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'claude-sonnet-5 跨源分数标准差 547.34(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,vals_tax_agent',
      'message': 'Mistral Medium 3.5 跨源分数标准差 546.08(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'Muse Glimmer 30B (xhigh) 跨源分数标准差 545.65(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-5 mini (Default) 跨源分数标准差 542.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'DeepSeek-V3-0324 跨源分数标准差 540.8(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'Nemotron 3 Ultra 跨源分数标准差 536.12(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-5 nano (Default) 跨源分数标准差 533.21(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Qwen3 Max 跨源分数标准差 531.8(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'Trinity Large Thinking 跨源分数标准差 527.74(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'GPT-6 Sol 跨源分数标准差 521.01(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'gemini-3-7-flash 跨源分数标准差 520.18(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Grok 4 Fast 跨源分数标准差 515.4(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,posttrainbench',
      'message': 'Gemini 4 Neon 跨源分数标准差 512.7(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'kimi-k2-6 跨源分数标准差 511.9(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'grok-4-6 跨源分数标准差 511.82(>10)'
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
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'claude-sonnet-4-6 跨源分数标准差 510.37(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Gemini 2.5 Flash 跨源分数标准差 508.6(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Grok 3 跨源分数标准差 506.8(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'gemini-3-5-flash 跨源分数标准差 506.79(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'minimax-m2-7 跨源分数标准差 500.57(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-4.1 跨源分数标准差 500.35(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'qwen3-6-plus 跨源分数标准差 499.61(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,hle_diamond,vals_tax_agent',
      'message': 'claude-haiku-4-5 跨源分数标准差 499.51(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Kimi K2 跨源分数标准差 497.1(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'qwen3-235B-a22B-thinking-2507 跨源分数标准差 495.95(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'o3 跨源分数标准差 488.85(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Mercury 2 跨源分数标准差 485.7(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Qwen3-235B-A22B 跨源分数标准差 485.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-4.1 mini 跨源分数标准差 485(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Grok 4 跨源分数标准差 484.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'claude-fable-5 跨源分数标准差 484.04(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond',
      'message': 'Hy3 跨源分数标准差 482.15(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Mistral Large 4 (OSS) 跨源分数标准差 481.09(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-4.1 nano 跨源分数标准差 476.85(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Ember 跨源分数标准差 474.02(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'Muse Spark 1.3 跨源分数标准差 473.88(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Mistral Large 4 (Oct Preview) 跨源分数标准差 470.86(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'Gemini 3.1 Flash-Lite Preview 跨源分数标准差 469.84(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,posttrainbench,vals_emb,vals_tax_agent',
      'message': 'Claude Fable 5.1 跨源分数标准差 463.78(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Qwen3 30B-A3B 跨源分数标准差 463.6(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'gemini-3-1-pro-preview 跨源分数标准差 463.57(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond',
      'message': 'GPT OSS 120B 跨源分数标准差 454.11(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Grok 3 Mini 跨源分数标准差 452.4(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'DeepSeek-V4-Flash-0731 跨源分数标准差 451.82(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Mistral Small 3.2 跨源分数标准差 450.94(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Haiku 5.5 跨源分数标准差 450.75(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench',
      'message': 'glm-5-2 跨源分数标准差 449.98(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GLM-5.4 跨源分数标准差 449.89(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'grok-4-5 跨源分数标准差 443.94(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench',
      'message': 'gpt-5-4 跨源分数标准差 442.31(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Wonder Full 跨源分数标准差 439.14(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'gpt-5-5 跨源分数标准差 437.68(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'claude-opus-4-8 跨源分数标准差 435.85(>10)'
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
      'message': 'Muse Spark Open (xhigh) 跨源分数标准差 430.83(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Mercury 3 跨源分数标准差 429.31(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiniMax-M4 跨源分数标准差 429.3(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'gpt-5-6-terra 跨源分数标准差 429.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_emb,vals_tax_agent',
      'message': 'qwen3-8-max 跨源分数标准差 427.6(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'gpt-5-6-luna 跨源分数标准差 426.95(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Sonnet 5.5 跨源分数标准差 425.38(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontierrsi,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Grok 4.7 跨源分数标准差 422.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6.2 Sol 跨源分数标准差 421.32(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6 Luna 跨源分数标准差 418.6(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Ergo 1.0 跨源分数标准差 416.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-4o 跨源分数标准差 415.95(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'GPT-5.6 Sol 跨源分数标准差 415.29(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini 4 Hydrogen 跨源分数标准差 413.08(>10)'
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
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Beam 1.0 (max) 跨源分数标准差 405.46(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontierrsi,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Fable 5.2 跨源分数标准差 402.62(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Hy4 flash 跨源分数标准差 402.38(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Inkling 跨源分数标准差 399.56(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6.2 Astra 跨源分数标准差 397.76(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiMo-V2.6-Pro 跨源分数标准差 395.83(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini 4 Carbon 跨源分数标准差 394.13(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Qwen4-Max 跨源分数标准差 392.98(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Hy4 跨源分数标准差 392.49(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6.1 Terra 跨源分数标准差 390.39(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Wonder 跨源分数标准差 386.09(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini 3.8 Flash 跨源分数标准差 385.23(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Inkling 2 Small 跨源分数标准差 382.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'DeepSeek-V4.1-Flash 跨源分数标准差 376.84(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiniMax M3.1 Flash 跨源分数标准差 374.28(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,frontiercs,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'glm-5-3 跨源分数标准差 371.03(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Opus 5.5 跨源分数标准差 368.05(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'kimi-k3 跨源分数标准差 361.87(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6 Astra 跨源分数标准差 357.76(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'DeepSeek-V4.1-Flash-1017 跨源分数标准差 356.1(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'DeepSeek V4 Pro 0813 跨源分数标准差 355.77(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'glm-5-3-flash 跨源分数标准差 352.52(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6.1 Sol 跨源分数标准差 349.95(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Kimi K3.1 Pro 跨源分数标准差 348.7(>10)'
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
      'message': 'MiniCPM5-15B-A2.5B 跨源分数标准差 38.1(>10)'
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
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'LFM3-1.7B 跨源分数标准差 29.79(>10)'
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
      'sourceId': 'frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Step 5 Preview 跨源分数标准差 24.36(>10)'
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
      'sourceId': 'deepswe_v10,gpqa_diamond,vals_tax_agent',
      'message': 'gpt-5-4-mini 跨源分数标准差 23.34(>10)'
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
      'sourceId': 'deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Hy4 preview 跨源分数标准差 19.19(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'hle_diamond,lastexam_v10',
      'message': 'Muse Ember 1.1 跨源分数标准差 18.7(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,frontiercs,hle_diamond',
      'message': 'Step 5 跨源分数标准差 18.52(>10)'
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
      'sourceId': 'vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Ember 1 1 跨源分数标准差 13.18(>10)'
    }
  ]
};
