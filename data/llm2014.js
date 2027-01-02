// 数据源3:llm2014 Agentic(原 code_v3)基准快照(中文个人私有题库,按月归档)
// 来源:https://llm2014.github.io/llm_benchmark/  (raw: github.com/llm2014/llm_benchmark)
// 源站已把该类别显示为 "Agentic";档位/项目说明文案来自源站 docs/assets/i18n.js(每日刷新时同步)。
// 2026-12 起源站数据改为逐月 JSON(schemaVersion 2),抓取器兼容 JSON 与旧 CSV;
// 同一模型同一月份多条记录(如不同 scaffold)按成绩取最高一条,不重复展示。
// 单元格原始值形如 "7/A"(扣分数 / 字母等级,数字越小越好),或 Pass / Failed(n/m) / Skip / Pending;
// 2026-08 起等级单元格可带单任务测试成本括号,如 "7/A+(90.52)"(成本 ¥)。
// 项目列表名保留源站字母代号(如 "MacOS App(C)"),对应 notes.projects 的项目说明;
// 2026-08 起项目含新增 "Metal(L)" 与 "Rust App(G)",模型名可能不带厂商前缀(如 "Opus 5 (max)")。
// 2026-09 起新增 "Science(M)"(科学细节的教学可视化展示)列;
// 2026-10 起新增 "Rust App(N)"(Rust 桌面 App)列,项目说明取自源站 codev3Note.projectN;
// 数值化规则在 js/data.js 中统一处理。
// 注:月份键为报告月(reportDate),与新版站点数据集键一致;2026-04 报告月(csv 2026-01)
// 为旧评分制(原始分钟数 + "总扣分",无字母等级),口径不兼容,已排除。
window.LLM2014 = {
  source: "llm2014 Agentic",
  url: "https://llm2014.github.io/llm_benchmark/#category=code_v3&dataset=code_v3%7C2027-01%7C0",
  updated: "2027-01-02",
  refreshedAt: "2027-01-02 14:54",
  desc: "个人私有滚动题库的长期跟踪评测,要求从零构建实际应用(MacOS/Flutter/Web/Game/Rust 等)并按通过情况评级。",
  // 官方说明文案(源站 i18n.js):grades=档位说明,projects=项目说明(字母代号 -> 项目构成)
  notes: {
  'cellFormat': '1/A 代表扣分数/档位',
  'grades': [
    {
      'k': 'Perfect',
      't': '完整实现所有要求。'
    },
    {
      'k': 'A',
      't': '几乎不犯错，只犯微小的 UI、交互类错误。'
    },
    {
      'k': 'B',
      't': '大概率会错，但只要描述错误现象，都可以1轮修复。'
    },
    {
      'k': 'C',
      't': '大概率错，但需要交互更多轮，模型能自主推进修复，无需人工提供辅助。'
    },
    {
      'k': 'D',
      't': '必须有人工提供大量 log、视觉描述，协助操作等才能修复问题。'
    },
    {
      'k': 'Failed',
      't': '知识或方法论不够，即便有人帮助，也无法完成任务。'
    },
    {
      'k': 'Pass',
      't': '前代模型已经拿到 A，不再测试。'
    },
    {
      'k': 'Skip',
      't': '各方面原因，不进行测试。'
    },
    {
      'k': 'Pending',
      't': '正在测试中。'
    }
  ],
  'halfGrade': '同档位中，只有少数轮次出现问题，大部分情况表现良好时，会升半档，用 B+、C+ 来表示。',
  'projects': [
    {
      'k': 'C',
      't': 'MacOS App + OpenGL'
    },
    {
      'k': 'E',
      't': 'Web + WASM'
    },
    {
      'k': 'F',
      't': 'Godot + 物理算法'
    },
    {
      'k': 'G',
      't': 'Rust App'
    },
    {
      'k': 'H',
      't': 'Web + 3D 建模'
    },
    {
      'k': 'I',
      't': 'iOS App + Rust Server'
    },
    {
      'k': 'J',
      't': 'Web + 2D 动画'
    },
    {
      'k': 'K',
      't': '鸿蒙 App + C++ 本地插件'
    },
    {
      'k': 'L',
      't': 'Metal + 图形算法优化'
    },
    {
      'k': 'M',
      't': '科学细节的教学可视化展示'
    },
    {
      'k': 'N',
      't': 'Rust 桌面 App'
    },
    {
      'k': 'O',
      't': '无提示修复破损工程'
    },
    {
      'k': 'P',
      't': '平面排版，世界知识，美学，常识'
    },
    {
      'k': 'Q',
      't': '物理仿真算法加速'
    },
    {
      'k': 'R',
      't': '基于照片的空间关系推演'
    }
  ]
},
  // 月份 -> { projects: 任务列名数组(含字母代号), rows: [{model, cells:[原始值...], ide, think, unprompted}] }
  months: {
  '2026-06': {
    'projects': [
      'MacOS App(C)',
      'Flutter(D)',
      'Web(E)',
      'Game(F)',
      'Rust App(G)'
    ],
    'rows': [
      {
        'model': 'GPT-5.5 (high)',
        'cells': [
          '7/A',
          '6/A',
          '2/A',
          '12/A',
          '47/C'
        ],
        'unprompted': 1,
        'ide': 'Codex App',
        'think': 1
      },
      {
        'model': 'Opus 4.8 (high)',
        'cells': [
          'Pass',
          'Pass',
          '10/B+',
          '7/A',
          '20/B'
        ],
        'unprompted': 2,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GLM-5.2 (max)',
        'cells': [
          '16/B+',
          '6/A',
          '8/A',
          '8/A',
          '43/C'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-5.4 (high)',
        'cells': [
          '9/A',
          '10/A',
          '8/B',
          '18/B',
          '58/C'
        ],
        'unprompted': 1,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'Opus 4.6',
        'cells': [
          '9/A',
          '11/A',
          '12/B+',
          '15/B',
          '66/C'
        ],
        'unprompted': 4,
        'ide': 'Claude Code',
        'think': 0
      },
      {
        'model': 'Opus 4.5',
        'cells': [
          '9/B',
          '14/B',
          '18/B',
          'Skip',
          'Skip'
        ],
        'unprompted': 4,
        'ide': 'Claude Code',
        'think': 0
      },
      {
        'model': 'Sonnet 5 (high)',
        'cells': [
          'Pass',
          'Pass',
          '18/B',
          '14/B+',
          'Pending'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy3 (high)',
        'cells': [
          '11/B',
          '12/B',
          '12/B',
          '13/B',
          'Pending'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Sonnet 4.6 (high)',
        'cells': [
          'Pass',
          'Pass',
          'Pass',
          '26/C+',
          '69/C'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Gemini 3.5 Flash (high)',
        'cells': [
          '21/C',
          '15/B',
          '20/C',
          '17/B',
          'Skip'
        ],
        'unprompted': 3,
        'ide': 'Gemini CLI',
        'think': 1
      },
      {
        'model': 'GLM-5.1',
        'cells': [
          '20/C+',
          '14/B',
          '15/B',
          '60/D',
          'Failed'
        ],
        'unprompted': 3,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4 Pro (max)',
        'cells': [
          '16/C',
          '8/B',
          '21/C',
          '36/C',
          'Failed'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Qwen3.7-Max',
        'cells': [
          'Failed',
          '14/B',
          '17/C+',
          '46/D',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Kimi-K2.7-Code',
        'cells': [
          '30/C',
          '18/C',
          '26/C',
          '55/D',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Kimi Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4 Pro (high)',
        'cells': [
          '37/C',
          '20/C',
          '41/D',
          '41/D',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Kimi-K2.6 (Think)',
        'cells': [
          '49/D',
          '17/C',
          '33/C',
          'Failed',
          'Failed'
        ],
        'unprompted': 0,
        'ide': 'Kimi Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4 Flash (max)',
        'cells': [
          'Failed',
          '19/C',
          '32/C',
          '48/D',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy3 Preview',
        'cells': [
          '42/D',
          '27/C',
          '34/C',
          'Skip',
          'Failed'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'MiniMax-M3',
        'cells': [
          'Skip',
          '19/C+',
          '51/D+',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Qwen3.6-Plus (Think)',
        'cells': [
          'Failed',
          '16/C',
          '43/D+',
          'Failed',
          'Failed'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Seed-2.0-Code (high)',
        'cells': [
          'Failed',
          '40/C',
          '39/C',
          'Failed',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'TRAE',
        'think': 1
      },
      {
        'model': 'MiMo-V2.5-Pro',
        'cells': [
          'Skip',
          'Failed',
          '42/C',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'MiniMax-M2.5',
        'cells': [
          'Failed',
          '29/D+',
          '57/D',
          'Failed',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      }
    ]
  },
  '2026-07': {
    'projects': [
      'MacOS App(C)',
      'Flutter(D)',
      'Web(E)',
      'Game(F)',
      'Rust App(G)',
      'Simple Model(H)',
      'iOS+Server(I)'
    ],
    'rows': [
      {
        'model': 'Fable 5 (high)',
        'cells': [
          'Pass',
          'Pass',
          'Pass',
          'Pass',
          'Pending',
          '2/A+',
          '3/A+'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-5.6 Sol (max)',
        'cells': [
          'Pass',
          'Pass',
          'Pass',
          'Pass',
          '15/B+',
          '4/A',
          '8/A'
        ],
        'unprompted': 1,
        'ide': 'Codex App',
        'think': 1
      },
      {
        'model': 'Opus 5 (max)',
        'cells': [
          'Pass',
          'Pass',
          '8/B+',
          'Pass',
          '15/B+',
          '4/A',
          '1/A+'
        ],
        'unprompted': 2,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Kimi-K3 (max)',
        'cells': [
          '7/A',
          'Pass',
          '12/B',
          '15/B',
          '18/B',
          '6/A',
          '5/A'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-5.5 (high)',
        'cells': [
          '7/A',
          '6/A',
          '2/A+',
          '12/A',
          '47/C',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Codex App',
        'think': 1
      },
      {
        'model': 'Opus 4.8 (high)',
        'cells': [
          'Pass',
          'Pass',
          '10/B+',
          '7/A',
          '20/B',
          '10/B',
          'Pending'
        ],
        'unprompted': 2,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Grok 4.5 (high)',
        'cells': [
          '12/B+',
          'Skip',
          '7/A',
          'Pending',
          'Pending',
          '16/B',
          '7/B+'
        ],
        'unprompted': 1,
        'ide': 'Grok Build',
        'think': 1
      },
      {
        'model': 'GLM-5.2 (max)',
        'cells': [
          '16/B',
          '6/A',
          '8/A',
          '8/A',
          '43/C',
          '14/B',
          '15/C+'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Opus 4.6',
        'cells': [
          '9/A',
          '11/A',
          '12/B+',
          '15/B',
          '66/C',
          'Skip',
          'Skip'
        ],
        'unprompted': 4,
        'ide': 'Claude Code',
        'think': 0
      },
      {
        'model': 'Sonnet 5 (high)',
        'cells': [
          'Pass',
          'Pass',
          '18/B',
          '14/B+',
          'Pending',
          '22/C',
          '16/C+'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy3 (high)',
        'cells': [
          '11/B',
          '12/B',
          '12/B',
          '13/B',
          'Failed',
          '10/B',
          '20/C+'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Gemini 3.5 Flash (high)',
        'cells': [
          '21/C',
          '15/B',
          '20/C',
          '17/B',
          'Skip',
          'Skip',
          'Pending'
        ],
        'unprompted': 3,
        'ide': 'Gemini CLI',
        'think': 1
      },
      {
        'model': 'DeepSeek V4 Pro (max)',
        'cells': [
          '16/C',
          '8/B',
          '21/C',
          '36/C',
          'Failed',
          '31/C',
          '28/C'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Qwen3.7-Max',
        'cells': [
          'Failed',
          '14/B',
          '17/C+',
          '46/D',
          'Skip',
          '26/C',
          'Pending'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Kimi-K2.7-Code',
        'cells': [
          '30/C',
          '18/C',
          '26/C',
          '55/D',
          'Skip',
          '30/C',
          'Pending'
        ],
        'unprompted': 0,
        'ide': 'Kimi Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4 Flash (max)',
        'cells': [
          'Failed',
          '19/C',
          '32/C',
          '48/D',
          'Skip',
          'Skip',
          'Pending'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'MiniMax-M3',
        'cells': [
          'Skip',
          '19/C+',
          '51/D+',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Qwen3.6-Plus (Think)',
        'cells': [
          'Failed',
          '16/C',
          '43/D+',
          'Failed',
          'Failed',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Seed-2.0-Code (high)',
        'cells': [
          'Failed',
          '40/C',
          '39/C',
          'Failed',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'TRAE',
        'think': 1
      },
      {
        'model': 'MiMo-V2.5-Pro',
        'cells': [
          'Skip',
          'Failed',
          '42/C',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      }
    ]
  },
  '2026-08': {
    'projects': [
      'MacOS App(C)',
      'Web(E)',
      'Game(F)',
      'Rust App(G)',
      'Simple Model(H)',
      'iOS+Server(I)',
      'Animation(J)',
      'Data Process(K)',
      'Metal(L)'
    ],
    'rows': [
      {
        'model': 'Fable 5 (high)',
        'cells': [
          'Pass',
          'Pass',
          'Pass',
          'Pending',
          '2/A+(90.52)',
          '3/A+(103.95)',
          '7/A(59.02)',
          'Pending',
          'Pending'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Opus 5 (max)',
        'cells': [
          'Pass',
          'Skip',
          'Pass',
          'Pending',
          '4/A(123.94)',
          '1/A+(122.57)',
          '12/B+(573.18)',
          '16/D(304.84)',
          '18/C(233.48)'
        ],
        'unprompted': 4,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-5.6 Sol (max)',
        'cells': [
          'Pass',
          'Pass',
          'Pass',
          '15/B+(683.21)',
          '4/A(63.86)',
          '8/A(26.97)',
          '23/B(97.98)',
          '8/B(770.41)',
          '13/C(125.51)'
        ],
        'unprompted': 3,
        'ide': 'Codex App',
        'think': 1
      },
      {
        'model': 'Kimi-K3 (max)',
        'cells': [
          '7/A(122.87)',
          '12/B(171.72)',
          '15/B(126.40)',
          '18/B(771.86)',
          '6/A(29.59)',
          '5/A(43.22)',
          '22/B(43.23)',
          '28/D+(383.49)',
          '25/D(193.42)'
        ],
        'unprompted': 2,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GLM-5.3 (max)',
        'cells': [
          'Skip',
          'Pass',
          'Pass',
          'Skip',
          '8/B+(11.48)',
          '7/A(25.25)',
          '20/C+(90.76)',
          '30/D(83.29)',
          '24/D(343.68)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Qwen3.8-Max (max)',
        'cells': [
          'Skip',
          'Skip',
          '8/B(293.87)',
          'Skip',
          '11/B(33.16)',
          '10/B(50.86)',
          '15/B(48.94)',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Gemini 3.7 Flash (high)',
        'cells': [
          'Skip',
          '12/B(38.76)',
          'Skip',
          'Skip',
          '14/B(9.38)',
          '8/B(16.84)',
          '14/B(14.28)',
          '34/D(28.93)',
          'Skip'
        ],
        'unprompted': 4,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'Grok 4.6 (high)',
        'cells': [
          'Skip',
          'Pass',
          'Skip',
          'Skip',
          '16/C+(17.67)',
          '7/B+(18.69)',
          '20/C+(23.19)',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Grok Build',
        'think': 1
      },
      {
        'model': 'GLM-5.3-Flash (max)',
        'cells': [
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          '9/B(2.11)',
          '13/B(3.31)',
          'Failed',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Grok 4.5 (high)',
        'cells': [
          '12/B+(55.98)',
          '7/A(91.51)',
          'Skip',
          'Skip',
          '16/B(23.12)',
          '7/B+(15.98)',
          'Failed',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Grok Build',
        'think': 1
      },
      {
        'model': 'GLM-5.2 (max)',
        'cells': [
          '16/B(58.92)',
          '8/A(79.17)',
          '8/A(51.98)',
          '43/C(266.62)',
          '14/B(10.75)',
          '15/C+(28.61)',
          '30/C(26.76)',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4 Pro 0813 (max)',
        'cells': [
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          '14/B(13.46)',
          '16/C(12.73)',
          'Failed',
          '16/B(18.64)',
          '27/D(69.58)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Muse Spark 1.2 (xhigh)',
        'cells': [
          'Skip',
          'Skip',
          '19/B(134.29)',
          'Skip',
          '26/C(15.82)',
          '11/B(17.76)',
          'Failed',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4 Flash 0731 (max)',
        'cells': [
          'Skip',
          '8/A(5.33)',
          '9/A(7.62)',
          '44/D+(12.41)',
          '17/B(7.38)',
          '24/D+(4.79)',
          'Failed',
          'Failed',
          'Skip'
        ],
        'unprompted': 2,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Sonnet 5 (high)',
        'cells': [
          'Skip',
          '18/B(192.63)',
          '14/B+(144.10)',
          'Skip',
          '22/C(154.97)',
          '16/C+(72.34)',
          'Failed',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy3 (high)',
        'cells': [
          '11/B(8.06)',
          '12/B(8.68)',
          '13/B(11.04)',
          'Failed',
          '10/B(2.01)',
          '20/C+(13.29)',
          'Failed',
          'Failed',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-5.6 Luna (max)',
        'cells': [
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          '27/C(3.84)',
          '21/C(4.90)',
          'Failed',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex',
        'think': 1
      },
      {
        'model': 'Gemini 3.5 Flash (high)',
        'cells': [
          '21/C',
          '20/C',
          '17/B',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 3,
        'ide': 'Gemini CLI',
        'think': 1
      },
      {
        'model': 'MiniMax-M3',
        'cells': [
          'Skip',
          '51/D+',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      }
    ]
  },
  '2026-09': {
    'projects': [
      'Simple Model(H)',
      'iOS+Server(I)',
      'Animation(J)',
      'Data Process(K)',
      'Metal(L)',
      'Science(M)'
    ],
    'rows': [
      {
        'model': 'Opus 5.5 (max)',
        'cells': [
          'Pass',
          'Pass',
          '4/A+(341.72)',
          'Perfect(211.83)',
          '6/A(290.08)',
          '2/A+(1365.55)'
        ],
        'unprompted': 5,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-6 Astra (max)',
        'cells': [
          '5/A+(41.53)',
          '3/A+(64.74)',
          '4/A+(75.84)',
          '5/A(61.32)',
          '8/B+(114.59)',
          '10/A(91.22)'
        ],
        'unprompted': 4,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'Fable 5 (high)',
        'cells': [
          '2/A+(90.52)',
          '3/A+(103.95)',
          '7/A(59.02)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Opus 5 (max)',
        'cells': [
          '4/A(123.94)',
          '1/A+(122.57)',
          '12/B+(573.18)',
          '16/D(304.84)',
          '18/C(233.48)',
          '15/B(990.08)'
        ],
        'unprompted': 4,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-6 Sol (max)',
        'cells': [
          'Pass',
          'Pass',
          '16/B(27.74)',
          '12/C(90.31)',
          'Skip',
          '14/B(42.82)'
        ],
        'unprompted': 1,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'GPT-5.6 Sol (max)',
        'cells': [
          '4/A(49.32)',
          '8/A(20.08)',
          '23/B(75.54)',
          '8/B(607.30)',
          '13/C(98.19)',
          'Skip'
        ],
        'unprompted': 3,
        'ide': 'Codex App',
        'think': 1
      },
      {
        'model': 'Kimi-K3 (max)',
        'cells': [
          '6/A(29.59)',
          '5/A(43.22)',
          '22/B(43.23)',
          '28/D+(383.49)',
          '25/D(193.42)',
          '26/C+(267.49)'
        ],
        'unprompted': 2,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Grok 4.7 (high)',
        'cells': [
          '8/B(53.87)',
          '3/A+(15.68)',
          '14/C+(32.91)',
          '12/C+(139.47)',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Grok Build',
        'think': 1
      },
      {
        'model': 'GLM-5.3 (max)',
        'cells': [
          '8/B+(11.48)',
          '7/A(25.25)',
          '20/C+(90.76)',
          '30/D(83.29)',
          '24/D(343.68)',
          'Failed'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Qwen3.8-Max-0902 (max)',
        'cells': [
          '8/B(28.26)',
          '7/A(109.76)',
          '21/C(102.71)',
          '13/D(211.18)',
          'Pending',
          '26/D(347.42)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Gemini 3.7 Flash (high)',
        'cells': [
          '14/B(9.38)',
          '8/B(16.84)',
          '14/B(14.28)',
          '34/D(28.93)',
          'Skip',
          'Skip'
        ],
        'unprompted': 4,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'MiMo-V2.6-Pro (high)',
        'cells': [
          '16/C(10.11)',
          '5/B+(1.55)',
          '14/B(7.23)',
          'Failed',
          'Skip',
          'Failed'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Grok 4.6 (high)',
        'cells': [
          '16/C+(17.67)',
          '7/B+(18.69)',
          '20/C+(23.19)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Grok Build',
        'think': 1
      },
      {
        'model': 'Seed-2.1-Pro 0915 (high)',
        'cells': [
          '11/B(20.89)',
          '5/A(50.68)',
          'Failed',
          '30/D(71.77)',
          'Pending',
          'Pending'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4.1 Flash (max)',
        'cells': [
          '12/B(2.79)',
          '7/B(2.92)',
          'Failed',
          '20/C(5.88)',
          'Pending',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GLM-5.3-Flash (max)',
        'cells': [
          '9/B(4.21)',
          '13/B(6.63)',
          'Failed',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4 Pro 0813 (max)',
        'cells': [
          '14/B(13.46)',
          '16/C(12.73)',
          'Failed',
          '16/B(18.64)',
          '27/D(69.58)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Muse Spark 1.2 (xhigh)',
        'cells': [
          '26/C(15.82)',
          '11/B(17.76)',
          'Failed',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4 Flash 0731 (max)',
        'cells': [
          '17/B(3.95)',
          '24/D+(2.72)',
          'Failed',
          'Failed',
          'Skip',
          'Skip'
        ],
        'unprompted': 2,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Sonnet 5 (high)',
        'cells': [
          '22/C(154.97)',
          '16/C+(72.34)',
          'Failed',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy3 (high)',
        'cells': [
          '10/B(2.01)',
          '20/C+(13.29)',
          'Failed',
          'Failed',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-5.6 Luna (max)',
        'cells': [
          '27/C(3.84)',
          '21/C(4.90)',
          'Failed',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex',
        'think': 1
      },
      {
        'model': 'MiniMax-M3',
        'cells': [
          '30/D(2.42)',
          '17/C+(8.28)',
          'Failed',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      }
    ]
  },
  '2026-10': {
    'projects': [
      'Simple Model(H)',
      'iOS+Server(I)',
      'Animation(J)',
      'Data Process(K)',
      'Metal(L)',
      'Science(M)',
      'Rust App(N)'
    ],
    'rows': [
      {
        'model': 'Opus 5.5 (max)',
        'cells': [
          'Pass',
          'Pass',
          '4/A+(341.72)',
          'Perfect(211.83)',
          '6/A(290.08)',
          '2/A+(1365.55)',
          'Pending'
        ],
        'unprompted': 5,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-6 Astra (max)',
        'cells': [
          '5/A+(41.53)',
          '3/A+(64.74)',
          '4/A+(75.84)',
          '5/A(61.32)',
          '8/B+(114.59)',
          '10/A(91.22)',
          'Skip'
        ],
        'unprompted': 4,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'GPT-6.1 Sol (max)',
        'cells': [
          'Pass',
          'Pass',
          '10/A(16.90)',
          '6/A(46.00)',
          'Pending',
          '9/A(18.70)',
          '16/B(70.74)'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'Fable 5 (high)',
        'cells': [
          '2/A+(90.52)',
          '3/A+(103.95)',
          '7/A(59.02)',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Gemini 4 Argon (high)',
        'cells': [
          '10/B(5.87)',
          'Skip',
          '11/B(8.46)',
          '5/A(20.88)',
          '13/C+(33.58)',
          'Pending',
          '13/B(24.52)'
        ],
        'unprompted': 0,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'DeepSeek V4.1 Flash 1017 (max)',
        'cells': [
          '10/B+(5.88)',
          'Skip',
          '17/B(10.77)',
          '4/A+(21.83)',
          '14/C+(12.01)',
          '13/B(6.21)',
          '12/B(12.32)'
        ],
        'unprompted': 2,
        'ide': 'DSH',
        'think': 1
      },
      {
        'model': 'Kimi-K3.1-Pro (max)',
        'cells': [
          '5/B+(12.60)',
          'Pass',
          '17/B(38.77)',
          '11/B(80.81)',
          '13/D+(110.89)',
          '16/B(25.80)',
          '23/C(221.21)'
        ],
        'unprompted': 1,
        'ide': 'Kimi Code',
        'think': 1
      },
      {
        'model': 'Kimi-K3 (max)',
        'cells': [
          '6/A(29.59)',
          '5/A(43.22)',
          '22/B(43.23)',
          '28/D+(383.49)',
          '25/D(193.42)',
          '26/C+(267.49)',
          'Failed'
        ],
        'unprompted': 2,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Grok 4.7 (high)',
        'cells': [
          '8/B(53.87)',
          '3/A+(15.68)',
          '14/C+(32.91)',
          '12/C+(139.47)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Grok Build',
        'think': 1
      },
      {
        'model': 'GLM-5.3 (max)',
        'cells': [
          '8/B+(11.48)',
          '7/A(25.25)',
          '20/C+(90.76)',
          '30/D(83.29)',
          '24/D(343.68)',
          'Failed',
          '34/C(252.10)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Qwen3.8-Max-0902 (max)',
        'cells': [
          '8/B(28.26)',
          '7/A(109.76)',
          '21/C(102.71)',
          '13/D(211.18)',
          'Skip',
          '26/D(347.42)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Gemini 3.7 Flash (high)',
        'cells': [
          '14/B(9.38)',
          '8/B(16.84)',
          '14/B(14.28)',
          '34/D(28.93)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 4,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'Hy4 preview (high)',
        'cells': [
          '12/B(4.23)',
          '5/B+(15.32)',
          '18/C+(37.80)',
          '20/D(33.23)',
          'Failed',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'MiMo-V2.6-Pro (high)',
        'cells': [
          '16/C(10.11)',
          '5/B+(1.55)',
          '14/B(7.23)',
          'Failed',
          'Skip',
          'Failed',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4.1 Flash (max)',
        'cells': [
          '12/B(2.79)',
          '7/B(2.92)',
          'Failed',
          '20/C(5.88)',
          'Skip',
          'Skip',
          '26/C(13.56)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Haiku 5.5 (xhigh)',
        'cells': [
          '14/B(9.36)',
          '1/A+(18.81)',
          'Failed',
          '28/D+(24.43)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Seed-2.1-Pro 0915 (high)',
        'cells': [
          '11/B(20.89)',
          '5/A(50.68)',
          'Failed',
          '30/D(71.77)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Step 5 Preview',
        'cells': [
          '8/B(31.46)',
          '11/B(44.80)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GLM-5.3-Flash (max)',
        'cells': [
          '9/B(4.21)',
          '13/B(6.63)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'MiniMax-M3.1-Flash (max)',
        'cells': [
          '15/C(3.84)',
          'Skip',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Failed'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Muse Spark 1.2 (xhigh)',
        'cells': [
          '26/C(15.82)',
          '11/B(17.76)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy3 (high)',
        'cells': [
          '10/B(2.01)',
          '20/C+(13.29)',
          'Failed',
          'Failed',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-5.6 Luna (max)',
        'cells': [
          '27/C(3.84)',
          '21/C(4.90)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex',
        'think': 1
      },
      {
        'model': 'MiniMax-M3',
        'cells': [
          '30/D(2.42)',
          '17/C+(8.28)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 1,
        'ide': 'Claude Code',
        'think': 1
      }
    ]
  },
  '2026-11': {
    'projects': [
      'Simple Model(H)',
      'Animation(J)',
      'Data Process(K)',
      'Metal(L)',
      'Science(M)',
      'Rust App(N)',
      'Debug(O)',
      'Layout(P)'
    ],
    'rows': [
      {
        'model': 'Opus 5.5 (max)',
        'cells': [
          'Pass',
          '4/A+($53.57)',
          'Perfect($33.44)',
          '6/A($46.49)',
          '2/A+($209.97)',
          'Skip',
          '6/A($29.23)',
          '18/B($142.89)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-6.2 Astra (max)',
        'cells': [
          'Pass',
          'Pass',
          'Pass',
          '8/B+($7.71)',
          '10/A($8.42)',
          'Skip',
          '8/B+($5.74)',
          '30/C+($5.77)'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'GPT-6 Astra (max)',
        'cells': [
          '5/A+($6.02)',
          '4/A+($10.99)',
          '5/A($8.89)',
          '8/B+($16.61)',
          '10/A($13.22)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'GPT-6.1 Sol (max)',
        'cells': [
          'Pass',
          '10/A($2.45)',
          '6/A($6.67)',
          'Skip',
          '9/A($2.71)',
          '16/B($10.25)',
          '12/B($2.31)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'Gemini 4 Hydrogen (high)',
        'cells': [
          '6/B+($0.89)',
          '10/B($1.23)',
          'Pass',
          'Skip',
          '10/B($1.23)',
          '13/B($2.38)',
          '13/B($3.44)',
          '36/C($1.13)'
        ],
        'unprompted': 0,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'Gemini 4 Argon (high)',
        'cells': [
          '10/B($0.85)',
          '11/B($1.23)',
          '5/A($3.03)',
          '13/C+($4.87)',
          'Skip',
          '13/B($3.55)',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'DeepSeek V4.1 Flash 1017 (max)',
        'cells': [
          '10/B+(5.88)',
          '17/B(10.77)',
          '4/A+(21.83)',
          '14/C+(12.01)',
          '13/B(6.21)',
          '12/B(12.32)',
          '19/D+(6.07)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'DSH',
        'think': 1
      },
      {
        'model': 'GLM-5.4 (max)',
        'cells': [
          '6/B+(72.76)',
          '14/B(222.77)',
          'Failed',
          'Skip',
          '22/B(309.51)',
          'Skip',
          '22/D(168.09)',
          '30/C+(144.04)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy4 (high)',
        'cells': [
          '10/B(11.21)',
          '14/B(21.38)',
          '3/A+(41.46)',
          '13/C(37.37)',
          '18/B(65.68)',
          '15/C+(88.78)',
          '18/C(31.23)',
          '58/D(25.48)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Kimi-K3.1-Pro (max)',
        'cells': [
          '5/B+(12.60)',
          '17/B(38.77)',
          '11/B(80.81)',
          '13/D+(110.89)',
          '16/B(25.80)',
          '23/C(221.21)',
          '26/D(213.92)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Kimi Code',
        'think': 1
      },
      {
        'model': 'Qwen4-Max(xhigh)',
        'cells': [
          '10/B(8.91)',
          '20/C(21.68)',
          '8/B(15.71)',
          'Skip',
          '19/C(23.31)',
          'Skip',
          '20/C(23.96)',
          '46/C(5.91)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Grok 4.7 (high)',
        'cells': [
          '8/B($7.81)',
          '14/C+($4.77)',
          '12/C+($20.21)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Grok Build',
        'think': 1
      },
      {
        'model': 'GLM-5.3 (max)',
        'cells': [
          '8/B+(11.48)',
          '20/C+(90.76)',
          '30/D(83.29)',
          '24/D(343.68)',
          'Failed',
          '34/C(252.10)',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Qwen3.8-Max-0902 (xhigh)',
        'cells': [
          '8/B(28.26)',
          '21/C(102.71)',
          '13/D(211.18)',
          'Skip',
          '26/D(347.42)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy4 preview (high)',
        'cells': [
          '12/B(4.23)',
          '18/C+(37.80)',
          '20/D(33.23)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'MiMo-V2.6-Pro (high)',
        'cells': [
          '16/C(10.11)',
          '14/B(7.23)',
          'Failed',
          'Skip',
          'Failed',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy4 flash (high)',
        'cells': [
          '8/B(0.37)',
          '22/C(0.94)',
          'Skip',
          'Skip',
          '21/C(2.18)',
          'Skip',
          'Failed',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Haiku 5.5 (xhigh)',
        'cells': [
          '14/B($1.22)',
          'Failed',
          '28/D+($2.78)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Seed-2.1-Pro 0915 (high)',
        'cells': [
          '11/B(20.89)',
          'Failed',
          '30/D(71.77)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'ERNIE-5.5-Flash-Preview (high)',
        'cells': [
          '8/B(6.91)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Step 5 Preview',
        'cells': [
          '8/B(31.46)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          '20/C(54.37)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GLM-5.3-Flash (max)',
        'cells': [
          '9/B(4.21)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'MiniMax-M3.1-Flash (max)',
        'cells': [
          '15/C(3.84)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Failed',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Muse Spark 1.2 (xhigh)',
        'cells': [
          '26/C($2.29)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-5.6 Luna (max)',
        'cells': [
          '27/C($0.55)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex',
        'think': 1
      }
    ]
  },
  '2026-12': {
    'projects': [
      'Simple Model(H)',
      'Animation(J)',
      'Data Process(K)',
      'Metal(L)',
      'Science(M)',
      'Rust App(N)',
      'Debug(O)',
      'Layout(P)',
      'Optimization(Q)',
      'Rebuild(R)'
    ],
    'rows': [
      {
        'model': 'Opus 5.5 (max)',
        'cells': [
          'Pass',
          '4/A+($53.57)',
          'Perfect($33.44)',
          '6/A($46.49)',
          '2/A+($209.97)',
          'Skip',
          '6/A($29.23)',
          '18/B($142.89)',
          'Pending',
          'Pending'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-6.3 Astra (high)',
        'cells': [
          'Pass',
          'Perfect($5.40)',
          'Pass',
          'Skip',
          '8/A($6.55)',
          '2/A+($5.83)',
          '8/B+($7.24)',
          '12/B($4.35)',
          'B($4.70)',
          '9/A($3.44)'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'GPT-6.2 Astra (max)',
        'cells': [
          'Pass',
          'Pass',
          'Pass',
          '8/B+($7.71)',
          '10/A($8.42)',
          'Skip',
          '8/B+($5.74)',
          '30/C+($5.77)',
          'B+($14.64)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'Gemini 4 Neon (xhigh)',
        'cells': [
          '4/A($1.96)',
          '6/A+($2.81)',
          'Pass',
          'Pending',
          '8/B+($4.56)',
          'Pending',
          '10/B+($3.32)',
          '32/C+($3.30)',
          'Perfect($11.69)',
          'Pending'
        ],
        'unprompted': 0,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'GPT-6 Astra (max)',
        'cells': [
          '5/A+($6.02)',
          '4/A+($10.99)',
          '5/A($8.89)',
          '8/B+($16.61)',
          '10/A($13.22)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'GPT-6.1 Sol (max)',
        'cells': [
          'Pass',
          '10/A($2.45)',
          '6/A($6.67)',
          'Skip',
          '9/A($2.71)',
          '16/B($10.25)',
          '12/B($2.31)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'Gemini Helium (xhigh)',
        'cells': [
          '6/B+($1.14)',
          '13/B($0.92)',
          'Skip',
          'Skip',
          '11/B($1.39)',
          'Skip',
          '10/B+($1.42)',
          '26/C+($1.55)',
          'Perfect($2.42)',
          '20/B($1.98)'
        ],
        'unprompted': 0,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'Kimi-K3.2-Flash (max)',
        'cells': [
          '4/A(5.37)',
          '6/A+(18.25)',
          '8/B+(8.41)',
          'Skip',
          '9/A(15.31)',
          'Skip',
          '10/B+(5.93)',
          '28/C(24.69)',
          'A(7.60)',
          '34/C(11.96)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Gemini 4 Hydrogen (high)',
        'cells': [
          '6/B+($0.89)',
          '10/B($1.23)',
          'Pass',
          'Skip',
          '10/B($1.23)',
          '13/B($2.38)',
          '13/B($3.44)',
          '36/C($1.13)',
          'B($2.09)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'DeepSeek V4.1 Flash 1214 (max)',
        'cells': [
          '7/B+(12.39)',
          '7/A(13.86)',
          'Pass',
          '6/A(6.89)',
          '9/B+(9.04)',
          '10/B(11.66)',
          '12/C(1.49)',
          '34/C(9.9)',
          'C(1.20)',
          '32/D(4.57)'
        ],
        'unprompted': 0,
        'ide': 'DSH',
        'think': 1
      },
      {
        'model': 'MiniMax-M4 (max)',
        'cells': [
          '4/A(16.99)',
          '7/A(56.79)',
          '6/B+(32.45)',
          'Timeout(132.23)',
          '7/A(68.01)',
          '18/B(53.43)',
          '22/C(16.79)',
          '24/C+(49.44)',
          'C(17.97)',
          '34/C(296.49)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'DeepSeek V4.1 Flash 1017 (max)',
        'cells': [
          '10/B+(5.88)',
          '17/B(10.77)',
          '4/A+(21.83)',
          '14/C+(12.01)',
          '13/B(6.21)',
          '12/B(12.32)',
          '19/D+(6.07)',
          'Skip',
          'C(2.53)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'DSH',
        'think': 1
      },
      {
        'model': 'Hy4 (high)',
        'cells': [
          '10/B(11.21)',
          '14/B(21.38)',
          '3/A+(41.46)',
          '13/C(37.37)',
          '18/B(65.68)',
          '15/C+(88.78)',
          '18/C(31.23)',
          '58/D(25.48)',
          'C+(25.06)',
          '44/D(6.55)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GLM-5.4 (max)',
        'cells': [
          '6/B+(72.76)',
          '14/B(222.77)',
          'Failed',
          'Skip',
          '22/B(309.51)',
          'Skip',
          '22/D(168.09)',
          '30/C+(144.04)',
          'C(69.62)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Kimi-K3.1-Pro (max)',
        'cells': [
          '5/B+(12.60)',
          '17/B(38.77)',
          '11/B(80.81)',
          '13/D+(110.89)',
          '16/B(25.80)',
          '23/C(221.21)',
          '26/D(213.92)',
          'Skip',
          'D(54.30)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Kimi Code',
        'think': 1
      },
      {
        'model': 'Qwen4-Max(xhigh)',
        'cells': [
          '10/B(8.91)',
          '20/C(21.68)',
          '8/B(15.71)',
          'Skip',
          '19/C(23.31)',
          'Skip',
          '20/C(23.96)',
          '46/C(5.91)',
          'D(11.07)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Grok 4.7 (high)',
        'cells': [
          '8/B($7.81)',
          '14/C+($4.77)',
          '12/C+($20.21)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Grok Build',
        'think': 1
      },
      {
        'model': 'Hy4.1 flash (high)',
        'cells': [
          '6/B+(0.38)',
          '20/C(0.74)',
          'Skip',
          'Skip',
          '18/C+(1.06)',
          'Skip',
          '26/D(1.27)',
          'Skip',
          'C(2.16)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GLM-5.3 (max)',
        'cells': [
          '8/B+(11.48)',
          '20/C+(90.76)',
          '30/D(83.29)',
          '24/D(343.68)',
          'Failed',
          '34/C(252.10)',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Qwen3.8-Max-0902 (xhigh)',
        'cells': [
          '8/B(28.26)',
          '21/C(102.71)',
          '13/D(211.18)',
          'Skip',
          '26/D(347.42)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'MiMo-V2.6-Pro (high)',
        'cells': [
          '16/C(10.11)',
          '14/B(7.23)',
          'Failed',
          'Skip',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Step 5 (max)',
        'cells': [
          '8/B(13.22)',
          '23/C(43.71)',
          '15/C(144.87)',
          'Skip',
          '20/C(39.81)',
          'Skip',
          'Failed',
          'Skip',
          'D(30.59)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Mistral 5 Flash (max)',
        'cells': [
          '14/B($1.17)',
          '23/C($1.76)',
          'Skip',
          'Skip',
          '24/C($1.18)',
          'Skip',
          '22/D($3.56)',
          'Skip',
          'D($1.62)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Coze-2.2-turbo (max)',
        'cells': [
          '10/B(6.58)',
          '26/C(10.21)',
          'Skip',
          'Skip',
          '19/C(64.64)',
          'Skip',
          '26/D(22.25)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy4 flash (high)',
        'cells': [
          '8/B(0.37)',
          '22/C(0.94)',
          'Skip',
          'Skip',
          '21/C(2.18)',
          'Skip',
          'Failed',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Muse Ember 1.1 (max)',
        'cells': [
          '12/B($0.06)',
          '26/C($0.09)',
          'Skip',
          'Skip',
          '22/C($0.10)',
          'Skip',
          '26/D($0.15)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Seed-2.2-Turbo (max)',
        'cells': [
          '12/B(3.66)',
          '31/D(9.79)',
          'Skip',
          'Skip',
          '27/D(5.03)',
          'Skip',
          '26/D(13.00)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Haiku 5.5 (xhigh)',
        'cells': [
          '14/B($1.22)',
          'Failed',
          '28/D+($2.78)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Seed-2.1-Pro 0915 (high)',
        'cells': [
          '11/B(20.89)',
          'Failed',
          '30/D(71.77)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'ERNIE-5.5-Flash-Preview (high)',
        'cells': [
          '8/B(6.91)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GLM-5.3-Flash (max)',
        'cells': [
          '9/B(4.21)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'MiniMax-M3.1-Flash (max)',
        'cells': [
          '15/C(3.84)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      }
    ]
  },
  '2027-01': {
    'projects': [
      'Simple Model(H)',
      'Animation(J)',
      'Data Process(K)',
      'Metal(L)',
      'Science(M)',
      'Rust App(N)',
      'Debug(O)',
      'Layout(P)',
      'Optimization(Q)',
      'Rebuild(R)'
    ],
    'rows': [
      {
        'model': 'Opus 5.5 (max)',
        'cells': [
          'Pass',
          '4/A+($53.57)',
          'Perfect($33.44)',
          '6/A($46.49)',
          '2/A+($209.97)',
          'Skip',
          '6/A($29.23)',
          '18/B($142.89)',
          'Pending',
          'Pending'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GPT-6.3 Astra (high)',
        'cells': [
          'Pass',
          'Perfect($5.40)',
          'Pass',
          'Skip',
          '8/A($6.55)',
          '2/A+($5.83)',
          '8/B+($7.24)',
          '12/B($4.35)',
          'B($4.70)',
          '9/A($3.44)'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'GPT-6.2 Astra (max)',
        'cells': [
          'Pass',
          'Pass',
          'Pass',
          '8/B+($7.71)',
          '10/A($8.42)',
          'Skip',
          '8/B+($5.74)',
          '30/C+($5.77)',
          'B+($14.64)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'Gemini 4 Neon (xhigh)',
        'cells': [
          '4/A($1.96)',
          '6/A+($2.81)',
          'Pass',
          'Pending',
          '8/B+($4.56)',
          'Pending',
          '10/B+($3.32)',
          '32/C+($3.30)',
          'Perfect($11.69)',
          'Pending'
        ],
        'unprompted': 0,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'GPT-6 Astra (max)',
        'cells': [
          '5/A+($6.02)',
          '4/A+($10.99)',
          '5/A($8.89)',
          '8/B+($16.61)',
          '10/A($13.22)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'GPT-6.1 Sol (max)',
        'cells': [
          'Pass',
          '10/A($2.45)',
          '6/A($6.67)',
          'Skip',
          '9/A($2.71)',
          '16/B($10.25)',
          '12/B($2.31)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Codex CLI',
        'think': 1
      },
      {
        'model': 'Gemini Helium (xhigh)',
        'cells': [
          '6/B+($1.14)',
          '13/B($0.92)',
          'Skip',
          'Skip',
          '11/B($1.39)',
          'Skip',
          '10/B+($1.42)',
          '26/C+($1.55)',
          'Perfect($2.42)',
          '20/B($1.98)'
        ],
        'unprompted': 0,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'Kimi-K3.2-Flash (max)',
        'cells': [
          '4/A(5.37)',
          '6/A+(18.25)',
          '8/B+(8.41)',
          'Skip',
          '9/A(15.31)',
          'Skip',
          '10/B+(5.93)',
          '28/C(24.69)',
          'A(7.60)',
          '34/C(11.96)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Gemini 4 Hydrogen (high)',
        'cells': [
          '6/B+($0.89)',
          '10/B($1.23)',
          'Pass',
          'Skip',
          '10/B($1.23)',
          '13/B($2.38)',
          '13/B($3.44)',
          '36/C($1.13)',
          'B($2.09)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'OpenCode CLI',
        'think': 1
      },
      {
        'model': 'DeepSeek V4.1 Flash 1214 (max)',
        'cells': [
          '7/B+(12.39)',
          '7/A(13.86)',
          'Pass',
          '6/A(6.89)',
          '9/B+(9.04)',
          '10/B(11.66)',
          '12/C(1.49)',
          '34/C(9.9)',
          'C(1.20)',
          '32/D(4.57)'
        ],
        'unprompted': 0,
        'ide': 'DSH',
        'think': 1
      },
      {
        'model': 'MiniMax-M4 (max)',
        'cells': [
          '4/A(16.99)',
          '7/A(56.79)',
          '6/B+(32.45)',
          'Timeout(132.23)',
          '7/A(68.01)',
          '18/B(53.43)',
          '22/C(16.79)',
          '24/C+(49.44)',
          'C(17.97)',
          '34/C(296.49)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Hy4 (high)',
        'cells': [
          '10/B(11.21)',
          '14/B(21.38)',
          '3/A+(41.46)',
          '13/C(37.37)',
          '18/B(65.68)',
          '15/C+(88.78)',
          '18/C(31.23)',
          '58/D(25.48)',
          'C+(25.06)',
          '44/D(6.55)'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'GLM-5.4 (max)',
        'cells': [
          '6/B+(72.76)',
          '14/B(222.77)',
          'Failed',
          'Skip',
          '22/B(309.51)',
          'Skip',
          '22/D(168.09)',
          '30/C+(144.04)',
          'C(69.62)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Kimi-K3.1-Pro (max)',
        'cells': [
          '5/B+(12.60)',
          '17/B(38.77)',
          '11/B(80.81)',
          '13/D+(110.89)',
          '16/B(25.80)',
          '23/C(221.21)',
          '26/D(213.92)',
          'Skip',
          'D(54.30)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Kimi Code',
        'think': 1
      },
      {
        'model': 'Qwen4-Max(xhigh)',
        'cells': [
          '10/B(8.91)',
          '20/C(21.68)',
          '8/B(15.71)',
          'Skip',
          '19/C(23.31)',
          'Skip',
          '20/C(23.96)',
          '46/C(5.91)',
          'D(11.07)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Grok 4.7 (high)',
        'cells': [
          '8/B($7.81)',
          '14/C+($4.77)',
          '12/C+($20.21)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Grok Build',
        'think': 1
      },
      {
        'model': 'Hy4.1 flash (high)',
        'cells': [
          '6/B+(0.38)',
          '20/C(0.74)',
          'Skip',
          'Skip',
          '18/C+(1.06)',
          'Skip',
          '26/D(1.27)',
          'Skip',
          'C(2.16)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'MiMo-V2.6-Pro (high)',
        'cells': [
          '16/C(10.11)',
          '14/B(7.23)',
          'Failed',
          'Skip',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Step 5 (max)',
        'cells': [
          '8/B(13.22)',
          '23/C(43.71)',
          '15/C(144.87)',
          'Skip',
          '20/C(39.81)',
          'Skip',
          'Failed',
          'Skip',
          'D(30.59)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Mistral 5 Flash (max)',
        'cells': [
          '14/B($1.17)',
          '23/C($1.76)',
          'Skip',
          'Skip',
          '24/C($1.18)',
          'Skip',
          '22/D($3.56)',
          'Skip',
          'D($1.62)',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Coze-2.2-turbo (max)',
        'cells': [
          '10/B(6.58)',
          '26/C(10.21)',
          'Skip',
          'Skip',
          '19/C(64.64)',
          'Skip',
          '26/D(22.25)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Muse Ember 1.1 (max)',
        'cells': [
          '12/B($0.06)',
          '26/C($0.09)',
          'Skip',
          'Skip',
          '22/C($0.10)',
          'Skip',
          '26/D($0.15)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Seed-2.2-Turbo (max)',
        'cells': [
          '12/B(3.66)',
          '31/D(9.79)',
          'Skip',
          'Skip',
          '27/D(5.03)',
          'Skip',
          '26/D(13.00)',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'Haiku 5.5 (xhigh)',
        'cells': [
          '14/B($1.22)',
          'Failed',
          '28/D+($2.78)',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      },
      {
        'model': 'ERNIE-5.5-Flash-Preview (high)',
        'cells': [
          '8/B(6.91)',
          'Failed',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip',
          'Skip'
        ],
        'unprompted': 0,
        'ide': 'Claude Code',
        'think': 1
      }
    ]
  }
}
};
