// 数据源:BenchLeader 全站补充(T3 第三方聚合/镜像,抓取于 2026-12-28)
// 来源:https://www.benchleader.com/zh/benchmarks
// 字段:boards[]=每张 BenchLeader 榜单 -> { target=站内主数据源 id, id=BenchLeader slug, url, dataDate,
//   rows:[{model, modelId, developer, effort, score(%,Elo 等源站原始值), extras, configs}] }
//   其中 rows 为模型级最优档位(同模型多档位取最高分);前端按 target 只补主渠道缺失模型,
//   已有模型分数一律不覆盖,补充条目逐行标 src=benchleader。
// 用途:「权威基准测试」页与总览补充缺失模型;BenchLeader 为 T3 聚合/镜像,不改变主渠道口径。
window.BENCHLEADER_SUPP = {
  'source': 'BenchLeader 补充',
  'url': 'https://www.benchleader.com/zh/benchmarks',
  'updated': '2026-12-28',
  'refreshedAt': '2026-12-28 22:40',
  'stats': {
    'boards': 26,
    'models': 638
  },
  'boards': [
    {
      'target': 'deepswe',
      'id': 'deepswe',
      'url': 'https://www.benchleader.com/zh/benchmarks/deepswe',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'DeepSeek V4 Pro 0424',
          'modelId': 'deepseek-v4-pro-0424',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 62.83,
          'extras': {
            'Index': '60.7'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.1 Pro',
          'modelId': 'gemini-3-1-pro',
          'developer': 'Google',
          'effort': 'high',
          'score': 11.73,
          'extras': {
            'Index': '63.2'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'frontiercode',
      'id': 'frontiercode_2',
      'url': 'https://www.benchleader.com/zh/benchmarks/frontiercode_2',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 19.65,
          'extras': {
            'Index': '56.8'
          },
          'configs': 3
        }
      ]
    },
    {
      'target': 'frontiercode_v11',
      'id': 'frontiercode',
      'url': 'https://www.benchleader.com/zh/benchmarks/frontiercode',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 39.43,
          'extras': {
            'Index': '56.8'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K2.7 Code',
          'modelId': 'kimi-k2-7-code',
          'developer': 'Moonshot AI',
          'effort': 'default',
          'score': 30.06,
          'extras': {
            'Index': '56.1'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Pro 0424',
          'modelId': 'deepseek-v4-pro-0424',
          'developer': 'DeepSeek',
          'effort': 'none',
          'score': 17.64,
          'extras': {
            'Index': '–'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'cursorbench',
      'id': 'cursorbench',
      'url': 'https://www.benchleader.com/zh/benchmarks/cursorbench',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Gemini 4 Neon',
          'modelId': 'gemini-4-neon',
          'developer': 'Google',
          'effort': 'xhigh',
          'score': 65.4,
          'extras': {
            'Index': '78.4'
          },
          'configs': 4
        },
        {
          'model': 'Gemini 4 Carbon',
          'modelId': 'gemini-4-carbon',
          'developer': 'Google',
          'effort': 'high',
          'score': 61.5,
          'extras': {
            'Index': '77.2'
          },
          'configs': 3
        },
        {
          'model': 'Gemini 4 Hydrogen',
          'modelId': 'gemini-4-hydrogen',
          'developer': 'Google',
          'effort': 'xhigh',
          'score': 61.4,
          'extras': {
            'Index': '72.6'
          },
          'configs': 4
        },
        {
          'model': 'Gemini 4 Argon',
          'modelId': 'gemini-4-argon',
          'developer': 'Google',
          'effort': 'high',
          'score': 56.5,
          'extras': {
            'Index': '71.2'
          },
          'configs': 3
        }
      ]
    },
    {
      'target': 'designarena',
      'id': 'designarena_code',
      'url': 'https://www.benchleader.com/zh/benchmarks/designarena_code',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1341,
          'extras': {
            'Index': '–',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1309,
          'extras': {
            'Index': '56.4',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3 Pro',
          'modelId': 'gemini-3-pro',
          'developer': 'Google',
          'effort': 'default',
          'score': 1286,
          'extras': {
            'Index': '61.0',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Pro 0424',
          'modelId': 'deepseek-v4-pro-0424',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 1283,
          'extras': {
            'Index': '53.6',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.1 Pro',
          'modelId': 'gemini-3-1-pro',
          'developer': 'Google',
          'effort': 'default',
          'score': 1274,
          'extras': {
            'Index': '61.6',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.20',
          'modelId': 'grok-4-20',
          'developer': 'SpaceXSI',
          'effort': 'thinking',
          'score': 1264,
          'extras': {
            'Index': '58.7',
            'Published': '2026-12-28'
          },
          'configs': 2
        },
        {
          'model': 'DeepSeek V4 Flash 0420',
          'modelId': 'deepseek-v4-flash-0420',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 1248,
          'extras': {
            'Index': '55.2',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3 Flash',
          'modelId': 'gemini-3-flash',
          'developer': 'Google',
          'effort': 'default',
          'score': 1231,
          'extras': {
            'Index': '60.9',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Solar Mini 4.5',
          'modelId': 'solar-mini-4-5',
          'developer': 'Upstage',
          'effort': 'default',
          'score': 1231,
          'extras': {
            'Index': '–',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.5 Plus',
          'modelId': 'qwen3-5-plus',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 1210,
          'extras': {
            'Index': '–',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3.5 Super VL 120B A12B',
          'modelId': 'nemotron-3-5-super-vl-120b-a12b',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 1186,
          'extras': {
            'Index': '–',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 3',
          'modelId': 'mistral-large-3',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1184,
          'extras': {
            'Index': '42.4',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Medium 3.1',
          'modelId': 'mistral-medium-3-1',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1161,
          'extras': {
            'Index': '45.5',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K2 0905',
          'modelId': 'kimi-k2-0905',
          'developer': 'Moonshot AI',
          'effort': 'default',
          'score': 1139,
          'extras': {
            'Index': '48.3',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K2 Turbo',
          'modelId': 'kimi-k2-turbo',
          'developer': 'Moonshot AI',
          'effort': 'default',
          'score': 1125,
          'extras': {
            'Index': '–',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Medium 3',
          'modelId': 'mistral-medium-3',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1111,
          'extras': {
            'Index': '39.3',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Ministral 3 14B',
          'modelId': 'ministral-3-14b',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1106,
          'extras': {
            'Index': '34.1',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Ministral 3 8B',
          'modelId': 'ministral-3-8b',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1094,
          'extras': {
            'Index': '32.3',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Magistral Medium 1.2',
          'modelId': 'magistral-medium-2509',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1075,
          'extras': {
            'Index': '39.9',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Ministral 3 3B',
          'modelId': 'ministral-3-3b',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1051,
          'extras': {
            'Index': '29.2',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Magistral Small 1.2',
          'modelId': 'magistral-small-1-2',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1027,
          'extras': {
            'Index': '35.0',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Llama Nemotron Ultra 253B',
          'modelId': 'nemotron-ultra-253b',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 970,
          'extras': {
            'Index': '41.5',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 2.1',
          'modelId': 'mistral-large-2-1',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 904,
          'extras': {
            'Index': '35.5',
            'Published': '2026-12-28'
          },
          'configs': 1
        },
        {
          'model': 'Codestral 2501',
          'modelId': 'codestral-2501',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 875,
          'extras': {
            'Index': '–',
            'Published': '2026-12-28'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'vals_codemigration',
      'id': 'vals_code_migration',
      'url': 'https://www.benchleader.com/zh/benchmarks/vals_code_migration',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 30.56,
          'extras': {
            'Index': '56.8',
            'Cost per task': '$$24.52',
            'Published': '2026-10-29'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Pro 0424',
          'modelId': 'deepseek-v4-pro-0424',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 26.2,
          'extras': {
            'Index': '60.7',
            'Cost per task': '$$1.07',
            'Published': '2026-10-29'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.1 Pro',
          'modelId': 'gemini-3-1-pro',
          'developer': 'Google',
          'effort': 'high',
          'score': 17.31,
          'extras': {
            'Index': '63.2',
            'Cost per task': '$$1.61',
            'Published': '2026-10-29'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.4 nano',
          'modelId': 'gpt-5-4-nano',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 14.47,
          'extras': {
            'Index': '48.9',
            'Cost per task': '$$0.416',
            'Published': '2026-10-29'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3 Flash',
          'modelId': 'gemini-3-flash',
          'developer': 'Google',
          'effort': 'high',
          'score': 6.39,
          'extras': {
            'Index': '58.1',
            'Cost per task': '$$0.340',
            'Published': '2026-10-29'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3.5 Lightning',
          'modelId': 'nemotron-3-5-lightning',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 2.95,
          'extras': {
            'Index': '40.0',
            'Cost per task': '$$0.267',
            'Published': '2026-10-29'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.20',
          'modelId': 'grok-4-20',
          'developer': 'SpaceXSI',
          'effort': 'thinking',
          'score': 0.31,
          'extras': {
            'Index': '58.7',
            'Cost per task': '$$0.289',
            'Published': '2026-10-29'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'vals_vibe_code',
      'id': 'vals_vibe_code_111',
      'url': 'https://www.benchleader.com/zh/benchmarks/vals_vibe_code_111',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 63.74,
          'extras': {
            'Index': '53.3',
            'Cost per task': '$$11.72',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Muse Glimmer 1.5',
          'modelId': 'muse-glimmer-1-5',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 61.09,
          'extras': {
            'Index': '57.9',
            'Cost per task': '$$0.199',
            'Published': '2026-12-22'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'vals_index',
      'id': 'vals_index',
      'url': 'https://www.benchleader.com/zh/benchmarks/vals_index',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Muse Glimmer 1.5',
          'modelId': 'muse-glimmer-1-5',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 56.78,
          'extras': {
            'Index': '57.9',
            'Cost per task': '$$0.713',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 54.58,
          'extras': {
            'Index': '53.3',
            'Cost per task': '$$3.71',
            'Published': '2026-12-22'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'vals_finance_agent',
      'id': 'vals_finance_agent_21',
      'url': 'https://www.benchleader.com/zh/benchmarks/vals_finance_agent_21',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Muse Glimmer 1.5',
          'modelId': 'muse-glimmer-1-5',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 63.29,
          'extras': {
            'Index': '57.9',
            'Cost per task': '$$0.176',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 61.72,
          'extras': {
            'Index': '53.3',
            'Cost per task': '$$0.353',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 61.38,
          'extras': {
            'Index': '56.8',
            'Cost per task': '$$0.522',
            'Published': '2026-12-22'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'vals_finance_index',
      'id': 'vals_finance_index',
      'url': 'https://www.benchleader.com/zh/benchmarks/vals_finance_index',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Muse Glimmer 1.5',
          'modelId': 'muse-glimmer-1-5',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 57.15,
          'extras': {
            'Index': '57.9',
            'Cost per task': '$$0.291',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 56.98,
          'extras': {
            'Index': '53.3',
            'Cost per task': '$$0.563',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 56.9,
          'extras': {
            'Index': '56.8',
            'Cost per task': '$$1.46',
            'Published': '2026-12-22'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'vals_emb',
      'id': 'vals_emb_11',
      'url': 'https://www.benchleader.com/zh/benchmarks/vals_emb_11',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Muse Glimmer 1.5',
          'modelId': 'muse-glimmer-1-5',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 69.36,
          'extras': {
            'Index': '57.9',
            'Cost per task': '$$0.553',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 68.97,
          'extras': {
            'Index': '56.8',
            'Cost per task': '$$2.47',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 68.67,
          'extras': {
            'Index': '53.3',
            'Cost per task': '$$0.833',
            'Published': '2026-12-22'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'vals_tax_agent',
      'id': 'vals_tax_agent',
      'url': 'https://www.benchleader.com/zh/benchmarks/vals_tax_agent',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 30.67,
          'extras': {
            'Index': '53.3',
            'Cost per task': '$$0.503',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 30.39,
          'extras': {
            'Index': '56.8',
            'Cost per task': '$$1.39',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Muse Glimmer 1.5',
          'modelId': 'muse-glimmer-1-5',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 27.76,
          'extras': {
            'Index': '57.9',
            'Cost per task': '$$0.142',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Pro 0424',
          'modelId': 'deepseek-v4-pro-0424',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 25.17,
          'extras': {
            'Index': '60.7',
            'Cost per task': '$$0.719',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3 Flash',
          'modelId': 'gemini-3-flash',
          'developer': 'Google',
          'effort': 'high',
          'score': 11.84,
          'extras': {
            'Index': '58.1',
            'Cost per task': '$$0.101',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.1 Pro',
          'modelId': 'gemini-3-1-pro',
          'developer': 'Google',
          'effort': 'high',
          'score': 9.3,
          'extras': {
            'Index': '63.2',
            'Cost per task': '$$0.302',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.20',
          'modelId': 'grok-4-20',
          'developer': 'SpaceXSI',
          'effort': 'thinking',
          'score': 6.95,
          'extras': {
            'Index': '58.7',
            'Cost per task': '$$0.119',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.4 nano',
          'modelId': 'gpt-5-4-nano',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 4.97,
          'extras': {
            'Index': '48.9',
            'Cost per task': '$$0.070',
            'Published': '2026-12-22'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3.5 Lightning',
          'modelId': 'nemotron-3-5-lightning',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 2.59,
          'extras': {
            'Index': '40.0',
            'Cost per task': '$$0.031',
            'Published': '2026-12-22'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'programbench',
      'id': 'vals_programbench',
      'url': 'https://www.benchleader.com/zh/benchmarks/vals_programbench',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Claude Opus 5.6',
          'modelId': 'claude-opus-5-6',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 22,
          'extras': {
            'Index': '85.0',
            'Cost per task': '$$31.83',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6.3 Astra',
          'modelId': 'gpt-6-3-astra',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 18.5,
          'extras': {
            'Index': '80.8',
            'Cost per task': '$$32.78',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Claude Sonnet 5.6',
          'modelId': 'claude-sonnet-5-6',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 17,
          'extras': {
            'Index': '80.5',
            'Cost per task': '$$22.27',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Claude Sonnet 5.5',
          'modelId': 'claude-sonnet-5-5',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 6.5,
          'extras': {
            'Index': '73.1',
            'Cost per task': '$$22.62',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6.1 Sol',
          'modelId': 'gpt-6-1-sol',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 3,
          'extras': {
            'Index': '71.8',
            'Cost per task': '$$2.87',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Claude Haiku 5.5',
          'modelId': 'claude-haiku-5-5',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 2.5,
          'extras': {
            'Index': '62.9',
            'Cost per task': '$$6.83',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6 Sol',
          'modelId': 'gpt-6-sol',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 2,
          'extras': {
            'Index': '67.7',
            'Cost per task': '$$11.67',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Claude Fable 5',
          'modelId': 'claude-fable-5',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 2,
          'extras': {
            'Index': '67.7',
            'Cost per task': '$$75.68',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'MiniMax M4',
          'modelId': 'minimax-m4',
          'developer': 'MiniMax',
          'effort': 'max',
          'score': 1.5,
          'extras': {
            'Index': '66.3',
            'Cost per task': '$$4.03',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.8 Flash',
          'modelId': 'gemini-3-8-flash',
          'developer': 'Google',
          'effort': 'high',
          'score': 1,
          'extras': {
            'Index': '64.9',
            'Cost per task': '$$10.93',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.6',
          'modelId': 'grok-4-6',
          'developer': 'SpaceXSI',
          'effort': 'high',
          'score': 1,
          'extras': {
            'Index': '63.0',
            'Cost per task': '$$16.76',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.6 Terra',
          'modelId': 'gpt-5-6-terra',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 0.5,
          'extras': {
            'Index': '64.8',
            'Cost per task': '$$5.38',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.7',
          'modelId': 'grok-4-7',
          'developer': 'SpaceXSI',
          'effort': 'xhigh',
          'score': 0.5,
          'extras': {
            'Index': '60.7',
            'Cost per task': '$$46.49',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Inkling Small',
          'modelId': 'inkling-small',
          'developer': 'Thinking Machines',
          'effort': 'default',
          'score': 0.5,
          'extras': {
            'Index': '53.9',
            'Cost per task': '$$0.479',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Inkling 2 Mini',
          'modelId': 'inkling-2-mini',
          'developer': 'Thinking Machines',
          'effort': 'default',
          'score': 0.5,
          'extras': {
            'Index': '50.7',
            'Cost per task': '$$9.15',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.6 Luna',
          'modelId': 'gpt-5-6-luna',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 0,
          'extras': {
            'Index': '61.5',
            'Cost per task': '$$0.943',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.5',
          'modelId': 'grok-4-5',
          'developer': 'SpaceXSI',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '61.2',
            'Cost per task': '$$4.12',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Pro 0424',
          'modelId': 'deepseek-v4-pro-0424',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 0,
          'extras': {
            'Index': '60.7',
            'Cost per task': '–',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Claude Sonnet 5',
          'modelId': 'claude-sonnet-5',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 0,
          'extras': {
            'Index': '59.3',
            'Cost per task': '$$24.36',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Flash',
          'modelId': 'deepseek-v4-flash',
          'developer': 'DeepSeek',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '59.3',
            'Cost per task': '$$1.29',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Pro',
          'modelId': 'deepseek-v4-pro',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 0,
          'extras': {
            'Index': '59.1',
            'Cost per task': '$$3.41',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.6 Plus',
          'modelId': 'qwen3-6-plus',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '59.1',
            'Cost per task': '–',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.3',
          'modelId': 'grok-4-3',
          'developer': 'SpaceXSI',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '57.9',
            'Cost per task': '$$0.356',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K2.6',
          'modelId': 'kimi-k2-6',
          'developer': 'Moonshot AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '57.4',
            'Cost per task': '–',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GLM-5.1',
          'modelId': 'glm-5-1',
          'developer': 'Zhipu AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '57.1',
            'Cost per task': '–',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.8 27B',
          'modelId': 'qwen3-8-27b',
          'developer': 'Alibaba',
          'effort': 'xhigh',
          'score': 0,
          'extras': {
            'Index': '56.5',
            'Cost per task': '$$17.99',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K2.7 Code',
          'modelId': 'kimi-k2-7-code',
          'developer': 'Moonshot AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '56.1',
            'Cost per task': '$$3.19',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'MiniMax M2.7',
          'modelId': 'minimax-m2-7',
          'developer': 'MiniMax',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '55.5',
            'Cost per task': '–',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.5 Flash-Lite',
          'modelId': 'gemini-3-5-flash-lite',
          'developer': 'Google',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '52.1',
            'Cost per task': '$$0.337',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Inkling',
          'modelId': 'inkling',
          'developer': 'Thinking Machines',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '52.1',
            'Cost per task': '$$4.14',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.1 Flash-Lite',
          'modelId': 'gemini-3-1-flash-lite',
          'developer': 'Google',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '51.8',
            'Cost per task': '$$0.064',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3.5 Lightning',
          'modelId': 'nemotron-3-5-lightning',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '40.0',
            'Cost per task': '$$0.217',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Laguna M.1',
          'modelId': 'laguna-m-1',
          'developer': 'Poolside',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '36.1',
            'Cost per task': '–',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Laguna XS.2',
          'modelId': 'laguna-xs-2',
          'developer': 'Poolside',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '34.7',
            'Cost per task': '–',
            'Published': '2026-12-21'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'hle_diamond',
      'id': 'scale_hle_diamond',
      'url': 'https://www.benchleader.com/zh/benchmarks/scale_hle_diamond',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 12.3,
          'extras': {
            'Index': '56.8',
            'Published': '2026-11-30',
            'Contamination': '–'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'gpqa_diamond',
      'id': 'gpqa_diamond',
      'url': 'https://www.benchleader.com/zh/benchmarks/gpqa_diamond',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'GPT-6.3 Astra',
          'modelId': 'gpt-6-3-astra',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 96.53,
          'extras': {
            'Index': '80.8',
            'Published': '2026-12-11'
          },
          'configs': 1
        },
        {
          'model': 'GPT-Ada',
          'modelId': 'gpt-ada',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 96.4,
          'extras': {
            'Index': '75.0',
            'Published': '2026-12-01'
          },
          'configs': 1
        },
        {
          'model': 'Qwen4 Max',
          'modelId': 'qwen4',
          'developer': 'Alibaba',
          'effort': 'xhigh',
          'score': 94,
          'extras': {
            'Index': '66.3',
            'Published': '2026-11-20'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.5 Pre Release',
          'modelId': 'gpt-5-5-pre-release',
          'developer': 'OpenAI',
          'effort': 'xhigh',
          'score': 94,
          'extras': {
            'Index': '–',
            'Published': '2026-04-24'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.5 Pro Pre Release',
          'modelId': 'gpt-5-5-pro-pre-release',
          'developer': 'OpenAI',
          'effort': 'xhigh',
          'score': 93.92,
          'extras': {
            'Index': '–',
            'Published': '2026-04-24'
          },
          'configs': 1
        },
        {
          'model': 'Claude Fable 5.2',
          'modelId': 'claude-fable-5-2',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 93.88,
          'extras': {
            'Index': '77.0',
            'Published': '2026-11-06'
          },
          'configs': 1
        },
        {
          'model': 'Gemini Helium',
          'modelId': 'gemini-helium',
          'developer': 'Google',
          'effort': 'xhigh',
          'score': 93.62,
          'extras': {
            'Index': '75.2',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Mistral 5 Flash',
          'modelId': 'mistral-5-flash',
          'developer': 'Mistral AI',
          'effort': 'max',
          'score': 93.62,
          'extras': {
            'Index': '62.7',
            'Published': '2026-12-18'
          },
          'configs': 1
        },
        {
          'model': 'Doubao Seed Evolving',
          'modelId': 'doubao-seed-evolving',
          'developer': 'ByteDance',
          'effort': 'high',
          'score': 93.12,
          'extras': {
            'Index': '–',
            'Published': '2026-11-02'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.7',
          'modelId': 'grok-4-7',
          'developer': 'SpaceXSI',
          'effort': 'xhigh',
          'score': 92.74,
          'extras': {
            'Index': '60.7',
            'Published': '2026-09-22'
          },
          'configs': 1
        },
        {
          'model': 'Muse Ember 1.1',
          'modelId': 'muse-ember-1-1',
          'developer': 'Meta',
          'effort': 'max',
          'score': 92.3,
          'extras': {
            'Index': '61.9',
            'Published': '2026-12-10'
          },
          'configs': 1
        },
        {
          'model': 'Ergo 1.0',
          'modelId': 'ergo-1-0',
          'developer': 'Amazon',
          'effort': 'default',
          'score': 91.54,
          'extras': {
            'Index': '60.0',
            'Published': '2026-12-02'
          },
          'configs': 1
        },
        {
          'model': 'Mistral 5 Nano',
          'modelId': 'mistral-5-nano',
          'developer': 'Mistral AI',
          'effort': 'max',
          'score': 91.41,
          'extras': {
            'Index': '58.9',
            'Published': '2026-12-18'
          },
          'configs': 1
        },
        {
          'model': 'GLM-5.3',
          'modelId': 'glm-5-3',
          'developer': 'Zhipu AI',
          'effort': 'max',
          'score': 90.91,
          'extras': {
            'Index': '61.6',
            'Published': '2026-08-24'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Pro 0424',
          'modelId': 'deepseek-v4-pro-0424',
          'developer': 'DeepSeek',
          'effort': 'high',
          'score': 90.91,
          'extras': {
            'Index': '59.6',
            'Published': '2026-08-06'
          },
          'configs': 3
        },
        {
          'model': 'Claude Opus 5.5',
          'modelId': 'claude-opus-5-5',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 90.59,
          'extras': {
            'Index': '77.3',
            'Published': '2026-09-22'
          },
          'configs': 1
        },
        {
          'model': 'GLM-5.4',
          'modelId': 'glm-5-4',
          'developer': 'Zhipu AI',
          'effort': 'max',
          'score': 90.53,
          'extras': {
            'Index': '62.9',
            'Published': '2026-12-03'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6 Luna',
          'modelId': 'gpt-6-luna',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 90.47,
          'extras': {
            'Index': '59.0',
            'Published': '2026-09-22'
          },
          'configs': 1
        },
        {
          'model': 'Muse Glimmer 1.5',
          'modelId': 'muse-glimmer-1-5',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 90.28,
          'extras': {
            'Index': '57.9',
            'Published': '2026-12-19'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 90.15,
          'extras': {
            'Index': '53.3',
            'Published': '2026-11-02'
          },
          'configs': 1
        },
        {
          'model': 'Claude Haiku 5.5',
          'modelId': 'claude-haiku-5-5',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 89.65,
          'extras': {
            'Index': '62.9',
            'Published': '2026-10-09'
          },
          'configs': 1
        },
        {
          'model': 'Seed 2.1 Turbo',
          'modelId': 'seed-2-1-turbo',
          'developer': 'ByteDance',
          'effort': 'high',
          'score': 89.58,
          'extras': {
            'Index': '–',
            'Published': '2026-10-30'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3 Flash',
          'modelId': 'gemini-3-flash',
          'developer': 'Google',
          'effort': 'high',
          'score': 89.39,
          'extras': {
            'Index': '58.1',
            'Published': '2026-08-06'
          },
          'configs': 2
        },
        {
          'model': 'Seed2.1 Pro',
          'modelId': 'seed2-1-pro',
          'developer': 'ByteDance',
          'effort': 'high',
          'score': 89.33,
          'extras': {
            'Index': '–',
            'Published': '2026-10-28'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.3',
          'modelId': 'grok-4-3',
          'developer': 'SpaceXSI',
          'effort': 'high',
          'score': 88.83,
          'extras': {
            'Index': '57.9',
            'Published': '2026-06-17'
          },
          'configs': 1
        },
        {
          'model': 'Dola Seed 2.0 Pro',
          'modelId': 'dola-seed-2-0-pro',
          'developer': 'ByteDance',
          'effort': 'high',
          'score': 88.19,
          'extras': {
            'Index': '–',
            'Published': '2026-10-28'
          },
          'configs': 1
        },
        {
          'model': 'Doubao Seed 2.0 Lite 260428',
          'modelId': 'doubao-seed-2-0-lite-260428',
          'developer': 'ByteDance',
          'effort': 'high',
          'score': 88.13,
          'extras': {
            'Index': '–',
            'Published': '2026-10-28'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 88.07,
          'extras': {
            'Index': '56.8',
            'Published': '2026-10-12'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K2.7 Code',
          'modelId': 'kimi-k2-7-code',
          'developer': 'Moonshot AI',
          'effort': 'default',
          'score': 87.88,
          'extras': {
            'Index': '56.1',
            'Published': '2026-08-07'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.6 Max',
          'modelId': 'qwen3-6-max',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 87.37,
          'extras': {
            'Index': '62.9',
            'Published': '2026-08-07'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.5 Plus',
          'modelId': 'qwen3-5-plus',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 84.85,
          'extras': {
            'Index': '–',
            'Published': '2026-08-07'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K2 Thinking Turbo',
          'modelId': 'kimi-k2-thinking-turbo',
          'developer': 'Moonshot AI',
          'effort': 'default',
          'score': 84.22,
          'extras': {
            'Index': '54.4',
            'Published': '2025-11-11'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 2.5 Pro Preview 0325',
          'modelId': 'gemini-2-5-pro-0325',
          'developer': 'Google',
          'effort': 'default',
          'score': 83.84,
          'extras': {
            'Index': '55.6',
            'Published': '2025-03-31'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.5-35B-A3B',
          'modelId': 'qwen3-5-35b-a3b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 83.46,
          'extras': {
            'Index': '49.1',
            'Published': '2026-08-28'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3.6 Flash',
          'modelId': 'qwen3-6-flash',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 83.33,
          'extras': {
            'Index': '42.9',
            'Published': '2026-08-07'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.5 Instant',
          'modelId': 'gpt-5-5-instant',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 82.51,
          'extras': {
            'Index': '59.6',
            'Published': '2026-08-02'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.5 Flash',
          'modelId': 'qwen3-5-flash',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 82.32,
          'extras': {
            'Index': '50.7',
            'Published': '2026-08-07'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.7 Flash',
          'modelId': 'qwen3-7-flash',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 82.32,
          'extras': {
            'Index': '–',
            'Published': '2026-08-07'
          },
          'configs': 2
        },
        {
          'model': 'Seed 1.8',
          'modelId': 'seed-1-8',
          'developer': 'ByteDance',
          'effort': 'high',
          'score': 81.06,
          'extras': {
            'Index': '–',
            'Published': '2026-11-09'
          },
          'configs': 1
        },
        {
          'model': 'Claude 3.7 Sonnet',
          'modelId': 'claude-3-7-sonnet',
          'developer': 'Anthropic',
          'effort': 'thinking',
          'score': 79.73,
          'extras': {
            'Index': '47.5',
            'Published': '2025-05-26'
          },
          'configs': 2
        },
        {
          'model': 'o4-mini',
          'modelId': 'o4-mini',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 79.61,
          'extras': {
            'Index': '50.4',
            'Published': '2025-04-16'
          },
          'configs': 3
        },
        {
          'model': 'Seed 1.6',
          'modelId': 'seed-1-6',
          'developer': 'ByteDance',
          'effort': 'default',
          'score': 77.59,
          'extras': {
            'Index': '–',
            'Published': '2026-10-30'
          },
          'configs': 1
        },
        {
          'model': 'o3-mini',
          'modelId': 'o3-mini',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 77.02,
          'extras': {
            'Index': '45.7',
            'Published': '2025-02-13'
          },
          'configs': 3
        },
        {
          'model': 'o1',
          'modelId': 'o1',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 76.77,
          'extras': {
            'Index': '46.9',
            'Published': '2025-02-13'
          },
          'configs': 3
        },
        {
          'model': 'Flint',
          'modelId': 'flint',
          'developer': 'Recursive',
          'effort': 'default',
          'score': 73.99,
          'extras': {
            'Index': '–',
            'Published': '2026-12-03'
          },
          'configs': 1
        },
        {
          'model': 'Seed-OSS-36B-Instruct',
          'modelId': 'seed-oss-36b',
          'developer': 'ByteDance',
          'effort': 'default',
          'score': 71.53,
          'extras': {
            'Index': '44.5',
            'Published': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 30B A3B Thinking 2507',
          'modelId': 'qwen3-30b-a3b-thinking-2507',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 70.08,
          'extras': {
            'Index': '41.5',
            'Published': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 2.5 Pro Preview 0506',
          'modelId': 'gemini-2-5-pro-0506',
          'developer': 'Google',
          'effort': 'default',
          'score': 66.67,
          'extras': {
            'Index': '55.5',
            'Published': '2025-06-03'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 2.0 Pro',
          'modelId': 'gemini-2-0-pro',
          'developer': 'Google',
          'effort': 'default',
          'score': 65.66,
          'extras': {
            'Index': '40.3',
            'Published': '2025-02-07'
          },
          'configs': 1
        },
        {
          'model': 'QwQ Plus',
          'modelId': 'qwq-plus',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 65.4,
          'extras': {
            'Index': '–',
            'Published': '2025-04-11'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 2.0 Flash',
          'modelId': 'gemini-2-0-flash',
          'developer': 'Google',
          'effort': 'default',
          'score': 64.14,
          'extras': {
            'Index': '39.2',
            'Published': '2025-02-06'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek-R1-Distill-Qwen-32B',
          'modelId': 'deepseek-r1-distill-qwen-32b',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 64.14,
          'extras': {
            'Index': '–',
            'Published': '2026-08-28'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 14B',
          'modelId': 'qwen3-14b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 63.76,
          'extras': {
            'Index': '–',
            'Published': '2026-08-28'
          },
          'configs': 2
        },
        {
          'model': 'o1-mini',
          'modelId': 'o1-mini',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 62.37,
          'extras': {
            'Index': '–',
            'Published': '2025-02-13'
          },
          'configs': 2
        },
        {
          'model': 'Mistral Medium 3',
          'modelId': 'mistral-medium-3',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 59.53,
          'extras': {
            'Index': '39.3',
            'Published': '2025-05-07'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 1.5 Pro 002',
          'modelId': 'gemini-1-5-pro-002',
          'developer': 'Google',
          'effort': 'default',
          'score': 57.23,
          'extras': {
            'Index': '38.9',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 2.0 Flash Thinking 0121',
          'modelId': 'gemini-2-0-flash-thinking-0121',
          'developer': 'Google',
          'effort': 'default',
          'score': 57.07,
          'extras': {
            'Index': '37.1',
            'Published': '2025-02-06'
          },
          'configs': 1
        },
        {
          'model': 'Qwen2.5-Max',
          'modelId': 'qwen2-5-max',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 56.12,
          'extras': {
            'Index': '41.8',
            'Published': '2025-04-01'
          },
          'configs': 1
        },
        {
          'model': 'Phi-4',
          'modelId': 'phi-4',
          'developer': 'Microsoft',
          'effort': 'default',
          'score': 56.06,
          'extras': {
            'Index': '33.2',
            'Published': '2025-01-31'
          },
          'configs': 1
        },
        {
          'model': 'Magistral Small',
          'modelId': 'magistral-small',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 56.06,
          'extras': {
            'Index': '30.0',
            'Published': '2026-08-06'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 30B A3B Instruct 2507',
          'modelId': 'qwen3-30b-a3b-2507',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 55.62,
          'extras': {
            'Index': '42.3',
            'Published': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'Claude 3.5 Sonnet 0620',
          'modelId': 'claude-3-5-sonnet-0620',
          'developer': 'Anthropic',
          'effort': 'default',
          'score': 54.04,
          'extras': {
            'Index': '42.5',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 4B',
          'modelId': 'qwen3-4b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 52.34,
          'extras': {
            'Index': '–',
            'Published': '2026-08-28'
          },
          'configs': 2
        },
        {
          'model': 'Llama 4 Scout',
          'modelId': 'llama-4-scout',
          'developer': 'Meta',
          'effort': 'default',
          'score': 51.83,
          'extras': {
            'Index': '33.3',
            'Published': '2025-04-08'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 2.1',
          'modelId': 'mistral-large-2-1',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 51.33,
          'extras': {
            'Index': '35.5',
            'Published': '2025-02-25'
          },
          'configs': 1
        },
        {
          'model': 'o1-preview',
          'modelId': 'o1-0912',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 50.32,
          'extras': {
            'Index': '43.4',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4o 0806',
          'modelId': 'gpt-4o-0806',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 49.21,
          'extras': {
            'Index': '36.8',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 2',
          'modelId': 'mistral-large-2',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 49.02,
          'extras': {
            'Index': '33.1',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Qwen-Plus',
          'modelId': 'qwen-plus',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 48.11,
          'extras': {
            'Index': '42.2',
            'Published': '2025-04-07'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4o 1120',
          'modelId': 'gpt-4o-1120',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 47.89,
          'extras': {
            'Index': '35.7',
            'Published': '2025-02-05'
          },
          'configs': 1
        },
        {
          'model': 'Magistral Small 1.2',
          'modelId': 'magistral-small-1-2',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 47.6,
          'extras': {
            'Index': '35.0',
            'Published': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Small 3.1',
          'modelId': 'mistral-small-3-1',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 47.47,
          'extras': {
            'Index': '33.2',
            'Published': '2025-03-18'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.3 70B',
          'modelId': 'llama-3-3-70b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 47.44,
          'extras': {
            'Index': '33.7',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 1.5 Flash 002',
          'modelId': 'gemini-1-5-flash-002',
          'developer': 'Google',
          'effort': 'default',
          'score': 47.32,
          'extras': {
            'Index': '33.8',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Small 3',
          'modelId': 'mistral-small-3',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 47.29,
          'extras': {
            'Index': '33.5',
            'Published': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'Claude 3 Opus',
          'modelId': 'claude-3-opus',
          'developer': 'Anthropic',
          'effort': 'default',
          'score': 47.16,
          'extras': {
            'Index': '34.1',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4 Turbo',
          'modelId': 'gpt-4-turbo',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 46.59,
          'extras': {
            'Index': '38.1',
            'Published': '2025-02-27'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.1 Tulu 3 70B DPO',
          'modelId': 'llama-3-1-tulu-3-70b-dpo',
          'developer': 'Ai2',
          'effort': 'default',
          'score': 46.28,
          'extras': {
            'Index': '–',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Qwen2.5 32B Instruct',
          'modelId': 'qwen2-5-32b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 46.09,
          'extras': {
            'Index': '–',
            'Published': '2025-01-30'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 1.5 Pro 001',
          'modelId': 'gemini-1-5-pro-001',
          'developer': 'Google',
          'effort': 'default',
          'score': 45.86,
          'extras': {
            'Index': '38.6',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3-4B-Instruct-2507',
          'modelId': 'qwen3-4b-2507',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 45.83,
          'extras': {
            'Index': '32.1',
            'Published': '2026-08-28'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek-R1-Distill-Qwen-14B',
          'modelId': 'deepseek-r1-distill-qwen-14b',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 44.7,
          'extras': {
            'Index': '29.5',
            'Published': '2025-03-10'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.1 70B',
          'modelId': 'llama-3-1-70b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 44.19,
          'extras': {
            'Index': '32.5',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'WizardLM-2 8x22B',
          'modelId': 'wizardlm-2-8x22b',
          'developer': 'Microsoft',
          'effort': 'default',
          'score': 43.43,
          'extras': {
            'Index': '–',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4 Turbo Preview 1106',
          'modelId': 'gpt-4-1106',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 42.36,
          'extras': {
            'Index': '38.6',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4 Turbo Preview 0125',
          'modelId': 'gpt-4-0125',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 42.27,
          'extras': {
            'Index': '38.1',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Qwen Turbo',
          'modelId': 'qwen-turbo',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 41.79,
          'extras': {
            'Index': '–',
            'Published': '2025-04-07'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.2 90B Vision',
          'modelId': 'llama-3-2-90b-vision',
          'developer': 'Meta',
          'effort': 'default',
          'score': 41.04,
          'extras': {
            'Index': '24.4',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Qwen2-72B',
          'modelId': 'qwen2-72b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 40.78,
          'extras': {
            'Index': '33.0',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Claude 3 Sonnet',
          'modelId': 'claude-3-sonnet',
          'developer': 'Anthropic',
          'effort': 'default',
          'score': 40.59,
          'extras': {
            'Index': '30.5',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3 70B',
          'modelId': 'llama-3-70b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 40.56,
          'extras': {
            'Index': '32.1',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 1.5 Flash 001',
          'modelId': 'gemini-1-5-flash-001',
          'developer': 'Google',
          'effort': 'default',
          'score': 40.37,
          'extras': {
            'Index': '28.0',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 24.02',
          'modelId': 'mistral-large-2402',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 38.76,
          'extras': {
            'Index': '32.0',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3-1.7B',
          'modelId': 'qwen3-1-7b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 38.01,
          'extras': {
            'Index': '–',
            'Published': '2026-08-28'
          },
          'configs': 2
        },
        {
          'model': 'Hermes 2 Theta Llama-3 70B',
          'modelId': 'hermes-2-theta-llama-3-70b',
          'developer': 'Nous Research',
          'effort': 'default',
          'score': 37.47,
          'extras': {
            'Index': '–',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 2 27B',
          'modelId': 'gemma-2-27b',
          'developer': 'Google',
          'effort': 'default',
          'score': 36.49,
          'extras': {
            'Index': '33.1',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Claude 3 Haiku',
          'modelId': 'claude-3-haiku',
          'developer': 'Anthropic',
          'effort': 'default',
          'score': 36.3,
          'extras': {
            'Index': '29.0',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4',
          'modelId': 'gpt-4',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 35.73,
          'extras': {
            'Index': '34.8',
            'Published': '2025-10-23'
          },
          'configs': 1
        },
        {
          'model': 'Qwen2.5 7B Instruct',
          'modelId': 'qwen2-5-7b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 35.48,
          'extras': {
            'Index': '27.5',
            'Published': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'Claude 2',
          'modelId': 'claude-2',
          'developer': 'Anthropic',
          'effort': 'default',
          'score': 34.66,
          'extras': {
            'Index': '–',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Mixtral 8x22B Instruct',
          'modelId': 'mixtral-8x22b',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 34.06,
          'extras': {
            'Index': '25.2',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 1.0 Pro 001',
          'modelId': 'gemini-1-0-pro-001',
          'developer': 'Google',
          'effort': 'default',
          'score': 33.96,
          'extras': {
            'Index': '–',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Eurus-2-7B-PRIME',
          'modelId': 'eurus-2-7b-prime',
          'developer': 'Tsinghua University',
          'effort': 'default',
          'score': 33.9,
          'extras': {
            'Index': '–',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek-R1-Distill-Qwen-1.5B',
          'modelId': 'deepseek-r1-distill-qwen-1-5b',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 33.59,
          'extras': {
            'Index': '–',
            'Published': '2026-08-28'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 1.5 Flash-8B',
          'modelId': 'gemini-1-5-flash-8b',
          'developer': 'Google',
          'effort': 'default',
          'score': 32.95,
          'extras': {
            'Index': '30.5',
            'Published': '2025-03-12'
          },
          'configs': 1
        },
        {
          'model': 'Claude 2.1',
          'modelId': 'claude-2-1',
          'developer': 'Anthropic',
          'effort': 'default',
          'score': 32.95,
          'extras': {
            'Index': '–',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'DBRX Instruct',
          'modelId': 'dbrx-instruct',
          'developer': 'Databricks',
          'effort': 'default',
          'score': 32.89,
          'extras': {
            'Index': '27.4',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Yi-1.5-34B',
          'modelId': 'yi-1-5-34b',
          'developer': '01.AI',
          'effort': 'default',
          'score': 31.98,
          'extras': {
            'Index': '28.7',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Qwen1.5-32B',
          'modelId': 'qwen1-5-32b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 30.74,
          'extras': {
            'Index': '29.4',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4 0613',
          'modelId': 'gpt-4-0613',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 30.65,
          'extras': {
            'Index': '31.4',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Mixtral 8x7B',
          'modelId': 'mixtral-8x7b',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 30.59,
          'extras': {
            'Index': '19.3',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Nemo',
          'modelId': 'mistral-nemo',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 29.89,
          'extras': {
            'Index': '–',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Qwen1.5-72B',
          'modelId': 'qwen1-5-72b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 28.82,
          'extras': {
            'Index': '30.8',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.0 Micro',
          'modelId': 'granite-4-0-micro',
          'developer': 'IBM',
          'effort': 'default',
          'score': 28.28,
          'extras': {
            'Index': '24.1',
            'Published': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'GPT-3.5 Turbo 1106',
          'modelId': 'gpt-3-5-turbo-1106',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 28.03,
          'extras': {
            'Index': '27.9',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Phi-3 Medium 14B',
          'modelId': 'phi-3-medium',
          'developer': 'Microsoft',
          'effort': 'default',
          'score': 27.59,
          'extras': {
            'Index': '26.8',
            'Published': '2025-01-31'
          },
          'configs': 1
        },
        {
          'model': 'GPT-3.5 Turbo 0125',
          'modelId': 'gpt-3-5-turbo-0125',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 27.18,
          'extras': {
            'Index': '26.5',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Ministral 8B',
          'modelId': 'ministral-8b',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 27.15,
          'extras': {
            'Index': '26.3',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.1 8B',
          'modelId': 'llama-3-1-8b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 26.96,
          'extras': {
            'Index': '23.3',
            'Published': '2026-08-27'
          },
          'configs': 1
        },
        {
          'model': 'Llama 2 70B',
          'modelId': 'llama-2-70b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 26.33,
          'extras': {
            'Index': '21.9',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3 8B',
          'modelId': 'llama-3-8b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 26.07,
          'extras': {
            'Index': '26.6',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Ministral 3B',
          'modelId': 'ministral-3b',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 25.25,
          'extras': {
            'Index': '–',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek LLM 67B',
          'modelId': 'deepseek-llm-67b',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 24.62,
          'extras': {
            'Index': '23.7',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.0 Nano 1B',
          'modelId': 'granite-4-0-nano-1b',
          'developer': 'IBM',
          'effort': 'default',
          'score': 23.99,
          'extras': {
            'Index': '20.4',
            'Published': '2026-08-28'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.2 1B Instruct',
          'modelId': 'llama-3-2-1b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 23.93,
          'extras': {
            'Index': '19.4',
            'Published': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 3 4B',
          'modelId': 'gemma-3-4b',
          'developer': 'Google',
          'effort': 'default',
          'score': 23.23,
          'extras': {
            'Index': '26.8',
            'Published': '2026-08-28'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 3 1B',
          'modelId': 'gemma-3-1b',
          'developer': 'Google',
          'effort': 'default',
          'score': 19.95,
          'extras': {
            'Index': '17.1',
            'Published': '2026-08-28'
          },
          'configs': 1
        },
        {
          'model': 'Mistral 7B v0.3',
          'modelId': 'mistral-7b-v0-3',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 15.18,
          'extras': {
            'Index': '7.6',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Yi-34B',
          'modelId': 'yi-34b',
          'developer': '01.AI',
          'effort': 'default',
          'score': 14.74,
          'extras': {
            'Index': '22.2',
            'Published': '2025-01-27'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.0 350M',
          'modelId': 'granite-4-0-350m',
          'developer': 'IBM',
          'effort': 'default',
          'score': 11.24,
          'extras': {
            'Index': '16.4',
            'Published': '2026-08-28'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek-R1-0528-Qwen3-8B',
          'modelId': 'deepseek-r1-0528-qwen3-8b',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 9.28,
          'extras': {
            'Index': '23.5',
            'Published': '2026-08-28'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'arc_agi_2',
      'id': 'arc_agi_2',
      'url': 'https://www.benchleader.com/zh/benchmarks/arc_agi_2',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Gemini 3.1 Pro',
          'modelId': 'gemini-3-1-pro',
          'developer': 'Google',
          'effort': 'default',
          'score': 77.1,
          'extras': {
            'Index': '61.6',
            'Cost per task': '$$0.938',
            'Model released': '2026-02-19'
          },
          'configs': 1
        },
        {
          'model': 'Mercury 3',
          'modelId': 'mercury-3',
          'developer': 'Inception',
          'effort': 'high',
          'score': 61.8,
          'extras': {
            'Index': '–',
            'Cost per task': '$$0.058',
            'Model released': '2026-10-19'
          },
          'configs': 4
        },
        {
          'model': 'Nemotron 3.5 Super VL 120B A12B',
          'modelId': 'nemotron-3-5-super-vl-120b-a12b',
          'developer': 'NVIDIA',
          'effort': 'medium',
          'score': 1.9,
          'extras': {
            'Index': '–',
            'Cost per task': '$$0.017',
            'Model released': '2026-10-15'
          },
          'configs': 3
        },
        {
          'model': 'Qwen3 235B A22B Instruct 2507',
          'modelId': 'qwen3-235b-a22b-2507',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 1.3,
          'extras': {
            'Index': '46.4',
            'Cost per task': '$$0.0044',
            'Model released': '2025-07-25'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek R1 0528',
          'modelId': 'deepseek-r1-0528',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 1.1,
          'extras': {
            'Index': '45.8',
            'Cost per task': '$$0.052',
            'Model released': '2025-05-28'
          },
          'configs': 1
        },
        {
          'model': 'Claude 3.7 Sonnet',
          'modelId': 'claude-3-7-sonnet',
          'developer': 'Anthropic',
          'effort': 'thinking',
          'score': 0.9,
          'extras': {
            'Index': '47.5',
            'Cost per task': '$$0.360',
            'Model released': '2025-02-24'
          },
          'configs': 2
        },
        {
          'model': 'GPT-4o 1120',
          'modelId': 'gpt-4o-1120',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '35.7',
            'Cost per task': '$$0.080',
            'Model released': '2024-11-20'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'frontiermath_v2',
      'id': 'frontiermath_t1_3',
      'url': 'https://www.benchleader.com/zh/benchmarks/frontiermath_t1_3',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Muse Wonder',
          'modelId': 'muse-wonder',
          'developer': 'Meta',
          'effort': 'max',
          'score': 82.11,
          'extras': {
            'Index': '66.7',
            'Published': '2026-10-12'
          },
          'configs': 1
        },
        {
          'model': 'Mistral 5 Flash',
          'modelId': 'mistral-5-flash',
          'developer': 'Mistral AI',
          'effort': 'max',
          'score': 82.11,
          'extras': {
            'Index': '62.7',
            'Published': '2026-12-18'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K3.1 Pro',
          'modelId': 'kimi-k3-1-pro',
          'developer': 'Moonshot AI',
          'effort': 'max',
          'score': 78.25,
          'extras': {
            'Index': '66.8',
            'Published': '2026-11-06'
          },
          'configs': 1
        },
        {
          'model': 'Mistral 5 Nano',
          'modelId': 'mistral-5-nano',
          'developer': 'Mistral AI',
          'effort': 'max',
          'score': 77.54,
          'extras': {
            'Index': '58.9',
            'Published': '2026-12-20'
          },
          'configs': 1
        },
        {
          'model': 'Muse Glimmer 1.5',
          'modelId': 'muse-glimmer-1-5',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 74.74,
          'extras': {
            'Index': '57.9',
            'Published': '2026-12-19'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.2 Pro',
          'modelId': 'gpt-5-2-pro',
          'developer': 'OpenAI',
          'effort': 'xhigh',
          'score': 74,
          'extras': {
            'Index': '–',
            'Published': '2026-06-13'
          },
          'configs': 1
        },
        {
          'model': 'Muse Ember',
          'modelId': 'muse-ember',
          'developer': 'Meta',
          'effort': 'max',
          'score': 72.63,
          'extras': {
            'Index': '61.0',
            'Published': '2026-11-30'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K3',
          'modelId': 'kimi-k3',
          'developer': 'Moonshot AI',
          'effort': 'max',
          'score': 72.18,
          'extras': {
            'Index': '64.8',
            'Published': '2026-07-17'
          },
          'configs': 1
        },
        {
          'model': 'Muse Spark Open',
          'modelId': 'muse-spark-open',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 69.82,
          'extras': {
            'Index': '64.0',
            'Published': '2026-10-15'
          },
          'configs': 1
        },
        {
          'model': 'Ergo 1.0',
          'modelId': 'ergo-1-0',
          'developer': 'Amazon',
          'effort': 'default',
          'score': 69.82,
          'extras': {
            'Index': '60.0',
            'Published': '2026-12-02'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4.1 Flash',
          'modelId': 'deepseek-v4-1-flash',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 67.37,
          'extras': {
            'Index': '62.2',
            'Published': '2026-10-08'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 58.6,
          'extras': {
            'Index': '56.8',
            'Published': '2026-10-12'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Flash',
          'modelId': 'deepseek-v4-flash',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 57.54,
          'extras': {
            'Index': '60.8',
            'Published': '2026-08-02'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5 Pro',
          'modelId': 'gpt-5-pro',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 55.79,
          'extras': {
            'Index': '58.1',
            'Published': '2026-06-12'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5',
          'modelId': 'gpt-5',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 55.44,
          'extras': {
            'Index': '57.9',
            'Published': '2026-06-10'
          },
          'configs': 3
        },
        {
          'model': 'DeepSeek V4 Pro 0424',
          'modelId': 'deepseek-v4-pro-0424',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 45.26,
          'extras': {
            'Index': '60.7',
            'Published': '2026-06-17'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.20',
          'modelId': 'grok-4-20',
          'developer': 'SpaceXSI',
          'effort': 'thinking',
          'score': 44.91,
          'extras': {
            'Index': '58.7',
            'Published': '2026-07-13'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.5 397B A17B',
          'modelId': 'qwen3-5-397b-a17b',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 31.23,
          'extras': {
            'Index': '50.7',
            'Published': '2026-08-30'
          },
          'configs': 2
        },
        {
          'model': 'GPT-5.5 Instant',
          'modelId': 'gpt-5-5-instant',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 26.32,
          'extras': {
            'Index': '59.6',
            'Published': '2026-08-02'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.6 Flash',
          'modelId': 'qwen3-6-flash',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 22.46,
          'extras': {
            'Index': '–',
            'Published': '2026-08-29'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3 Max',
          'modelId': 'qwen3-max',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 18.95,
          'extras': {
            'Index': '50.2',
            'Published': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'o3-mini',
          'modelId': 'o3-mini',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 18.6,
          'extras': {
            'Index': '45.7',
            'Published': '2026-06-11'
          },
          'configs': 3
        },
        {
          'model': 'Claude Opus 4.1',
          'modelId': 'claude-opus-4-1',
          'developer': 'Anthropic',
          'effort': 'thinking',
          'score': 12.63,
          'extras': {
            'Index': '54.3',
            'Published': '2026-06-11'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4 Turbo',
          'modelId': 'gpt-4-turbo',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 0.7,
          'extras': {
            'Index': '38.1',
            'Published': '2026-08-27'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4o mini',
          'modelId': 'gpt-4o-mini',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 0.7,
          'extras': {
            'Index': '30.8',
            'Published': '2026-08-27'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4o 0806',
          'modelId': 'gpt-4o-0806',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 0.35,
          'extras': {
            'Index': '36.8',
            'Published': '2026-08-27'
          },
          'configs': 1
        },
        {
          'model': 'GPT-3.5 Turbo 0125',
          'modelId': 'gpt-3-5-turbo-0125',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '26.5',
            'Published': '2026-08-27'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'critpt',
      'id': 'aa_critpt',
      'url': 'https://www.benchleader.com/zh/benchmarks/aa_critpt',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Ling 3.1 Flash 1019',
          'modelId': 'ling-3-1-flash-1019',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 26,
          'extras': {
            'Index': '57.3',
            'Model released': '2026-10-22'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3 Deep Think',
          'modelId': 'gemini-3-deep-think',
          'developer': 'Google',
          'effort': 'default',
          'score': 25.71,
          'extras': {
            'Index': '–',
            'Model released': '2026-02-05'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.8 Max',
          'modelId': 'qwen3-8-max',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 20,
          'extras': {
            'Index': '64.9',
            'Model released': '2026-08-03'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.8 2.4T A95B',
          'modelId': 'qwen3-8-2-4t-a95b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 20,
          'extras': {
            'Index': '57.8',
            'Model released': '2026-08-12'
          },
          'configs': 1
        },
        {
          'model': 'Agnes 2.5 Pro Beta',
          'modelId': 'agnes-2-5-pro',
          'developer': 'Sapiens AI',
          'effort': 'default',
          'score': 15.71,
          'extras': {
            'Index': '–',
            'Model released': '2026-08-26'
          },
          'configs': 1
        },
        {
          'model': 'GLM-5.3-Flash',
          'modelId': 'glm-5-3-flash',
          'developer': 'Zhipu AI',
          'effort': 'max',
          'score': 15.43,
          'extras': {
            'Index': '57.5',
            'Model released': '2026-08-26'
          },
          'configs': 1
        },
        {
          'model': 'Agnes 2.5 Pro Theta',
          'modelId': 'agnes-2-5-pro-theta',
          'developer': 'Sapiens AI',
          'effort': 'default',
          'score': 15.14,
          'extras': {
            'Index': '56.5',
            'Model released': '2026-11-07'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4.1 Flash',
          'modelId': 'deepseek-v4-1-flash',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 14.29,
          'extras': {
            'Index': '62.2',
            'Model released': '2026-09-10'
          },
          'configs': 2
        },
        {
          'model': 'JT-4.1 Flash 236B A21B',
          'modelId': 'jt-4-1-flash-236b-a21b',
          'developer': 'China Mobile',
          'effort': 'thinking',
          'score': 14,
          'extras': {
            'Index': '–',
            'Model released': '2026-07-09'
          },
          'configs': 2
        },
        {
          'model': 'DeepSeek V4 Pro 0424',
          'modelId': 'deepseek-v4-pro-0424',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 12.86,
          'extras': {
            'Index': '60.7',
            'Model released': '2026-04-24'
          },
          'configs': 3
        },
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'medium',
          'score': 11.14,
          'extras': {
            'Index': '50.1',
            'Model released': '2026-10-29'
          },
          'configs': 2
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 10.57,
          'extras': {
            'Index': '56.4',
            'Model released': '2026-10-06'
          },
          'configs': 1
        },
        {
          'model': 'Grok Build 0.1',
          'modelId': 'grok-build-0-1',
          'developer': 'SpaceXSI',
          'effort': 'default',
          'score': 9.14,
          'extras': {
            'Index': '–',
            'Model released': '2026-06-16'
          },
          'configs': 1
        },
        {
          'model': 'Nex-N2-Pro',
          'modelId': 'nex-n2-pro',
          'developer': 'Nex-AGI',
          'effort': 'default',
          'score': 8.57,
          'extras': {
            'Index': '–',
            'Model released': '2026-06-02'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V3.2 Speciale',
          'modelId': 'deepseek-v3-2-speciale',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 7.43,
          'extras': {
            'Index': '53.2',
            'Model released': '2025-12-01'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Flash 0420',
          'modelId': 'deepseek-v4-flash-0420',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 7.14,
          'extras': {
            'Index': '60.6',
            'Model released': '2026-04-24'
          },
          'configs': 3
        },
        {
          'model': 'Grok 4.20',
          'modelId': 'grok-4-20',
          'developer': 'SpaceXSI',
          'effort': 'thinking',
          'score': 6.57,
          'extras': {
            'Index': '58.7',
            'Model released': '2026-04-07'
          },
          'configs': 2
        },
        {
          'model': 'Motif 3',
          'modelId': 'motif-3',
          'developer': 'Motif Technologies',
          'effort': 'default',
          'score': 6.57,
          'extras': {
            'Index': '–',
            'Model released': '2026-08-12'
          },
          'configs': 1
        },
        {
          'model': 'Motif 3 Beta',
          'modelId': 'motif-3-beta',
          'developer': 'Motif Technologies',
          'effort': 'default',
          'score': 6,
          'extras': {
            'Index': '–',
            'Model released': '2026-07-14'
          },
          'configs': 1
        },
        {
          'model': 'Solar Open 2 250B',
          'modelId': 'solar-open2-250b',
          'developer': 'Upstage',
          'effort': 'default',
          'score': 5.71,
          'extras': {
            'Index': '–',
            'Model released': '2026-08-12'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5-Codex',
          'modelId': 'gpt-5-codex',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 5.14,
          'extras': {
            'Index': '60.5',
            'Model released': '2025-09-23'
          },
          'configs': 1
        },
        {
          'model': 'K2 Horizon 375B A23B',
          'modelId': 'k2-horizon-375b-a23b',
          'developer': 'MBZUAI',
          'effort': 'high',
          'score': 4.57,
          'extras': {
            'Index': '54.6',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'MiMo-V2.5',
          'modelId': 'mimo-v2-5',
          'developer': 'Xiaomi',
          'effort': 'default',
          'score': 3.71,
          'extras': {
            'Index': '56.0',
            'Model released': '2026-04-22'
          },
          'configs': 1
        },
        {
          'model': 'Ring-2.6-1T',
          'modelId': 'ring-2-6-1t',
          'developer': 'Ant Group',
          'effort': 'xhigh',
          'score': 3.71,
          'extras': {
            'Index': '45.9',
            'Model released': '2026-05-08'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3 Super 120B A12B',
          'modelId': 'nemotron-3-super-120b-a12b',
          'developer': 'NVIDIA',
          'effort': 'thinking',
          'score': 3.14,
          'extras': {
            'Index': '49.2',
            'Model released': '2026-03-11'
          },
          'configs': 1
        },
        {
          'model': 'MiMo-V2-Flash 0204',
          'modelId': 'mimo-v2-flash-0204',
          'developer': 'Xiaomi',
          'effort': 'default',
          'score': 2.86,
          'extras': {
            'Index': '–',
            'Model released': '2025-12-16'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.5 Instant',
          'modelId': 'gpt-5-5-instant',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 2.57,
          'extras': {
            'Index': '59.6',
            'Model released': '2026-05-05'
          },
          'configs': 1
        },
        {
          'model': 'Ling 3.0 Flash Fin',
          'modelId': 'ling-3-0-flash-fin',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 2.57,
          'extras': {
            'Index': '49.2',
            'Model released': '2026-09-11'
          },
          'configs': 1
        },
        {
          'model': 'LongCat-2.0',
          'modelId': 'longcat-2-0',
          'developer': 'Meituan',
          'effort': 'default',
          'score': 2.57,
          'extras': {
            'Index': '–',
            'Model released': '2026-06-29'
          },
          'configs': 1
        },
        {
          'model': 'Step 3.5 Flash 0202',
          'modelId': 'step-3-5-flash-0202',
          'developer': 'StepFun',
          'effort': 'default',
          'score': 2.47,
          'extras': {
            'Index': '53.1',
            'Model released': '2026-02-02'
          },
          'configs': 1
        },
        {
          'model': 'K2 Horizon MoVA 36B A4B',
          'modelId': 'k2-horizon-mova-36b-a4b',
          'developer': 'MBZUAI',
          'effort': 'default',
          'score': 2.29,
          'extras': {
            'Index': '50.6',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.5 397B A17B',
          'modelId': 'qwen3-5-397b-a17b',
          'developer': 'Alibaba',
          'effort': 'thinking',
          'score': 1.71,
          'extras': {
            'Index': '60.0',
            'Model released': '2026-02-16'
          },
          'configs': 2
        },
        {
          'model': 'DeepSeek V3.1 Terminus',
          'modelId': 'deepseek-v3-1-terminus',
          'developer': 'DeepSeek',
          'effort': 'thinking',
          'score': 1.71,
          'extras': {
            'Index': '53.8',
            'Model released': '2025-09-22'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3 Max 0123',
          'modelId': 'qwen3-max-0123',
          'developer': 'Alibaba',
          'effort': 'thinking',
          'score': 1.71,
          'extras': {
            'Index': '–',
            'Model released': '2026-01-26'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V3.2 Exp',
          'modelId': 'deepseek-v3-2-0925',
          'developer': 'DeepSeek',
          'effort': 'thinking',
          'score': 1.43,
          'extras': {
            'Index': '54.8',
            'Model released': '2025-09-29'
          },
          'configs': 2
        },
        {
          'model': 'DeepSeek R1 0528',
          'modelId': 'deepseek-r1-0528',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 1.43,
          'extras': {
            'Index': '45.8',
            'Model released': '2025-05-28'
          },
          'configs': 1
        },
        {
          'model': 'ERNIE 5.0 Thinking Preview',
          'modelId': 'ernie-5-0-preview',
          'developer': 'Baidu',
          'effort': 'thinking',
          'score': 1.43,
          'extras': {
            'Index': '–',
            'Model released': '2025-11-13'
          },
          'configs': 1
        },
        {
          'model': 'Solar Mini 4',
          'modelId': 'solar-mini4',
          'developer': 'Upstage',
          'effort': 'default',
          'score': 1.43,
          'extras': {
            'Index': '–',
            'Model released': '2026-09-22'
          },
          'configs': 1
        },
        {
          'model': 'Claude Sonnet 4.5',
          'modelId': 'claude-sonnet-4-5',
          'developer': 'Anthropic',
          'effort': 'thinking',
          'score': 1.14,
          'extras': {
            'Index': '52.4',
            'Model released': '2025-09-29'
          },
          'configs': 2
        },
        {
          'model': 'Gemini 3.1 Flash-Lite',
          'modelId': 'gemini-3-1-flash-lite',
          'developer': 'Google',
          'effort': 'high',
          'score': 1.14,
          'extras': {
            'Index': '51.8',
            'Model released': '2026-03-03'
          },
          'configs': 1
        },
        {
          'model': 'Claude Sonnet 4',
          'modelId': 'claude-sonnet-4',
          'developer': 'Anthropic',
          'effort': 'none',
          'score': 1.14,
          'extras': {
            'Index': '–',
            'Model released': '2025-05-22'
          },
          'configs': 2
        },
        {
          'model': 'MiniMax-M2',
          'modelId': 'minimax-m2',
          'developer': 'MiniMax',
          'effort': 'default',
          'score': 0.86,
          'extras': {
            'Index': '50.1',
            'Model released': '2025-10-26'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 Max Preview',
          'modelId': 'qwen3-max-0905',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0.86,
          'extras': {
            'Index': '49.1',
            'Model released': '2025-09-05'
          },
          'configs': 2
        },
        {
          'model': 'Nemotron 3 Nano 30B A3B',
          'modelId': 'nemotron-3-nano-30b-a3b',
          'developer': 'NVIDIA',
          'effort': 'thinking',
          'score': 0.86,
          'extras': {
            'Index': '45.2',
            'Model released': '2025-12-15'
          },
          'configs': 2
        },
        {
          'model': 'HyperNova 60B 2605',
          'modelId': 'hypernova-60b',
          'developer': 'Multiverse Computing',
          'effort': 'high',
          'score': 0.86,
          'extras': {
            'Index': '–',
            'Model released': '2026-05-26'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.5-9B',
          'modelId': 'qwen3-5-9b',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 0.57,
          'extras': {
            'Index': '45.5',
            'Model released': '2026-03-02'
          },
          'configs': 2
        },
        {
          'model': 'Grok 3 mini',
          'modelId': 'grok-3-mini',
          'developer': 'SpaceXSI',
          'effort': 'high',
          'score': 0.57,
          'extras': {
            'Index': '47.3',
            'Model released': '2025-02-19'
          },
          'configs': 1
        },
        {
          'model': 'Ling-1T',
          'modelId': 'ling-1t',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 0.57,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-08'
          },
          'configs': 1
        },
        {
          'model': 'Ring-1T',
          'modelId': 'ring-1t',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 0.57,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-13'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron Cascade 2 30B A3B',
          'modelId': 'nemotron-cascade-2-30b-a3b',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 0.57,
          'extras': {
            'Index': '–',
            'Model released': '2026-03-19'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.5 Omni Plus',
          'modelId': 'qwen3-5-omni-plus',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0.56,
          'extras': {
            'Index': '–',
            'Model released': '2026-03-30'
          },
          'configs': 1
        },
        {
          'model': 'MiniMax-M2.1',
          'modelId': 'minimax-m2-1',
          'developer': 'MiniMax',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '52.3',
            'Model released': '2025-12-23'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 2.5 Flash Preview 09-2025',
          'modelId': 'gemini-2-5-flash-09-2025',
          'developer': 'Google',
          'effort': 'thinking',
          'score': 0.29,
          'extras': {
            'Index': '50.0',
            'Model released': '2025-09-25'
          },
          'configs': 2
        },
        {
          'model': 'K2 Horizon 7B',
          'modelId': 'k2-horizon-7b',
          'developer': 'MBZUAI',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '47.5',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'o3-mini',
          'modelId': 'o3-mini',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 0.29,
          'extras': {
            'Index': '45.7',
            'Model released': '2025-01-31'
          },
          'configs': 1
        },
        {
          'model': 'INTELLECT-3',
          'modelId': 'intellect-3',
          'developer': 'Prime Intellect',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '43.6',
            'Model released': '2025-11-27'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 30B A3B Thinking 2507',
          'modelId': 'qwen3-30b-a3b-thinking-2507',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '41.5',
            'Model released': '2025-07-30'
          },
          'configs': 1
        },
        {
          'model': 'Magistral Medium 1.2',
          'modelId': 'magistral-medium-2509',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '39.9',
            'Model released': '2025-09-18'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 32B',
          'modelId': 'qwen3-32b',
          'developer': 'Alibaba',
          'effort': 'thinking',
          'score': 0.29,
          'extras': {
            'Index': '38.2',
            'Model released': '2025-04-28'
          },
          'configs': 1
        },
        {
          'model': 'Magistral Small 1.2',
          'modelId': 'magistral-small-1-2',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '35.0',
            'Model released': '2025-09-17'
          },
          'configs': 1
        },
        {
          'model': 'Doubao-Seed-Code',
          'modelId': 'doubao-seed-code',
          'developer': 'ByteDance',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2025-11-11'
          },
          'configs': 1
        },
        {
          'model': 'EXAONE 4.5 33B',
          'modelId': 'exaone-4-5-33b',
          'developer': 'LG AI Research',
          'effort': 'thinking',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2026-04-09'
          },
          'configs': 1
        },
        {
          'model': 'Hermes 4 405B',
          'modelId': 'hermes-4-405b',
          'developer': 'Nous Research',
          'effort': 'thinking',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2025-08-27'
          },
          'configs': 2
        },
        {
          'model': 'Nova 2 Lite',
          'modelId': 'nova-2-lite',
          'developer': 'Amazon',
          'effort': 'high',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-29'
          },
          'configs': 4
        },
        {
          'model': 'Qwen3 VL 8B Thinking',
          'modelId': 'qwen3-vl-8b-thinking',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-14'
          },
          'configs': 1
        },
        {
          'model': 'DiffusionGemma 26B A4B',
          'modelId': 'diffusiongemma-26b-a4b',
          'developer': 'Google',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2026-06-10'
          },
          'configs': 1
        },
        {
          'model': 'Falcon-H1R-7B',
          'modelId': 'falcon-h1r-7b',
          'developer': 'TII',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2026-01-04'
          },
          'configs': 1
        },
        {
          'model': 'Ling-2.6-1T',
          'modelId': 'ling-2-6-1t',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2026-04-23'
          },
          'configs': 1
        },
        {
          'model': 'Tri-21B-Think',
          'modelId': 'tri-21b',
          'developer': 'Trillion Labs',
          'effort': 'thinking',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2026-02-10'
          },
          'configs': 1
        },
        {
          'model': 'Apriel-1.6-15B-Thinker',
          'modelId': 'apriel-v1-6-15b-thinker',
          'developer': 'ServiceNow',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2025-11-25'
          },
          'configs': 1
        },
        {
          'model': 'G9v3-39A5B',
          'modelId': 'g9v3-39a5b',
          'developer': 'AI9Stars',
          'effort': 'default',
          'score': 0.29,
          'extras': {
            'Index': '–',
            'Model released': '2026-08-20'
          },
          'configs': 1
        },
        {
          'model': 'Ring Flash 2.0',
          'modelId': 'ring-flash-2-0',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 0.28,
          'extras': {
            'Index': '41.0',
            'Model released': '2025-09-19'
          },
          'configs': 1
        },
        {
          'model': 'Nova 2.0 Pro Preview',
          'modelId': 'nova-2-0-pro',
          'developer': 'Amazon',
          'effort': 'medium',
          'score': 0,
          'extras': {
            'Index': '54.5',
            'Model released': '2025-11-27'
          },
          'configs': 3
        },
        {
          'model': 'Claude Opus 4.1',
          'modelId': 'claude-opus-4-1',
          'developer': 'Anthropic',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '54.3',
            'Model released': '2025-08-05'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 VL 235B A22B Thinking',
          'modelId': 'qwen3-vl-235b-a22b-thinking',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '51.5',
            'Model released': '2025-09-23'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 235B A22B Thinking 2507',
          'modelId': 'qwen3-235b-a22b-thinking-2507',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '49.9',
            'Model released': '2025-07-25'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K2 0905',
          'modelId': 'kimi-k2-0905',
          'developer': 'Moonshot AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '48.3',
            'Model released': '2025-09-05'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 VL 235B A22B Instruct',
          'modelId': 'qwen3-vl-235b-a22b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '48.2',
            'Model released': '2025-09-23'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3-Next 80B A3B Thinking',
          'modelId': 'qwen3-next-80b-a3b-thinking',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '48.0',
            'Model released': '2025-09-11'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Medium 3.5',
          'modelId': 'mistral-medium-3-5',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '46.8',
            'Model released': '2026-04-29'
          },
          'configs': 1
        },
        {
          'model': 'Claude Haiku 4.5',
          'modelId': 'claude-haiku-4-5',
          'developer': 'Anthropic',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '46.6',
            'Model released': '2025-10-15'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3-Next 80B A3B Instruct',
          'modelId': 'qwen3-next-80b-a3b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '46.6',
            'Model released': '2025-09-11'
          },
          'configs': 1
        },
        {
          'model': 'Grok 3',
          'modelId': 'grok-3',
          'developer': 'SpaceXSI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '46.5',
            'Model released': '2025-02-19'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 235B A22B Instruct 2507',
          'modelId': 'qwen3-235b-a22b-2507',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '46.4',
            'Model released': '2025-07-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 2.5 Flash-Lite Preview 09-2025',
          'modelId': 'gemini-2-5-flash-lite-09',
          'developer': 'Google',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '46.3',
            'Model released': '2025-09-25'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3 Coder 480B',
          'modelId': 'qwen3-coder-480b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '46.1',
            'Model released': '2025-07-22'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 235B A22B',
          'modelId': 'qwen3-235b-a22b',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '46.0',
            'Model released': '2025-04-28'
          },
          'configs': 2
        },
        {
          'model': 'Mistral Medium 3.1',
          'modelId': 'mistral-medium-3-1',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '45.5',
            'Model released': '2025-08-12'
          },
          'configs': 1
        },
        {
          'model': 'MiniMax-M1',
          'modelId': 'minimax-m1',
          'developer': 'MiniMax',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '45.2',
            'Model released': '2025-06-17'
          },
          'configs': 1
        },
        {
          'model': 'Seed-OSS-36B-Instruct',
          'modelId': 'seed-oss-36b',
          'developer': 'ByteDance',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '44.5',
            'Model released': '2025-08-20'
          },
          'configs': 1
        },
        {
          'model': 'K2 Horizon 3.7B',
          'modelId': 'k2-horizon-3-7b',
          'developer': 'MBZUAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '44.3',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 30B A3B Instruct 2507',
          'modelId': 'qwen3-30b-a3b-2507',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '42.3',
            'Model released': '2025-07-29'
          },
          'configs': 1
        },
        {
          'model': 'Olmo 3.1 32B Think',
          'modelId': 'olmo-3-1-32b-think',
          'developer': 'Ai2',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '42.1',
            'Model released': '2025-12-12'
          },
          'configs': 1
        },
        {
          'model': 'Olmo 3 32B Think',
          'modelId': 'olmo-3-32b',
          'developer': 'Ai2',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '41.2',
            'Model released': '2025-11-20'
          },
          'configs': 1
        },
        {
          'model': 'Ling Flash 2.0',
          'modelId': 'ling-flash-2-0',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '40.9',
            'Model released': '2025-09-17'
          },
          'configs': 1
        },
        {
          'model': 'Olmo 3.1 32B Instruct',
          'modelId': 'olmo-3-1-32b',
          'developer': 'Ai2',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '40.7',
            'Model released': '2026-01-13'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3.5 Lightning',
          'modelId': 'nemotron-3-5-lightning',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '40.0',
            'Model released': '2026-08-11'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 Coder Next',
          'modelId': 'qwen3-coder-next',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '39.0',
            'Model released': '2026-02-03'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Small 3.2',
          'modelId': 'mistral-small-3-2',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '37.3',
            'Model released': '2025-06-20'
          },
          'configs': 1
        },
        {
          'model': 'Qwen2.5 72B',
          'modelId': 'qwen2-5-72b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '37.0',
            'Model released': '2024-09-19'
          },
          'configs': 1
        },
        {
          'model': 'Devstral 2',
          'modelId': 'devstral-2',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '36.9',
            'Model released': '2025-12-09'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4o 0806',
          'modelId': 'gpt-4o-0806',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '36.8',
            'Model released': '2024-08-06'
          },
          'configs': 1
        },
        {
          'model': 'Nova Premier',
          'modelId': 'nova-premier',
          'developer': 'Amazon',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '36.2',
            'Model released': '2025-04-30'
          },
          'configs': 1
        },
        {
          'model': 'GPT-4o 1120',
          'modelId': 'gpt-4o-1120',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '35.7',
            'Model released': '2024-11-20'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.1 8B',
          'modelId': 'granite-4-1-8b',
          'developer': 'IBM',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '35.7',
            'Model released': '2026-04-29'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 2.1',
          'modelId': 'mistral-large-2-1',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '35.5',
            'Model released': '2024-11-18'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.0 H Small',
          'modelId': 'granite-4-0-h-small',
          'developer': 'IBM',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '35.4',
            'Model released': '2025-09-22'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.1 Nemotron 70B Instruct',
          'modelId': 'llama-3-1-nemotron-70b',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '34.9',
            'Model released': '2024-10-15'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3 Nano 4B',
          'modelId': 'nemotron-3-nano-4b',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '34.7',
            'Model released': '2026-03-16'
          },
          'configs': 1
        },
        {
          'model': 'Molmo 2 8B',
          'modelId': 'molmo-2-8b',
          'developer': 'Ai2',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '34.1',
            'Model released': '2025-12-11'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.3 Nemotron Super 49B v1',
          'modelId': 'llama-3-3-nemotron-super-49b',
          'developer': 'NVIDIA',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '33.5',
            'Model released': '2025-03-18'
          },
          'configs': 2
        },
        {
          'model': 'Devstral Small 2',
          'modelId': 'devstral-small-2',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '33.2',
            'Model released': '2025-12-09'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek-R1-Distill-Llama-70B',
          'modelId': 'deepseek-r1-distill-llama-70b',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '32.7',
            'Model released': '2025-01-20'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 4B Thinking 2507',
          'modelId': 'qwen3-4b-thinking-2507',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '32.4',
            'Model released': '2025-08-06'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3 70B',
          'modelId': 'llama-3-70b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '32.1',
            'Model released': '2024-04-18'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3-4B-Instruct-2507',
          'modelId': 'qwen3-4b-2507',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '32.1',
            'Model released': '2025-08-06'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 3n E4B',
          'modelId': 'gemma-3n-e4b',
          'developer': 'Google',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '31.3',
            'Model released': '2025-06-26'
          },
          'configs': 1
        },
        {
          'model': 'Nova Lite',
          'modelId': 'nova-lite',
          'developer': 'Amazon',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '31.2',
            'Model released': '2024-12-03'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 3 12B',
          'modelId': 'gemma-3-12b',
          'developer': 'Google',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '30.9',
            'Model released': '2025-03-12'
          },
          'configs': 1
        },
        {
          'model': 'K2 Horizon 0.9B',
          'modelId': 'k2-horizon-0-9b',
          'developer': 'MBZUAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '30.3',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'Nova Micro',
          'modelId': 'nova-micro',
          'developer': 'Amazon',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '30.0',
            'Model released': '2024-12-03'
          },
          'configs': 1
        },
        {
          'model': 'Devstral Medium',
          'modelId': 'devstral-medium',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '30.0',
            'Model released': '2025-07-10'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 3 4B',
          'modelId': 'gemma-3-4b',
          'developer': 'Google',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '26.8',
            'Model released': '2025-03-12'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3 8B',
          'modelId': 'llama-3-8b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '26.6',
            'Model released': '2024-04-18'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.0 Micro',
          'modelId': 'granite-4-0-micro',
          'developer': 'IBM',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '24.1',
            'Model released': '2025-09-22'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.2 11B Vision',
          'modelId': 'llama-3-2-11b-vision',
          'developer': 'Meta',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '23.8',
            'Model released': '2024-09-25'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek-R1-0528-Qwen3-8B',
          'modelId': 'deepseek-r1-0528-qwen3-8b',
          'developer': 'DeepSeek',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '23.5',
            'Model released': '2025-05-29'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.1 8B',
          'modelId': 'llama-3-1-8b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '23.3',
            'Model released': '2024-07-23'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.0 Nano 1B',
          'modelId': 'granite-4-0-nano-1b',
          'developer': 'IBM',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '20.4',
            'Model released': '2025-10-28'
          },
          'configs': 1
        },
        {
          'model': 'Llama 3.2 1B Instruct',
          'modelId': 'llama-3-2-1b',
          'developer': 'Meta',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '19.4',
            'Model released': '2024-09-25'
          },
          'configs': 1
        },
        {
          'model': 'Mistral 7B',
          'modelId': 'mistral-7b',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '17.1',
            'Model released': '2023-09-27'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 3 1B',
          'modelId': 'gemma-3-1b',
          'developer': 'Google',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '17.1',
            'Model released': '2025-03-13'
          },
          'configs': 1
        },
        {
          'model': 'Cogito v2.1',
          'modelId': 'cogito-v2-1',
          'developer': 'Deep Cogito',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-11-18'
          },
          'configs': 1
        },
        {
          'model': 'Devstral Small 2505',
          'modelId': 'devstral-small',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-05-21'
          },
          'configs': 1
        },
        {
          'model': 'Devstral Small 2507',
          'modelId': 'devstral-small-2507',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-07-10'
          },
          'configs': 1
        },
        {
          'model': 'GLM-4.5',
          'modelId': 'glm-4-5',
          'developer': 'Zhipu AI',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-07-28'
          },
          'configs': 1
        },
        {
          'model': 'GLM-4.6V',
          'modelId': 'glm-4-6v',
          'developer': 'Zhipu AI',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-12-08'
          },
          'configs': 2
        },
        {
          'model': 'GPT-5.1-Codex-Mini',
          'modelId': 'gpt-5-1-codex-mini',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-11-13'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.5 Instant 0626',
          'modelId': 'gpt-5-5-instant-0626',
          'developer': 'OpenAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-06-25'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.1 30B',
          'modelId': 'granite-4-1-30b',
          'developer': 'IBM',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-04-29'
          },
          'configs': 1
        },
        {
          'model': 'Jamba Large 1.7',
          'modelId': 'jamba-large-1-7',
          'developer': 'AI21 Labs',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-07-07'
          },
          'configs': 1
        },
        {
          'model': 'Jamba Mini 1.7',
          'modelId': 'jamba-mini-1-7',
          'developer': 'AI21 Labs',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-07-07'
          },
          'configs': 1
        },
        {
          'model': 'KAT-Coder-Pro V1',
          'modelId': 'kat-coder-pro-v1',
          'developer': 'Kuaishou',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-11-11'
          },
          'configs': 1
        },
        {
          'model': 'KAT-Coder-Pro V2',
          'modelId': 'kat-coder-pro-v2',
          'developer': 'Kuaishou',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-03-27'
          },
          'configs': 1
        },
        {
          'model': 'MiniCPM-V 4.6',
          'modelId': 'minicpm-v4-6-1-3b',
          'developer': 'OpenBMB',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-05-11'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron Nano 12B v2 VL',
          'modelId': 'nemotron-nano-12b-v2-vl',
          'developer': 'NVIDIA',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-28'
          },
          'configs': 2
        },
        {
          'model': 'Nova 2 Omni',
          'modelId': 'nova-2-0-omni',
          'developer': 'Amazon',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-11-26'
          },
          'configs': 3
        },
        {
          'model': 'Phi-4-mini',
          'modelId': 'phi-4-mini',
          'developer': 'Microsoft',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-02-26'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 14B',
          'modelId': 'qwen3-14b',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-04-28'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3 30B A3B',
          'modelId': 'qwen3-30b-a3b',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-04-28'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3 8B',
          'modelId': 'qwen3-8b',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-04-28'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3 VL 32B Thinking',
          'modelId': 'qwen3-vl-32b-thinking',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-21'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 VL 8B Instruct',
          'modelId': 'qwen3-vl-8b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-14'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3-1.7B',
          'modelId': 'qwen3-1-7b',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-04-28'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3.5 0.8B',
          'modelId': 'qwen3-5-0-8b',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-03-02'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3.5 2B',
          'modelId': 'qwen3-5-2b',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-03-02'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3.5 Omni Flash',
          'modelId': 'qwen3-5-omni-flash',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-03-30'
          },
          'configs': 1
        },
        {
          'model': 'ERNIE 4.5',
          'modelId': 'ernie-4-5',
          'developer': 'Baidu',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-06-30'
          },
          'configs': 1
        },
        {
          'model': 'GLM-4.5V',
          'modelId': 'glm-4-5v',
          'developer': 'Zhipu AI',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-08-11'
          },
          'configs': 2
        },
        {
          'model': 'Granite 4.1 3B',
          'modelId': 'granite-4-1-3b',
          'developer': 'IBM',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-04-29'
          },
          'configs': 1
        },
        {
          'model': 'Hermes 4 70B',
          'modelId': 'hermes-4-llama-3-1-70b',
          'developer': 'Nous Research',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-08-27'
          },
          'configs': 2
        },
        {
          'model': 'HyperCLOVA X SEED Think (32B)',
          'modelId': 'hyperclova-x-seed-32b',
          'developer': 'Naver',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-12-26'
          },
          'configs': 1
        },
        {
          'model': 'Jamba Reasoning 3B',
          'modelId': 'jamba-3b',
          'developer': 'AI21 Labs',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-08'
          },
          'configs': 1
        },
        {
          'model': 'JT-35B-Flash',
          'modelId': 'jt-35b-flash',
          'developer': 'China Mobile',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-05-14'
          },
          'configs': 1
        },
        {
          'model': 'JT-MINI',
          'modelId': 'jt-mini',
          'developer': 'China Mobile',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-04-15'
          },
          'configs': 1
        },
        {
          'model': 'K2 Think V2',
          'modelId': 'k2-think-v2',
          'developer': 'MBZUAI',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-12-15'
          },
          'configs': 1
        },
        {
          'model': 'K2-V2',
          'modelId': 'k2-v2',
          'developer': 'MBZUAI',
          'effort': 'low',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-12-05'
          },
          'configs': 3
        },
        {
          'model': 'LFM2.5-VL-1.6B',
          'modelId': 'lfm2-5-vl-1-6b',
          'developer': 'Liquid AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-01-05'
          },
          'configs': 1
        },
        {
          'model': 'Llama Nemotron Super 49B v1.5',
          'modelId': 'llama-nemotron-super-49b-v1-5',
          'developer': 'NVIDIA',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-07-25'
          },
          'configs': 2
        },
        {
          'model': 'LongCat Flash Lite',
          'modelId': 'longcat-flash-lite',
          'developer': 'Meituan',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-01-28'
          },
          'configs': 1
        },
        {
          'model': 'Mi:dm K 2.5 Pro',
          'modelId': 'mi-dm-k-2-5-pro-dec28',
          'developer': 'KT',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-12-11'
          },
          'configs': 1
        },
        {
          'model': 'MiniCPM5-1B',
          'modelId': 'minicpm5-1b',
          'developer': 'OpenBMB',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-05-25'
          },
          'configs': 2
        },
        {
          'model': 'Motif-2-12.7B-Reasoning',
          'modelId': 'motif-2-12-7b',
          'developer': 'Motif Technologies',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-12-04'
          },
          'configs': 1
        },
        {
          'model': 'NVIDIA Nemotron Nano 9B v2',
          'modelId': 'nemotron-nano-9b-v2',
          'developer': 'NVIDIA',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-08-18'
          },
          'configs': 2
        },
        {
          'model': 'Qwen3 Coder 30B A3B Instruct',
          'modelId': 'qwen3-coder-30b-a3b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-07-31'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 VL 30B A3B Instruct',
          'modelId': 'qwen3-vl-30b-a3b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-03'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 VL 30B A3B Thinking',
          'modelId': 'qwen3-vl-30b-a3b-thinking',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-03'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 VL 32B Instruct',
          'modelId': 'qwen3-vl-32b',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-21'
          },
          'configs': 1
        },
        {
          'model': 'Solar Open 100B',
          'modelId': 'solar-open-100b',
          'developer': 'Upstage',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-12-17'
          },
          'configs': 1
        },
        {
          'model': 'Step3 VL 10B',
          'modelId': 'step-3-vl-10b',
          'developer': 'StepFun',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-01-20'
          },
          'configs': 1
        },
        {
          'model': 'Tri-21B-Think-Preview',
          'modelId': 'tri-21b-think-preview',
          'developer': 'Trillion Labs',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-02-10'
          },
          'configs': 1
        },
        {
          'model': 'Apertus 70B Instruct',
          'modelId': 'apertus-70b',
          'developer': 'Swiss AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-09-02'
          },
          'configs': 1
        },
        {
          'model': 'Apertus 8B Instruct',
          'modelId': 'apertus-8b',
          'developer': 'Swiss AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-09-02'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 3 270M',
          'modelId': 'gemma-3-270m',
          'developer': 'Google',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-08-14'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 3n E2B',
          'modelId': 'gemma-3n-e2b',
          'developer': 'Google',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-06-26'
          },
          'configs': 1
        },
        {
          'model': 'Granite 3.3 8B',
          'modelId': 'granite-3-3-8b',
          'developer': 'IBM',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-04-16'
          },
          'configs': 1
        },
        {
          'model': 'LFM2-2.6B',
          'modelId': 'lfm2-2-6b',
          'developer': 'Liquid AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-09-23'
          },
          'configs': 1
        },
        {
          'model': 'LFM2-8B-A1B',
          'modelId': 'lfm2-8b-a1b',
          'developer': 'Liquid AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-10-07'
          },
          'configs': 1
        },
        {
          'model': 'Llama Nemotron Ultra 253B',
          'modelId': 'nemotron-ultra-253b',
          'developer': 'NVIDIA',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-04-07'
          },
          'configs': 1
        },
        {
          'model': 'Nanbeige4.1-3B',
          'modelId': 'nanbeige4-1-3b',
          'developer': 'Nanbeige',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-02-11'
          },
          'configs': 1
        },
        {
          'model': 'Olmo 3 7B Instruct',
          'modelId': 'olmo-3-7b',
          'developer': 'Ai2',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-11-20'
          },
          'configs': 1
        },
        {
          'model': 'Olmo 3 7B Think',
          'modelId': 'olmo-3-7b-think',
          'developer': 'Ai2',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-11-20'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3 0.6B',
          'modelId': 'qwen3-0-6b',
          'developer': 'Alibaba',
          'effort': 'none',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-04-28'
          },
          'configs': 2
        },
        {
          'model': 'Reka Flash 3',
          'modelId': 'reka-flash-3',
          'developer': 'Reka',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2025-03-10'
          },
          'configs': 1
        },
        {
          'model': 'Tiny Aya Global',
          'modelId': 'tiny-aya-global',
          'developer': 'Cohere',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-02-17'
          },
          'configs': 1
        },
        {
          'model': 'G9v3-3B',
          'modelId': 'g9v3-3b',
          'developer': 'AI9Stars',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-07-23'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'arcagi3',
      'id': 'arc_agi_3',
      'url': 'https://www.benchleader.com/zh/benchmarks/arc_agi_3',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Gemini 3.1 Pro',
          'modelId': 'gemini-3-1-pro',
          'developer': 'Google',
          'effort': 'default',
          'score': 0.4,
          'extras': {
            'Index': '61.6',
            'Model released': '2026-03-05'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'lastexam',
      'id': 'kaggle_agents_last_exam',
      'url': 'https://www.benchleader.com/zh/benchmarks/kaggle_agents_last_exam',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Claude Fable 5.1',
          'modelId': 'claude-fable-5-1',
          'developer': 'Anthropic',
          'effort': 'high',
          'score': 58.71,
          'extras': {
            'Index': '72.2',
            'Published': '2026-11-22'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.8 Flash',
          'modelId': 'gemini-3-8-flash',
          'developer': 'Google',
          'effort': 'high',
          'score': 57.56,
          'extras': {
            'Index': '64.9',
            'Published': '2026-11-22'
          },
          'configs': 1
        },
        {
          'model': 'GPT-5.5',
          'modelId': 'gpt-5-5',
          'developer': 'OpenAI',
          'effort': 'xhigh',
          'score': 55.66,
          'extras': {
            'Index': '67.6',
            'Published': '2026-11-22'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.5',
          'modelId': 'grok-4-5',
          'developer': 'SpaceXSI',
          'effort': 'high',
          'score': 53.52,
          'extras': {
            'Index': '61.2',
            'Published': '2026-11-22'
          },
          'configs': 1
        },
        {
          'model': 'Claude Opus 4.8',
          'modelId': 'claude-opus-4-8',
          'developer': 'Anthropic',
          'effort': 'high',
          'score': 52.68,
          'extras': {
            'Index': '64.2',
            'Published': '2026-11-22'
          },
          'configs': 1
        },
        {
          'model': 'Claude Opus 5',
          'modelId': 'claude-opus-5',
          'developer': 'Anthropic',
          'effort': 'high',
          'score': 51.4,
          'extras': {
            'Index': '68.6',
            'Published': '2026-11-22'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.1 Pro',
          'modelId': 'gemini-3-1-pro',
          'developer': 'Google',
          'effort': 'high',
          'score': 44.56,
          'extras': {
            'Index': '63.2',
            'Published': '2026-11-22'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'automationbench',
      'id': 'aa_automationbench',
      'url': 'https://www.benchleader.com/zh/benchmarks/aa_automationbench',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'GPT-6.3 Astra',
          'modelId': 'gpt-6-3-astra',
          'developer': 'OpenAI',
          'effort': 'persistent',
          'score': 84.48,
          'extras': {
            'Index': '–',
            'Model released': '2026-12-11'
          },
          'configs': 6
        },
        {
          'model': 'GPT-6.2 Astra',
          'modelId': 'gpt-6-2-astra',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 80.37,
          'extras': {
            'Index': '73.9',
            'Model released': '2026-11-17'
          },
          'configs': 5
        },
        {
          'model': 'Mistral 5 Flash',
          'modelId': 'mistral-5-flash',
          'developer': 'Mistral AI',
          'effort': 'max',
          'score': 79.27,
          'extras': {
            'Index': '62.7',
            'Model released': '2026-12-17'
          },
          'configs': 1
        },
        {
          'model': 'Ling 3.3 Flash',
          'modelId': 'ling-3-3-flash',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 78.71,
          'extras': {
            'Index': '–',
            'Model released': '2026-12-25'
          },
          'configs': 1
        },
        {
          'model': 'SubQ Savant 1.5',
          'modelId': 'subq-savant-1-5',
          'developer': 'Subquadratic',
          'effort': 'max',
          'score': 76.05,
          'extras': {
            'Index': '–',
            'Model released': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4.1 Flash 1214',
          'modelId': 'deepseek-v4-1-flash-1214',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 75.77,
          'extras': {
            'Index': '64.6',
            'Model released': '2026-12-14'
          },
          'configs': 2
        },
        {
          'model': 'Kimi K3.2 Flash',
          'modelId': 'kimi-k3-2-flash',
          'developer': 'Moonshot AI',
          'effort': 'max',
          'score': 75.74,
          'extras': {
            'Index': '64.9',
            'Model released': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Mistral 5 Nano',
          'modelId': 'mistral-5-nano',
          'developer': 'Mistral AI',
          'effort': 'max',
          'score': 75.2,
          'extras': {
            'Index': '58.9',
            'Model released': '2026-12-17'
          },
          'configs': 1
        },
        {
          'model': 'MiniMax M4',
          'modelId': 'minimax-m4',
          'developer': 'MiniMax',
          'effort': 'high',
          'score': 75.19,
          'extras': {
            'Index': '–',
            'Model released': '2026-12-03'
          },
          'configs': 5
        },
        {
          'model': 'Qwen4 Max',
          'modelId': 'qwen4',
          'developer': 'Alibaba',
          'effort': 'xhigh',
          'score': 73.63,
          'extras': {
            'Index': '66.3',
            'Model released': '2026-11-16'
          },
          'configs': 1
        },
        {
          'model': 'Kimi K3.1 Pro',
          'modelId': 'kimi-k3-1-pro',
          'developer': 'Moonshot AI',
          'effort': 'max',
          'score': 73.16,
          'extras': {
            'Index': '66.8',
            'Model released': '2026-10-23'
          },
          'configs': 1
        },
        {
          'model': 'Ergo 1.0',
          'modelId': 'ergo-1-0',
          'developer': 'Amazon',
          'effort': 'default',
          'score': 70.08,
          'extras': {
            'Index': '60.0',
            'Model released': '2026-12-01'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.7',
          'modelId': 'grok-4-7',
          'developer': 'SpaceXSI',
          'effort': 'xhigh',
          'score': 68.67,
          'extras': {
            'Index': '60.7',
            'Model released': '2026-09-21'
          },
          'configs': 3
        },
        {
          'model': 'Solar Mini 4.5',
          'modelId': 'solar-mini-4-5',
          'developer': 'Upstage',
          'effort': 'max',
          'score': 68.33,
          'extras': {
            'Index': '52.3',
            'Model released': '2026-12-08'
          },
          'configs': 1
        },
        {
          'model': 'Muse Wonder Full',
          'modelId': 'muse-wonder-full',
          'developer': 'Meta',
          'effort': 'max',
          'score': 66.83,
          'extras': {
            'Index': '72.6',
            'Model released': '2026-10-12'
          },
          'configs': 1
        },
        {
          'model': 'Ling 3.1 Flash 1019',
          'modelId': 'ling-3-1-flash-1019',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 66.05,
          'extras': {
            'Index': '57.3',
            'Model released': '2026-10-22'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6.1 Terra',
          'modelId': 'gpt-6-1-terra',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 63.96,
          'extras': {
            'Index': '69.5',
            'Model released': '2026-10-26'
          },
          'configs': 6
        },
        {
          'model': 'Step 5',
          'modelId': 'step-5',
          'developer': 'StepFun',
          'effort': 'default',
          'score': 63.26,
          'extras': {
            'Index': '63.1',
            'Model released': '2026-11-30'
          },
          'configs': 1
        },
        {
          'model': 'Muse Ember 1.1',
          'modelId': 'muse-ember-1-1',
          'developer': 'Meta',
          'effort': 'max',
          'score': 61.44,
          'extras': {
            'Index': '61.9',
            'Model released': '2026-12-08'
          },
          'configs': 3
        },
        {
          'model': 'Muse Ember',
          'modelId': 'muse-ember',
          'developer': 'Meta',
          'effort': 'max',
          'score': 60.96,
          'extras': {
            'Index': '61.0',
            'Model released': '2026-11-09'
          },
          'configs': 2
        },
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 58.8,
          'extras': {
            'Index': '53.3',
            'Model released': '2026-10-29'
          },
          'configs': 2
        },
        {
          'model': 'GLM-5.4',
          'modelId': 'glm-5-4',
          'developer': 'Zhipu AI',
          'effort': 'max',
          'score': 57.58,
          'extras': {
            'Index': '62.9',
            'Model released': '2026-12-02'
          },
          'configs': 3
        },
        {
          'model': 'Muse Wonder',
          'modelId': 'muse-wonder',
          'developer': 'Meta',
          'effort': 'max',
          'score': 56.03,
          'extras': {
            'Index': '66.7',
            'Model released': '2026-10-12'
          },
          'configs': 2
        },
        {
          'model': 'Muse Glimmer 1.5',
          'modelId': 'muse-glimmer-1-5',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 54.66,
          'extras': {
            'Index': '57.9',
            'Model released': '2026-12-18'
          },
          'configs': 1
        },
        {
          'model': 'Ling 3.2 Flash',
          'modelId': 'ling-3-2-flash',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 54.49,
          'extras': {
            'Index': '54.2',
            'Model released': '2026-12-05'
          },
          'configs': 1
        },
        {
          'model': 'Qwen4 35B A3B',
          'modelId': 'qwen4-35b-a3b',
          'developer': 'Alibaba',
          'effort': 'xhigh',
          'score': 49.11,
          'extras': {
            'Index': '52.4',
            'Model released': '2026-12-04'
          },
          'configs': 2
        },
        {
          'model': 'Quasar 1.2 358B',
          'modelId': 'quasar-1-2-358b',
          'developer': 'Multiverse Computing',
          'effort': 'max',
          'score': 45.5,
          'extras': {
            'Index': '–',
            'Model released': '2026-10-07'
          },
          'configs': 1
        },
        {
          'model': 'Ling 3.2 Air',
          'modelId': 'ling-3-2-air',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 45.04,
          'extras': {
            'Index': '–',
            'Model released': '2026-11-23'
          },
          'configs': 1
        },
        {
          'model': 'Inkling 2 Small',
          'modelId': 'inkling-2-small',
          'developer': 'Thinking Machines',
          'effort': 'xhigh',
          'score': 42.53,
          'extras': {
            'Index': '62.0',
            'Model released': '2026-11-05'
          },
          'configs': 1
        },
        {
          'model': 'Muse Spark Open',
          'modelId': 'muse-spark-open',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 41.26,
          'extras': {
            'Index': '64.0',
            'Model released': '2026-10-15'
          },
          'configs': 1
        },
        {
          'model': 'Inkling 2 Mini',
          'modelId': 'inkling-2-mini',
          'developer': 'Thinking Machines',
          'effort': 'default',
          'score': 38.33,
          'extras': {
            'Index': '50.7',
            'Model released': '2026-11-20'
          },
          'configs': 1
        },
        {
          'model': 'Agnes 2.5 Pro Theta',
          'modelId': 'agnes-2-5-pro-theta',
          'developer': 'Sapiens AI',
          'effort': 'default',
          'score': 29.01,
          'extras': {
            'Index': '56.5',
            'Model released': '2026-11-07'
          },
          'configs': 1
        },
        {
          'model': 'Apodex 1.1',
          'modelId': 'apodex-1-1',
          'developer': 'Apodex',
          'effort': 'default',
          'score': 20.77,
          'extras': {
            'Index': '52.0',
            'Model released': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'Solar Pro 4',
          'modelId': 'solar-pro4',
          'developer': 'Upstage',
          'effort': 'default',
          'score': 12.58,
          'extras': {
            'Index': '50.9',
            'Model released': '2026-08-06'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3.5 Super VL 120B A12B',
          'modelId': 'nemotron-3-5-super-vl-120b-a12b',
          'developer': 'NVIDIA',
          'effort': 'high',
          'score': 12,
          'extras': {
            'Index': '48.6',
            'Model released': '2026-10-15'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Medium 3.5',
          'modelId': 'mistral-medium-3-5',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 8.84,
          'extras': {
            'Index': '46.8',
            'Model released': '2026-04-29'
          },
          'configs': 1
        },
        {
          'model': 'Muse Glimmer',
          'modelId': 'muse-glimmer',
          'developer': 'Meta',
          'effort': 'high',
          'score': 7.07,
          'extras': {
            'Index': '49.7',
            'Model released': '2026-08-10'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3 Ultra',
          'modelId': 'nemotron-3-ultra',
          'developer': 'NVIDIA',
          'effort': 'thinking',
          'score': 6.11,
          'extras': {
            'Index': '53.0',
            'Model released': '2026-06-04'
          },
          'configs': 1
        },
        {
          'model': 'Inkling',
          'modelId': 'inkling',
          'developer': 'Thinking Machines',
          'effort': 'high',
          'score': 4.4,
          'extras': {
            'Index': '–',
            'Model released': '2026-07-15'
          },
          'configs': 2
        },
        {
          'model': 'Gemma 4 26B A4B',
          'modelId': 'gemma-4-26b-a4b',
          'developer': 'Google',
          'effort': 'thinking',
          'score': 3.87,
          'extras': {
            'Index': '46.1',
            'Model released': '2026-04-02'
          },
          'configs': 1
        },
        {
          'model': 'North Mini Code',
          'modelId': 'north-mini-code',
          'developer': 'Cohere',
          'effort': 'default',
          'score': 0.84,
          'extras': {
            'Index': '39.9',
            'Model released': '2026-06-09'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Small 4',
          'modelId': 'mistral-small-4',
          'developer': 'Mistral AI',
          'effort': 'thinking',
          'score': 0.59,
          'extras': {
            'Index': '40.1',
            'Model released': '2026-03-16'
          },
          'configs': 1
        },
        {
          'model': 'Command A+',
          'modelId': 'command-a-plus',
          'developer': 'Cohere',
          'effort': 'default',
          'score': 0.55,
          'extras': {
            'Index': '45.8',
            'Model released': '2026-05-20'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 4 E4B',
          'modelId': 'gemma-4-e4b',
          'developer': 'Google',
          'effort': 'thinking',
          'score': 0.27,
          'extras': {
            'Index': '37.8',
            'Model released': '2026-04-03'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3.5 Lightning',
          'modelId': 'nemotron-3-5-lightning',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 0.2,
          'extras': {
            'Index': '40.0',
            'Model released': '2026-08-11'
          },
          'configs': 1
        },
        {
          'model': 'LFM3-VL-2B',
          'modelId': 'lfm3-vl-2b',
          'developer': 'Liquid AI',
          'effort': 'default',
          'score': 0.05,
          'extras': {
            'Index': '30.4',
            'Model released': '2026-10-27'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'tbench',
      'id': 'terminal_bench',
      'url': 'https://www.benchleader.com/zh/benchmarks/terminal_bench',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'max',
          'score': 27.58,
          'extras': {
            'Index': '–',
            'Scaffold': 'Claude Code',
            'Run cost': '$$718.40',
            'Published': '2026-11-13'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3.5 Super VL 120B A12B',
          'modelId': 'nemotron-3-5-super-vl-120b-a12b',
          'developer': 'NVIDIA',
          'effort': 'none',
          'score': 0.3,
          'extras': {
            'Index': '–',
            'Scaffold': 'mini-swe-agent',
            'Run cost': '$$167.29',
            'Published': '2026-11-13'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'tbscience',
      'id': 'vals_terminal_bench_science',
      'url': 'https://www.benchleader.com/zh/benchmarks/vals_terminal_bench_science',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'GPT-6.3 Astra',
          'modelId': 'gpt-6-3-astra',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 81.43,
          'extras': {
            'Index': '80.8',
            'Cost per task': '$$15.19',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6.2 Astra',
          'modelId': 'gpt-6-2-astra',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 81.43,
          'extras': {
            'Index': '73.9',
            'Cost per task': '$$11.08',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 4 Neon',
          'modelId': 'gemini-4-neon',
          'developer': 'Google',
          'effort': 'xhigh',
          'score': 68.57,
          'extras': {
            'Index': '78.4',
            'Cost per task': '$$13.74',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6 Astra',
          'modelId': 'gpt-6-astra',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 68.57,
          'extras': {
            'Index': '72.1',
            'Cost per task': '$$20.80',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6.2 Sol',
          'modelId': 'gpt-6-2-sol',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 67.14,
          'extras': {
            'Index': '74.1',
            'Cost per task': '$$2.53',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6.1 Sol',
          'modelId': 'gpt-6-1-sol',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 57.14,
          'extras': {
            'Index': '71.8',
            'Cost per task': '$$3.44',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Claude Opus 5.5',
          'modelId': 'claude-opus-5-5',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 50,
          'extras': {
            'Index': '77.3',
            'Cost per task': '$$19.12',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Claude Sonnet 5.5',
          'modelId': 'claude-sonnet-5-5',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 50,
          'extras': {
            'Index': '73.1',
            'Cost per task': '$$19.57',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 4 Argon',
          'modelId': 'gemini-4-argon',
          'developer': 'Google',
          'effort': 'high',
          'score': 48.57,
          'extras': {
            'Index': '71.2',
            'Cost per task': '$$44.90',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Claude Fable 5.1',
          'modelId': 'claude-fable-5-1',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 40,
          'extras': {
            'Index': '70.6',
            'Cost per task': '$$38.01',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Muse Wonder Full',
          'modelId': 'muse-wonder-full',
          'developer': 'Meta',
          'effort': 'max',
          'score': 38.57,
          'extras': {
            'Index': '72.6',
            'Cost per task': '$$22.81',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6 Sol',
          'modelId': 'gpt-6-sol',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 31.43,
          'extras': {
            'Index': '67.7',
            'Cost per task': '$$5.82',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Muse Wonder',
          'modelId': 'muse-wonder',
          'developer': 'Meta',
          'effort': 'max',
          'score': 22.86,
          'extras': {
            'Index': '66.7',
            'Cost per task': '$$19.61',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.8 Max',
          'modelId': 'qwen3-8-max',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 14.29,
          'extras': {
            'Index': '64.9',
            'Cost per task': '$$16.68',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Ergo 1.0',
          'modelId': 'ergo-1-0',
          'developer': 'Amazon',
          'effort': 'default',
          'score': 14.29,
          'extras': {
            'Index': '60.0',
            'Cost per task': '$$3.67',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Claude Haiku 5.5',
          'modelId': 'claude-haiku-5-5',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 11.43,
          'extras': {
            'Index': '62.9',
            'Cost per task': '$$4.52',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.7',
          'modelId': 'grok-4-7',
          'developer': 'SpaceXSI',
          'effort': 'xhigh',
          'score': 11.43,
          'extras': {
            'Index': '60.7',
            'Cost per task': '$$17.04',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Muse Spark 1.3',
          'modelId': 'muse-spark-1-3',
          'developer': 'Meta',
          'effort': 'max',
          'score': 10,
          'extras': {
            'Index': '65.4',
            'Cost per task': '$$6.09',
            'Published': '2026-12-21'
          },
          'configs': 2
        },
        {
          'model': 'Gemini 3.8 Flash',
          'modelId': 'gemini-3-8-flash',
          'developer': 'Google',
          'effort': 'high',
          'score': 8.57,
          'extras': {
            'Index': '64.9',
            'Cost per task': '$$5.64',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.7 Flash',
          'modelId': 'gemini-3-7-flash',
          'developer': 'Google',
          'effort': 'high',
          'score': 7.14,
          'extras': {
            'Index': '65.0',
            'Cost per task': '$$7.19',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.5 Flash',
          'modelId': 'gemini-3-5-flash',
          'developer': 'Google',
          'effort': 'high',
          'score': 5.71,
          'extras': {
            'Index': '63.6',
            'Cost per task': '$$3.80',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.6 Flash',
          'modelId': 'gemini-3-6-flash',
          'developer': 'Google',
          'effort': 'high',
          'score': 5.71,
          'extras': {
            'Index': '63.0',
            'Cost per task': '$$4.39',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Step 5 Preview',
          'modelId': 'step-5-preview',
          'developer': 'StepFun',
          'effort': 'default',
          'score': 5.71,
          'extras': {
            'Index': '59.7',
            'Cost per task': '$$4.25',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Claude Sonnet 5',
          'modelId': 'claude-sonnet-5',
          'developer': 'Anthropic',
          'effort': 'max',
          'score': 5.71,
          'extras': {
            'Index': '59.3',
            'Cost per task': '$$30.30',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Ember-1',
          'modelId': 'ember-1',
          'developer': 'Fireworks AI',
          'effort': 'default',
          'score': 5.71,
          'extras': {
            'Index': '–',
            'Cost per task': '$$30.76',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Flash',
          'modelId': 'deepseek-v4-flash',
          'developer': 'DeepSeek',
          'effort': 'high',
          'score': 4.29,
          'extras': {
            'Index': '59.3',
            'Cost per task': '$$1.10',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Pro',
          'modelId': 'deepseek-v4-pro',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 4.29,
          'extras': {
            'Index': '59.1',
            'Cost per task': '$$4.63',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GPT-6 Luna',
          'modelId': 'gpt-6-luna',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 4.29,
          'extras': {
            'Index': '59.0',
            'Cost per task': '$$0.241',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'MiMo-V2.6-Flash',
          'modelId': 'mimo-v2-6-flash',
          'developer': 'Xiaomi',
          'effort': 'default',
          'score': 4.29,
          'extras': {
            'Index': '58.8',
            'Cost per task': '$$0.244',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.1 Pro',
          'modelId': 'gemini-3-1-pro',
          'developer': 'Google',
          'effort': 'high',
          'score': 2.86,
          'extras': {
            'Index': '63.2',
            'Cost per task': '$$5.91',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'MiMo-V2.6-Pro',
          'modelId': 'mimo-v2-6-pro',
          'developer': 'Xiaomi',
          'effort': 'default',
          'score': 2.86,
          'extras': {
            'Index': '61.2',
            'Cost per task': '$$0.621',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Inkling 2 Small',
          'modelId': 'inkling-2-small',
          'developer': 'Thinking Machines',
          'effort': 'default',
          'score': 2.86,
          'extras': {
            'Index': '58.1',
            'Cost per task': '$$5.55',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'GLM-5.3-Flash',
          'modelId': 'glm-5-3-flash',
          'developer': 'Zhipu AI',
          'effort': 'max',
          'score': 2.86,
          'extras': {
            'Index': '57.5',
            'Cost per task': '$$0.524',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4.1 Flash',
          'modelId': 'deepseek-v4-1-flash',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 1.43,
          'extras': {
            'Index': '62.2',
            'Cost per task': '$$0.473',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Beam 1.0',
          'modelId': 'reflection-beam',
          'developer': 'Reflection',
          'effort': 'default',
          'score': 1.43,
          'extras': {
            'Index': '53.9',
            'Cost per task': '–',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.8 27B',
          'modelId': 'qwen3-8-27b',
          'developer': 'Alibaba',
          'effort': 'xhigh',
          'score': 0,
          'extras': {
            'Index': '56.5',
            'Cost per task': '$$11.14',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Inkling 2 Mini',
          'modelId': 'inkling-2-mini',
          'developer': 'Thinking Machines',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '50.7',
            'Cost per task': '$$4.57',
            'Published': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Mercury 2.5',
          'modelId': 'mercury-2-5',
          'developer': 'Inception',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '–',
            'Cost per task': '$$0.178',
            'Published': '2026-12-21'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'tbscience',
      'id': 'aa_terminalbench_science',
      'url': 'https://www.benchleader.com/zh/benchmarks/aa_terminalbench_science',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Gemini 4 Carbon',
          'modelId': 'gemini-4-carbon',
          'developer': 'Google',
          'effort': 'high',
          'score': 65.71,
          'extras': {
            'Index': '77.2',
            'Model released': '2026-10-28'
          },
          'configs': 3
        },
        {
          'model': 'GPT-6.1 Terra',
          'modelId': 'gpt-6-1-terra',
          'developer': 'OpenAI',
          'effort': 'max',
          'score': 58.1,
          'extras': {
            'Index': '69.5',
            'Model released': '2026-10-26'
          },
          'configs': 6
        },
        {
          'model': 'Gemini 4 Hydrogen',
          'modelId': 'gemini-4-hydrogen',
          'developer': 'Google',
          'effort': 'xhigh',
          'score': 55.24,
          'extras': {
            'Index': '72.6',
            'Model released': '2026-11-12'
          },
          'configs': 4
        },
        {
          'model': 'DeepSeek V4.1 Flash 1214',
          'modelId': 'deepseek-v4-1-flash-1214',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 41.43,
          'extras': {
            'Index': '64.6',
            'Model released': '2026-12-14'
          },
          'configs': 2
        },
        {
          'model': 'Ling 3.3 Flash',
          'modelId': 'ling-3-3-flash',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 39.05,
          'extras': {
            'Index': '–',
            'Model released': '2026-12-25'
          },
          'configs': 1
        },
        {
          'model': 'SubQ Savant 1.5',
          'modelId': 'subq-savant-1-5',
          'developer': 'Subquadratic',
          'effort': 'max',
          'score': 32.86,
          'extras': {
            'Index': '–',
            'Model released': '2026-12-21'
          },
          'configs': 1
        },
        {
          'model': 'Muse Ember 1.1',
          'modelId': 'muse-ember-1-1',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 30,
          'extras': {
            'Index': '62.0',
            'Model released': '2026-12-08'
          },
          'configs': 3
        },
        {
          'model': 'GLM-5.4',
          'modelId': 'glm-5-4',
          'developer': 'Zhipu AI',
          'effort': 'max',
          'score': 24.76,
          'extras': {
            'Index': '62.9',
            'Model released': '2026-12-02'
          },
          'configs': 3
        },
        {
          'model': 'Qwen4 Max',
          'modelId': 'qwen4',
          'developer': 'Alibaba',
          'effort': 'xhigh',
          'score': 23.33,
          'extras': {
            'Index': '66.3',
            'Model released': '2026-11-16'
          },
          'configs': 1
        },
        {
          'model': 'Mistral 5 Flash',
          'modelId': 'mistral-5-flash',
          'developer': 'Mistral AI',
          'effort': 'max',
          'score': 23.33,
          'extras': {
            'Index': '62.7',
            'Model released': '2026-12-17'
          },
          'configs': 1
        },
        {
          'model': 'Beam 2.0 (Pre-RL Checkpoint)',
          'modelId': 'reflection-beam-2-0-pre-rl-checkpoint',
          'developer': 'Reflection',
          'effort': 'default',
          'score': 23.33,
          'extras': {
            'Index': '52.9',
            'Model released': '2026-12-11'
          },
          'configs': 1
        },
        {
          'model': 'Step 5',
          'modelId': 'step-5',
          'developer': 'StepFun',
          'effort': 'default',
          'score': 22.86,
          'extras': {
            'Index': '63.1',
            'Model released': '2026-11-30'
          },
          'configs': 1
        },
        {
          'model': 'Muse Ember',
          'modelId': 'muse-ember',
          'developer': 'Meta',
          'effort': 'max',
          'score': 20,
          'extras': {
            'Index': '61.0',
            'Model released': '2026-11-09'
          },
          'configs': 2
        },
        {
          'model': 'Ling 3.2 Flash',
          'modelId': 'ling-3-2-flash',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 19.52,
          'extras': {
            'Index': '54.2',
            'Model released': '2026-12-05'
          },
          'configs': 1
        },
        {
          'model': 'Mistral 5 Nano',
          'modelId': 'mistral-5-nano',
          'developer': 'Mistral AI',
          'effort': 'max',
          'score': 19.05,
          'extras': {
            'Index': '58.9',
            'Model released': '2026-12-17'
          },
          'configs': 1
        },
        {
          'model': 'Muse Glimmer 1.5',
          'modelId': 'muse-glimmer-1-5',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 18.1,
          'extras': {
            'Index': '57.9',
            'Model released': '2026-12-18'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4.1 Flash 1017',
          'modelId': 'deepseek-v4-1-flash-1017',
          'developer': 'DeepSeek',
          'effort': 'max',
          'score': 13.81,
          'extras': {
            'Index': '63.2',
            'Model released': '2026-10-17'
          },
          'configs': 3
        },
        {
          'model': 'ERNIE 5.5 Flash Preview',
          'modelId': 'ernie-5-5-flash',
          'developer': 'Baidu',
          'effort': 'high',
          'score': 13.33,
          'extras': {
            'Index': '54.9',
            'Model released': '2026-11-23'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.8 Flash Next',
          'modelId': 'qwen3-8-flash-next',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 7.14,
          'extras': {
            'Index': '60.0',
            'Model released': '2026-08-26'
          },
          'configs': 1
        },
        {
          'model': 'Nex N3-Flash-Preview',
          'modelId': 'nex-n3-flash',
          'developer': 'Nex-AGI',
          'effort': 'max',
          'score': 6.19,
          'extras': {
            'Index': '–',
            'Model released': '2026-12-11'
          },
          'configs': 1
        },
        {
          'model': 'Quasar 1.2 358B',
          'modelId': 'quasar-1-2-358b',
          'developer': 'Multiverse Computing',
          'effort': 'max',
          'score': 6.19,
          'extras': {
            'Index': '–',
            'Model released': '2026-10-07'
          },
          'configs': 1
        },
        {
          'model': 'Qwen4 35B A3B',
          'modelId': 'qwen4-35b-a3b',
          'developer': 'Alibaba',
          'effort': 'xhigh',
          'score': 5.24,
          'extras': {
            'Index': '52.4',
            'Model released': '2026-12-04'
          },
          'configs': 4
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 4.76,
          'extras': {
            'Index': '56.4',
            'Model released': '2026-10-06'
          },
          'configs': 1
        },
        {
          'model': 'Ling 3.1 Flash 1019',
          'modelId': 'ling-3-1-flash-1019',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 4.29,
          'extras': {
            'Index': '57.3',
            'Model released': '2026-10-22'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 1029',
          'modelId': 'mistral-large-4-1029',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 4.29,
          'extras': {
            'Index': '53.3',
            'Model released': '2026-10-29'
          },
          'configs': 2
        },
        {
          'model': 'Hy4 Flash',
          'modelId': 'hy4-flash',
          'developer': 'Tencent',
          'effort': 'high',
          'score': 4.29,
          'extras': {
            'Index': '50.3',
            'Model released': '2026-11-16'
          },
          'configs': 1
        },
        {
          'model': 'Agnes 2.5 Pro Theta',
          'modelId': 'agnes-2-5-pro-theta',
          'developer': 'Sapiens AI',
          'effort': 'default',
          'score': 3.81,
          'extras': {
            'Index': '56.5',
            'Model released': '2026-11-07'
          },
          'configs': 1
        },
        {
          'model': 'JoyAI-VL Preview',
          'modelId': 'joyai-vl',
          'developer': 'Joy Future Academy',
          'effort': 'max',
          'score': 3.81,
          'extras': {
            'Index': '–',
            'Model released': '2026-11-17'
          },
          'configs': 1
        },
        {
          'model': 'Ling 3.2 Air',
          'modelId': 'ling-3-2-air',
          'developer': 'Ant Group',
          'effort': 'default',
          'score': 3.81,
          'extras': {
            'Index': '–',
            'Model released': '2026-11-23'
          },
          'configs': 1
        },
        {
          'model': 'MiniMax M3.1 Flash',
          'modelId': 'minimax-m3-1-flash',
          'developer': 'MiniMax',
          'effort': 'max',
          'score': 3.33,
          'extras': {
            'Index': '57.7',
            'Model released': '2026-10-19'
          },
          'configs': 1
        },
        {
          'model': 'Solar Mini 4.5',
          'modelId': 'solar-mini-4-5',
          'developer': 'Upstage',
          'effort': 'max',
          'score': 3.33,
          'extras': {
            'Index': '52.3',
            'Model released': '2026-12-08'
          },
          'configs': 1
        },
        {
          'model': 'Muse Spark Open',
          'modelId': 'muse-spark-open',
          'developer': 'Meta',
          'effort': 'xhigh',
          'score': 1.9,
          'extras': {
            'Index': '64.0',
            'Model released': '2026-10-15'
          },
          'configs': 1
        },
        {
          'model': 'Nanbeige4.3-33B',
          'modelId': 'nanbeige4-3-33b',
          'developer': 'Nanbeige',
          'effort': 'default',
          'score': 0.95,
          'extras': {
            'Index': '–',
            'Model released': '2026-10-25'
          },
          'configs': 1
        },
        {
          'model': 'MiniMax M3',
          'modelId': 'minimax-m3',
          'developer': 'MiniMax',
          'effort': 'default',
          'score': 0.48,
          'extras': {
            'Index': '57.5',
            'Model released': '2026-06-01'
          },
          'configs': 1
        },
        {
          'model': 'Apodex 1.1',
          'modelId': 'apodex-1-1',
          'developer': 'Apodex',
          'effort': 'default',
          'score': 0.48,
          'extras': {
            'Index': '52.0',
            'Model released': '2026-08-30'
          },
          'configs': 1
        },
        {
          'model': 'Nanbeige4.3-3B',
          'modelId': 'nanbeige4-3-3b',
          'developer': 'Nanbeige',
          'effort': 'default',
          'score': 0.48,
          'extras': {
            'Index': '–',
            'Model released': '2026-12-10'
          },
          'configs': 1
        },
        {
          'model': 'K2 Horizon 375B A23B',
          'modelId': 'k2-horizon-375b-a23b',
          'developer': 'MBZUAI',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '54.6',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'Inkling',
          'modelId': 'inkling',
          'developer': 'Thinking Machines',
          'effort': 'xhigh',
          'score': 0,
          'extras': {
            'Index': '54.2',
            'Model released': '2026-07-15'
          },
          'configs': 2
        },
        {
          'model': 'Inkling Small',
          'modelId': 'inkling-small',
          'developer': 'Thinking Machines',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '53.9',
            'Model released': '2026-07-30'
          },
          'configs': 2
        },
        {
          'model': 'Nemotron 3 Ultra',
          'modelId': 'nemotron-3-ultra',
          'developer': 'NVIDIA',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '53.0',
            'Model released': '2026-06-04'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.5 Flash-Lite',
          'modelId': 'gemini-3-5-flash-lite',
          'developer': 'Google',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '52.1',
            'Model released': '2026-07-21'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.1 Flash-Lite',
          'modelId': 'gemini-3-1-flash-lite',
          'developer': 'Google',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '51.8',
            'Model released': '2026-03-03'
          },
          'configs': 1
        },
        {
          'model': 'Solar Pro 4',
          'modelId': 'solar-pro4',
          'developer': 'Upstage',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '50.9',
            'Model released': '2026-08-06'
          },
          'configs': 1
        },
        {
          'model': 'K2 Horizon MoVA 36B A4B',
          'modelId': 'k2-horizon-mova-36b-a4b',
          'developer': 'MBZUAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '50.6',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'JT-4.1 Flash 236B A21B',
          'modelId': 'jt-4-1-flash-236b-a21b',
          'developer': 'China Mobile',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '50.2',
            'Model released': '2026-11-11'
          },
          'configs': 1
        },
        {
          'model': 'Muse Glimmer',
          'modelId': 'muse-glimmer',
          'developer': 'Meta',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '49.7',
            'Model released': '2026-08-10'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 4 31B',
          'modelId': 'gemma-4-31b',
          'developer': 'Google',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '49.3',
            'Model released': '2026-04-02'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3.5 Super VL 120B A12B',
          'modelId': 'nemotron-3-5-super-vl-120b-a12b',
          'developer': 'NVIDIA',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '48.6',
            'Model released': '2026-10-15'
          },
          'configs': 1
        },
        {
          'model': 'K2 Horizon 7B',
          'modelId': 'k2-horizon-7b',
          'developer': 'MBZUAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '47.5',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Medium 3.5',
          'modelId': 'mistral-medium-3-5',
          'developer': 'Mistral AI',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '46.8',
            'Model released': '2026-04-29'
          },
          'configs': 1
        },
        {
          'model': 'gpt-oss-120b',
          'modelId': 'gpt-oss-120b',
          'developer': 'OpenAI',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '46.7',
            'Model released': '2025-08-05'
          },
          'configs': 1
        },
        {
          'model': 'Claude Haiku 4.5',
          'modelId': 'claude-haiku-4-5',
          'developer': 'Anthropic',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '46.6',
            'Model released': '2025-10-15'
          },
          'configs': 1
        },
        {
          'model': 'A.X K2',
          'modelId': 'a-x-k2',
          'developer': 'SK Telecom',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '46.6',
            'Model released': '2026-08-12'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 4 26B A4B',
          'modelId': 'gemma-4-26b-a4b',
          'developer': 'Google',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '46.1',
            'Model released': '2026-04-02'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 4 12B',
          'modelId': 'gemma-4-12b',
          'developer': 'Google',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '46.0',
            'Model released': '2026-06-03'
          },
          'configs': 1
        },
        {
          'model': 'Command A+',
          'modelId': 'command-a-plus',
          'developer': 'Cohere',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '45.8',
            'Model released': '2026-05-20'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.2 30B',
          'modelId': 'granite-4-2-30b',
          'developer': 'IBM',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '45.2',
            'Model released': '2026-08-25'
          },
          'configs': 1
        },
        {
          'model': 'K2 Horizon 3.7B',
          'modelId': 'k2-horizon-3-7b',
          'developer': 'MBZUAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '44.3',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'K-EXAONE 2.0',
          'modelId': 'k-exaone-2-0',
          'developer': 'LG AI Research',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '43.8',
            'Model released': '2026-08-12'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.2 8B',
          'modelId': 'granite-4-2-8b',
          'developer': 'IBM',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '41.4',
            'Model released': '2026-08-25'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Small 4',
          'modelId': 'mistral-small-4',
          'developer': 'Mistral AI',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '40.1',
            'Model released': '2026-03-16'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3.5 Lightning',
          'modelId': 'nemotron-3-5-lightning',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '40.0',
            'Model released': '2026-08-11'
          },
          'configs': 1
        },
        {
          'model': 'North Mini Code',
          'modelId': 'north-mini-code',
          'developer': 'Cohere',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '39.9',
            'Model released': '2026-06-09'
          },
          'configs': 1
        },
        {
          'model': 'Granite 4.2 3B',
          'modelId': 'granite-4-2-3b',
          'developer': 'IBM',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '38.9',
            'Model released': '2026-08-25'
          },
          'configs': 1
        },
        {
          'model': 'Gemma 4 E4B',
          'modelId': 'gemma-4-e4b',
          'developer': 'Google',
          'effort': 'thinking',
          'score': 0,
          'extras': {
            'Index': '37.8',
            'Model released': '2026-04-03'
          },
          'configs': 1
        },
        {
          'model': 'Nemotron 3 Nano 4B',
          'modelId': 'nemotron-3-nano-4b',
          'developer': 'NVIDIA',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '34.7',
            'Model released': '2026-03-16'
          },
          'configs': 1
        },
        {
          'model': 'LFM3-VL-2B',
          'modelId': 'lfm3-vl-2b',
          'developer': 'Liquid AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '30.4',
            'Model released': '2026-10-27'
          },
          'configs': 1
        },
        {
          'model': 'K2 Horizon 0.9B',
          'modelId': 'k2-horizon-0-9b',
          'developer': 'MBZUAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '30.3',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'K2 Horizon 32B',
          'modelId': 'k2-horizon-32b',
          'developer': 'MBZUAI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-09-03'
          },
          'configs': 1
        },
        {
          'model': 'LFM3-1.7B',
          'modelId': 'lfm3-1-7b',
          'developer': 'Liquid AI',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-10-27'
          },
          'configs': 1
        },
        {
          'model': 'Mi:dm K 3.0 Pro',
          'modelId': 'midm-k-3-0-pro',
          'developer': 'KT',
          'effort': 'high',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-11-29'
          },
          'configs': 1
        },
        {
          'model': 'MiniCPM5-15B-A2.5B',
          'modelId': 'minicpm5-15b-a2-5b',
          'developer': 'OpenBMB',
          'effort': 'default',
          'score': 0,
          'extras': {
            'Index': '–',
            'Model released': '2026-12-03'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'arena_webdev',
      'id': 'lmarena_webdev',
      'url': 'https://www.benchleader.com/zh/benchmarks/lmarena_webdev',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Qwen4 Max',
          'modelId': 'qwen4',
          'developer': 'Alibaba',
          'effort': 'xhigh',
          'score': 1735.9,
          'extras': {
            'Index': '66.3',
            'Published': '2026-12-23',
            'Price /1M': '$$2.25'
          },
          'configs': 1
        },
        {
          'model': 'Muse Ember',
          'modelId': 'muse-ember',
          'developer': 'Meta',
          'effort': 'max',
          'score': 1584,
          'extras': {
            'Index': '61.0',
            'Published': '2026-12-23',
            'Price /1M': '$$0.200'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': 1571.5,
          'extras': {
            'Index': '56.4',
            'Published': '2026-12-23',
            'Price /1M': '$$1.05'
          },
          'configs': 1
        },
        {
          'model': 'Seed2.1 Pro',
          'modelId': 'seed2-1-pro',
          'developer': 'ByteDance',
          'effort': 'default',
          'score': 1517.6,
          'extras': {
            'Index': '–',
            'Published': '2026-12-23',
            'Price /1M': '–'
          },
          'configs': 1
        },
        {
          'model': 'Qwen3.7 Max Preview',
          'modelId': 'qwen3-7-max-0517',
          'developer': 'Alibaba',
          'effort': 'default',
          'score': 1516.3,
          'extras': {
            'Index': '61.8',
            'Published': '2026-12-23',
            'Price /1M': '–'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Pro 0424',
          'modelId': 'deepseek-v4-pro-0424',
          'developer': 'DeepSeek',
          'effort': 'high',
          'score': 1463.6,
          'extras': {
            'Index': '59.6',
            'Published': '2026-12-23',
            'Price /1M': '$$1.93'
          },
          'configs': 2
        },
        {
          'model': 'Gemini 3.1 Pro',
          'modelId': 'gemini-3-1-pro',
          'developer': 'Google',
          'effort': 'default',
          'score': 1446.6,
          'extras': {
            'Index': '61.6',
            'Published': '2026-12-23',
            'Price /1M': '$$4.50'
          },
          'configs': 1
        },
        {
          'model': 'DeepSeek V4 Flash 0420',
          'modelId': 'deepseek-v4-flash-0420',
          'developer': 'DeepSeek',
          'effort': 'high',
          'score': 1430.9,
          'extras': {
            'Index': '58.4',
            'Published': '2026-12-23',
            'Price /1M': '$$0.117'
          },
          'configs': 1
        },
        {
          'model': 'Grok 4.20',
          'modelId': 'grok-4-20',
          'developer': 'SpaceXSI',
          'effort': 'thinking',
          'score': 1376.5,
          'extras': {
            'Index': '58.7',
            'Published': '2026-12-23',
            'Price /1M': '$$1.56'
          },
          'configs': 1
        }
      ]
    },
    {
      'target': 'arena_agent',
      'id': 'lmarena_agent',
      'url': 'https://www.benchleader.com/zh/benchmarks/lmarena_agent',
      'dataDate': '2026-12-28',
      'rows': [
        {
          'model': 'Qwen4 Max',
          'modelId': 'qwen4',
          'developer': 'Alibaba',
          'effort': 'xhigh',
          'score': 6.6,
          'extras': {
            'Index': '66.3',
            'Cost per task': '$$1.91',
            'Tokens per task': '56k',
            'Published': '2026-12-23'
          },
          'configs': 1
        },
        {
          'model': 'Muse Ember',
          'modelId': 'muse-ember',
          'developer': 'Meta',
          'effort': 'max',
          'score': 0.3,
          'extras': {
            'Index': '61.0',
            'Cost per task': '$$0.020',
            'Tokens per task': '11k',
            'Published': '2026-12-23'
          },
          'configs': 1
        },
        {
          'model': 'Mistral Large 4 Preview',
          'modelId': 'mistral-large-4',
          'developer': 'Mistral AI',
          'effort': 'default',
          'score': -7.5,
          'extras': {
            'Index': '56.4',
            'Cost per task': '$$0.404',
            'Tokens per task': '33k',
            'Published': '2026-12-23'
          },
          'configs': 1
        },
        {
          'model': 'Gemini 3.1 Pro',
          'modelId': 'gemini-3-1-pro',
          'developer': 'Google',
          'effort': 'default',
          'score': -10.3,
          'extras': {
            'Index': '61.6',
            'Cost per task': '$$0.587',
            'Tokens per task': '14k',
            'Published': '2026-12-23'
          },
          'configs': 1
        }
      ]
    }
  ]
};
