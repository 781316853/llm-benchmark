// 数据质量报告(由 scripts/lib/quality-report.js 生成)
// 三维交叉验证:一致性(跨源分数标准差)/ 完整性(必填字段齐全率)/ 时效性(数据新鲜度)
// generatedAt=2027-01-01;overallScore 为各源完整性均权(0-1)
// 注:前端暂不展示,仅供抓取端记录与 CI 日志溯源。
window.QUALITY = {
  'generatedAt': '2027-01-01',
  'overallScore': 0.974,
  'sources': [
    {
      'id': 'aa_coding_agents',
      'name': 'AA Coding Agent Index v2.0',
      'status': 'error',
      'modelCount': 36,
      'updated': '2026-11-13',
      'ageDays': 49,
      'completeness': null,
      'fetchAttempts': 1,
      'errors': [
        '30 条配置中没有任何一条包含 v2.0 三项子基准'
      ]
    },
    {
      'id': 'apex',
      'name': 'APEX-1',
      'status': 'ok',
      'modelCount': 83,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arc_agi_2',
      'name': 'ARC-AGI-2',
      'status': 'ok',
      'modelCount': 158,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'datalearner',
      'name': 'datalearner DeepSWE 榜',
      'status': 'ok',
      'modelCount': 133,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arcagi3',
      'name': 'ARC-AGI-3',
      'status': 'ok',
      'modelCount': 36,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arena_agent',
      'name': 'Agent Arena (LMArena)',
      'status': 'ok',
      'modelCount': 82,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arena_webdev',
      'name': 'Code Arena WebDev (LMArena)',
      'status': 'ok',
      'modelCount': 180,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'arenaofbias',
      'name': '亿模亿样 模型效果对比',
      'status': 'ok',
      'modelCount': 115,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'automationbench',
      'name': 'AutomationBench',
      'status': 'ok',
      'modelCount': 83,
      'updated': '2027-01-01',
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
      'updated': '2027-01-01',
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
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 0.824,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'benchcad21',
      'name': 'BenchCAD 2.1',
      'status': 'ok',
      'modelCount': 35,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'benchleader_supp',
      'name': 'BenchLeader 补充',
      'status': 'ok',
      'modelCount': 624,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'cad_arena',
      'name': 'CAD Arena',
      'status': 'ok',
      'modelCount': 13,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'critpt',
      'name': 'CritPt',
      'status': 'ok',
      'modelCount': 215,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'cursorbench',
      'name': 'CursorBench',
      'status': 'ok',
      'modelCount': 25,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'deepswe_v11',
      'name': 'DeepSWE v1.1',
      'status': 'ok',
      'modelCount': 82,
      'updated': '2027-01-01',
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
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'designarena',
      'name': 'DesignArena',
      'status': 'ok',
      'modelCount': 226,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontiercode',
      'name': 'FrontierCode',
      'status': 'ok',
      'modelCount': 41,
      'updated': '2027-01-01',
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
      'ageDays': 32,
      'completeness': null,
      'fetchAttempts': 1,
      'errors': [
        'HTTP 404 https://cognition.com/data/frontiercode-leaderboard/data.json'
      ]
    },
    {
      'id': 'frontiercode_aa',
      'name': 'FrontierCode-AA 2.0',
      'status': 'ok',
      'modelCount': 115,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontiercs',
      'name': 'FrontierCS 2',
      'status': 'ok',
      'modelCount': 31,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontiermath_v2',
      'name': 'FrontierMath v2',
      'status': 'ok',
      'modelCount': 83,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontierrsi',
      'name': 'FrontierRSI',
      'status': 'ok',
      'modelCount': 21,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'frontierswe',
      'name': 'FrontierSWE',
      'status': 'ok',
      'modelCount': 30,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'gpqa_diamond',
      'name': 'GPQA Diamond',
      'status': 'ok',
      'modelCount': 284,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'hle',
      'name': 'Humanity\'s Last Exam',
      'status': 'ok',
      'modelCount': 292,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'hle_diamond',
      'name': 'HLE-Diamond',
      'status': 'ok',
      'modelCount': 153,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'lastexam',
      'name': 'Agents\' Last Exam v1.1',
      'status': 'ok',
      'modelCount': 44,
      'updated': '2027-01-01',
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
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'llm2014',
      'name': 'llm2014',
      'status': 'ok',
      'modelCount': 191,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 0,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'modeldial',
      'name': 'ModelDial 雷达',
      'status': 'ok',
      'modelCount': 76,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'nl2repo',
      'name': 'NL2Repo-Bench',
      'status': 'ok',
      'modelCount': 70,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'octathlon',
      'name': 'AI 十项全能',
      'status': 'ok',
      'modelCount': 37,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'osworld',
      'name': 'OSWorld 2.0',
      'status': 'ok',
      'modelCount': 75,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'posttrainbench',
      'name': 'Posttrain Bench v1.2',
      'status': 'ok',
      'modelCount': 29,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'programbench',
      'name': 'ProgramBench',
      'status': 'ok',
      'modelCount': 64,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbench',
      'name': 'Terminal-Bench',
      'status': 'ok',
      'modelCount': 119,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbench_v21',
      'name': 'Terminal-Bench 2.1',
      'status': 'ok',
      'modelCount': 92,
      'updated': '2027-01-01',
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
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'tbscience',
      'name': 'Terminal-Bench-Science 0.1',
      'status': 'ok',
      'modelCount': 17,
      'updated': '2027-01-01',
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
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_index',
      'name': 'Vals Index',
      'status': 'ok',
      'modelCount': 43,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_finance_agent',
      'name': 'Finance Agent v2.1',
      'status': 'ok',
      'modelCount': 61,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_finance_index',
      'name': 'Vals Finance Index',
      'status': 'ok',
      'modelCount': 60,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_emb',
      'name': 'Excel Modeling Benchmark v1.1',
      'status': 'ok',
      'modelCount': 62,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_tax_agent',
      'name': 'Tax Agent Bench',
      'status': 'ok',
      'modelCount': 106,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    },
    {
      'id': 'vals_vibe_code',
      'name': 'Vibe Code Bench v1.1',
      'status': 'ok',
      'modelCount': 65,
      'updated': '2027-01-01',
      'ageDays': 0,
      'completeness': 1,
      'fetchAttempts': 1,
      'errors': []
    }
  ],
  'consistency': [
    {
      'canonId': 'Grok 5',
      'name': 'Grok 5',
      'vendor': 'xAI',
      'sources': [
        'frontierrsi',
        'hle_diamond'
      ],
      'scores': {
        'frontierrsi': 8343.8,
        'hle_diamond': 60.2
      },
      'mean': 4202,
      'stddev': 4141.8,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT 6.3 Astra',
      'name': 'GPT-6.3 Astra (max)',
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
        'designarena': 1545,
        'frontiercs': 68.1,
        'frontierrsi': 8041.5,
        'gpqa_diamond': 96.53,
        'hle_diamond': 66.3,
        'vals_index': 71.74,
        'vals_finance_agent': 65.95,
        'vals_finance_index': 62.32,
        'vals_emb': 78.24,
        'vals_tax_agent': 31.03
      },
      'mean': 1012.7,
      'stddev': 2384.04,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 5.6',
      'name': 'Claude Opus 5.6 (max)',
      'vendor': 'Anthropic',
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
        'designarena': 1505,
        'frontierrsi': 6345.1,
        'hle_diamond': 74.1,
        'vals_index': 70.03,
        'vals_finance_agent': 67.9,
        'vals_finance_index': 64.12,
        'vals_emb': 76.48,
        'vals_tax_agent': 38.29
      },
      'mean': 1030.1,
      'stddev': 2063.45,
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
        'posttrainbench',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1432,
        'frontiercs': 59.4,
        'frontierrsi': 5375.6,
        'gpqa_diamond': 96.28,
        'hle_diamond': 65.2,
        'posttrainbench': 40.61,
        'vals_index': 69.76,
        'vals_finance_agent': 68.56,
        'vals_finance_index': 68.32,
        'vals_emb': 76.46,
        'vals_tax_agent': 54.89
      },
      'mean': 673.4,
      'stddev': 1537.46,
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
        'designarena': 1455,
        'frontiercs': 64.7,
        'frontierrsi': 5242,
        'gpqa_diamond': 97,
        'hle_diamond': 66.6,
        'posttrainbench': 43.49,
        'vals_index': 66.91,
        'vals_finance_agent': 60.75,
        'vals_finance_index': 57.9,
        'vals_emb': 76.03,
        'vals_tax_agent': 24.33
      },
      'mean': 659.5,
      'stddev': 1502.99,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Fable 5.2',
      'name': 'Claude Fable 5.2',
      'vendor': 'Anthropic',
      'sources': [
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
        'designarena': 1469,
        'frontiercs': 61.3,
        'frontierrsi': 5005.7,
        'hle_diamond': 74.3,
        'posttrainbench': 44.64,
        'vals_index': 70.35,
        'vals_finance_agent': 69.47,
        'vals_finance_index': 63.58,
        'vals_emb': 77.38,
        'vals_tax_agent': 32.09
      },
      'mean': 696.8,
      'stddev': 1496.4,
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
        'designarena': 1429,
        'frontiercs': 55.9,
        'frontierrsi': 4935.5,
        'gpqa_diamond': 96.53,
        'hle_diamond': 63.6,
        'posttrainbench': 40.98,
        'vals_index': 69.27,
        'vals_finance_agent': 67.16,
        'vals_finance_index': 67.05,
        'vals_emb': 76.47,
        'vals_tax_agent': 51.79
      },
      'mean': 632.1,
      'stddev': 1415.71,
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
        'designarena': 1452,
        'frontiercs': 55.9,
        'frontierrsi': 4681,
        'gpqa_diamond': 96.21,
        'hle_diamond': 58.3,
        'vals_index': 65,
        'vals_finance_agent': 58.91,
        'vals_finance_index': 56.66,
        'vals_emb': 74.29,
        'vals_tax_agent': 24.84
      },
      'mean': 662.3,
      'stddev': 1402.37,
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
        'designarena': 1443,
        'frontiercs': 56.6,
        'frontierrsi': 5189.8,
        'hle_diamond': 54.6,
        'lastexam_v10': 63.2,
        'posttrainbench': 43.8,
        'vals_index': 68.6,
        'vals_finance_agent': 67.85,
        'vals_finance_index': 65.34,
        'vals_emb': 75.84,
        'vals_tax_agent': 44.54
      },
      'mean': 563.2,
      'stddev': 1385.01,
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
        'designarena': 1415,
        'frontiercs': 48.7,
        'frontierrsi': 3884,
        'hle_diamond': 43.7,
        'vals_index': 61.9,
        'vals_finance_agent': 66.67,
        'vals_finance_index': 63.74,
        'vals_emb': 72.83,
        'vals_tax_agent': 44.51
      },
      'mean': 633.4,
      'stddev': 1224.76,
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
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 72.06,
        'deepswe_v11': 74,
        'designarena': 1450,
        'frontiercs': 53.3,
        'frontierrsi': 4503.6,
        'gpqa_diamond': 96.26,
        'hle_diamond': 59.9,
        'lastexam_v10': 59.3,
        'posttrainbench': 41.88,
        'vals_finance_agent': 60.43,
        'vals_finance_index': 55.64,
        'vals_emb': 72.68,
        'vals_tax_agent': 20.72
      },
      'mean': 509.2,
      'stddev': 1210.79,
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
        'datalearner': 73.75,
        'deepswe_v11': 75.2,
        'designarena': 1412,
        'frontiercs': 46.1,
        'frontierrsi': 4286.6,
        'gpqa_diamond': 95.39,
        'hle_diamond': 53.2,
        'lastexam_v10': 58.6,
        'posttrainbench': 38.79,
        'vals_index': 62.55,
        'vals_finance_agent': 61.82,
        'vals_finance_index': 55.81,
        'vals_emb': 71.09,
        'vals_tax_agent': 21.75
      },
      'mean': 458,
      'stddev': 1117.33,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.4',
      'name': 'GLM-5.4',
      'vendor': 'zAI',
      'sources': [
        'designarena',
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
        'designarena': 1341,
        'frontierrsi': 3580.4,
        'gpqa_diamond': 90.53,
        'hle_diamond': 36.9,
        'posttrainbench': 32.07,
        'vals_index': 56.09,
        'vals_finance_agent': 62.55,
        'vals_finance_index': 60.51,
        'vals_emb': 69.95,
        'vals_tax_agent': 42.16
      },
      'mean': 537.2,
      'stddev': 1084.41,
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
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 77.9,
        'deepswe_v11': 77.9,
        'designarena': 1383,
        'frontiercs': 52.3,
        'frontierrsi': 3967.6,
        'gpqa_diamond': 96.4,
        'hle_diamond': 56.9,
        'lastexam_v10': 39.5,
        'posttrainbench': 40.44,
        'vals_finance_agent': 67.66,
        'vals_finance_index': 66,
        'vals_emb': 74.83,
        'vals_tax_agent': 49.22
      },
      'mean': 465.4,
      'stddev': 1070.11,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi K3.1 Pro',
      'name': 'Kimi K3.1 Pro',
      'vendor': 'Moonshot',
      'sources': [
        'deepswe_v11',
        'deepswe_v10',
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
        'deepswe_v11': 75.5,
        'deepswe_v10': 75.5,
        'designarena': 1408,
        'frontiercs': 33.8,
        'frontierrsi': 3224.7,
        'gpqa_diamond': 94.2,
        'hle_diamond': 29.5,
        'vals_index': 61.15,
        'vals_finance_agent': 61.49,
        'vals_finance_index': 56.01,
        'vals_emb': 70,
        'vals_tax_agent': 24.87
      },
      'mean': 434.6,
      'stddev': 919.85,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.3',
      'name': 'GLM-5.3',
      'vendor': 'zAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'frontierrsi',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 69,
        'deepswe_v11': 69,
        'designarena': 1338,
        'frontiercs': 35.8,
        'frontierrsi': 3233.1,
        'hle_diamond': 22.3,
        'lastexam_v10': 28.5,
        'posttrainbench': 34.52,
        'vals_finance_agent': 65,
        'vals_finance_index': 61.41,
        'vals_emb': 69.11,
        'vals_tax_agent': 43.33
      },
      'mean': 422.4,
      'stddev': 918.78,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.7',
      'name': 'Grok 4.7',
      'vendor': 'xAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontierrsi',
        'hle_diamond',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 71,
        'deepswe_v11': 71,
        'designarena': 1319,
        'frontierrsi': 2752.3,
        'hle_diamond': 22.8,
        'vals_finance_agent': 60.59,
        'vals_finance_index': 58.83,
        'vals_emb': 71.5,
        'vals_tax_agent': 35.75
      },
      'mean': 495.9,
      'stddev': 889.83,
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
        'designarena': 1444,
        'frontiercs': 35.4,
        'frontierrsi': 2965.5,
        'hle_diamond': 34.7,
        'posttrainbench': 24.19,
        'vals_index': 63.27,
        'vals_finance_agent': 65.55,
        'vals_finance_index': 61.23,
        'vals_emb': 72.5,
        'vals_tax_agent': 36.27
      },
      'mean': 413.4,
      'stddev': 859.41,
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
        'frontierrsi',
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
        'frontiercs': 29.3,
        'frontierrsi': 2990.3,
        'gpqa_diamond': 90.9,
        'hle_diamond': 20.5,
        'lastexam_v10': 31.8,
        'vals_finance_agent': 65.43,
        'vals_finance_index': 57.08,
        'vals_emb': 67.76,
        'vals_tax_agent': 26.63
      },
      'mean': 407.5,
      'stddev': 858.22,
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
        'frontiercs': 17.7,
        'frontierrsi': 2784.2,
        'gpqa_diamond': 93,
        'hle_diamond': 24,
        'vals_index': 54.39,
        'vals_finance_agent': 67.54,
        'vals_finance_index': 61.47,
        'vals_emb': 69.5,
        'vals_tax_agent': 38.91
      },
      'mean': 399.1,
      'stddev': 813.15,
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
        'designarena': 1284,
        'gpqa_diamond': 87
      },
      'mean': 685.5,
      'stddev': 598.5,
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
        'designarena': 1224.5,
        'gpqa_diamond': 73.7
      },
      'mean': 649.1,
      'stddev': 575.4,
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
      'canonId': 'Meta Muse Spark 1.2',
      'name': 'Muse Spark 1.2',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 54.9,
        'deepswe_v11': 55,
        'designarena': 1359,
        'vals_tax_agent': 32.8
      },
      'mean': 375.4,
      'stddev': 567.94,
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
      'canonId': 'Claude Opus 4.1',
      'name': 'Claude Opus 4.1 (Thinking)',
      'vendor': 'Anthropic',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1210,
        'gpqa_diamond': 81
      },
      'mean': 645.5,
      'stddev': 564.5,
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
      'canonId': 'GLM 4.5',
      'name': 'GLM 4.5',
      'vendor': 'zAI',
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
      'canonId': 'Kimi-K2.7-Code',
      'name': 'Kimi K2.7 Code',
      'vendor': 'Moonshot',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 30.5,
        'deepswe_v11': 31,
        'designarena': 1295,
        'hle_diamond': 14.8
      },
      'mean': 342.8,
      'stddev': 549.78,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek R1 0528',
      'name': 'DeepSeek-R1-0528',
      'vendor': 'DeepSeek',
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
      'canonId': 'ERNIE 5.5 Flash Preview',
      'name': 'ERNIE 5.5 Flash Preview',
      'vendor': 'Baidu',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 71.2,
        'deepswe_v11': 71.2,
        'designarena': 1309,
        'hle_diamond': 22.5
      },
      'mean': 368.5,
      'stddev': 543.38,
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
        'designarena': 1149,
        'gpqa_diamond': 68.4
      },
      'mean': 608.7,
      'stddev': 540.3,
      'flag': 'alert'
    },
    {
      'canonId': 'Meta Muse Spark 1.1',
      'name': 'Muse Spark 1.1',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'datalearner': 53.3,
        'deepswe_v11': 53,
        'designarena': 1305.5,
        'gpqa_diamond': 89.5
      },
      'mean': 375.3,
      'stddev': 537.24,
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
      'canonId': 'Trinity Large Thinking',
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
      'canonId': 'Step 5',
      'name': 'Step 5',
      'vendor': 'StepFun',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 74.8,
        'deepswe_v11': 74.8,
        'designarena': 1369,
        'frontiercs': 34.7,
        'hle_diamond': 43.5
      },
      'mean': 319.4,
      'stddev': 525.07,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Glimmer 1.5',
      'name': 'Muse Glimmer 1.5',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 74.1,
        'deepswe_v11': 74.1,
        'designarena': 1360,
        'gpqa_diamond': 90.28,
        'hle_diamond': 24.7
      },
      'mean': 324.6,
      'stddev': 518.15,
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
        'designarena': 1116,
        'gpqa_diamond': 85.7
      },
      'mean': 600.9,
      'stddev': 515.15,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.6 Flash',
      'name': 'Gemini 3.6 Flash',
      'vendor': 'Google',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 47.85,
        'deepswe_v11': 47,
        'designarena': 1332,
        'gpqa_diamond': 94.13,
        'vals_tax_agent': 18.04
      },
      'mean': 307.8,
      'stddev': 512.68,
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
      'canonId': 'Gemini 2.5 Flash',
      'name': 'Gemini 2.5 Flash',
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
      'canonId': 'Claude Sonnet 5',
      'name': 'Claude Sonnet 5',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 46.02,
        'deepswe_v11': 54,
        'designarena': 1321,
        'gpqa_diamond': 90.53,
        'vals_tax_agent': 29.37
      },
      'mean': 308.2,
      'stddev': 506.8,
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
      'canonId': 'Nemotron 3.5 Super VL',
      'name': 'Nemotron 3.5 Super VL',
      'vendor': 'NVIDIA',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 24.7,
        'deepswe_v11': 24.7,
        'designarena': 1186,
        'hle_diamond': 8.8
      },
      'mean': 311.1,
      'stddev': 505.19,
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
      'canonId': 'Qwen3 235B A22B Instruct 2507',
      'name': 'Qwen3-235B-A22B-Instruct-2507',
      'vendor': 'Alibaba',
      'sources': [
        'designarena',
        'gpqa_diamond'
      ],
      'scores': {
        'designarena': 1078,
        'gpqa_diamond': 77.5
      },
      'mean': 577.8,
      'stddev': 500.25,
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
      'canonId': 'Qwen4 35B A3B',
      'name': 'Qwen4-35B-A3B',
      'vendor': 'Alibaba',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 61.8,
        'deepswe_v11': 61.8,
        'designarena': 1301,
        'gpqa_diamond': 88.01,
        'hle_diamond': 11.1
      },
      'mean': 304.7,
      'stddev': 498.75,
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
      'canonId': 'Qwen3 235B A22B Thinking 2507',
      'name': 'qwen3-235B-a22B-thinking-2507',
      'vendor': 'Alibaba',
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
      'canonId': 'Claude Sonnet 5.6',
      'name': 'Claude Sonnet 5.6',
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
        'designarena': 1459,
        'hle_diamond': 69.3,
        'vals_index': 68.28,
        'vals_finance_agent': 65.01,
        'vals_finance_index': 61.1,
        'vals_emb': 76,
        'vals_tax_agent': 30.99
      },
      'mean': 261.4,
      'stddev': 489.11,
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
      'canonId': 'GPT-4.1 Mini',
      'name': 'GPT-4.1 mini',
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
      'canonId': 'Gemini 3.7 Flash',
      'name': 'Gemini 3.7 Flash',
      'vendor': 'Google',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 61.53,
        'deepswe_v11': 65,
        'designarena': 1351,
        'gpqa_diamond': 94.82,
        'lastexam_v10': 26.3,
        'vals_tax_agent': 22.8
      },
      'mean': 270.2,
      'stddev': 483.95,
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
      'canonId': 'Claude Sonnet 4.6',
      'name': 'Claude Sonnet 4.6',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 29.9,
        'deepswe_v11': 30,
        'deepswe_v10': 32,
        'designarena': 1319,
        'gpqa_diamond': 89.9,
        'vals_tax_agent': 25.84
      },
      'mean': 254.4,
      'stddev': 476.6,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.6',
      'name': 'Grok 4.6',
      'vendor': 'xAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 60.27,
        'deepswe_v11': 67,
        'designarena': 1331,
        'gpqa_diamond': 94,
        'hle_diamond': 21.5,
        'vals_tax_agent': 33.66
      },
      'mean': 267.9,
      'stddev': 476,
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
        'hle_diamond': 22.5,
        'vals_index': 58.41,
        'vals_finance_agent': 63.83,
        'vals_finance_index': 60.91,
        'vals_emb': 72.17,
        'vals_tax_agent': 38.23
      },
      'mean': 246.2,
      'stddev': 474.17,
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
        'designarena': 1403.5,
        'frontiercs': 23.3,
        'gpqa_diamond': 94.14,
        'hle_diamond': 24.6,
        'lastexam_v10': 55.8,
        'vals_tax_agent': 40.17
      },
      'mean': 245.3,
      'stddev': 473.46,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.5 Flash',
      'name': 'Gemini 3.5 Flash',
      'vendor': 'Google',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 36.55,
        'deepswe_v11': 36,
        'deepswe_v10': 28,
        'designarena': 1310,
        'gpqa_diamond': 92.8,
        'vals_tax_agent': 21.65
      },
      'mean': 254.2,
      'stddev': 472.76,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Glimmer',
      'name': 'Muse Glimmer-30B',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 4.4,
        'deepswe_v11': 4.4,
        'designarena': 1198,
        'gpqa_diamond': 83.5,
        'hle_diamond': 9.1
      },
      'mean': 259.9,
      'stddev': 470.02,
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
      'canonId': 'Mistral 5 Flash',
      'name': 'Mistral 5 Flash',
      'vendor': 'Mistral',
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
        'designarena': 1392,
        'hle_diamond': 32.7,
        'vals_index': 60.25,
        'vals_finance_agent': 63.01,
        'vals_finance_index': 59.24,
        'vals_emb': 67.89,
        'vals_tax_agent': 39.35
      },
      'mean': 244.9,
      'stddev': 468.45,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3 30B A3B',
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
      'canonId': 'Muse Wonder Full',
      'name': 'Muse Wonder Full',
      'vendor': 'Meta',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'hle_diamond',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 79,
        'deepswe_v11': 79,
        'designarena': 1461,
        'hle_diamond': 48.5,
        'vals_finance_agent': 67.58,
        'vals_finance_index': 64.55,
        'vals_emb': 75,
        'vals_tax_agent': 43
      },
      'mean': 239.7,
      'stddev': 461.78,
      'flag': 'alert'
    },
    {
      'canonId': 'Mistral 5 Nano',
      'name': 'Mistral 5 Nano',
      'vendor': 'Mistral',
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
        'designarena': 1356,
        'hle_diamond': 24.6,
        'vals_index': 58.87,
        'vals_finance_agent': 61.88,
        'vals_finance_index': 59.47,
        'vals_emb': 71.57,
        'vals_tax_agent': 36.24
      },
      'mean': 238.4,
      'stddev': 456.52,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Haiku 4.5',
      'name': 'claude-haiku-4-5',
      'vendor': 'Anthropic',
      'sources': [
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'deepswe_v10': 0,
        'designarena': 1156,
        'gpqa_diamond': 73.3,
        'hle_diamond': 4.5,
        'vals_tax_agent': 5.86
      },
      'mean': 247.9,
      'stddev': 454.84,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6 Sol',
      'name': 'GPT-6 Sol',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 68.8,
        'deepswe_v11': 68.8,
        'designarena': 1354,
        'gpqa_diamond': 94.32,
        'hle_diamond': 32.8,
        'lastexam_v10': 58.6,
        'vals_tax_agent': 15
      },
      'mean': 241.8,
      'stddev': 454.7,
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
      'canonId': 'Claude Fable 5',
      'name': 'Claude Fable 5',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 66.64,
        'deepswe_v11': 70,
        'designarena': 1354,
        'gpqa_diamond': 85.86,
        'lastexam_v10': 48.7,
        'posttrainbench': 37.27,
        'vals_tax_agent': 38.28
      },
      'mean': 243,
      'stddev': 453.88,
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
      'canonId': 'Tencent Hy3',
      'name': 'Hy3',
      'vendor': 'Tencent',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 28,
        'deepswe_v11': 28,
        'deepswe_v10': 28,
        'designarena': 1242,
        'gpqa_diamond': 90.4,
        'hle_diamond': 11.6
      },
      'mean': 238,
      'stddev': 449.7,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4.1 Flash 1214',
      'name': 'DeepSeek-V4.1-Flash (1214)',
      'vendor': 'DeepSeek',
      'sources': [
        'designarena',
        'frontiercs',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'designarena': 1383,
        'frontiercs': 49.2,
        'hle_diamond': 33.1,
        'vals_index': 61.46,
        'vals_finance_agent': 65.22,
        'vals_finance_index': 61.19,
        'vals_emb': 69.31,
        'vals_tax_agent': 41.77
      },
      'mean': 220.5,
      'stddev': 439.52,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 3.1 Pro Preview',
      'name': 'Gemini 3.1 Pro Preview',
      'vendor': 'Google',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 11.7,
        'deepswe_v11': 12,
        'deepswe_v10': 10,
        'designarena': 1273,
        'gpqa_diamond': 94.3,
        'lastexam_v10': 32.7,
        'vals_tax_agent': 9.3
      },
      'mean': 206.1,
      'stddev': 436.46,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi K3.2 Flash',
      'name': 'Kimi K3.2 Flash',
      'vendor': 'Moonshot',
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
        'designarena': 1385,
        'gpqa_diamond': 93.3,
        'hle_diamond': 39.3,
        'vals_index': 67.3,
        'vals_finance_agent': 68.45,
        'vals_finance_index': 67.81,
        'vals_emb': 71.47,
        'vals_tax_agent': 60.91
      },
      'mean': 231.7,
      'stddev': 436.13,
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
        'datalearner': 69.34,
        'deepswe_v11': 74,
        'designarena': 1370,
        'gpqa_diamond': 93.74,
        'hle_diamond': 38.1,
        'lastexam_v10': 55.9,
        'posttrainbench': 35.66,
        'vals_tax_agent': 47.1
      },
      'mean': 223,
      'stddev': 433.92,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Ember 1.1',
      'name': 'Muse Ember 1.1',
      'vendor': 'Meta',
      'sources': [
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
        'designarena': 1435,
        'gpqa_diamond': 92.3,
        'hle_diamond': 30,
        'lastexam_v10': 66.4,
        'vals_index': 61.72,
        'vals_finance_agent': 64.17,
        'vals_finance_index': 60.62,
        'vals_emb': 73.61,
        'vals_tax_agent': 34.13
      },
      'mean': 213.1,
      'stddev': 432.37,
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
        'designarena': 1276,
        'gpqa_diamond': 89.23,
        'vals_index': 41.57,
        'vals_finance_agent': 54.71,
        'vals_finance_index': 47.22,
        'vals_emb': 57.88,
        'vals_tax_agent': 18.17
      },
      'mean': 226.4,
      'stddev': 428.95,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemini 4 Helium',
      'name': 'Gemini Helium',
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
        'designarena': 1429,
        'frontiercs': 55.3,
        'gpqa_diamond': 93.62,
        'hle_diamond': 64.7,
        'vals_index': 63.55,
        'vals_finance_agent': 65.24,
        'vals_finance_index': 63.58,
        'vals_emb': 73.87,
        'vals_tax_agent': 44.47
      },
      'mean': 217,
      'stddev': 428.68,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.2',
      'name': 'GLM-5.2',
      'vendor': 'zAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'posttrainbench'
      ],
      'scores': {
        'datalearner': 41.37,
        'deepswe_v11': 44,
        'deepswe_v10': 42,
        'designarena': 1328,
        'gpqa_diamond': 91.86,
        'hle_diamond': 17.7,
        'lastexam_v10': 41.1,
        'posttrainbench': 30.4
      },
      'mean': 204.6,
      'stddev': 425.09,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4 Flash 0731',
      'name': 'DeepSeek V4 Flash 0731',
      'vendor': 'DeepSeek',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 53.85,
        'deepswe_v11': 53.7,
        'deepswe_v10': 54.4,
        'designarena': 1259.5,
        'gpqa_diamond': 82.23,
        'lastexam_v10': 25.2,
        'vals_tax_agent': 28.07
      },
      'mean': 222.4,
      'stddev': 423.75,
      'flag': 'alert'
    },
    {
      'canonId': 'Mistral Large 4',
      'name': 'Mistral Large 4',
      'vendor': 'Mistral',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'hle_diamond',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 61.7,
        'deepswe_v11': 61.7,
        'designarena': 1324.5,
        'hle_diamond': 12.3,
        'vals_finance_agent': 61.38,
        'vals_finance_index': 56.9,
        'vals_emb': 68.97,
        'vals_tax_agent': 30.39
      },
      'mean': 209.7,
      'stddev': 421.73,
      'flag': 'alert'
    },
    {
      'canonId': 'Grok 4.5',
      'name': 'Grok 4.5',
      'vendor': 'xAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 53.8,
        'deepswe_v11': 54,
        'deepswe_v10': 53,
        'designarena': 1316,
        'gpqa_diamond': 93.43,
        'lastexam_v10': 51.2,
        'posttrainbench': 22.63,
        'vals_tax_agent': 24.86
      },
      'mean': 208.6,
      'stddev': 419.05,
      'flag': 'alert'
    },
    {
      'canonId': 'Ergo 1.0',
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
        'designarena': 1380,
        'hle_diamond': 20.5,
        'vals_index': 57.04,
        'vals_finance_agent': 61.38,
        'vals_finance_index': 54.72,
        'vals_emb': 67.41,
        'vals_tax_agent': 23.74
      },
      'mean': 201.5,
      'stddev': 417.09,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Fable 5.1',
      'name': 'Claude Fable 5.1',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'frontiercs',
        'gpqa_diamond',
        'hle_diamond',
        'posttrainbench',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 67.4,
        'deepswe_v11': 67.4,
        'designarena': 1384,
        'frontiercs': 41.9,
        'gpqa_diamond': 93.74,
        'hle_diamond': 51.6,
        'posttrainbench': 44.65,
        'vals_emb': 76.73,
        'vals_tax_agent': 50.75
      },
      'mean': 208.7,
      'stddev': 415.83,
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
        'datalearner': 63.86,
        'deepswe_v11': 73,
        'deepswe_v10': 72.7,
        'designarena': 1376.5,
        'gpqa_diamond': 94.14,
        'hle_diamond': 30.4,
        'lastexam_v10': 53.6,
        'posttrainbench': 31.01,
        'vals_tax_agent': 31.09
      },
      'mean': 202.9,
      'stddev': 415.46,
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
        'designarena': 901,
        'gpqa_diamond': 70.1
      },
      'mean': 485.6,
      'stddev': 415.45,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.4',
      'name': 'GPT-5.4',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'posttrainbench'
      ],
      'scores': {
        'datalearner': 51.8,
        'deepswe_v11': 52,
        'deepswe_v10': 56,
        'designarena': 1235.75,
        'gpqa_diamond': 89.9,
        'lastexam_v10': 37.3,
        'posttrainbench': 17.76
      },
      'mean': 220.1,
      'stddev': 415.14,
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
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 71.9,
        'deepswe_v11': 71.9,
        'designarena': 1369,
        'hle_diamond': 15.2,
        'lastexam_v10': 31.6,
        'vals_finance_agent': 64.26,
        'vals_finance_index': 57.85,
        'vals_emb': 67.35,
        'vals_tax_agent': 32.39
      },
      'mean': 197.9,
      'stddev': 414.48,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.5',
      'name': 'GPT-5.5',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 53.1,
        'deepswe_v11': 67,
        'deepswe_v10': 70,
        'designarena': 1303,
        'gpqa_diamond': 94,
        'lastexam_v10': 47.9,
        'posttrainbench': 23.87,
        'vals_tax_agent': 21.76
      },
      'mean': 210.1,
      'stddev': 413.69,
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
        'designarena': 1376,
        'frontiercs': 48.8,
        'gpqa_diamond': 96.78,
        'hle_diamond': 52.6,
        'vals_index': 67.3,
        'vals_finance_agent': 65.12,
        'vals_finance_index': 66.14,
        'vals_emb': 75.8,
        'vals_tax_agent': 52.31
      },
      'mean': 211.2,
      'stddev': 412.05,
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
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 74.9,
        'deepswe_v11': 74.9,
        'designarena': 1303,
        'hle_diamond': 32.7,
        'vals_finance_agent': 64.71,
        'vals_finance_index': 58.05,
        'vals_emb': 66.18,
        'vals_tax_agent': 34.4
      },
      'mean': 213.6,
      'stddev': 412.04,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Opus 4.8',
      'name': 'Claude Opus 4.8',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'lastexam_v10',
        'posttrainbench',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 50.94,
        'deepswe_v11': 59,
        'deepswe_v10': 58,
        'designarena': 1297,
        'gpqa_diamond': 93.6,
        'lastexam_v10': 45.1,
        'posttrainbench': 30.83,
        'vals_tax_agent': 30
      },
      'mean': 208.1,
      'stddev': 412.01,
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
        'designarena': 1286,
        'gpqa_diamond': 81.31,
        'hle_diamond': 16,
        'vals_finance_agent': 54.34,
        'vals_finance_index': 48.37,
        'vals_emb': 59.75,
        'vals_tax_agent': 20.59
      },
      'mean': 198.3,
      'stddev': 411.67,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.6 Terra',
      'name': 'GPT-5.6 Terra',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 48.56,
        'deepswe_v11': 70,
        'deepswe_v10': 69.6,
        'designarena': 1282,
        'gpqa_diamond': 93.31,
        'hle_diamond': 28.8,
        'lastexam_v10': 50.7,
        'vals_tax_agent': 30.04
      },
      'mean': 209.1,
      'stddev': 406.01,
      'flag': 'alert'
    },
    {
      'canonId': 'Tencent Hy4 Flash',
      'name': 'Hy4 Flash',
      'vendor': 'Tencent',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'hle_diamond',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 64.6,
        'deepswe_v11': 64.6,
        'designarena': 1274,
        'hle_diamond': 17.9,
        'vals_finance_agent': 60.81,
        'vals_finance_index': 52.69,
        'vals_emb': 62.97,
        'vals_tax_agent': 23.25
      },
      'mean': 202.6,
      'stddev': 405.33,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-5.6 Luna',
      'name': 'GPT-5.6 Luna',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 36.26,
        'deepswe_v11': 67,
        'deepswe_v10': 67.2,
        'designarena': 1272,
        'gpqa_diamond': 91.6,
        'hle_diamond': 20.9,
        'lastexam_v10': 50.4,
        'vals_tax_agent': 24.82
      },
      'mean': 203.8,
      'stddev': 404.37,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Haiku 5.5',
      'name': 'Claude Haiku 5.5',
      'vendor': 'Anthropic',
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
        'datalearner': 59.3,
        'deepswe_v11': 59.3,
        'designarena': 1336,
        'hle_diamond': 20.8,
        'vals_index': 57.18,
        'vals_finance_agent': 65.37,
        'vals_finance_index': 57.45,
        'vals_emb': 65.48,
        'vals_tax_agent': 31.92
      },
      'mean': 194.8,
      'stddev': 403.75,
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
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 72.83,
        'deepswe_v11': 74,
        'designarena': 1345,
        'gpqa_diamond': 95.25,
        'hle_diamond': 33.3,
        'vals_finance_agent': 65.76,
        'vals_finance_index': 60.46,
        'vals_emb': 72.87,
        'vals_tax_agent': 32.12
      },
      'mean': 205.7,
      'stddev': 403.23,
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
        'designarena': 1246,
        'gpqa_diamond': 88.26,
        'hle_diamond': 11.2,
        'vals_index': 28.31,
        'vals_finance_agent': 49.87,
        'vals_finance_index': 38.25,
        'vals_emb': 40.97,
        'vals_tax_agent': 15.29
      },
      'mean': 189.8,
      'stddev': 399.84,
      'flag': 'alert'
    },
    {
      'canonId': 'GPT-6 Luna',
      'name': 'GPT-6 Luna',
      'vendor': 'OpenAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'designarena',
        'hle_diamond',
        'lastexam_v10',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 66.6,
        'deepswe_v11': 66.6,
        'designarena': 1312,
        'hle_diamond': 22.2,
        'lastexam_v10': 50.9,
        'vals_finance_agent': 56.84,
        'vals_finance_index': 53.05,
        'vals_emb': 69.95,
        'vals_tax_agent': 19.95
      },
      'mean': 190.9,
      'stddev': 396.74,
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
        'designarena': 1355,
        'frontiercs': 46.8,
        'gpqa_diamond': 94.32,
        'hle_diamond': 35.7,
        'lastexam_v10': 60,
        'vals_index': 59.84,
        'vals_finance_agent': 55.96,
        'vals_finance_index': 53.32,
        'vals_emb': 73.33,
        'vals_tax_agent': 17.08
      },
      'mean': 185.1,
      'stddev': 390.44,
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
        'designarena': 1412,
        'frontiercs': 45.6,
        'hle_diamond': 44.9,
        'posttrainbench': 36.72,
        'vals_index': 62.5,
        'vals_finance_agent': 66.68,
        'vals_finance_index': 61.99,
        'vals_emb': 70.83,
        'vals_tax_agent': 40.35
      },
      'mean': 181.2,
      'stddev': 389.45,
      'flag': 'alert'
    },
    {
      'canonId': 'Claude Sonnet 5.5',
      'name': 'Claude Sonnet 5.5',
      'vendor': 'Anthropic',
      'sources': [
        'datalearner',
        'deepswe_v11',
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
        'datalearner': 71,
        'deepswe_v11': 71,
        'designarena': 1416,
        'frontiercs': 54.7,
        'gpqa_diamond': 95.58,
        'hle_diamond': 33.1,
        'vals_index': 69.67,
        'vals_finance_agent': 67.28,
        'vals_finance_index': 64.53,
        'vals_emb': 75.9,
        'vals_tax_agent': 41.96
      },
      'mean': 187.3,
      'stddev': 388.86,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Spark Open',
      'name': 'Muse Spark Open',
      'vendor': 'Meta',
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
        'datalearner': 60,
        'deepswe_v11': 60,
        'designarena': 1348,
        'gpqa_diamond': 89,
        'hle_diamond': 24.9,
        'vals_index': 45.58,
        'vals_finance_agent': 60.67,
        'vals_finance_index': 52.99,
        'vals_emb': 61.98,
        'vals_tax_agent': 26.32
      },
      'mean': 182.9,
      'stddev': 388.75,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling 2 Mini',
      'name': 'Inkling 2 Mini',
      'vendor': 'Thinking Machines Lab',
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
        'datalearner': 48.2,
        'deepswe_v11': 48.2,
        'designarena': 1334,
        'gpqa_diamond': 86.9,
        'hle_diamond': 15.2,
        'vals_index': 44.1,
        'vals_finance_agent': 56.54,
        'vals_finance_index': 50.05,
        'vals_emb': 66.02,
        'vals_tax_agent': 14.12
      },
      'mean': 176.3,
      'stddev': 386.43,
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
        'datalearner': 71.3,
        'deepswe_v11': 73.7,
        'designarena': 1349,
        'frontiercs': 3.6,
        'hle_diamond': 20.4,
        'lastexam_v10': 55,
        'vals_index': 51.88,
        'vals_finance_agent': 58.83,
        'vals_finance_index': 55.91,
        'vals_emb': 67.84,
        'vals_tax_agent': 32.14
      },
      'mean': 167.2,
      'stddev': 374.29,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.8-Max',
      'name': 'Qwen3.8-Max-0902',
      'vendor': 'Alibaba',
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
        'datalearner': 65.37,
        'deepswe_v11': 63.15,
        'designarena': 1340,
        'frontiercs': 24.7,
        'gpqa_diamond': 92.6,
        'hle_diamond': 22.65,
        'lastexam_v10': 52.5,
        'vals_finance_agent': 58.83,
        'vals_finance_index': 61.66,
        'vals_emb': 68.99,
        'vals_tax_agent': 40.88
      },
      'mean': 171.9,
      'stddev': 369.87,
      'flag': 'alert'
    },
    {
      'canonId': 'Beam',
      'name': 'Beam',
      'vendor': 'Reflection AI',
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
        'datalearner': 44.4,
        'deepswe_v11': 44.4,
        'designarena': 1268,
        'gpqa_diamond': 90.6,
        'hle_diamond': 12.8,
        'vals_index': 41.65,
        'vals_finance_agent': 51.83,
        'vals_finance_index': 46.5,
        'vals_emb': 64.73,
        'vals_tax_agent': 8.81
      },
      'mean': 167.4,
      'stddev': 367.54,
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
        'designarena': 1345,
        'frontiercs': 27.3,
        'gpqa_diamond': 90.9,
        'hle_diamond': 21.6,
        'lastexam_v10': 35.4,
        'vals_index': 59.7,
        'vals_finance_agent': 62.93,
        'vals_finance_index': 60.89,
        'vals_emb': 69.17,
        'vals_tax_agent': 44.35
      },
      'mean': 164.1,
      'stddev': 356.61,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4 Pro 0813',
      'name': 'DeepSeek-V4-Pro',
      'vendor': 'DeepSeek',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'designarena',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 46.1,
        'deepswe_v11': 62.9,
        'deepswe_v10': 35.35,
        'designarena': 1283,
        'gpqa_diamond': 81,
        'hle_diamond': 13.4,
        'lastexam_v10': 27.6,
        'vals_finance_agent': 57.12,
        'vals_finance_index': 52.94,
        'vals_emb': 65.13,
        'vals_tax_agent': 25.97
      },
      'mean': 159.1,
      'stddev': 355.9,
      'flag': 'alert'
    },
    {
      'canonId': 'Kimi K3',
      'name': 'Kimi K3',
      'vendor': 'Moonshot',
      'sources': [
        'datalearner',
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
        'datalearner': 68.5,
        'deepswe_v11': 69,
        'deepswe_v10': 67.5,
        'designarena': 1410,
        'frontiercs': 28.3,
        'gpqa_diamond': 93.54,
        'hle_diamond': 21.7,
        'lastexam_v10': 51.6,
        'posttrainbench': 31.48,
        'vals_index': 51.15,
        'vals_finance_agent': 60.01,
        'vals_finance_index': 57.96,
        'vals_emb': 71.26,
        'vals_tax_agent': 33.37
      },
      'mean': 151.1,
      'stddev': 349.69,
      'flag': 'alert'
    },
    {
      'canonId': 'GLM-5.3-Flash',
      'name': 'GLM-5.3-Flash',
      'vendor': 'zAI',
      'sources': [
        'datalearner',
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
        'datalearner': 63.4,
        'deepswe_v11': 63,
        'designarena': 1322,
        'frontiercs': 26.6,
        'gpqa_diamond': 90.15,
        'hle_diamond': 16.8,
        'lastexam_v10': 26.3,
        'posttrainbench': 36.79,
        'vals_index': 49.57,
        'vals_finance_agent': 60.59,
        'vals_finance_index': 55.83,
        'vals_emb': 66.25,
        'vals_tax_agent': 31.55
      },
      'mean': 146.8,
      'stddev': 339.82,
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
      'canonId': 'Gemma 4 12B',
      'name': 'Gemma 4 12B',
      'vendor': 'Google',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 78.8,
        'hle_diamond': 5.2
      },
      'mean': 42,
      'stddev': 36.8,
      'flag': 'alert'
    },
    {
      'canonId': 'Gemma 4 31B',
      'name': 'Gemma 4 31B',
      'vendor': 'Google',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 0.3,
        'deepswe_v11': 0.3,
        'gpqa_diamond': 84.3,
        'hle_diamond': 7.2
      },
      'mean': 23,
      'stddev': 35.49,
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
      'canonId': 'Qwen3.8 2.4T A95B',
      'name': 'Qwen3.8-2.4T-A95B',
      'vendor': 'Alibaba',
      'sources': [
        'gpqa_diamond',
        'hle_diamond'
      ],
      'scores': {
        'gpqa_diamond': 93.54,
        'hle_diamond': 23
      },
      'mean': 58.3,
      'stddev': 35.27,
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
      'canonId': 'Xing4.1-Flash',
      'name': 'Xing4.1-Flash',
      'vendor': 'China Telecom',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 73.5,
        'deepswe_v11': 73.5,
        'hle_diamond': 14.8
      },
      'mean': 53.9,
      'stddev': 27.67,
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
        'vals_index': 29.68,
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
      'canonId': 'Qwen3.8-Flash',
      'name': 'Qwen3.8-Flash-Next',
      'vendor': 'Alibaba',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 61.9,
        'deepswe_v11': 61.9,
        'gpqa_diamond': 91.7,
        'hle_diamond': 16.3,
        'lastexam_v10': 51.2
      },
      'mean': 56.6,
      'stddev': 24.25,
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
      'canonId': 'Step 5 Preview',
      'name': 'Step 5 Preview',
      'vendor': 'StepFun',
      'sources': [
        'datalearner',
        'deepswe_v11',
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
        'datalearner': 64.85,
        'deepswe_v11': 67.7,
        'frontiercs': 12.9,
        'gpqa_diamond': 93.5,
        'hle_diamond': 24.3,
        'lastexam_v10': 29.5,
        'vals_index': 53.28,
        'vals_finance_agent': 58.9,
        'vals_finance_index': 55.43,
        'vals_emb': 69.55,
        'vals_tax_agent': 27.27
      },
      'mean': 50.7,
      'stddev': 23.15,
      'flag': 'alert'
    },
    {
      'canonId': 'Inkling Small',
      'name': 'Inkling-Small',
      'vendor': 'Thinking Machines',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 17.4,
        'deepswe_v11': 17.4,
        'gpqa_diamond': 89.5,
        'hle_diamond': 12.1,
        'vals_index': 26.62,
        'vals_finance_agent': 44.78,
        'vals_finance_index': 36.27,
        'vals_emb': 40.82,
        'vals_tax_agent': 15.39
      },
      'mean': 33.4,
      'stddev': 22.79,
      'flag': 'alert'
    },
    {
      'canonId': 'Qwen3.8-27B',
      'name': 'Qwen3.8-27B',
      'vendor': 'Alibaba',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'gpqa_diamond',
        'hle_diamond',
        'lastexam_v10',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 42.2,
        'deepswe_v11': 42.2,
        'gpqa_diamond': 89.2,
        'hle_diamond': 15.3,
        'lastexam_v10': 42.9,
        'vals_tax_agent': 30.89
      },
      'mean': 43.8,
      'stddev': 22.53,
      'flag': 'alert'
    },
    {
      'canonId': 'MiMo-V2.6-Flash',
      'name': 'MiMo-V2.6-Flash',
      'vendor': 'Xiaomi',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond',
        'lastexam_v10',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 67.9,
        'deepswe_v11': 67.9,
        'hle_diamond': 13.7,
        'lastexam_v10': 27.6,
        'vals_finance_agent': 63.32,
        'vals_finance_index': 57.15,
        'vals_emb': 68.88,
        'vals_tax_agent': 28.51
      },
      'mean': 49.4,
      'stddev': 20.93,
      'flag': 'alert'
    },
    {
      'canonId': 'Tencent Hy4 Preview',
      'name': 'Hy4 preview',
      'vendor': 'Tencent',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'gpqa_diamond',
        'lastexam_v10',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'datalearner': 64.3,
        'deepswe_v11': 64.3,
        'deepswe_v10': 64.3,
        'gpqa_diamond': 92.3,
        'lastexam_v10': 22.8,
        'vals_finance_agent': 61.62,
        'vals_finance_index': 57.51,
        'vals_emb': 68.95,
        'vals_tax_agent': 32.62
      },
      'mean': 58.7,
      'stddev': 19.17,
      'flag': 'alert'
    },
    {
      'canonId': 'Ling 3.3 Flash',
      'name': 'Ling 3.3 Flash',
      'vendor': 'inclusionAI',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'hle_diamond'
      ],
      'scores': {
        'datalearner': 74.3,
        'deepswe_v11': 74.3,
        'hle_diamond': 37.1
      },
      'mean': 61.9,
      'stddev': 17.54,
      'flag': 'alert'
    },
    {
      'canonId': 'DeepSeek V4 Flash Vision Exp',
      'name': 'DeepSeek-V4-Flash-Vision-Exp',
      'vendor': 'DeepSeek',
      'sources': [
        'datalearner',
        'deepswe_v11',
        'deepswe_v10',
        'hle_diamond',
        'lastexam_v10'
      ],
      'scores': {
        'datalearner': 59.3,
        'deepswe_v11': 59.3,
        'deepswe_v10': 59.3,
        'hle_diamond': 21.1,
        'lastexam_v10': 27.3
      },
      'mean': 45.3,
      'stddev': 17.31,
      'flag': 'alert'
    },
    {
      'canonId': 'Muse Glimmer 1.5 30B',
      'name': 'Muse Glimmer 1.5 30b',
      'vendor': 'Meta',
      'sources': [
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'vals_index': 56.78,
        'vals_finance_agent': 63.29,
        'vals_finance_index': 57.15,
        'vals_emb': 69.36,
        'vals_tax_agent': 27.76
      },
      'mean': 54.9,
      'stddev': 14.32,
      'flag': 'alert'
    },
    {
      'canonId': 'Mistral Large 4 Oss',
      'name': 'Mistral Large 4 Oss',
      'vendor': 'Mistral',
      'sources': [
        'vals_index',
        'vals_finance_agent',
        'vals_finance_index',
        'vals_emb',
        'vals_tax_agent'
      ],
      'scores': {
        'vals_index': 54.58,
        'vals_finance_agent': 61.72,
        'vals_finance_index': 56.98,
        'vals_emb': 68.67,
        'vals_tax_agent': 30.67
      },
      'mean': 54.5,
      'stddev': 12.86,
      'flag': 'alert'
    },
    {
      'canonId': 'Ling 3.0 Flash Fin',
      'name': 'Ling 3.0 Flash Fin',
      'vendor': 'inclusionAI',
      'sources': [
        'hle_diamond',
        'vals_tax_agent'
      ],
      'scores': {
        'hle_diamond': 5.4,
        'vals_tax_agent': 20.6
      },
      'mean': 13,
      'stddev': 7.6,
      'flag': 'warn'
    },
    {
      'canonId': 'Fugu Max V2',
      'name': 'Fugu Max v2',
      'vendor': 'Sakana AI',
      'sources': [
        'datalearner',
        'deepswe_v11'
      ],
      'scores': {
        'datalearner': 85,
        'deepswe_v11': 85
      },
      'mean': 85,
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
      'canonId': 'SWE-2 Flash',
      'name': 'SWE-2 Flash',
      'vendor': 'Cognition',
      'sources': [
        'datalearner',
        'deepswe_v11'
      ],
      'scores': {
        'datalearner': 60.1,
        'deepswe_v11': 60.1
      },
      'mean': 60.1,
      'stddev': 0,
      'flag': 'ok'
    },
    {
      'canonId': 'MAI Code 2 Flash',
      'name': 'MAI Code 2 Flash',
      'vendor': '微软',
      'sources': [
        'datalearner',
        'deepswe_v11'
      ],
      'scores': {
        'datalearner': 59.9,
        'deepswe_v11': 59.9
      },
      'mean': 59.9,
      'stddev': 0,
      'flag': 'ok'
    },
    {
      'canonId': 'INTELLECT-4',
      'name': 'INTELLECT-4',
      'vendor': 'Prime Intellect',
      'sources': [
        'datalearner',
        'deepswe_v11'
      ],
      'scores': {
        'datalearner': 58,
        'deepswe_v11': 58
      },
      'mean': 58,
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
      'total': 158,
      'complete': 158,
      'modelCount': 158,
      'missingFields': {},
      'flag': 'ok'
    },
    'datalearner': {
      'rate': 1,
      'total': 133,
      'complete': 133,
      'modelCount': 133,
      'missingFields': {},
      'flag': 'ok'
    },
    'arcagi3': {
      'rate': 1,
      'total': 36,
      'complete': 36,
      'modelCount': 36,
      'missingFields': {},
      'flag': 'ok'
    },
    'arena_agent': {
      'rate': 1,
      'total': 82,
      'complete': 82,
      'modelCount': 82,
      'missingFields': {},
      'flag': 'ok'
    },
    'arena_webdev': {
      'rate': 1,
      'total': 180,
      'complete': 180,
      'modelCount': 180,
      'missingFields': {},
      'flag': 'ok'
    },
    'arenaofbias': {
      'rate': 1,
      'total': 115,
      'complete': 115,
      'modelCount': 115,
      'missingFields': {},
      'flag': 'ok'
    },
    'automationbench': {
      'rate': 1,
      'total': 83,
      'complete': 83,
      'modelCount': 83,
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
    'benchcad21': {
      'rate': 1,
      'total': 35,
      'complete': 35,
      'modelCount': 35,
      'missingFields': {},
      'flag': 'ok'
    },
    'benchleader_supp': {
      'rate': 1,
      'total': 624,
      'complete': 624,
      'modelCount': 624,
      'missingFields': {},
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
      'total': 215,
      'complete': 215,
      'modelCount': 215,
      'missingFields': {},
      'flag': 'ok'
    },
    'cursorbench': {
      'rate': 1,
      'total': 25,
      'complete': 25,
      'modelCount': 25,
      'missingFields': {},
      'flag': 'ok'
    },
    'deepswe_v11': {
      'rate': 1,
      'total': 82,
      'complete': 82,
      'modelCount': 82,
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
      'total': 226,
      'complete': 226,
      'modelCount': 226,
      'missingFields': {},
      'flag': 'ok'
    },
    'frontiercode': {
      'rate': 1,
      'total': 41,
      'complete': 41,
      'modelCount': 41,
      'missingFields': {},
      'flag': 'ok'
    },
    'frontiercode_aa': {
      'rate': 1,
      'total': 115,
      'complete': 115,
      'modelCount': 115,
      'missingFields': {},
      'flag': 'ok'
    },
    'frontiercs': {
      'rate': 1,
      'total': 31,
      'complete': 31,
      'modelCount': 31,
      'missingFields': {},
      'flag': 'ok'
    },
    'frontiermath_v2': {
      'rate': 1,
      'total': 83,
      'complete': 83,
      'modelCount': 83,
      'missingFields': {},
      'flag': 'ok'
    },
    'frontierrsi': {
      'rate': 1,
      'total': 21,
      'complete': 21,
      'modelCount': 21,
      'missingFields': {},
      'flag': 'ok'
    },
    'frontierswe': {
      'rate': 1,
      'total': 30,
      'complete': 30,
      'modelCount': 30,
      'missingFields': {},
      'flag': 'ok'
    },
    'gpqa_diamond': {
      'rate': 1,
      'total': 284,
      'complete': 284,
      'modelCount': 284,
      'missingFields': {},
      'flag': 'ok'
    },
    'hle': {
      'rate': 1,
      'total': 292,
      'complete': 292,
      'modelCount': 292,
      'missingFields': {},
      'flag': 'ok'
    },
    'hle_diamond': {
      'rate': 1,
      'total': 153,
      'complete': 153,
      'modelCount': 153,
      'missingFields': {},
      'flag': 'ok'
    },
    'lastexam': {
      'rate': 1,
      'total': 44,
      'complete': 44,
      'modelCount': 44,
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
      'total': 191,
      'complete': 0,
      'modelCount': 191,
      'missingFields': {
        'score': 191
      },
      'flag': 'warn'
    },
    'modeldial': {
      'rate': 1,
      'total': 76,
      'complete': 76,
      'modelCount': 76,
      'missingFields': {},
      'flag': 'ok'
    },
    'nl2repo': {
      'rate': 1,
      'total': 70,
      'complete': 70,
      'modelCount': 70,
      'missingFields': {},
      'flag': 'ok'
    },
    'octathlon': {
      'rate': 1,
      'total': 37,
      'complete': 37,
      'modelCount': 37,
      'missingFields': {},
      'flag': 'ok'
    },
    'osworld': {
      'rate': 1,
      'total': 75,
      'complete': 75,
      'modelCount': 75,
      'missingFields': {},
      'flag': 'ok'
    },
    'posttrainbench': {
      'rate': 1,
      'total': 29,
      'complete': 29,
      'modelCount': 29,
      'missingFields': {},
      'flag': 'ok'
    },
    'programbench': {
      'rate': 1,
      'total': 64,
      'complete': 64,
      'modelCount': 64,
      'missingFields': {},
      'flag': 'ok'
    },
    'tbench': {
      'rate': 1,
      'total': 119,
      'complete': 119,
      'modelCount': 119,
      'missingFields': {},
      'flag': 'ok'
    },
    'tbench_v21': {
      'rate': 1,
      'total': 92,
      'complete': 92,
      'modelCount': 92,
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
      'total': 17,
      'complete': 17,
      'modelCount': 17,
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
      'total': 43,
      'complete': 43,
      'modelCount': 43,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_finance_agent': {
      'rate': 1,
      'total': 61,
      'complete': 61,
      'modelCount': 61,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_finance_index': {
      'rate': 1,
      'total': 60,
      'complete': 60,
      'modelCount': 60,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_emb': {
      'rate': 1,
      'total': 62,
      'complete': 62,
      'modelCount': 62,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_tax_agent': {
      'rate': 1,
      'total': 106,
      'complete': 106,
      'modelCount': 106,
      'missingFields': {},
      'flag': 'ok'
    },
    'vals_vibe_code': {
      'rate': 1,
      'total': 65,
      'complete': 65,
      'modelCount': 65,
      'missingFields': {},
      'flag': 'ok'
    }
  },
  'timeliness': {
    'aa_coding_agents': {
      'updated': '2026-11-13',
      'ageDays': 49,
      'flag': 'alert',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'apex': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arc_agi_2': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'datalearner': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arcagi3': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arena_agent': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 7,
      'alertAgeDays': 14
    },
    'arena_webdev': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'arenaofbias': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'automationbench': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'bench_catalog': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'benchcad': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'benchcad21': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'benchleader_supp': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'cad_arena': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'critpt': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'cursorbench': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'deepswe_v11': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'deepswe_v10': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'designarena': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercode': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercode_v11': {
      'updated': '2026-11-30',
      'ageDays': 32,
      'flag': 'alert',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercode_aa': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiercs': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontiermath_v2': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'frontierrsi': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'frontierswe': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'gpqa_diamond': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'hle': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'hle_diamond': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'lastexam': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'lastexam_v10': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'llm2014': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'modeldial': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'nl2repo': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'octathlon': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'osworld': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'posttrainbench': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'programbench': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench_v21': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbench_v3': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'tbscience': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_codemigration': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 14,
      'alertAgeDays': 30
    },
    'vals_index': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_finance_agent': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_finance_index': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_emb': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_tax_agent': {
      'updated': '2027-01-01',
      'ageDays': 0,
      'flag': 'ok',
      'warnAgeDays': 3,
      'alertAgeDays': 7
    },
    'vals_vibe_code': {
      'updated': '2027-01-01',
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
      'message': '数据已 49 天未更新(>7 天)'
    },
    {
      'level': 'error',
      'dimension': 'timeliness',
      'sourceId': 'frontiercode_v11',
      'message': '数据已 32 天未更新(>7 天)'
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
      'sourceId': 'frontierrsi,hle_diamond',
      'message': 'Grok 5 跨源分数标准差 4141.8(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6.3 Astra (max) 跨源分数标准差 2384.04(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontierrsi,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Opus 5.6 (max) 跨源分数标准差 2063.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini 4 Neon 跨源分数标准差 1537.46(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6.2 Astra 跨源分数标准差 1502.99(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Fable 5.2 跨源分数标准差 1496.4(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini 4 Carbon 跨源分数标准差 1415.71(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6.2 Sol 跨源分数标准差 1402.37(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Opus 5.5 跨源分数标准差 1385.01(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,frontierrsi,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiniMax-M4 跨源分数标准差 1224.76(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6 Astra 跨源分数标准差 1210.79(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6.1 Sol 跨源分数标准差 1117.33(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontierrsi,gpqa_diamond,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GLM-5.4 跨源分数标准差 1084.41(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini 4 Argon 跨源分数标准差 1070.11(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Kimi K3.1 Pro 跨源分数标准差 919.85(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,hle_diamond,lastexam_v10,posttrainbench,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GLM-5.3 跨源分数标准差 918.78(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontierrsi,hle_diamond,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Grok 4.7 跨源分数标准差 889.83(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Wonder 跨源分数标准差 859.41(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,lastexam_v10,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'DeepSeek-V4.1-Flash 跨源分数标准差 858.22(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,frontierrsi,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Inkling 2 Small 跨源分数标准差 813.15(>10)'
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
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GLM 5 跨源分数标准差 601.5(>10)'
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
      'message': 'Claude Opus 4.5 跨源分数标准差 598.5(>10)'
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
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GLM 4.7 跨源分数标准差 586.65(>10)'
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
      'message': 'Claude Sonnet 4.5 跨源分数标准差 575.4(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,designarena,vals_tax_agent',
      'message': 'Muse Spark 1.2 跨源分数标准差 567.94(>10)'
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
      'message': 'Claude Opus 4.1 (Thinking) 跨源分数标准差 564.5(>10)'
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
      'message': 'GLM 4.5 跨源分数标准差 563.45(>10)'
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
      'message': 'Qwen3.7 Plus 跨源分数标准差 553.09(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond',
      'message': 'Kimi K2.7 Code 跨源分数标准差 549.78(>10)'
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
      'sourceId': 'designarena,hle_diamond,vals_tax_agent',
      'message': 'Mistral Medium 3.5 跨源分数标准差 546.08(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond',
      'message': 'ERNIE 5.5 Flash Preview 跨源分数标准差 543.38(>10)'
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
      'message': 'DeepSeek-V3-0324 跨源分数标准差 540.3(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond',
      'message': 'Muse Spark 1.1 跨源分数标准差 537.24(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,hle_diamond',
      'message': 'Step 5 跨源分数标准差 525.07(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond',
      'message': 'Muse Glimmer 1.5 跨源分数标准差 518.15(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Grok 4 Fast 跨源分数标准差 515.15(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'Gemini 3.6 Flash 跨源分数标准差 512.68(>10)'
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
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'qwen3-7-max 跨源分数标准差 511.78(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Gemini 2.5 Flash 跨源分数标准差 508.1(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'Claude Sonnet 5 跨源分数标准差 506.8(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond',
      'message': 'Nemotron 3.5 Super VL 跨源分数标准差 505.19(>10)'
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
      'message': 'Qwen3-235B-A22B-Instruct-2507 跨源分数标准差 500.25(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-4.1 跨源分数标准差 499.85(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond',
      'message': 'Qwen4-35B-A3B 跨源分数标准差 498.75(>10)'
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
      'sourceId': 'designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Sonnet 5.6 跨源分数标准差 489.11(>10)'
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
      'message': 'Grok 4 跨源分数标准差 484.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-4.1 mini 跨源分数标准差 484.5(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'Gemini 3.7 Flash 跨源分数标准差 483.95(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'Claude Sonnet 4.6 跨源分数标准差 476.6(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'Grok 4.6 跨源分数标准差 476(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Ember 跨源分数标准差 474.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'Muse Spark 1.3 跨源分数标准差 473.46(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,vals_tax_agent',
      'message': 'Gemini 3.5 Flash 跨源分数标准差 472.76(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond',
      'message': 'Muse Glimmer-30B 跨源分数标准差 470.02(>10)'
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
      'sourceId': 'designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Mistral 5 Flash 跨源分数标准差 468.45(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Wonder Full 跨源分数标准差 461.78(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Mistral 5 Nano 跨源分数标准差 456.52(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,hle_diamond,vals_tax_agent',
      'message': 'claude-haiku-4-5 跨源分数标准差 454.84(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'GPT-6 Sol 跨源分数标准差 454.7(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'Claude Fable 5 跨源分数标准差 453.88(>10)'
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
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'Mistral Small 3.2 跨源分数标准差 450.94(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond',
      'message': 'Hy3 跨源分数标准差 449.7(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'DeepSeek-V4.1-Flash (1214) 跨源分数标准差 439.52(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'Gemini 3.1 Pro Preview 跨源分数标准差 436.46(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Kimi K3.2 Flash 跨源分数标准差 436.13(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'Claude Opus 5 跨源分数标准差 433.92(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Ember 1.1 跨源分数标准差 432.37(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Mercury 3 跨源分数标准差 428.95(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini Helium 跨源分数标准差 428.68(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench',
      'message': 'GLM-5.2 跨源分数标准差 425.09(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,vals_tax_agent',
      'message': 'DeepSeek V4 Flash 0731 跨源分数标准差 423.75(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Mistral Large 4 跨源分数标准差 421.73(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'Grok 4.5 跨源分数标准差 419.05(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v11,deepswe_v10,designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Ergo 1.0 跨源分数标准差 417.09(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,posttrainbench,vals_emb,vals_tax_agent',
      'message': 'Claude Fable 5.1 跨源分数标准差 415.83(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'GPT-5.6 Sol 跨源分数标准差 415.46(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond',
      'message': 'GPT-4o 跨源分数标准差 415.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench',
      'message': 'GPT-5.4 跨源分数标准差 415.14(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,lastexam_v10,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiMo-V2.6-Pro 跨源分数标准差 414.48(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'GPT-5.5 跨源分数标准差 413.69(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini 4 Hydrogen 跨源分数标准差 412.05(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Hy4 跨源分数标准差 412.04(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,lastexam_v10,posttrainbench,vals_tax_agent',
      'message': 'Claude Opus 4.8 跨源分数标准差 412.01(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'deepswe_v10,designarena,gpqa_diamond,hle_diamond,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'minimax-m3 跨源分数标准差 411.67(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'GPT-5.6 Terra 跨源分数标准差 406.01(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Hy4 Flash 跨源分数标准差 405.33(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'GPT-5.6 Luna 跨源分数标准差 404.37(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Haiku 5.5 跨源分数标准差 403.75(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Gemini 3.8 Flash 跨源分数标准差 403.23(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Inkling 跨源分数标准差 399.84(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,hle_diamond,lastexam_v10,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6 Luna 跨源分数标准差 396.74(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GPT-6.1 Terra 跨源分数标准差 390.44(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,hle_diamond,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Qwen4-Max 跨源分数标准差 389.45(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Claude Sonnet 5.5 跨源分数标准差 388.86(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Spark Open 跨源分数标准差 388.75(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Inkling 2 Mini 跨源分数标准差 386.43(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiniMax M3.1 Flash 跨源分数标准差 374.29(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Qwen3.8-Max-0902 跨源分数标准差 369.87(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Beam 跨源分数标准差 367.54(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'DeepSeek-V4.1-Flash-1017 跨源分数标准差 356.61(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,gpqa_diamond,hle_diamond,lastexam_v10,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'DeepSeek-V4-Pro 跨源分数标准差 355.9(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Kimi K3 跨源分数标准差 349.69(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,designarena,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,posttrainbench,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'GLM-5.3-Flash 跨源分数标准差 339.82(>10)'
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
      'message': 'Ling 3.0 Flash 跨源分数标准差 38.89(>10)'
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
      'message': 'Gemma 4 12B 跨源分数标准差 36.8(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond',
      'message': 'Gemma 4 31B 跨源分数标准差 35.49(>10)'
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
      'sourceId': 'gpqa_diamond,hle_diamond',
      'message': 'Qwen3.8-2.4T-A95B 跨源分数标准差 35.27(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,hle_diamond',
      'message': 'Xing4.1-Flash 跨源分数标准差 27.67(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10',
      'message': 'Qwen3.8-Flash-Next 跨源分数标准差 24.25(>10)'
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
      'sourceId': 'datalearner,deepswe_v11,frontiercs,gpqa_diamond,hle_diamond,lastexam_v10,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Step 5 Preview 跨源分数标准差 23.15(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond,vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Inkling-Small 跨源分数标准差 22.79(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,gpqa_diamond,hle_diamond,lastexam_v10,vals_tax_agent',
      'message': 'Qwen3.8-27B 跨源分数标准差 22.53(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,hle_diamond,lastexam_v10,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'MiMo-V2.6-Flash 跨源分数标准差 20.93(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,gpqa_diamond,lastexam_v10,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Hy4 preview 跨源分数标准差 19.17(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,hle_diamond',
      'message': 'Ling 3.3 Flash 跨源分数标准差 17.54(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'datalearner,deepswe_v11,deepswe_v10,hle_diamond,lastexam_v10',
      'message': 'DeepSeek-V4-Flash-Vision-Exp 跨源分数标准差 17.31(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Muse Glimmer 1.5 30b 跨源分数标准差 14.32(>10)'
    },
    {
      'level': 'error',
      'dimension': 'consistency',
      'sourceId': 'vals_index,vals_finance_agent,vals_finance_index,vals_emb,vals_tax_agent',
      'message': 'Mistral Large 4 Oss 跨源分数标准差 12.86(>10)'
    }
  ]
};
