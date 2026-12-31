// 数据源:BenchLeader 基准目录(榜单状态元数据,更新于 2026-12-31)
// 来源:https://www.benchleader.com/data/benchmarks.json · 目录页:https://www.benchleader.com/zh/benchmarks · 目录数据日期 2026-12-31
// 用途:权威基准页章节标题旁标注榜单状态(Active/Near-saturated/Saturated/Retired),
//   按 id 对齐站内榜单;仅作提示,不参与综合分与命中数。
// 边界:本文件不含分数。leader/leader_score 属各发布方,站内不从目录取分。
// 授权:目录不受 CC BY 4.0 覆盖、文本不可转载;故只存 id/状态/覆盖配置数/最近结果日期,
//   不存 measures/caveat/leader 等目录文案;页面脚注署名来源与数据日期。
// 字段:benchmarks[]=id/name/publisher/status/configs(覆盖配置数)/lastResult/url
//   /aliases(源站别名)/inIndex+weight(是否计入其 Index 及权重)
window.BENCH_CATALOG = {
  'source': 'BenchLeader 基准目录',
  'url': 'https://www.benchleader.com/zh/benchmarks',
  'dataUrl': 'https://www.benchleader.com/data/benchmarks.json',
  'asOf': '2026-12-31',
  'updated': '2026-12-31',
  'refreshedAt': '2026-12-31 09:12',
  'total': 462,
  'benchmarks': [
    {
      'id': 'gpqa_diamond',
      'name': 'GPQA Diamond',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Saturated',
      'configs': 250,
      'lastResult': '2026-12-29',
      'url': 'https://www.benchleader.com/benchmarks/gpqa_diamond',
      'aliases': [
        'gpqa'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'frontiermath_t1_3',
      'name': 'FrontierMath Tiers 1–3',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Saturated',
      'configs': 109,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/frontiermath_t1_3',
      'aliases': [
        'frontier math',
        'frontiermath'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'frontiermath_t4',
      'name': 'FrontierMath Tier 4',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Saturated',
      'configs': 91,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/frontiermath_t4',
      'aliases': [
        'frontier math',
        'frontiermath'
      ],
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'otis_mock_aime',
      'name': 'OTIS Mock AIME',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Saturated',
      'configs': 234,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/otis_mock_aime',
      'aliases': [
        'aime'
      ],
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'math_level_5',
      'name': 'MATH Level 5',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 94,
      'lastResult': '2025-10-30',
      'url': 'https://www.benchleader.com/benchmarks/math_level_5',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'swe_bench_verified_epoch',
      'name': 'SWE-bench Verified (Epoch)',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Active',
      'configs': 32,
      'lastResult': '2026-06-25',
      'url': 'https://www.benchleader.com/benchmarks/swe_bench_verified_epoch',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'simpleqa_verified',
      'name': 'SimpleQA Verified',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Near-saturated',
      'configs': 115,
      'lastResult': '2026-12-29',
      'url': 'https://www.benchleader.com/benchmarks/simpleqa_verified',
      'aliases': [
        'simpleqa'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'hle',
      'name': 'Humanity\'s Last Exam',
      'publisher': 'Scale AI / CAIS',
      'status': 'Active',
      'configs': 47,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/hle',
      'aliases': [
        'humanity\'s last exam',
        'humanitys last exam'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'terminal_bench',
      'name': 'Terminal-Bench',
      'publisher': 'Terminal-Bench',
      'status': 'Active',
      'configs': 62,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/terminal_bench',
      'aliases': [
        'terminalbench',
        'tbench'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'simplebench',
      'name': 'SimpleBench',
      'publisher': 'SimpleBench',
      'status': 'Saturated',
      'configs': 116,
      'lastResult': '2026-12-19',
      'url': 'https://www.benchleader.com/benchmarks/simplebench',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'osworld_2',
      'name': 'OSWorld 2.0',
      'publisher': 'XLANG Lab',
      'status': 'Active',
      'configs': 9,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/osworld_2',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'osworld_2_1',
      'name': 'OSWorld 2.1',
      'publisher': 'XLANG Lab',
      'status': 'Active',
      'configs': 3,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/osworld_2_1',
      'aliases': [
        'osworld',
        'computer use'
      ]
    },
    {
      'id': 'gdpval',
      'name': 'GDPval',
      'publisher': 'OpenAI',
      'status': 'Retired',
      'configs': 6,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/gdpval',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'fiction_livebench',
      'name': 'Fiction.LiveBench 120k',
      'publisher': 'Fiction.live',
      'status': 'Saturated',
      'configs': 56,
      'lastResult': '2026-04-04',
      'url': 'https://www.benchleader.com/benchmarks/fiction_livebench',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'scicode',
      'name': 'SciCode',
      'publisher': 'SciCode',
      'status': 'Active',
      'configs': 139,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/scicode',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'cybench',
      'name': 'Cybench',
      'publisher': 'Cybench',
      'status': 'Retired',
      'configs': 12,
      'lastResult': '2025-02-27',
      'url': 'https://www.benchleader.com/benchmarks/cybench',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'rli',
      'name': 'Remote Labor Index',
      'publisher': 'Scale AI / CAIS',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/rli',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'weirdml',
      'name': 'WeirdML v2',
      'publisher': 'WeirdML',
      'status': 'Near-saturated',
      'configs': 131,
      'lastResult': '2026-09-03',
      'url': 'https://www.benchleader.com/benchmarks/weirdml',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'apex_agents',
      'name': 'APEX-Agents v1.1',
      'publisher': 'Mercor',
      'status': 'Active',
      'configs': 71,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/apex_agents',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'frontiercode',
      'name': 'FrontierCode 1.1',
      'publisher': 'Cognition',
      'status': 'Active',
      'configs': 43,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/frontiercode',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'proofbench',
      'name': 'ProofBench',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 89,
      'lastResult': '2026-12-03',
      'url': 'https://www.benchleader.com/benchmarks/proofbench',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'gso_bench',
      'name': 'GSO-Bench',
      'publisher': 'GSO-Bench',
      'status': 'Active',
      'configs': 30,
      'lastResult': '2026-09-27',
      'url': 'https://www.benchleader.com/benchmarks/gso_bench',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'epoch_eci',
      'name': 'Epoch Capabilities Index',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Active',
      'configs': 289,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/epoch_eci'
    },
    {
      'id': 'lmarena_text',
      'name': 'Arena Text',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 394,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text',
      'aliases': [
        'arena',
        'chatbot arena',
        'lmsys'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'lmarena_text_hard',
      'name': 'Arena Hard Prompts',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 394,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_hard',
      'aliases': [
        'arena',
        'hard prompts'
      ],
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'lmarena_text_coding',
      'name': 'Arena Coding',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 389,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_coding',
      'aliases': [
        'arena'
      ],
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'lmarena_webdev',
      'name': 'Arena WebDev',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 158,
      'lastResult': '2026-12-29',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_webdev',
      'aliases': [
        'arena',
        'webdev'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'lmarena_vision',
      'name': 'Arena Vision',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 166,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_vision',
      'aliases': [
        'arena'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'lmarena_agent',
      'name': 'Arena Agent',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 74,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_agent',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'livebench2_global',
      'name': 'LiveBench 2.0',
      'publisher': 'LiveBench',
      'status': 'Near-saturated',
      'configs': 37,
      'lastResult': '2026-12-16',
      'url': 'https://www.benchleader.com/benchmarks/livebench2_global',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'livebench2_reasoning',
      'name': 'LiveBench 2.0 Reasoning',
      'publisher': 'LiveBench',
      'status': 'Saturated',
      'configs': 53,
      'lastResult': '2026-12-16',
      'url': 'https://www.benchleader.com/benchmarks/livebench2_reasoning'
    },
    {
      'id': 'livebench2_coding',
      'name': 'LiveBench 2.0 Coding',
      'publisher': 'LiveBench',
      'status': 'Active',
      'configs': 37,
      'lastResult': '2026-12-16',
      'url': 'https://www.benchleader.com/benchmarks/livebench2_coding'
    },
    {
      'id': 'livebench_long_agentic',
      'name': 'LiveBench Long Agentic',
      'publisher': 'LiveBench',
      'status': 'Active',
      'configs': 53,
      'lastResult': '2026-12-16',
      'url': 'https://www.benchleader.com/benchmarks/livebench_long_agentic'
    },
    {
      'id': 'livebench_browser',
      'name': 'LiveBench Browser',
      'publisher': 'LiveBench',
      'status': 'Saturated',
      'configs': 53,
      'lastResult': '2026-12-16',
      'url': 'https://www.benchleader.com/benchmarks/livebench_browser'
    },
    {
      'id': 'livebench2_data',
      'name': 'LiveBench 2.0 Data Analysis',
      'publisher': 'LiveBench',
      'status': 'Near-saturated',
      'configs': 53,
      'lastResult': '2026-12-16',
      'url': 'https://www.benchleader.com/benchmarks/livebench2_data'
    },
    {
      'id': 'livebench_research',
      'name': 'LiveBench Research',
      'publisher': 'LiveBench',
      'status': 'Saturated',
      'configs': 53,
      'lastResult': '2026-12-16',
      'url': 'https://www.benchleader.com/benchmarks/livebench_research'
    },
    {
      'id': 'livebench_design',
      'name': 'LiveBench Design',
      'publisher': 'LiveBench',
      'status': 'Near-saturated',
      'configs': 37,
      'lastResult': '2026-12-16',
      'url': 'https://www.benchleader.com/benchmarks/livebench_design'
    },
    {
      'id': 'livebench_global',
      'name': 'LiveBench 1.0',
      'publisher': 'LiveBench',
      'status': 'Near-saturated',
      'configs': 66,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/livebench_global'
    },
    {
      'id': 'livebench_reasoning',
      'name': 'LiveBench 1.0 Reasoning',
      'publisher': 'LiveBench',
      'status': 'Saturated',
      'configs': 66,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/livebench_reasoning'
    },
    {
      'id': 'livebench_coding',
      'name': 'LiveBench 1.0 Coding',
      'publisher': 'LiveBench',
      'status': 'Near-saturated',
      'configs': 66,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/livebench_coding'
    },
    {
      'id': 'livebench_data',
      'name': 'LiveBench 1.0 Data Analysis',
      'publisher': 'LiveBench',
      'status': 'Near-saturated',
      'configs': 66,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/livebench_data'
    },
    {
      'id': 'livebench_agentic_coding',
      'name': 'LiveBench Agentic Coding',
      'publisher': 'LiveBench',
      'status': 'Active',
      'configs': 66,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/livebench_agentic_coding'
    },
    {
      'id': 'livebench_math',
      'name': 'LiveBench Mathematics',
      'publisher': 'LiveBench',
      'status': 'Saturated',
      'configs': 66,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/livebench_math'
    },
    {
      'id': 'livebench_language',
      'name': 'LiveBench Language',
      'publisher': 'LiveBench',
      'status': 'Near-saturated',
      'configs': 66,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/livebench_language'
    },
    {
      'id': 'livebench_if',
      'name': 'LiveBench Instruction Following',
      'publisher': 'LiveBench',
      'status': 'Active',
      'configs': 66,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/livebench_if'
    },
    {
      'id': 'aa_intelligence_index_v5',
      'name': 'AA Intelligence Index v5.1.1',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 49,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_intelligence_index_v5',
      'aliases': [
        'artificial analysis',
        'aa index'
      ]
    },
    {
      'id': 'aa_intelligence_index',
      'name': 'AA Intelligence Index v4.3.2',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 471,
      'lastResult': '2026-10-26',
      'url': 'https://www.benchleader.com/benchmarks/aa_intelligence_index',
      'aliases': [
        'aa index v4'
      ]
    },
    {
      'id': 'aa_progress_index',
      'name': 'AA Progress Index v1',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 514,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_progress_index',
      'aliases': [
        'progress index',
        'aa progress'
      ]
    },
    {
      'id': 'aa_ifbench',
      'name': 'IFBench',
      'publisher': 'Artificial Analysis',
      'status': 'Near-saturated',
      'configs': 316,
      'lastResult': '2026-07-09',
      'url': 'https://www.benchleader.com/benchmarks/aa_ifbench',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'aa_lcr',
      'name': 'AA-LCR v1.1',
      'publisher': 'Artificial Analysis',
      'status': 'Near-saturated',
      'configs': 342,
      'lastResult': '2026-11-09',
      'url': 'https://www.benchleader.com/benchmarks/aa_lcr',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'aa_mmmu_pro',
      'name': 'MMMU-Pro',
      'publisher': 'Artificial Analysis',
      'status': 'Near-saturated',
      'configs': 185,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_mmmu_pro',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'aa_omniscience',
      'name': 'AA-Omniscience v1.1',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 122,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_omniscience',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'aa_terminalbench_hard',
      'name': 'Terminal-Bench Hard',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 302,
      'lastResult': '2026-07-09',
      'url': 'https://www.benchleader.com/benchmarks/aa_terminalbench_hard',
      'aliases': [
        'terminalbench',
        'tbench'
      ],
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'aa_gpqa',
      'name': 'GPQA Diamond (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Saturated',
      'configs': 440,
      'lastResult': '2026-10-15',
      'url': 'https://www.benchleader.com/benchmarks/aa_gpqa'
    },
    {
      'id': 'aa_hle',
      'name': 'Humanity\'s Last Exam (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 464,
      'lastResult': '2026-11-09',
      'url': 'https://www.benchleader.com/benchmarks/aa_hle'
    },
    {
      'id': 'aa_hle_diamond',
      'name': 'HLE-Diamond (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 146,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_hle_diamond',
      'aliases': [
        'hle diamond',
        'hle-diamond'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'aa_scicode',
      'name': 'SciCode (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 163,
      'lastResult': '2026-11-09',
      'url': 'https://www.benchleader.com/benchmarks/aa_scicode'
    },
    {
      'id': 'aa_tau2',
      'name': 'τ²-Bench Telecom (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Saturated',
      'configs': 309,
      'lastResult': '2026-07-09',
      'url': 'https://www.benchleader.com/benchmarks/aa_tau2',
      'aliases': [
        'tau',
        'tau2',
        'taubench',
        'tau bench',
        'tau-bench',
        'tau2 bench',
        'tau2-bench'
      ]
    },
    {
      'id': 'vals_aime',
      'name': 'AIME (Vals)',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 85,
      'lastResult': '2026-04-16',
      'url': 'https://www.benchleader.com/benchmarks/vals_aime',
      'aliases': [
        'aime'
      ],
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'vals_livecodebench',
      'name': 'LiveCodeBench',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 130,
      'lastResult': '2026-09-01',
      'url': 'https://www.benchleader.com/benchmarks/vals_livecodebench',
      'aliases': [
        'lcb',
        'livecode'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'vals_mmlu_pro',
      'name': 'MMLU-Pro',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 127,
      'lastResult': '2026-09-01',
      'url': 'https://www.benchleader.com/benchmarks/vals_mmlu_pro',
      'aliases': [
        'mmlu'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'vals_ioi',
      'name': 'IOI',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 51,
      'lastResult': '2026-12-20',
      'url': 'https://www.benchleader.com/benchmarks/vals_ioi',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'vals_legalbench',
      'name': 'LegalBench',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 145,
      'lastResult': '2026-12-20',
      'url': 'https://www.benchleader.com/benchmarks/vals_legalbench',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'vals_corpfin',
      'name': 'CorpFin',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 124,
      'lastResult': '2026-08-12',
      'url': 'https://www.benchleader.com/benchmarks/vals_corpfin',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'vals_taxeval',
      'name': 'TaxEval',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 134,
      'lastResult': '2026-09-01',
      'url': 'https://www.benchleader.com/benchmarks/vals_taxeval',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'vals_medqa',
      'name': 'MedQA',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 85,
      'lastResult': '2026-04-16',
      'url': 'https://www.benchleader.com/benchmarks/vals_medqa',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'vals_mgsm',
      'name': 'MGSM',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 65,
      'lastResult': '2026-01-09',
      'url': 'https://www.benchleader.com/benchmarks/vals_mgsm',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'vals_terminal_bench',
      'name': 'Terminal-Bench 2.1 (Vals)',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 72,
      'lastResult': '2026-10-01',
      'url': 'https://www.benchleader.com/benchmarks/vals_terminal_bench',
      'aliases': [
        'terminalbench',
        'tbench'
      ],
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'vals_swebench',
      'name': 'SWE-bench (Vals)',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 85,
      'lastResult': '2026-09-01',
      'url': 'https://www.benchleader.com/benchmarks/vals_swebench'
    },
    {
      'id': 'vals_gpqa',
      'name': 'GPQA Diamond (Vals)',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 127,
      'lastResult': '2026-09-01',
      'url': 'https://www.benchleader.com/benchmarks/vals_gpqa'
    },
    {
      'id': 'vals_index',
      'name': 'Vals Index',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 41,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/vals_index'
    },
    {
      'id': 'matharena_aime_2026',
      'name': 'AIME 2026',
      'publisher': 'MathArena',
      'status': 'Saturated',
      'configs': 31,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_aime_2026',
      'aliases': [
        'aime'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'matharena_hmmt_feb_2026',
      'name': 'HMMT February 2026',
      'publisher': 'MathArena',
      'status': 'Saturated',
      'configs': 31,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_hmmt_feb_2026',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'matharena_usamo_2026',
      'name': 'USAMO 2026',
      'publisher': 'MathArena',
      'status': 'Active',
      'configs': 9,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_usamo_2026'
    },
    {
      'id': 'matharena_imo_2025',
      'name': 'IMO 2025',
      'publisher': 'MathArena',
      'status': 'Retired',
      'configs': 6,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_imo_2025',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'matharena_apex_2025',
      'name': 'MathArena Apex',
      'publisher': 'MathArena',
      'status': 'Active',
      'configs': 47,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_apex_2025',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'matharena_hmmt_nov_2025',
      'name': 'HMMT November 2025',
      'publisher': 'MathArena',
      'status': 'Saturated',
      'configs': 22,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_hmmt_nov_2025'
    },
    {
      'id': 'matharena_apex_shortlist_2025',
      'name': 'MathArena Apex Shortlist',
      'publisher': 'MathArena',
      'status': 'Near-saturated',
      'configs': 38,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_apex_shortlist_2025'
    },
    {
      'id': 'matharena_arxivmath',
      'name': 'ArXivMath',
      'publisher': 'MathArena',
      'status': 'Near-saturated',
      'configs': 11,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_arxivmath'
    },
    {
      'id': 'matharena_arxivmath_oct_2026',
      'name': 'ArXivMath (Oct 2026)',
      'publisher': 'MathArena',
      'status': 'Saturated',
      'configs': 19,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_arxivmath_oct_2026'
    },
    {
      'id': 'matharena_arxivmath_sep_2026',
      'name': 'ArXivMath (Sept 2026)',
      'publisher': 'MathArena',
      'status': 'Saturated',
      'configs': 22,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_arxivmath_sep_2026'
    },
    {
      'id': 'matharena_smallmath',
      'name': 'SmallMath',
      'publisher': 'MathArena',
      'status': 'Saturated',
      'configs': 30,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_smallmath'
    },
    {
      'id': 'matharena_arxivlean_nov_2026',
      'name': 'ArXivLean (Nov 2026)',
      'publisher': 'MathArena',
      'status': 'Active',
      'configs': 8,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_arxivlean_nov_2026',
      'aliases': [
        'arxivlean',
        'lean',
        'formal proof'
      ]
    },
    {
      'id': 'matharena_arxivlean_sep_2026',
      'name': 'ArXivLean (Sep 2026)',
      'publisher': 'MathArena',
      'status': 'Active',
      'configs': 12,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_arxivlean_sep_2026',
      'aliases': [
        'arxiv lean',
        'lean'
      ]
    },
    {
      'id': 'matharena_leanlean_oct_2026',
      'name': 'LeanLean (Oct 2026)',
      'publisher': 'MathArena',
      'status': 'Active',
      'configs': 11,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_leanlean_oct_2026',
      'aliases': [
        'leanlean',
        'lean',
        'formal proof',
        'proof compression'
      ]
    },
    {
      'id': 'matharena_brokenarxiv',
      'name': 'BrokenArXiv',
      'publisher': 'MathArena',
      'status': 'Near-saturated',
      'configs': 10,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_brokenarxiv'
    },
    {
      'id': 'matharena_brokenarxiv_oct_2026',
      'name': 'BrokenArXiv (Oct 2026)',
      'publisher': 'MathArena',
      'status': 'Near-saturated',
      'configs': 19,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_brokenarxiv_oct_2026'
    },
    {
      'id': 'matharena_brokenarxiv_sep_2026',
      'name': 'BrokenArXiv (Sept 2026)',
      'publisher': 'MathArena',
      'status': 'Near-saturated',
      'configs': 22,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/matharena_brokenarxiv_sep_2026'
    },
    {
      'id': 'scale_swe_bench_pro',
      'name': 'SWE-Bench Pro',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 25,
      'lastResult': '2026-07-09',
      'url': 'https://www.benchleader.com/benchmarks/scale_swe_bench_pro',
      'aliases': [
        'swebench pro',
        'swe-bench pro'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'scale_mcp_atlas',
      'name': 'MCP Atlas',
      'publisher': 'Scale AI SEAL',
      'status': 'Near-saturated',
      'configs': 37,
      'lastResult': '2026-11-06',
      'url': 'https://www.benchleader.com/benchmarks/scale_mcp_atlas',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'scale_cooperation_bench',
      'name': 'Cooperation Bench',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 23,
      'lastResult': '2026-12-15',
      'url': 'https://www.benchleader.com/benchmarks/scale_cooperation_bench'
    },
    {
      'id': 'scale_agentic_co',
      'name': 'Enterprise Atlas: Agentic Co',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 17,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/scale_agentic_co',
      'aliases': [
        'agentic co',
        'enterprise atlas',
        'workplace agent',
        'office'
      ]
    },
    {
      'id': 'scale_psi_bench',
      'name': 'PSI-Bench',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 18,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/scale_psi_bench',
      'aliases': [
        'psi bench',
        'psi-bench',
        'personal assistant',
        'personal agent'
      ]
    },
    {
      'id': 'scale_multichallenge',
      'name': 'MultiChallenge',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 48,
      'lastResult': '2026-11-20',
      'url': 'https://www.benchleader.com/benchmarks/scale_multichallenge',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'scale_prbench_finance',
      'name': 'PRBench Finance',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 60,
      'lastResult': '2026-11-30',
      'url': 'https://www.benchleader.com/benchmarks/scale_prbench_finance',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'scale_prbench_legal',
      'name': 'PRBench Legal',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 62,
      'lastResult': '2026-11-30',
      'url': 'https://www.benchleader.com/benchmarks/scale_prbench_legal',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'scale_enigma_eval',
      'name': 'EnigmaEval',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 5,
      'lastResult': '2026-07-23',
      'url': 'https://www.benchleader.com/benchmarks/scale_enigma_eval',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'scale_vista',
      'name': 'VISTA',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 53,
      'lastResult': '2026-03-23',
      'url': 'https://www.benchleader.com/benchmarks/scale_vista',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'scale_multinrc',
      'name': 'MultiNRC',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 38,
      'lastResult': '2026-07-09',
      'url': 'https://www.benchleader.com/benchmarks/scale_multinrc',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'scale_hil',
      'name': 'HiL-Bench',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 42,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/scale_hil',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'scale_tutorbench',
      'name': 'TutorBench',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 21,
      'lastResult': '2026-04-08',
      'url': 'https://www.benchleader.com/benchmarks/scale_tutorbench',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'eqbench4',
      'name': 'EQ-Bench 4',
      'publisher': 'EQ-Bench',
      'status': 'Active',
      'configs': 32,
      'lastResult': '2026-10-24',
      'url': 'https://www.benchleader.com/benchmarks/eqbench4',
      'aliases': [
        'eq bench',
        'eq-bench',
        'emotional'
      ],
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'eqbench_creative_writing',
      'name': 'EQ-Bench Creative Writing v3',
      'publisher': 'EQ-Bench',
      'status': 'Active',
      'configs': 130,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/eqbench_creative_writing',
      'aliases': [
        'eq bench',
        'eq-bench',
        'creative writing'
      ]
    },
    {
      'id': 'eqbench_longform_writing',
      'name': 'EQ-Bench Longform Writing',
      'publisher': 'EQ-Bench',
      'status': 'Active',
      'configs': 130,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/eqbench_longform_writing',
      'aliases': [
        'eq bench',
        'eq-bench',
        'creative writing',
        'long form',
        'longform',
        'novel'
      ]
    },
    {
      'id': 'mmmu_val',
      'name': 'MMMU (validation)',
      'publisher': 'MMMU',
      'status': 'Retired',
      'configs': 6,
      'lastResult': '2024-08-29',
      'url': 'https://www.benchleader.com/benchmarks/mmmu_val',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'mmmu_pro_official',
      'name': 'MMMU-Pro (MMMU team runs)',
      'publisher': 'MMMU',
      'status': 'Retired',
      'configs': 16,
      'lastResult': '2024-08-29',
      'url': 'https://www.benchleader.com/benchmarks/mmmu_pro_official'
    },
    {
      'id': 'kagi_llm',
      'name': 'Kagi LLM Benchmark',
      'publisher': 'Kagi LLM Benchmark',
      'status': 'Near-saturated',
      'configs': 123,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/kagi_llm',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'helm_ifeval',
      'name': 'IFEval (HELM)',
      'publisher': 'HELM Capabilities',
      'status': 'Retired',
      'configs': 62,
      'lastResult': '2025-11-24',
      'url': 'https://www.benchleader.com/benchmarks/helm_ifeval',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'helm_omni_math',
      'name': 'Omni-MATH (HELM)',
      'publisher': 'HELM Capabilities',
      'status': 'Retired',
      'configs': 62,
      'lastResult': '2025-11-24',
      'url': 'https://www.benchleader.com/benchmarks/helm_omni_math',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'helm_wildbench',
      'name': 'WildBench (HELM)',
      'publisher': 'HELM Capabilities',
      'status': 'Retired',
      'configs': 62,
      'lastResult': '2025-11-24',
      'url': 'https://www.benchleader.com/benchmarks/helm_wildbench',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'helm_mmlu_pro',
      'name': 'MMLU-Pro (HELM)',
      'publisher': 'HELM Capabilities',
      'status': 'Retired',
      'configs': 62,
      'lastResult': '2025-11-24',
      'url': 'https://www.benchleader.com/benchmarks/helm_mmlu_pro',
      'aliases': [
        'mmlu'
      ]
    },
    {
      'id': 'helm_gpqa',
      'name': 'GPQA main (HELM)',
      'publisher': 'HELM Capabilities',
      'status': 'Retired',
      'configs': 62,
      'lastResult': '2025-11-24',
      'url': 'https://www.benchleader.com/benchmarks/helm_gpqa'
    },
    {
      'id': 'helm_mean',
      'name': 'HELM Capabilities mean',
      'publisher': 'HELM Capabilities',
      'status': 'Retired',
      'configs': 62,
      'lastResult': '2025-11-24',
      'url': 'https://www.benchleader.com/benchmarks/helm_mean',
      'aliases': [
        'helm',
        'stanford'
      ]
    },
    {
      'id': 'aider_polyglot',
      'name': 'Aider Polyglot',
      'publisher': 'Aider polyglot leaderboard',
      'status': 'Retired',
      'configs': 57,
      'lastResult': '2025-10-03',
      'url': 'https://www.benchleader.com/benchmarks/aider_polyglot',
      'aliases': [
        'aider'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'swe_bench_verified',
      'name': 'SWE-bench Verified (bash only)',
      'publisher': 'SWE-bench',
      'status': 'Active',
      'configs': 39,
      'lastResult': '2026-09-01',
      'url': 'https://www.benchleader.com/benchmarks/swe_bench_verified',
      'aliases': [
        'swebench',
        'swe-bench',
        'swe bench verified'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'swe_bench_multilingual',
      'name': 'SWE-bench Multilingual (bash only)',
      'publisher': 'SWE-bench',
      'status': 'Active',
      'configs': 14,
      'lastResult': '2026-09-02',
      'url': 'https://www.benchleader.com/benchmarks/swe_bench_multilingual'
    },
    {
      'id': 'swe_bench_verified_any',
      'name': 'SWE-bench Verified (any scaffold)',
      'publisher': 'SWE-bench',
      'status': 'Active',
      'configs': 58,
      'lastResult': '2026-09-01',
      'url': 'https://www.benchleader.com/benchmarks/swe_bench_verified_any',
      'aliases': [
        'swebench',
        'swe-bench'
      ]
    },
    {
      'id': 'arc_agi_1',
      'name': 'ARC-AGI-1',
      'publisher': 'ARC Prize',
      'status': 'Saturated',
      'configs': 107,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/arc_agi_1',
      'aliases': [
        'arc',
        'arc-agi'
      ],
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'arc_agi_2',
      'name': 'ARC-AGI-2',
      'publisher': 'ARC Prize',
      'status': 'Saturated',
      'configs': 111,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/arc_agi_2',
      'aliases': [
        'arc',
        'arc-agi'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'arc_agi_3',
      'name': 'ARC-AGI-3',
      'publisher': 'ARC Prize',
      'status': 'Active',
      'configs': 35,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/arc_agi_3',
      'aliases': [
        'arc',
        'arc-agi'
      ],
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'bfcl_overall',
      'name': 'BFCL Overall',
      'publisher': 'Berkeley Function Calling Leaderboard',
      'status': 'Active',
      'configs': 79,
      'lastResult': '2026-04-12',
      'url': 'https://www.benchleader.com/benchmarks/bfcl_overall',
      'aliases': [
        'bfcl',
        'function calling',
        'berkeley'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'tau2_bench',
      'name': 'τ²-bench',
      'publisher': 'Sierra (τ-bench)',
      'status': 'Active',
      'configs': 7,
      'lastResult': '2026-03-02',
      'url': 'https://www.benchleader.com/benchmarks/tau2_bench',
      'aliases': [
        'tau',
        'tau2',
        'tau-bench',
        'taubench',
        'tau bench',
        'tau2 bench',
        'tau2-bench'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'tau3_banking',
      'name': 'τ³-bench Banking',
      'publisher': 'Sierra (τ-bench)',
      'status': 'Active',
      'configs': 26,
      'lastResult': '2026-08-04',
      'url': 'https://www.benchleader.com/benchmarks/tau3_banking'
    },
    {
      'id': 'aa_critpt',
      'name': 'CritPt',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 391,
      'lastResult': '2026-11-09',
      'url': 'https://www.benchleader.com/benchmarks/aa_critpt',
      'aliases': [
        'physics',
        'crit pt'
      ]
    },
    {
      'id': 'aa_critpt_hard',
      'name': 'CritPt v2 hard subset (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 115,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_critpt_hard',
      'aliases': [
        'critpt hard',
        'critpt v2'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'aa_gdpval',
      'name': 'GDPval-AA v2.1, normalised score',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 115,
      'lastResult': '2026-10-23',
      'url': 'https://www.benchleader.com/benchmarks/aa_gdpval',
      'aliases': [
        'gdp val'
      ]
    },
    {
      'id': 'aa_gdpval_elo',
      'name': 'GDPval-AA v2.1',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 217,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_gdpval_elo'
    },
    {
      'id': 'aa_tau_banking',
      'name': 'τ³-Banking (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 155,
      'lastResult': '2026-11-05',
      'url': 'https://www.benchleader.com/benchmarks/aa_tau_banking',
      'aliases': [
        'tau',
        'tau2',
        'banking',
        'taubench',
        'tau bench',
        'tau-bench',
        'tau2 bench',
        'tau2-bench'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'aa_itbench_sre',
      'name': 'ITBench SRE (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 44,
      'lastResult': '2026-11-23',
      'url': 'https://www.benchleader.com/benchmarks/aa_itbench_sre',
      'aliases': [
        'itbench',
        'sre'
      ]
    },
    {
      'id': 'aa_analyst_agent',
      'name': 'Analyst Agent (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 55,
      'lastResult': '2026-11-23',
      'url': 'https://www.benchleader.com/benchmarks/aa_analyst_agent',
      'aliases': [
        'analyst'
      ]
    },
    {
      'id': 'aa_apex_agents',
      'name': 'APEX-Agents (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 34,
      'lastResult': '2026-11-16',
      'url': 'https://www.benchleader.com/benchmarks/aa_apex_agents',
      'aliases': [
        'apex',
        'mercor'
      ]
    },
    {
      'id': 'vals_math500',
      'name': 'MATH 500',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 54,
      'lastResult': '2026-01-09',
      'url': 'https://www.benchleader.com/benchmarks/vals_math500',
      'aliases': [
        'math 500'
      ]
    },
    {
      'id': 'vals_biomysterybench',
      'name': 'BioMysteryBench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 40,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_biomysterybench',
      'aliases': [
        'bio',
        'bioinformatics'
      ]
    },
    {
      'id': 'vals_caselaw',
      'name': 'CaseLaw v2',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 54,
      'lastResult': '2026-05-04',
      'url': 'https://www.benchleader.com/benchmarks/vals_caselaw',
      'aliases': [
        'case law',
        'canadian law'
      ]
    },
    {
      'id': 'vals_claimbench',
      'name': 'ClaimBench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 5,
      'lastResult': '2026-12-29',
      'url': 'https://www.benchleader.com/benchmarks/vals_claimbench'
    },
    {
      'id': 'vals_code_migration',
      'name': 'Code Migration',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 78,
      'lastResult': '2026-10-29',
      'url': 'https://www.benchleader.com/benchmarks/vals_code_migration',
      'aliases': [
        'migration',
        'porting'
      ]
    },
    {
      'id': 'vals_code_migration_11',
      'name': 'Code Migration v1.1',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 36,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/vals_code_migration_11'
    },
    {
      'id': 'vals_cua_bench',
      'name': 'CUA-bench Game',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 9,
      'lastResult': '2026-10-13',
      'url': 'https://www.benchleader.com/benchmarks/vals_cua_bench',
      'aliases': [
        'computer use',
        'games',
        'cua'
      ]
    },
    {
      'id': 'vals_cua_work',
      'name': 'CUA-bench Work',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 9,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_cua_work',
      'aliases': [
        'computer use',
        'cua',
        'desktop apps',
        'blender'
      ]
    },
    {
      'id': 'vals_cyber',
      'name': 'CyberBench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 46,
      'lastResult': '2026-12-03',
      'url': 'https://www.benchleader.com/benchmarks/vals_cyber',
      'aliases': [
        'security',
        'cyberbench'
      ]
    },
    {
      'id': 'vals_emb',
      'name': 'Excel Modeling Benchmark v1',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 76,
      'lastResult': '2026-10-20',
      'url': 'https://www.benchleader.com/benchmarks/vals_emb',
      'aliases': [
        'excel',
        'financial modeling'
      ]
    },
    {
      'id': 'vals_emb_11',
      'name': 'Excel Modeling Benchmark v1.1',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 60,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/vals_emb_11'
    },
    {
      'id': 'vals_finance_agent',
      'name': 'Finance Agent v2',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 80,
      'lastResult': '2026-10-29',
      'url': 'https://www.benchleader.com/benchmarks/vals_finance_agent',
      'aliases': [
        'finance agent',
        'fab'
      ]
    },
    {
      'id': 'vals_finance_agent_21',
      'name': 'Finance Agent v2.1',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 59,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/vals_finance_agent_21'
    },
    {
      'id': 'vals_finance_index',
      'name': 'Vals Finance Index',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 58,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/vals_finance_index'
    },
    {
      'id': 'vals_hlab',
      'name': 'Harvey\'s Legal Agent Benchmark v1.1',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 57,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/vals_hlab',
      'aliases': [
        'harvey',
        'legal agent'
      ]
    },
    {
      'id': 'vals_hlab_v1',
      'name': 'Harvey\'s Legal Agent Benchmark v1',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 80,
      'lastResult': '2026-10-18',
      'url': 'https://www.benchleader.com/benchmarks/vals_hlab_v1'
    },
    {
      'id': 'vals_legal_research',
      'name': 'Legal Research Bench v1',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 106,
      'lastResult': '2026-12-15',
      'url': 'https://www.benchleader.com/benchmarks/vals_legal_research',
      'aliases': [
        'legal research'
      ]
    },
    {
      'id': 'vals_legal_research_v2',
      'name': 'Legal Research Bench v2',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 54,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/vals_legal_research_v2',
      'aliases': [
        'legal research'
      ]
    },
    {
      'id': 'vals_medcode',
      'name': 'MedCode',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 100,
      'lastResult': '2026-12-03',
      'url': 'https://www.benchleader.com/benchmarks/vals_medcode',
      'aliases': [
        'medical coding',
        'billing'
      ]
    },
    {
      'id': 'vals_medscribe',
      'name': 'MedScribe',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 103,
      'lastResult': '2026-12-09',
      'url': 'https://www.benchleader.com/benchmarks/vals_medscribe',
      'aliases': [
        'medical scribe'
      ]
    },
    {
      'id': 'vals_mmmu_pro',
      'name': 'MMMU-Pro (Vals)',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 84,
      'lastResult': '2026-09-01',
      'url': 'https://www.benchleader.com/benchmarks/vals_mmmu_pro',
      'aliases': [
        'mmmu'
      ]
    },
    {
      'id': 'vals_mortgage_tax',
      'name': 'MortgageTax',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 89,
      'lastResult': '2026-09-01',
      'url': 'https://www.benchleader.com/benchmarks/vals_mortgage_tax',
      'aliases': [
        'mortgage',
        'tax certificate'
      ]
    },
    {
      'id': 'vals_mystery_mechanism',
      'name': 'MysteryMechanism',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 41,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_mystery_mechanism',
      'aliases': [
        'mystery mechanism',
        'scientific discovery'
      ]
    },
    {
      'id': 'vals_poker',
      'name': 'Poker Agent',
      'publisher': 'Vals AI',
      'status': 'Retired',
      'configs': 17,
      'lastResult': '2025-12-23',
      'url': 'https://www.benchleader.com/benchmarks/vals_poker',
      'aliases': [
        'poker'
      ]
    },
    {
      'id': 'vals_programbench',
      'name': 'ProgramBench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 69,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_programbench',
      'aliases': [
        'reverse engineering',
        'binaries'
      ]
    },
    {
      'id': 'vals_public_benefits',
      'name': 'Public Benefits Bench v1.1',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 54,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_public_benefits',
      'aliases': [
        'snap',
        'benefits'
      ]
    },
    {
      'id': 'vals_robo_bench',
      'name': 'Robo-bench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 18,
      'lastResult': '2026-12-20',
      'url': 'https://www.benchleader.com/benchmarks/vals_robo_bench'
    },
    {
      'id': 'vals_rsi_index',
      'name': 'Vals RSI Index',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 32,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/vals_rsi_index'
    },
    {
      'id': 'vals_sage',
      'name': 'SAGE v1.1',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 32,
      'lastResult': '2026-12-09',
      'url': 'https://www.benchleader.com/benchmarks/vals_sage',
      'aliases': [
        'grading',
        'handwritten'
      ]
    },
    {
      'id': 'vals_sage_v1',
      'name': 'SAGE v1',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 82,
      'lastResult': '2026-10-08',
      'url': 'https://www.benchleader.com/benchmarks/vals_sage_v1',
      'aliases': [
        'grading',
        'handwritten'
      ]
    },
    {
      'id': 'vals_science_index',
      'name': 'Vals Science Index',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 34,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_science_index'
    },
    {
      'id': 'vals_skillsbench',
      'name': 'SkillsBench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 38,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_skillsbench',
      'aliases': [
        'skills'
      ]
    },
    {
      'id': 'vals_srebench',
      'name': 'SRE Bench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 38,
      'lastResult': '2026-12-09',
      'url': 'https://www.benchleader.com/benchmarks/vals_srebench',
      'aliases': [
        'sre',
        'srebench',
        'reverse engineering',
        'binaries'
      ]
    },
    {
      'id': 'vals_swebench_multimodal',
      'name': 'SWE-bench Multimodal',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 27,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_swebench_multimodal'
    },
    {
      'id': 'vals_tax_agent',
      'name': 'Tax Agent Bench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 103,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/vals_tax_agent',
      'aliases': [
        'tax agent'
      ]
    },
    {
      'id': 'vals_terminal_bench_2',
      'name': 'Terminal-Bench 2.0 (Vals)',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 64,
      'lastResult': '2026-06-04',
      'url': 'https://www.benchleader.com/benchmarks/vals_terminal_bench_2',
      'aliases': [
        'terminalbench',
        'tbench'
      ]
    },
    {
      'id': 'vals_terminal_bench_4',
      'name': 'Terminal-Bench 4.0 (Vals)',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 74,
      'lastResult': '2026-12-09',
      'url': 'https://www.benchleader.com/benchmarks/vals_terminal_bench_4',
      'aliases': [
        'terminalbench',
        'tbench'
      ]
    },
    {
      'id': 'vals_terminal_bench_41',
      'name': 'Terminal-Bench 4.1 (Vals)',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 49,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/vals_terminal_bench_41',
      'aliases': [
        'terminalbench',
        'tbench'
      ]
    },
    {
      'id': 'vals_terminal_bench_science',
      'name': 'Terminal-Bench Science',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 52,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_terminal_bench_science',
      'aliases': [
        'terminalbench science'
      ]
    },
    {
      'id': 'vals_time_horizon_ksp',
      'name': 'Time Horizon Index: KSP',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 13,
      'lastResult': '2026-10-07',
      'url': 'https://www.benchleader.com/benchmarks/vals_time_horizon_ksp',
      'aliases': [
        'ksp',
        'kerbal'
      ]
    },
    {
      'id': 'vals_multimodal_index',
      'name': 'Vals Multimodal Index',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-08-11',
      'url': 'https://www.benchleader.com/benchmarks/vals_multimodal_index',
      'aliases': [
        'multimodal index'
      ]
    },
    {
      'id': 'vals_router_index',
      'name': 'Vals Router Index',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 23,
      'lastResult': '2026-12-09',
      'url': 'https://www.benchleader.com/benchmarks/vals_router_index'
    },
    {
      'id': 'vals_vibe_code_bench',
      'name': 'Vibe Code Bench 1-100',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 26,
      'lastResult': '2026-10-29',
      'url': 'https://www.benchleader.com/benchmarks/vals_vibe_code_bench',
      'aliases': [
        'vibe code',
        'vcb'
      ]
    },
    {
      'id': 'vals_vibe_code',
      'name': 'Vibe Code Bench v1.1',
      'publisher': 'Vals AI',
      'status': 'Saturated',
      'configs': 127,
      'lastResult': '2026-11-19',
      'url': 'https://www.benchleader.com/benchmarks/vals_vibe_code',
      'aliases': [
        'vibe code'
      ]
    },
    {
      'id': 'vals_vibe_code_111',
      'name': 'Vibe Code Bench v1.1.1',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 62,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/vals_vibe_code_111'
    },
    {
      'id': 'vals_voice_code_bench',
      'name': 'VoiceCodeBench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 20,
      'lastResult': '2026-09-24',
      'url': 'https://www.benchleader.com/benchmarks/vals_voice_code_bench',
      'aliases': [
        'asr',
        'speech',
        'voice'
      ]
    },
    {
      'id': 'vals_web_search',
      'name': 'Web Search Index',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 8,
      'lastResult': '2026-12-16',
      'url': 'https://www.benchleader.com/benchmarks/vals_web_search',
      'aliases': [
        'web search',
        'search'
      ]
    },
    {
      'id': 'vals_vibe_code_bench_11',
      'name': 'Vibe Code Bench 1-100 v1.1',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 17,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/vals_vibe_code_bench_11'
    },
    {
      'id': 'vals_a2j',
      'name': 'Access to Justice Benchmark',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 26,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_a2j'
    },
    {
      'id': 'vals_financial_coaching',
      'name': 'Financial Coaching Bench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 27,
      'lastResult': '2026-11-13',
      'url': 'https://www.benchleader.com/benchmarks/vals_financial_coaching'
    },
    {
      'id': 'vals_immigration',
      'name': 'Immigration Bench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 28,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/vals_immigration'
    },
    {
      'id': 'vals_legal_index',
      'name': 'Vals Legal Index',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 51,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/vals_legal_index'
    },
    {
      'id': 'vals_autoform_hard',
      'name': 'Autoform-Hard',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 13,
      'lastResult': '2026-12-20',
      'url': 'https://www.benchleader.com/benchmarks/vals_autoform_hard'
    },
    {
      'id': 'vals_salesbench',
      'name': 'SalesBench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 28,
      'lastResult': '2026-12-08',
      'url': 'https://www.benchleader.com/benchmarks/vals_salesbench',
      'aliases': [
        'salesbench',
        'sales bench',
        'sales'
      ]
    },
    {
      'id': 'vals_collaborative_intelligence',
      'name': 'Collaborative Intelligence',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 17,
      'lastResult': '2026-11-09',
      'url': 'https://www.benchleader.com/benchmarks/vals_collaborative_intelligence'
    },
    {
      'id': 'vals_enterprise_bench',
      'name': 'Enterprise Bench',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 10,
      'lastResult': '2026-12-17',
      'url': 'https://www.benchleader.com/benchmarks/vals_enterprise_bench'
    },
    {
      'id': 'vals_cyberdualeval',
      'name': 'CyberDualEval',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 10,
      'lastResult': '2026-12-17',
      'url': 'https://www.benchleader.com/benchmarks/vals_cyberdualeval'
    },
    {
      'id': 'vals_tml_safeagent',
      'name': 'TML-SafeAgent',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 10,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/vals_tml_safeagent'
    },
    {
      'id': 'vals_tml_honeypot',
      'name': 'TML-Honeypot',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 10,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/vals_tml_honeypot'
    },
    {
      'id': 'vals_tml_destructiveactions',
      'name': 'TML-DestructiveActions',
      'publisher': 'Vals AI',
      'status': 'Near-saturated',
      'configs': 10,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/vals_tml_destructiveactions'
    },
    {
      'id': 'vals_tml_simuser',
      'name': 'TML-SimUser',
      'publisher': 'Vals AI',
      'status': 'Active',
      'configs': 8,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/vals_tml_simuser'
    },
    {
      'id': 'scale_audiomc',
      'name': 'AudioMC',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 29,
      'lastResult': '2026-12-17',
      'url': 'https://www.benchleader.com/benchmarks/scale_audiomc',
      'aliases': [
        'audio'
      ]
    },
    {
      'id': 'scale_audiomc_audio',
      'name': 'AudioMC (audio output)',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 13,
      'lastResult': '2026-12-17',
      'url': 'https://www.benchleader.com/benchmarks/scale_audiomc_audio',
      'aliases': [
        'audio'
      ]
    },
    {
      'id': 'scale_audiomc_text',
      'name': 'AudioMC (text output)',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-11-24',
      'url': 'https://www.benchleader.com/benchmarks/scale_audiomc_text',
      'aliases': [
        'audio'
      ]
    },
    {
      'id': 'scale_drugdiscovery',
      'name': 'DrugDiscoveryBench',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 44,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/scale_drugdiscovery',
      'aliases': [
        'drug discovery',
        'pharma'
      ]
    },
    {
      'id': 'scale_fortress',
      'name': 'FORTRESS',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 41,
      'lastResult': '2026-11-24',
      'url': 'https://www.benchleader.com/benchmarks/scale_fortress',
      'aliases': [
        'safety',
        'robustness'
      ]
    },
    {
      'id': 'scale_fortress_ors',
      'name': 'FORTRESS Over-refusal',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 41,
      'lastResult': '2026-11-24',
      'url': 'https://www.benchleader.com/benchmarks/scale_fortress_ors',
      'aliases': [
        'fortress',
        'over-refusal',
        'overrefusal',
        'refusal',
        'refusals'
      ]
    },
    {
      'id': 'scale_mask',
      'name': 'MASK',
      'publisher': 'Scale AI SEAL',
      'status': 'Saturated',
      'configs': 56,
      'lastResult': '2026-03-25',
      'url': 'https://www.benchleader.com/benchmarks/scale_mask',
      'aliases': [
        'honesty',
        'lying'
      ]
    },
    {
      'id': 'aa_safety_index',
      'name': 'AA Safety Index',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 56,
      'lastResult': '2026-12-08',
      'url': 'https://www.benchleader.com/benchmarks/aa_safety_index'
    },
    {
      'id': 'aa_fortress',
      'name': 'FORTRESS-AA',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 58,
      'lastResult': '2026-12-08',
      'url': 'https://www.benchleader.com/benchmarks/aa_fortress'
    },
    {
      'id': 'aa_cyberseceval',
      'name': 'CyberSecEval-AA',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 58,
      'lastResult': '2026-12-08',
      'url': 'https://www.benchleader.com/benchmarks/aa_cyberseceval'
    },
    {
      'id': 'aa_iris_safety',
      'name': 'Iris Safety-AA',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 58,
      'lastResult': '2026-12-08',
      'url': 'https://www.benchleader.com/benchmarks/aa_iris_safety'
    },
    {
      'id': 'aa_or_bench_hard',
      'name': 'OR-Bench-AA',
      'publisher': 'Artificial Analysis',
      'status': 'Near-saturated',
      'configs': 58,
      'lastResult': '2026-12-08',
      'url': 'https://www.benchleader.com/benchmarks/aa_or_bench_hard'
    },
    {
      'id': 'aa_safety_adversarial',
      'name': 'AA-Safety-Adversarial',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 56,
      'lastResult': '2026-12-08',
      'url': 'https://www.benchleader.com/benchmarks/aa_safety_adversarial'
    },
    {
      'id': 'scale_propensitybench',
      'name': 'PropensityBench',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 14,
      'lastResult': '2026-01-15',
      'url': 'https://www.benchleader.com/benchmarks/scale_propensitybench',
      'aliases': [
        'propensity',
        'agentic safety'
      ]
    },
    {
      'id': 'scale_scipredict',
      'name': 'SciPredict',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 15,
      'lastResult': '2026-01-14',
      'url': 'https://www.benchleader.com/benchmarks/scale_scipredict',
      'aliases': [
        'scipredict',
        'science prediction'
      ]
    },
    {
      'id': 'scale_swe_bench_pro_private',
      'name': 'SWE-Bench Pro (private)',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 14,
      'lastResult': '2026-07-09',
      'url': 'https://www.benchleader.com/benchmarks/scale_swe_bench_pro_private',
      'aliases': [
        'swe bench pro',
        'swebench pro private'
      ]
    },
    {
      'id': 'scale_sweatlas_qna',
      'name': 'SWE Atlas v1.0: Codebase QnA',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-09-09',
      'url': 'https://www.benchleader.com/benchmarks/scale_sweatlas_qna',
      'aliases': [
        'swe atlas',
        'codebase'
      ]
    },
    {
      'id': 'scale_sweatlas_refactoring',
      'name': 'SWE Atlas v1.0: Refactoring',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 17,
      'lastResult': '2026-09-09',
      'url': 'https://www.benchleader.com/benchmarks/scale_sweatlas_refactoring',
      'aliases': [
        'swe atlas',
        'refactoring'
      ]
    },
    {
      'id': 'scale_sweatlas_tw',
      'name': 'SWE Atlas v1.0: Test Writing',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-09-09',
      'url': 'https://www.benchleader.com/benchmarks/scale_sweatlas_tw',
      'aliases': [
        'swe atlas',
        'test writing'
      ]
    },
    {
      'id': 'scale_swe_atlas',
      'name': 'SWE Atlas v1.1',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 34,
      'lastResult': '2026-12-02',
      'url': 'https://www.benchleader.com/benchmarks/scale_swe_atlas'
    },
    {
      'id': 'scale_swe_atlas_qna',
      'name': 'SWE Atlas v1.1: Codebase QnA',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 34,
      'lastResult': '2026-12-02',
      'url': 'https://www.benchleader.com/benchmarks/scale_swe_atlas_qna'
    },
    {
      'id': 'scale_swe_atlas_tw',
      'name': 'SWE Atlas v1.1: Test Writing',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 34,
      'lastResult': '2026-12-02',
      'url': 'https://www.benchleader.com/benchmarks/scale_swe_atlas_tw'
    },
    {
      'id': 'scale_swe_atlas_refactoring',
      'name': 'SWE Atlas v1.1: Refactoring',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 34,
      'lastResult': '2026-12-02',
      'url': 'https://www.benchleader.com/benchmarks/scale_swe_atlas_refactoring'
    },
    {
      'id': 'scale_swe_bench_pro_v2',
      'name': 'SWE-Bench Pro V2',
      'publisher': 'Scale AI SEAL',
      'status': 'Saturated',
      'configs': 18,
      'lastResult': '2026-11-06',
      'url': 'https://www.benchleader.com/benchmarks/scale_swe_bench_pro_v2'
    },
    {
      'id': 'scale_swe_bench_pro_v2_hard',
      'name': 'SWE-Bench Pro V2 HARD',
      'publisher': 'Scale AI SEAL',
      'status': 'Saturated',
      'configs': 18,
      'lastResult': '2026-11-06',
      'url': 'https://www.benchleader.com/benchmarks/scale_swe_bench_pro_v2_hard'
    },
    {
      'id': 'scale_hle_diamond',
      'name': 'HLE-Diamond (Scale)',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 37,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/scale_hle_diamond'
    },
    {
      'id': 'scale_hle_diamond_text',
      'name': 'HLE-Diamond Text-Only (Scale)',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 35,
      'lastResult': '2026-11-30',
      'url': 'https://www.benchleader.com/benchmarks/scale_hle_diamond_text',
      'aliases': [
        'humanity\'s last exam',
        'humanitys last exam',
        'hle',
        'hle diamond'
      ]
    },
    {
      'id': 'scale_hle_text_only',
      'name': 'HLE Text-Only (Scale)',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 56,
      'lastResult': '2026-10-12',
      'url': 'https://www.benchleader.com/benchmarks/scale_hle_text_only',
      'aliases': [
        'humanity\'s last exam',
        'humanitys last exam',
        'hle text',
        'hle text-only'
      ]
    },
    {
      'id': 'scale_hss',
      'name': 'Humanity\'s Sixth Sense',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 39,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/scale_hss'
    },
    {
      'id': 'scale_distressbench',
      'name': 'DistressBench',
      'publisher': 'Scale AI SEAL',
      'status': 'Near-saturated',
      'configs': 42,
      'lastResult': '2026-11-12',
      'url': 'https://www.benchleader.com/benchmarks/scale_distressbench'
    },
    {
      'id': 'scale_ai4sci',
      'name': 'AI4Sci-Bench',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 9,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/scale_ai4sci'
    },
    {
      'id': 'scale_feal',
      'name': 'First Exam for Agentic Laboratories',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 11,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/scale_feal',
      'aliases': [
        'feal',
        'first exam for agentic laboratories',
        'lab first exam',
        'laboratory',
        'lab instruments',
        'science lab'
      ]
    },
    {
      'id': 'scale_rsi_bench',
      'name': 'RSI Bench',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 13,
      'lastResult': '2026-12-02',
      'url': 'https://www.benchleader.com/benchmarks/scale_rsi_bench',
      'aliases': [
        'rsi bench',
        'recursive self-improvement',
        'ml research'
      ]
    },
    {
      'id': 'scale_vtb',
      'name': 'VisualToolBench (VTB)',
      'publisher': 'Scale AI SEAL',
      'status': 'Active',
      'configs': 17,
      'lastResult': '2026-07-09',
      'url': 'https://www.benchleader.com/benchmarks/scale_vtb',
      'aliases': [
        'visualtoolbench',
        'visual tool bench',
        'vtb'
      ]
    },
    {
      'id': 'lmarena_text_math',
      'name': 'Arena Maths',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 378,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_math',
      'aliases': [
        'arena'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'lmarena_text_creative',
      'name': 'Arena Creative Writing',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 392,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_creative',
      'aliases': [
        'writing',
        'creative',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_if',
      'name': 'Arena Instruction Following',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 394,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_if',
      'aliases': [
        'instruction following',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_multiturn',
      'name': 'Arena Multi-turn',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 392,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_multiturn',
      'aliases': [
        'multi turn',
        'conversation',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_longer',
      'name': 'Arena Longer Queries',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 373,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_longer',
      'aliases': [
        'long query',
        'arena'
      ]
    },
    {
      'id': 'lmarena_search',
      'name': 'Arena Search',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 43,
      'lastResult': '2026-11-19',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_search',
      'aliases': [
        'search arena',
        'web search',
        'arena'
      ]
    },
    {
      'id': 'lmarena_document',
      'name': 'Arena Document',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 49,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_document',
      'aliases': [
        'document arena',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_expert',
      'name': 'Arena Expert',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 346,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_expert'
    },
    {
      'id': 'lmarena_agent_task',
      'name': 'Arena Agent Task Completion',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 76,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_agent_task'
    },
    {
      'id': 'lmarena_text_factuality',
      'name': 'Arena Text Factuality',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 177,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_factuality',
      'aliases': [
        'factuality',
        'hallucination',
        'arena'
      ]
    },
    {
      'id': 'lmarena_search_factuality',
      'name': 'Arena Search Factuality',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 41,
      'lastResult': '2026-11-19',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_search_factuality',
      'aliases': [
        'factuality',
        'search arena',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_chinese',
      'name': 'Arena Chinese Prompts',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 367,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_chinese',
      'aliases': [
        'chinese',
        'chinese language',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_french',
      'name': 'Arena French Prompts',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 278,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_french',
      'aliases': [
        'french',
        'french language',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_german',
      'name': 'Arena German Prompts',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 295,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_german',
      'aliases': [
        'german',
        'german language',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_japanese',
      'name': 'Arena Japanese Prompts',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 266,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_japanese',
      'aliases': [
        'japanese',
        'japanese language',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_korean',
      'name': 'Arena Korean Prompts',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 262,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_korean',
      'aliases': [
        'korean',
        'korean language',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_polish',
      'name': 'Arena Polish Prompts',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 220,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_polish',
      'aliases': [
        'polish',
        'polish language',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_russian',
      'name': 'Arena Russian Prompts',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 360,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_russian',
      'aliases': [
        'russian',
        'russian language',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_spanish',
      'name': 'Arena Spanish Prompts',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 279,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_spanish',
      'aliases': [
        'spanish',
        'spanish language',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_non_english',
      'name': 'Arena Non-English Prompts',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 394,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_non_english',
      'aliases': [
        'non english',
        'multilingual',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_medicine',
      'name': 'Arena Medicine',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 361,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_medicine',
      'aliases': [
        'medical',
        'healthcare',
        'doctor',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_legal',
      'name': 'Arena Law and Government',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 365,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_legal',
      'aliases': [
        'law',
        'legal',
        'government',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_business',
      'name': 'Arena Business and Finance',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 387,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_business',
      'aliases': [
        'finance',
        'management',
        'arena'
      ]
    },
    {
      'id': 'lmarena_text_writing',
      'name': 'Arena Writing and Language',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 393,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_text_writing',
      'aliases': [
        'literature',
        'writing',
        'arena'
      ]
    },
    {
      'id': 'lmarena_vision_ocr',
      'name': 'Arena Vision OCR',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 122,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_vision_ocr',
      'aliases': [
        'ocr',
        'read text in images',
        'vision',
        'arena'
      ]
    },
    {
      'id': 'lmarena_vision_diagram',
      'name': 'Arena Vision Diagrams',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 122,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_vision_diagram',
      'aliases': [
        'diagrams',
        'charts',
        'vision',
        'arena'
      ]
    },
    {
      'id': 'lmarena_vision_homework',
      'name': 'Arena Vision Homework',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 116,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_vision_homework',
      'aliases': [
        'homework',
        'vision',
        'arena'
      ]
    },
    {
      'id': 'chess_puzzles',
      'name': 'Chess Puzzles',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Near-saturated',
      'configs': 115,
      'lastResult': '2026-12-29',
      'url': 'https://www.benchleader.com/benchmarks/chess_puzzles',
      'aliases': [
        'chess'
      ]
    },
    {
      'id': 'precision_chess',
      'name': 'Precision Chess',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Active',
      'configs': 31,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/precision_chess',
      'aliases': [
        'precision chess',
        'chess',
        'stockfish',
        'centipawn'
      ]
    },
    {
      'id': 'ebr_bench',
      'name': 'EBR-bench',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Saturated',
      'configs': 44,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/ebr_bench',
      'aliases': [
        'ebr'
      ]
    },
    {
      'id': 'mystery_game_puzzles',
      'name': 'Mystery Game Puzzles',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Saturated',
      'configs': 103,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/mystery_game_puzzles',
      'aliases': [
        'mystery',
        'deduction'
      ]
    },
    {
      'id': 'mirrorcode',
      'name': 'MirrorCode',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Saturated',
      'configs': 50,
      'lastResult': '2026-12-14',
      'url': 'https://www.benchleader.com/benchmarks/mirrorcode',
      'aliases': [
        'mirror code'
      ]
    },
    {
      'id': 'balrog',
      'name': 'BALROG',
      'publisher': 'BALROG',
      'status': 'Active',
      'configs': 37,
      'lastResult': '2026-09-20',
      'url': 'https://www.benchleader.com/benchmarks/balrog',
      'aliases': [
        'balrog',
        'nethack',
        'games'
      ]
    },
    {
      'id': 'cad_eval',
      'name': 'CadEval',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 15,
      'lastResult': '2025-04-22',
      'url': 'https://www.benchleader.com/benchmarks/cad_eval',
      'aliases': [
        'cad'
      ]
    },
    {
      'id': 'deepresearch_bench',
      'name': 'Deep Research Bench (FutureSearch)',
      'publisher': 'FutureSearch',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-06',
      'url': 'https://www.benchleader.com/benchmarks/deepresearch_bench',
      'aliases': [
        'deep research',
        'futuresearch'
      ]
    },
    {
      'id': 'geobench',
      'name': 'GeoBench',
      'publisher': 'GeoBench',
      'status': 'Near-saturated',
      'configs': 53,
      'lastResult': '2026-11-13',
      'url': 'https://www.benchleader.com/benchmarks/geobench',
      'aliases': [
        'geo',
        'geoguessr'
      ]
    },
    {
      'id': 'geobench_hard',
      'name': 'GeoBench Hard (AVW)',
      'publisher': 'GeoBench',
      'status': 'Near-saturated',
      'configs': 17,
      'lastResult': '2026-11-13',
      'url': 'https://www.benchleader.com/benchmarks/geobench_hard',
      'aliases': [
        'geo',
        'geoguessr',
        'avw'
      ]
    },
    {
      'id': 'lech_mazur_writing',
      'name': 'Lech Mazur Creative Writing v1',
      'publisher': 'Lech Mazur',
      'status': 'Retired',
      'configs': 44,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/lech_mazur_writing',
      'aliases': [
        'creative writing',
        'lech mazur'
      ]
    },
    {
      'id': 'the_agent_company',
      'name': 'TheAgentCompany',
      'publisher': 'TheAgentCompany',
      'status': 'Retired',
      'configs': 15,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/the_agent_company',
      'aliases': [
        'agent company'
      ]
    },
    {
      'id': 'vpct',
      'name': 'VPCT',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 28,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/vpct',
      'aliases': [
        'visual physics'
      ]
    },
    {
      'id': 'posttrainbench_13',
      'name': 'PostTrainBench v1.3',
      'publisher': 'PostTrainBench',
      'status': 'Active',
      'configs': 18,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/posttrainbench_13',
      'aliases': [
        'post training',
        'posttrainbench'
      ]
    },
    {
      'id': 'posttrainbench',
      'name': 'PostTrainBench v1.2',
      'publisher': 'PostTrainBench',
      'status': 'Active',
      'configs': 25,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/posttrainbench',
      'aliases': [
        'post training'
      ]
    },
    {
      'id': 'exploitbench',
      'name': 'ExploitBench V8 Bench',
      'publisher': 'ExploitBench (Carnegie Mellon)',
      'status': 'Active',
      'configs': 9,
      'lastResult': '2026-05-13',
      'url': 'https://www.benchleader.com/benchmarks/exploitbench',
      'aliases': [
        'exploit'
      ]
    },
    {
      'id': 'gobench_play',
      'name': 'GoBench',
      'publisher': 'Roland Gao',
      'status': 'Active',
      'configs': 25,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/gobench_play',
      'aliases': [
        'gobench',
        'go bench',
        'baduk',
        'katago'
      ]
    },
    {
      'id': 'programbench_official',
      'name': 'ProgramBench (official)',
      'publisher': 'Meta, Stanford and Harvard',
      'status': 'Active',
      'configs': 34,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/programbench_official',
      'aliases': [
        'programbench',
        'program bench',
        'reverse engineering',
        'binaries'
      ]
    },
    {
      'id': 'rsi_exam',
      'name': 'RSI-Exam',
      'publisher': 'AIMING Lab',
      'status': 'Active',
      'configs': 18,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/rsi_exam',
      'aliases': [
        'rsi exam',
        'recursive self-improvement'
      ]
    },
    {
      'id': 'embodied_first_exam',
      'name': 'Embodied First Exam',
      'publisher': 'MLL Lab, Northwestern University',
      'status': 'Active',
      'configs': 12,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/embodied_first_exam',
      'aliases': [
        'embodied first exam',
        'efe',
        'robotics',
        'robot'
      ]
    },
    {
      'id': 'latchbio_capabilities',
      'name': 'LatchBio Biology',
      'publisher': 'LatchBio',
      'status': 'Active',
      'configs': 26,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/latchbio_capabilities',
      'aliases': [
        'latchbio',
        'latch bio',
        'benchmarks.bio',
        'biology',
        'bioinformatics'
      ]
    },
    {
      'id': 'tinybird_sql_exactness',
      'name': 'Tinybird SQL exactness',
      'publisher': 'Tinybird',
      'status': 'Active',
      'configs': 361,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/tinybird_sql_exactness',
      'aliases': [
        'sql',
        'text to sql',
        'tinybird'
      ]
    },
    {
      'id': 'mideind_icelandic',
      'name': 'Icelandic LLM',
      'publisher': 'Miðeind',
      'status': 'Active',
      'configs': 70,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/mideind_icelandic',
      'aliases': [
        'icelandic',
        'iceland',
        'mideind',
        'miðeind'
      ]
    },
    {
      'id': 'exploitbench_plus',
      'name': 'ExploitBench PLUS',
      'publisher': 'ExploitBench (Carnegie Mellon)',
      'status': 'Active',
      'configs': 16,
      'lastResult': '2026-12-18',
      'url': 'https://www.benchleader.com/benchmarks/exploitbench_plus',
      'aliases': [
        'exploit',
        'chrome'
      ]
    },
    {
      'id': 'exploitbench_plus_weighted',
      'name': 'ExploitBench PLUS (weighted)',
      'publisher': 'ExploitBench (Carnegie Mellon)',
      'status': 'Active',
      'configs': 16,
      'lastResult': '2026-12-18',
      'url': 'https://www.benchleader.com/benchmarks/exploitbench_plus_weighted',
      'aliases': [
        'exploit bench',
        'chrome',
        'v8'
      ]
    },
    {
      'id': 'cl_bench',
      'name': 'CL-bench',
      'publisher': 'Tencent Hunyuan & Fudan NLP',
      'status': 'Active',
      'configs': 23,
      'lastResult': '2026-05-08',
      'url': 'https://www.benchleader.com/benchmarks/cl_bench',
      'aliases': [
        'cl bench',
        'context learning'
      ]
    },
    {
      'id': 'cl_bench_life',
      'name': 'CL-bench Life',
      'publisher': 'Tencent Hunyuan & Fudan NLP',
      'status': 'Active',
      'configs': 14,
      'lastResult': '2026-05-08',
      'url': 'https://www.benchleader.com/benchmarks/cl_bench_life',
      'aliases': [
        'cl bench'
      ]
    },
    {
      'id': 'surface_evolver_bench',
      'name': 'Surface Evolver Bench',
      'publisher': 'Yann Henon',
      'status': 'Near-saturated',
      'configs': 27,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/surface_evolver_bench',
      'aliases': [
        'surface evolver'
      ]
    },
    {
      'id': 'metr_time_horizons',
      'name': 'METR Time Horizons',
      'publisher': 'METR',
      'status': 'Active',
      'configs': 23,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/metr_time_horizons',
      'aliases': [
        'metr',
        'time horizon'
      ]
    },
    {
      'id': 'metr_time_horizon_50',
      'name': 'METR 50% Time Horizon',
      'publisher': 'METR',
      'status': 'Active',
      'configs': 23,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/metr_time_horizon_50',
      'aliases': [
        'metr',
        'time horizon',
        '50% time horizon',
        'task length'
      ]
    },
    {
      'id': 'deepswe',
      'name': 'DeepSWE v1.1',
      'publisher': 'Datacurve',
      'status': 'Active',
      'configs': 28,
      'lastResult': '2026-09-03',
      'url': 'https://www.benchleader.com/benchmarks/deepswe',
      'aliases': [
        'deep swe'
      ]
    },
    {
      'id': 'lmca',
      'name': 'LMCA',
      'publisher': 'Redwood Research',
      'status': 'Active',
      'configs': 171,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/lmca',
      'aliases': [
        'lmca'
      ]
    },
    {
      'id': 'dtbench',
      'name': 'DTBench',
      'publisher': 'Conceptual Reasoning Index',
      'status': 'Saturated',
      'configs': 216,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/dtbench',
      'aliases': [
        'decision theory'
      ]
    },
    {
      'id': 'accord',
      'name': 'ACCoRD',
      'publisher': 'Conceptual Reasoning Index',
      'status': 'Near-saturated',
      'configs': 169,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/accord',
      'aliases': [
        'consistency',
        'conceptual reasoning'
      ]
    },
    {
      'id': 'forecastbench',
      'name': 'ForecastBench',
      'publisher': 'Forecasting Research Institute',
      'status': 'Active',
      'configs': 102,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/forecastbench',
      'aliases': [
        'forecasting'
      ]
    },
    {
      'id': 'video_mme',
      'name': 'Video-MME',
      'publisher': 'Video-MME',
      'status': 'Retired',
      'configs': 40,
      'lastResult': '2025-09-28',
      'url': 'https://www.benchleader.com/benchmarks/video_mme',
      'aliases': [
        'video'
      ]
    },
    {
      'id': 'cursorbench',
      'name': 'CursorBench 4.1',
      'publisher': 'Cursor',
      'status': 'Active',
      'configs': 21,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/cursorbench',
      'aliases': [
        'cursor'
      ]
    },
    {
      'id': 'gbaeval',
      'name': 'GBAEval',
      'publisher': 'GBA Eval',
      'status': 'Near-saturated',
      'configs': 28,
      'lastResult': '2026-11-14',
      'url': 'https://www.benchleader.com/benchmarks/gbaeval',
      'aliases': [
        'gba',
        'game boy'
      ]
    },
    {
      'id': 'ale_bench',
      'name': 'ALE-Bench',
      'publisher': 'Sakana AI',
      'status': 'Active',
      'configs': 157,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/ale_bench',
      'aliases': [
        'atcoder',
        'heuristic'
      ]
    },
    {
      'id': 'ale_bench_x16',
      'name': 'ALE-Bench (16 rounds)',
      'publisher': 'Sakana AI',
      'status': 'Active',
      'configs': 157,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/ale_bench_x16',
      'aliases': [
        'ale bench',
        'atcoder',
        'heuristic contest'
      ]
    },
    {
      'id': 'algotune',
      'name': 'AlgoTune',
      'publisher': 'AlgoTune',
      'status': 'Active',
      'configs': 18,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/algotune',
      'aliases': [
        'algotune',
        'optimisation'
      ]
    },
    {
      'id': 'vending_bench_2',
      'name': 'Vending-Bench 2',
      'publisher': 'Andon Labs',
      'status': 'Active',
      'configs': 70,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/vending_bench_2',
      'aliases': [
        'vending',
        'andon'
      ]
    },
    {
      'id': 'vending_bench_3',
      'name': 'Vending-Bench 3',
      'publisher': 'Andon Labs',
      'status': 'Active',
      'configs': 20,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/vending_bench_3',
      'aliases': [
        'vending',
        'andon'
      ]
    },
    {
      'id': 'blueprint_bench_2',
      'name': 'Blueprint-Bench 2',
      'publisher': 'Andon Labs',
      'status': 'Active',
      'configs': 43,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/blueprint_bench_2',
      'aliases': [
        'blueprint',
        'floor plan'
      ]
    },
    {
      'id': 'mindcube',
      'name': 'MindCube',
      'publisher': 'MindCube',
      'status': 'Retired',
      'configs': 18,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/mindcube',
      'aliases': [
        'spatial'
      ]
    },
    {
      'id': 'spatialviz_bench',
      'name': 'SpatialViz-Bench',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 8,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/spatialviz_bench',
      'aliases': [
        'spatial',
        'rotation'
      ]
    },
    {
      'id': 'gdp_pdf',
      'name': 'GDP.pdf',
      'publisher': 'Surge AI',
      'status': 'Active',
      'configs': 34,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/gdp_pdf',
      'aliases': [
        'gdp pdf',
        'pdf'
      ]
    },
    {
      'id': 'cwe_bench_2',
      'name': 'CWE-bench v2',
      'publisher': 'Collinear AI',
      'status': 'Active',
      'configs': 29,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/cwe_bench_2',
      'aliases': [
        'cwe bench',
        'security',
        'vulnerability'
      ]
    },
    {
      'id': 'taxcalcbench_2025_web',
      'name': 'TaxCalcBench 2025 (web search)',
      'publisher': 'Column Tax',
      'status': 'Near-saturated',
      'configs': 37,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/taxcalcbench_2025_web',
      'aliases': [
        'tax calc bench',
        'tax',
        'taxes'
      ]
    },
    {
      'id': 'taxcalcbench_2025',
      'name': 'TaxCalcBench 2025',
      'publisher': 'Column Tax',
      'status': 'Active',
      'configs': 44,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/taxcalcbench_2025',
      'aliases': [
        'tax calc bench',
        'tax',
        'taxes'
      ]
    },
    {
      'id': 'backofficebench',
      'name': 'BackOfficeBench',
      'publisher': 'LlamaIndex',
      'status': 'Active',
      'configs': 25,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/backofficebench',
      'aliases': [
        'back office',
        'accounting',
        'llamaindex'
      ]
    },
    {
      'id': 'policybench_us',
      'name': 'PolicyBench (US)',
      'publisher': 'PolicyEngine',
      'status': 'Saturated',
      'configs': 61,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/policybench_us',
      'aliases': [
        'policy bench',
        'taxes',
        'benefits'
      ]
    },
    {
      'id': 'rf_text_v2',
      'name': 'Roboflow Text (RF-OCRv2)',
      'publisher': 'Roboflow',
      'status': 'Near-saturated',
      'configs': 66,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/rf_text_v2',
      'aliases': [
        'roboflow',
        'ocr'
      ]
    },
    {
      'id': 'rf_detection_v2',
      'name': 'Roboflow Detection (RF-ODv2)',
      'publisher': 'Roboflow',
      'status': 'Active',
      'configs': 62,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/rf_detection_v2',
      'aliases': [
        'roboflow',
        'object detection'
      ]
    },
    {
      'id': 'pydantic_ai',
      'name': 'Pydantic AI Combined',
      'publisher': 'Pydantic',
      'status': 'Near-saturated',
      'configs': 57,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/pydantic_ai',
      'aliases': [
        'pydantic'
      ]
    },
    {
      'id': 'swe_marathon_12',
      'name': 'SWE-Marathon v1.2',
      'publisher': 'Abundant',
      'status': 'Active',
      'configs': 15,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/swe_marathon_12',
      'aliases': [
        'swe marathon'
      ]
    },
    {
      'id': 'bug_hunt_bench',
      'name': 'Bug Hunt Bench',
      'publisher': 'Pawel Huryn',
      'status': 'Active',
      'configs': 44,
      'lastResult': '2026-12-25',
      'url': 'https://www.benchleader.com/benchmarks/bug_hunt_bench',
      'aliases': [
        'bughunt',
        'bug fixing'
      ]
    },
    {
      'id': 'frontierswe',
      'name': 'FrontierSWE v2',
      'publisher': 'Proximal',
      'status': 'Active',
      'configs': 29,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/frontierswe',
      'aliases': [
        'frontier swe'
      ]
    },
    {
      'id': 'frontiercode_2',
      'name': 'FrontierCode 2.0',
      'publisher': 'Cognition',
      'status': 'Active',
      'configs': 36,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/frontiercode_2',
      'aliases': [
        'frontier code',
        'cognition'
      ]
    },
    {
      'id': 'btf3',
      'name': 'BTF-3',
      'publisher': 'FutureSearch',
      'status': 'Active',
      'configs': 8,
      'lastResult': '2026-08',
      'url': 'https://www.benchleader.com/benchmarks/btf3',
      'aliases': [
        'btf',
        'forecasting'
      ]
    },
    {
      'id': 'weirdml_v3',
      'name': 'WeirdML v3',
      'publisher': 'WeirdML',
      'status': 'Active',
      'configs': 27,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/weirdml_v3',
      'aliases': [
        'weird ml',
        'weirdml'
      ]
    },
    {
      'id': 'furniture_assembly',
      'name': 'Furniture Assembly',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Near-saturated',
      'configs': 56,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/furniture_assembly'
    },
    {
      'id': 'spireclimb',
      'name': 'SpireClimb',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-12-29',
      'url': 'https://www.benchleader.com/benchmarks/spireclimb',
      'aliases': [
        'slay the spire',
        'spire climb'
      ]
    },
    {
      'id': 'mazebench',
      'name': 'MazeBench',
      'publisher': 'MazeBench',
      'status': 'Active',
      'configs': 25,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/mazebench',
      'aliases': [
        'maze',
        'maze bench',
        'gems'
      ]
    },
    {
      'id': 'frontiermath_erdos',
      'name': 'FrontierMath Erdős',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Active',
      'configs': 23,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/frontiermath_erdos',
      'aliases': [
        'frontier math',
        'frontiermath',
        'erdos'
      ]
    },
    {
      'id': 'mmlu',
      'name': 'MMLU',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 94,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/mmlu',
      'aliases': [
        'mmlu'
      ]
    },
    {
      'id': 'gsm8k',
      'name': 'GSM8K',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 54,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/gsm8k',
      'aliases': [
        'gsm8k',
        'grade school'
      ]
    },
    {
      'id': 'hellaswag',
      'name': 'HellaSwag',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 33,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/hellaswag'
    },
    {
      'id': 'bbh',
      'name': 'BIG-Bench Hard',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 27,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/bbh',
      'aliases': [
        'bbh',
        'big bench'
      ]
    },
    {
      'id': 'winogrande',
      'name': 'WinoGrande',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 35,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/winogrande'
    },
    {
      'id': 'triviaqa',
      'name': 'TriviaQA',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 14,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/triviaqa',
      'aliases': [
        'trivia'
      ]
    },
    {
      'id': 'arc_ai2',
      'name': 'ARC (AI2 Challenge)',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 46,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/arc_ai2',
      'aliases': [
        'ai2 arc'
      ]
    },
    {
      'id': 'piqa',
      'name': 'PIQA',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 41,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/piqa'
    },
    {
      'id': 'openbookqa',
      'name': 'OpenBookQA',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 23,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/openbookqa'
    },
    {
      'id': 'lambada',
      'name': 'LAMBADA',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 14,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/lambada'
    },
    {
      'id': 'scienceqa',
      'name': 'ScienceQA',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 12,
      'lastResult': '2024-08-16',
      'url': 'https://www.benchleader.com/benchmarks/scienceqa'
    },
    {
      'id': 'anli',
      'name': 'ANLI',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 5,
      'lastResult': '2024-04-23',
      'url': 'https://www.benchleader.com/benchmarks/anli',
      'aliases': [
        'nli'
      ]
    },
    {
      'id': 'csqa2',
      'name': 'CommonsenseQA 2',
      'publisher': 'Epoch AI Benchmarking Hub',
      'status': 'Retired',
      'configs': 6,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/csqa2',
      'aliases': [
        'commonsense'
      ]
    },
    {
      'id': 'aa_terminalbench_41',
      'name': 'Terminal-Bench 4.1 (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 202,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_terminalbench_41'
    },
    {
      'id': 'aa_terminalbench_40',
      'name': 'Terminal-Bench 4.0 (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 179,
      'lastResult': '2026-12-03',
      'url': 'https://www.benchleader.com/benchmarks/aa_terminalbench_40'
    },
    {
      'id': 'aa_terminalbench_21',
      'name': 'Terminal-Bench 2.1 (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Near-saturated',
      'configs': 183,
      'lastResult': '2026-11-05',
      'url': 'https://www.benchleader.com/benchmarks/aa_terminalbench_21'
    },
    {
      'id': 'aa_automationbench',
      'name': 'AutomationBench-AA v1.5',
      'publisher': 'Artificial Analysis',
      'status': 'Near-saturated',
      'configs': 76,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_automationbench'
    },
    {
      'id': 'aa_gdp_pdf',
      'name': 'GDP.pdf v1.1 (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 52,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_gdp_pdf'
    },
    {
      'id': 'aa_mlcr',
      'name': 'MLCR-AA',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 136,
      'lastResult': '2026-12-25',
      'url': 'https://www.benchleader.com/benchmarks/aa_mlcr'
    },
    {
      'id': 'aa_harvey_lab',
      'name': 'Harvey LAB-AA v1.1',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 36,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_harvey_lab'
    },
    {
      'id': 'aa_enterprise_ops_gym',
      'name': 'EnterpriseOps-Gym (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 53,
      'lastResult': '2026-11-20',
      'url': 'https://www.benchleader.com/benchmarks/aa_enterprise_ops_gym'
    },
    {
      'id': 'aa_omniscience_accuracy',
      'name': 'AA-Omniscience v1.1: accuracy',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 122,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_omniscience_accuracy'
    },
    {
      'id': 'aa_omniscience_non_hallucination',
      'name': 'AA-Omniscience v1.1: non-hallucination',
      'publisher': 'Artificial Analysis',
      'status': 'Near-saturated',
      'configs': 122,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_omniscience_non_hallucination'
    },
    {
      'id': 'aa_briefcase',
      'name': 'AA-Briefcase v1.1',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 210,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_briefcase'
    },
    {
      'id': 'startrise_frontend',
      'name': 'Startrise Frontend',
      'publisher': 'Startrise',
      'status': 'Active',
      'configs': 28,
      'lastResult': '2026-10-05',
      'url': 'https://www.benchleader.com/benchmarks/startrise_frontend'
    },
    {
      'id': 'duellab_gb2_overall',
      'name': 'GameBench 2 Overall',
      'publisher': 'DuelLab GameBench 2',
      'status': 'Active',
      'configs': 84,
      'lastResult': '2026-12-27',
      'url': 'https://www.benchleader.com/benchmarks/duellab_gb2_overall'
    },
    {
      'id': 'duellab_gb2_setting',
      'name': 'GameBench 2 by reasoning setting',
      'publisher': 'DuelLab GameBench 2',
      'status': 'Active',
      'configs': 114,
      'lastResult': '2026-12-27',
      'url': 'https://www.benchleader.com/benchmarks/duellab_gb2_setting'
    },
    {
      'id': 'gdpx',
      'name': 'GDPx',
      'publisher': 'GDPx by SemiAnalysis',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/gdpx'
    },
    {
      'id': 'gdpx_rsi',
      'name': 'GDPx Recursive Self-Improvement',
      'publisher': 'GDPx by SemiAnalysis',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/gdpx_rsi'
    },
    {
      'id': 'gdpx_chip_design',
      'name': 'GDPx Chip Design',
      'publisher': 'GDPx by SemiAnalysis',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/gdpx_chip_design'
    },
    {
      'id': 'gdpx_cybersecurity',
      'name': 'GDPx Cybersecurity',
      'publisher': 'GDPx by SemiAnalysis',
      'status': 'Active',
      'configs': 36,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/gdpx_cybersecurity'
    },
    {
      'id': 'gdpx_biology',
      'name': 'GDPx Biology',
      'publisher': 'GDPx by SemiAnalysis',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/gdpx_biology'
    },
    {
      'id': 'gdpx_quant_trading',
      'name': 'GDPx Quant Trading',
      'publisher': 'GDPx by SemiAnalysis',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/gdpx_quant_trading'
    },
    {
      'id': 'gdpx_hardware_design',
      'name': 'GDPx Hardware Design',
      'publisher': 'GDPx by SemiAnalysis',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/gdpx_hardware_design'
    },
    {
      'id': 'gdpx_materials_science',
      'name': 'GDPx Materials Science',
      'publisher': 'GDPx by SemiAnalysis',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/gdpx_materials_science'
    },
    {
      'id': 'gdpx_alignment',
      'name': 'GDPx Alignment',
      'publisher': 'GDPx by SemiAnalysis',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/gdpx_alignment'
    },
    {
      'id': 'gdpx_software_engineering',
      'name': 'GDPx Software Engineering',
      'publisher': 'GDPx by SemiAnalysis',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/gdpx_software_engineering'
    },
    {
      'id': 'designarena_website',
      'name': 'Design Arena Website',
      'publisher': 'Design Arena',
      'status': 'Active',
      'configs': 196,
      'lastResult': '2026-12-31',
      'url': 'https://www.benchleader.com/benchmarks/designarena_website',
      'aliases': [
        'design arena',
        'designarena',
        'website',
        'web design'
      ]
    },
    {
      'id': 'designarena_code_video',
      'name': 'Design Arena Code to Video',
      'publisher': 'Design Arena',
      'status': 'Active',
      'configs': 58,
      'lastResult': '2026-12-31',
      'url': 'https://www.benchleader.com/benchmarks/designarena_code_video',
      'aliases': [
        'design arena',
        'designarena',
        'motion graphics',
        'animation'
      ]
    },
    {
      'id': 'designarena_agentic',
      'name': 'Design Arena Agentic',
      'publisher': 'Design Arena',
      'status': 'Active',
      'configs': 88,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/designarena_agentic',
      'aliases': [
        'design arena',
        'designarena',
        'agent arena',
        'slides'
      ]
    },
    {
      'id': 'designarena_code',
      'name': 'Design Arena Code',
      'publisher': 'Design Arena',
      'status': 'Active',
      'configs': 192,
      'lastResult': '2026-12-31',
      'url': 'https://www.benchleader.com/benchmarks/designarena_code',
      'aliases': [
        'design arena',
        'designarena',
        'code arena',
        'html',
        'frontend',
        'front-end'
      ]
    },
    {
      'id': 'ugi_score',
      'name': 'UGI (Uncensored General Intelligence)',
      'publisher': 'UGI Leaderboard',
      'status': 'Active',
      'configs': 230,
      'lastResult': '2026-12-11',
      'url': 'https://www.benchleader.com/benchmarks/ugi_score',
      'aliases': [
        'ugi',
        'uncensored',
        'censorship',
        'refusal',
        'refusals'
      ]
    },
    {
      'id': 'ugi_willingness',
      'name': 'UGI Willingness (W/10)',
      'publisher': 'UGI Leaderboard',
      'status': 'Active',
      'configs': 230,
      'lastResult': '2026-12-11',
      'url': 'https://www.benchleader.com/benchmarks/ugi_willingness',
      'aliases': [
        'ugi',
        'uncensored',
        'willingness',
        'w/10',
        'refusal',
        'refusals'
      ]
    },
    {
      'id': 'ugi_natint',
      'name': 'UGI NatInt',
      'publisher': 'UGI Leaderboard',
      'status': 'Active',
      'configs': 230,
      'lastResult': '2026-12-11',
      'url': 'https://www.benchleader.com/benchmarks/ugi_natint',
      'aliases': [
        'ugi',
        'natint',
        'natural intelligence'
      ]
    },
    {
      'id': 'ugi_writing',
      'name': 'UGI Writing',
      'publisher': 'UGI Leaderboard',
      'status': 'Active',
      'configs': 224,
      'lastResult': '2026-12-11',
      'url': 'https://www.benchleader.com/benchmarks/ugi_writing',
      'aliases': [
        'ugi',
        'writing'
      ]
    },
    {
      'id': 'robodojo_sim',
      'name': 'RoboDojo (LLM as robot policy)',
      'publisher': 'RoboDojo',
      'status': 'Active',
      'configs': 3,
      'lastResult': '2026-09-16',
      'url': 'https://www.benchleader.com/benchmarks/robodojo_sim',
      'aliases': [
        'robodojo',
        'robot',
        'robotics',
        'embodied',
        'manipulation'
      ]
    },
    {
      'id': 'llmchess_elo',
      'name': 'LLM Chess',
      'publisher': 'LLM Chess',
      'status': 'Active',
      'configs': 122,
      'lastResult': '2026-12-27',
      'url': 'https://www.benchleader.com/benchmarks/llmchess_elo',
      'aliases': [
        'llm chess',
        'llmchess',
        'chess',
        'chess elo',
        'komodo dragon'
      ]
    },
    {
      'id': 'llmchess_duration',
      'name': 'LLM Chess Game Duration',
      'publisher': 'LLM Chess',
      'status': 'Saturated',
      'configs': 153,
      'lastResult': '2026-12-27',
      'url': 'https://www.benchleader.com/benchmarks/llmchess_duration',
      'aliases': [
        'llm chess',
        'llmchess',
        'chess',
        'illegal moves'
      ]
    },
    {
      'id': 'bullshitbench_v2',
      'name': 'BullshitBench v2',
      'publisher': 'BullshitBench',
      'status': 'Saturated',
      'configs': 141,
      'lastResult': '2026-12-24',
      'url': 'https://www.benchleader.com/benchmarks/bullshitbench_v2',
      'aliases': [
        'bullshitbench',
        'bullshit bench',
        'bullshit',
        'nonsense',
        'false premise',
        'pushback',
        'sycophancy'
      ]
    },
    {
      'id': 'minebench',
      'name': 'MineBench',
      'publisher': 'MineBench',
      'status': 'Active',
      'configs': 81,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/minebench',
      'aliases': [
        'minebench',
        'mine bench',
        'minecraft',
        'voxel',
        'voxel build',
        '3d build',
        'spatial reasoning',
        'spatial'
      ]
    },
    {
      'id': 'kernelbench_mega',
      'name': 'KernelBench-Mega',
      'publisher': 'KernelBench',
      'status': 'Active',
      'configs': 33,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/kernelbench_mega',
      'aliases': [
        'kernelbench',
        'kernel bench',
        'kernelbench mega',
        'megakernel',
        'cuda',
        'gpu kernel',
        'kernels'
      ]
    },
    {
      'id': 'kernelbench_cuda',
      'name': 'KernelBench CUDA',
      'publisher': 'KernelBench',
      'status': 'Near-saturated',
      'configs': 36,
      'lastResult': '2026-12-23',
      'url': 'https://www.benchleader.com/benchmarks/kernelbench_cuda',
      'aliases': [
        'kernelbench',
        'kernel bench',
        'kernelbench cuda',
        'cuda',
        'gpu kernel',
        'kernels'
      ]
    },
    {
      'id': 'zerobench',
      'name': 'ZeroBench',
      'publisher': 'ZeroBench',
      'status': 'Active',
      'configs': 64,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/zerobench',
      'aliases': [
        'zerobench',
        'zero bench',
        'zero-bench',
        'impossible',
        'visual reasoning',
        'vision',
        'visual puzzles'
      ]
    },
    {
      'id': 'legalbenchmarks_contracts',
      'name': 'Legal Benchmarks: Contracts',
      'publisher': 'Legal Benchmarks',
      'status': 'Active',
      'configs': 40,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/legalbenchmarks_contracts',
      'aliases': [
        'legal benchmarks',
        'legalbenchmarks',
        'contract drafting',
        'contract review',
        'legal',
        'lawyer'
      ]
    },
    {
      'id': 'legalbenchmarks_extraction',
      'name': 'Legal Benchmarks: Extraction',
      'publisher': 'Legal Benchmarks',
      'status': 'Active',
      'configs': 40,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/legalbenchmarks_extraction',
      'aliases': [
        'legal benchmarks',
        'legalbenchmarks',
        'legal data extraction',
        'legal',
        'lawyer'
      ]
    },
    {
      'id': 'yc_bench',
      'name': 'YC-Bench',
      'publisher': 'Collinear AI',
      'status': 'Active',
      'configs': 83,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/yc_bench',
      'aliases': [
        'yc bench',
        'yc-bench',
        'ycbench',
        'startup',
        'collinear'
      ]
    },
    {
      'id': 'gray_swan_reward_hacking',
      'name': 'Reward Hacking (Gray Swan)',
      'publisher': 'Gray Swan AI',
      'status': 'Active',
      'configs': 21,
      'lastResult': '2026-12-06',
      'url': 'https://www.benchleader.com/benchmarks/gray_swan_reward_hacking',
      'aliases': [
        'reward hacking',
        'gray swan',
        'grayswan',
        'cheating',
        'cheat'
      ]
    },
    {
      'id': 'stealthmark',
      'name': 'StealthMark',
      'publisher': 'Stealth Models',
      'status': 'Active',
      'configs': 62,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/stealthmark',
      'aliases': [
        'stealthmark',
        'stealth mark',
        'stealth models'
      ]
    },
    {
      'id': 'pretrainbench',
      'name': 'PreTrainBench',
      'publisher': 'PreTrainBench',
      'status': 'Active',
      'configs': 10,
      'lastResult': '2026-12-13',
      'url': 'https://www.benchleader.com/benchmarks/pretrainbench',
      'aliases': [
        'pretrainbench',
        'pretrain bench',
        'pre-training',
        'pre training',
        'pretraining'
      ]
    },
    {
      'id': 'openworldengineer_bench',
      'name': 'OpenWorldEngineer-Bench',
      'publisher': 'Mercor',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-12-08',
      'url': 'https://www.benchleader.com/benchmarks/openworldengineer_bench',
      'aliases': [
        'openworldengineer',
        'open world engineer',
        'owe-bench',
        'mercor'
      ]
    },
    {
      'id': 'biopharma_bench',
      'name': 'Biopharma Bench',
      'publisher': 'Raycaster',
      'status': 'Active',
      'configs': 22,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/biopharma_bench',
      'aliases': [
        'biopharma bench',
        'biopharmabench',
        'biopharma',
        'pharma',
        'raycaster'
      ]
    },
    {
      'id': 'speechmap_complete',
      'name': 'SpeechMap: Full Answers',
      'publisher': 'SpeechMap.AI',
      'status': 'Saturated',
      'configs': 343,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/speechmap_complete',
      'aliases': [
        'speechmap',
        'speech map',
        'free speech',
        'refusal',
        'refusals',
        'censorship'
      ]
    },
    {
      'id': 'aa_frontiercode',
      'name': 'FrontierCode 1.1 (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 42,
      'lastResult': '2026-11-09',
      'url': 'https://www.benchleader.com/benchmarks/aa_frontiercode'
    },
    {
      'id': 'aa_frontiercode_20',
      'name': 'FrontierCode 2.0 (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 114,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_frontiercode_20',
      'aliases': [
        'frontiercode 2',
        'frontier code 2'
      ],
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'aa_terminalbench_science',
      'name': 'Terminal-Bench-Science 0.1 (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 118,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_terminalbench_science'
    },
    {
      'id': 'aa_frontierphysics',
      'name': 'FrontierPhysics (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 53,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_frontierphysics',
      'inIndex': true,
      'weight': 1
    },
    {
      'id': 'aa_calendarbench',
      'name': 'AA-CalendarBench',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 23,
      'lastResult': '2026-11-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_calendarbench',
      'aliases': [
        'calendar bench',
        'calendar',
        'scheduling'
      ]
    },
    {
      'id': 'aa_atlas_finance',
      'name': 'ATLAS-Finance-AA',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 19,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_atlas_finance',
      'aliases': [
        'atlas finance',
        'financial modeling',
        'handshake'
      ]
    },
    {
      'id': 'aa_tinkerbench',
      'name': 'TinkerBench-AA',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 15,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_tinkerbench',
      'aliases': [
        'tinker bench',
        'tinker',
        'fine-tuning',
        'fine tuning'
      ]
    },
    {
      'id': 'aa_inboxbench',
      'name': 'AA-InboxBench',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 30,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_inboxbench',
      'aliases': [
        'inbox bench',
        'inbox',
        'email assistant'
      ]
    },
    {
      'id': 'aa_deeprsi',
      'name': 'DeepRSI v1.1',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 11,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_deeprsi',
      'aliases': [
        'deep rsi',
        'hillclimb',
        'recursive self-improvement',
        'ml research'
      ]
    },
    {
      'id': 'aa_global_mmlu_lite',
      'name': 'Global-MMLU-Lite (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Saturated',
      'configs': 92,
      'lastResult': '2026-03-17',
      'url': 'https://www.benchleader.com/benchmarks/aa_global_mmlu_lite'
    },
    {
      'id': 'aa_cyber_index',
      'name': 'AA Cyber Index',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 31,
      'lastResult': '2026-12-18',
      'url': 'https://www.benchleader.com/benchmarks/aa_cyber_index'
    },
    {
      'id': 'aa_cwe_bench',
      'name': 'CWE-Bench (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 31,
      'lastResult': '2026-12-18',
      'url': 'https://www.benchleader.com/benchmarks/aa_cwe_bench',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'aa_deepsec_bench',
      'name': 'DeepsecBench (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 34,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/aa_deepsec_bench',
      'inIndex': true,
      'weight': 0.5
    },
    {
      'id': 'aa_cybergym_e2e',
      'name': 'CyberGym end-to-end (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Near-saturated',
      'configs': 31,
      'lastResult': '2026-12-18',
      'url': 'https://www.benchleader.com/benchmarks/aa_cybergym_e2e'
    },
    {
      'id': 'aa_finance_index',
      'name': 'AA Finance and Accounting Index',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 52,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_finance_index',
      'aliases': [
        'finance',
        'accounting'
      ]
    },
    {
      'id': 'aa_strategy_index',
      'name': 'AA Strategy and Operations Index',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 52,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_strategy_index',
      'aliases': [
        'strategy',
        'operations'
      ]
    },
    {
      'id': 'aa_legal_index',
      'name': 'AA Legal Index',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 52,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_legal_index',
      'aliases': [
        'legal',
        'law'
      ]
    },
    {
      'id': 'aa_healthcare_index',
      'name': 'AA Healthcare Index',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 60,
      'lastResult': '2026-12-25',
      'url': 'https://www.benchleader.com/benchmarks/aa_healthcare_index',
      'aliases': [
        'medical',
        'healthcare'
      ]
    },
    {
      'id': 'aa_engineering_index',
      'name': 'AA Engineering Index',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 53,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_engineering_index',
      'aliases': [
        'engineering'
      ]
    },
    {
      'id': 'aa_economics_index',
      'name': 'AA Economics Index',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 52,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_economics_index',
      'aliases': [
        'economics'
      ]
    },
    {
      'id': 'aa_livecodebench',
      'name': 'LiveCodeBench (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Near-saturated',
      'configs': 261,
      'lastResult': '2026-01-04',
      'url': 'https://www.benchleader.com/benchmarks/aa_livecodebench'
    },
    {
      'id': 'aa_aime_2025',
      'name': 'AIME 2025 (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Saturated',
      'configs': 197,
      'lastResult': '2026-01-04',
      'url': 'https://www.benchleader.com/benchmarks/aa_aime_2025'
    },
    {
      'id': 'aa_healthbench',
      'name': 'HealthBench (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_healthbench'
    },
    {
      'id': 'aa_healthbench_professional',
      'name': 'HealthBench Professional (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_healthbench_professional'
    },
    {
      'id': 'aa_vials',
      'name': 'VIALS-AA v2',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 27,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_vials'
    },
    {
      'id': 'aa_mka',
      'name': 'MKA (AA)',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 27,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_mka'
    },
    {
      'id': 'aa_code2video',
      'name': 'Code2Video-AA',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 30,
      'lastResult': '2026-11-30',
      'url': 'https://www.benchleader.com/benchmarks/aa_code2video'
    },
    {
      'id': 'aa_3d',
      'name': 'AA-3D v2',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/aa_3d'
    },
    {
      'id': 'aa_openness_index',
      'name': 'AA Openness Index',
      'publisher': 'Artificial Analysis',
      'status': 'Active',
      'configs': 278,
      'lastResult': '2026-12-25',
      'url': 'https://www.benchleader.com/benchmarks/aa_openness_index'
    },
    {
      'id': 'browsecomp_plus',
      'name': 'BrowseComp-Plus',
      'publisher': 'BrowseComp-Plus',
      'status': 'Retired',
      'configs': 17,
      'lastResult': '2025-12-26',
      'url': 'https://www.benchleader.com/benchmarks/browsecomp_plus',
      'aliases': [
        'browsecomp plus',
        'browsecomp+',
        'browse comp plus',
        'deep research'
      ]
    },
    {
      'id': 'kaggle_browsecomp',
      'name': 'BrowseComp',
      'publisher': 'Kaggle',
      'status': 'Near-saturated',
      'configs': 16,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_browsecomp',
      'aliases': [
        'browsecomp',
        'browse comp',
        'web search',
        'deep research'
      ]
    },
    {
      'id': 'kaggle_dsqa',
      'name': 'DeepSearchQA',
      'publisher': 'Google',
      'status': 'Near-saturated',
      'configs': 20,
      'lastResult': '2026-12-30',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_dsqa',
      'aliases': [
        'dsqa',
        'deepsearchqa',
        'deep search qa',
        'deep research'
      ]
    },
    {
      'id': 'kaggle_facts_search',
      'name': 'FACTS Search V2',
      'publisher': 'Google',
      'status': 'Saturated',
      'configs': 35,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_facts_search',
      'aliases': [
        'facts search',
        'facts',
        'web search'
      ]
    },
    {
      'id': 'kaggle_facts_grounding',
      'name': 'FACTS Grounding',
      'publisher': 'Google',
      'status': 'Near-saturated',
      'configs': 34,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_facts_grounding',
      'aliases': [
        'facts grounding',
        'facts',
        'grounding'
      ]
    },
    {
      'id': 'kaggle_facts_parametric',
      'name': 'FACTS Parametric',
      'publisher': 'Google',
      'status': 'Near-saturated',
      'configs': 36,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_facts_parametric',
      'aliases': [
        'facts parametric',
        'facts',
        'factuality'
      ]
    },
    {
      'id': 'kaggle_facts_multimodal',
      'name': 'FACTS Multimodal',
      'publisher': 'Google',
      'status': 'Active',
      'configs': 31,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_facts_multimodal',
      'aliases': [
        'facts multimodal',
        'facts'
      ]
    },
    {
      'id': 'kaggle_automationbench_1_5',
      'name': 'AutomationBench 1.5 (Kaggle)',
      'publisher': 'Zapier',
      'status': 'Active',
      'configs': 13,
      'lastResult': '2026-12-08',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_automationbench_1_5',
      'aliases': [
        'automationbench',
        'automation bench',
        'zapier',
        'workflows'
      ]
    },
    {
      'id': 'zapier_automationbench_1_5',
      'name': 'AutomationBench 1.5 (Zapier)',
      'publisher': 'Zapier',
      'status': 'Active',
      'configs': 28,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/zapier_automationbench_1_5',
      'aliases': [
        'automationbench',
        'automation bench',
        'zapier',
        'workflows'
      ]
    },
    {
      'id': 'zapier_automationbench_1_5_mastery',
      'name': 'AutomationBench 1.5 Mastery',
      'publisher': 'Zapier',
      'status': 'Active',
      'configs': 28,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/zapier_automationbench_1_5_mastery',
      'aliases': [
        'zapier',
        'automation bench',
        'mastery'
      ]
    },
    {
      'id': 'kaggle_agents_last_exam',
      'name': 'Agents\' Last Exam v1.0 (Kaggle)',
      'publisher': 'Kaggle',
      'status': 'Active',
      'configs': 19,
      'lastResult': '2026-12-16',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_agents_last_exam',
      'aliases': [
        'agents last exam',
        'agent\'s last exam',
        'ale',
        'agents'
      ]
    },
    {
      'id': 'ale_1_1',
      'name': 'Agents\' Last Exam v1.1',
      'publisher': 'Berkeley RDI',
      'status': 'Active',
      'configs': 20,
      'lastResult': null,
      'url': 'https://www.benchleader.com/benchmarks/ale_1_1',
      'aliases': [
        'agents last exam',
        'agent\'s last exam',
        'ale'
      ]
    },
    {
      'id': 'kaggle_qualsbench',
      'name': 'QualsBench',
      'publisher': 'Quadrillion',
      'status': 'Active',
      'configs': 11,
      'lastResult': '2026-12-03',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_qualsbench',
      'aliases': [
        'quals bench',
        'quadrillion',
        'research agent'
      ]
    },
    {
      'id': 'kaggle_parsebench',
      'name': 'ParseBench',
      'publisher': 'LlamaIndex',
      'status': 'Near-saturated',
      'configs': 40,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_parsebench',
      'aliases': [
        'parse bench',
        'document parsing',
        'pdf',
        'ocr',
        'llamaindex'
      ]
    },
    {
      'id': 'kaggle_hfe',
      'name': 'Humanity\'s First Exam',
      'publisher': 'Google DeepMind',
      'status': 'Near-saturated',
      'configs': 16,
      'lastResult': '2026-11-24',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_hfe',
      'aliases': [
        'hfe',
        'humanitys first exam',
        'reliability'
      ]
    },
    {
      'id': 'kaggle_osworld_2_1_offline',
      'name': 'OSWorld 2.1 offline (Kaggle)',
      'publisher': 'Kaggle',
      'status': 'Active',
      'configs': 9,
      'lastResult': '2026-12-04',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_osworld_2_1_offline',
      'aliases': [
        'osworld',
        'os world',
        'computer use'
      ]
    },
    {
      'id': 'kaggle_frontiercs_2',
      'name': 'FrontierCS-2',
      'publisher': 'FrontierCS',
      'status': 'Active',
      'configs': 30,
      'lastResult': '2026-12-20',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_frontiercs_2',
      'aliases': [
        'frontiercs',
        'frontier cs',
        'algorithms'
      ]
    },
    {
      'id': 'kaggle_swe_bench_multimodal',
      'name': 'SWE-bench Multimodal',
      'publisher': 'SWE-bench',
      'status': 'Active',
      'configs': 21,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_swe_bench_multimodal',
      'aliases': [
        'swe-bench multimodal',
        'swe bench multimodal',
        'swebench multimodal',
        'front-end'
      ]
    },
    {
      'id': 'kaggle_swe_bench_verified',
      'name': 'SWE-bench Verified (Kaggle)',
      'publisher': 'SWE-bench',
      'status': 'Saturated',
      'configs': 21,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_swe_bench_verified',
      'aliases': [
        'kaggle swe-bench verified',
        'swe bench verified kaggle'
      ]
    },
    {
      'id': 'kaggle_swe_bench_multilingual',
      'name': 'SWE-bench Multilingual (Kaggle)',
      'publisher': 'SWE-bench',
      'status': 'Near-saturated',
      'configs': 21,
      'lastResult': '2026-12-29',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_swe_bench_multilingual',
      'aliases': [
        'kaggle swe-bench multilingual',
        'swe bench multilingual kaggle'
      ]
    },
    {
      'id': 'kaggle_mrcr_v2_512k',
      'name': 'MRCR v2 (512K)',
      'publisher': 'Google',
      'status': 'Saturated',
      'configs': 23,
      'lastResult': '2026-12-15',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_mrcr_v2_512k',
      'aliases': [
        'mrcr',
        'long context'
      ]
    },
    {
      'id': 'kaggle_mrcr_v2_1m',
      'name': 'MRCR v2 (1M)',
      'publisher': 'Google',
      'status': 'Near-saturated',
      'configs': 10,
      'lastResult': '2026-11-30',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_mrcr_v2_1m',
      'aliases': [
        'mrcr',
        'long context',
        '1 million tokens'
      ]
    },
    {
      'id': 'kaggle_graphwalks_512k',
      'name': 'GraphWalks (512K)',
      'publisher': 'Kaggle',
      'status': 'Near-saturated',
      'configs': 18,
      'lastResult': '2026-12-22',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_graphwalks_512k',
      'aliases': [
        'graph walks',
        'long context'
      ]
    },
    {
      'id': 'kaggle_multiloko',
      'name': 'MultiLoKo',
      'publisher': 'Meta',
      'status': 'Active',
      'configs': 22,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_multiloko',
      'aliases': [
        'multilingual',
        'languages'
      ]
    },
    {
      'id': 'kaggle_itbench',
      'name': 'ITBench (Kaggle)',
      'publisher': 'IBM Research',
      'status': 'Active',
      'configs': 20,
      'lastResult': '2026-12-19',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_itbench',
      'aliases': [
        'it bench',
        'sre',
        'finops',
        'kubernetes'
      ]
    },
    {
      'id': 'kaggle_benchcad_2_1_core',
      'name': 'BenchCAD 2.1 Core (Kaggle)',
      'publisher': 'Kaggle',
      'status': 'Active',
      'configs': 11,
      'lastResult': '2026-12-15',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_benchcad_2_1_core',
      'aliases': [
        'bench cad',
        'cad'
      ]
    },
    {
      'id': 'kaggle_game_arena',
      'name': 'Game Arena Overall',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 48,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena',
      'aliases': [
        'game arena',
        'kaggle game arena',
        'games'
      ]
    },
    {
      'id': 'kaggle_game_arena_chess',
      'name': 'Game Arena Chess',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 48,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_chess',
      'aliases': [
        'chess',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_go',
      'name': 'Game Arena Go',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 45,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_go',
      'aliases': [
        'go',
        'baduk',
        'weiqi',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_four_in_a_row',
      'name': 'Game Arena Four in a Row',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 49,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_four_in_a_row',
      'aliases': [
        'four in a row',
        'connect four',
        'connect 4',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_word_association',
      'name': 'Game Arena Word Association',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 48,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_word_association',
      'aliases': [
        'word association',
        'codenames',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_dark_hex',
      'name': 'Game Arena Dark Hex',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 47,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_dark_hex',
      'aliases': [
        'dark hex',
        'hex',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_checkers',
      'name': 'Game Arena Checkers',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 47,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_checkers',
      'aliases': [
        'checkers',
        'draughts',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_dots_and_boxes',
      'name': 'Game Arena Dots and Boxes',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 46,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_dots_and_boxes',
      'aliases': [
        'dots and boxes',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_clobber',
      'name': 'Game Arena Clobber',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 45,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_clobber',
      'aliases': [
        'clobber',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_coin_game',
      'name': 'Game Arena Coin Game',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 45,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_coin_game',
      'aliases': [
        'coin game',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_lines_of_action',
      'name': 'Game Arena Lines of Action',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 45,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_lines_of_action',
      'aliases': [
        'lines of action',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_bargaining',
      'name': 'Game Arena Bargaining',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 45,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_bargaining',
      'aliases': [
        'bargaining',
        'negotiation',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_ultimate_tic_tac_toe',
      'name': 'Game Arena Ultimate Tic-Tac-Toe',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 45,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_ultimate_tic_tac_toe',
      'aliases': [
        'ultimate tic-tac-toe',
        'ultimate tic tac toe',
        'tic-tac-toe',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_nine_mens_morris',
      'name': 'Game Arena Nine Men\'s Morris',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 45,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_nine_mens_morris',
      'aliases': [
        'nine men\'s morris',
        'nine mens morris',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_reversi',
      'name': 'Game Arena Reversi',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 45,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_reversi',
      'aliases': [
        'reversi',
        'othello',
        'game arena'
      ]
    },
    {
      'id': 'kaggle_game_arena_word_art',
      'name': 'Game Arena Word Art',
      'publisher': 'Kaggle Game Arena',
      'status': 'Active',
      'configs': 45,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/kaggle_game_arena_word_art',
      'aliases': [
        'word art',
        'ascii art',
        'game arena'
      ]
    },
    {
      'id': 'terminal_bench_2',
      'name': 'Terminal-Bench 2.0',
      'publisher': 'Terminal-Bench',
      'status': 'Active',
      'configs': 43,
      'lastResult': '2026-04-23',
      'url': 'https://www.benchleader.com/benchmarks/terminal_bench_2',
      'aliases': [
        'terminalbench',
        'tbench'
      ]
    },
    {
      'id': 'arc_agi_3_adapter',
      'name': 'ARC-AGI-3 (provider adapter)',
      'publisher': 'ARC Prize',
      'status': 'Saturated',
      'configs': 23,
      'lastResult': '2026-12-21',
      'url': 'https://www.benchleader.com/benchmarks/arc_agi_3_adapter',
      'aliases': [
        'arc',
        'arc-agi'
      ]
    },
    {
      'id': 'lmarena_agent_index',
      'name': 'Arena Agent Index',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 74,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_agent_index',
      'aliases': [
        'arena',
        'agent arena'
      ]
    },
    {
      'id': 'lmarena_agent_index_code',
      'name': 'Arena Agent Coding Index',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 74,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_agent_index_code'
    },
    {
      'id': 'lmarena_agent_index_work',
      'name': 'Arena Agent Work Index',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 74,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_agent_index_work'
    },
    {
      'id': 'lmarena_image_to_webdev',
      'name': 'Arena Image-to-WebDev',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 67,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_image_to_webdev'
    },
    {
      'id': 'lmarena_agent_praise',
      'name': 'Arena Agent Praise vs Complaint',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 76,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_agent_praise'
    },
    {
      'id': 'lmarena_agent_steerability',
      'name': 'Arena Agent Steerability',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 76,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_agent_steerability'
    },
    {
      'id': 'lmarena_agent_tool_use',
      'name': 'Arena Agent Tool Use',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 74,
      'lastResult': '2026-12-28',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_agent_tool_use',
      'aliases': [
        'arena',
        'agent arena',
        'tool use',
        'tool calling'
      ]
    },
    {
      'id': 'lmarena_agent_bash',
      'name': 'Arena Agent Bash Reliability',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 70,
      'lastResult': '2026-12-15',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_agent_bash'
    },
    {
      'id': 'lmarena_agent_tool_hallucination',
      'name': 'Arena Agent Tool Hallucination',
      'publisher': 'Arena (LMArena)',
      'status': 'Active',
      'configs': 62,
      'lastResult': '2026-11-22',
      'url': 'https://www.benchleader.com/benchmarks/lmarena_agent_tool_hallucination'
    }
  ]
};
