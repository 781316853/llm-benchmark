// 厂商新模型发布时钟(由 scripts/lib/release-clock.js 生成)
// 汇总各数据源中的模型发布日期(ModelDial releaseDate / Terminal-Bench / datalearner / APEX-1 /
//   AutomationBench / Agents' Last Exam / BenchCAD 的 date 字段,以及厂商官方发布监听),
//   按 canonical 厂商取最近一次发布;同日按来源优先级 官方发布 > ModelDial > 基准榜单 > 长尾展示榜。
// 用途:总览页「厂商新模型发布倒计时」;天数由前端按本机日期计算。
// 字段:vendors[]={vendor=厂商, date=发布日期, model=canonical 模型名, src=数据来源}。
window.RELEASES = {
  'updated': '2027-01-02',
  'refreshedAt': '2027-01-02 14:54',
  'sources': [
    'Official',
    'ModelDial',
    'Terminal-Bench',
    'datalearner',
    'APEX-1',
    'AutomationBench',
    'Agents\' Last Exam'
  ],
  'stats': {
    'vendors': 27,
    'datedEntries': 506,
    'latestDate': '2026-12-30'
  },
  'vendors': [
    {
      'vendor': 'Alibaba',
      'date': '2026-12-30',
      'model': 'Qwen-Image-3.5',
      'src': 'Official'
    },
    {
      'vendor': 'China Telecom',
      'date': '2026-12-30',
      'model': 'Xing4.1-Flash',
      'src': 'datalearner'
    },
    {
      'vendor': 'inclusionAI',
      'date': '2026-12-30',
      'model': 'LLaDA3.0-Air-Preview',
      'src': 'Terminal-Bench'
    },
    {
      'vendor': 'Tencent',
      'date': '2026-12-25',
      'model': 'Hy4.1 Flash',
      'src': 'ModelDial'
    },
    {
      'vendor': 'Moonshot',
      'date': '2026-12-22',
      'model': 'Kimi K3.2 Flash',
      'src': 'ModelDial'
    },
    {
      'vendor': 'NVIDIA',
      'date': '2026-12-22',
      'model': 'NVIDIA Nemotron-Labs-Dory2.0-4B',
      'src': 'Terminal-Bench'
    },
    {
      'vendor': 'Anthropic',
      'date': '2026-12-21',
      'model': 'Claude Opus 5.6',
      'src': 'ModelDial'
    },
    {
      'vendor': 'Meituan',
      'date': '2026-12-19',
      'model': 'LongCat-2.6-Flash-Preview',
      'src': 'ModelDial'
    },
    {
      'vendor': 'Google',
      'date': '2026-12-18',
      'model': 'Gemini 4 Helium',
      'src': 'ModelDial'
    },
    {
      'vendor': 'Meta',
      'date': '2026-12-18',
      'model': 'Muse Glimmer 1.5',
      'src': 'ModelDial'
    },
    {
      'vendor': 'Mistral',
      'date': '2026-12-17',
      'model': 'Mistral 5 Flash',
      'src': 'ModelDial'
    },
    {
      'vendor': 'DeepSeek',
      'date': '2026-12-14',
      'model': 'DeepSeek V4.1 Flash 1214',
      'src': 'ModelDial'
    },
    {
      'vendor': 'SenseTime',
      'date': '2026-12-14',
      'model': 'SenseNova 6.9 Flash',
      'src': 'ModelDial'
    },
    {
      'vendor': 'OpenAI',
      'date': '2026-12-11',
      'model': 'GPT 6.3 Astra',
      'src': 'ModelDial'
    },
    {
      'vendor': 'MiniMax',
      'date': '2026-12-03',
      'model': 'MiniMax M4',
      'src': 'Official'
    },
    {
      'vendor': 'StepFun',
      'date': '2026-12-01',
      'model': 'Step 5',
      'src': 'ModelDial'
    },
    {
      'vendor': 'Cognition',
      'date': '2026-11-25',
      'model': 'SWE-2.1',
      'src': 'ModelDial'
    },
    {
      'vendor': 'zAI',
      'date': '2026-11-23',
      'model': 'GLM-5.4',
      'src': 'ModelDial'
    },
    {
      'vendor': 'Microsoft',
      'date': '2026-11-17',
      'model': 'MAI Code 2',
      'src': 'Terminal-Bench'
    },
    {
      'vendor': 'Baidu',
      'date': '2026-11-11',
      'model': 'ERNIE 5.5 Flash Preview',
      'src': 'ModelDial'
    },
    {
      'vendor': 'Thinking Machines',
      'date': '2026-11-05',
      'model': 'Inkling 2 Small',
      'src': 'Terminal-Bench'
    },
    {
      'vendor': 'Inception',
      'date': '2026-10-19',
      'model': 'Mercury 3',
      'src': 'Terminal-Bench'
    },
    {
      'vendor': 'Reflection AI',
      'date': '2026-10-05',
      'model': 'Beam',
      'src': 'Terminal-Bench'
    },
    {
      'vendor': 'Xiaomi',
      'date': '2026-09-22',
      'model': 'MiMo-V2.6-Pro',
      'src': 'ModelDial'
    },
    {
      'vendor': 'xAI',
      'date': '2026-09-21',
      'model': 'Grok 4.7',
      'src': 'ModelDial'
    },
    {
      'vendor': 'ByteDance',
      'date': '2026-09-15',
      'model': 'Seed 2.1 Pro',
      'src': 'ModelDial'
    },
    {
      'vendor': 'Shanghai AI Lab',
      'date': '2026-09-09',
      'model': 'Intern-S2-397B',
      'src': 'Terminal-Bench'
    }
  ]
};
