// 数据源:套餐与月价 codingplan.fyi(开源 MIT);额度补充 realapipricing.com(开源 MIT,https://github.com/Fei2411/real-api-pricing),更新于 2026-12-28
// 来源:https://www.codingplan.fyi/plans.json(内嵌 planModels)、config.json、models.json、platforms.json;补充:https://realapipricing.com/data/points.json
// 字段说明:groups[]=精选模型分组比价行(旧视图);plans[]=全部在售/受限套餐目录
//   (slug/name/platform/status/billing/origin/fee/currency/feeCny/models[]);
//   models[]={m 模型名/t 档位/u ¥每百万token/q 四档月可用额度(百万token)/
//   s 额度来源(c=codingplan,r=realapi)/w 源口径/x 仅单一实测值/d 数据日期};
//   q 顺序 = cacheRatios [0,0.5,0.95,0.99],无法换算的档位为 null。
// 口径:输出固定 0.5%;codingplan 以 95% 月额度按混合价换算,realapi 用 list_blended 反推;
//   美元按 6.8 折算;action 推广链接已丢弃,购买请前往源站。
window.CODINGPLAN = {
  'source': 'Coding Plan 对比(codingplan.fyi) + 额度补充(realapipricing.com)',
  'url': 'https://www.codingplan.fyi/plans.json',
  'officialUrl': 'https://www.codingplan.fyi/?view=usage',
  'supplementUrl': 'https://realapipricing.com/data/points.json',
  'updated': '2026-12-28',
  'siteUpdated': '2026.12.23',
  'refreshedAt': '2026-12-28 15:09',
  'usdToCnyRate': 6.8,
  'stats': {
    'groups': 2,
    'rows': 373,
    'points': 2123,
    'aliasMatched': 17,
    'addedPlans': 66,
    'rowsFromRealapi': 137,
    'priceMismatch': 0,
    'skippedTiered': 22,
    'duplicates': 0,
    'emptyPlans': 47,
    'plans': 172,
    'fromCodingplan': 106,
    'fromRealapi': 66,
    'plansRows': 2347,
    'realapi': {
      'points': 450,
      'plans': 83,
      'rows': 351,
      'fixed': 105,
      'duplicates': 34,
      'skipped': 34
    }
  },
  'presetTitle': '精选模型价格与用量',
  'presetDesc': '订阅套餐与按量 API 使用同一口径比较综合单价；用量为参考值，各模型额度不相加。',
  'caliberNote': '统一口径：有具体输入、输出、缓存价格的为计算得出，其余按实测数据换算，实测尽量构造 95% 缓存命中率和 0.5% 的输出占比。',
  'desc': '套餐比价快照：按用量、缓存占比、平台、品牌、购买地区与使用时段筛选全部在售套餐，对比月费、月可用额度、每亿单价与官方价折扣，并支持性价比排序；另保留精选模型分列对比，ModelDial 平台与额度数据已并入全部套餐。',
  'cacheRatios': [
    0,
    0.5,
    0.95,
    0.99
  ],
  'workload': {
    'cacheHitRate': 0.95,
    'outputRatio': 0.005
  },
  'sources': [
    {
      'id': 'codingplan',
      'name': 'codingplan.fyi',
      'url': 'https://www.codingplan.fyi/?view=usage',
      'license': '开源数据(MIT,见源站)'
    },
    {
      'id': 'realapi',
      'name': 'realapipricing.com',
      'url': 'https://realapipricing.com/',
      'repo': 'https://github.com/Fei2411/real-api-pricing',
      'license': 'MIT',
      'generatedAt': '2026-12-28'
    }
  ],
  'groups': [
    {
      'id': 'high-volume-models',
      'title': '甜品级模型',
      'kind': 'multi',
      'desc': '包含：DeepSeek-V4.1-Flash、DeepSeek-V4-Flash-0731、GLM-5.3-Flash、GPT-6-Luna、Kimi-K2.8-Preview、MiniMax-M3.1-Flash-Preview',
      'rows': [
        {
          'platform': 'Codex',
          'model': 'GPT-6-Luna',
          'plan': 'Pro $100',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥0.3567 / 亿',
          'usage': '1,906.2亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Luna',
          'plan': 'Pro $200',
          'qualifier': '',
          'price': '¥1,360 / 月',
          'unit': '¥0.3567 / 亿',
          'usage': '3,812.4亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Luna',
          'plan': 'Pro $500',
          'qualifier': '',
          'price': '¥3,400 / 月',
          'unit': '¥0.3567 / 亿',
          'usage': '9,531.1亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Luna',
          'plan': 'Plus',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥0.7135 / 亿',
          'usage': '190.6亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Luna',
          'plan': 'Pro $100',
          'qualifier': '[Fast]',
          'price': '¥680 / 月',
          'unit': '¥0.8918 / 亿',
          'usage': '762.5亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Luna',
          'plan': 'Pro $200',
          'qualifier': '[Fast]',
          'price': '¥1,360 / 月',
          'unit': '¥0.8918 / 亿',
          'usage': '1,525亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Luna',
          'plan': 'Pro $500',
          'qualifier': '[Fast]',
          'price': '¥3,400 / 月',
          'unit': '¥0.8918 / 亿',
          'usage': '3,812.4亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Go',
          'qualifier': '[谷]',
          'price': '¥6.8 / 月',
          'unit': '¥1.5071 / 亿',
          'usage': '4.51亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'GOAT',
          'qualifier': '[谷]',
          'price': '¥68 / 月',
          'unit': '¥1.5071 / 亿',
          'usage': '45.1亿',
          'featured': false
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Luna',
          'plan': 'Plus',
          'qualifier': '[Fast]',
          'price': '¥136 / 月',
          'unit': '¥1.7836 / 亿',
          'usage': '76.2亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Luna',
          'plan': 'Go',
          'qualifier': '[≤272K]',
          'price': '¥6.8 / 月',
          'unit': '¥1.9185 / 亿',
          'usage': '3.54亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Pro',
          'qualifier': '[谷]',
          'price': '¥312 / 月',
          'unit': '¥2.5627 / 亿',
          'usage': '121.7亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '[谷]',
          'price': '¥136 / 月',
          'unit': '¥2.5837 / 亿',
          'usage': '52.6亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GLM-5.3-Flash',
          'plan': 'Go',
          'qualifier': '',
          'price': '¥6.8 / 月',
          'unit': '¥2.6058 / 亿',
          'usage': '2.61亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GLM-5.3-Flash',
          'plan': 'GOAT',
          'qualifier': '',
          'price': '¥68 / 月',
          'unit': '¥2.6058 / 亿',
          'usage': '26.1亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Standard',
          'qualifier': '[谷]',
          'price': '¥139 / 月',
          'unit': '¥2.8543 / 亿',
          'usage': '48.7亿',
          'featured': true
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Essential',
          'qualifier': '[谷]',
          'price': '¥79 / 月',
          'unit': '¥2.8839 / 亿',
          'usage': '27.4亿',
          'featured': true
        },
        {
          'platform': 'Ollama',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Max',
          'qualifier': '[谷]',
          'price': '¥680 / 月',
          'unit': '¥3.0143 / 亿',
          'usage': '225.6亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Go',
          'qualifier': '[峰]',
          'price': '¥6.8 / 月',
          'unit': '¥3.0143 / 亿',
          'usage': '2.26亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'GOAT',
          'qualifier': '[峰]',
          'price': '¥68 / 月',
          'unit': '¥3.0143 / 亿',
          'usage': '22.6亿',
          'featured': false
        },
        {
          'platform': 'Ollama',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Pro',
          'qualifier': '[谷]',
          'price': '¥136 / 月',
          'unit': '¥3.0143 / 亿',
          'usage': '45.1亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Lite',
          'qualifier': '[谷]',
          'price': '¥39 / 月',
          'unit': '¥3.2034 / 亿',
          'usage': '12.2亿',
          'featured': true
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3-Flash',
          'plan': '新Max',
          'qualifier': '[谷]',
          'price': '¥1,078 / 月',
          'unit': '¥3.2906 / 亿',
          'usage': '327.6亿',
          'featured': true
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3-Flash',
          'plan': '新Max',
          'qualifier': '[谷]',
          'price': '¥1,142.4 / 月',
          'unit': '¥3.4872 / 亿',
          'usage': '327.6亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Luna',
          'plan': 'Go',
          'qualifier': '[>272K]',
          'price': '¥6.8 / 月',
          'unit': '¥3.6952 / 亿',
          'usage': '1.84亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '[谷]',
          'price': '¥312 / 月',
          'unit': '¥3.727 / 亿',
          'usage': '83.7亿',
          'featured': true
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3-Flash',
          'plan': '新Pro',
          'qualifier': '[谷]',
          'price': '¥538 / 月',
          'unit': '¥3.8319 / 亿',
          'usage': '140.4亿',
          'featured': true
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3-Flash',
          'plan': '新Pro',
          'qualifier': '[谷]',
          'price': '¥544 / 月',
          'unit': '¥3.8747 / 亿',
          'usage': '140.4亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Standard',
          'qualifier': '[谷]',
          'price': '¥139 / 月',
          'unit': '¥4.1511 / 亿',
          'usage': '33.5亿',
          'featured': true
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Essential',
          'qualifier': '[谷]',
          'price': '¥79 / 月',
          'unit': '¥4.1942 / 亿',
          'usage': '18.8亿',
          'featured': true
        },
        {
          'platform': 'OpenCode',
          'model': 'GLM-5.3-Flash',
          'plan': 'Go',
          'qualifier': '',
          'price': '¥68 / 月',
          'unit': '¥4.3429 / 亿',
          'usage': '15.7亿',
          'featured': true
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Lite',
          'qualifier': '[谷]',
          'price': '¥39 / 月',
          'unit': '¥4.6588 / 亿',
          'usage': '8.37亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'GLM-5.3-Flash',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥4.7377 / 亿',
          'usage': '28.7亿',
          'featured': false
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3-Flash',
          'plan': '新Lite',
          'qualifier': '[谷]',
          'price': '¥118 / 月',
          'unit': '¥5.0428 / 亿',
          'usage': '23.4亿',
          'featured': true
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Pro',
          'qualifier': '[峰]',
          'price': '¥312 / 月',
          'unit': '¥5.1254 / 亿',
          'usage': '60.9亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '[峰]',
          'price': '¥136 / 月',
          'unit': '¥5.1673 / 亿',
          'usage': '26.3亿',
          'featured': false
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3-Flash',
          'plan': '新Lite',
          'qualifier': '[谷]',
          'price': '¥122.4 / 月',
          'unit': '¥5.2308 / 亿',
          'usage': '23.4亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Standard',
          'qualifier': '[峰]',
          'price': '¥139 / 月',
          'unit': '¥5.7086 / 亿',
          'usage': '24.3亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Luna',
          'plan': 'GOAT',
          'qualifier': '[≤272K]',
          'price': '¥68 / 月',
          'unit': '¥5.7554 / 亿',
          'usage': '11.8亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Essential',
          'qualifier': '[峰]',
          'price': '¥79 / 月',
          'unit': '¥5.7679 / 亿',
          'usage': '13.7亿',
          'featured': true
        },
        {
          'platform': 'OpenCode',
          'model': 'GLM-5.3-Flash',
          'plan': 'Go Plus',
          'qualifier': '',
          'price': '¥272 / 月',
          'unit': '¥5.7906 / 亿',
          'usage': '47亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Max 10×',
          'qualifier': '[谷]',
          'price': '¥680 / 月',
          'unit': '¥6.0285 / 亿',
          'usage': '112.8亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Max 20×',
          'qualifier': '[谷]',
          'price': '¥1,360 / 月',
          'unit': '¥6.0285 / 亿',
          'usage': '225.6亿',
          'featured': false
        },
        {
          'platform': 'Ollama',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Max',
          'qualifier': '[峰]',
          'price': '¥680 / 月',
          'unit': '¥6.0285 / 亿',
          'usage': '112.8亿',
          'featured': false
        },
        {
          'platform': 'Ollama',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Pro',
          'qualifier': '[峰]',
          'price': '¥136 / 月',
          'unit': '¥6.0285 / 亿',
          'usage': '22.6亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6-Luna',
          'plan': 'Max',
          'qualifier': '[≤272K]',
          'price': '¥680 / 月',
          'unit': '¥6.1782 / 亿',
          'usage': '110.1亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Lite',
          'qualifier': '[峰]',
          'price': '¥39 / 月',
          'unit': '¥6.4067 / 亿',
          'usage': '6.09亿',
          'featured': true
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3-Flash',
          'plan': '新Max',
          'qualifier': '[峰]',
          'price': '¥1,078 / 月',
          'unit': '¥6.5812 / 亿',
          'usage': '163.8亿',
          'featured': true
        },
        {
          'platform': '字节·方舟 Coding Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥40 / 月',
          'unit': '¥6.6667 / 亿',
          'usage': '6亿',
          'featured': true
        },
        {
          'platform': '字节·方舟 Coding Plan',
          'model': 'GLM-5.3-Flash',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥40 / 月',
          'unit': '¥6.6667 / 亿',
          'usage': '6亿',
          'featured': true
        },
        {
          'platform': '字节·方舟 Coding Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥6.6667 / 亿',
          'usage': '30亿',
          'featured': true
        },
        {
          'platform': '字节·方舟 Coding Plan',
          'model': 'GLM-5.3-Flash',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥6.6667 / 亿',
          'usage': '30亿',
          'featured': true
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6-Luna',
          'plan': 'Pro+',
          'qualifier': '[≤272K]',
          'price': '¥265.2 / 月',
          'unit': '¥6.8843 / 亿',
          'usage': '38.5亿',
          'featured': false
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3-Flash',
          'plan': '新Max',
          'qualifier': '[峰]',
          'price': '¥1,142.4 / 月',
          'unit': '¥6.9744 / 亿',
          'usage': '163.8亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '[峰]',
          'price': '¥312 / 月',
          'unit': '¥7.4541 / 亿',
          'usage': '41.9亿',
          'featured': true
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': '旗舰版',
          'qualifier': '',
          'price': '¥899 / 月',
          'unit': '¥7.5763 / 亿',
          'usage': '118.7亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': '基础版',
          'qualifier': '',
          'price': '¥30 / 月',
          'unit': '¥7.5848 / 亿',
          'usage': '3.96亿',
          'featured': false
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3-Flash',
          'plan': '新Pro',
          'qualifier': '[峰]',
          'price': '¥538 / 月',
          'unit': '¥7.6639 / 亿',
          'usage': '70.2亿',
          'featured': true
        },
        {
          'platform': 'OpenCode',
          'model': 'GPT-6-Luna',
          'plan': 'Go',
          'qualifier': '[≤272K]',
          'price': '¥68 / 月',
          'unit': '¥7.6738 / 亿',
          'usage': '8.86亿',
          'featured': true
        },
        {
          'platform': 'OpenCode',
          'model': 'GPT-6-Luna',
          'plan': 'Go Plus',
          'qualifier': '[≤272K]',
          'price': '¥272 / 月',
          'unit': '¥7.6738 / 亿',
          'usage': '35.4亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Luna',
          'plan': 'Pro',
          'qualifier': '[≤272K]',
          'price': '¥136 / 月',
          'unit': '¥7.6738 / 亿',
          'usage': '17.7亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Luna',
          'plan': 'Max 10×',
          'qualifier': '[≤272K]',
          'price': '¥680 / 月',
          'unit': '¥7.6738 / 亿',
          'usage': '88.6亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Luna',
          'plan': 'Max 20×',
          'qualifier': '[≤272K]',
          'price': '¥1,360 / 月',
          'unit': '¥7.6738 / 亿',
          'usage': '177.2亿',
          'featured': false
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3-Flash',
          'plan': '新Pro',
          'qualifier': '[峰]',
          'price': '¥544 / 月',
          'unit': '¥7.7493 / 亿',
          'usage': '70.2亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': '高级版',
          'qualifier': '',
          'price': '¥310 / 月',
          'unit': '¥7.8376 / 亿',
          'usage': '39.6亿',
          'featured': false
        },
        {
          'platform': 'OpenCode',
          'model': 'GLM-5.3-Flash',
          'plan': 'Go Teams',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥8.0177 / 亿',
          'usage': '17亿',
          'featured': true
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': '标准版',
          'qualifier': '',
          'price': '¥130 / 月',
          'unit': '¥8.2168 / 亿',
          'usage': '15.8亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6-Luna',
          'plan': 'Pro',
          'qualifier': '[≤272K]',
          'price': '¥68 / 月',
          'unit': '¥8.2376 / 亿',
          'usage': '8.25亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Standard',
          'qualifier': '[峰]',
          'price': '¥139 / 月',
          'unit': '¥8.3022 / 亿',
          'usage': '16.7亿',
          'featured': true
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Essential',
          'qualifier': '[峰]',
          'price': '¥79 / 月',
          'unit': '¥8.3885 / 亿',
          'usage': '9.42亿',
          'featured': true
        },
        {
          'platform': 'Ollama',
          'model': 'GLM-5.3-Flash',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥8.6859 / 亿',
          'usage': '78.3亿',
          'featured': false
        },
        {
          'platform': 'Ollama',
          'model': 'GLM-5.3-Flash',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥8.6859 / 亿',
          'usage': '15.7亿',
          'featured': false
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'GLM-5.3-Flash',
          'plan': '旗舰版',
          'qualifier': '',
          'price': '¥700 / 月',
          'unit': '¥8.7237 / 亿',
          'usage': '80.2亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Lite',
          'qualifier': '[峰]',
          'price': '¥39 / 月',
          'unit': '¥9.3176 / 亿',
          'usage': '4.19亿',
          'featured': true
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'GLM-5.3-Flash',
          'plan': '高级版',
          'qualifier': '',
          'price': '¥140 / 月',
          'unit': '¥9.693 / 亿',
          'usage': '14.4亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'GLM-5.3-Flash',
          'plan': 'Small',
          'qualifier': '',
          'price': '¥40 / 月',
          'unit': '¥10 / 亿',
          'usage': '4亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Small',
          'qualifier': '',
          'price': '¥40 / 月',
          'unit': '¥10 / 亿',
          'usage': '4亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'GLM-5.3-Flash',
          'plan': 'Medium',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥10 / 亿',
          'usage': '20亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Medium',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥10 / 亿',
          'usage': '20亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'GLM-5.3-Flash',
          'plan': 'Large',
          'qualifier': '',
          'price': '¥500 / 月',
          'unit': '¥10 / 亿',
          'usage': '50亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Large',
          'qualifier': '',
          'price': '¥500 / 月',
          'unit': '¥10 / 亿',
          'usage': '50亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'GLM-5.3-Flash',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥1,000 / 月',
          'unit': '¥10 / 亿',
          'usage': '100亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥1,000 / 月',
          'unit': '¥10 / 亿',
          'usage': '100亿',
          'featured': false
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3-Flash',
          'plan': '新Lite',
          'qualifier': '[峰]',
          'price': '¥118 / 月',
          'unit': '¥10.0855 / 亿',
          'usage': '11.7亿',
          'featured': true
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3-Flash',
          'plan': '新Lite',
          'qualifier': '[峰]',
          'price': '¥122.4 / 月',
          'unit': '¥10.4616 / 亿',
          'usage': '11.7亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'GLM-5.3-Flash',
          'plan': 'Standard',
          'qualifier': '',
          'price': '¥99 / 月',
          'unit': '¥10.8483 / 亿',
          'usage': '9.13亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'GLM-5.3-Flash',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥39 / 月',
          'unit': '¥10.8483 / 亿',
          'usage': '3.6亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'GLM-5.3-Flash',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥299 / 月',
          'unit': '¥10.8483 / 亿',
          'usage': '27.6亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'GLM-5.3-Flash',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥599 / 月',
          'unit': '¥10.8483 / 亿',
          'usage': '55.2亿',
          'featured': false
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'GLM-5.3-Flash',
          'plan': '标准版',
          'qualifier': '',
          'price': '¥70 / 月',
          'unit': '¥10.9047 / 亿',
          'usage': '6.42亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Luna',
          'plan': 'GOAT',
          'qualifier': '[>272K]',
          'price': '¥68 / 月',
          'unit': '¥11.0857 / 亿',
          'usage': '6.13亿',
          'featured': false
        },
        {
          'platform': 'OpenCode',
          'model': 'GPT-6-Luna',
          'plan': 'Go Teams',
          'qualifier': '[≤272K]',
          'price': '¥136 / 月',
          'unit': '¥11.5107 / 亿',
          'usage': '11.8亿',
          'featured': true
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Luna',
          'plan': 'Lite',
          'qualifier': '[≤272K]',
          'price': '¥54.4 / 月',
          'unit': '¥11.5107 / 亿',
          'usage': '4.73亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Luna',
          'plan': 'Pro',
          'qualifier': '[≤272K]',
          'price': '¥136 / 月',
          'unit': '¥11.5107 / 亿',
          'usage': '11.8亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Luna',
          'plan': 'Pro+',
          'qualifier': '[≤272K]',
          'price': '¥408 / 月',
          'unit': '¥11.5107 / 亿',
          'usage': '35.4亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Luna',
          'plan': 'Ultra',
          'qualifier': '[≤272K]',
          'price': '¥1,360 / 月',
          'unit': '¥11.5107 / 亿',
          'usage': '118.2亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6-Luna',
          'plan': 'Max',
          'qualifier': '[>272K]',
          'price': '¥680 / 月',
          'unit': '¥11.9315 / 亿',
          'usage': '57亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'GLM-5.3-Flash',
          'plan': '旗舰版',
          'qualifier': '',
          'price': '¥899 / 月',
          'unit': '¥12.0291 / 亿',
          'usage': '74.7亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'GLM-5.3-Flash',
          'plan': '基础版',
          'qualifier': '',
          'price': '¥30 / 月',
          'unit': '¥12.0425 / 亿',
          'usage': '2.49亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Max 10×',
          'qualifier': '[峰]',
          'price': '¥680 / 月',
          'unit': '¥12.0571 / 亿',
          'usage': '56.4亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Max 20×',
          'qualifier': '[峰]',
          'price': '¥1,360 / 月',
          'unit': '¥12.0571 / 亿',
          'usage': '112.8亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': '旗舰版',
          'qualifier': '',
          'price': '¥899 / 月',
          'unit': '¥12.3747 / 亿',
          'usage': '72.6亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': '基础版',
          'qualifier': '',
          'price': '¥30 / 月',
          'unit': '¥12.3884 / 亿',
          'usage': '2.42亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'GLM-5.3-Flash',
          'plan': '高级版',
          'qualifier': '',
          'price': '¥310 / 月',
          'unit': '¥12.4439 / 亿',
          'usage': '24.9亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': '高级版',
          'qualifier': '',
          'price': '¥310 / 月',
          'unit': '¥12.8014 / 亿',
          'usage': '24.2亿',
          'featured': false
        },
        {
          'platform': 'Ollama',
          'model': 'GLM-5.3-Flash',
          'plan': 'Team',
          'qualifier': '',
          'price': '¥3,400 / 月',
          'unit': '¥13.0288 / 亿',
          'usage': '261亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'GLM-5.3-Flash',
          'plan': '标准版',
          'qualifier': '',
          'price': '¥130 / 月',
          'unit': '¥13.046 / 亿',
          'usage': '9.96亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6-Luna',
          'plan': 'Pro+',
          'qualifier': '[>272K]',
          'price': '¥265.2 / 月',
          'unit': '¥13.295 / 亿',
          'usage': '19.9亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': '标准版',
          'qualifier': '',
          'price': '¥130 / 月',
          'unit': '¥13.4208 / 亿',
          'usage': '9.69亿',
          'featured': false
        },
        {
          'platform': '共绩算力',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': '按量 API',
          'qualifier': '',
          'price': '按量',
          'unit': '¥14.1848 / 亿',
          'usage': '—',
          'featured': false
        },
        {
          'platform': 'OpenCode',
          'model': 'GPT-6-Luna',
          'plan': 'Go',
          'qualifier': '[>272K]',
          'price': '¥68 / 月',
          'unit': '¥14.7809 / 亿',
          'usage': '4.6亿',
          'featured': true
        },
        {
          'platform': 'OpenCode',
          'model': 'GPT-6-Luna',
          'plan': 'Go Plus',
          'qualifier': '[>272K]',
          'price': '¥272 / 月',
          'unit': '¥14.7809 / 亿',
          'usage': '18.4亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Luna',
          'plan': 'Pro',
          'qualifier': '[>272K]',
          'price': '¥136 / 月',
          'unit': '¥14.7809 / 亿',
          'usage': '9.2亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Luna',
          'plan': 'Max 10×',
          'qualifier': '[>272K]',
          'price': '¥680 / 月',
          'unit': '¥14.7809 / 亿',
          'usage': '46亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Luna',
          'plan': 'Max 20×',
          'qualifier': '[>272K]',
          'price': '¥1,360 / 月',
          'unit': '¥14.7809 / 亿',
          'usage': '92亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6-Luna',
          'plan': 'Pro',
          'qualifier': '[>272K]',
          'price': '¥68 / 月',
          'unit': '¥15.9086 / 亿',
          'usage': '4.27亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Pro+',
          'qualifier': '[谷]',
          'price': '¥408 / 月',
          'unit': '¥16.7561 / 亿',
          'usage': '24.3亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Lite',
          'qualifier': '[谷]',
          'price': '¥54.4 / 月',
          'unit': '¥16.7561 / 亿',
          'usage': '3.25亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Pro',
          'qualifier': '[谷]',
          'price': '¥136 / 月',
          'unit': '¥16.7561 / 亿',
          'usage': '8.12亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Ultra',
          'qualifier': '[谷]',
          'price': '¥1,360 / 月',
          'unit': '¥16.7561 / 亿',
          'usage': '81.2亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GLM-5.3-Flash',
          'plan': 'Max 10×',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥17.3717 / 亿',
          'usage': '39.1亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GLM-5.3-Flash',
          'plan': 'Max 20×',
          'qualifier': '',
          'price': '¥1,360 / 月',
          'unit': '¥17.3717 / 亿',
          'usage': '78.3亿',
          'featured': false
        },
        {
          'platform': 'Qoder 国内版',
          'model': 'GLM-5.3-Flash',
          'plan': 'Ultra',
          'qualifier': '',
          'price': '¥559 / 月',
          'unit': '¥21.0579 / 亿',
          'usage': '26.5亿',
          'featured': false
        },
        {
          'platform': 'Qoder 国内版',
          'model': 'GLM-5.3-Flash',
          'plan': 'Pro+',
          'qualifier': '',
          'price': '¥169 / 月',
          'unit': '¥21.2212 / 亿',
          'usage': '7.96亿',
          'featured': false
        },
        {
          'platform': '共绩算力',
          'model': 'GLM-5.3-Flash',
          'plan': '按量 API',
          'qualifier': '',
          'price': '按量',
          'unit': '¥21.6966 / 亿',
          'usage': '—',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Luna',
          'plan': 'Lite',
          'qualifier': '[>272K]',
          'price': '¥54.4 / 月',
          'unit': '¥22.1714 / 亿',
          'usage': '2.45亿',
          'featured': false
        },
        {
          'platform': 'OpenCode',
          'model': 'GPT-6-Luna',
          'plan': 'Go Teams',
          'qualifier': '[>272K]',
          'price': '¥136 / 月',
          'unit': '¥22.1714 / 亿',
          'usage': '6.13亿',
          'featured': true
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Luna',
          'plan': 'Pro',
          'qualifier': '[>272K]',
          'price': '¥136 / 月',
          'unit': '¥22.1714 / 亿',
          'usage': '6.13亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Luna',
          'plan': 'Pro+',
          'qualifier': '[>272K]',
          'price': '¥408 / 月',
          'unit': '¥22.1714 / 亿',
          'usage': '18.4亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Luna',
          'plan': 'Ultra',
          'qualifier': '[>272K]',
          'price': '¥1,360 / 月',
          'unit': '¥22.1714 / 亿',
          'usage': '61.3亿',
          'featured': false
        },
        {
          'platform': 'Qoder 国内版',
          'model': 'GLM-5.3-Flash',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥59 / 月',
          'unit': '¥22.2257 / 亿',
          'usage': '2.65亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Lite',
          'qualifier': '[谷]',
          'price': '¥54.4 / 月',
          'unit': '¥23.8275 / 亿',
          'usage': '2.28亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '[谷]',
          'price': '¥136 / 月',
          'unit': '¥23.8275 / 亿',
          'usage': '5.71亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro+',
          'qualifier': '[谷]',
          'price': '¥408 / 月',
          'unit': '¥23.8275 / 亿',
          'usage': '17.1亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Ultra',
          'qualifier': '[谷]',
          'price': '¥1,360 / 月',
          'unit': '¥23.8275 / 亿',
          'usage': '57.1亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Lite',
          'qualifier': '[≤32K]',
          'price': '¥69 / 月',
          'unit': '¥24.24 / 亿',
          'usage': '2.85亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Standard',
          'qualifier': '[≤32K]',
          'price': '¥199 / 月',
          'unit': '¥24.24 / 亿',
          'usage': '8.21亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Max',
          'qualifier': '[≤32K]',
          'price': '¥999 / 月',
          'unit': '¥24.24 / 亿',
          'usage': '41.2亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '[≤32K]',
          'price': '¥599 / 月',
          'unit': '¥24.24 / 亿',
          'usage': '24.7亿',
          'featured': false
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥199 / 月',
          'unit': '¥26.6122 / 亿',
          'usage': '7.48亿',
          'featured': true
        },
        {
          'platform': '讯飞·星火',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': '按量 API',
          'qualifier': '',
          'price': '按量',
          'unit': '¥28.8775 / 亿',
          'usage': '—',
          'featured': false
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥699 / 月',
          'unit': '¥29.2116 / 亿',
          'usage': '23.9亿',
          'featured': true
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Ultra',
          'qualifier': '',
          'price': '¥1,399 / 月',
          'unit': '¥29.2325 / 亿',
          'usage': '47.9亿',
          'featured': true
        },
        {
          'platform': '天翼云 · 积分制',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': '100000积分',
          'qualifier': '',
          'price': '¥699 / 月',
          'unit': '¥33.4015 / 亿',
          'usage': '20.9亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Pro+',
          'qualifier': '[峰]',
          'price': '¥408 / 月',
          'unit': '¥33.5121 / 亿',
          'usage': '12.2亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Lite',
          'qualifier': '[峰]',
          'price': '¥54.4 / 月',
          'unit': '¥33.5121 / 亿',
          'usage': '1.62亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Pro',
          'qualifier': '[峰]',
          'price': '¥136 / 月',
          'unit': '¥33.5121 / 亿',
          'usage': '4.06亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Ultra',
          'qualifier': '[峰]',
          'price': '¥1,360 / 月',
          'unit': '¥33.5121 / 亿',
          'usage': '40.6亿',
          'featured': false
        },
        {
          'platform': '天翼云 · 积分制',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': '25000积分',
          'qualifier': '',
          'price': '¥199 / 月',
          'unit': '¥38.0366 / 亿',
          'usage': '5.23亿',
          'featured': false
        },
        {
          'platform': '天翼云 · 积分制',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': '50000积分',
          'qualifier': '',
          'price': '¥399 / 月',
          'unit': '¥38.1322 / 亿',
          'usage': '10.5亿',
          'featured': false
        },
        {
          'platform': '天翼云 · 积分制',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': '10000积分',
          'qualifier': '',
          'price': '¥89 / 月',
          'unit': '¥42.5284 / 亿',
          'usage': '2.09亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'GLM-5.3-Flash',
          'plan': 'Ultra',
          'qualifier': '',
          'price': '¥999 / 月',
          'unit': '¥42.6923 / 亿',
          'usage': '23.4亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'GLM-5.3-Flash',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥799 / 月',
          'unit': '¥42.957 / 亿',
          'usage': '18.6亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'GLM-5.3-Flash',
          'plan': 'Mini',
          'qualifier': '',
          'price': '¥49 / 月',
          'unit': '¥42.9825 / 亿',
          'usage': '1.14亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'GLM-5.3-Flash',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥99 / 月',
          'unit': '¥43.4211 / 亿',
          'usage': '2.28亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'GLM-5.3-Flash',
          'plan': 'Basic',
          'qualifier': '',
          'price': '¥199 / 月',
          'unit': '¥43.6404 / 亿',
          'usage': '4.56亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'GLM-5.3-Flash',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥499 / 月',
          'unit': '¥43.7719 / 亿',
          'usage': '11.4亿',
          'featured': false
        },
        {
          'platform': '天翼云 · 积分制',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': '3000积分',
          'qualifier': '',
          'price': '¥29 / 月',
          'unit': '¥46.1919 / 亿',
          'usage': '0.628亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Lite',
          'qualifier': '[峰]',
          'price': '¥54.4 / 月',
          'unit': '¥47.6551 / 亿',
          'usage': '1.14亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '[峰]',
          'price': '¥136 / 月',
          'unit': '¥47.6551 / 亿',
          'usage': '2.85亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro+',
          'qualifier': '[峰]',
          'price': '¥408 / 月',
          'unit': '¥47.6551 / 亿',
          'usage': '8.56亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Ultra',
          'qualifier': '[峰]',
          'price': '¥1,360 / 月',
          'unit': '¥47.6551 / 亿',
          'usage': '28.5亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Standard',
          'qualifier': '[32K<输入≤64K]',
          'price': '¥199 / 月',
          'unit': '¥48.12 / 亿',
          'usage': '4.14亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '[32K<输入≤64K]',
          'price': '¥599 / 月',
          'unit': '¥48.12 / 亿',
          'usage': '12.4亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Lite',
          'qualifier': '[32K<输入≤64K]',
          'price': '¥69 / 月',
          'unit': '¥48.12 / 亿',
          'usage': '1.43亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Max',
          'qualifier': '[32K<输入≤64K]',
          'price': '¥999 / 月',
          'unit': '¥48.12 / 亿',
          'usage': '20.8亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Ultra',
          'qualifier': '',
          'price': '¥999 / 月',
          'unit': '¥64.0385 / 亿',
          'usage': '15.6亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Ultra',
          'qualifier': '',
          'price': '¥999 / 月',
          'unit': '¥64.0385 / 亿',
          'usage': '15.6亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥799 / 月',
          'unit': '¥64.4355 / 亿',
          'usage': '12.4亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥799 / 月',
          'unit': '¥64.4355 / 亿',
          'usage': '12.4亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Mini',
          'qualifier': '',
          'price': '¥49 / 月',
          'unit': '¥64.4737 / 亿',
          'usage': '0.76亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Mini',
          'qualifier': '',
          'price': '¥49 / 月',
          'unit': '¥64.4737 / 亿',
          'usage': '0.76亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥99 / 月',
          'unit': '¥65.1316 / 亿',
          'usage': '1.52亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥99 / 月',
          'unit': '¥65.1316 / 亿',
          'usage': '1.52亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Basic',
          'qualifier': '',
          'price': '¥199 / 月',
          'unit': '¥65.4605 / 亿',
          'usage': '3.04亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Basic',
          'qualifier': '',
          'price': '¥199 / 月',
          'unit': '¥65.4605 / 亿',
          'usage': '3.04亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥499 / 月',
          'unit': '¥65.6579 / 亿',
          'usage': '7.6亿',
          'featured': false
        },
        {
          'platform': '优云智算',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥499 / 月',
          'unit': '¥65.6579 / 亿',
          'usage': '7.6亿',
          'featured': false
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Plus',
          'qualifier': '',
          'price': '¥99 / 月',
          'unit': '¥66.1962 / 亿',
          'usage': '1.5亿',
          'featured': true
        },
        {
          'platform': '字节·方舟 Coding Plan',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥40 / 月',
          'unit': '¥73.3333 / 亿',
          'usage': '0.545亿',
          'featured': true
        },
        {
          'platform': '字节·方舟 Coding Plan',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥73.3333 / 亿',
          'usage': '2.73亿',
          'featured': true
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'Kimi-K2.8-Preview',
          'plan': '旗舰版',
          'qualifier': '',
          'price': '¥700 / 月',
          'unit': '¥82.0463 / 亿',
          'usage': '8.53亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥600 / 月',
          'unit': '¥85.7143 / 亿',
          'usage': '7亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥600 / 月',
          'unit': '¥85.7143 / 亿',
          'usage': '7亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'GLM-5.3-Flash',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥600 / 月',
          'unit': '¥85.7143 / 亿',
          'usage': '7亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥86.9565 / 亿',
          'usage': '2.3亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥86.9565 / 亿',
          'usage': '2.3亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'GLM-5.3-Flash',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥86.9565 / 亿',
          'usage': '2.3亿',
          'featured': false
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'Kimi-K2.8-Preview',
          'plan': '高级版',
          'qualifier': '',
          'price': '¥140 / 月',
          'unit': '¥91.1626 / 亿',
          'usage': '1.54亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥39 / 月',
          'unit': '¥92.8571 / 亿',
          'usage': '0.42亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥39 / 月',
          'unit': '¥92.8571 / 亿',
          'usage': '0.42亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'GLM-5.3-Flash',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥39 / 月',
          'unit': '¥92.8571 / 亿',
          'usage': '0.42亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Standard',
          'qualifier': '[>64K]',
          'price': '¥199 / 月',
          'unit': '¥95.88 / 亿',
          'usage': '2.08亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Lite',
          'qualifier': '[>64K]',
          'price': '¥69 / 月',
          'unit': '¥95.88 / 亿',
          'usage': '0.72亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Pro',
          'qualifier': '[>64K]',
          'price': '¥599 / 月',
          'unit': '¥95.88 / 亿',
          'usage': '6.25亿',
          'featured': false
        },
        {
          'platform': '京东云 · Token Plan',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Max',
          'qualifier': '[>64K]',
          'price': '¥999 / 月',
          'unit': '¥95.88 / 亿',
          'usage': '10.4亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Small',
          'qualifier': '',
          'price': '¥40 / 月',
          'unit': '¥96 / 亿',
          'usage': '0.417亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Medium',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥96 / 亿',
          'usage': '2.08亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Large',
          'qualifier': '',
          'price': '¥500 / 月',
          'unit': '¥96 / 亿',
          'usage': '5.21亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥1,000 / 月',
          'unit': '¥96 / 亿',
          'usage': '10.4亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'DeepSeek-V4.1-Flash',
          'plan': 'Mini',
          'qualifier': '',
          'price': '¥9.9 / 月',
          'unit': '¥99 / 亿',
          'usage': '0.1亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Mini',
          'qualifier': '',
          'price': '¥9.9 / 月',
          'unit': '¥99 / 亿',
          'usage': '0.1亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'GLM-5.3-Flash',
          'plan': 'Mini',
          'qualifier': '',
          'price': '¥9.9 / 月',
          'unit': '¥99 / 亿',
          'usage': '0.1亿',
          'featured': false
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'Kimi-K2.8-Preview',
          'plan': '标准版',
          'qualifier': '',
          'price': '¥70 / 月',
          'unit': '¥102.5579 / 亿',
          'usage': '0.683亿',
          'featured': false
        },
        {
          'platform': '天翼云 · 旧 Token 套餐',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Token 680M（存量续订）',
          'qualifier': '',
          'price': '¥699 / 月',
          'unit': '¥102.7941 / 亿',
          'usage': '6.8亿',
          'featured': false
        },
        {
          'platform': '天翼云 · 旧 Token 套餐',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Token 380M（存量续订）',
          'qualifier': '',
          'price': '¥399 / 月',
          'unit': '¥105 / 亿',
          'usage': '3.8亿',
          'featured': false
        },
        {
          'platform': '天翼云 · 旧 Token 套餐',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Token 180M（存量续订）',
          'qualifier': '',
          'price': '¥199 / 月',
          'unit': '¥110.5556 / 亿',
          'usage': '1.8亿',
          'featured': false
        },
        {
          'platform': '天翼云 · 旧 Token 套餐',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Token 80M（存量续订）',
          'qualifier': '',
          'price': '¥89 / 月',
          'unit': '¥111.25 / 亿',
          'usage': '0.8亿',
          'featured': false
        },
        {
          'platform': '天翼云 · 旧 Token 套餐',
          'model': 'DeepSeek-V4-Flash-0731',
          'plan': 'Token 25M（存量续订）',
          'qualifier': '',
          'price': '¥29 / 月',
          'unit': '¥116 / 亿',
          'usage': '0.25亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥39 / 月',
          'unit': '¥165.224 / 亿',
          'usage': '0.236亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥299 / 月',
          'unit': '¥165.224 / 亿',
          'usage': '1.81亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Standard',
          'qualifier': '',
          'price': '¥99 / 月',
          'unit': '¥165.224 / 亿',
          'usage': '0.599亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'Kimi-K2.8-Preview',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥599 / 月',
          'unit': '¥165.224 / 亿',
          'usage': '3.63亿',
          'featured': false
        }
      ]
    },
    {
      'id': 'sota-models',
      'title': '头部级模型',
      'kind': 'multi',
      'desc': '包含：GPT-6-Astra、GPT-6.1-Sol、Claude Opus 5.5、GLM-5.3、Kimi-K3',
      'rows': [
        {
          'platform': 'Codex',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro $100',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥5.7342 / 亿',
          'usage': '118.6亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro $200',
          'qualifier': '',
          'price': '¥1,360 / 月',
          'unit': '¥5.7342 / 亿',
          'usage': '237.2亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro $500',
          'qualifier': '',
          'price': '¥3,400 / 月',
          'unit': '¥5.7342 / 亿',
          'usage': '592.9亿',
          'featured': true
        },
        {
          'platform': 'Claude',
          'model': 'Claude Opus 5.5',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥6.5288 / 亿',
          'usage': '20.8亿',
          'featured': true
        },
        {
          'platform': 'Claude',
          'model': 'Claude Opus 5.5',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥6.5288 / 亿',
          'usage': '104.2亿',
          'featured': true
        },
        {
          'platform': 'Claude',
          'model': 'Claude Opus 5.5',
          'plan': 'Ultra',
          'qualifier': '',
          'price': '¥1,360 / 月',
          'unit': '¥6.5288 / 亿',
          'usage': '208.3亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6.1-Sol',
          'plan': 'Plus',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥11.4684 / 亿',
          'usage': '11.9亿',
          'featured': true
        },
        {
          'platform': 'OpenCode',
          'model': 'GLM-5.3',
          'plan': 'Go',
          'qualifier': '',
          'price': '¥68 / 月',
          'unit': '¥11.4721 / 亿',
          'usage': '5.93亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro $100',
          'qualifier': '[Fast]',
          'price': '¥680 / 月',
          'unit': '¥14.3356 / 亿',
          'usage': '47.4亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro $200',
          'qualifier': '[Fast]',
          'price': '¥1,360 / 月',
          'unit': '¥14.3356 / 亿',
          'usage': '94.9亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro $500',
          'qualifier': '[Fast]',
          'price': '¥3,400 / 月',
          'unit': '¥14.3356 / 亿',
          'usage': '237.2亿',
          'featured': true
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3',
          'plan': '新Max',
          'qualifier': '[谷]',
          'price': '¥1,078 / 月',
          'unit': '¥19.9257 / 亿',
          'usage': '54.1亿',
          'featured': true
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Pro',
          'qualifier': '[≤256K]',
          'price': '¥199 / 月',
          'unit': '¥20.171 / 亿',
          'usage': '9.87亿',
          'featured': true
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3',
          'plan': '新Max',
          'qualifier': '[谷]',
          'price': '¥1,142.4 / 月',
          'unit': '¥21.116 / 亿',
          'usage': '54.1亿',
          'featured': false
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Allegretto（老套餐）',
          'qualifier': '[≤256K]',
          'price': '¥199 / 月',
          'unit': '¥22.1111 / 亿',
          'usage': '9亿',
          'featured': true
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Max',
          'qualifier': '[≤256K]',
          'price': '¥699 / 月',
          'unit': '¥22.1413 / 亿',
          'usage': '31.6亿',
          'featured': true
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Ultra',
          'qualifier': '[≤256K]',
          'price': '¥1,399 / 月',
          'unit': '¥22.1571 / 亿',
          'usage': '63.1亿',
          'featured': true
        },
        {
          'platform': 'OpenCode',
          'model': 'GLM-5.3',
          'plan': 'Go Teams',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥22.3846 / 亿',
          'usage': '6.08亿',
          'featured': true
        },
        {
          'platform': 'OpenCode',
          'model': 'GLM-5.3',
          'plan': 'Go Plus',
          'qualifier': '',
          'price': '¥272 / 月',
          'unit': '¥22.9442 / 亿',
          'usage': '11.9亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'GLM-5.3',
          'plan': 'Go',
          'qualifier': '',
          'price': '¥6.8 / 月',
          'unit': '¥22.9442 / 亿',
          'usage': '0.296亿',
          'featured': false
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3',
          'plan': '新Pro',
          'qualifier': '[谷]',
          'price': '¥538 / 月',
          'unit': '¥23.2035 / 亿',
          'usage': '23.2亿',
          'featured': true
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3',
          'plan': '新Pro',
          'qualifier': '[谷]',
          'price': '¥544 / 月',
          'unit': '¥23.4623 / 亿',
          'usage': '23.2亿',
          'featured': false
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6.1-Sol',
          'plan': 'Plus',
          'qualifier': '[Fast]',
          'price': '¥136 / 月',
          'unit': '¥28.6711 / 亿',
          'usage': '4.74亿',
          'featured': true
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Allegro（老套餐）',
          'qualifier': '[≤256K]',
          'price': '¥699 / 月',
          'unit': '¥29.125 / 亿',
          'usage': '24亿',
          'featured': true
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3',
          'plan': '新Lite',
          'qualifier': '[谷]',
          'price': '¥118 / 月',
          'unit': '¥30.5355 / 亿',
          'usage': '3.86亿',
          'featured': true
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3',
          'plan': '新Lite',
          'qualifier': '[谷]',
          'price': '¥122.4 / 月',
          'unit': '¥31.6741 / 亿',
          'usage': '3.86亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GLM-5.3',
          'plan': 'GOAT',
          'qualifier': '',
          'price': '¥68 / 月',
          'unit': '¥32.7775 / 亿',
          'usage': '2.07亿',
          'featured': false
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Allegretto（老套餐）',
          'qualifier': '',
          'price': '¥199 / 月',
          'unit': '¥33.1667 / 亿',
          'usage': '6亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Astra',
          'plan': 'Pro $100',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥35.6727 / 亿',
          'usage': '19.1亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Astra',
          'plan': 'Pro $200',
          'qualifier': '',
          'price': '¥1,360 / 月',
          'unit': '¥35.6727 / 亿',
          'usage': '38.1亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Astra',
          'plan': 'Pro $500',
          'qualifier': '',
          'price': '¥3,400 / 月',
          'unit': '¥35.6727 / 亿',
          'usage': '95.3亿',
          'featured': true
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'GLM-5.3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥312 / 月',
          'unit': '¥37.8846 / 亿',
          'usage': '8.24亿',
          'featured': true
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3',
          'plan': '新Max',
          'qualifier': '[峰]',
          'price': '¥1,078 / 月',
          'unit': '¥39.8514 / 亿',
          'usage': '27.1亿',
          'featured': true
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥199 / 月',
          'unit': '¥40.3421 / 亿',
          'usage': '4.93亿',
          'featured': true
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'GLM-5.3',
          'plan': 'Standard',
          'qualifier': '',
          'price': '¥139 / 月',
          'unit': '¥42.1952 / 亿',
          'usage': '3.29亿',
          'featured': true
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3',
          'plan': '新Max',
          'qualifier': '[峰]',
          'price': '¥1,142.4 / 月',
          'unit': '¥42.2321 / 亿',
          'usage': '27.1亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'GLM-5.3',
          'plan': 'Essential',
          'qualifier': '',
          'price': '¥79 / 月',
          'unit': '¥42.6337 / 亿',
          'usage': '1.85亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'Kimi-K3',
          'plan': 'Go',
          'qualifier': '',
          'price': '¥6.8 / 月',
          'unit': '¥43.1651 / 亿',
          'usage': '0.158亿',
          'featured': false
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Allegro（老套餐）',
          'qualifier': '',
          'price': '¥699 / 月',
          'unit': '¥43.6875 / 亿',
          'usage': '16亿',
          'featured': true
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥699 / 月',
          'unit': '¥44.2825 / 亿',
          'usage': '15.8亿',
          'featured': true
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Ultra',
          'qualifier': '',
          'price': '¥1,399 / 月',
          'unit': '¥44.3142 / 亿',
          'usage': '31.6亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro $500',
          'qualifier': '[Ultrafast]',
          'price': '¥3,400 / 月',
          'unit': '¥45.8738 / 亿',
          'usage': '74.1亿',
          'featured': true
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3',
          'plan': '新Pro',
          'qualifier': '[峰]',
          'price': '¥538 / 月',
          'unit': '¥46.407 / 亿',
          'usage': '11.6亿',
          'featured': true
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3',
          'plan': '新Pro',
          'qualifier': '[峰]',
          'price': '¥544 / 月',
          'unit': '¥46.9245 / 亿',
          'usage': '11.6亿',
          'featured': false
        },
        {
          'platform': '阿里·百炼 Token Plan',
          'model': 'GLM-5.3',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥39 / 月',
          'unit': '¥47.3557 / 亿',
          'usage': '0.824亿',
          'featured': true
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Plus',
          'qualifier': '[≤256K]',
          'price': '¥99 / 月',
          'unit': '¥50.1742 / 亿',
          'usage': '1.97亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'GLM-5.3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥57.3606 / 亿',
          'usage': '2.37亿',
          'featured': false
        },
        {
          'platform': '智谱AI',
          'model': 'GLM-5.3',
          'plan': '新Lite',
          'qualifier': '[峰]',
          'price': '¥118 / 月',
          'unit': '¥61.0709 / 亿',
          'usage': '1.93亿',
          'featured': true
        },
        {
          'platform': '智谱国际版',
          'model': 'GLM-5.3',
          'plan': '新Lite',
          'qualifier': '[峰]',
          'price': '¥122.4 / 月',
          'unit': '¥63.3481 / 亿',
          'usage': '1.93亿',
          'featured': false
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Astra',
          'plan': 'Plus',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥71.3454 / 亿',
          'usage': '1.91亿',
          'featured': true
        },
        {
          'platform': '字节·方舟 Coding Plan',
          'model': 'GLM-5.3',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥40 / 月',
          'unit': '¥73.3333 / 亿',
          'usage': '0.545亿',
          'featured': true
        },
        {
          'platform': '字节·方舟 Coding Plan',
          'model': 'GLM-5.3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥73.3333 / 亿',
          'usage': '2.73亿',
          'featured': true
        },
        {
          'platform': 'Ollama',
          'model': 'GLM-5.3',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥76.4807 / 亿',
          'usage': '8.89亿',
          'featured': false
        },
        {
          'platform': 'Ollama',
          'model': 'GLM-5.3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥76.4807 / 亿',
          'usage': '1.78亿',
          'featured': false
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'GLM-5.3',
          'plan': '旗舰版',
          'qualifier': '',
          'price': '¥700 / 月',
          'unit': '¥80.5708 / 亿',
          'usage': '8.69亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'GLM-5.3',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥600 / 月',
          'unit': '¥85.7143 / 亿',
          'usage': '7亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'GLM-5.3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥86.9565 / 亿',
          'usage': '2.3亿',
          'featured': false
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Astra',
          'plan': 'Pro $100',
          'qualifier': '[Fast]',
          'price': '¥680 / 月',
          'unit': '¥89.1817 / 亿',
          'usage': '7.62亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Astra',
          'plan': 'Pro $200',
          'qualifier': '[Fast]',
          'price': '¥1,360 / 月',
          'unit': '¥89.1817 / 亿',
          'usage': '15.2亿',
          'featured': true
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Astra',
          'plan': 'Pro $500',
          'qualifier': '[Fast]',
          'price': '¥3,400 / 月',
          'unit': '¥89.1817 / 亿',
          'usage': '38.1亿',
          'featured': true
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'GLM-5.3',
          'plan': '高级版',
          'qualifier': '',
          'price': '¥140 / 月',
          'unit': '¥89.5231 / 亿',
          'usage': '1.56亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'GLM-5.3',
          'plan': 'Small',
          'qualifier': '',
          'price': '¥40 / 月',
          'unit': '¥90 / 亿',
          'usage': '0.444亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'GLM-5.3',
          'plan': 'Medium',
          'qualifier': '',
          'price': '¥200 / 月',
          'unit': '¥90 / 亿',
          'usage': '2.22亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'GLM-5.3',
          'plan': 'Large',
          'qualifier': '',
          'price': '¥500 / 月',
          'unit': '¥90 / 亿',
          'usage': '5.56亿',
          'featured': false
        },
        {
          'platform': '字节·方舟 Agent Plan',
          'model': 'GLM-5.3',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥1,000 / 月',
          'unit': '¥90 / 亿',
          'usage': '11.1亿',
          'featured': false
        },
        {
          'platform': '华为云',
          'model': 'GLM-5.3',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥799 / 月',
          'unit': '¥90.7955 / 亿',
          'usage': '8.8亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6.1-Sol',
          'plan': 'Max',
          'qualifier': '[≤272K]',
          'price': '¥680 / 月',
          'unit': '¥91.426 / 亿',
          'usage': '7.44亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'GLM-5.3',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥39 / 月',
          'unit': '¥92.8571 / 亿',
          'usage': '0.42亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'GLM-5.3',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥39 / 月',
          'unit': '¥97.14 / 亿',
          'usage': '0.401亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'GLM-5.3',
          'plan': 'Standard',
          'qualifier': '',
          'price': '¥99 / 月',
          'unit': '¥97.14 / 亿',
          'usage': '1.02亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'GLM-5.3',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥599 / 月',
          'unit': '¥97.14 / 亿',
          'usage': '6.17亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'GLM-5.3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥299 / 月',
          'unit': '¥97.14 / 亿',
          'usage': '3.08亿',
          'featured': false
        },
        {
          'platform': '百度·千帆',
          'model': 'GLM-5.3',
          'plan': 'Mini',
          'qualifier': '',
          'price': '¥9.9 / 月',
          'unit': '¥99 / 亿',
          'usage': '0.1亿',
          'featured': false
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Plus',
          'qualifier': '',
          'price': '¥99 / 月',
          'unit': '¥100.3484 / 亿',
          'usage': '0.987亿',
          'featured': true
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'GLM-5.3',
          'plan': '标准版',
          'qualifier': '',
          'price': '¥70 / 月',
          'unit': '¥100.7135 / 亿',
          'usage': '0.695亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro+',
          'qualifier': '[≤272K]',
          'price': '¥265.2 / 月',
          'unit': '¥101.8747 / 亿',
          'usage': '2.6亿',
          'featured': false
        },
        {
          'platform': '华为云',
          'model': 'GLM-5.3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥399 / 月',
          'unit': '¥105 / 亿',
          'usage': '3.8亿',
          'featured': false
        },
        {
          'platform': '华为云',
          'model': 'GLM-5.3',
          'plan': 'Standard',
          'qualifier': '',
          'price': '¥149 / 月',
          'unit': '¥114.6154 / 亿',
          'usage': '1.3亿',
          'featured': false
        },
        {
          'platform': 'Ollama',
          'model': 'GLM-5.3',
          'plan': 'Team',
          'qualifier': '',
          'price': '¥3,400 / 月',
          'unit': '¥114.7211 / 亿',
          'usage': '29.6亿',
          'featured': false
        },
        {
          'platform': 'Ollama',
          'model': 'Kimi-K3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥115.107 / 亿',
          'usage': '1.18亿',
          'featured': false
        },
        {
          'platform': 'Ollama',
          'model': 'Kimi-K3',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥115.107 / 亿',
          'usage': '5.91亿',
          'featured': false
        },
        {
          'platform': 'Kimi',
          'model': 'Kimi-K3',
          'plan': 'Moderato（老套餐）',
          'qualifier': '[≤256K]',
          'price': '¥99 / 月',
          'unit': '¥117.8571 / 亿',
          'usage': '0.84亿',
          'featured': true
        },
        {
          'platform': '华为云',
          'model': 'GLM-5.3',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥59 / 月',
          'unit': '¥118 / 亿',
          'usage': '0.5亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'GLM-5.3',
          'plan': '旗舰版',
          'qualifier': '',
          'price': '¥899 / 月',
          'unit': '¥124.7498 / 亿',
          'usage': '7.21亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'GLM-5.3',
          'plan': '基础版',
          'qualifier': '',
          'price': '¥30 / 月',
          'unit': '¥124.8886 / 亿',
          'usage': '0.24亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'GLM-5.3',
          'plan': '高级版',
          'qualifier': '',
          'price': '¥310 / 月',
          'unit': '¥129.0516 / 亿',
          'usage': '2.4亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'GLM-5.3',
          'plan': '标准版',
          'qualifier': '',
          'price': '¥130 / 月',
          'unit': '¥135.296 / 亿',
          'usage': '0.961亿',
          'featured': false
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'Kimi-K3',
          'plan': '旗舰版',
          'qualifier': '',
          'price': '¥700 / 月',
          'unit': '¥138.6855 / 亿',
          'usage': '5.05亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GLM-5.3',
          'plan': 'Max 10×',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥152.9615 / 亿',
          'usage': '4.45亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GLM-5.3',
          'plan': 'Max 20×',
          'qualifier': '',
          'price': '¥1,360 / 月',
          'unit': '¥152.9615 / 亿',
          'usage': '8.89亿',
          'featured': false
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'Kimi-K3',
          'plan': '高级版',
          'qualifier': '',
          'price': '¥140 / 月',
          'unit': '¥154.095 / 亿',
          'usage': '0.909亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6.1-Sol',
          'plan': 'Max 10×',
          'qualifier': '[≤272K]',
          'price': '¥680 / 月',
          'unit': '¥165.937 / 亿',
          'usage': '4.1亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6.1-Sol',
          'plan': 'Max 20×',
          'qualifier': '[≤272K]',
          'price': '¥1,360 / 月',
          'unit': '¥165.937 / 亿',
          'usage': '8.2亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro',
          'qualifier': '[≤272K]',
          'price': '¥136 / 月',
          'unit': '¥165.937 / 亿',
          'usage': '0.82亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6.1-Sol',
          'plan': 'Ultra',
          'qualifier': '[≤272K]',
          'price': '¥1,360 / 月',
          'unit': '¥165.937 / 亿',
          'usage': '8.2亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6.1-Sol',
          'plan': 'Lite',
          'qualifier': '[≤272K]',
          'price': '¥54.4 / 月',
          'unit': '¥165.937 / 亿',
          'usage': '0.328亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro+',
          'qualifier': '[≤272K]',
          'price': '¥408 / 月',
          'unit': '¥165.937 / 亿',
          'usage': '2.46亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'Kimi-K3',
          'plan': 'GOAT',
          'qualifier': '',
          'price': '¥68 / 月',
          'unit': '¥172.6605 / 亿',
          'usage': '0.394亿',
          'featured': false
        },
        {
          'platform': 'Ollama',
          'model': 'Kimi-K3',
          'plan': 'Team',
          'qualifier': '',
          'price': '¥3,400 / 月',
          'unit': '¥172.6605 / 亿',
          'usage': '19.7亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'Kimi-K3',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥172.6605 / 亿',
          'usage': '3.94亿',
          'featured': false
        },
        {
          'platform': 'WorkBuddy / CodeBuddy',
          'model': 'Kimi-K3',
          'plan': '标准版',
          'qualifier': '',
          'price': '¥70 / 月',
          'unit': '¥173.3568 / 亿',
          'usage': '0.404亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6.1-Sol',
          'plan': 'Max',
          'qualifier': '[>272K]',
          'price': '¥680 / 月',
          'unit': '¥174.352 / 亿',
          'usage': '3.9亿',
          'featured': false
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Astra',
          'plan': 'Plus',
          'qualifier': '[Fast]',
          'price': '¥136 / 月',
          'unit': '¥178.3634 / 亿',
          'usage': '0.762亿',
          'featured': true
        },
        {
          'platform': 'GitHub',
          'model': 'Claude Opus 5.5',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥182.852 / 亿',
          'usage': '3.72亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'Kimi-K3',
          'plan': '旗舰版',
          'qualifier': '',
          'price': '¥899 / 月',
          'unit': '¥188.4322 / 亿',
          'usage': '4.77亿',
          'featured': false
        },
        {
          'platform': 'Qoder 国内版',
          'model': 'GLM-5.3',
          'plan': 'Ultra',
          'qualifier': '',
          'price': '¥559 / 月',
          'unit': '¥188.5611 / 亿',
          'usage': '2.96亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'Kimi-K3',
          'plan': '基础版',
          'qualifier': '',
          'price': '¥30 / 月',
          'unit': '¥188.6418 / 亿',
          'usage': '0.159亿',
          'featured': false
        },
        {
          'platform': 'Qoder 国内版',
          'model': 'GLM-5.3',
          'plan': 'Pro+',
          'qualifier': '',
          'price': '¥169 / 月',
          'unit': '¥190.0228 / 亿',
          'usage': '0.889亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'Kimi-K3',
          'plan': 'Pro+',
          'qualifier': '',
          'price': '¥265.2 / 月',
          'unit': '¥192.3931 / 亿',
          'usage': '1.38亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro+',
          'qualifier': '[>272K]',
          'price': '¥265.2 / 月',
          'unit': '¥194.2779 / 亿',
          'usage': '1.37亿',
          'featured': false
        },
        {
          'platform': '共绩算力',
          'model': 'GLM-5.3',
          'plan': '按量 API',
          'qualifier': '',
          'price': '按量',
          'unit': '¥194.28 / 亿',
          'usage': '—',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'Kimi-K3',
          'plan': '高级版',
          'qualifier': '',
          'price': '¥310 / 月',
          'unit': '¥194.9298 / 亿',
          'usage': '1.59亿',
          'featured': false
        },
        {
          'platform': 'Qoder 国内版',
          'model': 'GLM-5.3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥59 / 月',
          'unit': '¥199.018 / 亿',
          'usage': '0.296亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'Kimi-K3',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥39 / 月',
          'unit': '¥203.13 / 亿',
          'usage': '0.192亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'Kimi-K3',
          'plan': 'Standard',
          'qualifier': '',
          'price': '¥99 / 月',
          'unit': '¥203.13 / 亿',
          'usage': '0.487亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'Kimi-K3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥299 / 月',
          'unit': '¥203.13 / 亿',
          'usage': '1.47亿',
          'featured': false
        },
        {
          'platform': '腾讯云',
          'model': 'Kimi-K3',
          'plan': 'Max',
          'qualifier': '',
          'price': '¥599 / 月',
          'unit': '¥203.13 / 亿',
          'usage': '2.95亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'Claude Opus 5.5',
          'plan': 'Pro+',
          'qualifier': '',
          'price': '¥265.2 / 月',
          'unit': '¥203.7494 / 亿',
          'usage': '1.3亿',
          'featured': false
        },
        {
          'platform': '超算 · Token Plan',
          'model': 'Kimi-K3',
          'plan': '标准版',
          'qualifier': '',
          'price': '¥130 / 月',
          'unit': '¥204.3619 / 亿',
          'usage': '0.636亿',
          'featured': false
        },
        {
          'platform': 'OpenCode',
          'model': 'Kimi-K3',
          'plan': 'Go',
          'qualifier': '',
          'price': '¥68 / 月',
          'unit': '¥230.214 / 亿',
          'usage': '0.295亿',
          'featured': true
        },
        {
          'platform': 'OpenCode',
          'model': 'Kimi-K3',
          'plan': 'Go Plus',
          'qualifier': '',
          'price': '¥272 / 月',
          'unit': '¥230.214 / 亿',
          'usage': '1.18亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'Kimi-K3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥230.214 / 亿',
          'usage': '0.591亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'Kimi-K3',
          'plan': 'Max 10×',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥230.214 / 亿',
          'usage': '2.95亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'Kimi-K3',
          'plan': 'Max 20×',
          'qualifier': '',
          'price': '¥1,360 / 月',
          'unit': '¥230.214 / 亿',
          'usage': '5.91亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'Kimi-K3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥68 / 月',
          'unit': '¥230.214 / 亿',
          'usage': '0.295亿',
          'featured': false
        },
        {
          'platform': '讯飞·星火',
          'model': 'GLM-5.3',
          'plan': '按量 API',
          'qualifier': '',
          'price': '按量',
          'unit': '¥242.85 / 亿',
          'usage': '—',
          'featured': false
        },
        {
          'platform': '共绩算力',
          'model': 'Kimi-K3',
          'plan': '按量 API',
          'qualifier': '',
          'price': '按量',
          'unit': '¥270.84 / 亿',
          'usage': '—',
          'featured': false
        },
        {
          'platform': 'Codex',
          'model': 'GPT-6-Astra',
          'plan': 'Pro $500',
          'qualifier': '[Ultrafast]',
          'price': '¥3,400 / 月',
          'unit': '¥285.3814 / 亿',
          'usage': '11.9亿',
          'featured': true
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6.1-Sol',
          'plan': 'Max 10×',
          'qualifier': '[>272K]',
          'price': '¥680 / 月',
          'unit': '¥314.874 / 亿',
          'usage': '2.16亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6.1-Sol',
          'plan': 'Max 20×',
          'qualifier': '[>272K]',
          'price': '¥1,360 / 月',
          'unit': '¥314.874 / 亿',
          'usage': '4.32亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6.1-Sol',
          'plan': 'Lite',
          'qualifier': '[>272K]',
          'price': '¥54.4 / 月',
          'unit': '¥314.874 / 亿',
          'usage': '0.173亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro',
          'qualifier': '[>272K]',
          'price': '¥136 / 月',
          'unit': '¥314.874 / 亿',
          'usage': '0.432亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6.1-Sol',
          'plan': 'Pro+',
          'qualifier': '[>272K]',
          'price': '¥408 / 月',
          'unit': '¥314.874 / 亿',
          'usage': '1.3亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6.1-Sol',
          'plan': 'Ultra',
          'qualifier': '[>272K]',
          'price': '¥1,360 / 月',
          'unit': '¥314.874 / 亿',
          'usage': '4.32亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'Claude Opus 5.5',
          'plan': 'Max 10×',
          'qualifier': '',
          'price': '¥680 / 月',
          'unit': '¥331.874 / 亿',
          'usage': '2.05亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'Claude Opus 5.5',
          'plan': 'Max 20×',
          'qualifier': '',
          'price': '¥1,360 / 月',
          'unit': '¥331.874 / 亿',
          'usage': '4.1亿',
          'featured': false
        },
        {
          'platform': 'OpenCode',
          'model': 'Kimi-K3',
          'plan': 'Go Teams',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥345.321 / 亿',
          'usage': '0.394亿',
          'featured': true
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'Kimi-K3',
          'plan': 'Lite',
          'qualifier': '',
          'price': '¥54.4 / 月',
          'unit': '¥345.321 / 亿',
          'usage': '0.158亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'Kimi-K3',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥136 / 月',
          'unit': '¥345.321 / 亿',
          'usage': '0.394亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'Kimi-K3',
          'plan': 'Pro+',
          'qualifier': '',
          'price': '¥408 / 月',
          'unit': '¥345.321 / 亿',
          'usage': '1.18亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'Kimi-K3',
          'plan': 'Ultra',
          'qualifier': '',
          'price': '¥1,360 / 月',
          'unit': '¥345.321 / 亿',
          'usage': '3.94亿',
          'featured': false
        },
        {
          'platform': 'Google Antigravity',
          'model': 'Claude Opus 5.5',
          'plan': 'Pro',
          'qualifier': '',
          'price': '¥135.93 / 月',
          'unit': '¥434.4998 / 亿',
          'usage': '0.313亿',
          'featured': false
        },
        {
          'platform': 'Google Antigravity',
          'model': 'Claude Opus 5.5',
          'plan': 'Ultra 5×',
          'qualifier': '',
          'price': '¥679.93 / 月',
          'unit': '¥434.6737 / 亿',
          'usage': '1.56亿',
          'featured': false
        },
        {
          'platform': 'Google Antigravity',
          'model': 'Claude Opus 5.5',
          'plan': 'Ultra 20×',
          'qualifier': '',
          'price': '¥1,359.93 / 月',
          'unit': '¥517.4946 / 亿',
          'usage': '2.63亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6-Astra',
          'plan': 'Max',
          'qualifier': '[≤272K]',
          'price': '¥680 / 月',
          'unit': '¥617.8225 / 亿',
          'usage': '1.1亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6-Astra',
          'plan': 'Pro+',
          'qualifier': '[≤272K]',
          'price': '¥265.2 / 月',
          'unit': '¥688.4308 / 亿',
          'usage': '0.385亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Astra',
          'plan': 'Max 10×',
          'qualifier': '[≤272K]',
          'price': '¥680 / 月',
          'unit': '¥1,151.07 / 亿',
          'usage': '0.591亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Astra',
          'plan': 'Max 20×',
          'qualifier': '[≤272K]',
          'price': '¥1,360 / 月',
          'unit': '¥1,151.07 / 亿',
          'usage': '1.18亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Astra',
          'plan': 'Lite',
          'qualifier': '[≤272K]',
          'price': '¥54.4 / 月',
          'unit': '¥1,151.07 / 亿',
          'usage': '0.047亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Astra',
          'plan': 'Pro',
          'qualifier': '[≤272K]',
          'price': '¥136 / 月',
          'unit': '¥1,151.07 / 亿',
          'usage': '0.118亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Astra',
          'plan': 'Pro+',
          'qualifier': '[≤272K]',
          'price': '¥408 / 月',
          'unit': '¥1,151.07 / 亿',
          'usage': '0.354亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Astra',
          'plan': 'Ultra',
          'qualifier': '[≤272K]',
          'price': '¥1,360 / 月',
          'unit': '¥1,151.07 / 亿',
          'usage': '1.18亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6-Astra',
          'plan': 'Max',
          'qualifier': '[>272K]',
          'price': '¥680 / 月',
          'unit': '¥1,193.145 / 亿',
          'usage': '0.57亿',
          'featured': false
        },
        {
          'platform': 'GitHub',
          'model': 'GPT-6-Astra',
          'plan': 'Pro+',
          'qualifier': '[>272K]',
          'price': '¥265.2 / 月',
          'unit': '¥1,329.5044 / 亿',
          'usage': '0.199亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Astra',
          'plan': 'Pro+',
          'qualifier': '[>272K]',
          'price': '¥408 / 月',
          'unit': '¥2,217.14 / 亿',
          'usage': '0.184亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Astra',
          'plan': 'Max 10×',
          'qualifier': '[>272K]',
          'price': '¥680 / 月',
          'unit': '¥2,217.14 / 亿',
          'usage': '0.307亿',
          'featured': false
        },
        {
          'platform': 'Command Code',
          'model': 'GPT-6-Astra',
          'plan': 'Max 20×',
          'qualifier': '[>272K]',
          'price': '¥1,360 / 月',
          'unit': '¥2,217.14 / 亿',
          'usage': '0.613亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Astra',
          'plan': 'Lite',
          'qualifier': '[>272K]',
          'price': '¥54.4 / 月',
          'unit': '¥2,217.14 / 亿',
          'usage': '0.025亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Astra',
          'plan': 'Pro',
          'qualifier': '[>272K]',
          'price': '¥136 / 月',
          'unit': '¥2,217.14 / 亿',
          'usage': '0.061亿',
          'featured': false
        },
        {
          'platform': 'TRAE 国际版',
          'model': 'GPT-6-Astra',
          'plan': 'Ultra',
          'qualifier': '[>272K]',
          'price': '¥1,360 / 月',
          'unit': '¥2,217.14 / 亿',
          'usage': '0.613亿',
          'featured': false
        }
      ]
    }
  ],
  'plans': [
    {
      'slug': 'volcengine-agent-small',
      'name': 'Small',
      'platform': '字节·方舟 Agent Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 40,
      'currency': '¥',
      'feeCny': 40,
      'dm': 1,
      'models': [
        {
          'm': 'Doubao-Seed-2.1-Pro',
          't': '',
          'u': 0.5,
          'q': [
            80,
            80,
            80,
            80
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.1-Lite',
          't': '',
          'u': 0.1,
          'q': [
            400,
            400,
            400,
            400
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.0-Mini-0428',
          't': '',
          'u': 0.05,
          'q': [
            800,
            800,
            800,
            800
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-Evolving',
          't': '',
          'u': 0.4,
          'q': [
            100,
            100,
            100,
            100
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.32000000000000006,
          'q': [
            125,
            125,
            125,
            125
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.9599999999999999,
          'q': [
            41.7,
            41.7,
            41.7,
            41.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.8999999999999999,
          'q': [
            44.4,
            44.4,
            44.4,
            44.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.1,
          'q': [
            400,
            400,
            400,
            400
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.1,
          'q': [
            400,
            400,
            400,
            400
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 1.1,
          'q': [
            36.4,
            36.4,
            36.4,
            36.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.15,
          'q': [
            266.7,
            266.7,
            266.7,
            266.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[Economy]',
          'u': 0.11999999999999998,
          'q': [
            333.3,
            333.3,
            333.3,
            333.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.7000000000000001,
          'q': [
            57.1,
            57.1,
            57.1,
            57.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.72,
          'q': [
            55.6,
            55.6,
            55.6,
            55.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K3.2-Flash',
          't': '',
          'u': 0.15,
          'q': [
            266.7,
            266.7,
            266.7,
            266.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.2-Turbo',
          't': '',
          'u': 0.4,
          'q': [
            100,
            100,
            100,
            100
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Coze-2.2-Turbo',
          't': '',
          'u': 0.4,
          'q': [
            100,
            100,
            100,
            100
          ],
          's': 'c',
          'w': null,
          'b': 'Coze',
          'p': null
        }
      ]
    },
    {
      'slug': 'volcengine-agent-medium',
      'name': 'Medium',
      'platform': '字节·方舟 Agent Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 200,
      'currency': '¥',
      'feeCny': 200,
      'dm': 1,
      'models': [
        {
          'm': 'Doubao-Seed-2.1-Pro',
          't': '',
          'u': 0.5,
          'q': [
            400,
            400,
            400,
            400
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.1-Lite',
          't': '',
          'u': 0.1,
          'q': [
            2000,
            2000,
            2000,
            2000
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.0-Mini-0428',
          't': '',
          'u': 0.05,
          'q': [
            4000,
            4000,
            4000,
            4000
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-Evolving',
          't': '',
          'u': 0.4,
          'q': [
            500,
            500,
            500,
            500
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.32,
          'q': [
            625,
            625,
            625,
            625
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.96,
          'q': [
            208.3,
            208.3,
            208.3,
            208.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.8999999999999999,
          'q': [
            222.2,
            222.2,
            222.2,
            222.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.1,
          'q': [
            2000,
            2000,
            2000,
            2000
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.1,
          'q': [
            2000,
            2000,
            2000,
            2000
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 1.1,
          'q': [
            181.8,
            181.8,
            181.8,
            181.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.15,
          'q': [
            1333.3,
            1333.3,
            1333.3,
            1333.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[Economy]',
          'u': 0.12,
          'q': [
            1666.7,
            1666.7,
            1666.7,
            1666.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.7,
          'q': [
            285.7,
            285.7,
            285.7,
            285.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.72,
          'q': [
            277.8,
            277.8,
            277.8,
            277.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K3.2-Flash',
          't': '',
          'u': 0.15,
          'q': [
            1333.3,
            1333.3,
            1333.3,
            1333.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.2-Turbo',
          't': '',
          'u': 0.4,
          'q': [
            500,
            500,
            500,
            500
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Coze-2.2-Turbo',
          't': '',
          'u': 0.4,
          'q': [
            500,
            500,
            500,
            500
          ],
          's': 'c',
          'w': null,
          'b': 'Coze',
          'p': null
        }
      ]
    },
    {
      'slug': 'volcengine-agent-large',
      'name': 'Large',
      'platform': '字节·方舟 Agent Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 500,
      'currency': '¥',
      'feeCny': 500,
      'dm': 1,
      'models': [
        {
          'm': 'Doubao-Seed-2.1-Pro',
          't': '',
          'u': 0.5,
          'q': [
            1000,
            1000,
            1000,
            1000
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.1-Lite',
          't': '',
          'u': 0.1,
          'q': [
            5000,
            5000,
            5000,
            5000
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.0-Mini-0428',
          't': '',
          'u': 0.05,
          'q': [
            10000,
            10000,
            10000,
            10000
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-Evolving',
          't': '',
          'u': 0.4,
          'q': [
            1250,
            1250,
            1250,
            1250
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.32000000000000006,
          'q': [
            1562.5,
            1562.5,
            1562.5,
            1562.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.96,
          'q': [
            520.8,
            520.8,
            520.8,
            520.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.9,
          'q': [
            555.6,
            555.6,
            555.6,
            555.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.1,
          'q': [
            5000,
            5000,
            5000,
            5000
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.1,
          'q': [
            5000,
            5000,
            5000,
            5000
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 1.1,
          'q': [
            454.5,
            454.5,
            454.5,
            454.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.15,
          'q': [
            3333.3,
            3333.3,
            3333.3,
            3333.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[Economy]',
          'u': 0.12,
          'q': [
            4166.7,
            4166.7,
            4166.7,
            4166.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.7000000000000001,
          'q': [
            714.3,
            714.3,
            714.3,
            714.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.7199999999999999,
          'q': [
            694.4,
            694.4,
            694.4,
            694.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K3.2-Flash',
          't': '',
          'u': 0.15,
          'q': [
            3333.3,
            3333.3,
            3333.3,
            3333.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.2-Turbo',
          't': '',
          'u': 0.4,
          'q': [
            1250,
            1250,
            1250,
            1250
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Coze-2.2-Turbo',
          't': '',
          'u': 0.4,
          'q': [
            1250,
            1250,
            1250,
            1250
          ],
          's': 'c',
          'w': null,
          'b': 'Coze',
          'p': null
        }
      ]
    },
    {
      'slug': 'volcengine-agent-max',
      'name': 'Max',
      'platform': '字节·方舟 Agent Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 1000,
      'currency': '¥',
      'feeCny': 1000,
      'dm': 1,
      'models': [
        {
          'm': 'Doubao-Seed-2.1-Pro',
          't': '',
          'u': 0.5,
          'q': [
            2000,
            2000,
            2000,
            2000
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.1-Lite',
          't': '',
          'u': 0.1,
          'q': [
            10000,
            10000,
            10000,
            10000
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.0-Mini-0428',
          't': '',
          'u': 0.05,
          'q': [
            20000,
            20000,
            20000,
            20000
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-Evolving',
          't': '',
          'u': 0.4,
          'q': [
            2500,
            2500,
            2500,
            2500
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.32000000000000006,
          'q': [
            3125,
            3125,
            3125,
            3125
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.96,
          'q': [
            1041.7,
            1041.7,
            1041.7,
            1041.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.9,
          'q': [
            1111.1,
            1111.1,
            1111.1,
            1111.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.1,
          'q': [
            10000,
            10000,
            10000,
            10000
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.1,
          'q': [
            10000,
            10000,
            10000,
            10000
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 1.1,
          'q': [
            909.1,
            909.1,
            909.1,
            909.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.15,
          'q': [
            6666.7,
            6666.7,
            6666.7,
            6666.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[Economy]',
          'u': 0.12,
          'q': [
            8333.3,
            8333.3,
            8333.3,
            8333.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.7000000000000001,
          'q': [
            1428.6,
            1428.6,
            1428.6,
            1428.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.7199999999999999,
          'q': [
            1388.9,
            1388.9,
            1388.9,
            1388.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K3.2-Flash',
          't': '',
          'u': 0.15,
          'q': [
            6666.7,
            6666.7,
            6666.7,
            6666.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.2-Turbo',
          't': '',
          'u': 0.4,
          'q': [
            2500,
            2500,
            2500,
            2500
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Coze-2.2-Turbo',
          't': '',
          'u': 0.4,
          'q': [
            2500,
            2500,
            2500,
            2500
          ],
          's': 'c',
          'w': null,
          'b': 'Coze',
          'p': null
        }
      ]
    },
    {
      'slug': 'volcengine-coding-lite',
      'name': 'Lite',
      'platform': '字节·方舟 Coding Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 40,
      'currency': '¥',
      'feeCny': 40,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.06666666666666667,
          'q': [
            null,
            null,
            600,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.1-Pro',
          't': '',
          'u': 0.3333333333333333,
          'q': [
            null,
            null,
            120,
            null
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.1-Lite',
          't': '',
          'u': 0.06666666666666667,
          'q': [
            null,
            null,
            600,
            null
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.0-Mini-0428',
          't': '',
          'u': 0.03333333333333333,
          'q': [
            null,
            null,
            1200,
            null
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-Evolving',
          't': '',
          'u': 0.26666666666666666,
          'q': [
            null,
            null,
            150,
            null
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.7333333333333333,
          'q': [
            null,
            null,
            54.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.7333333333333333,
          'q': [
            null,
            null,
            54.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.06666666666666667,
          'q': [
            null,
            null,
            600,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.7333333333333333,
          'q': [
            null,
            null,
            54.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.13999999999999999,
          'q': [
            null,
            null,
            285.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.3333333333333333,
          'q': [
            null,
            null,
            120,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.5866666666666668,
          'q': [
            null,
            null,
            68.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'volcengine-coding-pro',
      'name': 'Pro',
      'platform': '字节·方舟 Coding Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 200,
      'currency': '¥',
      'feeCny': 200,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.06666666666666667,
          'q': [
            null,
            null,
            3000,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.1-Pro',
          't': '',
          'u': 0.3333333333333333,
          'q': [
            null,
            null,
            600,
            null
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.1-Lite',
          't': '',
          'u': 0.06666666666666667,
          'q': [
            null,
            null,
            3000,
            null
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-2.0-Mini-0428',
          't': '',
          'u': 0.03333333333333333,
          'q': [
            null,
            null,
            6000,
            null
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Doubao-Seed-Evolving',
          't': '',
          'u': 0.26666666666666666,
          'q': [
            null,
            null,
            750,
            null
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.7333333333333333,
          'q': [
            null,
            null,
            272.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.7333333333333333,
          'q': [
            null,
            null,
            272.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.06666666666666667,
          'q': [
            null,
            null,
            3000,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.7333333333333333,
          'q': [
            null,
            null,
            272.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.14,
          'q': [
            null,
            null,
            1428.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.3333333333333333,
          'q': [
            null,
            null,
            600,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.5866666666666667,
          'q': [
            null,
            null,
            340.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'zhipu-token-lite',
      'name': '新Lite',
      'platform': '智谱AI',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 118,
      'currency': '¥',
      'feeCny': 118,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.4',
          't': '[峰]',
          'u': 0.3978443750000001,
          'q': [
            84.8,
            135.9,
            296.6,
            331.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '[谷]',
          'u': 0.19892218750000004,
          'q': [
            169.7,
            271.8,
            593.2,
            662.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[谷]',
          'u': 0.3053545000000001,
          'q': [
            113.2,
            180.2,
            386.4,
            430.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[峰]',
          'u': 0.6107090000000002,
          'q': [
            56.6,
            90.1,
            193.2,
            215.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[谷]',
          'u': 0.05042766875000001,
          'q': [
            678.8,
            1083.8,
            2340,
            2608.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[峰]',
          'u': 0.10085533750000002,
          'q': [
            339.4,
            541.9,
            1170,
            1304.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'zhipu-token-pro',
      'name': '新Pro',
      'platform': '智谱AI',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 538,
      'currency': '¥',
      'feeCny': 538,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.4',
          't': '[峰]',
          'u': 0.3023167708333334,
          'q': [
            509,
            815.4,
            1779.6,
            1988.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '[谷]',
          'u': 0.1511583854166667,
          'q': [
            1018,
            1630.8,
            3559.2,
            3977.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[谷]',
          'u': 0.2320349166666667,
          'q': [
            678.9,
            1081.5,
            2318.6,
            2581.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[峰]',
          'u': 0.4640698333333334,
          'q': [
            339.5,
            540.7,
            1159.3,
            1290.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[谷]',
          'u': 0.038319330208333335,
          'q': [
            4073,
            6502.5,
            14039.9,
            15652.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[峰]',
          'u': 0.07663866041666667,
          'q': [
            2036.5,
            3251.3,
            7020,
            7826.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'zhipu-token-max',
      'name': '新Max',
      'platform': '智谱AI',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 1078,
      'currency': '¥',
      'feeCny': 1078,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.4',
          't': '[峰]',
          'u': 0.25961031250000005,
          'q': [
            1187.7,
            1902.6,
            4152.4,
            4640.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '[谷]',
          'u': 0.12980515625000003,
          'q': [
            2375.3,
            3805.3,
            8304.8,
            9280.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[谷]',
          'u': 0.19925675000000007,
          'q': [
            1584.2,
            2523.4,
            5410.1,
            6022.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[峰]',
          'u': 0.39851350000000013,
          'q': [
            792.1,
            1261.7,
            2705.1,
            3011.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[谷]',
          'u': 0.032906190625000005,
          'q': [
            9503.6,
            15172.6,
            32759.8,
            36522.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[峰]',
          'u': 0.06581238125000001,
          'q': [
            4751.8,
            7586.3,
            16379.9,
            18261.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'minimax-mplan-go',
      'name': 'M Plan Go',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 49,
      'currency': '¥',
      'feeCny': 49,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.027567826086956525,
          'q': [
            446.5,
            737,
            1777.4,
            2032.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.33081391304347824,
          'q': [
            37.2,
            61.4,
            148.1,
            169.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.07718991304347828,
          'q': [
            159.5,
            263.2,
            634.8,
            725.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.03859495652173914,
          'q': [
            319,
            526.4,
            1269.6,
            1451.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax M3.1 Flash Preview',
          't': '',
          'u': 0.0308,
          'q': [
            null,
            null,
            1598,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': null,
          'x': 1,
          'd': '2026-10-01'
        }
      ]
    },
    {
      'slug': 'minimax-mplan-explore',
      'name': 'M Plan Explore',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 119,
      'currency': '¥',
      'feeCny': 119,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.0223168115942029,
          'q': [
            1339.6,
            2211,
            5332.3,
            6097.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.26780173913043476,
          'q': [
            111.6,
            184.2,
            444.4,
            508.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.062487072463768126,
          'q': [
            478.4,
            789.6,
            1904.4,
            2177.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.031243536231884063,
          'q': [
            956.9,
            1579.3,
            3808.8,
            4355.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax M3.1 Flash Preview',
          't': '',
          'u': 0.0249,
          'q': [
            null,
            null,
            4794.1,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': null,
          'x': 1,
          'd': '2026-10-01'
        }
      ]
    },
    {
      'slug': 'minimax-mplan-build',
      'name': 'M Plan Build',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 469,
      'currency': '¥',
      'feeCny': 469,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.0219886231884058,
          'q': [
            5358.6,
            8843.8,
            21329.2,
            24389.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.2638634782608696,
          'q': [
            446.5,
            737,
            1777.4,
            2032.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.06156814492753624,
          'q': [
            1913.8,
            3158.5,
            7617.6,
            8710.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.03078407246376812,
          'q': [
            3827.6,
            6317,
            15235.2,
            17421.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax M3.1 Flash Preview',
          't': '',
          'u': 0.0245,
          'q': [
            null,
            null,
            19176.4,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': null,
          'x': 1,
          'd': '2026-10-01'
        }
      ]
    },
    {
      'slug': 'minimax-mplan-scale',
      'name': 'M Plan Scale',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 1299,
      'currency': '¥',
      'feeCny': 1299,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.02214632411067194,
          'q': [
            14736.1,
            24320.5,
            58655.3,
            67072.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.2657558893280632,
          'q': [
            1228,
            2026.7,
            4887.9,
            5589.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.06200970750988144,
          'q': [
            5262.9,
            8685.9,
            20948.3,
            23954.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.03100485375494072,
          'q': [
            10525.8,
            17371.8,
            41896.7,
            47908.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        }
      ]
    },
    {
      'slug': 'kimi-plus-2026',
      'name': 'Plus',
      'platform': 'Kimi',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 99,
      'currency': '¥',
      'feeCny': 99,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '[≤256K]',
          'u': 1.0566200715840006,
          'q': [
            8.3,
            16,
            93.7,
            164.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.6619615200000004,
          'q': [
            14.3,
            27.2,
            149.6,
            248.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 0.5699,
          'q': [
            28.1,
            50.3,
            173.7,
            222.2
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ],
          'd': '2026-10-27'
        },
        {
          'm': 'Kimi-K3',
          't': '[≤256K]',
          'u': 0.5017421376000003,
          'q': [
            null,
            null,
            197.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi K2.7 Code (v2)',
          't': '',
          'u': 0.6726,
          'q': [
            37.1,
            61.2,
            147.2,
            168.2
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ],
          'd': '2026-08-20'
        }
      ]
    },
    {
      'slug': 'kimi-pro-2026',
      'name': 'Pro',
      'platform': 'Kimi',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 199,
      'currency': '¥',
      'feeCny': 199,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.4247826146368002,
          'q': [
            null,
            null,
            468.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '[高速]',
          'u': 0.8495652292736005,
          'q': [
            null,
            null,
            234.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.26612190400000013,
          'q': [
            71.4,
            136.2,
            747.8,
            1244.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 0.2296,
          'q': [
            140.2,
            250.9,
            866.9,
            1108.8
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ],
          'd': '2026-10-27'
        },
        {
          'm': 'Kimi-K3',
          't': '[≤256K]',
          'u': 0.20171047552000013,
          'q': [
            null,
            null,
            986.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code-HighSpeed',
          't': '',
          'u': 0.7983657120000005,
          'q': [
            null,
            null,
            249.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi K2.7 Code (v2)',
          't': '',
          'u': 0.2708,
          'q': [
            185.2,
            305.4,
            734.8,
            839.8
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ],
          'd': '2026-08-20'
        }
      ]
    },
    {
      'slug': 'kimi-max-2026',
      'name': 'Max',
      'platform': 'Kimi',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 699,
      'currency': '¥',
      'feeCny': 699,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.46627363007400024,
          'q': [
            null,
            null,
            1499.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '[高速]',
          'u': 0.9325472601480005,
          'q': [
            null,
            null,
            749.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.29211559500000017,
          'q': [
            228.4,
            436,
            2392.9,
            3981.5
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 0.4134,
          'q': [
            273.5,
            489.5,
            1690.9,
            2162.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ],
          'd': '2026-10-26~2026-11-02'
        },
        {
          'm': 'Kimi-K3',
          't': '[≤256K]',
          'u': 0.22141272360000014,
          'q': [
            null,
            null,
            3157,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code-HighSpeed',
          't': '',
          'u': 0.8763467850000005,
          'q': [
            null,
            null,
            797.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi K2.7 Code (v2)',
          't': '',
          'u': 0.3171,
          'q': [
            555.6,
            916.3,
            2204.5,
            2519.4
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ],
          'd': '2026-08-20'
        }
      ]
    },
    {
      'slug': 'kimi-ultra-2026',
      'name': 'Ultra',
      'platform': 'Kimi',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 1399,
      'currency': '¥',
      'feeCny': 1399,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.46660715913700024,
          'q': [
            null,
            null,
            2998.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '[高速]',
          'u': 0.9332143182740005,
          'q': [
            null,
            null,
            1499.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.2923245475000002,
          'q': [
            456.8,
            871.9,
            4785.8,
            7963
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 0.4138,
          'q': [
            546.9,
            978.7,
            3381,
            4324.5
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ],
          'd': '2026-10-26~2026-11-02'
        },
        {
          'm': 'Kimi-K3',
          't': '[≤256K]',
          'u': 0.22157110180000014,
          'q': [
            null,
            null,
            6314,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code-HighSpeed',
          't': '',
          'u': 0.8769736425000005,
          'q': [
            null,
            null,
            1595.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi K2.7 Code (v2)',
          't': '',
          'u': 0.3173,
          'q': [
            1111.1,
            1832.6,
            4409.1,
            5038.8
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ],
          'd': '2026-08-20'
        }
      ]
    },
    {
      'slug': 'deepseek-official-api',
      'name': '按量 API',
      'platform': 'DeepSeek',
      'status': 'open',
      'billing': 'payg',
      'origin': 'codingplan',
      'fee': null,
      'currency': '¥',
      'feeCny': null,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.06427750000000003,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1,
            0.02,
            4
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.12855500000000006,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2,
            0.04,
            8
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.3249562500000001,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.5,
            0.15,
            13.5
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.6499125000000002,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            9,
            0.3,
            27
          ]
        }
      ]
    },
    {
      'slug': 'opencode-go',
      'name': 'Go',
      'platform': 'OpenCode',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 10,
      'currency': '$',
      'feeCny': 68,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.3332,
          'q': [
            null,
            null,
            204.1,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ],
          'x': 1,
          'd': '2026-12-02'
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.0428,
          'q': [
            394.8,
            653,
            1587.1,
            1818.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.1129,
          'q': [
            141.3,
            236.7,
            602.4,
            698.3
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-11-18'
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.2442,
          'q': [
            4.9,
            8.8,
            30.3,
            38.7
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 4.7222,
          'q': [
            2.2,
            4,
            14.4,
            18.8
          ],
          's': 'r',
          'w': 'standard',
          'b': '阶跃星辰',
          'p': [
            6.8,
            0.68,
            18.36
          ],
          'd': '2026-12-01'
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.0118,
          'q': [
            425.5,
            830.4,
            5779.4,
            12289.5
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.1242,
          'q': [
            34.2,
            67.6,
            547.4,
            1483.5
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0247,
            5.916
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.08799200000000003,
          'q': [
            194.2,
            320.4,
            772.8,
            883.7
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.17598400000000006,
          'q': [
            97.1,
            160.2,
            386.4,
            441.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '[Contributor]',
          'u': 0.008914233333333339,
          'q': [
            561.7,
            1096.1,
            7628.2,
            16221
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '[Contributor]',
          'u': 0.008914233333333339,
          'q': [
            561.7,
            1096.1,
            7628.2,
            16221
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.6583500000000002,
          'q': [
            7.3,
            12.8,
            41,
            51
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '',
          'u': 0.05652273333333334,
          'q': [
            192.8,
            345.6,
            1203.1,
            1543.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.02,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.07447133333333336,
          'q': [
            143.9,
            258.6,
            913.1,
            1178.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.272,
            10.88
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[>256K]',
          'u': 0.223414,
          'q': [
            48,
            86.2,
            304.4,
            392.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.16,
            0.816,
            32.64
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.009042810000000005,
          'q': [
            622.3,
            1203.2,
            7519.8,
            14099.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.01808562000000001,
          'q': [
            311.2,
            601.6,
            3759.9,
            7049.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.28800493333333343,
          'q': [
            21.4,
            41.1,
            236.1,
            408.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.5760098666666669,
          'q': [
            10.7,
            20.5,
            118.1,
            204.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.1019,
          'q': [
            71.2,
            134.4,
            667.2,
            1030.1
          ],
          's': 'r',
          'w': 'standard',
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ],
          'd': '2026-11-05'
        },
        {
          'm': 'Hy4-preview',
          't': '',
          'u': 0.21237986666666678,
          'q': [
            34.2,
            64.5,
            320.2,
            494.3
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Hy3',
          't': '',
          'u': 0.04867525000000001,
          'q': [
            417,
            661.1,
            1397,
            1550.4
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.952,
            0.238,
            3.944
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[≤200K]',
          'u': 2.729633333333333,
          'q': [
            7.3,
            11.7,
            24.9,
            27.7
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[>200K]',
          'u': 5.459266666666666,
          'q': [
            3.7,
            5.8,
            12.5,
            13.9
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.07673800000000001,
          'q': [
            143.3,
            256.5,
            886.1,
            1133.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.14780933333333338,
          'q': [
            72,
            129.5,
            460.1,
            595
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.15800933333333336,
          'q': [
            71.4,
            127.2,
            430.4,
            546
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.3024186666666668,
          'q': [
            35.9,
            64.4,
            224.9,
            288.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[≤100K]',
          'u': 0.07673800000000001,
          'q': [
            143.3,
            256.5,
            886.1,
            1133.4
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[>100K]',
          'u': 0.38369000000000003,
          'q': [
            28.7,
            51.3,
            177.2,
            226.7
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            3.4,
            0.34,
            17
          ]
        },
        {
          'm': 'Gemini 4 Argon',
          't': '',
          'u': 2.212493333333334,
          'q': [
            3.5,
            6.6,
            30.7,
            45.4
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.0724,
          'q': [
            null,
            null,
            939,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ],
          'x': 1,
          'd': '2026-10-30'
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.7616850000000003,
          'q': [
            9.5,
            17.9,
            89.3,
            138.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            10.2,
            0.51,
            30.6
          ]
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.005251810000000003,
          'q': [
            1349.4,
            2553,
            12947.9,
            20291.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        },
        {
          'm': 'LongCat-2.5',
          't': '',
          'u': 0.0286,
          'q': [
            196.8,
            380.6,
            2378.5,
            4459.7
          ],
          's': 'r',
          'w': 'standard',
          'b': 'LongCat',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-11-23'
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.3807,
          'q': [
            null,
            null,
            178.6,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'MiniMax',
          'p': [
            5.44,
            0.34,
            21.08
          ],
          'x': 1,
          'd': '2026-12-04'
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.4021,
          'q': [
            null,
            null,
            48.5,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'x': 1,
          'd': '2026-12-04'
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[Fast] [谷]',
          'u': 0.09042810000000005,
          'q': [
            62.2,
            120.3,
            752,
            1410
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[Fast] [峰]',
          'u': 0.1808562000000001,
          'q': [
            31.1,
            60.2,
            376,
            705
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.08,
            0.0816,
            16.32
          ]
        },
        {
          'm': 'Kimi-K3.2-Flash',
          't': '',
          'u': 0.12057080000000008,
          'q': [
            46.7,
            90.2,
            564,
            1057.5
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'MiMo V2.5',
          't': '',
          'u': 0.0086,
          'q': [
            null,
            null,
            7878.2,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'MiMo V2.5 Pro',
          't': '',
          'u': 0.0908,
          'q': [
            185.4,
            307,
            749.2,
            859.1
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            6.8,
            1.36,
            20.4
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Muse Spark 1.3 Contributor',
          't': '',
          'u': 0.0062,
          'q': [
            null,
            null,
            11029.4,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Muse',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Muse Spark 1.2 Contributor',
          't': '',
          'u': 0.0062,
          'q': [
            null,
            null,
            11029.4,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Muse',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen4 Max',
          't': '',
          'u': 4.9635,
          'q': [
            1.5,
            2.8,
            13.7,
            21.2
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': [
            10,
            0.5,
            30
          ],
          'd': '2026-11-17'
        },
        {
          'm': 'Qwen3.8 Max',
          't': '',
          'u': 1.4624,
          'q': [
            null,
            null,
            46.5,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.8 Flash',
          't': '',
          'u': 0.049,
          'q': [
            null,
            null,
            1387.6,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.7 Plus',
          't': '',
          'u': 0.0687,
          'q': [
            248.7,
            410.5,
            990,
            1132.1
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': [
            2.72,
            0.544,
            10.88
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0086,
          'q': [
            656.1,
            1268.5,
            7928.3,
            14865.6
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-10-30'
        },
        {
          'm': 'DeepSeek V4 Pro',
          't': '',
          'u': 0.2742,
          'q': [
            22.5,
            43.2,
            248,
            428.9
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Hy4 Flash',
          't': '',
          'u': 0.005,
          'q': [
            1415.5,
            2678.1,
            13582.3,
            21286.1
          ],
          's': 'r',
          'w': 'standard',
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ],
          'd': '2026-12-01'
        },
        {
          'm': 'Gemini 4 Argon Contributor',
          't': '',
          'u': 1.7848,
          'q': [
            null,
            null,
            38.1,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Gemini',
          'p': null,
          'x': 1,
          'd': '2026-12-03'
        }
      ]
    },
    {
      'slug': 'opencode-go-plus',
      'name': 'Go Plus',
      'platform': 'OpenCode',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 40,
      'currency': '$',
      'feeCny': 272,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.7673800000000001,
          'q': [
            57.3,
            102.6,
            354.5,
            453.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.05790577777777779,
          'q': [
            1168.5,
            1932.7,
            4697.3,
            5381.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.22944220000000004,
          'q': [
            278.1,
            465.8,
            1185.5,
            1374.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.3021400000000005,
          'q': [
            19.1,
            34.2,
            118.2,
            151.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 0.2384155555555556,
          'q': [
            173.6,
            313.6,
            1140.9,
            1490.4
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            6.8,
            0.68,
            18.36
          ]
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.024959853333333344,
          'q': [
            802.4,
            1565.9,
            10897.5,
            23172.8
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.13336060833333344,
          'q': [
            127.7,
            252,
            2039.6,
            5519.3
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0247,
            5.916
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.11732266666666666,
          'q': [
            582.5,
            961.3,
            2318.4,
            2651.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.23464533333333332,
          'q': [
            291.2,
            480.6,
            1159.2,
            1325.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '[Contributor]',
          'u': 0.017828466666666678,
          'q': [
            1123.4,
            2192.2,
            15256.5,
            32442
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '[Contributor]',
          'u': 0.017828466666666678,
          'q': [
            1123.4,
            2192.2,
            15256.5,
            32442
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.6583500000000002,
          'q': [
            29,
            51.2,
            164,
            204
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '',
          'u': 0.07536364444444446,
          'q': [
            578.5,
            1036.7,
            3609.2,
            4630.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.02,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.09929511111111115,
          'q': [
            431.8,
            775.7,
            2739.3,
            3534.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.272,
            10.88
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[>256K]',
          'u': 0.2978853333333334,
          'q': [
            143.9,
            258.6,
            913.1,
            1178.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.16,
            0.816,
            32.64
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.01808562000000001,
          'q': [
            1244.7,
            2406.3,
            15039.6,
            28199.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.03617124000000002,
          'q': [
            622.3,
            1203.2,
            7519.8,
            14099.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.28800493333333343,
          'q': [
            85.7,
            164.4,
            944.4,
            1633.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.5760098666666669,
          'q': [
            42.9,
            82.2,
            472.2,
            816.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.10618993333333339,
          'q': [
            273.5,
            516.1,
            2561.4,
            3954.4
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Hy4-preview',
          't': '',
          'u': 0.21237986666666678,
          'q': [
            136.7,
            258.1,
            1280.7,
            1977.2
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Hy3',
          't': '',
          'u': 0.04867525000000001,
          'q': [
            1668.2,
            2644.5,
            5588.1,
            6201.6
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.952,
            0.238,
            3.944
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[≤200K]',
          'u': 2.729633333333333,
          'q': [
            29.4,
            46.7,
            99.6,
            110.8
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[>200K]',
          'u': 5.459266666666666,
          'q': [
            14.7,
            23.3,
            49.8,
            55.4
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.07673800000000001,
          'q': [
            573.4,
            1026,
            3544.5,
            4533.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.14780933333333338,
          'q': [
            288.2,
            518.2,
            1840.2,
            2379.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.15800933333333336,
          'q': [
            285.5,
            508.9,
            1721.4,
            2183.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.3024186666666668,
          'q': [
            143.6,
            257.5,
            899.4,
            1155.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[≤100K]',
          'u': 0.07673800000000001,
          'q': [
            573.4,
            1026,
            3544.5,
            4533.7
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[>100K]',
          'u': 0.38369000000000003,
          'q': [
            114.7,
            205.2,
            708.9,
            906.7
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            3.4,
            0.34,
            17
          ]
        },
        {
          'm': 'Gemini 4 Argon',
          't': '',
          'u': 2.212493333333334,
          'q': [
            14.2,
            26.5,
            122.9,
            181.7
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.08378025000000001,
          'q': [
            511.8,
            919.4,
            3246.6,
            4189.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.7616850000000003,
          'q': [
            38,
            71.8,
            357.1,
            552.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            10.2,
            0.51,
            30.6
          ]
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.010503620000000005,
          'q': [
            2698.7,
            5106.1,
            25895.8,
            40583.8
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        },
        {
          'm': 'LongCat-2.5',
          't': '',
          'u': 0.03014270000000002,
          'q': [
            746.8,
            1443.8,
            9023.7,
            16919.5
          ],
          's': 'c',
          'w': null,
          'b': 'LongCat',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.46495000000000014,
          'q': [
            71.4,
            132.7,
            585,
            839.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            5.44,
            0.34,
            21.08
          ]
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.5296146666666672,
          'q': [
            41.7,
            69.9,
            177.8,
            206.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[Fast] [谷]',
          'u': 0.09042810000000005,
          'q': [
            248.9,
            481.3,
            3007.9,
            5639.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[Fast] [峰]',
          'u': 0.1808562000000001,
          'q': [
            124.5,
            240.6,
            1504,
            2819.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.08,
            0.0816,
            16.32
          ]
        },
        {
          'm': 'Kimi-K3.2-Flash',
          't': '',
          'u': 0.12057080000000008,
          'q': [
            186.7,
            360.9,
            2255.9,
            4229.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        }
      ]
    },
    {
      'slug': 'opencode-go-teams',
      'name': 'Go Teams',
      'platform': 'OpenCode',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 20,
      'currency': '$',
      'feeCny': 136,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.7083507692307693,
          'q': [
            31.1,
            55.6,
            192,
            245.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.08017723076923078,
          'q': [
            422,
            697.9,
            1696.2,
            1943.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.22384604878048783,
          'q': [
            142.6,
            238.7,
            607.6,
            704.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 3.4532100000000003,
          'q': [
            6.4,
            11.4,
            39.4,
            50.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 0.3301138461538462,
          'q': [
            62.7,
            113.2,
            412,
            538.2
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            6.8,
            0.68,
            18.36
          ]
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.023039864615384625,
          'q': [
            434.6,
            848.2,
            5902.8,
            12552
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.20004091250000017,
          'q': [
            42.6,
            84,
            679.9,
            1839.8
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0247,
            5.916
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.16244676923076926,
          'q': [
            210.3,
            347.1,
            837.2,
            957.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.3248935384615385,
          'q': [
            105.2,
            173.6,
            418.6,
            478.7
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '[Contributor]',
          'u': 0.016457046153846164,
          'q': [
            608.5,
            1187.4,
            8263.9,
            17572.7
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '[Contributor]',
          'u': 0.016457046153846164,
          'q': [
            608.5,
            1187.4,
            8263.9,
            17572.7
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 2.4875250000000007,
          'q': [
            9.7,
            17.1,
            54.7,
            68
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '',
          'u': 0.09689611428571432,
          'q': [
            225,
            403.2,
            1403.6,
            1800.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.02,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.13748553846153852,
          'q': [
            155.9,
            280.1,
            989.2,
            1276.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.272,
            10.88
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[>256K]',
          'u': 0.4124566153846154,
          'q': [
            52,
            93.4,
            329.7,
            425.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.16,
            0.816,
            32.64
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.017224400000000008,
          'q': [
            653.4,
            1263.3,
            7895.8,
            14804.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.034448800000000016,
          'q': [
            326.7,
            631.7,
            3947.9,
            7402.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.4320074000000002,
          'q': [
            28.6,
            54.8,
            314.8,
            544.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.8640148000000004,
          'q': [
            14.3,
            27.4,
            157.4,
            272.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.19604295384615394,
          'q': [
            74.1,
            139.8,
            693.7,
            1071
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Hy4-preview',
          't': '',
          'u': 0.36407977142857156,
          'q': [
            39.9,
            75.3,
            373.5,
            576.7
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Hy3',
          't': '',
          'u': 0.08986200000000001,
          'q': [
            451.8,
            716.2,
            1513.4,
            1679.6
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.952,
            0.238,
            3.944
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[≤200K]',
          'u': 4.094449999999999,
          'q': [
            9.8,
            15.6,
            33.2,
            36.9
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[>200K]',
          'u': 8.188899999999999,
          'q': [
            4.9,
            7.8,
            16.6,
            18.5
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.11510700000000003,
          'q': [
            191.1,
            342,
            1181.5,
            1511.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.22171400000000005,
          'q': [
            96.1,
            172.7,
            613.4,
            793.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.23701400000000006,
          'q': [
            95.2,
            169.6,
            573.8,
            728
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.45362800000000014,
          'q': [
            47.9,
            85.8,
            299.8,
            385.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[≤100K]',
          'u': 0.11510700000000003,
          'q': [
            191.1,
            342,
            1181.5,
            1511.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[>100K]',
          'u': 0.5755350000000001,
          'q': [
            38.2,
            68.4,
            236.3,
            302.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            3.4,
            0.34,
            17
          ]
        },
        {
          'm': 'Gemini 4 Argon',
          't': '',
          'u': 3.3187400000000014,
          'q': [
            4.7,
            8.8,
            41,
            60.6
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.1340484,
          'q': [
            159.9,
            287.3,
            1014.6,
            1309.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 1.1425275000000006,
          'q': [
            12.7,
            23.9,
            119,
            184.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            10.2,
            0.51,
            30.6
          ]
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.010003447619047624,
          'q': [
            1416.8,
            2680.7,
            13595.3,
            21306.5
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        },
        {
          'm': 'LongCat-2.5',
          't': '',
          'u': 0.055648061538461566,
          'q': [
            202.3,
            391,
            2443.9,
            4582.4
          ],
          's': 'c',
          'w': null,
          'b': 'LongCat',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.6974250000000004,
          'q': [
            23.8,
            44.2,
            195,
            279.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            5.44,
            0.34,
            21.08
          ]
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 2.2944220000000004,
          'q': [
            13.9,
            23.3,
            59.3,
            68.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[Fast] [谷]',
          'u': 0.14468496000000008,
          'q': [
            77.8,
            150.4,
            940,
            1762.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[Fast] [峰]',
          'u': 0.28936992000000017,
          'q': [
            38.9,
            75.2,
            470,
            881.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.08,
            0.0816,
            16.32
          ]
        },
        {
          'm': 'Kimi-K3.2-Flash',
          't': '',
          'u': 0.1808562000000001,
          'q': [
            62.2,
            120.3,
            752,
            1410
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        }
      ]
    },
    {
      'slug': 'codex-plus',
      'name': 'Plus',
      'platform': 'Codex',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 20,
      'currency': '$',
      'feeCny': 136,
      'dm': 0,
      'models': [
        {
          'm': 'GPT-6.3-Astra',
          't': '',
          'u': 0.2293688571428572,
          'q': [
            null,
            null,
            592.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[Fast]',
          'u': 0.4587377142857144,
          'q': [
            null,
            null,
            296.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '',
          'u': 0.6881065714285716,
          'q': [
            null,
            null,
            197.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[Fast]',
          'u': 1.3762131428571431,
          'q': [
            null,
            null,
            98.8,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '',
          'u': 0.1146844285714286,
          'q': [
            null,
            null,
            1185.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[Fast]',
          'u': 0.2293688571428572,
          'q': [
            null,
            null,
            592.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '',
          'u': 0.1146844285714286,
          'q': [
            null,
            null,
            1185.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '',
          'u': 0.0573422142857143,
          'q': [
            null,
            null,
            2371.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Astra',
          't': '',
          'u': 0.7134535714285715,
          'q': [
            null,
            null,
            190.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Sol',
          't': '',
          'u': 0.1426907142857143,
          'q': [
            null,
            null,
            953.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Luna',
          't': '',
          'u': 0.007134535714285715,
          'q': [
            null,
            null,
            19062.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '',
          'u': 0.18443482142857143,
          'q': [
            null,
            null,
            737.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '',
          'u': 0.014754785714285717,
          'q': [
            null,
            null,
            9217.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '',
          'u': 0.14754785714285715,
          'q': [
            null,
            null,
            921.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Astra',
          't': '[Fast]',
          'u': 1.7836339285714284,
          'q': [
            null,
            null,
            76.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[Fast]',
          'u': 0.2867110714285715,
          'q': [
            null,
            null,
            474.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Sol',
          't': '[Fast]',
          'u': 0.35672678571428573,
          'q': [
            null,
            null,
            381.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Luna',
          't': '[Fast]',
          'u': 0.017836339285714285,
          'q': [
            null,
            null,
            7624.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[Fast]',
          'u': 0.4610870535714285,
          'q': [
            null,
            null,
            295,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[Fast]',
          'u': 0.03688696428571429,
          'q': [
            null,
            null,
            3686.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[Fast]',
          'u': 0.36886964285714285,
          'q': [
            null,
            null,
            368.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[Fast]',
          'u': 0.14335553571428575,
          'q': [
            null,
            null,
            948.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        }
      ]
    },
    {
      'slug': 'codex-pro5',
      'name': 'Pro $100',
      'platform': 'Codex',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 100,
      'currency': '$',
      'feeCny': 680,
      'dm': 0,
      'models': [
        {
          'm': 'GPT-6.3-Astra',
          't': '',
          'u': 0.1146844285714286,
          'q': [
            null,
            null,
            5929.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[Fast]',
          'u': 0.2293688571428572,
          'q': [
            null,
            null,
            2964.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '',
          'u': 0.3440532857142858,
          'q': [
            null,
            null,
            1976.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[Fast]',
          'u': 0.6881065714285716,
          'q': [
            null,
            null,
            988.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '',
          'u': 0.0573422142857143,
          'q': [
            null,
            null,
            11858.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[Fast]',
          'u': 0.1146844285714286,
          'q': [
            null,
            null,
            5929.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '',
          'u': 0.0573422142857143,
          'q': [
            null,
            null,
            11858.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '',
          'u': 0.02867110714285715,
          'q': [
            null,
            null,
            23717.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Astra',
          't': '',
          'u': 0.3567267857142858,
          'q': [
            null,
            null,
            1906.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Sol',
          't': '',
          'u': 0.07134535714285715,
          'q': [
            null,
            null,
            9531.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Luna',
          't': '',
          'u': 0.0035672678571428574,
          'q': [
            null,
            null,
            190622.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '',
          'u': 0.09221741071428571,
          'q': [
            null,
            null,
            7373.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '',
          'u': 0.007377392857142858,
          'q': [
            null,
            null,
            92173.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '',
          'u': 0.07377392857142857,
          'q': [
            null,
            null,
            9217.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Astra',
          't': '[Fast]',
          'u': 0.8918169642857142,
          'q': [
            null,
            null,
            762.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[Fast]',
          'u': 0.14335553571428575,
          'q': [
            null,
            null,
            4743.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Sol',
          't': '[Fast]',
          'u': 0.1783633928571429,
          'q': [
            null,
            null,
            3812.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Luna',
          't': '[Fast]',
          'u': 0.008918169642857143,
          'q': [
            null,
            null,
            76248.8,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[Fast]',
          'u': 0.23054352678571424,
          'q': [
            null,
            null,
            2949.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[Fast]',
          'u': 0.018443482142857143,
          'q': [
            null,
            null,
            36869.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[Fast]',
          'u': 0.18443482142857143,
          'q': [
            null,
            null,
            3686.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[Fast]',
          'u': 0.07167776785714287,
          'q': [
            null,
            null,
            9486.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        }
      ]
    },
    {
      'slug': 'codex-pro20',
      'name': 'Pro $200',
      'platform': 'Codex',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 200,
      'currency': '$',
      'feeCny': 1360,
      'dm': 0,
      'models': [
        {
          'm': 'GPT-6.3-Astra',
          't': '',
          'u': 0.1146844285714286,
          'q': [
            null,
            null,
            11858.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[Fast]',
          'u': 0.2293688571428572,
          'q': [
            null,
            null,
            5929.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '',
          'u': 0.3440532857142858,
          'q': [
            null,
            null,
            3952.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[Fast]',
          'u': 0.6881065714285716,
          'q': [
            null,
            null,
            1976.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '',
          'u': 0.0573422142857143,
          'q': [
            null,
            null,
            23717.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[Fast]',
          'u': 0.1146844285714286,
          'q': [
            null,
            null,
            11858.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[Ultrafast]',
          'u': 0.3440532857142858,
          'q': [
            null,
            null,
            3952.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '',
          'u': 0.0573422142857143,
          'q': [
            null,
            null,
            23717.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '',
          'u': 0.02867110714285715,
          'q': [
            null,
            null,
            47434.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Astra',
          't': '',
          'u': 0.3567267857142858,
          'q': [
            null,
            null,
            3812.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Sol',
          't': '',
          'u': 0.07134535714285715,
          'q': [
            null,
            null,
            19062.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Luna',
          't': '',
          'u': 0.0035672678571428574,
          'q': [
            null,
            null,
            381244.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '',
          'u': 0.07377392857142857,
          'q': [
            null,
            null,
            18434.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '',
          'u': 0.09221741071428571,
          'q': [
            null,
            null,
            14747.8,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '',
          'u': 0.007377392857142858,
          'q': [
            null,
            null,
            184347,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Astra',
          't': '[Fast]',
          'u': 0.8918169642857142,
          'q': [
            null,
            null,
            1525,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[Fast]',
          'u': 0.14335553571428575,
          'q': [
            null,
            null,
            9486.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Sol',
          't': '[Fast]',
          'u': 0.1783633928571429,
          'q': [
            null,
            null,
            7624.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Luna',
          't': '[Fast]',
          'u': 0.008918169642857143,
          'q': [
            null,
            null,
            152497.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[Fast]',
          'u': 0.23054352678571424,
          'q': [
            null,
            null,
            5899.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[Fast]',
          'u': 0.018443482142857143,
          'q': [
            null,
            null,
            73738.8,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[Fast]',
          'u': 0.18443482142857143,
          'q': [
            null,
            null,
            7373.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[Fast]',
          'u': 0.07167776785714287,
          'q': [
            null,
            null,
            18973.8,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        }
      ]
    },
    {
      'slug': 'codex-pro500',
      'name': 'Pro $500',
      'platform': 'Codex',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 500,
      'currency': '$',
      'feeCny': 3400,
      'dm': 0,
      'models': [
        {
          'm': 'GPT-6.3-Astra',
          't': '',
          'u': 0.1146844285714286,
          'q': [
            null,
            null,
            29646.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[Fast]',
          'u': 0.2293688571428572,
          'q': [
            null,
            null,
            14823.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '',
          'u': 0.3440532857142858,
          'q': [
            null,
            null,
            9882.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[Fast]',
          'u': 0.6881065714285716,
          'q': [
            null,
            null,
            4941.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[Ultrafast]',
          'u': 2.0643197142857153,
          'q': [
            null,
            null,
            1647,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '',
          'u': 0.0573422142857143,
          'q': [
            null,
            null,
            59293.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[Fast]',
          'u': 0.1146844285714286,
          'q': [
            null,
            null,
            29646.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[Ultrafast]',
          'u': 0.3440532857142858,
          'q': [
            null,
            null,
            9882.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '',
          'u': 0.0573422142857143,
          'q': [
            null,
            null,
            59293.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '',
          'u': 0.02867110714285715,
          'q': [
            null,
            null,
            118586.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Astra',
          't': '',
          'u': 0.3567267857142858,
          'q': [
            null,
            null,
            9531.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Sol',
          't': '',
          'u': 0.07134535714285715,
          'q': [
            null,
            null,
            47655.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Luna',
          't': '',
          'u': 0.0035672678571428574,
          'q': [
            null,
            null,
            953110.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '',
          'u': 0.09221741071428571,
          'q': [
            null,
            null,
            36869.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '',
          'u': 0.007377392857142857,
          'q': [
            null,
            null,
            460867.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Astra',
          't': '[Ultrafast]',
          'u': 2.8538142857142863,
          'q': [
            null,
            null,
            1191.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[Ultrafast]',
          'u': 0.4587377142857144,
          'q': [
            null,
            null,
            7411.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Astra',
          't': '[Fast]',
          'u': 0.8918169642857144,
          'q': [
            null,
            null,
            3812.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[Fast]',
          'u': 0.14335553571428575,
          'q': [
            null,
            null,
            23717.3,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Sol',
          't': '[Fast]',
          'u': 0.1783633928571429,
          'q': [
            null,
            null,
            19062.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6-Luna',
          't': '[Fast]',
          'u': 0.008918169642857144,
          'q': [
            null,
            null,
            381244.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '',
          'u': 0.07377392857142856,
          'q': [
            null,
            null,
            46086.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[Fast]',
          'u': 0.2305435267857143,
          'q': [
            null,
            null,
            14747.8,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[Fast]',
          'u': 0.01844348214285714,
          'q': [
            null,
            null,
            184347,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[Fast]',
          'u': 0.18443482142857143,
          'q': [
            null,
            null,
            18434.7,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[Fast]',
          'u': 0.07167776785714287,
          'q': [
            null,
            null,
            47434.5,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': null
        }
      ]
    },
    {
      'slug': 'claude-pro',
      'name': 'Pro',
      'platform': 'Claude',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 20,
      'currency': '$',
      'feeCny': 136,
      'dm': 0,
      'models': [
        {
          'm': 'Claude Opus 5.6',
          't': '',
          'u': 0.06528782300884958,
          'q': [
            null,
            null,
            2083.1,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 0.0533,
          'q': [
            294.1,
            550.5,
            2553.5,
            3774
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-09-22~2026-11-07'
        },
        {
          'm': 'Claude Sonnet 5.6',
          't': '',
          'u': 0.04451442477876108,
          'q': [
            null,
            null,
            3055.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 0.0424,
          'q': [
            369.5,
            691.5,
            3207.3,
            4740.4
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ],
          'd': '2026-12-06~2026-12-08'
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '',
          'u': 0.0026,
          'q': [
            8595.5,
            15381.4,
            53135.9,
            67964.5
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ],
          'd': '2026-09-22~2026-09-27'
        },
        {
          'm': 'Claude Opus 5',
          't': '',
          'u': 0.059,
          'q': [
            373.1,
            667.7,
            2306.6,
            2950.3
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ],
          'd': '2026-09-14~2026-09-22'
        },
        {
          'm': 'Claude Sonnet 5',
          't': '',
          'u': 0.0236,
          'q': [
            932.8,
            1669.2,
            5766.4,
            7375.6
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            13.6,
            1.36,
            68
          ],
          'd': '2026-09-14~2026-09-22'
        },
        {
          'm': 'Claude Haiku 4.5',
          't': '',
          'u': 0.029676283185840716,
          'q': [
            null,
            null,
            4582.8,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        },
        {
          'm': 'Claude Opus 4.8',
          't': '',
          'u': 0.059,
          'q': [
            373.1,
            667.7,
            2306.6,
            2950.3
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ],
          'd': '2026-09-14~2026-09-22'
        }
      ]
    },
    {
      'slug': 'claude-max5',
      'name': 'Max',
      'platform': 'Claude',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 100,
      'currency': '$',
      'feeCny': 680,
      'dm': 0,
      'models': [
        {
          'm': 'Claude Opus 5.6',
          't': '',
          'u': 0.0652878230088496,
          'q': [
            null,
            null,
            10415.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 0.0442,
          'q': [
            1770.5,
            3313.6,
            15369.4,
            22715.7
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-09-29~2026-10-03'
        },
        {
          'm': 'Claude Sonnet 5.6',
          't': '',
          'u': 0.04451442477876108,
          'q': [
            null,
            null,
            15275.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 0.0221,
          'q': [
            3541,
            6627.2,
            30738.7,
            45431.4
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ],
          'd': '2026-09-29~2026-10-03'
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '',
          'u': 0.0021,
          'q': [
            51601.2,
            92339,
            318989.3,
            408009.6
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ],
          'd': '2026-09-29~2026-10-03'
        },
        {
          'm': 'Claude Fable 5.1',
          't': '',
          'u': 0.7871,
          'q': [
            null,
            null,
            863.9,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Claude',
          'p': null,
          'x': 1,
          'd': '2026-08~2026-09-05'
        },
        {
          'm': 'Claude Fable 5',
          't': '',
          'u': 0.8264,
          'q': [
            133.1,
            238.2,
            822.8,
            1052.4
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Claude',
          'p': [
            68,
            6.8,
            340
          ],
          'd': '2026-08'
        },
        {
          'm': 'Claude Opus 5',
          't': '',
          'u': 0.0972,
          'q': [
            1131.3,
            2024.5,
            6993.6,
            8945.3
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ],
          'd': '2026-08'
        },
        {
          'm': 'Claude Sonnet 5',
          't': '',
          'u': 0.0389,
          'q': [
            2828.3,
            5061.2,
            17484.1,
            22363.4
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Claude',
          'p': [
            13.6,
            1.36,
            68
          ],
          'd': '2026-08'
        },
        {
          'm': 'Claude Haiku 4.5',
          't': '',
          'u': 0.029676283185840716,
          'q': [
            null,
            null,
            22913.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        },
        {
          'm': 'Claude Fable 5.2',
          't': '',
          'u': 0.20792300321289678,
          'q': [
            null,
            null,
            1635.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        }
      ]
    },
    {
      'slug': 'claude-max20',
      'name': 'Ultra',
      'platform': 'Claude',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 200,
      'currency': '$',
      'feeCny': 1360,
      'dm': 0,
      'models': [
        {
          'm': 'Claude Opus 5.6',
          't': '',
          'u': 0.0652878230088496,
          'q': [
            null,
            null,
            20830.8,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 0.0514,
          'q': [
            3045.6,
            5700,
            26438.2,
            39075.4
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-09-22~2026-09-27'
        },
        {
          'm': 'Claude Sonnet 5.6',
          't': '',
          'u': 0.04451442477876108,
          'q': [
            null,
            null,
            30551.9,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 0.0257,
          'q': [
            6091.2,
            11400,
            52876.5,
            78150.8
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ],
          'd': '2026-09-22~2026-09-27'
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '',
          'u': 0.0025,
          'q': [
            88764,
            158840.8,
            548722.8,
            701854.8
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ],
          'd': '2026-09-22~2026-09-27'
        },
        {
          'm': 'Claude Fable 5.1',
          't': '',
          'u': 0.787,
          'q': [
            null,
            null,
            1728,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Claude',
          'p': null,
          'x': 1,
          'd': '2026-09-04~2026-09-05'
        },
        {
          'm': 'Claude Fable 5',
          't': '',
          'u': 1.2639,
          'q': [
            174.1,
            311.5,
            1076,
            1376.2
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Claude',
          'p': [
            68,
            6.8,
            340
          ],
          'd': '2026-08'
        },
        {
          'm': 'Claude Opus 5',
          't': '',
          'u': 0.0972,
          'q': [
            2262.6,
            4048.9,
            13987.3,
            17890.7
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ],
          'd': '2026-08'
        },
        {
          'm': 'Claude Sonnet 5',
          't': '',
          'u': 0.0389,
          'q': [
            5656.6,
            10122.4,
            34968.2,
            44726.7
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Claude',
          'p': [
            13.6,
            1.36,
            68
          ],
          'd': '2026-08'
        },
        {
          'm': 'Claude Haiku 4.5',
          't': '',
          'u': 0.029676283185840716,
          'q': [
            null,
            null,
            45827.8,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        },
        {
          'm': 'Claude Fable 5.2',
          't': '',
          'u': 0.20792300321289678,
          'q': [
            null,
            null,
            3270.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': null
        },
        {
          'm': 'Claude Opus 4.8',
          't': '',
          'u': 0.0972,
          'q': [
            2262.6,
            4048.9,
            13987.3,
            17890.7
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ],
          'd': '2026-08'
        }
      ]
    },
    {
      'slug': 'google-ai-free',
      'name': '免费个人版',
      'platform': 'Google Antigravity',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': null,
      'currency': '$',
      'feeCny': null,
      'dm': 0,
      'models': [
        {
          'm': 'Gemini Helium',
          't': '',
          'u': null,
          'q': [
            4.8,
            9,
            41.7,
            61.7
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        },
        {
          'm': 'Gemini 4 Hydrogen',
          't': '',
          'u': null,
          'q': [
            4.8,
            9,
            41.7,
            61.7
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        }
      ]
    },
    {
      'slug': 'google-ai-pro',
      'name': 'Pro',
      'platform': 'Google Antigravity',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 19.99,
      'currency': '$',
      'feeCny': 135.93,
      'dm': 0,
      'models': [
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 0.13578120043749994,
          'q': [
            115.3,
            215.8,
            1001.1,
            1479.6
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ]
        },
        {
          'm': 'Gemini 4 Carbon',
          't': '',
          'u': 0.5431248017499997,
          'q': [
            28.8,
            54,
            250.3,
            369.9
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Gemini Helium',
          't': '',
          'u': 0.06789060021874997,
          'q': [
            230.6,
            431.7,
            2002.2,
            2959.3
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        },
        {
          'm': 'Gemini 4 Hydrogen',
          't': '',
          'u': 0.06789060021874997,
          'q': [
            230.6,
            431.7,
            2002.2,
            2959.3
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 2.1724992069999987,
          'q': [
            7.2,
            13.5,
            62.6,
            92.5
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 4.344998413999997,
          'q': [
            3.6,
            6.7,
            31.3,
            46.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        }
      ]
    },
    {
      'slug': 'google-ai-ultra-5x',
      'name': 'Ultra 5×',
      'platform': 'Google Antigravity',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 99.99,
      'currency': '$',
      'feeCny': 679.93,
      'dm': 0,
      'models': [
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 0.13583554008749996,
          'q': [
            576.6,
            1079.2,
            5005.6,
            7398.1
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ]
        },
        {
          'm': 'Gemini 4 Carbon',
          't': '',
          'u': 0.5433421603499997,
          'q': [
            144.2,
            269.8,
            1251.4,
            1849.5
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Gemini Helium',
          't': '',
          'u': 0.06791777004374998,
          'q': [
            1153.2,
            2158.4,
            10011.1,
            14796.3
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        },
        {
          'm': 'Gemini 4 Hydrogen',
          't': '',
          'u': 0.06791777004374998,
          'q': [
            1153.2,
            2158.4,
            10011.1,
            14796.3
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 2.173368641399999,
          'q': [
            36,
            67.4,
            312.8,
            462.4
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 4.346737282799998,
          'q': [
            18,
            33.7,
            156.4,
            231.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        }
      ]
    },
    {
      'slug': 'google-ai-ultra-20x',
      'name': 'Ultra 20×',
      'platform': 'Google Antigravity',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 199.99,
      'currency': '$',
      'feeCny': 1359.93,
      'dm': 0,
      'models': [
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 0.06792116627187499,
          'q': [
            2306.5,
            4316.7,
            20022.2,
            29592.6
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ]
        },
        {
          'm': 'Gemini 4 Carbon',
          't': '',
          'u': 0.27168466508749994,
          'q': [
            576.6,
            1079.2,
            5005.6,
            7398.1
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Gemini Helium',
          't': '',
          'u': 0.03396058313593749,
          'q': [
            4613,
            8633.4,
            40044.4,
            59185.2
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        },
        {
          'm': 'Gemini 4 Hydrogen',
          't': '',
          'u': 0.03396058313593749,
          'q': [
            4613,
            8633.4,
            40044.4,
            59185.2
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 2.587473000833332,
          'q': [
            60.5,
            113.3,
            525.6,
            776.8
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 5.174946001666664,
          'q': [
            30.3,
            56.7,
            262.8,
            388.4
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        }
      ]
    },
    {
      'slug': 'commandcode-go',
      'name': 'Go',
      'platform': 'Command Code',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 1,
      'currency': '$',
      'feeCny': 6.8,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.38369000000000003,
          'q': [
            2.9,
            5.1,
            17.7,
            22.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.009042810000000004,
          'q': [
            62.2,
            120.3,
            752,
            1410
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.018085620000000007,
          'q': [
            31.1,
            60.2,
            376,
            705
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.22944220000000004,
          'q': [
            7,
            11.6,
            29.6,
            34.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'Hy3',
          't': '',
          'u': 0.029205150000000006,
          'q': [
            69.5,
            110.2,
            232.8,
            258.4
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.952,
            0.238,
            3.944
          ]
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.049442800000000016,
          'q': [
            23.6,
            41.9,
            137.5,
            172.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.272,
            20.4
          ]
        },
        {
          'm': 'Qwen-3.7-Max',
          't': '',
          'u': 0.43146,
          'q': [
            3.9,
            6.5,
            15.8,
            18.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            17,
            3.4,
            51
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.07039360000000003,
          'q': [
            24.3,
            40.1,
            96.6,
            110.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.544,
            10.88
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[>256K]',
          'u': 0.21118080000000003,
          'q': [
            8.1,
            13.4,
            32.2,
            36.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.16,
            1.632,
            32.64
          ]
        },
        {
          'm': 'Qwen-3.6-Plus',
          't': '[≤256K]',
          'u': 0.091392,
          'q': [
            19.2,
            31.5,
            74.4,
            84.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            3.4,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Qwen-3.6-Plus',
          't': '[>256K]',
          'u': 0.21661400000000008,
          'q': [
            4.8,
            8.7,
            31.4,
            40.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.36,
            40.8
          ]
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.026057600000000004,
          'q': [
            64.9,
            107.4,
            261,
            299
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ]
        },
        {
          'm': 'Mistral-Large-4',
          't': '',
          'u': 0.25034766666666675,
          'q': [
            4.3,
            7.6,
            27.2,
            35.1
          ],
          's': 'c',
          'w': null,
          'b': 'Mistral AI',
          'p': [
            9.248,
            0.952,
            28.424
          ]
        },
        {
          'm': 'LongCat-2.0',
          't': '',
          'u': 0.018085620000000007,
          'q': [
            31.1,
            60.2,
            376,
            705
          ],
          's': 'c',
          'w': null,
          'b': 'LongCat',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.22944220000000004,
          'q': [
            7,
            11.6,
            29.6,
            34.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 0.18651644444444443,
          'q': [
            9.2,
            15.2,
            36.5,
            41.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ]
        },
        {
          'm': 'GLM-5.2-Fast',
          't': '',
          'u': 0.5085833333333334,
          'q': [
            2.9,
            4.9,
            13.4,
            15.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            20.4,
            3.4,
            69.7
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.06599400000000001,
          'q': [
            25.9,
            42.7,
            103,
            117.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.06599400000000001,
          'q': [
            25.9,
            42.7,
            103,
            117.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 0.43165125000000004,
          'q': [
            2.5,
            4.6,
            15.8,
            20.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Fast',
          't': '',
          'u': 0.07046287500000001,
          'q': [
            28.1,
            44.8,
            96.5,
            107.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.904,
            0.476,
            3.808
          ]
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 0.35536071428571436,
          'q': [
            3.4,
            6,
            19.1,
            23.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Qwen-3.8-Max-0902',
          't': '',
          'u': 0.35536071428571436,
          'q': [
            3.4,
            6,
            19.1,
            23.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.01507135000000001,
          'q': [
            37.3,
            72.2,
            451.2,
            846
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.03014270000000002,
          'q': [
            18.7,
            36.1,
            225.6,
            423
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[Fast] [谷]',
          'u': 0.02944853333333334,
          'q': [
            36,
            64.8,
            230.9,
            299
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.088,
            0.1088,
            3.944
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[Fast] [峰]',
          'u': 0.05889706666666668,
          'q': [
            18,
            32.4,
            115.5,
            149.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.176,
            0.2176,
            7.888
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.03950233333333334,
          'q': [
            28.6,
            50.9,
            172.1,
            218.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.07560466666666668,
          'q': [
            14.4,
            25.8,
            89.9,
            115.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.07200123333333336,
          'q': [
            8.6,
            16.4,
            94.4,
            163.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.14400246666666672,
          'q': [
            4.3,
            8.2,
            47.2,
            81.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.019184500000000004,
          'q': [
            57.3,
            102.6,
            354.5,
            453.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.03695233333333334,
          'q': [
            28.8,
            51.8,
            184,
            238
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'Qwen 3.8 Omni Flash',
          't': '',
          'u': 0.028261366666666673,
          'q': [
            38.6,
            69.1,
            240.6,
            308.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.02,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Hy4-preview',
          't': '',
          'u': 0.10618993333333338,
          'q': [
            6.8,
            12.9,
            64,
            98.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '',
          'u': 0.02882520000000001,
          'q': [
            36.1,
            65.2,
            235.9,
            307.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.088,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'GLM-5.3-FlashX',
          't': '',
          'u': 0.10829141666666665,
          'q': [
            15.8,
            26.1,
            62.8,
            71.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            2.516,
            0.51,
            8.5
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Vision-Exp',
          't': '[谷]',
          'u': 0.01507135000000001,
          'q': [
            37.3,
            72.2,
            451.2,
            846
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Vision-Exp',
          't': '[峰]',
          'u': 0.03014270000000002,
          'q': [
            18.7,
            36.1,
            225.6,
            423
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '[Contributor]',
          'u': 0.008914233333333339,
          'q': [
            56.2,
            109.6,
            762.8,
            1622.1
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '[Contributor]',
          'u': 0.008914233333333339,
          'q': [
            56.2,
            109.6,
            762.8,
            1622.1
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Kimi-K2.7-Code-HighSpeed',
          't': '[高速]',
          'u': 0.5595493333333333,
          'q': [
            3.1,
            5.1,
            12.2,
            13.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            12.92,
            2.584,
            54.4
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '',
          'u': 0.6824083333333334,
          'q': [
            2.9,
            4.7,
            10,
            11.1
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Inkling',
          't': '',
          'u': 0.26145150000000006,
          'q': [
            5.8,
            9.8,
            26,
            30.5
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            6.8,
            1.156,
            27.54
          ]
        },
        {
          'm': 'Inkling-Small',
          't': '',
          'u': 0.14212000000000002,
          'q': [
            11.7,
            19.5,
            47.8,
            55
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            3.4,
            0.68,
            8.16
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.03331337000000002,
          'q': [
            12.8,
            25.2,
            204.1,
            553.2
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ]
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.012479926666666674,
          'q': [
            40.1,
            78.3,
            544.9,
            1158.6
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ]
        },
        {
          'm': 'step-3.7-flash',
          't': '',
          'u': 0.06064466666666668,
          'q': [
            28.9,
            47.4,
            112.1,
            127.6
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            1.36,
            0.272,
            7.82
          ]
        },
        {
          'm': 'step-3.5-flash',
          't': '',
          'u': 0.028200166666666672,
          'q': [
            65,
            105.6,
            241.1,
            272.2
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            0.612,
            0.136,
            2.04
          ]
        },
        {
          'm': 'Nemotron-3-Ultra',
          't': '',
          'u': 0.17598400000000003,
          'q': [
            9.7,
            16,
            38.6,
            44.2
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.24763616666666668,
          'q': [
            6.1,
            10.3,
            27.5,
            32.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.088,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.15795833333333334,
          'q': [
            9.6,
            16.3,
            43,
            50.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            4.08,
            0.68,
            20.4
          ]
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 0.38240366666666675,
          'q': [
            4.2,
            7,
            17.8,
            20.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'GLM-5',
          't': '',
          'u': 0.2887733333333334,
          'q': [
            5.8,
            9.7,
            23.5,
            27
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            6.8,
            1.36,
            21.76
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[≤32K]',
          'u': 0.008855866666666668,
          'q': [
            193.9,
            319.6,
            767.9,
            877.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.204,
            0.0408,
            0.884
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[32K<上下文≤256K]',
          'u': 0.02933066666666667,
          'q': [
            58.2,
            96.1,
            231.8,
            265.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.68,
            0.136,
            2.72
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[>256K]',
          'u': 0.05866133333333334,
          'q': [
            29.1,
            48.1,
            115.9,
            132.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.36,
            0.272,
            5.44
          ]
        },
        {
          'm': 'Qwen-3.6-Max-Preview',
          't': '',
          'u': 0.39603200000000005,
          'q': [
            4.4,
            7.3,
            17.2,
            19.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.84,
            1.768,
            53.04
          ]
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.08799200000000001,
          'q': [
            19.4,
            32,
            77.3,
            88.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.0558535,
          'q': [
            19.2,
            34.5,
            121.7,
            157.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.204,
            8.16
          ]
        },
        {
          'm': 'Ling 3.1 Flash',
          't': '',
          'u': 0.08629200000000002,
          'q': [
            19.5,
            32.3,
            78.8,
            90.4
          ],
          's': 'c',
          'w': null,
          'b': 'inclusionAI',
          'p': [
            2.04,
            0.408,
            6.12
          ]
        },
        {
          'm': 'Ling 3.1 Flash 1019',
          't': '',
          'u': 0.08629200000000002,
          'q': [
            19.5,
            32.3,
            78.8,
            90.4
          ],
          's': 'c',
          'w': null,
          'b': 'inclusionAI',
          'p': [
            2.04,
            0.408,
            6.12
          ]
        },
        {
          'm': 'Muse Spark Open',
          't': '',
          'u': 0.255255,
          'q': [
            4.6,
            8.2,
            26.6,
            33.3
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Nemotron 3.5 Super VL',
          't': '',
          'u': 0.05696133333333335,
          'q': [
            29.3,
            48.6,
            119.4,
            137.1
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            1.36,
            0.272,
            3.4
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.02792675,
          'q': [
            38.4,
            69,
            243.5,
            314.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'Ornith 1.5 122B',
          't': '',
          'u': 0.03407366666666668,
          'q': [
            36.1,
            63.5,
            199.6,
            246.5
          ],
          's': 'c',
          'w': null,
          'b': 'Ornith',
          'p': [
            1.088,
            0.136,
            4.352
          ]
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.19042125000000007,
          'q': [
            3.8,
            7.2,
            35.7,
            55.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            10.2,
            0.51,
            30.6
          ]
        },
        {
          'm': 'Hy4-Flash',
          't': '',
          'u': 0.008753016666666672,
          'q': [
            81,
            153.2,
            776.9,
            1217.5
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.10618993333333338,
          'q': [
            6.8,
            12.9,
            64,
            98.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Muse Ember',
          't': '',
          'u': 0.012756800000000004,
          'q': [
            56.4,
            106.6,
            533,
            827.1
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0272,
            3.4
          ]
        },
        {
          'm': 'Inkling 2 Mini',
          't': '',
          'u': 0.021998000000000004,
          'q': [
            77.7,
            128.2,
            309.1,
            353.5
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            0.51,
            0.102,
            2.04
          ]
        },
        {
          'm': 'Ergo 1.0',
          't': '',
          'u': 0.10552183333333337,
          'q': [
            5.6,
            10.9,
            64.4,
            114.8
          ],
          's': 'c',
          'w': null,
          'b': 'Ergo',
          'p': [
            6.8,
            0.204,
            20.4
          ]
        },
        {
          'm': 'Inkling 2 Small',
          't': '',
          'u': 0.054720166666666674,
          'q': [
            19.2,
            34.7,
            124.3,
            161.3
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            2.04,
            0.204,
            6.8
          ]
        },
        {
          'm': 'SubQ Savant 1.4',
          't': '',
          'u': 0.019184500000000004,
          'q': [
            57.3,
            102.6,
            354.5,
            453.4
          ],
          's': 'c',
          'w': null,
          'b': 'SubQ',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.11623750000000004,
          'q': [
            7.1,
            13.3,
            58.5,
            83.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            5.44,
            0.34,
            21.08
          ]
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '',
          'u': 0.02882520000000001,
          'q': [
            36.1,
            65.2,
            235.9,
            307.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.088,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.008753016666666672,
          'q': [
            81,
            153.2,
            776.9,
            1217.5
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        }
      ]
    },
    {
      'slug': 'commandcode-goat',
      'name': 'GOAT',
      'platform': 'Command Code',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 10,
      'currency': '$',
      'feeCny': 68,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.1510700000000003,
          'q': [
            9.6,
            17.1,
            59.1,
            75.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[≤272K]',
          'u': 2.962675,
          'q': [
            3.8,
            6.8,
            23,
            29.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[>272K]',
          'u': 5.670350000000001,
          'q': [
            1.9,
            3.4,
            12,
            15.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            306
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.3004,
          'q': [
            null,
            null,
            226.4,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Hy3',
          't': '',
          'u': 0.0442,
          'q': [
            243.4,
            437.1,
            1539,
            1983.6
          ],
          's': 'r',
          'w': 'standard',
          'b': '腾讯混元',
          'p': [
            0.952,
            0.238,
            3.944
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.07063257142857145,
          'q': [
            165.5,
            293.4,
            962.7,
            1207.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.272,
            20.4
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.01507135000000001,
          'q': [
            373.4,
            721.9,
            4511.9,
            8459.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.03014270000000002,
          'q': [
            186.7,
            360.9,
            2255.9,
            4229.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.009042810000000005,
          'q': [
            622.3,
            1203.2,
            7519.8,
            14099.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.01808562000000001,
          'q': [
            311.2,
            601.6,
            3759.9,
            7049.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[Fast] [谷]',
          'u': 0.02944853333333334,
          'q': [
            360.4,
            648.4,
            2309.1,
            2989.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.088,
            0.1088,
            3.944
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[Fast] [峰]',
          'u': 0.05889706666666668,
          'q': [
            180.2,
            324.2,
            1154.6,
            1494.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.176,
            0.2176,
            7.888
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 0.2758,
          'q': [
            62.1,
            102.5,
            246.6,
            281.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.0367,
          'q': [
            460.6,
            761.9,
            1851.7,
            2121.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ],
          'd': '2026-10-31'
        },
        {
          'm': 'LongCat-2.0',
          't': '',
          'u': 0.0263,
          'q': [
            null,
            null,
            2588,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'LongCat',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.11233021276595746,
          'q': [
            152.1,
            251,
            605.4,
            692.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.11233021276595746,
          'q': [
            152.1,
            251,
            605.4,
            692.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'Gemini-3.8-Flash',
          't': '',
          'u': 0.3749,
          'q': [
            null,
            null,
            181.4,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Mistral-Large-4',
          't': '',
          'u': 0.7510430000000003,
          'q': [
            14.2,
            25.5,
            90.5,
            117.1
          ],
          's': 'c',
          'w': null,
          'b': 'Mistral AI',
          'p': [
            9.248,
            0.952,
            28.424
          ]
        },
        {
          'm': 'Qwen-3.7-Max',
          't': '',
          'u': 1.3074545454545454,
          'q': [
            12.9,
            21.3,
            52,
            59.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            17,
            3.4,
            51
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.21331393939393944,
          'q': [
            80.1,
            132.2,
            318.8,
            364.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.544,
            10.88
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[>256K]',
          'u': 0.6399418181818183,
          'q': [
            26.7,
            44.1,
            106.3,
            121.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.16,
            1.632,
            32.64
          ]
        },
        {
          'm': 'Qwen-3.6-Plus',
          't': '[≤256K]',
          'u': 0.27694545454545455,
          'q': [
            63.5,
            104.1,
            245.5,
            279.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            3.4,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Qwen-3.6-Plus',
          't': '[>256K]',
          'u': 0.6564060606060608,
          'q': [
            15.9,
            28.7,
            103.6,
            134.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.36,
            40.8
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.11850700000000003,
          'q': [
            95.2,
            169.6,
            573.8,
            728
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.22681400000000007,
          'q': [
            47.9,
            85.8,
            299.8,
            385.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.2437625000000003,
          'q': [
            9.7,
            17.1,
            54.7,
            68
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.6832,
          'q': [
            6.5,
            11.7,
            40.4,
            51.7
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.2160037000000001,
          'q': [
            28.6,
            54.8,
            314.8,
            544.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.4320074000000002,
          'q': [
            14.3,
            27.4,
            157.4,
            272.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'Claude Sonnet 5.6',
          't': '',
          'u': 1.6593700000000007,
          'q': [
            4.7,
            8.8,
            41,
            60.6
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 1.5962,
          'q': [
            4.9,
            9.2,
            42.6,
            62.9
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[≤100K]',
          'u': 0.057553500000000014,
          'q': [
            191.1,
            342,
            1181.5,
            1511.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[>100K]',
          'u': 0.28776750000000006,
          'q': [
            38.2,
            68.4,
            236.3,
            302.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            3.4,
            0.34,
            17
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.057553500000000014,
          'q': [
            191.1,
            342,
            1181.5,
            1511.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.11085700000000002,
          'q': [
            96.1,
            172.7,
            613.4,
            793.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'Qwen 3.8 Omni Flash',
          't': '',
          'u': 0.08478410000000002,
          'q': [
            128.6,
            230.4,
            802,
            1029
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.02,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Qwen-3.8-Max-0902',
          't': '',
          'u': 1.2437625000000003,
          'q': [
            9.7,
            17.1,
            54.7,
            68
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Hy4-preview',
          't': '',
          'u': 0.3058,
          'q': [
            23.7,
            44.8,
            222.4,
            343.3
          ],
          's': 'r',
          'w': 'standard',
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '',
          'u': 0.08647560000000001,
          'q': [
            120.5,
            217.3,
            786.3,
            1024.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.088,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'GLM-5.3-FlashX',
          't': '',
          'u': 0.3001,
          'q': [
            null,
            null,
            226.6,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            2.516,
            0.51,
            8.5
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'DeepSeek-V4-Flash-Vision-Exp',
          't': '[谷]',
          'u': 0.045214050000000026,
          'q': [
            124.5,
            240.6,
            1504,
            2819.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Vision-Exp',
          't': '[峰]',
          'u': 0.09042810000000005,
          'q': [
            62.2,
            120.3,
            752,
            1410
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Fast',
          't': '',
          'u': 0.2642,
          'q': [
            null,
            null,
            257.4,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            1.904,
            0.476,
            3.808
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.3224,
          'q': [
            49.5,
            82.8,
            210.9,
            244.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-11-13'
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '',
          'u': 0.6733,
          'q': [
            null,
            null,
            101,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '[Contributor]',
          'u': 0.026742700000000015,
          'q': [
            187.2,
            365.4,
            2542.7,
            5407
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '',
          'u': 0.6733,
          'q': [
            null,
            null,
            101,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '[Contributor]',
          'u': 0.026742700000000015,
          'q': [
            187.2,
            365.4,
            2542.7,
            5407
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Kimi-K2.7-Code-HighSpeed',
          't': '[高速]',
          'u': 1.6786480000000001,
          'q': [
            10.2,
            16.8,
            40.5,
            46.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            12.92,
            2.584,
            54.4
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '',
          'u': 2.0988,
          'q': [
            6.5,
            11.2,
            32.4,
            39
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Grok-4.6',
          't': '[≤200K]',
          'u': 2.0472249999999996,
          'q': [
            9.8,
            15.6,
            33.2,
            36.9
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.6',
          't': '[>200K]',
          'u': 4.094449999999999,
          'q': [
            4.9,
            7.8,
            16.6,
            18.5
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[≤200K]',
          'u': 2.0472249999999996,
          'q': [
            9.8,
            15.6,
            33.2,
            36.9
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[>200K]',
          'u': 4.094449999999999,
          'q': [
            4.9,
            7.8,
            16.6,
            18.5
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Gemini-3.7-Flash',
          't': '',
          'u': 0.4205,
          'q': [
            26.2,
            46.8,
            161.7,
            206.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'GLM-5.2-Fast',
          't': '',
          'u': 2.0795,
          'q': [
            null,
            null,
            32.7,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            20.4,
            3.4,
            69.7
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Inkling',
          't': '',
          'u': 0.7143,
          'q': [
            null,
            null,
            95.2,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Inkling',
          'p': [
            6.8,
            1.156,
            27.54
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Inkling-Small',
          't': '',
          'u': 0.3926,
          'q': [
            null,
            null,
            173.2,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Inkling',
          'p': [
            3.4,
            0.68,
            8.16
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.0931,
          'q': [
            45.7,
            90.2,
            730.7,
            1980.5
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.0353,
          'q': [
            141.9,
            276.8,
            1926.5,
            4096.5
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[UltraSpeed]',
          'u': 1.9988022000000012,
          'q': [
            2.1,
            4.2,
            34,
            92.2
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            29.58,
            0.2448,
            59.16
          ]
        },
        {
          'm': 'step-3.7-flash',
          't': '',
          'u': 1.2143,
          'q': [
            14.5,
            23.7,
            56,
            63.6
          ],
          's': 'r',
          'w': 'standard',
          'b': '阶跃星辰',
          'p': [
            1.36,
            0.272,
            7.82
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'step-3.5-flash',
          't': '',
          'u': 0.569,
          'q': [
            29.6,
            49,
            119.5,
            137
          ],
          's': 'r',
          'w': 'standard',
          'b': '阶跃星辰',
          'p': [
            0.612,
            0.136,
            2.04
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Nemotron-3-Ultra',
          't': '',
          'u': 0.4875,
          'q': [
            null,
            null,
            139.5,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'NVIDIA',
          'p': [
            4.08,
            0.816,
            16.32
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.6766,
          'q': [
            null,
            null,
            100.5,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            6.46,
            1.088,
            27.2
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.4317,
          'q': [
            null,
            null,
            157.5,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            4.08,
            0.68,
            20.4
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 1.051,
          'q': [
            null,
            null,
            64.7,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'GLM-5',
          't': '',
          'u': 0.7991,
          'q': [
            null,
            null,
            85.1,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            6.8,
            1.36,
            21.76
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[≤32K]',
          'u': 0.026567600000000004,
          'q': [
            646.2,
            1065.3,
            2559.5,
            2924.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.204,
            0.0408,
            0.884
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[32K<上下文≤256K]',
          'u': 0.08799200000000003,
          'q': [
            194.2,
            320.4,
            772.8,
            883.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.68,
            0.136,
            2.72
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[>256K]',
          'u': 0.17598400000000006,
          'q': [
            97.1,
            160.2,
            386.4,
            441.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.36,
            0.272,
            5.44
          ]
        },
        {
          'm': 'Qwen-3.6-Max-Preview',
          't': '',
          'u': 1.188096,
          'q': [
            14.8,
            24.3,
            57.2,
            65.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.84,
            1.768,
            53.04
          ]
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.2601,
          'q': [
            65.7,
            108.4,
            261.4,
            298.9
          ],
          's': 'r',
          'w': 'standard',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.1448,
          'q': [
            null,
            null,
            469.5,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.204,
            8.16
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Ling 3.1 Flash',
          't': '',
          'u': 0.0682,
          'q': [
            null,
            null,
            997.2,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'inclusionAI',
          'p': [
            2.04,
            0.408,
            6.12
          ],
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Ling 3.1 Flash 1019',
          't': '',
          'u': 0.0682,
          'q': [
            null,
            null,
            997.2,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'inclusionAI',
          'p': [
            2.04,
            0.408,
            6.12
          ],
          'x': 1,
          'd': '2026-11-04'
        },
        {
          'm': 'Muse Spark Open',
          't': '',
          'u': 0.7657650000000001,
          'q': [
            15.4,
            27.3,
            88.8,
            111
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Nemotron 3.5 Super VL',
          't': '',
          'u': 0.17088400000000004,
          'q': [
            97.8,
            162.1,
            397.9,
            457
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            1.36,
            0.272,
            3.4
          ]
        },
        {
          'm': 'Qwen-3.8-Max-Prime',
          't': '',
          'u': 2.4875250000000007,
          'q': [
            4.8,
            8.5,
            27.3,
            34
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            27.2,
            3.4,
            81.6
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.08378025000000001,
          'q': [
            127.9,
            229.8,
            811.6,
            1047.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'Ornith 1.5 122B',
          't': '',
          'u': 0.10222100000000003,
          'q': [
            120.4,
            211.7,
            665.2,
            821.7
          ],
          's': 'c',
          'w': null,
          'b': 'Ornith',
          'p': [
            1.088,
            0.136,
            4.352
          ]
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.7616850000000003,
          'q': [
            9.5,
            17.9,
            89.3,
            138.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            10.2,
            0.51,
            30.6
          ]
        },
        {
          'm': 'Hy4-Flash',
          't': '',
          'u': 0.0334,
          'q': [
            212.3,
            401.7,
            2037.3,
            3192.9
          ],
          's': 'r',
          'w': 'standard',
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ],
          'd': '2026-11-17'
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.3058,
          'q': [
            23.7,
            44.8,
            222.4,
            343.3
          ],
          's': 'r',
          'w': 'standard',
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ],
          'd': '2026-11-18'
        },
        {
          'm': 'Muse Ember',
          't': '',
          'u': 0.0366,
          'q': [
            196.5,
            371.2,
            1856.1,
            2880.1
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Muse',
          'p': [
            0.68,
            0.0272,
            3.4
          ],
          'd': '2026-11-10'
        },
        {
          'm': 'Inkling 2 Mini',
          't': '',
          'u': 0.08799200000000003,
          'q': [
            194.2,
            320.4,
            772.8,
            883.7
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            0.51,
            0.102,
            2.04
          ]
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 3.5417,
          'q': [
            2.9,
            5.3,
            19.2,
            25.1
          ],
          's': 'r',
          'w': 'standard',
          'b': '阶跃星辰',
          'p': [
            6.8,
            0.68,
            18.36
          ],
          'd': '2026-12-01'
        },
        {
          'm': 'Ergo 1.0',
          't': '',
          'u': 0.235,
          'q': [
            null,
            null,
            289.4,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Ergo',
          'p': [
            6.8,
            0.204,
            20.4
          ],
          'x': 1,
          'd': '2026-12-05'
        },
        {
          'm': 'Inkling 2 Small',
          't': '',
          'u': 0.1414,
          'q': [
            null,
            null,
            480.8,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Inkling',
          'p': [
            2.04,
            0.204,
            6.8
          ],
          'x': 1,
          'd': '2026-12-04'
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.4021,
          'q': [
            null,
            null,
            48.5,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'x': 1,
          'd': '2026-12-03'
        },
        {
          'm': 'SubQ Savant 1.4',
          't': '',
          'u': 0.07673800000000001,
          'q': [
            143.3,
            256.5,
            886.1,
            1133.4
          ],
          's': 'c',
          'w': null,
          'b': 'SubQ',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.2856,
          'q': [
            null,
            null,
            238.1,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'MiniMax',
          'p': [
            5.44,
            0.34,
            21.08
          ],
          'x': 1,
          'd': '2026-12-04'
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '',
          'u': 0.08647560000000001,
          'q': [
            120.5,
            217.3,
            786.3,
            1024.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.088,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.03501206666666668,
          'q': [
            202.4,
            383,
            1942.2,
            3043.8
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        },
        {
          'm': 'Qwen3.8 27B',
          't': '',
          'u': 0.062,
          'q': [
            null,
            null,
            1097.2,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0123,
          'q': [
            459.3,
            888,
            5549.8,
            10405.9
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-10-31'
        },
        {
          'm': 'DeepSeek V4 Flash',
          't': '',
          'u': 0.0139,
          'q': [
            436.1,
            837.5,
            4881.3,
            8552
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.992,
            0.0952,
            8.976
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'DeepSeek V4.1 Flash Fast',
          't': '',
          'u': 0.0254,
          'q': [
            null,
            null,
            2676.2,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.7 Max',
          't': '',
          'u': 1.2057,
          'q': [
            null,
            null,
            56.4,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.7 Plus',
          't': '',
          'u': 0.2102,
          'q': [
            81.3,
            134.2,
            323.5,
            370
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': [
            2.72,
            0.544,
            10.88
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.6 Plus',
          't': '',
          'u': 0.2565,
          'q': [
            null,
            null,
            265.1,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'MiMo V2.5',
          't': '',
          'u': 0.0173,
          'q': [
            null,
            null,
            3939.1,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'DeepSeek V4 Pro',
          't': '',
          'u': 0.2057,
          'q': [
            30,
            57.5,
            330.6,
            571.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.8 Max',
          't': '',
          'u': 1.0968,
          'q': [
            null,
            null,
            62,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'MiMo V2.5 Pro',
          't': '',
          'u': 0.068,
          'q': [
            247.6,
            409.9,
            1000.1,
            1146.9
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            6.8,
            1.36,
            20.4
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.8 Omni Flash',
          't': '',
          'u': 0.0735,
          'q': [
            null,
            null,
            925.1,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.8 Max 0902',
          't': '',
          'u': 1.0968,
          'q': [
            null,
            null,
            62,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.8 Flash',
          't': '',
          'u': 0.0744,
          'q': [
            null,
            null,
            914.5,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'DeepSeek V4.1 Flash Ultrafast',
          't': '',
          'u': 0.5255,
          'q': [
            null,
            null,
            129.4,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': null,
          'x': 1,
          'd': '2026-11-07'
        },
        {
          'm': 'Qwen4 Max',
          't': '',
          'u': 4.9635,
          'q': [
            1.5,
            2.8,
            13.7,
            21.2
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': [
            10,
            0.5,
            30
          ],
          'd': '2026-11-17'
        },
        {
          'm': 'Muse Spark 1.3 Contributor',
          't': '',
          'u': 0.0185,
          'q': [
            null,
            null,
            3676.5,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Muse',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Muse Spark 1.2 Contributor',
          't': '',
          'u': 0.0185,
          'q': [
            null,
            null,
            3676.5,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Muse',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'MiMo V2.6 Pro UltraSpeed',
          't': '',
          'u': 1.8579,
          'q': [
            2.3,
            4.5,
            36.6,
            99.1
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            29.58,
            0.2448,
            59.16
          ],
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.7 Flash',
          't': '',
          'u': 0.0245,
          'q': [
            null,
            null,
            2770.1,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        },
        {
          'm': 'Qwen3.6 Max Preview',
          't': '',
          'u': 1.1003,
          'q': [
            null,
            null,
            61.8,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-30'
        }
      ]
    },
    {
      'slug': 'commandcode-pro',
      'name': 'Pro',
      'platform': 'Command Code',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 20,
      'currency': '$',
      'feeCny': 136,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.5347600000000001,
          'q': [
            14.3,
            25.7,
            88.6,
            113.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[≤272K]',
          'u': 3.9502333333333346,
          'q': [
            5.7,
            10.2,
            34.4,
            43.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[>272K]',
          'u': 7.560466666666666,
          'q': [
            2.9,
            5.2,
            18,
            23.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            306
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.5736055000000001,
          'q': [
            55.6,
            93.2,
            237.1,
            274.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'Hy3',
          't': '',
          'u': 0.07301287500000002,
          'q': [
            556.1,
            881.5,
            1862.7,
            2067.2
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.952,
            0.238,
            3.944
          ]
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.12360700000000004,
          'q': [
            189.1,
            335.3,
            1100.3,
            1380.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.272,
            20.4
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.025836600000000015,
          'q': [
            435.6,
            842.2,
            5263.9,
            9869.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.05167320000000003,
          'q': [
            217.8,
            421.1,
            2631.9,
            4934.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.016441472727272737,
          'q': [
            684.6,
            1323.5,
            8271.8,
            15509.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.032882945454545474,
          'q': [
            342.3,
            661.7,
            4135.9,
            7754.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[Fast] [谷]',
          'u': 0.05048320000000001,
          'q': [
            420.5,
            756.5,
            2694,
            3488.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.088,
            0.1088,
            3.944
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[Fast] [峰]',
          'u': 0.10096640000000003,
          'q': [
            210.2,
            378.2,
            1347,
            1744
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.176,
            0.2176,
            7.888
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 0.4796137142857143,
          'q': [
            71.5,
            117.9,
            283.6,
            324.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ]
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.04737745454545455,
          'q': [
            714.1,
            1181.1,
            2870.6,
            3288.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ]
        },
        {
          'm': 'LongCat-2.0',
          't': '',
          'u': 0.06028540000000004,
          'q': [
            186.7,
            360.9,
            2255.9,
            4229.9
          ],
          's': 'c',
          'w': null,
          'b': 'LongCat',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.18524631578947373,
          'q': [
            184.4,
            304.4,
            734.2,
            839.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.18524631578947373,
          'q': [
            184.4,
            304.4,
            734.2,
            839.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'Gemini-3.8-Flash',
          't': '',
          'u': 0.6906420000000001,
          'q': [
            31.9,
            57,
            196.9,
            251.9
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ]
        },
        {
          'm': 'Mistral-Large-4',
          't': '',
          'u': 1.0013906666666672,
          'q': [
            21.3,
            38.2,
            135.8,
            175.7
          ],
          's': 'c',
          'w': null,
          'b': 'Mistral AI',
          'p': [
            9.248,
            0.952,
            28.424
          ]
        },
        {
          'm': 'Qwen-3.7-Max',
          't': '',
          'u': 2.0067906976744188,
          'q': [
            16.8,
            27.8,
            67.8,
            77.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            17,
            3.4,
            51
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.3274120930232559,
          'q': [
            104.4,
            172.2,
            415.4,
            475
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.544,
            10.88
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[>256K]',
          'u': 0.9822362790697674,
          'q': [
            34.8,
            57.4,
            138.5,
            158.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.16,
            1.632,
            32.64
          ]
        },
        {
          'm': 'Qwen-3.6-Plus',
          't': '[≤256K]',
          'u': 0.42507906976744186,
          'q': [
            82.7,
            135.7,
            319.9,
            363.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            3.4,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Qwen-3.6-Plus',
          't': '[>256K]',
          'u': 1.0075069767441862,
          'q': [
            20.7,
            37.4,
            135,
            175.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.36,
            40.8
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.15800933333333336,
          'q': [
            142.8,
            254.5,
            860.7,
            1091.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.3024186666666668,
          'q': [
            71.8,
            128.8,
            449.7,
            577.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.6583500000000002,
          'q': [
            14.5,
            25.6,
            82,
            102
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.3021400000000005,
          'q': [
            9.6,
            17.1,
            59.1,
            75.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.28800493333333343,
          'q': [
            42.9,
            82.2,
            472.2,
            816.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.5760098666666669,
          'q': [
            21.4,
            41.1,
            236.1,
            408.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'Claude Sonnet 5.6',
          't': '',
          'u': 1.6593700000000007,
          'q': [
            9.4,
            17.7,
            82,
            121.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 1.6593700000000007,
          'q': [
            9.4,
            17.7,
            82,
            121.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5',
          't': '',
          'u': 2.3021400000000005,
          'q': [
            9.6,
            17.1,
            59.1,
            75.6
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 4.6',
          't': '',
          'u': 3.4532100000000003,
          'q': [
            6.4,
            11.4,
            39.4,
            50.4
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[≤100K]',
          'u': 0.07673800000000001,
          'q': [
            286.7,
            513,
            1772.3,
            2266.8
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[>100K]',
          'u': 0.38369000000000003,
          'q': [
            57.3,
            102.6,
            354.5,
            453.4
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            3.4,
            0.34,
            17
          ]
        },
        {
          'm': 'Claude Haiku 4.5',
          't': '',
          'u': 1.1510700000000003,
          'q': [
            19.1,
            34.2,
            118.2,
            151.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            6.8,
            0.68,
            34
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[≤272K]',
          'u': 2.3021400000000005,
          'q': [
            9.6,
            17.1,
            59.1,
            75.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[>272K]',
          'u': 4.434280000000001,
          'q': [
            4.8,
            8.6,
            30.7,
            39.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            102
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[≤272K]',
          'u': 2.3701400000000006,
          'q': [
            9.5,
            17,
            57.4,
            72.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[>272K]',
          'u': 4.5362800000000005,
          'q': [
            4.8,
            8.6,
            30,
            38.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '',
          'u': 5.92535,
          'q': [
            3.8,
            6.8,
            23,
            29.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '',
          'u': 2.962675,
          'q': [
            7.6,
            13.6,
            45.9,
            58.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            17,
            1.7,
            102
          ]
        },
        {
          'm': 'GPT-5.4-mini',
          't': '',
          'u': 0.8888024999999999,
          'q': [
            25.4,
            45.2,
            153,
            194.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            5.1,
            0.51,
            30.6
          ]
        },
        {
          'm': 'GPT-5.3-Codex',
          't': '',
          'u': 4.16245,
          'q': [
            9.7,
            15.4,
            32.7,
            36.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            3.4,
            54.4
          ]
        },
        {
          'm': 'Gemini-3.6-Flash',
          't': '',
          'u': 1.7266050000000002,
          'q': [
            12.7,
            22.8,
            78.8,
            100.7
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ]
        },
        {
          'm': 'Gemini-3.5-Flash',
          't': '',
          'u': 1.7776049999999999,
          'q': [
            12.7,
            22.6,
            76.5,
            97.1
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            61.2
          ]
        },
        {
          'm': 'Gemini-3.5-Flash-Lite',
          't': '',
          'u': 0.379321,
          'q': [
            62.8,
            111,
            358.5,
            447.1
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            2.04,
            0.204,
            17
          ]
        },
        {
          'm': 'Gemini-3.1-Flash-Lite',
          't': '',
          'u': 0.3284060000000001,
          'q': [
            76.4,
            133.8,
            414.1,
            508.9
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            1.7,
            0.204,
            10.2
          ]
        },
        {
          'm': 'Muse-Spark-1.1',
          't': '',
          'u': 1.5315300000000003,
          'q': [
            15.4,
            27.3,
            88.8,
            111
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.07673800000000001,
          'q': [
            286.7,
            513,
            1772.3,
            2266.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.14780933333333338,
          'q': [
            144.1,
            259.1,
            920.1,
            1190
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'Qwen 3.8 Omni Flash',
          't': '',
          'u': 0.11304546666666668,
          'q': [
            192.8,
            345.6,
            1203.1,
            1543.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.02,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Qwen-3.8-Max-0902',
          't': '',
          'u': 1.6583500000000002,
          'q': [
            14.5,
            25.6,
            82,
            102
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Hy4-preview',
          't': '',
          'u': 0.42475973333333356,
          'q': [
            34.2,
            64.5,
            320.2,
            494.3
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '',
          'u': 0.11530080000000004,
          'q': [
            180.7,
            326,
            1179.5,
            1537.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.088,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'GLM-5.3-FlashX',
          't': '',
          'u': 0.4331656666666666,
          'q': [
            79,
            130.3,
            314,
            359
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            2.516,
            0.51,
            8.5
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Vision-Exp',
          't': '[谷]',
          'u': 0.06028540000000004,
          'q': [
            186.7,
            360.9,
            2255.9,
            4229.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Vision-Exp',
          't': '[峰]',
          'u': 0.12057080000000008,
          'q': [
            93.3,
            180.5,
            1128,
            2114.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Fast',
          't': '',
          'u': 0.375802,
          'q': [
            105.3,
            168,
            361.9,
            403.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.904,
            0.476,
            3.808
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.5736055000000001,
          'q': [
            55.6,
            93.2,
            237.1,
            274.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '',
          'u': 1.02102,
          'q': [
            23.2,
            41,
            133.2,
            166.5
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '[Contributor]',
          'u': 0.035656933333333356,
          'q': [
            280.8,
            548,
            3814.1,
            8110.5
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '',
          'u': 1.02102,
          'q': [
            23.2,
            41,
            133.2,
            166.5
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '[Contributor]',
          'u': 0.035656933333333356,
          'q': [
            280.8,
            548,
            3814.1,
            8110.5
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Kimi-K2.7-Code-HighSpeed',
          't': '[高速]',
          'u': 2.2381973333333334,
          'q': [
            15.3,
            25.3,
            60.8,
            69.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            12.92,
            2.584,
            54.4
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '',
          'u': 2.729633333333333,
          'q': [
            14.7,
            23.3,
            49.8,
            55.4
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.6',
          't': '[≤200K]',
          'u': 2.729633333333333,
          'q': [
            14.7,
            23.3,
            49.8,
            55.4
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.6',
          't': '[>200K]',
          'u': 5.459266666666666,
          'q': [
            7.3,
            11.7,
            24.9,
            27.7
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[≤200K]',
          'u': 2.729633333333333,
          'q': [
            14.7,
            23.3,
            49.8,
            55.4
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[>200K]',
          'u': 5.459266666666666,
          'q': [
            7.3,
            11.7,
            24.9,
            27.7
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Gemini-3.7-Flash',
          't': '',
          'u': 0.6906420000000001,
          'q': [
            31.9,
            57,
            196.9,
            251.9
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ]
        },
        {
          'm': 'GLM-5.2-Fast',
          't': '',
          'u': 3.0515000000000008,
          'q': [
            9.7,
            16.5,
            44.6,
            52.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            20.4,
            3.4,
            69.7
          ]
        },
        {
          'm': 'Inkling',
          't': '',
          'u': 1.0458060000000002,
          'q': [
            29,
            49.1,
            130,
            152.3
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            6.8,
            1.156,
            27.54
          ]
        },
        {
          'm': 'Inkling-Small',
          't': '',
          'u': 0.5684800000000001,
          'q': [
            58.7,
            97.3,
            239.2,
            274.8
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            3.4,
            0.68,
            8.16
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.1332534800000001,
          'q': [
            63.8,
            126,
            1020.6,
            2766.2
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ]
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.04991970666666669,
          'q': [
            200.6,
            391.5,
            2724.4,
            5793.2
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[UltraSpeed]',
          'u': 1.9988022000000012,
          'q': [
            4.3,
            8.4,
            68,
            184.4
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            29.58,
            0.2448,
            59.16
          ]
        },
        {
          'm': 'step-3.7-flash',
          't': '',
          'u': 0.24257866666666672,
          'q': [
            144.4,
            237.1,
            560.6,
            638.1
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            1.36,
            0.272,
            7.82
          ]
        },
        {
          'm': 'step-3.5-flash',
          't': '',
          'u': 0.11280066666666666,
          'q': [
            325.1,
            528.1,
            1205.7,
            1360.9
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            0.612,
            0.136,
            2.04
          ]
        },
        {
          'm': 'Nemotron-3-Ultra',
          't': '',
          'u': 0.7039360000000002,
          'q': [
            48.5,
            80.1,
            193.2,
            220.9
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.9905446666666669,
          'q': [
            30.5,
            51.7,
            137.3,
            161
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.088,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.6318333333333334,
          'q': [
            48.2,
            81.5,
            215.2,
            252
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            4.08,
            0.68,
            20.4
          ]
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 1.5296146666666672,
          'q': [
            20.9,
            34.9,
            88.9,
            103.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'GLM-5',
          't': '',
          'u': 1.1550933333333333,
          'q': [
            29.2,
            48.4,
            117.7,
            134.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            6.8,
            1.36,
            21.76
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[≤32K]',
          'u': 0.035423466666666674,
          'q': [
            969.3,
            1598,
            3839.3,
            4386.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.204,
            0.0408,
            0.884
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[32K<上下文≤256K]',
          'u': 0.11732266666666669,
          'q': [
            291.2,
            480.6,
            1159.2,
            1325.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.68,
            0.136,
            2.72
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[>256K]',
          'u': 0.23464533333333337,
          'q': [
            145.6,
            240.3,
            579.6,
            662.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.36,
            0.272,
            5.44
          ]
        },
        {
          'm': 'Qwen-3.6-Max-Preview',
          't': '',
          'u': 1.584128,
          'q': [
            22.2,
            36.4,
            85.9,
            97.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.84,
            1.768,
            53.04
          ]
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.3519680000000001,
          'q': [
            97.1,
            160.2,
            386.4,
            441.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.223414,
          'q': [
            96,
            172.4,
            608.7,
            785.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.204,
            8.16
          ]
        },
        {
          'm': 'Ling 3.1 Flash',
          't': '',
          'u': 0.09413672727272729,
          'q': [
            357.6,
            592.1,
            1444.7,
            1656.8
          ],
          's': 'c',
          'w': null,
          'b': 'inclusionAI',
          'p': [
            2.04,
            0.408,
            6.12
          ]
        },
        {
          'm': 'Ling 3.1 Flash 1019',
          't': '',
          'u': 0.09413672727272729,
          'q': [
            357.6,
            592.1,
            1444.7,
            1656.8
          ],
          's': 'c',
          'w': null,
          'b': 'inclusionAI',
          'p': [
            2.04,
            0.408,
            6.12
          ]
        },
        {
          'm': 'Muse Spark Open',
          't': '',
          'u': 1.02102,
          'q': [
            23.2,
            41,
            133.2,
            166.5
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Nemotron 3.5 Super VL',
          't': '',
          'u': 0.22784533333333334,
          'q': [
            146.6,
            243.2,
            596.9,
            685.5
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            1.36,
            0.272,
            3.4
          ]
        },
        {
          'm': 'Qwen-3.8-Max-Prime',
          't': '',
          'u': 3.3167000000000004,
          'q': [
            7.3,
            12.8,
            41,
            51
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            27.2,
            3.4,
            81.6
          ]
        },
        {
          'm': 'Gemini 4 Argon',
          't': '',
          'u': 1.6593700000000007,
          'q': [
            9.4,
            17.7,
            82,
            121.1
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.111707,
          'q': [
            191.9,
            344.8,
            1217.5,
            1570.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'Ornith 1.5 122B',
          't': '',
          'u': 0.13629466666666673,
          'q': [
            180.6,
            317.5,
            997.8,
            1232.6
          ],
          's': 'c',
          'w': null,
          'b': 'Ornith',
          'p': [
            1.088,
            0.136,
            4.352
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[≤272K]',
          'u': 0.8296850000000003,
          'q': [
            18.9,
            35.3,
            163.9,
            242.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            6.8,
            0.34,
            34
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[>272K]',
          'u': 1.5743700000000005,
          'q': [
            9.5,
            17.8,
            86.4,
            131.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            51
          ]
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.9140220000000004,
          'q': [
            15.8,
            29.9,
            148.8,
            230.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            10.2,
            0.51,
            30.6
          ]
        },
        {
          'm': 'Hy4-Flash',
          't': '',
          'u': 0.04201448000000002,
          'q': [
            337.3,
            638.3,
            3237,
            5073
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.42475973333333356,
          'q': [
            34.2,
            64.5,
            320.2,
            494.3
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Muse Ember',
          't': '',
          'u': 0.05102720000000001,
          'q': [
            282.2,
            533,
            2665.2,
            4135.7
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0272,
            3.4
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[≤272K]',
          'u': 1.6593700000000007,
          'q': [
            9.4,
            17.7,
            82,
            121.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            4.7,
            8.9,
            43.2,
            65.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'Gemini 4 Carbon',
          't': '',
          'u': 1.106246666666667,
          'q': [
            14.2,
            26.5,
            122.9,
            181.7
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Inkling 2 Mini',
          't': '',
          'u': 0.10559040000000003,
          'q': [
            323.6,
            534,
            1288,
            1472.8
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            0.51,
            0.102,
            2.04
          ]
        },
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 2.489055000000001,
          'q': [
            6.3,
            11.8,
            54.6,
            80.8
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ]
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 0.7152466666666669,
          'q': [
            28.9,
            52.3,
            190.1,
            248.4
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            6.8,
            0.68,
            18.36
          ]
        },
        {
          'm': 'Ergo 1.0',
          't': '',
          'u': 0.42208733333333354,
          'q': [
            28.2,
            54.3,
            322.2,
            573.8
          ],
          's': 'c',
          'w': null,
          'b': 'Ergo',
          'p': [
            6.8,
            0.204,
            20.4
          ]
        },
        {
          'm': 'Inkling 2 Small',
          't': '',
          'u': 0.2188806666666667,
          'q': [
            96.2,
            173.3,
            621.3,
            806.7
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            2.04,
            0.204,
            6.8
          ]
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.8355376000000003,
          'q': [
            17.4,
            29.1,
            74.1,
            85.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'SubQ Savant 1.4',
          't': '',
          'u': 0.09208560000000002,
          'q': [
            238.9,
            427.5,
            1476.9,
            1889
          ],
          's': 'c',
          'w': null,
          'b': 'SubQ',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.46495000000000014,
          'q': [
            35.7,
            66.3,
            292.5,
            419.7
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            5.44,
            0.34,
            21.08
          ]
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '',
          'u': 0.11530080000000004,
          'q': [
            180.7,
            326,
            1179.5,
            1537.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.088,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.04201448000000002,
          'q': [
            337.3,
            638.3,
            3237,
            5073
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        }
      ]
    },
    {
      'slug': 'commandcode-max10',
      'name': 'Max 10×',
      'platform': 'Command Code',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 100,
      'currency': '$',
      'feeCny': 680,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.5347600000000001,
          'q': [
            71.7,
            128.3,
            443.1,
            566.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Ling 3.1 Flash',
          't': '',
          'u': 0.3451680000000001,
          'q': [
            487.6,
            807.4,
            1970.1,
            2259.2
          ],
          's': 'c',
          'w': null,
          'b': 'inclusionAI',
          'p': [
            2.04,
            0.408,
            6.12
          ]
        },
        {
          'm': 'Ling 3.1 Flash 1019',
          't': '',
          'u': 0.3451680000000001,
          'q': [
            487.6,
            807.4,
            1970.1,
            2259.2
          ],
          's': 'c',
          'w': null,
          'b': 'inclusionAI',
          'p': [
            2.04,
            0.408,
            6.12
          ]
        },
        {
          'm': 'Hy4-preview',
          't': '',
          'u': 0.4247597333333335,
          'q': [
            170.9,
            322.6,
            1600.9,
            2471.5
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Hy3',
          't': '',
          'u': 0.19470100000000004,
          'q': [
            1042.6,
            1652.8,
            3492.5,
            3876
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.952,
            0.238,
            3.944
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.3021400000000005,
          'q': [
            47.8,
            85.5,
            295.4,
            377.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.1190986666666667,
          'q': [
            153.1,
            252.6,
            607.6,
            694.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.7-Code-HighSpeed',
          't': '[高速]',
          'u': 2.2381973333333334,
          'q': [
            76.6,
            126.3,
            303.8,
            347.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            12.92,
            2.584,
            54.4
          ]
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.9905446666666669,
          'q': [
            152.7,
            258.5,
            686.5,
            804.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.088,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.6318333333333334,
          'q': [
            240.9,
            407.3,
            1076.2,
            1260.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            4.08,
            0.68,
            20.4
          ]
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.17371733333333333,
          'q': [
            973.8,
            1610.6,
            3914.4,
            4484.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ]
        },
        {
          'm': 'GLM-5.3-FlashX',
          't': '',
          'u': 0.4331656666666666,
          'q': [
            394.8,
            651.4,
            1569.8,
            1794.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            2.516,
            0.51,
            8.5
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.529614666666667,
          'q': [
            104.3,
            174.7,
            444.6,
            515.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.529614666666667,
          'q': [
            104.3,
            174.7,
            444.6,
            515.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'GLM-5.2-Fast',
          't': '',
          'u': 3.0515000000000008,
          'q': [
            48.5,
            82.5,
            222.8,
            262.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            20.4,
            3.4,
            69.7
          ]
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 1.529614666666667,
          'q': [
            104.3,
            174.7,
            444.6,
            515.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'GLM-5',
          't': '',
          'u': 1.1550933333333335,
          'q': [
            146.2,
            241.8,
            588.7,
            674.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            6.8,
            1.36,
            21.76
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.35196800000000006,
          'q': [
            485.4,
            801.1,
            1932,
            2209.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.35196800000000006,
          'q': [
            485.4,
            801.1,
            1932,
            2209.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.35196800000000006,
          'q': [
            485.4,
            801.1,
            1932,
            2209.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.223414,
          'q': [
            479.8,
            861.9,
            3043.7,
            3927.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.204,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.28800493333333343,
          'q': [
            214.3,
            410.9,
            2361.1,
            4083.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.5760098666666669,
          'q': [
            107.1,
            205.5,
            1180.5,
            2041.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.060285400000000024,
          'q': [
            933.5,
            1804.7,
            11279.7,
            21149.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.12057080000000005,
          'q': [
            466.7,
            902.4,
            5639.8,
            10574.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Vision-Exp',
          't': '[谷]',
          'u': 0.060285400000000024,
          'q': [
            933.5,
            1804.7,
            11279.7,
            21149.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Vision-Exp',
          't': '[峰]',
          'u': 0.12057080000000005,
          'q': [
            466.7,
            902.4,
            5639.8,
            10574.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Fast',
          't': '',
          'u': 0.3758020000000001,
          'q': [
            526.6,
            840.1,
            1809.5,
            2016.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.904,
            0.476,
            3.808
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.060285400000000024,
          'q': [
            933.5,
            1804.7,
            11279.7,
            21149.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.12057080000000005,
          'q': [
            466.7,
            902.4,
            5639.8,
            10574.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[Fast] [谷]',
          'u': 0.11779413333333336,
          'q': [
            901,
            1621,
            5772.8,
            7474.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.088,
            0.1088,
            3.944
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[Fast] [峰]',
          'u': 0.2355882666666667,
          'q': [
            450.5,
            810.5,
            2886.4,
            3737.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.176,
            0.2176,
            7.888
          ]
        },
        {
          'm': 'Qwen 3.8 Omni Flash',
          't': '',
          'u': 0.11304546666666669,
          'q': [
            964.2,
            1727.8,
            6015.3,
            7717.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.02,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Qwen-3.8-Max-0902',
          't': '',
          'u': 1.6583500000000004,
          'q': [
            72.6,
            128,
            410,
            509.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.6583500000000004,
          'q': [
            72.6,
            128,
            410,
            509.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.3296186666666667,
          'q': [
            354.7,
            628.6,
            2063,
            2587.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.272,
            20.4
          ]
        },
        {
          'm': 'Qwen-3.6-Max-Preview',
          't': '',
          'u': 1.5841280000000002,
          'q': [
            111,
            182,
            429.3,
            488.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.84,
            1.768,
            53.04
          ]
        },
        {
          'm': 'Qwen-3.6-Plus',
          't': '[≤256K]',
          'u': 0.60928,
          'q': [
            288.5,
            473.2,
            1116.1,
            1269.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            3.4,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Qwen-3.6-Plus',
          't': '[>256K]',
          'u': 1.4440933333333337,
          'q': [
            72.3,
            130.3,
            470.9,
            613.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.36,
            40.8
          ]
        },
        {
          'm': 'Qwen-3.7-Max',
          't': '',
          'u': 2.8764000000000003,
          'q': [
            58.5,
            96.9,
            236.4,
            271.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            17,
            3.4,
            51
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.46929066666666674,
          'q': [
            364,
            600.8,
            1449,
            1656.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.544,
            10.88
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[>256K]',
          'u': 1.4078720000000002,
          'q': [
            121.3,
            200.3,
            483,
            552.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.16,
            1.632,
            32.64
          ]
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '',
          'u': 0.11530080000000001,
          'q': [
            903.5,
            1630,
            5897.6,
            7686.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.088,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[≤32K]',
          'u': 0.035423466666666674,
          'q': [
            4846.3,
            7989.8,
            19196.3,
            21930.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.204,
            0.0408,
            0.884
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[32K<上下文≤256K]',
          'u': 0.11732266666666669,
          'q': [
            1456.1,
            2403.2,
            5796,
            6627.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.68,
            0.136,
            2.72
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[>256K]',
          'u': 0.23464533333333337,
          'q': [
            728.1,
            1201.6,
            2898,
            3313.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.36,
            0.272,
            5.44
          ]
        },
        {
          'm': 'LongCat-2.0',
          't': '',
          'u': 0.12057080000000005,
          'q': [
            466.7,
            902.4,
            5639.8,
            10574.7
          ],
          's': 'c',
          'w': null,
          'b': 'LongCat',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'step-3.7-flash',
          't': '',
          'u': 0.24257866666666666,
          'q': [
            722.2,
            1185.3,
            2803.2,
            3190.3
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            1.36,
            0.272,
            7.82
          ]
        },
        {
          'm': 'step-3.5-flash',
          't': '',
          'u': 0.11280066666666669,
          'q': [
            1625.4,
            2640.4,
            6028.3,
            6804.4
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            0.612,
            0.136,
            2.04
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.1332534800000001,
          'q': [
            319.2,
            630.1,
            5103.1,
            13831.2
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[UltraSpeed]',
          'u': 1.3325348000000008,
          'q': [
            31.9,
            63,
            510.3,
            1383.1
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            29.58,
            0.2448,
            59.16
          ]
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.04991970666666669,
          'q': [
            1003,
            1957.3,
            13621.9,
            28966.1
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ]
        },
        {
          'm': 'Nemotron-3-Ultra',
          't': '',
          'u': 0.7039360000000001,
          'q': [
            242.7,
            400.5,
            966,
            1104.6
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'Claude Fable 5.1',
          't': '',
          'u': 6.689925000000003,
          'q': [
            9.3,
            17.9,
            101.6,
            174.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            68,
            1.7,
            340
          ]
        },
        {
          'm': 'Claude Fable 5',
          't': '',
          'u': 11.510700000000002,
          'q': [
            9.6,
            17.1,
            59.1,
            75.6
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            68,
            6.8,
            340
          ]
        },
        {
          'm': 'Claude Opus 5.6',
          't': '',
          'u': 3.3187400000000014,
          'q': [
            23.6,
            44.2,
            204.9,
            302.8
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 3.3187400000000014,
          'q': [
            23.6,
            44.2,
            204.9,
            302.8
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Claude Opus 5',
          't': '',
          'u': 5.755350000000001,
          'q': [
            19.1,
            34.2,
            118.2,
            151.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ]
        },
        {
          'm': 'Claude Opus 4.8',
          't': '',
          'u': 5.755350000000001,
          'q': [
            19.1,
            34.2,
            118.2,
            151.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ]
        },
        {
          'm': 'Claude Opus 4.7',
          't': '',
          'u': 5.755350000000001,
          'q': [
            19.1,
            34.2,
            118.2,
            151.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ]
        },
        {
          'm': 'Claude Opus 4.6',
          't': '',
          'u': 5.755350000000001,
          'q': [
            19.1,
            34.2,
            118.2,
            151.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ]
        },
        {
          'm': 'Claude Sonnet 5.6',
          't': '',
          'u': 1.1062466666666673,
          'q': [
            70.8,
            132.5,
            614.7,
            908.5
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 1.1062466666666673,
          'q': [
            70.8,
            132.5,
            614.7,
            908.5
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5',
          't': '',
          'u': 2.3021400000000005,
          'q': [
            47.8,
            85.5,
            295.4,
            377.8
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 4.6',
          't': '',
          'u': 3.4532100000000003,
          'q': [
            31.9,
            57,
            196.9,
            251.9
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[≤100K]',
          'u': 0.07673800000000001,
          'q': [
            1433.4,
            2565.1,
            8861.3,
            11334.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[>100K]',
          'u': 0.38369000000000003,
          'q': [
            286.7,
            513,
            1772.3,
            2266.8
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            3.4,
            0.34,
            17
          ]
        },
        {
          'm': 'Claude Haiku 4.5',
          't': '',
          'u': 1.1510700000000003,
          'q': [
            95.6,
            171,
            590.8,
            755.6
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            6.8,
            0.68,
            34
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[≤272K]',
          'u': 11.510700000000002,
          'q': [
            9.6,
            17.1,
            59.1,
            75.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            340
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[>272K]',
          'u': 22.171400000000002,
          'q': [
            4.8,
            8.6,
            30.7,
            39.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            136,
            13.6,
            510
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[≤272K]',
          'u': 1.6593700000000007,
          'q': [
            47.2,
            88.4,
            409.8,
            605.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            23.7,
            44.6,
            216,
            328
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[≤272K]',
          'u': 2.3021400000000005,
          'q': [
            47.8,
            85.5,
            295.4,
            377.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[>272K]',
          'u': 4.434280000000001,
          'q': [
            24,
            43.2,
            153.4,
            198.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            102
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.07673800000000001,
          'q': [
            1433.4,
            2565.1,
            8861.3,
            11334.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.14780933333333338,
          'q': [
            720.4,
            1295.5,
            4600.5,
            5949.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[≤272K]',
          'u': 3.9502333333333337,
          'q': [
            28.6,
            50.9,
            172.1,
            218.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[>272K]',
          'u': 7.560466666666668,
          'q': [
            14.4,
            25.8,
            89.9,
            115.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            306
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[≤272K]',
          'u': 2.3701400000000006,
          'q': [
            47.6,
            84.8,
            286.9,
            364
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[>272K]',
          'u': 4.5362800000000005,
          'q': [
            23.9,
            42.9,
            149.9,
            192.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.15800933333333336,
          'q': [
            713.8,
            1272.4,
            4303.5,
            5459.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.3024186666666668,
          'q': [
            359.1,
            643.9,
            2248.5,
            2888.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '',
          'u': 5.925350000000001,
          'q': [
            19,
            33.9,
            114.8,
            145.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '',
          'u': 2.9626750000000004,
          'q': [
            38.1,
            67.9,
            229.5,
            291.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            17,
            1.7,
            102
          ]
        },
        {
          'm': 'GPT-5.4-mini',
          't': '',
          'u': 0.8888025000000002,
          'q': [
            126.9,
            226.2,
            765.1,
            970.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            5.1,
            0.51,
            30.6
          ]
        },
        {
          'm': 'GPT-5.3-Codex',
          't': '',
          'u': 4.16245,
          'q': [
            48.7,
            77.2,
            163.4,
            181.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            3.4,
            54.4
          ]
        },
        {
          'm': 'Gemini-3.8-Flash',
          't': '',
          'u': 1.1510700000000003,
          'q': [
            95.6,
            171,
            590.8,
            755.6
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ]
        },
        {
          'm': 'Gemini-3.7-Flash',
          't': '',
          'u': 1.1510700000000003,
          'q': [
            95.6,
            171,
            590.8,
            755.6
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ]
        },
        {
          'm': 'Gemini-3.6-Flash',
          't': '',
          'u': 1.7266050000000002,
          'q': [
            63.7,
            114,
            393.8,
            503.7
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ]
        },
        {
          'm': 'Gemini-3.5-Flash',
          't': '',
          'u': 1.7776050000000003,
          'q': [
            63.4,
            113.1,
            382.5,
            485.3
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            61.2
          ]
        },
        {
          'm': 'Gemini-3.5-Flash-Lite',
          't': '',
          'u': 0.379321,
          'q': [
            314.2,
            555.1,
            1792.7,
            2235.7
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            2.04,
            0.204,
            17
          ]
        },
        {
          'm': 'Gemini-3.1-Flash-Lite',
          't': '',
          'u': 0.32840600000000014,
          'q': [
            381.8,
            669,
            2070.6,
            2544.5
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            1.7,
            0.204,
            10.2
          ]
        },
        {
          'm': 'Fugu-Ultra',
          't': '',
          'u': 5.925350000000001,
          'q': [
            19,
            33.9,
            114.8,
            145.6
          ],
          's': 'c',
          'w': null,
          'b': 'Fugu',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '',
          'u': 1.02102,
          'q': [
            115.8,
            204.9,
            666,
            832.5
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '[Contributor]',
          'u': 0.035656933333333356,
          'q': [
            1404.2,
            2740.2,
            19070.6,
            40552.5
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '',
          'u': 1.02102,
          'q': [
            115.8,
            204.9,
            666,
            832.5
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '[Contributor]',
          'u': 0.035656933333333356,
          'q': [
            1404.2,
            2740.2,
            19070.6,
            40552.5
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Muse-Spark-1.1',
          't': '',
          'u': 1.5315299999999998,
          'q': [
            77.2,
            136.6,
            444,
            555
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[≤200K]',
          'u': 2.729633333333333,
          'q': [
            73.4,
            116.7,
            249.1,
            277.1
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[>200K]',
          'u': 5.459266666666666,
          'q': [
            36.7,
            58.4,
            124.6,
            138.5
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Grok-4.6',
          't': '[≤200K]',
          'u': 2.729633333333333,
          'q': [
            73.4,
            116.7,
            249.1,
            277.1
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.6',
          't': '[>200K]',
          'u': 5.459266666666666,
          'q': [
            36.7,
            58.4,
            124.6,
            138.5
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '',
          'u': 2.729633333333333,
          'q': [
            73.4,
            116.7,
            249.1,
            277.1
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Mistral-Large-4',
          't': '',
          'u': 1.0013906666666672,
          'q': [
            106.3,
            191.2,
            679.1,
            878.3
          ],
          's': 'c',
          'w': null,
          'b': 'Mistral AI',
          'p': [
            9.248,
            0.952,
            28.424
          ]
        },
        {
          'm': 'Inkling',
          't': '',
          'u': 1.045806,
          'q': [
            145.2,
            245.6,
            650.2,
            761.7
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            6.8,
            1.156,
            27.54
          ]
        },
        {
          'm': 'Inkling-Small',
          't': '',
          'u': 0.5684800000000001,
          'q': [
            293.4,
            486.7,
            1196.2,
            1374.2
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            3.4,
            0.68,
            8.16
          ]
        },
        {
          'm': 'Muse Spark Open',
          't': '',
          'u': 1.02102,
          'q': [
            115.8,
            204.9,
            666,
            832.5
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Nemotron 3.5 Super VL',
          't': '',
          'u': 0.2278453333333334,
          'q': [
            733.2,
            1215.9,
            2984.5,
            3427.7
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            1.36,
            0.272,
            3.4
          ]
        },
        {
          'm': 'Qwen-3.8-Max-Prime',
          't': '',
          'u': 3.316700000000001,
          'q': [
            36.3,
            64,
            205,
            254.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            27.2,
            3.4,
            81.6
          ]
        },
        {
          'm': 'Gemini 4 Argon',
          't': '',
          'u': 1.6593700000000007,
          'q': [
            47.2,
            88.4,
            409.8,
            605.7
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Muse Wonder',
          't': '',
          'u': 3.3187400000000014,
          'q': [
            23.6,
            44.2,
            204.9,
            302.8
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.111707,
          'q': [
            959.6,
            1723.9,
            6087.4,
            7854.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'Ornith 1.5 122B',
          't': '',
          'u': 0.1362946666666667,
          'q': [
            903.2,
            1587.5,
            4989.2,
            6163.1
          ],
          's': 'c',
          'w': null,
          'b': 'Ornith',
          'p': [
            1.088,
            0.136,
            4.352
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[≤272K]',
          'u': 0.8296850000000003,
          'q': [
            94.4,
            176.7,
            819.6,
            1211.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            6.8,
            0.34,
            34
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[>272K]',
          'u': 1.5743700000000005,
          'q': [
            47.4,
            89.2,
            431.9,
            656
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            51
          ]
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.7616850000000003,
          'q': [
            95,
            179.4,
            892.8,
            1380.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            10.2,
            0.51,
            30.6
          ]
        },
        {
          'm': 'Hy4-Flash',
          't': '',
          'u': 0.03501206666666669,
          'q': [
            2024.1,
            3829.6,
            19421.9,
            30437.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.4247597333333335,
          'q': [
            170.9,
            322.6,
            1600.9,
            2471.5
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Muse Ember',
          't': '',
          'u': 0.051027200000000016,
          'q': [
            1411,
            2665.2,
            13326.2,
            20678.6
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0272,
            3.4
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[≤272K]',
          'u': 6.637480000000003,
          'q': [
            11.8,
            22.1,
            102.4,
            151.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[>272K]',
          'u': 12.594960000000004,
          'q': [
            5.9,
            11.1,
            54,
            82
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[≤272K]',
          'u': 1.6593700000000007,
          'q': [
            47.2,
            88.4,
            409.8,
            605.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            23.7,
            44.6,
            216,
            328
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'Gemini 4 Carbon',
          't': '',
          'u': 1.1062466666666673,
          'q': [
            70.8,
            132.5,
            614.7,
            908.5
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Inkling 2 Mini',
          't': '',
          'u': 0.08799200000000001,
          'q': [
            1941.5,
            3204.3,
            7728,
            8836.9
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            0.51,
            0.102,
            2.04
          ]
        },
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 2.4890550000000005,
          'q': [
            31.5,
            58.9,
            273.2,
            403.8
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ]
        },
        {
          'm': 'Claude Fable 5.2',
          't': '',
          'u': 5.351940000000002,
          'q': [
            11.7,
            22.4,
            127.1,
            217.6
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            54.4,
            1.36,
            272
          ]
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 0.7152466666666668,
          'q': [
            144.7,
            261.3,
            950.7,
            1242
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            6.8,
            0.68,
            18.36
          ]
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.529614666666667,
          'q': [
            104.3,
            174.7,
            444.6,
            515.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.46495000000000014,
          'q': [
            178.4,
            331.7,
            1462.5,
            2098.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            5.44,
            0.34,
            21.08
          ]
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '',
          'u': 0.11530080000000001,
          'q': [
            903.5,
            1630,
            5897.6,
            7686.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.088,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Ergo 1.0',
          't': '',
          'u': 0.42208733333333354,
          'q': [
            141.2,
            271.6,
            1611,
            2868.8
          ],
          's': 'c',
          'w': null,
          'b': 'Ergo',
          'p': [
            6.8,
            0.204,
            20.4
          ]
        },
        {
          'm': 'SubQ Savant 1.4',
          't': '',
          'u': 0.07673800000000001,
          'q': [
            1433.4,
            2565.1,
            8861.3,
            11334.2
          ],
          's': 'c',
          'w': null,
          'b': 'SubQ',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Inkling 2 Small',
          't': '',
          'u': 0.2188806666666667,
          'q': [
            481.1,
            866.6,
            3106.7,
            4033.6
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            2.04,
            0.204,
            6.8
          ]
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[≤272K]',
          'u': 6.637480000000003,
          'q': [
            11.8,
            22.1,
            102.4,
            151.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[>272K]',
          'u': 12.594960000000004,
          'q': [
            5.9,
            11.1,
            54,
            82
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.03501206666666669,
          'q': [
            2024.1,
            3829.6,
            19421.9,
            30437.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        }
      ]
    },
    {
      'slug': 'commandcode-max20',
      'name': 'Max 20×',
      'platform': 'Command Code',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 200,
      'currency': '$',
      'feeCny': 1360,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.5347600000000001,
          'q': [
            143.3,
            256.5,
            886.1,
            1133.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Ling 3.1 Flash',
          't': '',
          'u': 0.3451680000000001,
          'q': [
            975.3,
            1614.8,
            3940.1,
            4518.5
          ],
          's': 'c',
          'w': null,
          'b': 'inclusionAI',
          'p': [
            2.04,
            0.408,
            6.12
          ]
        },
        {
          'm': 'Ling 3.1 Flash 1019',
          't': '',
          'u': 0.3451680000000001,
          'q': [
            975.3,
            1614.8,
            3940.1,
            4518.5
          ],
          's': 'c',
          'w': null,
          'b': 'inclusionAI',
          'p': [
            2.04,
            0.408,
            6.12
          ]
        },
        {
          'm': 'Hy4-preview',
          't': '',
          'u': 0.4247597333333335,
          'q': [
            341.9,
            645.2,
            3201.8,
            4943
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Hy3',
          't': '',
          'u': 0.19470100000000004,
          'q': [
            2085.2,
            3305.6,
            6985.1,
            7752.1
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.952,
            0.238,
            3.944
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.3021400000000005,
          'q': [
            95.6,
            171,
            590.8,
            755.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.1190986666666667,
          'q': [
            306.3,
            505.1,
            1215.3,
            1388.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.7-Code-HighSpeed',
          't': '[高速]',
          'u': 2.2381973333333334,
          'q': [
            153.1,
            252.6,
            607.6,
            694.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            12.92,
            2.584,
            54.4
          ]
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.9905446666666669,
          'q': [
            305.5,
            517.1,
            1373,
            1609.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.088,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.6318333333333334,
          'q': [
            481.8,
            814.6,
            2152.5,
            2520.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            4.08,
            0.68,
            20.4
          ]
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.17371733333333333,
          'q': [
            1947.5,
            3221.1,
            7828.8,
            8969.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ]
        },
        {
          'm': 'GLM-5.3-FlashX',
          't': '',
          'u': 0.4331656666666666,
          'q': [
            789.5,
            1302.8,
            3139.7,
            3589.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            2.516,
            0.51,
            8.5
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.529614666666667,
          'q': [
            208.6,
            349.3,
            889.1,
            1030.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.529614666666667,
          'q': [
            208.6,
            349.3,
            889.1,
            1030.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'GLM-5.2-Fast',
          't': '',
          'u': 3.0515000000000008,
          'q': [
            97.1,
            165,
            445.7,
            525.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            20.4,
            3.4,
            69.7
          ]
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 1.529614666666667,
          'q': [
            208.6,
            349.3,
            889.1,
            1030.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'GLM-5',
          't': '',
          'u': 1.1550933333333335,
          'q': [
            292.3,
            483.7,
            1177.4,
            1349.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            6.8,
            1.36,
            21.76
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.35196800000000006,
          'q': [
            970.8,
            1602.1,
            3864,
            4418.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.35196800000000006,
          'q': [
            970.8,
            1602.1,
            3864,
            4418.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.35196800000000006,
          'q': [
            970.8,
            1602.1,
            3864,
            4418.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.223414,
          'q': [
            959.6,
            1723.9,
            6087.4,
            7854.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.204,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.28800493333333343,
          'q': [
            428.6,
            821.9,
            4722.1,
            8167.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.5760098666666669,
          'q': [
            214.3,
            410.9,
            2361.1,
            4083.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.060285400000000024,
          'q': [
            1867,
            3609.5,
            22559.4,
            42298.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.12057080000000005,
          'q': [
            933.5,
            1804.7,
            11279.7,
            21149.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Vision-Exp',
          't': '[谷]',
          'u': 0.060285400000000024,
          'q': [
            1867,
            3609.5,
            22559.4,
            42298.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Vision-Exp',
          't': '[峰]',
          'u': 0.12057080000000005,
          'q': [
            933.5,
            1804.7,
            11279.7,
            21149.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-Fast',
          't': '',
          'u': 0.3758020000000001,
          'q': [
            1053.3,
            1680.2,
            3618.9,
            4032.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.904,
            0.476,
            3.808
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.060285400000000024,
          'q': [
            1867,
            3609.5,
            22559.4,
            42298.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.12057080000000005,
          'q': [
            933.5,
            1804.7,
            11279.7,
            21149.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[Fast] [谷]',
          'u': 0.11779413333333336,
          'q': [
            1802,
            3242,
            11545.6,
            14949
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.088,
            0.1088,
            3.944
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[Fast] [峰]',
          'u': 0.2355882666666667,
          'q': [
            901,
            1621,
            5772.8,
            7474.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.176,
            0.2176,
            7.888
          ]
        },
        {
          'm': 'Qwen 3.8 Omni Flash',
          't': '',
          'u': 0.11304546666666669,
          'q': [
            1928.4,
            3455.6,
            12030.6,
            15435.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.02,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Qwen-3.8-Max-0902',
          't': '',
          'u': 1.6583500000000004,
          'q': [
            145.1,
            256.1,
            820.1,
            1019.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.6583500000000004,
          'q': [
            145.1,
            256.1,
            820.1,
            1019.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.7,
            40.8
          ]
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.3296186666666667,
          'q': [
            709.3,
            1257.3,
            4126,
            5175.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.272,
            20.4
          ]
        },
        {
          'm': 'Qwen-3.6-Max-Preview',
          't': '',
          'u': 1.5841280000000002,
          'q': [
            222,
            364,
            858.5,
            976.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.84,
            1.768,
            53.04
          ]
        },
        {
          'm': 'Qwen-3.6-Plus',
          't': '[≤256K]',
          'u': 0.60928,
          'q': [
            577.1,
            946.4,
            2232.1,
            2538.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            3.4,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Qwen-3.6-Plus',
          't': '[>256K]',
          'u': 1.4440933333333337,
          'q': [
            144.5,
            260.7,
            941.8,
            1226.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            13.6,
            1.36,
            40.8
          ]
        },
        {
          'm': 'Qwen-3.7-Max',
          't': '',
          'u': 2.8764000000000003,
          'q': [
            117,
            193.8,
            472.8,
            542.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            17,
            3.4,
            51
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.46929066666666674,
          'q': [
            728.1,
            1201.6,
            2898,
            3313.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            2.72,
            0.544,
            10.88
          ]
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[>256K]',
          'u': 1.4078720000000002,
          'q': [
            242.7,
            400.5,
            966,
            1104.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8.16,
            1.632,
            32.64
          ]
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '',
          'u': 0.11530080000000001,
          'q': [
            1807.1,
            3260,
            11795.2,
            15372.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.088,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[≤32K]',
          'u': 0.035423466666666674,
          'q': [
            9692.6,
            15979.6,
            38392.6,
            43861
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.204,
            0.0408,
            0.884
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[32K<上下文≤256K]',
          'u': 0.11732266666666669,
          'q': [
            2912.3,
            4806.4,
            11592,
            13255.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.68,
            0.136,
            2.72
          ]
        },
        {
          'm': 'Qwen-3.7-Flash',
          't': '[>256K]',
          'u': 0.23464533333333337,
          'q': [
            1456.1,
            2403.2,
            5796,
            6627.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.36,
            0.272,
            5.44
          ]
        },
        {
          'm': 'LongCat-2.0',
          't': '',
          'u': 0.12057080000000005,
          'q': [
            933.5,
            1804.7,
            11279.7,
            21149.4
          ],
          's': 'c',
          'w': null,
          'b': 'LongCat',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'step-3.7-flash',
          't': '',
          'u': 0.24257866666666666,
          'q': [
            1444.4,
            2370.7,
            5606.4,
            6380.6
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            1.36,
            0.272,
            7.82
          ]
        },
        {
          'm': 'step-3.5-flash',
          't': '',
          'u': 0.11280066666666669,
          'q': [
            3250.9,
            5280.8,
            12056.7,
            13608.8
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            0.612,
            0.136,
            2.04
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.1332534800000001,
          'q': [
            638.4,
            1260.1,
            10206.1,
            27662.4
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[UltraSpeed]',
          'u': 1.3325348000000008,
          'q': [
            63.8,
            126,
            1020.6,
            2766.2
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            29.58,
            0.2448,
            59.16
          ]
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.04991970666666669,
          'q': [
            2006,
            3914.6,
            27243.7,
            57932.1
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ]
        },
        {
          'm': 'Nemotron-3-Ultra',
          't': '',
          'u': 0.7039360000000001,
          'q': [
            485.4,
            801.1,
            1932,
            2209.2
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'Claude Fable 5.1',
          't': '',
          'u': 6.689925000000003,
          'q': [
            18.7,
            35.8,
            203.3,
            348.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            68,
            1.7,
            340
          ]
        },
        {
          'm': 'Claude Fable 5',
          't': '',
          'u': 11.510700000000002,
          'q': [
            19.1,
            34.2,
            118.2,
            151.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            68,
            6.8,
            340
          ]
        },
        {
          'm': 'Claude Opus 5.6',
          't': '',
          'u': 3.3187400000000014,
          'q': [
            47.2,
            88.4,
            409.8,
            605.7
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 3.3187400000000014,
          'q': [
            47.2,
            88.4,
            409.8,
            605.7
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Claude Opus 5',
          't': '',
          'u': 5.755350000000001,
          'q': [
            38.2,
            68.4,
            236.3,
            302.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ]
        },
        {
          'm': 'Claude Opus 4.8',
          't': '',
          'u': 5.755350000000001,
          'q': [
            38.2,
            68.4,
            236.3,
            302.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ]
        },
        {
          'm': 'Claude Opus 4.7',
          't': '',
          'u': 5.755350000000001,
          'q': [
            38.2,
            68.4,
            236.3,
            302.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ]
        },
        {
          'm': 'Claude Opus 4.6',
          't': '',
          'u': 5.755350000000001,
          'q': [
            38.2,
            68.4,
            236.3,
            302.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ]
        },
        {
          'm': 'Claude Sonnet 5.6',
          't': '',
          'u': 1.1062466666666673,
          'q': [
            141.6,
            265.1,
            1229.4,
            1817
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 1.1062466666666673,
          'q': [
            141.6,
            265.1,
            1229.4,
            1817
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5',
          't': '',
          'u': 2.3021400000000005,
          'q': [
            95.6,
            171,
            590.8,
            755.6
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 4.6',
          't': '',
          'u': 3.4532100000000003,
          'q': [
            63.7,
            114,
            393.8,
            503.7
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[≤100K]',
          'u': 0.07673800000000001,
          'q': [
            2866.9,
            5130.2,
            17722.6,
            22668.5
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[>100K]',
          'u': 0.38369000000000003,
          'q': [
            573.4,
            1026,
            3544.5,
            4533.7
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            3.4,
            0.34,
            17
          ]
        },
        {
          'm': 'Claude Haiku 4.5',
          't': '',
          'u': 1.1510700000000003,
          'q': [
            191.1,
            342,
            1181.5,
            1511.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            6.8,
            0.68,
            34
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[≤272K]',
          'u': 11.510700000000002,
          'q': [
            19.1,
            34.2,
            118.2,
            151.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            340
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[>272K]',
          'u': 22.171400000000002,
          'q': [
            9.6,
            17.3,
            61.3,
            79.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            136,
            13.6,
            510
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[≤272K]',
          'u': 1.6593700000000007,
          'q': [
            94.4,
            176.7,
            819.6,
            1211.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            47.4,
            89.2,
            431.9,
            656
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[≤272K]',
          'u': 2.3021400000000005,
          'q': [
            95.6,
            171,
            590.8,
            755.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[>272K]',
          'u': 4.434280000000001,
          'q': [
            48,
            86.4,
            306.7,
            396.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            102
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.07673800000000001,
          'q': [
            2866.9,
            5130.2,
            17722.6,
            22668.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.14780933333333338,
          'q': [
            1440.9,
            2591,
            9201,
            11899.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[≤272K]',
          'u': 3.9502333333333337,
          'q': [
            57.1,
            101.8,
            344.3,
            436.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[>272K]',
          'u': 7.560466666666668,
          'q': [
            28.7,
            51.5,
            179.9,
            231.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            306
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[≤272K]',
          'u': 2.3701400000000006,
          'q': [
            95.2,
            169.6,
            573.8,
            728
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[>272K]',
          'u': 4.5362800000000005,
          'q': [
            47.9,
            85.8,
            299.8,
            385.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.15800933333333336,
          'q': [
            1427.5,
            2544.7,
            8607.1,
            10919.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.3024186666666668,
          'q': [
            718.2,
            1287.7,
            4497.1,
            5776.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '',
          'u': 5.925350000000001,
          'q': [
            38.1,
            67.9,
            229.5,
            291.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '',
          'u': 2.9626750000000004,
          'q': [
            76.1,
            135.7,
            459,
            582.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            17,
            1.7,
            102
          ]
        },
        {
          'm': 'GPT-5.4-mini',
          't': '',
          'u': 0.8888025000000002,
          'q': [
            253.8,
            452.4,
            1530.1,
            1941.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            5.1,
            0.51,
            30.6
          ]
        },
        {
          'm': 'GPT-5.3-Codex',
          't': '',
          'u': 4.16245,
          'q': [
            97.4,
            154.4,
            326.7,
            362.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            3.4,
            54.4
          ]
        },
        {
          'm': 'Gemini-3.8-Flash',
          't': '',
          'u': 1.1510700000000003,
          'q': [
            191.1,
            342,
            1181.5,
            1511.2
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ]
        },
        {
          'm': 'Gemini-3.7-Flash',
          't': '',
          'u': 1.1510700000000003,
          'q': [
            191.1,
            342,
            1181.5,
            1511.2
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ]
        },
        {
          'm': 'Gemini-3.6-Flash',
          't': '',
          'u': 1.7266050000000002,
          'q': [
            127.4,
            228,
            787.7,
            1007.5
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            51
          ]
        },
        {
          'm': 'Gemini-3.5-Flash',
          't': '',
          'u': 1.7776050000000003,
          'q': [
            126.9,
            226.2,
            765.1,
            970.6
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            1.02,
            61.2
          ]
        },
        {
          'm': 'Gemini-3.5-Flash-Lite',
          't': '',
          'u': 0.379321,
          'q': [
            628.3,
            1110.2,
            3585.4,
            4471.4
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            2.04,
            0.204,
            17
          ]
        },
        {
          'm': 'Gemini-3.1-Flash-Lite',
          't': '',
          'u': 0.32840600000000014,
          'q': [
            763.6,
            1337.9,
            4141.2,
            5089
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            1.7,
            0.204,
            10.2
          ]
        },
        {
          'm': 'Fugu-Ultra',
          't': '',
          'u': 5.925350000000001,
          'q': [
            38.1,
            67.9,
            229.5,
            291.2
          ],
          's': 'c',
          'w': null,
          'b': 'Fugu',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '',
          'u': 1.02102,
          'q': [
            231.7,
            409.8,
            1332,
            1665
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Muse-Spark-1.3',
          't': '[Contributor]',
          'u': 0.035656933333333356,
          'q': [
            2808.4,
            5480.5,
            38141.2,
            81105
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '',
          'u': 1.02102,
          'q': [
            231.7,
            409.8,
            1332,
            1665
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Muse-Spark-1.2',
          't': '[Contributor]',
          'u': 0.035656933333333356,
          'q': [
            2808.4,
            5480.5,
            38141.2,
            81105
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0136,
            1.36
          ]
        },
        {
          'm': 'Muse-Spark-1.1',
          't': '',
          'u': 1.5315299999999998,
          'q': [
            154.4,
            273.2,
            888,
            1110
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[≤200K]',
          'u': 2.729633333333333,
          'q': [
            146.8,
            233.4,
            498.2,
            554.1
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[>200K]',
          'u': 5.459266666666666,
          'q': [
            73.4,
            116.7,
            249.1,
            277.1
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Grok-4.6',
          't': '[≤200K]',
          'u': 2.729633333333333,
          'q': [
            146.8,
            233.4,
            498.2,
            554.1
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.6',
          't': '[>200K]',
          'u': 5.459266666666666,
          'q': [
            73.4,
            116.7,
            249.1,
            277.1
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '',
          'u': 2.729633333333333,
          'q': [
            146.8,
            233.4,
            498.2,
            554.1
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Mistral-Large-4',
          't': '',
          'u': 1.0013906666666672,
          'q': [
            212.6,
            382.3,
            1358.1,
            1756.6
          ],
          's': 'c',
          'w': null,
          'b': 'Mistral AI',
          'p': [
            9.248,
            0.952,
            28.424
          ]
        },
        {
          'm': 'Inkling',
          't': '',
          'u': 1.045806,
          'q': [
            290.4,
            491.3,
            1300.4,
            1523.5
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            6.8,
            1.156,
            27.54
          ]
        },
        {
          'm': 'Inkling-Small',
          't': '',
          'u': 0.5684800000000001,
          'q': [
            586.8,
            973.5,
            2392.3,
            2748.4
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            3.4,
            0.68,
            8.16
          ]
        },
        {
          'm': 'Muse Spark Open',
          't': '',
          'u': 1.02102,
          'q': [
            231.7,
            409.8,
            1332,
            1665
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'Nemotron 3.5 Super VL',
          't': '',
          'u': 0.2278453333333334,
          'q': [
            1466.3,
            2431.8,
            5969,
            6855.3
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            1.36,
            0.272,
            3.4
          ]
        },
        {
          'm': 'Qwen-3.8-Max-Prime',
          't': '',
          'u': 3.316700000000001,
          'q': [
            72.6,
            128,
            410,
            509.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            27.2,
            3.4,
            81.6
          ]
        },
        {
          'm': 'Gemini 4 Argon',
          't': '',
          'u': 1.6593700000000007,
          'q': [
            94.4,
            176.7,
            819.6,
            1211.3
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Muse Wonder',
          't': '',
          'u': 3.3187400000000014,
          'q': [
            47.2,
            88.4,
            409.8,
            605.7
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.111707,
          'q': [
            1919.2,
            3447.7,
            12174.7,
            15709.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'Ornith 1.5 122B',
          't': '',
          'u': 0.1362946666666667,
          'q': [
            1806.4,
            3174.9,
            9978.4,
            12326.2
          ],
          's': 'c',
          'w': null,
          'b': 'Ornith',
          'p': [
            1.088,
            0.136,
            4.352
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[≤272K]',
          'u': 0.8296850000000003,
          'q': [
            188.8,
            353.4,
            1639.2,
            2422.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            6.8,
            0.34,
            34
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[>272K]',
          'u': 1.5743700000000005,
          'q': [
            94.8,
            178.4,
            863.8,
            1312
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            51
          ]
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.7616850000000003,
          'q': [
            190,
            358.8,
            1785.5,
            2761.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            10.2,
            0.51,
            30.6
          ]
        },
        {
          'm': 'Hy4-Flash',
          't': '',
          'u': 0.03501206666666669,
          'q': [
            4048.1,
            7659.1,
            38843.8,
            60875.8
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.4247597333333335,
          'q': [
            341.9,
            645.2,
            3201.8,
            4943
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'Muse Ember',
          't': '',
          'u': 0.051027200000000016,
          'q': [
            2822,
            5330.5,
            26652.5,
            41357.3
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            0.68,
            0.0272,
            3.4
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[≤272K]',
          'u': 6.637480000000003,
          'q': [
            23.6,
            44.2,
            204.9,
            302.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[>272K]',
          'u': 12.594960000000004,
          'q': [
            11.8,
            22.3,
            108,
            164
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[≤272K]',
          'u': 1.6593700000000007,
          'q': [
            94.4,
            176.7,
            819.6,
            1211.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            47.4,
            89.2,
            431.9,
            656
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'Gemini 4 Carbon',
          't': '',
          'u': 1.1062466666666673,
          'q': [
            141.6,
            265.1,
            1229.4,
            1817
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Inkling 2 Mini',
          't': '',
          'u': 0.08799200000000001,
          'q': [
            3883,
            6408.6,
            15456,
            17673.8
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            0.51,
            0.102,
            2.04
          ]
        },
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 2.4890550000000005,
          'q': [
            62.9,
            117.8,
            546.4,
            807.6
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ]
        },
        {
          'm': 'Claude Fable 5.2',
          't': '',
          'u': 5.351940000000002,
          'q': [
            23.4,
            44.7,
            254.1,
            435.1
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            54.4,
            1.36,
            272
          ]
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 0.7152466666666668,
          'q': [
            289.4,
            522.6,
            1901.4,
            2484
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': [
            6.8,
            0.68,
            18.36
          ]
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '',
          'u': 0.11530080000000001,
          'q': [
            1807.1,
            3260,
            11795.2,
            15372.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            1.088,
            0.1088,
            3.196
          ]
        },
        {
          'm': 'Ergo 1.0',
          't': '',
          'u': 0.42208733333333354,
          'q': [
            282.3,
            543.2,
            3222.1,
            5737.5
          ],
          's': 'c',
          'w': null,
          'b': 'Ergo',
          'p': [
            6.8,
            0.204,
            20.4
          ]
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.46495000000000014,
          'q': [
            356.8,
            663.4,
            2925,
            4196.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            5.44,
            0.34,
            21.08
          ]
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.529614666666667,
          'q': [
            208.6,
            349.3,
            889.1,
            1030.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'Inkling 2 Small',
          't': '',
          'u': 0.2188806666666667,
          'q': [
            962.2,
            1733.1,
            6213.4,
            8067.2
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            2.04,
            0.204,
            6.8
          ]
        },
        {
          'm': 'SubQ Savant 1.4',
          't': '',
          'u': 0.07673800000000001,
          'q': [
            2866.9,
            5130.2,
            17722.6,
            22668.5
          ],
          's': 'c',
          'w': null,
          'b': 'SubQ',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[≤272K]',
          'u': 6.637480000000003,
          'q': [
            23.6,
            44.2,
            204.9,
            302.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[>272K]',
          'u': 12.594960000000004,
          'q': [
            11.8,
            22.3,
            108,
            164
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.03501206666666669,
          'q': [
            4048.1,
            7659.1,
            38843.8,
            60875.8
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            0.476,
            0.0204,
            1.9108
          ]
        }
      ]
    },
    {
      'slug': 'zai-new-lite',
      'name': '新Lite',
      'platform': '智谱国际版',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 18,
      'currency': '$',
      'feeCny': 122.4,
      'dm': 0,
      'models': [
        {
          'm': 'GLM-5.4',
          't': '[峰]',
          'u': 0.4126792500000001,
          'q': [
            84.8,
            135.9,
            296.6,
            331.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '[谷]',
          'u': 0.20633962500000005,
          'q': [
            169.7,
            271.8,
            593.2,
            662.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[谷]',
          'u': 0.31674060000000004,
          'q': [
            113.2,
            180.2,
            386.4,
            430.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[峰]',
          'u': 0.6334812000000001,
          'q': [
            56.6,
            90.1,
            193.2,
            215.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[谷]',
          'u': 0.0523080225,
          'q': [
            678.8,
            1083.8,
            2340,
            2608.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[峰]',
          'u': 0.104616045,
          'q': [
            339.4,
            541.9,
            1170,
            1304.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'zai-new-pro',
      'name': '新Pro',
      'platform': '智谱国际版',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 80,
      'currency': '$',
      'feeCny': 544,
      'dm': 0,
      'models': [
        {
          'm': 'GLM-5.4',
          't': '[峰]',
          'u': 0.3056883333333334,
          'q': [
            509,
            815.4,
            1779.6,
            1988.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '[谷]',
          'u': 0.1528441666666667,
          'q': [
            1018,
            1630.8,
            3559.2,
            3977.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[谷]',
          'u': 0.23462266666666667,
          'q': [
            678.9,
            1081.5,
            2318.6,
            2581.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[峰]',
          'u': 0.46924533333333335,
          'q': [
            339.5,
            540.7,
            1159.3,
            1290.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[谷]',
          'u': 0.03874668333333334,
          'q': [
            4073,
            6502.5,
            14039.9,
            15652.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[峰]',
          'u': 0.07749336666666667,
          'q': [
            2036.5,
            3251.3,
            7020,
            7826.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'zai-new-max',
      'name': '新Max',
      'platform': '智谱国际版',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 168,
      'currency': '$',
      'feeCny': 1142.4,
      'dm': 0,
      'models': [
        {
          'm': 'GLM-5.4',
          't': '[峰]',
          'u': 0.2751195000000001,
          'q': [
            1187.7,
            1902.6,
            4152.4,
            4640.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '[谷]',
          'u': 0.13755975000000004,
          'q': [
            2375.3,
            3805.3,
            8304.8,
            9280.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[谷]',
          'u': 0.21116040000000005,
          'q': [
            1584.2,
            2523.4,
            5410.1,
            6022.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '[峰]',
          'u': 0.4223208000000001,
          'q': [
            792.1,
            1261.7,
            2705.1,
            3011.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[谷]',
          'u': 0.034872015,
          'q': [
            9503.6,
            15172.6,
            32759.8,
            36522.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '[峰]',
          'u': 0.06974403,
          'q': [
            4751.8,
            7586.3,
            16379.9,
            18261.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'gongji-api',
      'name': '按量 API',
      'platform': '共绩算力',
      'status': 'open',
      'billing': 'payg',
      'origin': 'codingplan',
      'fee': null,
      'currency': '¥',
      'feeCny': null,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.7724600000000004,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            10.4,
            1.04,
            54.4
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.14184800000000009,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.6,
            0.032,
            6.4
          ]
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.21696600000000005,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            0.64,
            0.184,
            2.24
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.9428,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            6.4,
            1.6,
            22.4
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.7084000000000006,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            16,
            1.6,
            80
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.9428,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            6.4,
            1.6,
            22.4
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.6930600000000002,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            7.2,
            0.24,
            21.6
          ]
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.9428,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            6.4,
            1.6,
            22.4
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.14184800000000009,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.6,
            0.032,
            6.4
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.14184800000000009,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.6,
            0.032,
            6.4
          ]
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.8961000000000003,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            8,
            0.4,
            24
          ]
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.7559000000000005,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            9.6,
            1.2,
            28.8
          ]
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '',
          'u': 0.11826000000000003,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': [
            0.64,
            0.08,
            2.16
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.5376600000000002,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            4.8,
            0.24,
            14.4
          ]
        }
      ]
    },
    {
      'slug': 'youyun-mini',
      'name': 'Mini',
      'platform': '优云智算',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 49,
      'currency': '¥',
      'feeCny': 49,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.2894736842105263,
          'q': [
            null,
            null,
            38,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.0745614035087718,
          'q': [
            null,
            null,
            45.6,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.6447368421052632,
          'q': [
            null,
            null,
            76,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.6447368421052632,
          'q': [
            null,
            null,
            76,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.6447368421052632,
          'q': [
            null,
            null,
            76,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.4298245614035088,
          'q': [
            null,
            null,
            114,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.4298245614035088,
          'q': [
            null,
            null,
            114,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.4298245614035088,
          'q': [
            null,
            null,
            114,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.1074561403508772,
          'q': [
            null,
            null,
            456,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        }
      ]
    },
    {
      'slug': 'youyun-lite',
      'name': 'Lite',
      'platform': '优云智算',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 99,
      'currency': '¥',
      'feeCny': 99,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.3026315789473684,
          'q': [
            null,
            null,
            76,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.0855263157894737,
          'q': [
            null,
            null,
            91.2,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.6513157894736842,
          'q': [
            null,
            null,
            152,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.6513157894736842,
          'q': [
            null,
            null,
            152,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.6513157894736842,
          'q': [
            null,
            null,
            152,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.4342105263157895,
          'q': [
            null,
            null,
            228,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.4342105263157895,
          'q': [
            null,
            null,
            228,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.4342105263157895,
          'q': [
            null,
            null,
            228,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.10855263157894737,
          'q': [
            null,
            null,
            912,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        }
      ]
    },
    {
      'slug': 'youyun-basic',
      'name': 'Basic',
      'platform': '优云智算',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 199,
      'currency': '¥',
      'feeCny': 199,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.3092105263157894,
          'q': [
            null,
            null,
            152,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.0910087719298245,
          'q': [
            null,
            null,
            182.4,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.6546052631578947,
          'q': [
            null,
            null,
            304,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.6546052631578947,
          'q': [
            null,
            null,
            304,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.6546052631578947,
          'q': [
            null,
            null,
            304,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.43640350877192985,
          'q': [
            null,
            null,
            456,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.43640350877192985,
          'q': [
            null,
            null,
            456,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.43640350877192985,
          'q': [
            null,
            null,
            456,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.10910087719298246,
          'q': [
            null,
            null,
            1824,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        }
      ]
    },
    {
      'slug': 'youyun-pro',
      'name': 'Pro',
      'platform': '优云智算',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 499,
      'currency': '¥',
      'feeCny': 499,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.313157894736842,
          'q': [
            null,
            null,
            380,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.094298245614035,
          'q': [
            null,
            null,
            456,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.656578947368421,
          'q': [
            null,
            null,
            760,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.656578947368421,
          'q': [
            null,
            null,
            760,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.656578947368421,
          'q': [
            null,
            null,
            760,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.437719298245614,
          'q': [
            null,
            null,
            1140,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.437719298245614,
          'q': [
            null,
            null,
            1140,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.437719298245614,
          'q': [
            null,
            null,
            1140,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.1094298245614035,
          'q': [
            null,
            null,
            4560,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        }
      ]
    },
    {
      'slug': 'youyun-max',
      'name': 'Max',
      'platform': '优云智算',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 799,
      'currency': '¥',
      'feeCny': 799,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.288709677419355,
          'q': [
            null,
            null,
            620,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.0739247311827957,
          'q': [
            null,
            null,
            744,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.6443548387096775,
          'q': [
            null,
            null,
            1240,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.6443548387096775,
          'q': [
            null,
            null,
            1240,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.6443548387096775,
          'q': [
            null,
            null,
            1240,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.4295698924731183,
          'q': [
            null,
            null,
            1860,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.4295698924731183,
          'q': [
            null,
            null,
            1860,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.4295698924731183,
          'q': [
            null,
            null,
            1860,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.10739247311827957,
          'q': [
            null,
            null,
            7440,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        }
      ]
    },
    {
      'slug': 'youyun-ultra',
      'name': 'Ultra',
      'platform': '优云智算',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 999,
      'currency': '¥',
      'feeCny': 999,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.2807692307692307,
          'q': [
            null,
            null,
            780,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.0673076923076923,
          'q': [
            null,
            null,
            936,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.6403846153846153,
          'q': [
            null,
            null,
            1560,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.6403846153846153,
          'q': [
            null,
            null,
            1560,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.6403846153846153,
          'q': [
            null,
            null,
            1560,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.4269230769230769,
          'q': [
            null,
            null,
            2340,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.4269230769230769,
          'q': [
            null,
            null,
            2340,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.4269230769230769,
          'q': [
            null,
            null,
            2340,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Qwen-3.8-27B',
          't': '',
          'u': 0.10673076923076923,
          'q': [
            null,
            null,
            9360,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        }
      ]
    },
    {
      'slug': 'ollama-coding-plan-pro',
      'name': 'Pro',
      'platform': 'Ollama',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 20,
      'currency': '$',
      'feeCny': 136,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[峰]',
          'u': 0.06028540000000004,
          'q': [
            186.7,
            360.9,
            2255.9,
            4229.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.06028540000000004,
          'q': [
            186.7,
            360.9,
            2255.9,
            4229.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[谷]',
          'u': 0.03014270000000002,
          'q': [
            373.4,
            721.9,
            4511.9,
            8459.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.03014270000000002,
          'q': [
            373.4,
            721.9,
            4511.9,
            8459.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.28800493333333343,
          'q': [
            42.9,
            82.2,
            472.2,
            816.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.14400246666666672,
          'q': [
            85.7,
            164.4,
            944.4,
            1633.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'Gemma-4-31B',
          't': '',
          'u': 0.127449,
          'q': [
            421.4,
            618.3,
            1067.1,
            1140.7
          ],
          's': 'c',
          'w': null,
          'b': 'Gemma',
          'p': [
            0.952,
            0.34,
            2.72
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.7526,
          'q': [
            42.4,
            71,
            180.7,
            209.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.0857,
          'q': [
            394.8,
            653,
            1587.1,
            1818.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.701,
          'q': [
            null,
            null,
            194,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'x': 1,
          'd': '2026-09-06'
        },
        {
          'm': 'GPT-OSS-120B',
          't': '',
          'u': 0.05371093333333334,
          'q': [
            383.3,
            692.8,
            2532.1,
            3314.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.02,
            0.0952,
            4.08
          ]
        },
        {
          'm': 'GPT-OSS-20B',
          't': '',
          'u': 0.08628350000000004,
          'q': [
            839.6,
            1113.5,
            1576.2,
            1636.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.476,
            0.238,
            2.04
          ]
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.7673800000000001,
          'q': [
            28.7,
            51.3,
            177.2,
            226.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.1212,
          'q': [
            19.6,
            35.1,
            121.3,
            155.1
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 0.5515,
          'q': [
            62.1,
            102.5,
            246.6,
            281.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.4952723333333334,
          'q': [
            61.1,
            103.4,
            274.6,
            322
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.088,
            27.2
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '',
          'u': 0.3469,
          'q': [
            98.5,
            162.6,
            392.1,
            448.4
          ],
          's': 'r',
          'w': 'standard',
          'b': 'MiniMax',
          'p': [
            4.08,
            0.816,
            16.32
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'Mistral-Large-4',
          't': '',
          'u': 0.25271633333333343,
          'q': [
            82.6,
            149,
            538.2,
            701
          ],
          's': 'c',
          'w': null,
          'b': 'Mistral AI',
          'p': [
            4.76,
            0.476,
            14.28
          ]
        },
        {
          'm': 'Nemotron-3-Super',
          't': '',
          'u': 0.04062999999999999,
          'q': [
            3347.3,
            3347.3,
            3347.3,
            3347.3
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            0.102,
            0.102,
            4.08
          ]
        },
        {
          'm': 'Nemotron-3-Ultra',
          't': '',
          'u': 0.25953333333333334,
          'q': [
            524,
            524,
            524,
            524
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            0.68,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Muse Spark Open',
          't': '',
          'u': 0.51051,
          'q': [
            46.3,
            82,
            266.4,
            333
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.0558535,
          'q': [
            383.8,
            689.5,
            2434.9,
            3141.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'MiMo-V2.6-Flash-RL',
          't': '',
          'u': 0.024959853333333344,
          'q': [
            401.2,
            782.9,
            5448.7,
            11586.4
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro-RL',
          't': '',
          'u': 0.06662674000000005,
          'q': [
            127.7,
            252,
            2041.2,
            5532.5
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ]
        },
        {
          'm': 'Inkling 2 Small',
          't': '',
          'u': 0.10944033333333335,
          'q': [
            192.4,
            346.6,
            1242.7,
            1613.4
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            2.04,
            0.204,
            6.8
          ]
        },
        {
          'm': 'Beam 1.0',
          't': '',
          'u': 0.05076766666666669,
          'q': [
            463.7,
            821,
            2678.9,
            3353.4
          ],
          's': 'c',
          'w': null,
          'b': 'Beam',
          'p': [
            0.85,
            0.102,
            2.72
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.21237986666666678,
          'q': [
            68.4,
            129,
            640.4,
            988.6
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.7648073333333336,
          'q': [
            41.7,
            69.9,
            177.8,
            206.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'Ergo 1.0',
          't': '',
          'u': 0.23214803333333345,
          'q': [
            51.3,
            98.8,
            585.8,
            1043.2
          ],
          's': 'c',
          'w': null,
          'b': 'Ergo',
          'p': [
            7.48,
            0.2244,
            22.44
          ]
        },
        {
          'm': 'DeepSeek V4 Flash',
          't': '',
          'u': 0.045,
          'q': [
            270.2,
            518.9,
            3024.6,
            5299
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.992,
            0.0952,
            8.976
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'DeepSeek V4 Pro',
          't': '',
          'u': 0.1371,
          'q': [
            90,
            172.6,
            991.9,
            1715.6
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'GLM 5.1',
          't': '',
          'u': 0.5327,
          'q': [
            null,
            null,
            255.3,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': null,
          'x': 1,
          'd': '2026-09-06'
        },
        {
          'm': 'MiniMax M2.7',
          't': '',
          'u': 0.1734,
          'q': [
            197,
            325.2,
            784.3,
            896.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-09-06'
        }
      ]
    },
    {
      'slug': 'ollama-coding-plan-max',
      'name': 'Max',
      'platform': 'Ollama',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 100,
      'currency': '$',
      'feeCny': 680,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[峰]',
          'u': 0.060285400000000024,
          'q': [
            933.5,
            1804.7,
            11279.7,
            21149.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.060285400000000024,
          'q': [
            933.5,
            1804.7,
            11279.7,
            21149.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[谷]',
          'u': 0.030142700000000012,
          'q': [
            1867,
            3609.5,
            22559.4,
            42298.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.030142700000000012,
          'q': [
            1867,
            3609.5,
            22559.4,
            42298.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.28800493333333343,
          'q': [
            214.3,
            410.9,
            2361.1,
            4083.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.14400246666666672,
          'q': [
            428.6,
            821.9,
            4722.1,
            8167.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'Gemma-4-31B',
          't': '',
          'u': 0.12744899999999998,
          'q': [
            2107,
            3091.6,
            5335.5,
            5703.4
          ],
          's': 'c',
          'w': null,
          'b': 'Gemma',
          'p': [
            0.952,
            0.34,
            2.72
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.7525,
          'q': [
            212,
            355,
            903.6,
            1047.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.0857,
          'q': [
            1974.1,
            3265.1,
            7935.8,
            9091.9
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.7009,
          'q': [
            null,
            null,
            970.2,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'x': 1,
          'd': '2026-09-06'
        },
        {
          'm': 'GPT-OSS-120B',
          't': '',
          'u': 0.05371093333333334,
          'q': [
            1916.7,
            3463.8,
            12660.4,
            16571.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.02,
            0.0952,
            4.08
          ]
        },
        {
          'm': 'GPT-OSS-20B',
          't': '',
          'u': 0.08628350000000003,
          'q': [
            4198,
            5567.4,
            7881,
            8183.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.476,
            0.238,
            2.04
          ]
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.7673800000000001,
          'q': [
            143.3,
            256.5,
            886.1,
            1133.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.1219,
          'q': [
            98,
            175.4,
            606.1,
            775.2
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 0.5515,
          'q': [
            310.7,
            512.5,
            1233,
            1409.1
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.4952723333333334,
          'q': [
            305.5,
            517.1,
            1373,
            1609.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.088,
            27.2
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '',
          'u': 0.3468,
          'q': [
            492.6,
            813,
            1960.8,
            2242.2
          ],
          's': 'r',
          'w': 'standard',
          'b': 'MiniMax',
          'p': [
            4.08,
            0.816,
            16.32
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'Mistral-Large-4',
          't': '',
          'u': 0.25271633333333343,
          'q': [
            412.9,
            744.8,
            2690.8,
            3504.8
          ],
          's': 'c',
          'w': null,
          'b': 'Mistral AI',
          'p': [
            4.76,
            0.476,
            14.28
          ]
        },
        {
          'm': 'Nemotron-3-Super',
          't': '',
          'u': 0.04062999999999999,
          'q': [
            16736.4,
            16736.4,
            16736.4,
            16736.4
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            0.102,
            0.102,
            4.08
          ]
        },
        {
          'm': 'Nemotron-3-Ultra',
          't': '',
          'u': 0.2595333333333333,
          'q': [
            2620.1,
            2620.1,
            2620.1,
            2620.1
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            0.68,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Muse Spark Open',
          't': '',
          'u': 0.51051,
          'q': [
            231.7,
            409.8,
            1332,
            1665
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.0558535,
          'q': [
            1919.2,
            3447.7,
            12174.7,
            15709.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'MiMo-V2.6-Flash-RL',
          't': '',
          'u': 0.024959853333333344,
          'q': [
            2006,
            3914.6,
            27243.7,
            57932.1
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro-RL',
          't': '',
          'u': 0.06662674000000005,
          'q': [
            638.4,
            1260.1,
            10206.1,
            27662.4
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ]
        },
        {
          'm': 'Inkling 2 Small',
          't': '',
          'u': 0.10944033333333335,
          'q': [
            962.2,
            1733.1,
            6213.4,
            8067.2
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            2.04,
            0.204,
            6.8
          ]
        },
        {
          'm': 'Beam 1.0',
          't': '',
          'u': 0.05076766666666669,
          'q': [
            2318.5,
            4105.1,
            13394.4,
            16766.9
          ],
          's': 'c',
          'w': null,
          'b': 'Beam',
          'p': [
            0.85,
            0.102,
            2.72
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.21237986666666675,
          'q': [
            341.9,
            645.2,
            3201.8,
            4943
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.7648073333333335,
          'q': [
            208.6,
            349.3,
            889.1,
            1030.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'Ergo 1.0',
          't': '',
          'u': 0.23214803333333345,
          'q': [
            256.7,
            493.8,
            2929.2,
            5215.9
          ],
          's': 'c',
          'w': null,
          'b': 'Ergo',
          'p': [
            7.48,
            0.2244,
            22.44
          ]
        },
        {
          'm': 'DeepSeek V4 Flash',
          't': '',
          'u': 0.045,
          'q': [
            1351,
            2594.6,
            15123,
            26495.4
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.992,
            0.0952,
            8.976
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'DeepSeek V4 Pro',
          't': '',
          'u': 0.1371,
          'q': [
            450.1,
            863.2,
            4959.7,
            8578.1
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ],
          'd': '2026-09-06'
        },
        {
          'm': 'GLM 5.1',
          't': '',
          'u': 0.5327,
          'q': [
            null,
            null,
            1276.6,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': null,
          'x': 1,
          'd': '2026-09-06'
        },
        {
          'm': 'MiniMax M2.7',
          't': '',
          'u': 0.1734,
          'q': [
            985.2,
            1626,
            3921.6,
            4484.3
          ],
          's': 'r',
          'w': 'standard',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-09-06'
        }
      ]
    },
    {
      'slug': 'ollama-team',
      'name': 'Team',
      'platform': 'Ollama',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 500,
      'currency': '$',
      'feeCny': 3400,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.09042810000000005,
          'q': [
            3111.6,
            6015.8,
            37598.9,
            70498
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.045214050000000026,
          'q': [
            6223.3,
            12031.7,
            75197.9,
            140996
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.0204,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.4320074000000001,
          'q': [
            714.3,
            1369.8,
            7870.2,
            13612
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.21600370000000005,
          'q': [
            1428.6,
            2739.6,
            15740.5,
            27224.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.1496,
            13.464
          ]
        },
        {
          'm': 'Gemma-4-31B',
          't': '',
          'u': 0.1911735,
          'q': [
            7023.3,
            10305.3,
            17784.9,
            19011.4
          ],
          's': 'c',
          'w': null,
          'b': 'Gemma',
          'p': [
            0.952,
            0.34,
            2.72
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.1472110000000002,
          'q': [
            695.4,
            1164.4,
            2963.7,
            3435.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.13028800000000001,
          'q': [
            6491.8,
            10737.1,
            26096,
            29897.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.1472110000000002,
          'q': [
            695.4,
            1164.4,
            2963.7,
            3435.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'GPT-OSS-120B',
          't': '',
          'u': 0.08056640000000001,
          'q': [
            6389.1,
            11545.9,
            42201.2,
            55237.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.02,
            0.0952,
            4.08
          ]
        },
        {
          'm': 'GPT-OSS-20B',
          't': '',
          'u': 0.12942525000000002,
          'q': [
            13993.4,
            18557.9,
            26270,
            27277.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.476,
            0.238,
            2.04
          ]
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.1510700000000003,
          'q': [
            477.8,
            855,
            2953.8,
            3778.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.7266050000000002,
          'q': [
            318.5,
            570,
            1969.2,
            2518.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 0.8393240000000001,
          'q': [
            1020.9,
            1683.7,
            4050.9,
            4629.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.7429085000000002,
          'q': [
            1018.2,
            1723.5,
            4576.6,
            5366.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.088,
            27.2
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '',
          'u': 0.527952,
          'q': [
            1617.9,
            2670.2,
            6440,
            7364.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'Mistral-Large-4',
          't': '',
          'u': 0.3790745000000001,
          'q': [
            1376.5,
            2482.6,
            8969.2,
            11682.6
          ],
          's': 'c',
          'w': null,
          'b': 'Mistral AI',
          'p': [
            4.76,
            0.476,
            14.28
          ]
        },
        {
          'm': 'Nemotron-3-Super',
          't': '',
          'u': 0.060945,
          'q': [
            55788,
            55788,
            55788,
            55788
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            0.102,
            0.102,
            4.08
          ]
        },
        {
          'm': 'Nemotron-3-Ultra',
          't': '',
          'u': 0.3893,
          'q': [
            8733.6,
            8733.6,
            8733.6,
            8733.6
          ],
          's': 'c',
          'w': null,
          'b': 'NVIDIA',
          'p': [
            0.68,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Muse Spark Open',
          't': '',
          'u': 0.765765,
          'q': [
            772.2,
            1366.2,
            4440,
            5550
          ],
          's': 'c',
          'w': null,
          'b': 'Muse',
          'p': [
            8.5,
            1.02,
            28.9
          ]
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.08378025,
          'q': [
            6397.2,
            11492.3,
            40582.4,
            52364.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'MiMo-V2.6-Flash-RL',
          't': '',
          'u': 0.03743978000000002,
          'q': [
            6686.7,
            13048.8,
            90812.5,
            193107
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ]
        },
        {
          'm': 'MiMo-V2.6-Pro-RL',
          't': '',
          'u': 0.09994011000000007,
          'q': [
            2128,
            4200.4,
            34020.4,
            92208.1
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ]
        },
        {
          'm': 'Inkling 2 Small',
          't': '',
          'u': 0.16416050000000004,
          'q': [
            3207.4,
            5777.1,
            20711.4,
            26890.5
          ],
          's': 'c',
          'w': null,
          'b': 'Inkling',
          'p': [
            2.04,
            0.204,
            6.8
          ]
        },
        {
          'm': 'Beam 1.0',
          't': '',
          'u': 0.07615150000000002,
          'q': [
            7728.4,
            13683.7,
            44647.8,
            55889.6
          ],
          's': 'c',
          'w': null,
          'b': 'Beam',
          'p': [
            0.85,
            0.102,
            2.72
          ]
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.3185698000000002,
          'q': [
            1139.5,
            2150.5,
            10672.7,
            16476.7
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ]
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.1472110000000002,
          'q': [
            695.4,
            1164.4,
            2963.7,
            3435.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'Ergo 1.0',
          't': '',
          'u': 0.3482220500000002,
          'q': [
            855.5,
            1645.9,
            9763.9,
            17386.4
          ],
          's': 'c',
          'w': null,
          'b': 'Ergo',
          'p': [
            7.48,
            0.2244,
            22.44
          ]
        }
      ]
    },
    {
      'slug': 'aliyun-token-personal-lite',
      'name': 'Lite',
      'platform': '阿里·百炼 Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 39,
      'currency': '¥',
      'feeCny': 39,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen-3.8-Max',
          't': '[峰]',
          'u': 0.428000625,
          'q': [
            16.1,
            28.5,
            91.1,
            113.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '[谷]',
          'u': 0.17120025000000008,
          'q': [
            40.3,
            71.1,
            227.8,
            283.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '[峰]',
          'u': 0.028825875000000004,
          'q': [
            241.5,
            425.5,
            1353,
            1678.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '[谷]',
          'u': 0.011530350000000002,
          'q': [
            603.8,
            1063.7,
            3382.4,
            4195.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Max',
          't': '',
          'u': 0.5938920000000002,
          'q': [
            16.3,
            26.9,
            65.7,
            75.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.10093200000000002,
          'q': [
            97.1,
            160.2,
            386.4,
            441.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[256K<输入≤1M]',
          'u': 0.302796,
          'q': [
            32.4,
            53.4,
            128.8,
            147.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.6-Flash',
          't': '[≤256K]',
          'u': 0.06289919999999999,
          'q': [
            160.3,
            262.9,
            620,
            705.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.6-Flash',
          't': '[256K<输入≤1M]',
          'u': 0.25159679999999995,
          'q': [
            40.1,
            65.7,
            155,
            176.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[峰]',
          'u': 0.06406725,
          'q': [
            96,
            172.4,
            608.7,
            785.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[谷]',
          'u': 0.032033625,
          'q': [
            191.9,
            344.8,
            1217.5,
            1570.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.27952762500000006,
          'q': [
            21.4,
            38.6,
            139.5,
            181.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.13976381250000003,
          'q': [
            42.8,
            77.2,
            279,
            363.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.09317587500000002,
          'q': [
            64.2,
            115.9,
            418.6,
            545.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.04658793750000001,
          'q': [
            128.5,
            231.7,
            837.1,
            1090.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.47355749999999996,
          'q': [
            24.4,
            38.8,
            82.4,
            91.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.47355749999999996,
          'q': [
            24.4,
            38.8,
            82.4,
            91.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.06406725,
          'q': [
            96,
            172.4,
            608.7,
            785.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.032033625,
          'q': [
            191.9,
            344.8,
            1217.5,
            1570.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.06406725,
          'q': [
            96,
            172.4,
            608.7,
            785.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.032033625,
          'q': [
            191.9,
            344.8,
            1217.5,
            1570.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.2184243750000001,
          'q': [
            19,
            35.9,
            178.6,
            276.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.47355749999999996,
          'q': [
            24.4,
            38.8,
            82.4,
            91.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'aliyun-token-personal-essential',
      'name': 'Essential',
      'platform': '阿里·百炼 Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 79,
      'currency': '¥',
      'feeCny': 79,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen-3.8-Max',
          't': '[峰]',
          'u': 0.38532250000000007,
          'q': [
            36.3,
            64,
            205,
            254.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '[谷]',
          'u': 0.15412900000000004,
          'q': [
            90.7,
            160,
            512.6,
            637.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '[峰]',
          'u': 0.025951500000000002,
          'q': [
            543.4,
            957.3,
            3044.1,
            3775.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '[谷]',
          'u': 0.010380600000000002,
          'q': [
            1358.5,
            2393.2,
            7610.4,
            9439.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Max',
          't': '',
          'u': 0.5346720000000001,
          'q': [
            36.6,
            60.6,
            147.8,
            169.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.09086755555555558,
          'q': [
            218.4,
            360.5,
            869.4,
            994.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[256K<输入≤1M]',
          'u': 0.27260266666666666,
          'q': [
            72.8,
            120.2,
            289.8,
            331.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.6-Flash',
          't': '[≤256K]',
          'u': 0.056627199999999996,
          'q': [
            360.7,
            591.5,
            1395.1,
            1586.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.6-Flash',
          't': '[256K<输入≤1M]',
          'u': 0.22650879999999998,
          'q': [
            90.2,
            147.9,
            348.8,
            396.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[峰]',
          'u': 0.05767877777777777,
          'q': [
            215.9,
            387.9,
            1369.7,
            1767.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[谷]',
          'u': 0.028839388888888887,
          'q': [
            431.8,
            775.7,
            2739.3,
            3534.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.25165450000000006,
          'q': [
            48.2,
            86.9,
            313.9,
            408.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.12582725000000003,
          'q': [
            96.4,
            173.8,
            627.8,
            817.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.08388483333333335,
          'q': [
            144.5,
            260.7,
            941.8,
            1226.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.041942416666666676,
          'q': [
            289.1,
            521.3,
            1883.5,
            2453.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.4263366666666667,
          'q': [
            54.9,
            87.2,
            185.3,
            205.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.4263366666666667,
          'q': [
            54.9,
            87.2,
            185.3,
            205.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.05767877777777777,
          'q': [
            215.9,
            387.9,
            1369.7,
            1767.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.028839388888888887,
          'q': [
            431.8,
            775.7,
            2739.3,
            3534.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.05767877777777777,
          'q': [
            215.9,
            387.9,
            1369.7,
            1767.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.028839388888888887,
          'q': [
            431.8,
            775.7,
            2739.3,
            3534.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.19664416666666673,
          'q': [
            42.8,
            80.7,
            401.7,
            621.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.4263366666666667,
          'q': [
            54.9,
            87.2,
            185.3,
            205.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'aliyun-token-personal-standard',
      'name': 'Standard',
      'platform': '阿里·百炼 Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 139,
      'currency': '¥',
      'feeCny': 139,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen-3.8-Max',
          't': '[峰]',
          'u': 0.38135953125000005,
          'q': [
            64.5,
            113.8,
            364.5,
            453.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '[谷]',
          'u': 0.15254381250000007,
          'q': [
            161.3,
            284.5,
            911.2,
            1133.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '[峰]',
          'u': 0.025684593750000005,
          'q': [
            966,
            1701.9,
            5411.8,
            6712.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '[谷]',
          'u': 0.0102738375,
          'q': [
            2415.1,
            4254.7,
            13529.5,
            16781.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Max',
          't': '',
          'u': 0.5291730000000001,
          'q': [
            65,
            107.7,
            262.7,
            301.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.08993300000000003,
          'q': [
            388.3,
            640.9,
            1545.6,
            1767.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[256K<输入≤1M]',
          'u': 0.269799,
          'q': [
            129.4,
            213.6,
            515.2,
            589.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.6-Flash',
          't': '[≤256K]',
          'u': 0.05604479999999999,
          'q': [
            641.2,
            1051.6,
            2480.2,
            2820.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.6-Flash',
          't': '[256K<输入≤1M]',
          'u': 0.22417919999999997,
          'q': [
            160.3,
            262.9,
            620,
            705.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[峰]',
          'u': 0.0570855625,
          'q': [
            383.8,
            689.5,
            2434.9,
            3141.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[谷]',
          'u': 0.02854278125,
          'q': [
            767.7,
            1379.1,
            4869.9,
            6283.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.24906628125000002,
          'q': [
            85.6,
            154.5,
            558.1,
            726.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.12453314062500001,
          'q': [
            171.3,
            308.9,
            1116.2,
            1453.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.08302209375000003,
          'q': [
            256.9,
            463.4,
            1674.3,
            2180.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.04151104687500001,
          'q': [
            513.9,
            926.8,
            3348.5,
            4361.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.421951875,
          'q': [
            97.6,
            155,
            329.4,
            366
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.421951875,
          'q': [
            97.6,
            155,
            329.4,
            366
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.0570855625,
          'q': [
            383.8,
            689.5,
            2434.9,
            3141.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.02854278125,
          'q': [
            767.7,
            1379.1,
            4869.9,
            6283.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.0570855625,
          'q': [
            383.8,
            689.5,
            2434.9,
            3141.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.02854278125,
          'q': [
            767.7,
            1379.1,
            4869.9,
            6283.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.1946217187500001,
          'q': [
            76,
            143.5,
            714.2,
            1104.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.421951875,
          'q': [
            97.6,
            155,
            329.4,
            366
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'aliyun-token-personal-pro',
      'name': 'Pro',
      'platform': '阿里·百炼 Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 312,
      'currency': '¥',
      'feeCny': 312,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen-3.8-Max',
          't': '[峰]',
          'u': 0.34240050000000005,
          'q': [
            161.3,
            284.5,
            911.2,
            1133.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '[谷]',
          'u': 0.1369602000000001,
          'q': [
            403.2,
            711.3,
            2278,
            2832.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '[峰]',
          'u': 0.0230607,
          'q': [
            2415.1,
            4254.7,
            13529.5,
            16781.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash',
          't': '[谷]',
          'u': 0.009224280000000003,
          'q': [
            6037.7,
            10636.6,
            33823.8,
            41953.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Max',
          't': '',
          'u': 0.4751136000000001,
          'q': [
            162.5,
            269.1,
            656.7,
            753.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[≤256K]',
          'u': 0.08074560000000001,
          'q': [
            970.8,
            1602.1,
            3864,
            4418.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.7-Plus',
          't': '[256K<输入≤1M]',
          'u': 0.24223680000000003,
          'q': [
            323.6,
            534,
            1288,
            1472.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.6-Flash',
          't': '[≤256K]',
          'u': 0.050319359999999994,
          'q': [
            1603,
            2629,
            6200.4,
            7052
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.6-Flash',
          't': '[256K<输入≤1M]',
          'u': 0.20127743999999997,
          'q': [
            400.8,
            657.2,
            1550.1,
            1763
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[峰]',
          'u': 0.0512538,
          'q': [
            959.6,
            1723.9,
            6087.4,
            7854.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[谷]',
          'u': 0.0256269,
          'q': [
            1919.2,
            3447.7,
            12174.7,
            15709.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 0.22362210000000002,
          'q': [
            214.1,
            386.2,
            1395.2,
            1817.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.11181105000000001,
          'q': [
            428.2,
            772.3,
            2790.4,
            3634.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.07454070000000002,
          'q': [
            642.3,
            1158.5,
            4185.6,
            5451.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.03727035000000001,
          'q': [
            1284.7,
            2317,
            8371.3,
            10903.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.378846,
          'q': [
            244,
            387.6,
            823.6,
            915.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.378846,
          'q': [
            244,
            387.6,
            823.6,
            915.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[峰]',
          'u': 0.0512538,
          'q': [
            959.6,
            1723.9,
            6087.4,
            7854.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[谷]',
          'u': 0.0256269,
          'q': [
            1919.2,
            3447.7,
            12174.7,
            15709.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[峰]',
          'u': 0.0512538,
          'q': [
            959.6,
            1723.9,
            6087.4,
            7854.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[谷]',
          'u': 0.0256269,
          'q': [
            1919.2,
            3447.7,
            12174.7,
            15709.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.17473950000000008,
          'q': [
            190,
            358.8,
            1785.5,
            2761.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.378846,
          'q': [
            244,
            387.6,
            823.6,
            915.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'mimo-lite',
      'name': 'Lite',
      'platform': '小米·MiMo',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 39,
      'currency': '¥',
      'feeCny': 39,
      'dm': 1,
      'models': [
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[峰]',
          'u': 0.19298460365853673,
          'q': [
            12.7,
            25,
            202.1,
            546.9
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[谷]',
          'u': 0.1543876829268294,
          'q': [
            15.8,
            31.2,
            252.6,
            683.6
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '[峰]',
          'u': 0.07481817073170736,
          'q': [
            38.4,
            74.9,
            521.3,
            1108.4
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '[谷]',
          'u': 0.05985453658536589,
          'q': [
            48,
            93.6,
            651.6,
            1385.5
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        }
      ]
    },
    {
      'slug': 'mimo-standard',
      'name': 'Standard',
      'platform': '小米·MiMo',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 99,
      'currency': '¥',
      'feeCny': 99,
      'dm': 1,
      'models': [
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[峰]',
          'u': 0.1825931250000001,
          'q': [
            33.9,
            67,
            542.2,
            1467.2
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[谷]',
          'u': 0.14607450000000008,
          'q': [
            42.4,
            83.7,
            677.7,
            1834
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '[峰]',
          'u': 0.07078950000000003,
          'q': [
            103,
            201,
            1398.5,
            2973.8
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '[谷]',
          'u': 0.056631600000000025,
          'q': [
            128.7,
            251.2,
            1748.1,
            3717.3
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        }
      ]
    },
    {
      'slug': 'mimo-pro',
      'name': 'Pro',
      'platform': '小米·MiMo',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 329,
      'currency': '¥',
      'feeCny': 329,
      'dm': 1,
      'models': [
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[峰]',
          'u': 0.17565245065789484,
          'q': [
            117.3,
            231.4,
            1873,
            5068.6
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[谷]',
          'u': 0.14052196052631585,
          'q': [
            146.6,
            289.3,
            2341.3,
            6335.7
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '[峰]',
          'u': 0.06809867105263162,
          'q': [
            355.7,
            694.2,
            4831.2,
            10273.3
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '[谷]',
          'u': 0.054478936842105294,
          'q': [
            444.7,
            867.7,
            6039,
            12841.6
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[高速] [峰]',
          'u': 1.7565245065789488,
          'q': [
            11.7,
            23.1,
            187.3,
            506.9
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[高速] [谷]',
          'u': 1.4052196052631587,
          'q': [
            14.7,
            28.9,
            234.1,
            633.6
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        }
      ]
    },
    {
      'slug': 'mimo-max',
      'name': 'Max',
      'platform': '小米·MiMo',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 659,
      'currency': '¥',
      'feeCny': 659,
      'dm': 1,
      'models': [
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[峰]',
          'u': 0.16304724847560984,
          'q': [
            253,
            499.4,
            4041.8,
            10937.4
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[谷]',
          'u': 0.13043779878048786,
          'q': [
            316.3,
            624.3,
            5052.2,
            13671.8
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '[峰]',
          'u': 0.06321176219512199,
          'q': [
            767.6,
            1498,
            10425.3,
            22168.7
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '[谷]',
          'u': 0.05056940975609759,
          'q': [
            959.5,
            1872.5,
            13031.6,
            27710.9
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[高速] [峰]',
          'u': 1.6304724847560987,
          'q': [
            25.3,
            49.9,
            404.2,
            1093.7
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '[高速] [谷]',
          'u': 1.3043779878048787,
          'q': [
            31.6,
            62.4,
            505.2,
            1367.2
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        }
      ]
    },
    {
      'slug': 'baidu-qianfan-token-plan-mini',
      'name': 'Mini',
      'platform': '百度·千帆',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 9.9,
      'currency': '¥',
      'feeCny': 9.9,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.99,
          'q': [
            10,
            10,
            10,
            10
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '',
          'u': 0.99,
          'q': [
            10,
            10,
            10,
            10
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.99,
          'q': [
            10,
            10,
            10,
            10
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.99,
          'q': [
            10,
            10,
            10,
            10
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.99,
          'q': [
            10,
            10,
            10,
            10
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.99,
          'q': [
            10,
            10,
            10,
            10
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.99,
          'q': [
            10,
            10,
            10,
            10
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 0.99,
          'q': [
            10,
            10,
            10,
            10
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'baidu-qianfan-token-plan-lite',
      'name': 'Lite',
      'platform': '百度·千帆',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 39,
      'currency': '¥',
      'feeCny': 39,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.9285714285714286,
          'q': [
            42,
            42,
            42,
            42
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '',
          'u': 0.9285714285714286,
          'q': [
            42,
            42,
            42,
            42
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.9285714285714286,
          'q': [
            42,
            42,
            42,
            42
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.9285714285714286,
          'q': [
            42,
            42,
            42,
            42
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.9285714285714286,
          'q': [
            42,
            42,
            42,
            42
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.9285714285714286,
          'q': [
            42,
            42,
            42,
            42
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.9285714285714286,
          'q': [
            42,
            42,
            42,
            42
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 0.9285714285714286,
          'q': [
            42,
            42,
            42,
            42
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'baidu-qianfan-token-plan-pro',
      'name': 'Pro',
      'platform': '百度·千帆',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 200,
      'currency': '¥',
      'feeCny': 200,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.8695652173913043,
          'q': [
            230,
            230,
            230,
            230
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '',
          'u': 0.8695652173913043,
          'q': [
            230,
            230,
            230,
            230
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.8695652173913043,
          'q': [
            230,
            230,
            230,
            230
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.8695652173913043,
          'q': [
            230,
            230,
            230,
            230
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.8695652173913043,
          'q': [
            230,
            230,
            230,
            230
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.8695652173913043,
          'q': [
            230,
            230,
            230,
            230
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.8695652173913043,
          'q': [
            230,
            230,
            230,
            230
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 0.8695652173913043,
          'q': [
            230,
            230,
            230,
            230
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'baidu-qianfan-token-plan-max',
      'name': 'Max',
      'platform': '百度·千帆',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 600,
      'currency': '¥',
      'feeCny': 600,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.8571428571428571,
          'q': [
            700,
            700,
            700,
            700
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '',
          'u': 0.8571428571428571,
          'q': [
            700,
            700,
            700,
            700
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.8571428571428571,
          'q': [
            700,
            700,
            700,
            700
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.8571428571428571,
          'q': [
            700,
            700,
            700,
            700
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.8571428571428571,
          'q': [
            700,
            700,
            700,
            700
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.8571428571428571,
          'q': [
            700,
            700,
            700,
            700
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.8571428571428571,
          'q': [
            700,
            700,
            700,
            700
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 0.8571428571428571,
          'q': [
            700,
            700,
            700,
            700
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'huawei-cloud-token-plan-lite',
      'name': 'Lite',
      'platform': '华为云',
      'status': 'restricted',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 59,
      'currency': '¥',
      'feeCny': 59,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.18,
          'q': [
            50,
            50,
            50,
            50
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 1.18,
          'q': [
            50,
            50,
            50,
            50
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        }
      ]
    },
    {
      'slug': 'huawei-cloud-token-plan-standard',
      'name': 'Standard',
      'platform': '华为云',
      'status': 'restricted',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 149,
      'currency': '¥',
      'feeCny': 149,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.146153846153846,
          'q': [
            130,
            130,
            130,
            130
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 1.146153846153846,
          'q': [
            130,
            130,
            130,
            130
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        }
      ]
    },
    {
      'slug': 'huawei-cloud-token-plan-pro',
      'name': 'Pro',
      'platform': '华为云',
      'status': 'restricted',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 399,
      'currency': '¥',
      'feeCny': 399,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.05,
          'q': [
            380,
            380,
            380,
            380
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 1.05,
          'q': [
            380,
            380,
            380,
            380
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        }
      ]
    },
    {
      'slug': 'huawei-cloud-token-plan-max',
      'name': 'Max',
      'platform': '华为云',
      'status': 'restricted',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 799,
      'currency': '¥',
      'feeCny': 799,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.9079545454545453,
          'q': [
            880,
            880,
            880,
            880
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.9079545454545453,
          'q': [
            880,
            880,
            880,
            880
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        }
      ]
    },
    {
      'slug': 'tencent-cloud-token-plan-lite',
      'name': 'Lite',
      'platform': '腾讯云',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 39,
      'currency': '¥',
      'feeCny': 39,
      'dm': 1,
      'models': [
        {
          'm': 'Hy4',
          't': '',
          'u': 0.3360375000000001,
          'q': [
            12.4,
            23.3,
            116.1,
            179.5
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[原厂直供] [峰]',
          'u': 0.1773100000000001,
          'q': [
            18.2,
            35.2,
            220,
            412.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[原厂直供] [谷]',
          'u': 0.08865500000000005,
          'q': [
            36.4,
            70.4,
            439.9,
            824.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[标准路由] [谷]',
          'u': 0.02659650000000001,
          'q': [
            121.4,
            234.6,
            1466.4,
            2749.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[标准路由] [谷]',
          'u': 0.02659650000000001,
          'q': [
            121.4,
            234.6,
            1466.4,
            2749.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[标准路由] [峰]',
          'u': 0.05319300000000002,
          'q': [
            60.7,
            117.3,
            733.2,
            1374.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[标准路由] [峰]',
          'u': 0.05319300000000002,
          'q': [
            60.7,
            117.3,
            733.2,
            1374.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[原厂直供]',
          'u': 1.1142500000000002,
          'q': [
            35,
            35,
            35,
            35
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[标准路由] [谷]',
          'u': 0.30321375000000017,
          'q': [
            11.7,
            22.4,
            128.6,
            222.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[标准路由] [峰]',
          'u': 0.30321375000000017,
          'q': [
            11.7,
            22.4,
            128.6,
            222.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.5434800000000001,
          'q': [
            18,
            29.8,
            71.8,
            82.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 1.0869600000000001,
          'q': [
            9,
            14.9,
            35.9,
            41
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.1142500000000002,
          'q': [
            35,
            35,
            35,
            35
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.9714,
          'q': [
            11.9,
            18.9,
            40.1,
            44.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.10848300000000002,
          'q': [
            119.2,
            183.9,
            359.5,
            392.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.43412,
          'q': [
            6.8,
            11.3,
            27.2,
            31.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.0313000000000003,
          'q': [
            3.1,
            5.6,
            19.2,
            24.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.07865500000000003,
          'q': [
            36.5,
            71.2,
            495.8,
            1054.4
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.04732640000000002,
          'q': [
            83.6,
            158.7,
            824.1,
            1313.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.5785250000000002,
          'q': [
            7.3,
            11.6,
            24.7,
            27.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.14784750000000005,
          'q': [
            41.6,
            74.7,
            263.8,
            340.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.2185662500000003,
          'q': [
            5.2,
            9.3,
            32,
            40.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.6323250000000002,
          'q': [
            7.4,
            13.8,
            61.7,
            89.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 0.61045875,
          'q': [
            9.8,
            17.6,
            63.9,
            83.3
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 1.6522400000000002,
          'q': [
            7.3,
            11.5,
            23.6,
            26.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '[Highspeed]',
          'u': 1.2646500000000005,
          'q': [
            3.7,
            6.9,
            30.8,
            44.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'tencent-cloud-token-plan-standard',
      'name': 'Standard',
      'platform': '腾讯云',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 99,
      'currency': '¥',
      'feeCny': 99,
      'dm': 1,
      'models': [
        {
          'm': 'Hy4',
          't': '',
          'u': 0.3360375000000001,
          'q': [
            31.4,
            59.2,
            294.6,
            455.7
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[原厂直供] [峰]',
          'u': 0.1773100000000001,
          'q': [
            46.2,
            89.3,
            558.3,
            1046.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[原厂直供] [谷]',
          'u': 0.08865500000000005,
          'q': [
            92.4,
            178.7,
            1116.7,
            2093.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[标准路由] [谷]',
          'u': 0.02659650000000001,
          'q': [
            308.1,
            595.6,
            3722.3,
            6979.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[标准路由] [谷]',
          'u': 0.02659650000000001,
          'q': [
            308.1,
            595.6,
            3722.3,
            6979.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[标准路由] [峰]',
          'u': 0.05319300000000002,
          'q': [
            154,
            297.8,
            1861.1,
            3489.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[标准路由] [峰]',
          'u': 0.05319300000000002,
          'q': [
            154,
            297.8,
            1861.1,
            3489.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[原厂直供]',
          'u': 0.99,
          'q': [
            100,
            100,
            100,
            100
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[标准路由] [谷]',
          'u': 0.30321375000000017,
          'q': [
            29.6,
            56.8,
            326.5,
            564.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[标准路由] [峰]',
          'u': 0.30321375000000017,
          'q': [
            29.6,
            56.8,
            326.5,
            564.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.5434800000000001,
          'q': [
            45.8,
            75.5,
            182.2,
            208.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 1.0869600000000001,
          'q': [
            22.9,
            37.8,
            91.1,
            104.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.99,
          'q': [
            100,
            100,
            100,
            100
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.9714,
          'q': [
            30.2,
            48,
            101.9,
            113.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.10848300000000001,
          'q': [
            302.5,
            466.7,
            912.6,
            997.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.4341200000000003,
          'q': [
            17.4,
            28.7,
            69,
            78.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.0313000000000003,
          'q': [
            7.9,
            14.1,
            48.7,
            62.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.07865500000000004,
          'q': [
            92.7,
            180.9,
            1258.7,
            2676.5
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.047326400000000025,
          'q': [
            212.3,
            402.7,
            2091.9,
            3335.3
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.5785250000000002,
          'q': [
            18.6,
            29.5,
            62.7,
            69.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.14784750000000002,
          'q': [
            105.6,
            189.6,
            669.6,
            864
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.2185662500000003,
          'q': [
            13.2,
            23.6,
            81.2,
            103.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.6323250000000001,
          'q': [
            18.8,
            35,
            156.6,
            226.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 0.61045875,
          'q': [
            24.8,
            44.7,
            162.2,
            211.5
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 1.6522400000000004,
          'q': [
            18.5,
            29.1,
            59.9,
            66.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '[Highspeed]',
          'u': 1.2646500000000003,
          'q': [
            9.4,
            17.5,
            78.3,
            113.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'tencent-cloud-token-plan-pro',
      'name': 'Pro',
      'platform': '腾讯云',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 299,
      'currency': '¥',
      'feeCny': 299,
      'dm': 1,
      'models': [
        {
          'm': 'Hy4',
          't': '',
          'u': 0.3360375000000001,
          'q': [
            94.7,
            178.8,
            889.8,
            1376.3
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[原厂直供] [峰]',
          'u': 0.17731000000000008,
          'q': [
            139.6,
            269.8,
            1686.3,
            3161.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[原厂直供] [谷]',
          'u': 0.08865500000000004,
          'q': [
            279.1,
            539.6,
            3372.6,
            6323.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[标准路由] [谷]',
          'u': 0.026596500000000012,
          'q': [
            930.4,
            1798.7,
            11242.1,
            21078.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[标准路由] [谷]',
          'u': 0.026596500000000012,
          'q': [
            930.4,
            1798.7,
            11242.1,
            21078.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[标准路由] [峰]',
          'u': 0.053193000000000025,
          'q': [
            465.2,
            899.4,
            5621,
            10539.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[标准路由] [峰]',
          'u': 0.053193000000000025,
          'q': [
            465.2,
            899.4,
            5621,
            10539.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[原厂直供]',
          'u': 0.9343500000000001,
          'q': [
            320,
            320,
            320,
            320
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[标准路由] [谷]',
          'u': 0.30321375000000017,
          'q': [
            89.5,
            171.6,
            986.1,
            1705.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[标准路由] [峰]',
          'u': 0.30321375000000017,
          'q': [
            89.5,
            171.6,
            986.1,
            1705.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.5434800000000002,
          'q': [
            138.2,
            228.1,
            550.2,
            629.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 1.0869600000000004,
          'q': [
            69.1,
            114.1,
            275.1,
            314.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.9343500000000001,
          'q': [
            320,
            320,
            320,
            320
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.9714000000000002,
          'q': [
            91.2,
            144.8,
            307.8,
            342
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.10848300000000002,
          'q': [
            913.6,
            1409.6,
            2756.2,
            3012
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.43412,
          'q': [
            52.5,
            86.6,
            208.5,
            238.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.0313000000000003,
          'q': [
            23.8,
            42.6,
            147.2,
            188.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.07865500000000004,
          'q': [
            279.9,
            546.2,
            3801.4,
            8083.5
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.04732640000000002,
          'q': [
            641.1,
            1216.3,
            6317.8,
            10073.3
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.5785250000000002,
          'q': [
            56.1,
            89.1,
            189.4,
            210.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.14784750000000002,
          'q': [
            318.8,
            572.7,
            2022.4,
            2609.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.2185662500000003,
          'q': [
            39.9,
            71.4,
            245.4,
            313.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.6323250000000001,
          'q': [
            56.8,
            105.9,
            472.9,
            683.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 0.6104587500000002,
          'q': [
            74.9,
            135.1,
            489.8,
            638.9
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 1.6522400000000002,
          'q': [
            56,
            88,
            181,
            199.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '[Highspeed]',
          'u': 1.2646500000000003,
          'q': [
            28.4,
            52.9,
            236.4,
            341.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'tencent-cloud-token-plan-max',
      'name': 'Max',
      'platform': '腾讯云',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 599,
      'currency': '¥',
      'feeCny': 599,
      'dm': 1,
      'models': [
        {
          'm': 'Hy4',
          't': '',
          'u': 0.3360375000000001,
          'q': [
            189.7,
            358.2,
            1782.5,
            2757.2
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[原厂直供] [峰]',
          'u': 0.17731000000000008,
          'q': [
            279.6,
            540.5,
            3378.3,
            6334.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[原厂直供] [谷]',
          'u': 0.08865500000000004,
          'q': [
            559.2,
            1081,
            6756.5,
            12668.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[标准路由] [谷]',
          'u': 0.026596500000000012,
          'q': [
            1863.9,
            3603.5,
            22521.8,
            42228.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[标准路由] [谷]',
          'u': 0.026596500000000012,
          'q': [
            1863.9,
            3603.5,
            22521.8,
            42228.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '[标准路由] [峰]',
          'u': 0.053193000000000025,
          'q': [
            931.9,
            1801.7,
            11260.9,
            21114.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '[标准路由] [峰]',
          'u': 0.053193000000000025,
          'q': [
            931.9,
            1801.7,
            11260.9,
            21114.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[原厂直供]',
          'u': 0.9214999999999999,
          'q': [
            650,
            650,
            650,
            650
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[标准路由] [谷]',
          'u': 0.30321375000000017,
          'q': [
            179.3,
            343.8,
            1975.5,
            3416.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[标准路由] [峰]',
          'u': 0.30321375000000017,
          'q': [
            179.3,
            343.8,
            1975.5,
            3416.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.5434800000000001,
          'q': [
            276.9,
            457,
            1102.2,
            1260.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 1.0869600000000001,
          'q': [
            138.4,
            228.5,
            551.1,
            630.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.9214999999999999,
          'q': [
            650,
            650,
            650,
            650
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.9714,
          'q': [
            182.7,
            290.2,
            616.6,
            685.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.10848300000000002,
          'q': [
            1830.3,
            2823.9,
            5521.6,
            6034
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.43412,
          'q': [
            105.2,
            173.5,
            417.7,
            477.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.0313000000000003,
          'q': [
            47.7,
            85.4,
            294.9,
            377.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Flash',
          't': '',
          'u': 0.07865500000000004,
          'q': [
            560.7,
            1094.3,
            7615.5,
            16194
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.047326400000000025,
          'q': [
            1284.4,
            2436.7,
            12656.8,
            20180.3
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.5785250000000002,
          'q': [
            112.4,
            178.6,
            379.5,
            421.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.14784750000000002,
          'q': [
            638.7,
            1147.3,
            4051.5,
            5227.7
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.2185662500000003,
          'q': [
            80,
            143,
            491.6,
            627.5
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.6323250000000001,
          'q': [
            113.9,
            212.1,
            947.3,
            1369.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Step 5',
          't': '',
          'u': 0.61045875,
          'q': [
            150,
            270.7,
            981.2,
            1279.9
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 1.6522400000000004,
          'q': [
            112.2,
            176.2,
            362.5,
            400.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '[Highspeed]',
          'u': 1.2646500000000003,
          'q': [
            56.9,
            106,
            473.6,
            684.7
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'qoder-cn-pro',
      'name': 'Pro',
      'platform': 'Qoder 国内版',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 59,
      'currency': '¥',
      'feeCny': 59,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen-3.8-Max',
          't': '[峰]',
          'u': 1.3506699195000005,
          'q': [
            5.8,
            10.6,
            43.7,
            60.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '[谷]',
          'u': 0.5402679678000003,
          'q': [
            14.4,
            26.6,
            109.2,
            151
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.35498100037500013,
          'q': [
            15.1,
            28.9,
            166.2,
            287.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.07265365905000004,
          'q': [
            67.2,
            129.9,
            812.1,
            1522.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '[峰]',
          'u': 0.11157259162500004,
          'q': [
            69.3,
            127.7,
            528.8,
            733.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '[谷]',
          'u': 0.04462903665000001,
          'q': [
            173.2,
            319.2,
            1322,
            1834.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.9901800350000003,
          'q': [
            8.8,
            14,
            29.6,
            32.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.222257258325,
          'q': [
            88,
            135.8,
            265.5,
            290.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.13462500525000004,
          'q': [
            69.1,
            124.1,
            438.3,
            565.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 2.9045745135,
          'q': [
            3.3,
            5.9,
            20.3,
            25.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.8157573050000002,
          'q': [
            6.8,
            13,
            72.3,
            121.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 3.1837149300000003,
          'q': [
            5.5,
            8.7,
            18.5,
            20.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Step-5-Preview',
          't': '',
          'u': 1.4550894765000004,
          'q': [
            6.2,
            11.2,
            40.5,
            52.9
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': null
        }
      ]
    },
    {
      'slug': 'qoder-cn-pro-plus',
      'name': 'Pro+',
      'platform': 'Qoder 国内版',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 169,
      'currency': '¥',
      'feeCny': 169,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen-3.8-Max',
          't': '[峰]',
          'u': 1.2896226915000004,
          'q': [
            17.3,
            31.9,
            131,
            181.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '[谷]',
          'u': 0.5158490766000002,
          'q': [
            43.3,
            79.7,
            327.6,
            452.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.3389366613750001,
          'q': [
            45.3,
            86.8,
            498.6,
            862.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.06936987785000005,
          'q': [
            201.6,
            389.8,
            2436.2,
            4567.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '[峰]',
          'u': 0.10652976262500004,
          'q': [
            207.9,
            383.1,
            1586.4,
            2200.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '[谷]',
          'u': 0.04261190505000002,
          'q': [
            519.7,
            957.7,
            3966,
            5502.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.9002283950000003,
          'q': [
            26.4,
            41.9,
            88.9,
            98.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.212211732525,
          'q': [
            264,
            407.3,
            796.4,
            870.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.12854025925,
          'q': [
            207.3,
            372.3,
            1314.8,
            1696.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 2.7732943095,
          'q': [
            9.9,
            17.7,
            60.9,
            77.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.7788869183333336,
          'q': [
            20.5,
            39.1,
            217,
            364.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 3.0398182099999995,
          'q': [
            16.5,
            26.2,
            55.6,
            61.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Step-5-Preview',
          't': '',
          'u': 1.3893227205000005,
          'q': [
            18.6,
            33.6,
            121.6,
            158.7
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': null
        }
      ]
    },
    {
      'slug': 'qoder-cn-ultra',
      'name': 'Ultra',
      'platform': 'Qoder 国内版',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 559,
      'currency': '¥',
      'feeCny': 559,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen-3.8-Max',
          't': '[峰]',
          'u': 1.2797025169500005,
          'q': [
            57.7,
            106.2,
            436.8,
            603.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '[谷]',
          'u': 0.5118810067800003,
          'q': [
            144.2,
            265.5,
            1092.1,
            1509.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.33632945628750016,
          'q': [
            150.8,
            289.3,
            1662.1,
            2874.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.06883626340500004,
          'q': [
            672.1,
            1299.3,
            8120.7,
            15226.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '[峰]',
          'u': 0.10571030291250003,
          'q': [
            692.9,
            1277,
            5288,
            7336.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '[谷]',
          'u': 0.042284121165000015,
          'q': [
            1732.4,
            3192.4,
            13220.1,
            18341.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.8856112535000007,
          'q': [
            87.8,
            139.5,
            296.5,
            329.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.21057933458250003,
          'q': [
            879.9,
            1357.6,
            2654.6,
            2900.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.12755148802500002,
          'q': [
            690.8,
            1241.1,
            4382.5,
            5654.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 2.7519612763500003,
          'q': [
            33.1,
            59.1,
            203.1,
            259.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Qwen4-Max',
          't': '',
          'u': 0.7728954805000002,
          'q': [
            68.2,
            130.4,
            723.3,
            1213.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 3.016434993,
          'q': [
            54.9,
            87.2,
            185.3,
            205.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Step-5-Preview',
          't': '',
          'u': 1.3786356226500005,
          'q': [
            62,
            111.9,
            405.5,
            528.9
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': null
        }
      ]
    },
    {
      'slug': 'workbuddy-standard',
      'name': '标准版',
      'platform': 'WorkBuddy / CodeBuddy',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 70,
      'currency': '¥',
      'feeCny': 70,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.007134530295892,
          'q': [
            20.4,
            32.5,
            69.5,
            77.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.10904662882326703,
          'q': [
            221.1,
            337.6,
            641.9,
            697.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.020156714946491,
          'q': [
            20.4,
            32.4,
            68.6,
            76.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.25064941897257303,
          'q': [
            72.6,
            118.9,
            279.3,
            317.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.7335683714092254,
          'q': [
            6.6,
            11.8,
            40.4,
            51.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.053203167183998146,
          'q': [
            109.9,
            212.4,
            1315.7,
            2444.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.25759618533412726,
          'q': [
            24.6,
            47.2,
            271.7,
            470.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.1147587057537698,
          'q': [
            10.2,
            18.2,
            62.8,
            80.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.29045376348808755,
          'q': [
            22.3,
            42.7,
            241,
            410.7
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy4-Flash',
          't': '',
          'u': 0.026114786431899052,
          'q': [
            219.9,
            425.5,
            2680.5,
            5067.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.9976442282656387,
          'q': [
            20.5,
            32.6,
            70.2,
            78.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Space Bunny',
          't': '',
          'u': 0.07946646995001964,
          'q': [
            216.8,
            359.4,
            880.9,
            1011.3
          ],
          's': 'c',
          'w': null,
          'b': 'Space',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.09539852061881417,
          'q': [
            112.6,
            203.1,
            733.8,
            955.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 1.0255787894627237,
          'q': [
            20.7,
            32.6,
            68.3,
            75.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Step-5-Preview',
          't': '',
          'u': 0.39742589671369444,
          'q': [
            27,
            48.8,
            176.1,
            229.4
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.120416327279553,
          'q': [
            36.2,
            71.6,
            581.3,
            1585.2
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        }
      ]
    },
    {
      'slug': 'workbuddy-advanced',
      'name': '高级版',
      'platform': 'WorkBuddy / CodeBuddy',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 140,
      'currency': '¥',
      'feeCny': 140,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.8952306935963485,
          'q': [
            45.9,
            73,
            156.4,
            174
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.09693033673179291,
          'q': [
            497.6,
            759.7,
            1444.3,
            1570.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.9068059688413252,
          'q': [
            46,
            72.9,
            154.4,
            171.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.22279948353117598,
          'q': [
            163.4,
            267.6,
            628.4,
            713.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.5409496634748672,
          'q': [
            14.9,
            26.6,
            90.9,
            115.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.0472917041635539,
          'q': [
            247.3,
            477.8,
            2960.4,
            5501.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.22897438696366873,
          'q': [
            55.4,
            106.2,
            611.4,
            1059
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.9908966273366844,
          'q': [
            22.9,
            40.9,
            141.3,
            180.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.25818112310052227,
          'q': [
            50.2,
            96,
            542.3,
            924
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy4-Flash',
          't': '',
          'u': 0.023213143495021377,
          'q': [
            494.8,
            957.3,
            6031.1,
            11402.8
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.8867948695694565,
          'q': [
            46,
            73.4,
            157.9,
            175.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Space Bunny',
          't': '',
          'u': 0.07063686217779525,
          'q': [
            487.8,
            808.7,
            1982,
            2275.4
          ],
          's': 'c',
          'w': null,
          'b': 'Space',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.08479868499450147,
          'q': [
            253.3,
            456.9,
            1651,
            2150.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.9116255906335321,
          'q': [
            46.5,
            73.4,
            153.6,
            170.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Step-5-Preview',
          't': '',
          'u': 0.35326746374550616,
          'q': [
            60.8,
            109.7,
            396.3,
            516.1
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.10703673535960267,
          'q': [
            81.5,
            161,
            1308,
            3566.7
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        }
      ]
    },
    {
      'slug': 'workbuddy-flagship',
      'name': '旗舰版',
      'platform': 'WorkBuddy / CodeBuddy',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 700,
      'currency': '¥',
      'feeCny': 700,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 0.8057076242367136,
          'q': [
            254.8,
            405.8,
            868.8,
            966.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.08723730305861362,
          'q': [
            2764.4,
            4220.4,
            8024.1,
            8722.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.8161253719571926,
          'q': [
            255.4,
            405.2,
            857.7,
            952.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.2005195351780584,
          'q': [
            907.7,
            1486.7,
            3490.9,
            3966.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.3868546971273805,
          'q': [
            82.7,
            147.6,
            504.7,
            643
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.04256253374719851,
          'q': [
            1374.1,
            2654.4,
            16446.4,
            30561.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.20607694826730186,
          'q': [
            307.7,
            590.2,
            3396.8,
            5883.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 0.8918069646030158,
          'q': [
            127.1,
            227.3,
            784.9,
            1003.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Hy4',
          't': '',
          'u': 0.23236301079047003,
          'q': [
            278.6,
            533.4,
            3012.5,
            5133.1
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy4-Flash',
          't': '',
          'u': 0.020891829145519236,
          'q': [
            2749,
            5318.6,
            33505.9,
            63348.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 0.7981153826125109,
          'q': [
            255.8,
            407.8,
            877.1,
            977
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Space Bunny',
          't': '',
          'u': 0.06357317596001572,
          'q': [
            2710,
            4492.6,
            11010.9,
            12641.3
          ],
          's': 'c',
          'w': null,
          'b': 'Space',
          'p': null
        },
        {
          'm': 'MiniMax-M3.1-Flash',
          't': '',
          'u': 0.0763188164950513,
          'q': [
            1407.3,
            2538.2,
            9172,
            11947.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Kimi-K2.8-Preview',
          't': '',
          'u': 0.820463031570179,
          'q': [
            258.3,
            408,
            853.2,
            944.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Step-5-Preview',
          't': '',
          'u': 0.3179407173709556,
          'q': [
            338,
            609.5,
            2201.7,
            2867.4
          ],
          's': 'c',
          'w': null,
          'b': '阶跃星辰',
          'p': null
        },
        {
          'm': 'MiMo-V2.6-Pro',
          't': '',
          'u': 0.0963330618236424,
          'q': [
            453,
            894.4,
            7266.5,
            19814.8
          ],
          's': 'c',
          'w': null,
          'b': '小米 MiMo',
          'p': null
        }
      ]
    },
    {
      'slug': 'trae-intl-lite-2026',
      'name': 'Lite',
      'platform': 'TRAE 国际版',
      'status': 'restricted',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 8,
      'currency': '$',
      'feeCny': 54.4,
      'dm': 0,
      'models': [
        {
          'm': 'Doubao-Seed-2.1-Turbo',
          't': '',
          'u': 0.89692,
          'q': [
            15.5,
            25.4,
            60.7,
            69.2
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': [
            3.4,
            0.68,
            17
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[≤272K]',
          'u': 11.510700000000002,
          'q': [
            0.8,
            1.4,
            4.7,
            6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            340
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[>272K]',
          'u': 22.171400000000002,
          'q': [
            0.4,
            0.7,
            2.5,
            3.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            136,
            13.6,
            510
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[≤272K]',
          'u': 2.3021400000000005,
          'q': [
            3.8,
            6.8,
            23.6,
            30.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[>272K]',
          'u': 4.434280000000001,
          'q': [
            1.9,
            3.5,
            12.3,
            15.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            102
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.11510700000000003,
          'q': [
            76.5,
            136.8,
            472.6,
            604.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.221714,
          'q': [
            38.4,
            69.1,
            245.4,
            317.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[≤272K]',
          'u': 4.604280000000001,
          'q': [
            1.9,
            3.4,
            11.8,
            15.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            136
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[>272K]',
          'u': 8.868560000000002,
          'q': [
            1,
            1.7,
            6.1,
            7.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            5.44,
            204
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[≤272K]',
          'u': 2.37014,
          'q': [
            3.8,
            6.8,
            23,
            29.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[>272K]',
          'u': 4.5362800000000005,
          'q': [
            1.9,
            3.4,
            12,
            15.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.23701400000000003,
          'q': [
            38.1,
            67.9,
            229.5,
            291.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.45362800000000014,
          'q': [
            19.2,
            34.3,
            119.9,
            154.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '[≤272K]',
          'u': 5.92535,
          'q': [
            1.5,
            2.7,
            9.2,
            11.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '[>272K]',
          'u': 11.340700000000002,
          'q': [
            0.8,
            1.4,
            4.8,
            6.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            306
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '[≤272K]',
          'u': 2.962675,
          'q': [
            3,
            5.4,
            18.4,
            23.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            17,
            1.7,
            102
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '[>272K]',
          'u': 5.670350000000001,
          'q': [
            1.5,
            2.7,
            9.6,
            12.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            153
          ]
        },
        {
          'm': 'GPT-5.2',
          't': '',
          'u': 2.192872500000001,
          'q': [
            4.3,
            7.6,
            24.8,
            31
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            11.9,
            1.19,
            95.2
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 2.294422,
          'q': [
            5.6,
            9.3,
            23.7,
            27.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.4765508,
          'q': [
            17.5,
            31.6,
            114.2,
            148.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.992,
            0.2992,
            8.976
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 3.4532100000000003,
          'q': [
            2.5,
            4.6,
            15.8,
            20.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.6786480000000001,
          'q': [
            8.2,
            13.5,
            32.4,
            37
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.94775,
          'q': [
            12.8,
            21.7,
            57.4,
            67.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            4.08,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Gemini 3.1 Pro',
          't': '[≤200K]',
          'u': 2.37014,
          'q': [
            3.8,
            6.8,
            23,
            29.1
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'Gemini 3.1 Pro',
          't': '[>200K]',
          'u': 4.5362800000000005,
          'q': [
            1.9,
            3.4,
            12,
            15.4
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'Gemini-3-Flash-Preview',
          't': '',
          'u': 0.592535,
          'q': [
            15.2,
            27.1,
            91.8,
            116.5
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            3.4,
            0.34,
            20.4
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤200K]',
          'u': 1.0559040000000002,
          'q': [
            12.9,
            21.4,
            51.5,
            58.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>200K]',
          'u': 2.1118080000000004,
          'q': [
            6.5,
            10.7,
            25.8,
            29.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            8.16,
            1.632,
            32.64
          ]
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.5279520000000001,
          'q': [
            25.9,
            42.7,
            103,
            117.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[≤272K]',
          'u': 1.659370000000001,
          'q': [
            3.8,
            7.1,
            32.8,
            48.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            1.9,
            3.6,
            17.3,
            26.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[≤272K]',
          'u': 0.8296850000000004,
          'q': [
            7.6,
            14.1,
            65.6,
            96.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            6.8,
            0.34,
            34
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[>272K]',
          'u': 1.5573700000000006,
          'q': [
            3.8,
            7.1,
            34.9,
            53.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            47.6
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[谷]',
          'u': 0.16756050000000003,
          'q': [
            51.2,
            91.9,
            324.7,
            418.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[峰]',
          'u': 0.33512100000000006,
          'q': [
            25.6,
            46,
            162.3,
            209.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.204,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.2382754,
          'q': [
            35,
            63.2,
            228.3,
            297.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.496,
            0.1496,
            4.488
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.7148262000000002,
          'q': [
            11.7,
            21.1,
            76.1,
            99.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.4488,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 1.4296524000000004,
          'q': [
            5.8,
            10.5,
            38.1,
            49.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.8976,
            26.928
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[≤272K]',
          'u': 6.637480000000004,
          'q': [
            0.9,
            1.8,
            8.2,
            12.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[>272K]',
          'u': 12.594960000000004,
          'q': [
            0.5,
            0.9,
            4.3,
            6.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[≤272K]',
          'u': 1.659370000000001,
          'q': [
            3.8,
            7.1,
            32.8,
            48.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            1.9,
            3.6,
            17.3,
            26.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        }
      ]
    },
    {
      'slug': 'trae-intl-pro-2026',
      'name': 'Pro',
      'platform': 'TRAE 国际版',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 20,
      'currency': '$',
      'feeCny': 136,
      'dm': 0,
      'models': [
        {
          'm': 'Doubao-Seed-2.1-Turbo',
          't': '',
          'u': 0.89692,
          'q': [
            38.7,
            63.6,
            151.6,
            172.9
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': [
            3.4,
            0.68,
            17
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[≤272K]',
          'u': 11.510700000000002,
          'q': [
            1.9,
            3.4,
            11.8,
            15.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            340
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[>272K]',
          'u': 22.171400000000002,
          'q': [
            1,
            1.7,
            6.1,
            7.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            136,
            13.6,
            510
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[≤272K]',
          'u': 2.3021400000000005,
          'q': [
            9.6,
            17.1,
            59.1,
            75.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[>272K]',
          'u': 4.434280000000001,
          'q': [
            4.8,
            8.6,
            30.7,
            39.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            102
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.11510700000000003,
          'q': [
            191.1,
            342,
            1181.5,
            1511.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.22171400000000005,
          'q': [
            96.1,
            172.7,
            613.4,
            793.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[≤272K]',
          'u': 4.604280000000001,
          'q': [
            4.8,
            8.6,
            29.5,
            37.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            136
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[>272K]',
          'u': 8.868560000000002,
          'q': [
            2.4,
            4.3,
            15.3,
            19.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            5.44,
            204
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[≤272K]',
          'u': 2.3701400000000006,
          'q': [
            9.5,
            17,
            57.4,
            72.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[>272K]',
          'u': 4.5362800000000005,
          'q': [
            4.8,
            8.6,
            30,
            38.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.23701400000000006,
          'q': [
            95.2,
            169.6,
            573.8,
            728
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.45362800000000014,
          'q': [
            47.9,
            85.8,
            299.8,
            385.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '[≤272K]',
          'u': 5.92535,
          'q': [
            3.8,
            6.8,
            23,
            29.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '[>272K]',
          'u': 11.340700000000002,
          'q': [
            1.9,
            3.4,
            12,
            15.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            306
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '[≤272K]',
          'u': 2.962675,
          'q': [
            7.6,
            13.6,
            45.9,
            58.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            17,
            1.7,
            102
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '[>272K]',
          'u': 5.670350000000001,
          'q': [
            3.8,
            6.9,
            24,
            30.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            153
          ]
        },
        {
          'm': 'GPT-5.2',
          't': '',
          'u': 2.192872500000001,
          'q': [
            10.8,
            19.1,
            62,
            77.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            11.9,
            1.19,
            95.2
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 2.2944220000000004,
          'q': [
            13.9,
            23.3,
            59.3,
            68.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.4765508,
          'q': [
            43.8,
            79,
            285.4,
            371.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.992,
            0.2992,
            8.976
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 3.4532100000000003,
          'q': [
            6.4,
            11.4,
            39.4,
            50.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.6786480000000001,
          'q': [
            20.4,
            33.7,
            81,
            92.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.94775,
          'q': [
            32.1,
            54.3,
            143.5,
            168
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            4.08,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Gemini 3.1 Pro',
          't': '[≤200K]',
          'u': 2.3701400000000006,
          'q': [
            9.5,
            17,
            57.4,
            72.8
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'Gemini 3.1 Pro',
          't': '[>200K]',
          'u': 4.5362800000000005,
          'q': [
            4.8,
            8.6,
            30,
            38.5
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'Gemini-3-Flash-Preview',
          't': '',
          'u': 0.5925350000000001,
          'q': [
            38.1,
            67.9,
            229.5,
            291.2
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            3.4,
            0.34,
            20.4
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤200K]',
          'u': 1.055904,
          'q': [
            32.4,
            53.4,
            128.8,
            147.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>200K]',
          'u': 2.111808,
          'q': [
            16.2,
            26.7,
            64.4,
            73.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            8.16,
            1.632,
            32.64
          ]
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.527952,
          'q': [
            64.7,
            106.8,
            257.6,
            294.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[≤272K]',
          'u': 1.6593700000000007,
          'q': [
            9.4,
            17.7,
            82,
            121.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            4.7,
            8.9,
            43.2,
            65.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[≤272K]',
          'u': 0.8296850000000003,
          'q': [
            18.9,
            35.3,
            163.9,
            242.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            6.8,
            0.34,
            34
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[>272K]',
          'u': 1.5573700000000004,
          'q': [
            9.5,
            17.9,
            87.3,
            133.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            47.6
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[谷]',
          'u': 0.16756050000000003,
          'q': [
            127.9,
            229.8,
            811.6,
            1047.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[峰]',
          'u': 0.33512100000000006,
          'q': [
            64,
            114.9,
            405.8,
            523.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.204,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.2382754,
          'q': [
            87.6,
            158,
            570.8,
            743.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.496,
            0.1496,
            4.488
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.7148262000000003,
          'q': [
            29.2,
            52.7,
            190.3,
            247.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.4488,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 1.4296524000000006,
          'q': [
            14.6,
            26.3,
            95.1,
            123.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.8976,
            26.928
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[≤272K]',
          'u': 6.637480000000003,
          'q': [
            2.4,
            4.4,
            20.5,
            30.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[>272K]',
          'u': 12.594960000000004,
          'q': [
            1.2,
            2.2,
            10.8,
            16.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[≤272K]',
          'u': 1.6593700000000007,
          'q': [
            9.4,
            17.7,
            82,
            121.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            4.7,
            8.9,
            43.2,
            65.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        }
      ]
    },
    {
      'slug': 'trae-intl-pro-plus-2026',
      'name': 'Pro+',
      'platform': 'TRAE 国际版',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 60,
      'currency': '$',
      'feeCny': 408,
      'dm': 0,
      'models': [
        {
          'm': 'Doubao-Seed-2.1-Turbo',
          't': '',
          'u': 0.89692,
          'q': [
            116,
            190.8,
            454.9,
            518.7
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': [
            3.4,
            0.68,
            17
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[≤272K]',
          'u': 11.510700000000002,
          'q': [
            5.7,
            10.3,
            35.4,
            45.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            340
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[>272K]',
          'u': 22.1714,
          'q': [
            2.9,
            5.2,
            18.4,
            23.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            136,
            13.6,
            510
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[≤272K]',
          'u': 2.3021400000000005,
          'q': [
            28.7,
            51.3,
            177.2,
            226.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[>272K]',
          'u': 4.434280000000001,
          'q': [
            14.4,
            25.9,
            92,
            119
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            102
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.11510700000000003,
          'q': [
            573.4,
            1026,
            3544.5,
            4533.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.22171400000000005,
          'q': [
            288.2,
            518.2,
            1840.2,
            2379.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[≤272K]',
          'u': 4.604280000000001,
          'q': [
            14.3,
            25.7,
            88.6,
            113.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            136
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[>272K]',
          'u': 8.868560000000002,
          'q': [
            7.2,
            13,
            46,
            59.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            5.44,
            204
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[≤272K]',
          'u': 2.3701400000000006,
          'q': [
            28.6,
            50.9,
            172.1,
            218.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[>272K]',
          'u': 4.5362800000000005,
          'q': [
            14.4,
            25.8,
            89.9,
            115.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.23701400000000006,
          'q': [
            285.5,
            508.9,
            1721.4,
            2183.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.45362800000000014,
          'q': [
            143.6,
            257.5,
            899.4,
            1155.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '[≤272K]',
          'u': 5.925350000000002,
          'q': [
            11.4,
            20.4,
            68.9,
            87.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '[>272K]',
          'u': 11.340699999999998,
          'q': [
            5.7,
            10.3,
            36,
            46.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            306
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '[≤272K]',
          'u': 2.962675000000001,
          'q': [
            22.8,
            40.7,
            137.7,
            174.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            17,
            1.7,
            102
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '[>272K]',
          'u': 5.670349999999999,
          'q': [
            11.5,
            20.6,
            72,
            92.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            153
          ]
        },
        {
          'm': 'GPT-5.2',
          't': '',
          'u': 2.192872500000001,
          'q': [
            32.4,
            57.2,
            186.1,
            232.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            11.9,
            1.19,
            95.2
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 2.2944220000000004,
          'q': [
            41.7,
            69.9,
            177.8,
            206.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.4765508,
          'q': [
            131.4,
            237,
            856.2,
            1115.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.992,
            0.2992,
            8.976
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 3.4532100000000003,
          'q': [
            19.1,
            34.2,
            118.2,
            151.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.6786480000000001,
          'q': [
            61.3,
            101,
            243.1,
            277.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.94775,
          'q': [
            96.4,
            162.9,
            430.5,
            504.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            4.08,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Gemini 3.1 Pro',
          't': '[≤200K]',
          'u': 2.3701400000000006,
          'q': [
            28.6,
            50.9,
            172.1,
            218.4
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'Gemini 3.1 Pro',
          't': '[>200K]',
          'u': 4.5362800000000005,
          'q': [
            14.4,
            25.8,
            89.9,
            115.5
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'Gemini-3-Flash-Preview',
          't': '',
          'u': 0.5925350000000001,
          'q': [
            114.2,
            203.6,
            688.6,
            873.6
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            3.4,
            0.34,
            20.4
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤200K]',
          'u': 1.0559040000000002,
          'q': [
            97.1,
            160.2,
            386.4,
            441.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>200K]',
          'u': 2.1118080000000004,
          'q': [
            48.5,
            80.1,
            193.2,
            220.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            8.16,
            1.632,
            32.64
          ]
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.5279520000000001,
          'q': [
            194.2,
            320.4,
            772.8,
            883.7
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[≤272K]',
          'u': 1.659370000000001,
          'q': [
            28.3,
            53,
            245.9,
            363.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            14.2,
            26.8,
            129.6,
            196.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[≤272K]',
          'u': 0.8296850000000004,
          'q': [
            56.6,
            106,
            491.8,
            726.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            6.8,
            0.34,
            34
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[>272K]',
          'u': 1.5573700000000006,
          'q': [
            28.5,
            53.6,
            262,
            400.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            47.6
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[谷]',
          'u': 0.1675605,
          'q': [
            383.8,
            689.5,
            2434.9,
            3141.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[峰]',
          'u': 0.335121,
          'q': [
            191.9,
            344.8,
            1217.5,
            1570.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.204,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.2382754,
          'q': [
            262.8,
            473.9,
            1712.3,
            2230.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.496,
            0.1496,
            4.488
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.7148262000000002,
          'q': [
            87.6,
            158,
            570.8,
            743.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.4488,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 1.4296524000000004,
          'q': [
            43.8,
            79,
            285.4,
            371.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.8976,
            26.928
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[≤272K]',
          'u': 6.637480000000004,
          'q': [
            7.1,
            13.3,
            61.5,
            90.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[>272K]',
          'u': 12.594960000000004,
          'q': [
            3.6,
            6.7,
            32.4,
            49.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[≤272K]',
          'u': 1.659370000000001,
          'q': [
            28.3,
            53,
            245.9,
            363.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            14.2,
            26.8,
            129.6,
            196.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        }
      ]
    },
    {
      'slug': 'trae-intl-ultra-2026',
      'name': 'Ultra',
      'platform': 'TRAE 国际版',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 200,
      'currency': '$',
      'feeCny': 1360,
      'dm': 0,
      'models': [
        {
          'm': 'Doubao-Seed-2.1-Turbo',
          't': '',
          'u': 0.8969199999999999,
          'q': [
            386.5,
            635.9,
            1516.3,
            1729.1
          ],
          's': 'c',
          'w': null,
          'b': '豆包',
          'p': [
            3.4,
            0.68,
            17
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[≤272K]',
          'u': 11.510700000000002,
          'q': [
            19.1,
            34.2,
            118.2,
            151.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            340
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[>272K]',
          'u': 22.171400000000002,
          'q': [
            9.6,
            17.3,
            61.3,
            79.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            136,
            13.6,
            510
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[≤272K]',
          'u': 2.3021400000000005,
          'q': [
            95.6,
            171,
            590.8,
            755.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[>272K]',
          'u': 4.434280000000001,
          'q': [
            48,
            86.4,
            306.7,
            396.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            102
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.11510700000000003,
          'q': [
            1911.3,
            3420.2,
            11815.1,
            15112.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.22171400000000005,
          'q': [
            960.6,
            1727.3,
            6134,
            7933
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[≤272K]',
          'u': 4.604280000000001,
          'q': [
            47.8,
            85.5,
            295.4,
            377.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            136
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[>272K]',
          'u': 8.868560000000002,
          'q': [
            24,
            43.2,
            153.4,
            198.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            5.44,
            204
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[≤272K]',
          'u': 2.3701400000000006,
          'q': [
            95.2,
            169.6,
            573.8,
            728
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'GPT-5.6-Terra',
          't': '[>272K]',
          'u': 4.5362800000000005,
          'q': [
            47.9,
            85.8,
            299.8,
            385.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤272K]',
          'u': 0.2370140000000001,
          'q': [
            951.7,
            1696.5,
            5738.1,
            7279.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>272K]',
          'u': 0.45362800000000014,
          'q': [
            478.8,
            858.5,
            2998.1,
            3851.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '[≤272K]',
          'u': 5.925350000000001,
          'q': [
            38.1,
            67.9,
            229.5,
            291.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ]
        },
        {
          'm': 'GPT-5.5',
          't': '[>272K]',
          'u': 11.3407,
          'q': [
            19.2,
            34.3,
            119.9,
            154.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            306
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '[≤272K]',
          'u': 2.9626750000000004,
          'q': [
            76.1,
            135.7,
            459,
            582.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            17,
            1.7,
            102
          ]
        },
        {
          'm': 'GPT-5.4',
          't': '[>272K]',
          'u': 5.67035,
          'q': [
            38.3,
            68.7,
            239.8,
            308.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            153
          ]
        },
        {
          'm': 'GPT-5.2',
          't': '',
          'u': 2.192872500000001,
          'q': [
            107.9,
            190.8,
            620.2,
            775.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            11.9,
            1.19,
            95.2
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 2.2944220000000004,
          'q': [
            139.1,
            232.9,
            592.7,
            687.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[峰]',
          'u': 0.4765508,
          'q': [
            438,
            789.9,
            2853.8,
            3717.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.992,
            0.2992,
            8.976
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 3.4532100000000003,
          'q': [
            63.7,
            114,
            393.8,
            503.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.6786480000000001,
          'q': [
            204.2,
            336.7,
            810.2,
            925.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ]
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.9477500000000002,
          'q': [
            321.2,
            543.1,
            1435,
            1680.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            4.08,
            0.68,
            20.4
          ]
        },
        {
          'm': 'Gemini 3.1 Pro',
          't': '[≤200K]',
          'u': 2.3701400000000006,
          'q': [
            95.2,
            169.6,
            573.8,
            728
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            13.6,
            1.36,
            81.6
          ]
        },
        {
          'm': 'Gemini 3.1 Pro',
          't': '[>200K]',
          'u': 4.5362800000000005,
          'q': [
            47.9,
            85.8,
            299.8,
            385.1
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            2.72,
            122.4
          ]
        },
        {
          'm': 'Gemini-3-Flash-Preview',
          't': '',
          'u': 0.5925350000000001,
          'q': [
            380.7,
            678.6,
            2295.2,
            2911.9
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            3.4,
            0.34,
            20.4
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤200K]',
          'u': 1.0559040000000002,
          'q': [
            323.6,
            534,
            1288,
            1472.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            4.08,
            0.816,
            16.32
          ]
        },
        {
          'm': 'MiniMax-M3',
          't': '[>200K]',
          'u': 2.1118080000000004,
          'q': [
            161.8,
            267,
            644,
            736.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            8.16,
            1.632,
            32.64
          ]
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.5279520000000001,
          'q': [
            647.2,
            1068.1,
            2576,
            2945.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[≤272K]',
          'u': 1.6593700000000007,
          'q': [
            94.4,
            176.7,
            819.6,
            1211.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            47.4,
            89.2,
            431.9,
            656
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[≤272K]',
          'u': 0.8296850000000003,
          'q': [
            188.8,
            353.4,
            1639.2,
            2422.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            6.8,
            0.34,
            34
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[>272K]',
          'u': 1.5573700000000006,
          'q': [
            94.9,
            178.7,
            873.3,
            1334.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            47.6
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[谷]',
          'u': 0.16756050000000003,
          'q': [
            1279.4,
            2298.5,
            8116.5,
            10472.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.02,
            0.102,
            4.08
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '[峰]',
          'u': 0.33512100000000006,
          'q': [
            639.7,
            1149.2,
            4058.2,
            5236.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.204,
            8.16
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[谷]',
          'u': 0.2382754,
          'q': [
            875.9,
            1579.8,
            5707.7,
            7434.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1.496,
            0.1496,
            4.488
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[谷]',
          'u': 0.7148262000000003,
          'q': [
            292,
            526.6,
            1902.6,
            2478.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            4.488,
            0.4488,
            13.464
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[峰]',
          'u': 1.4296524000000006,
          'q': [
            146,
            263.3,
            951.3,
            1239.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.8976,
            26.928
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[≤272K]',
          'u': 6.637480000000003,
          'q': [
            23.6,
            44.2,
            204.9,
            302.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[>272K]',
          'u': 12.594960000000004,
          'q': [
            11.8,
            22.3,
            108,
            164
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[≤272K]',
          'u': 1.6593700000000007,
          'q': [
            94.4,
            176.7,
            819.6,
            1211.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[>272K]',
          'u': 3.148740000000001,
          'q': [
            47.4,
            89.2,
            431.9,
            656
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        }
      ]
    },
    {
      'slug': 'github-token-plan-pro',
      'name': 'Pro',
      'platform': 'GitHub',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 10,
      'currency': '$',
      'feeCny': 68,
      'dm': 0,
      'models': [
        {
          'm': 'GPT-5.3-Codex',
          't': '',
          'u': 1.4619150000000003,
          'q': [
            8.1,
            14.3,
            46.5,
            58.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            11.9,
            1.19,
            95.2
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤200K]',
          'u': 0.16928600000000002,
          'q': [
            66.6,
            118.8,
            401.7,
            509.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>200K]',
          'u': 0.3249720000000001,
          'q': [
            33.4,
            59.9,
            209.2,
            268.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.08237633333333336,
          'q': [
            133.5,
            239,
            825.5,
            1055.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.15908600000000006,
          'q': [
            66.9,
            120.4,
            427.4,
            552.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[≤100K]',
          'u': 0.08237633333333336,
          'q': [
            133.5,
            239,
            825.5,
            1055.8
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[>100K]',
          'u': 0.4118816666666667,
          'q': [
            26.7,
            47.8,
            165.1,
            211.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            3.4,
            0.34,
            17
          ]
        },
        {
          'm': 'Claude Sonnet 5',
          't': '',
          'u': 1.6475266666666668,
          'q': [
            6.7,
            11.9,
            41.3,
            52.8
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5.6',
          't': '',
          'u': 1.2190133333333337,
          'q': [
            6.4,
            12,
            55.8,
            82.4
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 1.2190133333333337,
          'q': [
            6.4,
            12,
            55.8,
            82.4
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'MAI-Code-1.1-Flash',
          't': '',
          'u': 0.15800933333333336,
          'q': [
            71.4,
            127.2,
            430.4,
            546
          ],
          's': 'c',
          'w': null,
          'b': 'Microsoft',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '[≤200K]',
          'u': 2.729633333333333,
          'q': [
            7.3,
            11.7,
            24.9,
            27.7
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '[>200K]',
          'u': 5.459266666666666,
          'q': [
            3.7,
            5.8,
            12.5,
            13.9
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[≤200K]',
          'u': 2.729633333333333,
          'q': [
            7.3,
            11.7,
            24.9,
            27.7
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[>200K]',
          'u': 5.459266666666666,
          'q': [
            3.7,
            5.8,
            12.5,
            13.9
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.3021400000000005,
          'q': [
            4.8,
            8.6,
            29.5,
            37.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.5347600000000001,
          'q': [
            7.2,
            12.8,
            44.3,
            56.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[≤272K]',
          'u': 0.6095066666666669,
          'q': [
            12.9,
            24.1,
            111.6,
            164.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            6.8,
            0.34,
            34
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[>272K]',
          'u': 1.1623466666666669,
          'q': [
            6.4,
            12.1,
            58.5,
            88.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            51
          ]
        },
        {
          'm': 'Gemini 4 Hydrogen',
          't': '',
          'u': 0.8296850000000001,
          'q': [
            9.4,
            17.7,
            82,
            121.1
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        },
        {
          'm': 'MAI Code 2',
          't': '',
          'u': 0.27656166666666676,
          'q': [
            28.3,
            53,
            245.9,
            363.4
          ],
          's': 'c',
          'w': null,
          'b': 'MAI',
          'p': [
            3.4,
            0.17,
            17
          ]
        },
        {
          'm': 'MAI Code 2 Flash',
          't': '',
          'u': 0.03836900000000001,
          'q': [
            286.7,
            513,
            1772.3,
            2266.8
          ],
          's': 'c',
          'w': null,
          'b': 'MAI',
          'p': [
            0.34,
            0.034,
            1.7
          ]
        }
      ]
    },
    {
      'slug': 'github-token-plan-pro-2',
      'name': 'Pro+',
      'platform': 'GitHub',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 39,
      'currency': '$',
      'feeCny': 265.2,
      'dm': 0,
      'models': [
        {
          'm': 'GPT-5.3-Codex',
          't': '',
          'u': 1.2217432500000005,
          'q': [
            37.8,
            66.8,
            217.1,
            271.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            11.9,
            1.19,
            95.2
          ]
        },
        {
          'm': 'GPT-5.4-nano',
          't': '',
          'u': 0.13299780000000003,
          'q': [
            332.7,
            592.6,
            1994,
            2524.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.5
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤200K]',
          'u': 0.1414747285714286,
          'q': [
            310.9,
            554.2,
            1874.5,
            2378.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>200K]',
          'u': 0.27158374285714293,
          'q': [
            156,
            279.6,
            976.5,
            1254.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[≤272K]',
          'u': 2.7537231428571434,
          'q': [
            15.6,
            27.9,
            96.3,
            123.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            136
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[>272K]',
          'u': 5.318017714285715,
          'q': [
            7.8,
            14,
            49.9,
            64.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            5.44,
            204
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[≤272K]',
          'u': 6.884307857142858,
          'q': [
            6.2,
            11.2,
            38.5,
            49.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            340
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[>272K]',
          'u': 13.295044285714289,
          'q': [
            3.1,
            5.6,
            19.9,
            25.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            136,
            13.6,
            510
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.06884307857142859,
          'q': [
            623.2,
            1115.1,
            3852.2,
            4927.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.13295044285714291,
          'q': [
            312.4,
            561.7,
            1994.7,
            2579.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[≤272K]',
          'u': 1.3768615714285717,
          'q': [
            31.2,
            55.8,
            192.6,
            246.4
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[>272K]',
          'u': 2.6590088571428576,
          'q': [
            15.6,
            28.1,
            99.7,
            129
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            102
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[≤272K]',
          'u': 1.0187468571428575,
          'q': [
            30,
            56.1,
            260.3,
            384.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[>272K]',
          'u': 1.9427794285714288,
          'q': [
            15,
            28.2,
            136.5,
            207.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[≤100K]',
          'u': 0.06884307857142859,
          'q': [
            623.2,
            1115.1,
            3852.2,
            4927.3
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[>100K]',
          'u': 0.3442153928571429,
          'q': [
            124.6,
            223,
            770.4,
            985.5
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            3.4,
            0.34,
            17
          ]
        },
        {
          'm': 'Claude Opus 5.6',
          't': '',
          'u': 2.037493714285715,
          'q': [
            15,
            28.1,
            130.2,
            192.4
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 2.037493714285715,
          'q': [
            15,
            28.1,
            130.2,
            192.4
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Claude Sonnet 5',
          't': '',
          'u': 1.3768615714285717,
          'q': [
            31.2,
            55.8,
            192.6,
            246.4
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5.6',
          't': '',
          'u': 1.0187468571428575,
          'q': [
            30,
            56.1,
            260.3,
            384.7
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 1.0187468571428575,
          'q': [
            30,
            56.1,
            260.3,
            384.7
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Fable 5.1',
          't': '',
          'u': 4.198447500000002,
          'q': [
            5.8,
            11.1,
            63.2,
            108.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            68,
            1.7,
            340
          ]
        },
        {
          'm': 'MAI-Code-1.1-Flash',
          't': '',
          'u': 0.13205065714285716,
          'q': [
            333.1,
            593.8,
            2008.3,
            2547.9
          ],
          's': 'c',
          'w': null,
          'b': 'Microsoft',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '[≤200K]',
          'u': 2.2811935714285716,
          'q': [
            34.2,
            54.5,
            116.3,
            129.3
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '[>200K]',
          'u': 4.562387142857143,
          'q': [
            17.1,
            27.2,
            58.1,
            64.6
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[≤200K]',
          'u': 2.2811935714285716,
          'q': [
            34.2,
            54.5,
            116.3,
            129.3
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[>200K]',
          'u': 4.562387142857143,
          'q': [
            17.1,
            27.2,
            58.1,
            64.6
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.9239312857142856,
          'q': [
            22.3,
            39.9,
            137.8,
            176.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.2826208571428575,
          'q': [
            33.4,
            59.9,
            206.8,
            264.5
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[≤272K]',
          'u': 0.5093734285714288,
          'q': [
            60,
            112.2,
            520.6,
            769.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            6.8,
            0.34,
            34
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[>272K]',
          'u': 0.9713897142857144,
          'q': [
            30,
            56.4,
            273,
            414.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            51
          ]
        },
        {
          'm': 'Gemini 4 Hydrogen',
          't': '',
          'u': 0.6933796071428574,
          'q': [
            44.1,
            82.5,
            382.5,
            565.3
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        },
        {
          'm': 'Gemini 4 Carbon',
          't': '',
          'u': 1.8490122857142868,
          'q': [
            16.5,
            30.9,
            143.4,
            212
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Claude Fable 5.2',
          't': '',
          'u': 3.3587580000000017,
          'q': [
            7.3,
            13.9,
            79,
            135.2
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            54.4,
            1.36,
            272
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[≤272K]',
          'u': 4.07498742857143,
          'q': [
            7.5,
            14,
            65.1,
            96.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[>272K]',
          'u': 7.771117714285715,
          'q': [
            3.7,
            7,
            34.1,
            51.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[≤272K]',
          'u': 1.0187468571428575,
          'q': [
            30,
            56.1,
            260.3,
            384.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[>272K]',
          'u': 1.9427794285714288,
          'q': [
            15,
            28.2,
            136.5,
            207.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'MAI Code 2',
          't': '',
          'u': 0.23112653571428585,
          'q': [
            132.2,
            247.4,
            1147.4,
            1695.9
          ],
          's': 'c',
          'w': null,
          'b': 'MAI',
          'p': [
            3.4,
            0.17,
            17
          ]
        },
        {
          'm': 'MAI Code 2 Flash',
          't': '',
          'u': 0.03206552142857143,
          'q': [
            1337.9,
            2394.1,
            8270.6,
            10578.6
          ],
          's': 'c',
          'w': null,
          'b': 'MAI',
          'p': [
            0.34,
            0.034,
            1.7
          ]
        },
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 1.3867592142857148,
          'q': [
            22,
            41.2,
            191.2,
            282.6
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ]
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[≤272K]',
          'u': 4.07498742857143,
          'q': [
            7.5,
            14,
            65.1,
            96.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[>272K]',
          'u': 7.771117714285715,
          'q': [
            3.7,
            7,
            34.1,
            51.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        }
      ]
    },
    {
      'slug': 'github-token-plan-max',
      'name': 'Max',
      'platform': 'GitHub',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 100,
      'currency': '$',
      'feeCny': 680,
      'dm': 0,
      'models': [
        {
          'm': 'GPT-5.3-Codex',
          't': '',
          'u': 1.0964362500000004,
          'q': [
            107.9,
            190.8,
            620.2,
            775.2
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            11.9,
            1.19,
            95.2
          ]
        },
        {
          'm': 'GPT-5.4-nano',
          't': '',
          'u': 0.11935700000000003,
          'q': [
            950.7,
            1693.1,
            5697.2,
            7213.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.5
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[≤200K]',
          'u': 0.1269645,
          'q': [
            888.3,
            1583.5,
            5355.8,
            6794.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'GPT-5.6-Luna',
          't': '[>200K]',
          'u': 0.24372900000000008,
          'q': [
            445.6,
            798.9,
            2790,
            3584
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            2.72,
            0.272,
            12.24
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[≤272K]',
          'u': 2.47129,
          'q': [
            44.5,
            79.7,
            275.2,
            351.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            136
          ]
        },
        {
          'm': 'GPT-5.6-Sol',
          't': '[>272K]',
          'u': 4.772580000000001,
          'q': [
            22.3,
            40.1,
            142.5,
            184.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            5.44,
            204
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[≤272K]',
          'u': 6.178225000000002,
          'q': [
            17.8,
            31.9,
            110.1,
            140.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            68,
            6.8,
            340
          ]
        },
        {
          'm': 'GPT-6-Astra',
          't': '[>272K]',
          'u': 11.931450000000002,
          'q': [
            8.9,
            16,
            57,
            73.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            136,
            13.6,
            510
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[≤272K]',
          'u': 0.06178225000000001,
          'q': [
            1780.4,
            3186.1,
            11006.4,
            14078
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'GPT-6-Luna',
          't': '[>272K]',
          'u': 0.11931450000000006,
          'q': [
            892.5,
            1604.9,
            5699.2,
            7370.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            5.1
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[≤272K]',
          'u': 1.235645,
          'q': [
            89,
            159.3,
            550.3,
            703.9
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6-Sol',
          't': '[>272K]',
          'u': 2.3862900000000007,
          'q': [
            44.6,
            80.2,
            285,
            368.5
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            102
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[≤272K]',
          'u': 0.9142600000000003,
          'q': [
            85.7,
            160.4,
            743.8,
            1099.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Sol',
          't': '[>272K]',
          'u': 1.7435200000000004,
          'q': [
            42.8,
            80.5,
            390,
            592.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[≤100K]',
          'u': 0.06178225000000001,
          'q': [
            1780.4,
            3186.1,
            11006.4,
            14078
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ]
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '[>100K]',
          'u': 0.30891125,
          'q': [
            356.1,
            637.2,
            2201.3,
            2815.6
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            3.4,
            0.34,
            17
          ]
        },
        {
          'm': 'Claude Opus 5.6',
          't': '',
          'u': 1.8285200000000006,
          'q': [
            42.8,
            80.2,
            371.9,
            549.6
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 1.8285200000000006,
          'q': [
            42.8,
            80.2,
            371.9,
            549.6
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Claude Sonnet 5',
          't': '',
          'u': 1.235645,
          'q': [
            89,
            159.3,
            550.3,
            703.9
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5.6',
          't': '',
          'u': 0.9142600000000003,
          'q': [
            85.7,
            160.4,
            743.8,
            1099.3
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 0.9142600000000003,
          'q': [
            85.7,
            160.4,
            743.8,
            1099.3
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'Claude Fable 5.1',
          't': '',
          'u': 3.767837500000002,
          'q': [
            16.6,
            31.8,
            180.5,
            309
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            68,
            1.7,
            340
          ]
        },
        {
          'm': 'MAI-Code-1.1-Flash',
          't': '',
          'u': 0.11850700000000006,
          'q': [
            951.7,
            1696.5,
            5738.1,
            7279.6
          ],
          's': 'c',
          'w': null,
          'b': 'Microsoft',
          'p': [
            1.36,
            0.136,
            8.16
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '[≤200K]',
          'u': 2.0472249999999996,
          'q': [
            97.8,
            155.6,
            332.2,
            369.4
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.5',
          't': '[>200K]',
          'u': 4.094449999999999,
          'q': [
            48.9,
            77.8,
            166.1,
            184.7
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[≤200K]',
          'u': 2.0472249999999996,
          'q': [
            97.8,
            155.6,
            332.2,
            369.4
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ]
        },
        {
          'm': 'Grok-4.7',
          't': '[>200K]',
          'u': 4.094449999999999,
          'q': [
            48.9,
            77.8,
            166.1,
            184.7
          ],
          's': 'c',
          'w': null,
          'b': 'Grok',
          'p': [
            27.2,
            6.8,
            81.6
          ]
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.7266050000000002,
          'q': [
            63.7,
            114,
            393.8,
            503.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ]
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.1510700000000003,
          'q': [
            95.6,
            171,
            590.8,
            755.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13.6,
            1.36,
            68
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[≤272K]',
          'u': 0.45713000000000015,
          'q': [
            171.4,
            320.7,
            1487.5,
            2198.6
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            6.8,
            0.34,
            34
          ]
        },
        {
          'm': 'GPT-6.1-Terra',
          't': '[>272K]',
          'u': 0.8717600000000002,
          'q': [
            85.6,
            161.1,
            780,
            1184.7
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            51
          ]
        },
        {
          'm': 'Gemini 4 Hydrogen',
          't': '',
          'u': 0.6222637500000001,
          'q': [
            125.9,
            235.6,
            1092.8,
            1615.1
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ]
        },
        {
          'm': 'Gemini 4 Carbon',
          't': '',
          'u': 1.6593700000000007,
          'q': [
            47.2,
            88.4,
            409.8,
            605.7
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            27.2,
            1.36,
            136
          ]
        },
        {
          'm': 'Claude Fable 5.2',
          't': '',
          'u': 3.014270000000001,
          'q': [
            20.7,
            39.7,
            225.6,
            386.3
          ],
          's': 'c',
          'w': null,
          'b': 'Claude',
          'p': [
            54.4,
            1.36,
            272
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[≤272K]',
          'u': 3.657040000000001,
          'q': [
            21.4,
            40.1,
            185.9,
            274.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.2-Astra',
          't': '[>272K]',
          'u': 6.974080000000002,
          'q': [
            10.7,
            20.1,
            97.5,
            148.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[≤272K]',
          'u': 0.9142600000000003,
          'q': [
            85.7,
            160.4,
            743.8,
            1099.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            13.6,
            0.68,
            68
          ]
        },
        {
          'm': 'GPT-6.2-Sol',
          't': '[>272K]',
          'u': 1.7435200000000004,
          'q': [
            42.8,
            80.5,
            390,
            592.3
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            27.2,
            1.36,
            102
          ]
        },
        {
          'm': 'MAI Code 2',
          't': '',
          'u': 0.20742125000000008,
          'q': [
            377.7,
            706.8,
            3278.4,
            4845.4
          ],
          's': 'c',
          'w': null,
          'b': 'MAI',
          'p': [
            3.4,
            0.17,
            17
          ]
        },
        {
          'm': 'MAI Code 2 Flash',
          't': '',
          'u': 0.028776750000000007,
          'q': [
            3822.5,
            6840.3,
            23630.2,
            30224.7
          ],
          's': 'c',
          'w': null,
          'b': 'MAI',
          'p': [
            0.34,
            0.034,
            1.7
          ]
        },
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 1.2445275000000002,
          'q': [
            62.9,
            117.8,
            546.4,
            807.6
          ],
          's': 'c',
          'w': null,
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ]
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[≤272K]',
          'u': 3.657040000000001,
          'q': [
            21.4,
            40.1,
            185.9,
            274.8
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ]
        },
        {
          'm': 'GPT-6.3-Astra',
          't': '[>272K]',
          'u': 6.974080000000002,
          'q': [
            10.7,
            20.1,
            97.5,
            148.1
          ],
          's': 'c',
          'w': null,
          'b': 'ChatGPT',
          'p': [
            108.8,
            5.44,
            408
          ]
        }
      ]
    },
    {
      'slug': 'iflytek-api',
      'name': '按量 API',
      'platform': '讯飞·星火',
      'status': 'open',
      'billing': 'payg',
      'origin': 'codingplan',
      'fee': null,
      'currency': '¥',
      'feeCny': null,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.08865500000000005,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1,
            0.02,
            4
          ]
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.08865500000000005,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            1,
            0.02,
            4
          ]
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 2.4285,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            8,
            2,
            28
          ]
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.6323250000000001,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': [
            5,
            0.3,
            20
          ]
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 2.2155750000000007,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            13,
            1.3,
            68
          ]
        },
        {
          'm': 'Spark-X2.6',
          't': '',
          'u': 0.13839500000000005,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': [
            0.9,
            0.08,
            3.6
          ]
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 2.4285,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            8,
            2,
            28
          ]
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.8663250000000005,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            9,
            0.3,
            27
          ]
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.2887750000000001,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': [
            3,
            0.1,
            9
          ]
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 1.6872000000000005,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.5,
            1.3,
            27
          ]
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 2.4285,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            8,
            2,
            28
          ]
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.6872000000000005,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': [
            6.5,
            1.3,
            27
          ]
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 2.0504000000000002,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            8,
            1.6,
            28
          ]
        },
        {
          'm': 'GLM-5',
          't': '',
          'u': 1.5428000000000002,
          'q': [
            null,
            null,
            null,
            null
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': [
            6,
            1.2,
            22
          ]
        }
      ]
    },
    {
      'slug': 'chaosuan-coding-plan-lite',
      'name': 'Lite',
      'platform': '超算',
      'status': 'restricted',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 20,
      'currency': '¥',
      'feeCny': 20,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.009259259259259259,
          'q': [
            null,
            null,
            2160,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Qwen-3-235B-A22B',
          't': '',
          'u': 0.009259259259259259,
          'q': [
            null,
            null,
            2160,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        }
      ]
    },
    {
      'slug': 'chaosuan-coding-plan-pro',
      'name': 'Pro',
      'platform': '超算',
      'status': 'restricted',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 100,
      'currency': '¥',
      'feeCny': 100,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.009259259259259259,
          'q': [
            null,
            null,
            10800,
            null
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Qwen-3-235B-A22B',
          't': '',
          'u': 0.009259259259259259,
          'q': [
            null,
            null,
            10800,
            null
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        }
      ]
    },
    {
      'slug': 'tencent-cloud-hy-lite',
      'name': 'Lite',
      'platform': '腾讯云 · Hy',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 28,
      'currency': '¥',
      'feeCny': 28,
      'dm': 1,
      'models': [
        {
          'm': 'Hy4',
          't': '',
          'u': 0.3360375000000001,
          'q': [
            8.9,
            16.7,
            83.3,
            128.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy3',
          't': '[固定版本202608]',
          'u': 0.3060625,
          'q': [
            27.3,
            43.2,
            91.5,
            101.6
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy3',
          't': '[默认路由]',
          'u': 0.8,
          'q': [
            35,
            35,
            35,
            35
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.047326400000000025,
          'q': [
            60,
            113.9,
            591.6,
            943.3
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        }
      ]
    },
    {
      'slug': 'tencent-cloud-hy-standard',
      'name': 'Standard',
      'platform': '腾讯云 · Hy',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 78,
      'currency': '¥',
      'feeCny': 78,
      'dm': 1,
      'models': [
        {
          'm': 'Hy4',
          't': '',
          'u': 0.3360375000000001,
          'q': [
            24.7,
            46.6,
            232.1,
            359
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy3',
          't': '[固定版本202608]',
          'u': 0.3060625,
          'q': [
            76,
            120.5,
            254.8,
            282.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy3',
          't': '[默认路由]',
          'u': 0.78,
          'q': [
            100,
            100,
            100,
            100
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.04732640000000002,
          'q': [
            167.2,
            317.3,
            1648.1,
            2627.8
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        }
      ]
    },
    {
      'slug': 'tencent-cloud-hy-pro',
      'name': 'Pro',
      'platform': '腾讯云 · Hy',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 238,
      'currency': '¥',
      'feeCny': 238,
      'dm': 1,
      'models': [
        {
          'm': 'Hy4',
          't': '',
          'u': 0.33603750000000016,
          'q': [
            75.4,
            142.3,
            708.3,
            1095.5
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy3',
          't': '[固定版本202608]',
          'u': 0.30606250000000007,
          'q': [
            231.8,
            367.5,
            777.6,
            863.2
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy3',
          't': '[默认路由]',
          'u': 0.74375,
          'q': [
            320,
            320,
            320,
            320
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.04732640000000002,
          'q': [
            510.3,
            968.2,
            5028.9,
            8018.2
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        }
      ]
    },
    {
      'slug': 'tencent-cloud-hy-max',
      'name': 'Max',
      'platform': '腾讯云 · Hy',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 468,
      'currency': '¥',
      'feeCny': 468,
      'dm': 1,
      'models': [
        {
          'm': 'Hy4',
          't': '',
          'u': 0.33603750000000016,
          'q': [
            148.2,
            279.8,
            1392.7,
            2154.2
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy3',
          't': '[固定版本202608]',
          'u': 0.30606250000000007,
          'q': [
            455.7,
            722.7,
            1529.1,
            1697.4
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy3',
          't': '[默认路由]',
          'u': 0.72,
          'q': [
            650,
            650,
            650,
            650
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        },
        {
          'm': 'Hy4.1-Flash',
          't': '',
          'u': 0.04732640000000002,
          'q': [
            1003.5,
            1903.8,
            9888.8,
            15766.9
          ],
          's': 'c',
          'w': null,
          'b': '腾讯混元',
          'p': null
        }
      ]
    },
    {
      'slug': 'ctyun-token-3000',
      'name': '3000积分',
      'platform': '天翼云 · 积分制',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 29,
      'currency': '¥',
      'feeCny': 29,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 1.3858746412165515,
          'q': [
            3.2,
            5.8,
            20.9,
            27.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.46191902063035045,
          'q': [
            9.6,
            17.4,
            62.8,
            81.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 2.3476041549953317,
          'q': [
            3.7,
            5.8,
            12.4,
            13.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[≤32K]',
          'u': 1.5923112588543398,
          'q': [
            4.9,
            7.9,
            18.2,
            20.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[32K<输入≤200K]',
          'u': 2.3476041549953317,
          'q': [
            3.7,
            5.8,
            12.4,
            13.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.631231953990024,
          'q': [
            4.5,
            7.4,
            17.8,
            20.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.5253705514125012,
          'q': [
            13.9,
            22.9,
            55.2,
            63.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 1.0507411028250024,
          'q': [
            6.9,
            11.4,
            27.6,
            31.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'ctyun-token-10000',
      'name': '10000积分',
      'platform': '天翼云 · 积分制',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 89,
      'currency': '¥',
      'feeCny': 89,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 1.2759604455338596,
          'q': [
            10.7,
            19.3,
            69.8,
            90.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.42528406382173645,
          'q': [
            32.1,
            57.9,
            209.3,
            272.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 2.1614148599439775,
          'q': [
            12.2,
            19.4,
            41.2,
            45.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[≤32K]',
          'u': 1.4660245038417543,
          'q': [
            16.2,
            26.4,
            60.7,
            68.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[32K<输入≤200K]',
          'u': 2.1614148599439775,
          'q': [
            12.2,
            19.4,
            41.2,
            45.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.501858385225298,
          'q': [
            14.9,
            24.6,
            59.3,
            67.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.4837032318177165,
          'q': [
            46.2,
            76.3,
            184,
            210.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.967406463635433,
          'q': [
            23.1,
            38.1,
            92,
            105.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'ctyun-token-25000',
      'name': '25000积分',
      'platform': '天翼云 · 积分制',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 199,
      'currency': '¥',
      'feeCny': 199,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 1.1411960838707325,
          'q': [
            26.8,
            48.3,
            174.4,
            227.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.38036642112595753,
          'q': [
            80.3,
            144.8,
            523.2,
            681.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.9331305938375352,
          'q': [
            30.5,
            48.4,
            102.9,
            114.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[≤32K]',
          'u': 1.3111859607393668,
          'q': [
            40.5,
            66,
            151.8,
            171.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[32K<输入≤200K]',
          'u': 1.9331305938375352,
          'q': [
            30.5,
            48.4,
            102.9,
            114.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.3432351400441993,
          'q': [
            37.3,
            61.5,
            148.1,
            169.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.4326154747493285,
          'q': [
            115.6,
            190.7,
            460,
            526
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.865230949498657,
          'q': [
            57.8,
            95.4,
            230,
            263
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'ctyun-token-50000',
      'name': '50000积分',
      'platform': '天翼云 · 积分制',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 399,
      'currency': '¥',
      'feeCny': 399,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 1.1440634107146288,
          'q': [
            53.5,
            96.5,
            348.8,
            454.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.3813221156513996,
          'q': [
            160.6,
            289.6,
            1046.4,
            1362.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.9379877058823531,
          'q': [
            61,
            96.9,
            205.9,
            228.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[≤32K]',
          'u': 1.3144803978266515,
          'q': [
            81,
            131.9,
            303.5,
            343.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[32K<输入≤200K]',
          'u': 1.9379877058823531,
          'q': [
            61,
            96.9,
            205.9,
            228.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.346610102707627,
          'q': [
            74.6,
            123.1,
            296.3,
            338.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.4337024483039751,
          'q': [
            231.1,
            381.5,
            920,
            1052
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.8674048966079502,
          'q': [
            115.6,
            190.7,
            460,
            526
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'ctyun-token-100000',
      'name': '100000积分',
      'platform': '天翼云 · 积分制',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 699,
      'currency': '¥',
      'feeCny': 699,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 1.0021307319417614,
          'q': [
            107,
            193.1,
            697.5,
            908.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.33401523664201543,
          'q': [
            321.1,
            579.2,
            2092.7,
            2725.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.6975606596638657,
          'q': [
            122,
            193.8,
            411.8,
            457.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[≤32K]',
          'u': 1.1514057620060518,
          'q': [
            162,
            263.8,
            607.1,
            686.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[32K<输入≤200K]',
          'u': 1.6975606596638657,
          'q': [
            122,
            193.8,
            411.8,
            457.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 1.179549450867959,
          'q': [
            149.2,
            246.1,
            592.6,
            677.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤512K]',
          'u': 0.3798972573489706,
          'q': [
            462.3,
            762.9,
            1840,
            2104
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>512K]',
          'u': 0.7597945146979412,
          'q': [
            231.1,
            381.5,
            920,
            1052
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'jd-cloud-token-lite',
      'name': 'Lite',
      'platform': '京东云 · Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 69,
      'currency': '¥',
      'feeCny': 69,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.1',
          't': '[≤32K]',
          'u': 0.804,
          'q': [
            85.8,
            85.8,
            85.8,
            85.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            43.1,
            43.1,
            43.1,
            43.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            21.6,
            21.6,
            21.6,
            21.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[≤32K]',
          'u': 0.804,
          'q': [
            85.8,
            85.8,
            85.8,
            85.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            43.1,
            43.1,
            43.1,
            43.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            21.6,
            21.6,
            21.6,
            21.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[≤32K]',
          'u': 0.603,
          'q': [
            114.4,
            114.4,
            114.4,
            114.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[32K<输入≤64K]',
          'u': 1.2,
          'q': [
            57.5,
            57.5,
            57.5,
            57.5
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[>64K]',
          'u': 2.3939999999999997,
          'q': [
            28.8,
            28.8,
            28.8,
            28.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤32K]',
          'u': 0.402,
          'q': [
            171.6,
            171.6,
            171.6,
            171.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[32K<输入≤64K]',
          'u': 0.8,
          'q': [
            86.3,
            86.3,
            86.3,
            86.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>64K]',
          'u': 1.596,
          'q': [
            43.2,
            43.2,
            43.2,
            43.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[≤32K]',
          'u': 0.1005,
          'q': [
            686.6,
            686.6,
            686.6,
            686.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[32K<输入≤64K]',
          'u': 0.2,
          'q': [
            345,
            345,
            345,
            345
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[>64K]',
          'u': 0.399,
          'q': [
            172.9,
            172.9,
            172.9,
            172.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[≤32K]',
          'u': 0.804,
          'q': [
            85.8,
            85.8,
            85.8,
            85.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            43.1,
            43.1,
            43.1,
            43.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            21.6,
            21.6,
            21.6,
            21.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[≤32K]',
          'u': 0.24239999999999998,
          'q': [
            284.7,
            284.7,
            284.7,
            284.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[32K<输入≤64K]',
          'u': 0.4812,
          'q': [
            143.4,
            143.4,
            143.4,
            143.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[>64K]',
          'u': 0.9588,
          'q': [
            72,
            72,
            72,
            72
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[≤32K]',
          'u': 0.48479999999999995,
          'q': [
            142.3,
            142.3,
            142.3,
            142.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[32K<输入≤64K]',
          'u': 0.9624,
          'q': [
            71.7,
            71.7,
            71.7,
            71.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[>64K]',
          'u': 1.9176,
          'q': [
            36,
            36,
            36,
            36
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        }
      ]
    },
    {
      'slug': 'jd-cloud-token-standard',
      'name': 'Standard',
      'platform': '京东云 · Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 199,
      'currency': '¥',
      'feeCny': 199,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.1',
          't': '[≤32K]',
          'u': 0.804,
          'q': [
            247.5,
            247.5,
            247.5,
            247.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            124.4,
            124.4,
            124.4,
            124.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            62.3,
            62.3,
            62.3,
            62.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[≤32K]',
          'u': 0.804,
          'q': [
            247.5,
            247.5,
            247.5,
            247.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            124.4,
            124.4,
            124.4,
            124.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            62.3,
            62.3,
            62.3,
            62.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[≤32K]',
          'u': 0.603,
          'q': [
            330,
            330,
            330,
            330
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[32K<输入≤64K]',
          'u': 1.2,
          'q': [
            165.8,
            165.8,
            165.8,
            165.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[>64K]',
          'u': 2.3939999999999997,
          'q': [
            83.1,
            83.1,
            83.1,
            83.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤32K]',
          'u': 0.402,
          'q': [
            495,
            495,
            495,
            495
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[32K<输入≤64K]',
          'u': 0.8,
          'q': [
            248.8,
            248.8,
            248.8,
            248.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>64K]',
          'u': 1.596,
          'q': [
            124.7,
            124.7,
            124.7,
            124.7
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[≤32K]',
          'u': 0.1005,
          'q': [
            1980.1,
            1980.1,
            1980.1,
            1980.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[32K<输入≤64K]',
          'u': 0.2,
          'q': [
            995,
            995,
            995,
            995
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[>64K]',
          'u': 0.399,
          'q': [
            498.7,
            498.7,
            498.7,
            498.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[≤32K]',
          'u': 0.804,
          'q': [
            247.5,
            247.5,
            247.5,
            247.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            124.4,
            124.4,
            124.4,
            124.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            62.3,
            62.3,
            62.3,
            62.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[≤32K]',
          'u': 0.24239999999999998,
          'q': [
            821,
            821,
            821,
            821
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[32K<输入≤64K]',
          'u': 0.48119999999999996,
          'q': [
            413.5,
            413.5,
            413.5,
            413.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[>64K]',
          'u': 0.9587999999999999,
          'q': [
            207.6,
            207.6,
            207.6,
            207.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[≤32K]',
          'u': 0.48479999999999995,
          'q': [
            410.5,
            410.5,
            410.5,
            410.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[32K<输入≤64K]',
          'u': 0.9623999999999999,
          'q': [
            206.8,
            206.8,
            206.8,
            206.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[>64K]',
          'u': 1.9175999999999997,
          'q': [
            103.8,
            103.8,
            103.8,
            103.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        }
      ]
    },
    {
      'slug': 'jd-cloud-token-pro',
      'name': 'Pro',
      'platform': '京东云 · Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 599,
      'currency': '¥',
      'feeCny': 599,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.1',
          't': '[≤32K]',
          'u': 0.8039999999999999,
          'q': [
            745,
            745,
            745,
            745
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            374.4,
            374.4,
            374.4,
            374.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            187.7,
            187.7,
            187.7,
            187.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[≤32K]',
          'u': 0.8039999999999999,
          'q': [
            745,
            745,
            745,
            745
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            374.4,
            374.4,
            374.4,
            374.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            187.7,
            187.7,
            187.7,
            187.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[≤32K]',
          'u': 0.603,
          'q': [
            993.4,
            993.4,
            993.4,
            993.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[32K<输入≤64K]',
          'u': 1.2,
          'q': [
            499.2,
            499.2,
            499.2,
            499.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[>64K]',
          'u': 2.3939999999999997,
          'q': [
            250.2,
            250.2,
            250.2,
            250.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤32K]',
          'u': 0.40199999999999997,
          'q': [
            1490,
            1490,
            1490,
            1490
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[32K<输入≤64K]',
          'u': 0.8,
          'q': [
            748.8,
            748.8,
            748.8,
            748.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>64K]',
          'u': 1.596,
          'q': [
            375.3,
            375.3,
            375.3,
            375.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[≤32K]',
          'u': 0.10049999999999999,
          'q': [
            5960.2,
            5960.2,
            5960.2,
            5960.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[32K<输入≤64K]',
          'u': 0.2,
          'q': [
            2995,
            2995,
            2995,
            2995
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[>64K]',
          'u': 0.399,
          'q': [
            1501.3,
            1501.3,
            1501.3,
            1501.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[≤32K]',
          'u': 0.8039999999999999,
          'q': [
            745,
            745,
            745,
            745
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            374.4,
            374.4,
            374.4,
            374.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            187.7,
            187.7,
            187.7,
            187.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[≤32K]',
          'u': 0.2424,
          'q': [
            2471.1,
            2471.1,
            2471.1,
            2471.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[32K<输入≤64K]',
          'u': 0.48119999999999996,
          'q': [
            1244.8,
            1244.8,
            1244.8,
            1244.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[>64K]',
          'u': 0.9588,
          'q': [
            624.7,
            624.7,
            624.7,
            624.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[≤32K]',
          'u': 0.4848,
          'q': [
            1235.6,
            1235.6,
            1235.6,
            1235.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[32K<输入≤64K]',
          'u': 0.9623999999999999,
          'q': [
            622.4,
            622.4,
            622.4,
            622.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[>64K]',
          'u': 1.9176,
          'q': [
            312.4,
            312.4,
            312.4,
            312.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        }
      ]
    },
    {
      'slug': 'jd-cloud-token-max',
      'name': 'Max',
      'platform': '京东云 · Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 999,
      'currency': '¥',
      'feeCny': 999,
      'dm': 1,
      'models': [
        {
          'm': 'GLM-5.1',
          't': '[≤32K]',
          'u': 0.8039999999999999,
          'q': [
            1242.5,
            1242.5,
            1242.5,
            1242.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            624.4,
            624.4,
            624.4,
            624.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            313,
            313,
            313,
            313
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[≤32K]',
          'u': 0.8039999999999999,
          'q': [
            1242.5,
            1242.5,
            1242.5,
            1242.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            624.4,
            624.4,
            624.4,
            624.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            313,
            313,
            313,
            313
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[≤32K]',
          'u': 0.6030000000000001,
          'q': [
            1656.7,
            1656.7,
            1656.7,
            1656.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[32K<输入≤64K]',
          'u': 1.1999999999999997,
          'q': [
            832.5,
            832.5,
            832.5,
            832.5
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[>64K]',
          'u': 2.3939999999999997,
          'q': [
            417.3,
            417.3,
            417.3,
            417.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[≤32K]',
          'u': 0.40199999999999997,
          'q': [
            2485.1,
            2485.1,
            2485.1,
            2485.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[32K<输入≤64K]',
          'u': 0.8,
          'q': [
            1248.8,
            1248.8,
            1248.8,
            1248.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '[>64K]',
          'u': 1.596,
          'q': [
            625.9,
            625.9,
            625.9,
            625.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[≤32K]',
          'u': 0.10049999999999999,
          'q': [
            9940.3,
            9940.3,
            9940.3,
            9940.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[32K<输入≤64K]',
          'u': 0.2,
          'q': [
            4995,
            4995,
            4995,
            4995
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Preview',
          't': '[>64K]',
          'u': 0.399,
          'q': [
            2503.8,
            2503.8,
            2503.8,
            2503.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[≤32K]',
          'u': 0.8039999999999999,
          'q': [
            1242.5,
            1242.5,
            1242.5,
            1242.5
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[32K<输入≤64K]',
          'u': 1.6,
          'q': [
            624.4,
            624.4,
            624.4,
            624.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-Preview',
          't': '[>64K]',
          'u': 3.192,
          'q': [
            313,
            313,
            313,
            313
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[≤32K]',
          'u': 0.24239999999999998,
          'q': [
            4121.3,
            4121.3,
            4121.3,
            4121.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[32K<输入≤64K]',
          'u': 0.4812,
          'q': [
            2076.1,
            2076.1,
            2076.1,
            2076.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '[>64K]',
          'u': 0.9588,
          'q': [
            1041.9,
            1041.9,
            1041.9,
            1041.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[≤32K]',
          'u': 0.48479999999999995,
          'q': [
            2060.6,
            2060.6,
            2060.6,
            2060.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[32K<输入≤64K]',
          'u': 0.9624,
          'q': [
            1038,
            1038,
            1038,
            1038
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '[>64K]',
          'u': 1.9176,
          'q': [
            521,
            521,
            521,
            521
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        }
      ]
    },
    {
      'slug': 'chaosuan-token-basic',
      'name': '基础版',
      'platform': '超算 · Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 30,
      'currency': '¥',
      'feeCny': 30,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.07584750000000004,
          'q': [
            32.7,
            63.2,
            395.5,
            742.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.12388437500000003,
          'q': [
            22,
            42.2,
            242.2,
            418.4
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.37120787500000013,
          'q': [
            7.3,
            14.1,
            80.8,
            139.8
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.8864178750000005,
          'q': [
            2.6,
            4.6,
            15.9,
            20.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 0.5297838750000002,
          'q': [
            6.8,
            12.7,
            56.6,
            81.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.34147325000000006,
          'q': [
            11,
            20.5,
            87.9,
            124.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.5297838750000002,
          'q': [
            6.8,
            12.7,
            56.6,
            81.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.414986,
          'q': [
            3.8,
            6.6,
            21.2,
            26.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '',
          'u': 0.09904600000000002,
          'q': [
            56.4,
            98.6,
            302.9,
            371.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.2488860000000002,
          'q': [
            7.1,
            11.3,
            24,
            26.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.120425,
          'q': [
            85.6,
            130.7,
            249.1,
            270.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.936764,
          'q': [
            9.5,
            15.1,
            32,
            35.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5',
          't': '',
          'u': 0.6053035000000002,
          'q': [
            6.6,
            12.1,
            49.6,
            68.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 0.7242232500000003,
          'q': [
            4.9,
            9.1,
            41.4,
            60.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '',
          'u': 0.23094537500000006,
          'q': [
            15.9,
            29.5,
            129.9,
            186.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.23094537500000006,
          'q': [
            15.9,
            29.5,
            129.9,
            186.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.16066925000000004,
          'q': [
            22.6,
            42.1,
            186.7,
            268.7
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.07584750000000004,
          'q': [
            32.7,
            63.2,
            395.5,
            742.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.7668110000000004,
          'q': [
            2.8,
            4.9,
            17,
            21.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.07584750000000004,
          'q': [
            32.7,
            63.2,
            395.5,
            742.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.7691971250000003,
          'q': [
            5,
            8,
            17,
            18.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.5418478750000001,
          'q': [
            6.7,
            12.4,
            55.4,
            80
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'chaosuan-token-standard',
      'name': '标准版',
      'platform': '超算 · Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 130,
      'currency': '¥',
      'feeCny': 130,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.08216812500000005,
          'q': [
            130.7,
            252.7,
            1582.1,
            2971.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.1342080729166667,
          'q': [
            88,
            168.8,
            968.6,
            1673.7
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.40214186458333345,
          'q': [
            29.3,
            56.3,
            323.3,
            559.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 2.043619364583334,
          'q': [
            10.3,
            18.4,
            63.6,
            81.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 0.5739325312500002,
          'q': [
            27.2,
            50.7,
            226.5,
            327.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.3699293541666668,
          'q': [
            44.2,
            81.8,
            351.4,
            497
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.5739325312500002,
          'q': [
            27.2,
            50.7,
            226.5,
            327.3
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.5329015,
          'q': [
            15.1,
            26.5,
            84.8,
            105.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '',
          'u': 0.10729983333333336,
          'q': [
            225.6,
            394.6,
            1211.6,
            1484.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.3529598333333335,
          'q': [
            28.5,
            45.2,
            96.1,
            106.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.1304604166666667,
          'q': [
            342.3,
            523,
            996.5,
            1083.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 1.0148276666666667,
          'q': [
            38,
            60.3,
            128.1,
            142.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5',
          't': '',
          'u': 0.6557454583333335,
          'q': [
            26.2,
            48.3,
            198.2,
            273.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 0.7845751875000003,
          'q': [
            19.6,
            36.6,
            165.7,
            241.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '',
          'u': 0.2501908229166667,
          'q': [
            63.4,
            117.9,
            519.6,
            745.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.2501908229166667,
          'q': [
            63.4,
            117.9,
            519.6,
            745.5
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.1740583541666667,
          'q': [
            90.5,
            168.5,
            746.9,
            1074.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.08216812500000005,
          'q': [
            130.7,
            252.7,
            1582.1,
            2971.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.9140452500000005,
          'q': [
            11.1,
            19.8,
            67.9,
            86.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.08216812500000005,
          'q': [
            130.7,
            252.7,
            1582.1,
            2971.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.9166302187500002,
          'q': [
            20.1,
            31.9,
            67.8,
            75.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.5870018645833334,
          'q': [
            26.6,
            49.6,
            221.5,
            320.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'chaosuan-token-advanced',
      'name': '高级版',
      'platform': '超算 · Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 310,
      'currency': '¥',
      'feeCny': 310,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.07837575000000004,
          'q': [
            326.7,
            631.8,
            3955.3,
            7429.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.12801385416666672,
          'q': [
            220.1,
            422,
            2421.6,
            4184.2
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.3835814708333335,
          'q': [
            73.3,
            140.6,
            808.2,
            1398
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.9492984708333336,
          'q': [
            25.7,
            46,
            159,
            203.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 0.5474433375000003,
          'q': [
            68.1,
            126.8,
            566.3,
            818.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.35285569166666675,
          'q': [
            110.4,
            204.5,
            878.5,
            1242.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.5474433375000003,
          'q': [
            68.1,
            126.8,
            566.3,
            818.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.4621522000000002,
          'q': [
            37.6,
            66.4,
            212,
            263.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '',
          'u': 0.10234753333333335,
          'q': [
            563.9,
            986.4,
            3028.9,
            3712.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.2905155333333334,
          'q': [
            71.2,
            113,
            240.2,
            266.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.12443916666666668,
          'q': [
            855.7,
            1307.4,
            2491.2,
            2709.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.9679894666666669,
          'q': [
            94.9,
            150.7,
            320.3,
            355.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5',
          't': '',
          'u': 0.6254802833333336,
          'q': [
            65.6,
            120.7,
            495.6,
            684.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 0.7483640250000003,
          'q': [
            49,
            91.4,
            414.2,
            603.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '',
          'u': 0.23864355416666674,
          'q': [
            158.5,
            294.7,
            1299,
            1863.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.23864355416666674,
          'q': [
            158.5,
            294.7,
            1299,
            1863.6
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.1660248916666667,
          'q': [
            226.4,
            421.2,
            1867.2,
            2687.3
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.07837575000000004,
          'q': [
            326.7,
            631.8,
            3955.3,
            7429.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.8257047000000004,
          'q': [
            27.6,
            49.4,
            169.8,
            216.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.07837575000000004,
          'q': [
            326.7,
            631.8,
            3955.3,
            7429.1
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.8281703625,
          'q': [
            50.2,
            79.8,
            169.6,
            188.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.5599094708333334,
          'q': [
            66.5,
            123.9,
            553.7,
            800.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'chaosuan-token-flagship',
      'name': '旗舰版',
      'platform': '超算 · Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 899,
      'currency': '¥',
      'feeCny': 899,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek-V4.1-Flash',
          't': '',
          'u': 0.07576322500000005,
          'q': [
            980.2,
            1895.4,
            11865.9,
            22287.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Flash-0731',
          't': '',
          'u': 0.12374672569444448,
          'q': [
            660.2,
            1265.9,
            7264.8,
            12552.6
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'DeepSeek-V4-Pro-0813',
          't': '',
          'u': 0.3707954218055557,
          'q': [
            220,
            421.9,
            2424.5,
            4193.9
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3',
          't': '',
          'u': 1.8843218551388892,
          'q': [
            77.2,
            138.1,
            477.1,
            610.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.7-Code',
          't': '',
          'u': 0.5291952262500003,
          'q': [
            204.3,
            380.5,
            1698.8,
            2454.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.5',
          't': '',
          'u': 0.3410938352777778,
          'q': [
            331.2,
            613.5,
            2635.6,
            3727.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '',
          'u': 0.5291952262500003,
          'q': [
            204.3,
            380.5,
            1698.8,
            2454.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Max',
          't': '',
          'u': 1.4134137933333335,
          'q': [
            112.9,
            199.1,
            636,
            790.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3.8-Flash-Next',
          't': '',
          'u': 0.0989359488888889,
          'q': [
            1691.7,
            2959.2,
            9086.7,
            11136.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-5.3',
          't': '',
          'u': 1.247498348888889,
          'q': [
            213.5,
            339.1,
            720.6,
            800.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.3-Flash',
          't': '',
          'u': 0.12029119444444446,
          'q': [
            2567,
            3922.3,
            7473.5,
            8127.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '',
          'u': 0.9357231511111113,
          'q': [
            284.7,
            452.2,
            960.8,
            1067.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5',
          't': '',
          'u': 0.6046309405555558,
          'q': [
            196.7,
            362.1,
            1486.9,
            2054.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '',
          'u': 0.7234185575000002,
          'q': [
            147,
            274.3,
            1242.7,
            1810.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M3',
          't': '',
          'u': 0.23068876902777785,
          'q': [
            475.5,
            884,
            3897,
            5590.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.7',
          't': '',
          'u': 0.23068876902777785,
          'q': [
            475.5,
            884,
            3897,
            5590.9
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.5',
          't': '',
          'u': 0.16049072861111113,
          'q': [
            679.1,
            1263.5,
            5601.6,
            8062
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1017',
          't': '',
          'u': 0.07576322500000005,
          'q': [
            980.2,
            1895.4,
            11865.9,
            22287.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'Kimi-K3.1-Pro',
          't': '',
          'u': 1.7648478766666673,
          'q': [
            82.9,
            148.2,
            509.4,
            650.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'DeepSeek-V4.1-Flash-1214',
          't': '',
          'u': 0.07576322500000005,
          'q': [
            980.2,
            1895.4,
            11865.9,
            22287.3
          ],
          's': 'c',
          'w': null,
          'b': 'DeepSeek',
          'p': null
        },
        {
          'm': 'GLM-5.4',
          't': '',
          'u': 1.7672313504166668,
          'q': [
            150.7,
            239.4,
            508.7,
            565.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'MiniMax-M4',
          't': '',
          'u': 0.5412458218055557,
          'q': [
            199.6,
            371.7,
            1661,
            2401.2
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        }
      ]
    },
    {
      'slug': 'iflytek-token-standard',
      'name': '标准成员',
      'platform': '讯飞 · Astron Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 200,
      'currency': '¥',
      'feeCny': 200,
      'dm': 1,
      'models': [
        {
          'm': 'Spark-X2.6',
          't': '[峰]',
          'u': 0.23696000000000006,
          'q': [
            127.8,
            230.9,
            844,
            1104.8
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'Spark-X2.6',
          't': '[谷]',
          'u': 0.18956800000000004,
          'q': [
            159.7,
            288.6,
            1055,
            1380.9
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'Spark-X2-Flash',
          't': '[峰]',
          'u': 0.2488,
          'q': [
            196,
            325.5,
            803.9,
            924.6
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'Spark-X2-Flash',
          't': '[谷]',
          'u': 0.19904000000000002,
          'q': [
            245,
            406.9,
            1004.8,
            1155.8
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[峰]',
          'u': 2.4285,
          'q': [
            24.4,
            38.8,
            82.4,
            91.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[谷]',
          'u': 1.9427999999999999,
          'q': [
            30.5,
            48.4,
            102.9,
            114.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[峰]',
          'u': 2.0504000000000002,
          'q': [
            24.3,
            40.2,
            97.5,
            111.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[谷]',
          'u': 1.6403200000000002,
          'q': [
            30.4,
            50.3,
            121.9,
            139.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5',
          't': '[峰]',
          'u': 1.5428000000000004,
          'q': [
            32.4,
            53.5,
            129.6,
            148.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5',
          't': '[谷]',
          'u': 1.23424,
          'q': [
            40.5,
            66.9,
            162,
            185.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[峰]',
          'u': 1.6872000000000003,
          'q': [
            29.8,
            49.2,
            118.5,
            135.5
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[谷]',
          'u': 1.34976,
          'q': [
            37.3,
            61.5,
            148.2,
            169.4
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.5',
          't': '[峰]',
          'u': 1.0602,
          'q': [
            48.3,
            79.3,
            188.6,
            215
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.5',
          't': '[谷]',
          'u': 0.8481600000000002,
          'q': [
            60.3,
            99.2,
            235.8,
            268.7
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M2.5',
          't': '[峰]',
          'u': 0.5434800000000002,
          'q': [
            92.5,
            152.6,
            368,
            420.8
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.5',
          't': '[谷]',
          'u': 0.43478400000000006,
          'q': [
            115.6,
            190.7,
            460,
            526
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Qwen3.5-397B-A17B',
          't': '[峰]',
          'u': 0.32255999999999996,
          'q': [
            160.3,
            262.9,
            620,
            705.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.5-397B-A17B',
          't': '[谷]',
          'u': 0.258048,
          'q': [
            200.4,
            328.6,
            775,
            881.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.6-35B-A3B',
          't': '[峰]',
          'u': 0.25680000000000003,
          'q': [
            194.5,
            321.4,
            778.8,
            891.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.6-35B-A3B',
          't': '[谷]',
          'u': 0.20544000000000004,
          'q': [
            243.1,
            401.8,
            973.5,
            1114.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.5-35B-A3B',
          't': '[峰]',
          'u': 0.10402000000000002,
          'q': [
            484.8,
            799.5,
            1922.7,
            2197.1
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.5-35B-A3B',
          't': '[谷]',
          'u': 0.08321600000000001,
          'q': [
            606,
            999.4,
            2403.4,
            2746.3
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3-Coder-Next',
          't': '[峰]',
          'u': 0.6470000000000001,
          'q': [
            77.7,
            128.2,
            309.1,
            353.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3-Coder-Next',
          't': '[谷]',
          'u': 0.5176000000000002,
          'q': [
            97.1,
            160.2,
            386.4,
            441.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-4.7-Flash',
          't': '[峰]',
          'u': 0.24630000000000002,
          'q': [
            196.4,
            326.8,
            812,
            935.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-4.7-Flash',
          't': '[谷]',
          'u': 0.19704000000000005,
          'q': [
            245.5,
            408.5,
            1015,
            1169.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'iflytek-token-advanced',
      'name': '高级成员',
      'platform': '讯飞 · Astron Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 600,
      'currency': '¥',
      'feeCny': 600,
      'dm': 1,
      'models': [
        {
          'm': 'Spark-X2.6',
          't': '[峰]',
          'u': 0.23696000000000006,
          'q': [
            383.3,
            692.8,
            2532.1,
            3314.3
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'Spark-X2.6',
          't': '[谷]',
          'u': 0.18956800000000004,
          'q': [
            479.2,
            865.9,
            3165.1,
            4142.8
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'Spark-X2-Flash',
          't': '[峰]',
          'u': 0.24880000000000002,
          'q': [
            587.9,
            976.6,
            2411.6,
            2773.9
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'Spark-X2-Flash',
          't': '[谷]',
          'u': 0.19904000000000005,
          'q': [
            734.9,
            1220.7,
            3014.5,
            3467.3
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[峰]',
          'u': 2.4285000000000005,
          'q': [
            73.2,
            116.3,
            247.1,
            274.5
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[谷]',
          'u': 1.9427999999999999,
          'q': [
            91.5,
            145.3,
            308.8,
            343.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[峰]',
          'u': 2.0504000000000002,
          'q': [
            73,
            120.6,
            292.6,
            335.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[谷]',
          'u': 1.6403200000000002,
          'q': [
            91.2,
            150.8,
            365.8,
            418.9
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5',
          't': '[峰]',
          'u': 1.5428000000000002,
          'q': [
            97.2,
            160.6,
            388.9,
            445.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5',
          't': '[谷]',
          'u': 1.2342400000000002,
          'q': [
            121.5,
            200.8,
            486.1,
            556.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[峰]',
          'u': 1.6872000000000005,
          'q': [
            89.5,
            147.7,
            355.6,
            406.5
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[谷]',
          'u': 1.3497600000000003,
          'q': [
            111.9,
            184.6,
            444.5,
            508.1
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.5',
          't': '[峰]',
          'u': 1.0602,
          'q': [
            144.8,
            238,
            565.9,
            644.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.5',
          't': '[谷]',
          'u': 0.8481600000000002,
          'q': [
            181,
            297.5,
            707.4,
            806.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M2.5',
          't': '[峰]',
          'u': 0.5434800000000001,
          'q': [
            277.4,
            457.8,
            1104,
            1262.4
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.5',
          't': '[谷]',
          'u': 0.4347840000000001,
          'q': [
            346.7,
            572.2,
            1380,
            1578
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Qwen3.5-397B-A17B',
          't': '[峰]',
          'u': 0.32255999999999996,
          'q': [
            480.9,
            788.7,
            1860.1,
            2115.6
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.5-397B-A17B',
          't': '[谷]',
          'u': 0.25804800000000006,
          'q': [
            601.1,
            985.9,
            2325.1,
            2644.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.6-35B-A3B',
          't': '[峰]',
          'u': 0.25680000000000003,
          'q': [
            583.5,
            964.3,
            2336.4,
            2674.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.6-35B-A3B',
          't': '[谷]',
          'u': 0.20544000000000004,
          'q': [
            729.4,
            1205.4,
            2920.6,
            3343.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.5-35B-A3B',
          't': '[峰]',
          'u': 0.10402000000000002,
          'q': [
            1454.4,
            2398.5,
            5768.1,
            6591.2
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.5-35B-A3B',
          't': '[谷]',
          'u': 0.08321600000000001,
          'q': [
            1818.1,
            2998.1,
            7210.2,
            8239
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3-Coder-Next',
          't': '[峰]',
          'u': 0.6469999999999999,
          'q': [
            233,
            384.5,
            927.4,
            1060.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3-Coder-Next',
          't': '[谷]',
          'u': 0.5176000000000001,
          'q': [
            291.2,
            480.6,
            1159.2,
            1325.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-4.7-Flash',
          't': '[峰]',
          'u': 0.24630000000000005,
          'q': [
            589.3,
            980.5,
            2436.1,
            2806.4
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-4.7-Flash',
          't': '[谷]',
          'u': 0.19704,
          'q': [
            736.6,
            1225.6,
            3045.1,
            3508
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'iflytek-token-premium',
      'name': '尊享成员',
      'platform': '讯飞 · Astron Token Plan',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'codingplan',
      'fee': 2000,
      'currency': '¥',
      'feeCny': 2000,
      'dm': 1,
      'models': [
        {
          'm': 'Spark-X2.6',
          't': '[峰]',
          'u': 0.23696000000000006,
          'q': [
            1277.8,
            2309.2,
            8440.2,
            11047.6
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'Spark-X2.6',
          't': '[谷]',
          'u': 0.18956800000000004,
          'q': [
            1597.3,
            2886.5,
            10550.3,
            13809.5
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'Spark-X2-Flash',
          't': '[峰]',
          'u': 0.24880000000000002,
          'q': [
            1959.7,
            3255.3,
            8038.6,
            9246.3
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'Spark-X2-Flash',
          't': '[谷]',
          'u': 0.19904000000000005,
          'q': [
            2449.6,
            4069.1,
            10048.2,
            11557.8
          ],
          's': 'c',
          'w': null,
          'b': '讯飞星火',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[峰]',
          'u': 2.4285,
          'q': [
            244,
            387.6,
            823.6,
            915.1
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.2',
          't': '[谷]',
          'u': 1.9428,
          'q': [
            305,
            484.4,
            1029.4,
            1143.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[峰]',
          'u': 2.0504000000000002,
          'q': [
            243.3,
            402.1,
            975.4,
            1117
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5.1',
          't': '[谷]',
          'u': 1.64032,
          'q': [
            304.1,
            502.6,
            1219.3,
            1396.2
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5',
          't': '[峰]',
          'u': 1.5428000000000002,
          'q': [
            324.1,
            535.4,
            1296.3,
            1483.8
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-5',
          't': '[谷]',
          'u': 1.2342400000000002,
          'q': [
            405.1,
            669.3,
            1620.4,
            1854.7
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[峰]',
          'u': 1.6872,
          'q': [
            298.5,
            492.4,
            1185.4,
            1354.9
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.6',
          't': '[谷]',
          'u': 1.3497600000000003,
          'q': [
            373.1,
            615.5,
            1481.7,
            1693.6
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.5',
          't': '[峰]',
          'u': 1.0602,
          'q': [
            482.6,
            793.3,
            1886.4,
            2149.8
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'Kimi-K2.5',
          't': '[谷]',
          'u': 0.8481600000000004,
          'q': [
            603.2,
            991.6,
            2358,
            2687.2
          ],
          's': 'c',
          'w': null,
          'b': 'Kimi',
          'p': null
        },
        {
          'm': 'MiniMax-M2.5',
          't': '[峰]',
          'u': 0.5434800000000002,
          'q': [
            924.5,
            1525.8,
            3680,
            4208.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'MiniMax-M2.5',
          't': '[谷]',
          'u': 0.4347840000000001,
          'q': [
            1155.7,
            1907.3,
            4600,
            5260.1
          ],
          's': 'c',
          'w': null,
          'b': 'MiniMax',
          'p': null
        },
        {
          'm': 'Qwen3.5-397B-A17B',
          't': '[峰]',
          'u': 0.32255999999999996,
          'q': [
            1603,
            2629,
            6200.4,
            7052
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.5-397B-A17B',
          't': '[谷]',
          'u': 0.25804800000000006,
          'q': [
            2003.8,
            3286.2,
            7750.5,
            8814.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.6-35B-A3B',
          't': '[峰]',
          'u': 0.25680000000000003,
          'q': [
            1945.1,
            3214.4,
            7788.2,
            8915.9
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.6-35B-A3B',
          't': '[谷]',
          'u': 0.20544000000000004,
          'q': [
            2431.4,
            4018,
            9735.2,
            11144.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.5-35B-A3B',
          't': '[峰]',
          'u': 0.10402000000000002,
          'q': [
            4848.2,
            7995,
            19227.1,
            21970.7
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen3.5-35B-A3B',
          't': '[谷]',
          'u': 0.08321600000000003,
          'q': [
            6060.2,
            9993.8,
            24033.8,
            27463.4
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3-Coder-Next',
          't': '[峰]',
          'u': 0.647,
          'q': [
            776.6,
            1281.7,
            3091.2,
            3534.8
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'Qwen-3-Coder-Next',
          't': '[谷]',
          'u': 0.5176000000000001,
          'q': [
            970.8,
            1602.1,
            3864,
            4418.5
          ],
          's': 'c',
          'w': null,
          'b': '通义千问',
          'p': null
        },
        {
          'm': 'GLM-4.7-Flash',
          't': '[峰]',
          'u': 0.24630000000000005,
          'q': [
            1964.2,
            3268.3,
            8120.2,
            9354.6
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        },
        {
          'm': 'GLM-4.7-Flash',
          't': '[谷]',
          'u': 0.19704000000000005,
          'q': [
            2455.3,
            4085.4,
            10150.2,
            11693.3
          ],
          's': 'c',
          'w': null,
          'b': '智谱 GLM',
          'p': null
        }
      ]
    },
    {
      'slug': 'ra-chatgpt-chatgpt-plus',
      'name': 'ChatGPT Plus',
      'platform': 'ChatGPT',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 136,
      'currency': '¥',
      'feeCny': 136,
      'dm': 0,
      'models': [
        {
          'm': 'GPT 5.6 Sol',
          't': '',
          'u': 0.2478,
          'q': [
            88.8,
            158.9,
            548.8,
            702
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            136
          ],
          'd': '2026-07-30'
        },
        {
          'm': 'GPT 5.6 Luna',
          't': '',
          'u': 0.0216,
          'q': [
            1046.6,
            1865.8,
            6310.7,
            8006.1
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ],
          'd': '2026-09-08'
        },
        {
          'm': 'GPT-6 Astra',
          't': '',
          'u': 0.8553,
          'q': [
            null,
            null,
            159,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-09-11'
        },
        {
          'm': 'GPT-6 Sol',
          't': '',
          'u': 0.1236,
          'q': [
            null,
            null,
            1100,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-09-24'
        },
        {
          'm': 'GPT-6 Luna',
          't': '',
          'u': 0.0148,
          'q': [
            null,
            null,
            9203,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-09-27~2026-09-28'
        },
        {
          'm': 'GPT-6.1 Sol',
          't': '',
          'u': 0.0897,
          'q': [
            null,
            null,
            1516,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-11-09'
        },
        {
          'm': 'GPT-6.3 Astra',
          't': '',
          'u': 0.2571,
          'q': [
            60.9,
            114,
            529,
            781.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ],
          'd': '2026-12-27'
        },
        {
          'm': 'GPT 5.6 Terra',
          't': '',
          'u': 0.1277,
          'q': [
            176.7,
            315,
            1065.3,
            1351.6
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ],
          'd': '2026-07-30'
        },
        {
          'm': 'GPT 5.5',
          't': '',
          'u': 0.3192,
          'q': [
            70.7,
            126,
            426.1,
            540.6
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ],
          'd': '2026-07-30'
        }
      ]
    },
    {
      'slug': 'ra-chatgpt-chatgpt-pro-10x',
      'name': 'ChatGPT Pro 10x',
      'platform': 'ChatGPT',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 680,
      'currency': '¥',
      'feeCny': 680,
      'dm': 0,
      'models': [
        {
          'm': 'GPT 5.6 Sol',
          't': '',
          'u': 0.1239,
          'q': [
            887.8,
            1588.6,
            5488,
            7019.5
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            136
          ],
          'd': '2026-07-30~2026-10-30'
        },
        {
          'm': 'GPT 5.6 Luna',
          't': '',
          'u': 0.0108,
          'q': [
            10466.6,
            18657.9,
            63107.7,
            80062
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ],
          'd': '2026-09-08~2026-10-30'
        },
        {
          'm': 'GPT-6.3 Astra',
          't': '',
          'u': 0.1285,
          'q': [
            609.6,
            1141,
            5292.2,
            7821.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ],
          'd': '2026-12-27'
        },
        {
          'm': 'GPT 5.6 Terra',
          't': '',
          'u': 0.0638,
          'q': [
            1766.9,
            3149.6,
            10653.1,
            13515.2
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ],
          'd': '2026-07-30~2026-10-30'
        },
        {
          'm': 'GPT 5.5',
          't': '',
          'u': 0.1596,
          'q': [
            706.7,
            1259.9,
            4261.3,
            5406.1
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ],
          'd': '2026-07-30~2026-10-30'
        },
        {
          'm': 'GPT-6 Astra',
          't': '',
          'u': 0.3736,
          'q': [
            null,
            null,
            1820,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-07-30~2026-10-30'
        }
      ]
    },
    {
      'slug': 'ra-chatgpt-chatgpt-pro-20x',
      'name': 'ChatGPT Pro 20x',
      'platform': 'ChatGPT',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 1360,
      'currency': '¥',
      'feeCny': 1360,
      'dm': 0,
      'models': [
        {
          'm': 'GPT 5.6 Sol',
          't': '',
          'u': 0.1183,
          'q': [
            1859.4,
            3327.4,
            11494.5,
            14702.3
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            136
          ],
          'd': '2026-06-10~2026-09-06'
        },
        {
          'm': 'GPT 5.6 Luna',
          't': '',
          'u': 0.0108,
          'q': [
            20933.4,
            37316.1,
            126216.3,
            160125.2
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ],
          'd': '2026-09-08'
        },
        {
          'm': 'GPT-6 Astra',
          't': '',
          'u': 0.3568,
          'q': [
            null,
            null,
            3812,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-09-07~2026-09-21'
        },
        {
          'm': 'GPT-6.3 Astra',
          't': '',
          'u': 0.1285,
          'q': [
            1219.4,
            2282.1,
            10585.2,
            15644.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': [
            54.4,
            2.72,
            272
          ],
          'd': '2026-12-27'
        },
        {
          'm': 'GPT 5.6 Terra',
          't': '',
          'u': 0.061,
          'q': [
            3700.7,
            6596.9,
            22312.9,
            28307.4
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ],
          'd': '2026-06-10~2026-09-06'
        },
        {
          'm': 'GPT 5.5',
          't': '',
          'u': 0.1524,
          'q': [
            1480.3,
            2638.7,
            8925.2,
            11323
          ],
          's': 'r',
          'w': 'measured',
          'b': 'ChatGPT',
          'p': [
            34,
            3.4,
            204
          ],
          'd': '2026-06-10~2026-09-06'
        }
      ]
    },
    {
      'slug': 'ra-devin-devin-max',
      'name': 'Devin Max',
      'platform': 'Devin',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 1360,
      'currency': '¥',
      'feeCny': 1360,
      'dm': 0,
      'models': [
        {
          'm': 'GPT-6 Astra',
          't': '',
          'u': 2.5,
          'q': [
            null,
            null,
            544,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-11-20~2026-11-21'
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 0.8498,
          'q': [
            184.3,
            345,
            1600.3,
            2365.2
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-11-20~2026-11-21'
        },
        {
          'm': 'Gemini 4 Carbon',
          't': '',
          'u': 0.515,
          'q': [
            304.2,
            569.3,
            2640.6,
            3902.8
          ],
          's': 'r',
          'w': 'gemini',
          'b': 'Gemini',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-11-20~2026-11-21'
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 0.4248,
          'q': [
            368.8,
            690.2,
            3201.5,
            4731.7
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ],
          'd': '2026-11-20~2026-11-21'
        },
        {
          'm': 'Claude Fable 5.2',
          't': '',
          'u': 1.3825,
          'q': [
            90.4,
            173.2,
            983.7,
            1684.4
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            54.4,
            1.36,
            272
          ],
          'd': '2026-11-20~2026-11-21'
        },
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 0.7726,
          'q': [
            202.8,
            379.5,
            1760.4,
            2601.9
          ],
          's': 'r',
          'w': 'gemini',
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ],
          'd': '2026-11-20~2026-11-21'
        },
        {
          'm': 'GPT-6.1 Sol',
          't': '',
          'u': 0.3349,
          'q': [
            null,
            null,
            4061,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-11-20~2026-11-21'
        }
      ]
    },
    {
      'slug': 'ra-devin-devin-pro',
      'name': 'Devin Pro',
      'platform': 'Devin',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 136,
      'currency': '¥',
      'feeCny': 136,
      'dm': 0,
      'models': [
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 0.2519,
          'q': [
            62.2,
            116.4,
            539.9,
            797.9
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ],
          'd': '2026-10-31'
        },
        {
          'm': 'Claude Haiku 5.5',
          't': '',
          'u': 0.0186,
          'q': [
            1183.1,
            2117.1,
            7313.5,
            9354.4
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            0.68,
            0.068,
            3.4
          ],
          'd': '2026-10-31'
        },
        {
          'm': 'Muse Wonder',
          't': '',
          'u': 0.6634,
          'q': [
            null,
            null,
            205,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Muse',
          'p': null,
          'x': 1,
          'd': '2026-10-31'
        },
        {
          'm': 'Claude Fable 5.1',
          't': '',
          'u': 0.9315,
          'q': [
            null,
            null,
            146,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': null,
          'x': 1,
          'd': '2026-10-31'
        },
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 0.5537,
          'q': [
            28.3,
            53,
            245.6,
            363
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-11-01'
        },
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 0.8033,
          'q': [
            19.5,
            36.5,
            169.3,
            250.3
          ],
          's': 'r',
          'w': 'gemini',
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ],
          'd': '2026-11-26'
        }
      ]
    },
    {
      'slug': 'ra-factory-droid-droid-max',
      'name': 'Droid Max',
      'platform': 'Factory Droid',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 1360,
      'currency': '¥',
      'feeCny': 1360,
      'dm': 0,
      'models': [
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 0.6423,
          'q': [
            243.9,
            456.5,
            2117.5,
            3129.7
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'Claude Fable 5.1',
          't': '',
          'u': 1.346,
          'q': [
            null,
            null,
            1010.4,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'Claude Fable 5',
          't': '',
          'u': 1.5108,
          'q': [
            145.6,
            260.6,
            900.2,
            1151.4
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            68,
            6.8,
            340
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'Claude Opus 5',
          't': '',
          'u': 0.7554,
          'q': [
            291.2,
            521.2,
            1800.3,
            2302.8
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'Claude Opus 4.8',
          't': '',
          'u': 0.7554,
          'q': [
            291.2,
            521.2,
            1800.3,
            2302.8
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            34,
            3.4,
            170
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'Claude Sonnet 5.5',
          't': '',
          'u': 0.3211,
          'q': [
            487.9,
            913.1,
            4235.1,
            6259.4
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            13.6,
            0.68,
            68
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'GPT-6 Astra',
          't': '',
          'u': 1.346,
          'q': [
            null,
            null,
            1010.4,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'GPT-6 Sol',
          't': '',
          'u': 0.2692,
          'q': [
            null,
            null,
            5052,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'GPT-6 Luna',
          't': '',
          'u': 0.0135,
          'q': [
            null,
            null,
            101040,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'ChatGPT',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'GPT 5.6 Sol',
          't': '',
          'u': 0.6043,
          'q': [
            364,
            651.4,
            2250.4,
            2878.5
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'ChatGPT',
          'p': [
            27.2,
            2.72,
            136
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'GPT 5.6 Terra',
          't': '',
          'u': 0.3011,
          'q': [
            749.2,
            1335.5,
            4517.1,
            5730.6
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'ChatGPT',
          'p': [
            13.6,
            1.36,
            81.6
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'GPT 5.6 Luna',
          't': '',
          'u': 0.0301,
          'q': [
            7491.7,
            13354.9,
            45170.8,
            57306.3
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'ChatGPT',
          'p': [
            1.36,
            0.136,
            8.16
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'Gemini 3.8 Flash',
          't': '',
          'u': 0.101,
          'q': [
            null,
            null,
            13472,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Gemini',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'Gemini 3.7 Flash',
          't': '',
          'u': 0.1133,
          'q': [
            1942.4,
            3475.9,
            12007.8,
            15358.8
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Gemini',
          'p': [
            5.1,
            0.51,
            25.5
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'Grok 4.7',
          't': '',
          'u': 0.2835,
          'q': [
            1413.1,
            2247.5,
            4797.3,
            5335.3
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'Grok 4.6',
          't': '',
          'u': 0.2835,
          'q': [
            1413.1,
            2247.5,
            4797.3,
            5335.3
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'Inkling',
          't': '',
          'u': 0.1346,
          'q': [
            null,
            null,
            10104,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Inkling',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'Mistral Medium 3.5',
          't': '',
          'u': 0.2019,
          'q': [
            null,
            null,
            6736,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Mistral AI',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'GLM 5.3 Flash',
          't': '',
          'u': 0.0216,
          'q': [
            15669.2,
            25916.2,
            62988.3,
            72164.1
          ],
          's': 'r',
          'w': 'anthropic',
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'GLM 5.3',
          't': '',
          'u': 0.2023,
          'q': [
            1577.1,
            2640.9,
            6721.5,
            7791.6
          ],
          's': 'r',
          'w': 'anthropic',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'GLM 5.2',
          't': '',
          'u': 0.1884,
          'q': [
            null,
            null,
            7217.1,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': '智谱 GLM',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'GLM 5.2 Fast',
          't': '',
          'u': 0.2827,
          'q': [
            null,
            null,
            4811.4,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': '智谱 GLM',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'Kimi K3',
          't': '',
          'u': 0.4532,
          'q': [
            485.4,
            868.6,
            3000.6,
            3838
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'Qwen3.8 Max',
          't': '',
          'u': 0.2692,
          'q': [
            null,
            null,
            5052,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'Nemotron 3 Ultra',
          't': '',
          'u': 0.0808,
          'q': [
            null,
            null,
            16840,
            null
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'NVIDIA',
          'p': null,
          'x': 1,
          'd': '2026-09-29'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0527,
          'q': [
            2134.7,
            4127.1,
            25794.6,
            48364.9
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-09-29'
        },
        {
          'm': 'MiniMax M3',
          't': '',
          'u': 0.0431,
          'q': [
            7930.6,
            13088.7,
            31566.7,
            36096.5
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-09-29'
        }
      ]
    },
    {
      'slug': 'ra-factory-droid-droid-pro',
      'name': 'Droid Pro',
      'platform': 'Factory Droid',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 136,
      'currency': '¥',
      'feeCny': 136,
      'dm': 0,
      'models': [
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 0.7547,
          'q': [
            20.8,
            38.9,
            180.2,
            266.4
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-09-28'
        }
      ]
    },
    {
      'slug': 'ra-google-google-ai-pro',
      'name': 'Google AI Pro',
      'platform': 'Google',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 135.93,
      'currency': '¥',
      'feeCny': 135.93,
      'dm': 0,
      'models': [
        {
          'm': 'Gemini 3.8 Flash',
          't': '',
          'u': 0.0359,
          'q': [
            null,
            null,
            3783,
            null
          ],
          's': 'r',
          'w': 'gemini',
          'b': 'Gemini',
          'p': null,
          'x': 1,
          'd': '2026-09-12~2026-09-27'
        },
        {
          'm': 'Gemini 3.6 Flash',
          't': '',
          'u': 0.0546,
          'q': [
            null,
            null,
            2489,
            null
          ],
          's': 'r',
          'w': 'lowCache',
          'b': 'Gemini',
          'p': null,
          'x': 1,
          'd': '2026-09-13~2026-09-27'
        },
        {
          'm': 'Gemini 4 Argon',
          't': '',
          'u': 1.46,
          'q': [
            10.7,
            20.1,
            93.1,
            137.5
          ],
          's': 'r',
          'w': 'gemini',
          'b': 'Gemini',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-10-16'
        },
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 0.1757,
          'q': [
            89.1,
            166.8,
            773.7,
            1143.6
          ],
          's': 'r',
          'w': 'gemini',
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ],
          'd': '2026-11-20~2026-12-03'
        },
        {
          'm': 'Gemini 4 Helium',
          't': '',
          'u': 0.1142,
          'q': [
            137.1,
            256.6,
            1190,
            1758.8
          ],
          's': 'r',
          'w': 'geminiHelium',
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ],
          'd': '2026-11-20~2026-12-19'
        }
      ]
    },
    {
      'slug': 'ra-google-google-ai-ultra-5x',
      'name': 'Google AI Ultra 5x',
      'platform': 'Google',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 679.93,
      'currency': '¥',
      'feeCny': 679.93,
      'dm': 0,
      'models': [
        {
          'm': 'Gemini 3.8 Flash',
          't': '',
          'u': 0.0359,
          'q': [
            null,
            null,
            18915,
            null
          ],
          's': 'r',
          'w': 'gemini',
          'b': 'Gemini',
          'p': null,
          'x': 1,
          'd': '2026-09-12~2026-09-27'
        },
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 0.1362,
          'q': [
            575.2,
            1076.5,
            4992.9,
            7379.4
          ],
          's': 'r',
          'w': 'gemini',
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ],
          'd': '2026-12-05~2026-12-19'
        },
        {
          'm': 'Gemini 4 Helium',
          't': '',
          'u': 0.0885,
          'q': [
            885.1,
            1656.6,
            7683.8,
            11356.5
          ],
          's': 'r',
          'w': 'geminiHelium',
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ],
          'd': '2026-12-05~2026-12-20'
        }
      ]
    },
    {
      'slug': 'ra-google-google-ai-ultra-20x',
      'name': 'Google AI Ultra 20x',
      'platform': 'Google',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 1359.93,
      'currency': '¥',
      'feeCny': 1359.93,
      'dm': 0,
      'models': [
        {
          'm': 'Gemini 3.8 Flash',
          't': '',
          'u': 0.018,
          'q': [
            null,
            null,
            75660,
            null
          ],
          's': 'r',
          'w': 'gemini',
          'b': 'Gemini',
          'p': null,
          'x': 1,
          'd': '2026-09-12~2026-09-27'
        },
        {
          'm': 'Gemini 4 Neon',
          't': '',
          'u': 0.0676,
          'q': [
            2317.2,
            4336.7,
            20115,
            29729.7
          ],
          's': 'r',
          'w': 'gemini',
          'b': 'Gemini',
          'p': [
            20.4,
            1.02,
            102
          ],
          'd': '2026-12-05~2026-12-19'
        },
        {
          'm': 'Gemini 4 Helium',
          't': '',
          'u': 0.0439,
          'q': [
            3565.8,
            6673.7,
            30954.6,
            45750.5
          ],
          's': 'r',
          'w': 'geminiHelium',
          'b': 'Gemini',
          'p': [
            10.2,
            0.51,
            51
          ],
          'd': '2026-12-05~2026-12-20'
        }
      ]
    },
    {
      'slug': 'ra-claude-claude-team-premium',
      'name': 'Claude Team Premium',
      'platform': 'Claude',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 850,
      'currency': '¥',
      'feeCny': 850,
      'dm': 0,
      'models': [
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 0.0804,
          'q': [
            1217.2,
            2278.2,
            10566.7,
            15617.5
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-09-30~2026-10-06'
        }
      ]
    },
    {
      'slug': 'ra-xai-grok-supergrok',
      'name': 'SuperGrok',
      'platform': 'xAI Grok',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 204,
      'currency': '¥',
      'feeCny': 204,
      'dm': 0,
      'models': [
        {
          'm': 'Grok 4.6',
          't': '',
          'u': 0.4163,
          'q': [
            144.3,
            229.6,
            490,
            544.9
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-08-23~2026-09-20'
        },
        {
          'm': 'Grok 4.7',
          't': '',
          'u': 0.3756,
          'q': [
            160,
            254.5,
            543.2,
            604.1
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'Grok 4.5',
          't': '',
          'u': 0.4316,
          'q': [
            94.8,
            163.6,
            472.7,
            568.1
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Grok',
          'p': [
            13.6,
            2.04,
            40.8
          ],
          'd': '2026-08-23~2026-09-20'
        }
      ]
    },
    {
      'slug': 'ra-xai-grok-supergrok-plus',
      'name': 'SuperGrok Plus',
      'platform': 'xAI Grok',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 680,
      'currency': '¥',
      'feeCny': 680,
      'dm': 0,
      'models': [
        {
          'm': 'Grok 4.6',
          't': '',
          'u': 0.3476,
          'q': [
            576.2,
            916.5,
            1956.1,
            2175.5
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-08-23~2026-09-20'
        },
        {
          'm': 'Grok 4.7',
          't': '',
          'u': 0.3127,
          'q': [
            640.5,
            1018.8,
            2174.5,
            2418.4
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-09-22'
        }
      ]
    },
    {
      'slug': 'ra-xai-grok-supergrok-heavy',
      'name': 'SuperGrok Heavy',
      'platform': 'xAI Grok',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 2040,
      'currency': '¥',
      'feeCny': 2040,
      'dm': 0,
      'models': [
        {
          'm': 'Grok 4.6',
          't': '',
          'u': 0.4163,
          'q': [
            1443.3,
            2295.6,
            4899.8,
            5449.3
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-08-23~2026-09-20'
        },
        {
          'm': 'Grok 4.7',
          't': '',
          'u': 0.3756,
          'q': [
            1599.9,
            2544.7,
            5431.6,
            6040.7
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'Grok 4.5',
          't': '',
          'u': 0.4316,
          'q': [
            947.7,
            1636.2,
            4726.8,
            5680.6
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Grok',
          'p': [
            13.6,
            2.04,
            40.8
          ],
          'd': '2026-08-23~2026-09-20'
        }
      ]
    },
    {
      'slug': 'ra-xai-grok-supergrok-lite',
      'name': 'SuperGrok Lite',
      'platform': 'xAI Grok',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 68,
      'currency': '¥',
      'feeCny': 68,
      'dm': 0,
      'models': [
        {
          'm': 'Grok 4.6',
          't': '',
          'u': 0.4775,
          'q': [
            42,
            66.7,
            142.4,
            158.4
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-07'
        }
      ]
    },
    {
      'slug': 'ra-cursor-cursor-ultra',
      'name': 'Cursor Ultra',
      'platform': 'Cursor',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 1360,
      'currency': '¥',
      'feeCny': 1360,
      'dm': 0,
      'models': [
        {
          'm': 'Grok 4.6',
          't': '',
          'u': 0.1851,
          'q': [
            2164.1,
            3442.1,
            7346.9,
            8170.9
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-08-26~2026-09-05'
        },
        {
          'm': 'Grok 4.5',
          't': '',
          'u': 0.1919,
          'q': [
            1421,
            2453.4,
            7087.5,
            8517.6
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Grok',
          'p': [
            13.6,
            2.04,
            40.8
          ],
          'd': '2026-08-26~2026-09-05'
        }
      ]
    },
    {
      'slug': 'ra-cursor-cursor-ultra-fast',
      'name': 'Cursor Ultra (Fast)',
      'platform': 'Cursor',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 1360,
      'currency': '¥',
      'feeCny': 1360,
      'dm': 0,
      'models': [
        {
          'm': 'Grok 4.6',
          't': '',
          'u': 0.4659,
          'q': [
            859.8,
            1367.6,
            2919,
            3246.4
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-09-05'
        }
      ]
    },
    {
      'slug': 'ra-cursor-cursor-pro',
      'name': 'Cursor Pro',
      'platform': 'Cursor',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 136,
      'currency': '¥',
      'feeCny': 136,
      'dm': 0,
      'models': [
        {
          'm': 'Grok 4.6',
          't': '',
          'u': 0.3047,
          'q': [
            131.5,
            209.1,
            446.3,
            496.4
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-08-27'
        }
      ]
    },
    {
      'slug': 'ra-cursor-cursor-pro-2',
      'name': 'Cursor Pro+',
      'platform': 'Cursor',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 408,
      'currency': '¥',
      'feeCny': 408,
      'dm': 0,
      'models': [
        {
          'm': 'Grok 4.6',
          't': '',
          'u': 0.2082,
          'q': [
            577.1,
            917.9,
            1959.2,
            2178.9
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Grok',
          'p': [
            13.6,
            3.4,
            40.8
          ],
          'd': '2026-08-26~2026-09-05'
        }
      ]
    },
    {
      'slug': 'ra-cursor-cursor-ultra-other-models',
      'name': 'Cursor Ultra (Other Models)',
      'platform': 'Cursor',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 1360,
      'currency': '¥',
      'feeCny': 1360,
      'dm': 0,
      'models': [
        {
          'm': 'Claude Opus 5.5',
          't': '',
          'u': 1.8107,
          'q': [
            86.5,
            161.9,
            751.1,
            1110.1
          ],
          's': 'r',
          'w': 'anthropic',
          'b': 'Claude',
          'p': [
            27.2,
            1.36,
            136
          ],
          'd': '2026-09-14~2026-10-05'
        }
      ]
    },
    {
      'slug': 'ra-kimi-kimi-会员-199',
      'name': 'Kimi 会员 199',
      'platform': 'Kimi',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 199,
      'currency': '¥',
      'feeCny': 199,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi K3 (v1)',
          't': '',
          'u': 0.1148,
          'q': [
            280.5,
            501.9,
            1733.7,
            2217.5
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Kimi',
          'p': [
            20.4,
            2.04,
            102
          ],
          'd': '2026-10-27'
        },
        {
          'm': 'Kimi K3.1 Pro (v1)',
          't': '',
          'u': 0.1562,
          'q': [
            null,
            null,
            1274,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': null,
          'x': 1,
          'd': '2026-11-03~2026-11-28'
        },
        {
          'm': 'Kimi K3.1 Pro HighSpeed (v1)',
          't': '',
          'u': 0.3124,
          'q': [
            null,
            null,
            637,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': null,
          'x': 1,
          'd': '2026-11-14'
        },
        {
          'm': 'Kimi K2.8 Preview (v1)',
          't': '',
          'u': 0.1272,
          'q': [
            null,
            null,
            1565,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': null,
          'x': 1,
          'd': '2026-11-03~2026-11-28'
        },
        {
          'm': 'Kimi K2.7 Code (v1)',
          't': '',
          'u': 0.1354,
          'q': [
            370.4,
            610.9,
            1469.7,
            1679.6
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ],
          'd': '2026-08-20'
        }
      ]
    },
    {
      'slug': 'ra-kimi-kimi-会员-49',
      'name': 'Kimi 会员 49',
      'platform': 'Kimi',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 49.16,
      'currency': '¥',
      'feeCny': 49.16,
      'dm': 1,
      'models': [
        {
          'm': 'Kimi K2.7 Code (v1)',
          't': '',
          'u': 0.6725,
          'q': [
            18.4,
            30.4,
            73.1,
            83.6
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ],
          'd': '2026-08-20'
        }
      ]
    },
    {
      'slug': 'ra-智谱ai-glm-coding-lite-老客-49-忙时',
      'name': 'GLM Coding Lite (老客 ¥49) 忙时',
      'platform': '智谱AI',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 49.16,
      'currency': '¥',
      'feeCny': 49.16,
      'dm': 1,
      'models': [
        {
          'm': 'GLM 5.3 (v2)',
          't': '',
          'u': 0.2562,
          'q': [
            45,
            75.4,
            191.9,
            222.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-09-03'
        },
        {
          'm': 'GLM 5.3 Flash (v2)',
          't': '',
          'u': 0.0843,
          'q': [
            145.2,
            240.1,
            583.5,
            668.5
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ],
          'd': '2026-09-03'
        }
      ]
    },
    {
      'slug': 'ra-智谱ai-glm-coding-pro-老客-149-忙时',
      'name': 'GLM Coding Pro (老客 ¥149) 忙时',
      'platform': '智谱AI',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 149.46,
      'currency': '¥',
      'feeCny': 149.46,
      'dm': 1,
      'models': [
        {
          'm': 'GLM 5.3 (v2)',
          't': '',
          'u': 0.1298,
          'q': [
            270.1,
            452.3,
            1151.1,
            1334.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-09-03'
        },
        {
          'm': 'GLM 5.3 Flash (v2)',
          't': '',
          'u': 0.0427,
          'q': [
            871.4,
            1441.2,
            3502.9,
            4013.2
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ],
          'd': '2026-09-03'
        }
      ]
    },
    {
      'slug': 'ra-智谱ai-glm-coding-max-老客-469-忙时',
      'name': 'GLM Coding Max (老客 ¥469) 忙时',
      'platform': '智谱AI',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 470.49,
      'currency': '¥',
      'feeCny': 470.49,
      'dm': 1,
      'models': [
        {
          'm': 'GLM 5.3 (v2)',
          't': '',
          'u': 0.1752,
          'q': [
            630.2,
            1055.3,
            2685.9,
            3113.6
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-09-03'
        },
        {
          'm': 'GLM 5.3 Flash (v2)',
          't': '',
          'u': 0.0576,
          'q': [
            2033.1,
            3362.6,
            8172.8,
            9363.3
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ],
          'd': '2026-09-03'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-token-plan-plus',
      'name': 'MiniMax Token Plan Plus',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 49.16,
      'currency': '¥',
      'feeCny': 49.16,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax M3',
          't': '',
          'u': 0.0874,
          'q': [
            141.3,
            233.2,
            562.4,
            643
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-06-01'
        },
        {
          'm': 'MiniMax M2.7',
          't': '',
          'u': 0.0874,
          'q': [
            141.3,
            233.2,
            562.4,
            643
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-06-01'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-token-plan-max',
      'name': 'MiniMax Token Plan Max',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 119.34,
      'currency': '¥',
      'feeCny': 119.34,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax M3',
          't': '',
          'u': 0.0707,
          'q': [
            423.8,
            699.5,
            1687.1,
            1929.1
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-06-01'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-token-plan-ultra',
      'name': 'MiniMax Token Plan Ultra',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 470.49,
      'currency': '¥',
      'feeCny': 470.49,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax M3',
          't': '',
          'u': 0.0707,
          'q': [
            1671.8,
            2759.2,
            6654.5,
            7609.4
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-08-19'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-token-plan-plus-global',
      'name': 'MiniMax Token Plan Plus (Global)',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 149.6,
      'currency': '¥',
      'feeCny': 149.6,
      'dm': 0,
      'models': [
        {
          'm': 'MiniMax M3',
          't': '',
          'u': 0.0939,
          'q': [
            400.3,
            660.7,
            1593.3,
            1822
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-06-01'
        },
        {
          'm': 'MiniMax M2.7',
          't': '',
          'u': 0.0939,
          'q': [
            400.3,
            660.7,
            1593.3,
            1822
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-06-01'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-token-plan-max-global',
      'name': 'MiniMax Token Plan Max (Global)',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 374,
      'currency': '¥',
      'feeCny': 374,
      'dm': 0,
      'models': [
        {
          'm': 'MiniMax M3',
          't': '',
          'u': 0.0782,
          'q': [
            1200.9,
            1982,
            4780,
            5465.9
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-06-01'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-token-plan-ultra-global',
      'name': 'MiniMax Token Plan Ultra (Global)',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 897.6,
      'currency': '¥',
      'feeCny': 897.6,
      'dm': 0,
      'models': [
        {
          'm': 'MiniMax M3',
          't': '',
          'u': 0.0977,
          'q': [
            2307.6,
            3808.5,
            9185.1,
            10503.1
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': [
            2.04,
            0.408,
            8.16
          ],
          'd': '2026-06-01'
        }
      ]
    },
    {
      'slug': 'ra-阿里-百炼-阿里云百炼-coding-plan-pro',
      'name': '阿里云百炼 Coding Plan Pro',
      'platform': '阿里·百炼',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 200.6,
      'currency': '¥',
      'feeCny': 200.6,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen3.7 Plus',
          't': '',
          'u': 1.0808,
          'q': [
            46.6,
            76.9,
            185.6,
            212.2
          ],
          's': 'r',
          'w': 'measured',
          'b': '通义千问',
          'p': [
            2.72,
            0.544,
            10.88
          ],
          'd': '2026-07~2026-08'
        }
      ]
    },
    {
      'slug': 'ra-阿里-百炼-alibaba-cloud-coding-plan-pro',
      'name': 'Alibaba Cloud Coding Plan Pro',
      'platform': '阿里·百炼',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 340,
      'currency': '¥',
      'feeCny': 340,
      'dm': 0,
      'models': [
        {
          'm': 'Qwen3.7 Plus',
          't': '',
          'u': 1.8319,
          'q': [
            46.6,
            76.9,
            185.6,
            212.2
          ],
          's': 'r',
          'w': 'measured',
          'b': '通义千问',
          'p': [
            2.72,
            0.544,
            10.88
          ],
          'd': '2026-07~2026-08'
        }
      ]
    },
    {
      'slug': 'ra-阶跃星辰-step-plan-plus-99',
      'name': 'Step Plan Plus (¥99)',
      'platform': '阶跃星辰',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 99.28,
      'currency': '¥',
      'feeCny': 99.28,
      'dm': 1,
      'models': [
        {
          'm': 'Step 3.5 Flash',
          't': '',
          'u': 0.1037,
          'q': [
            237.1,
            392.6,
            957.8,
            1098.4
          ],
          's': 'r',
          'w': 'lowCache',
          'b': '阶跃星辰',
          'p': [
            0.7,
            0.14,
            2.1
          ],
          'd': '2026-09-10'
        },
        {
          'm': 'Step 3.7 Flash',
          't': '',
          'u': 0.2084,
          'q': [
            123.1,
            201.9,
            476.3,
            541.7
          ],
          's': 'r',
          'w': 'lowCache',
          'b': '阶跃星辰',
          'p': [
            1.35,
            0.27,
            8.1
          ],
          'd': '2026-09-10'
        }
      ]
    },
    {
      'slug': 'ra-阶跃星辰-step-plan-plus-99-闲时',
      'name': 'Step Plan Plus (¥99) 闲时',
      'platform': '阶跃星辰',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 99.28,
      'currency': '¥',
      'feeCny': 99.28,
      'dm': 1,
      'models': [
        {
          'm': 'Step 5',
          't': '',
          'u': 0.4544,
          'q': [
            33.4,
            60.3,
            218.5,
            285
          ],
          's': 'r',
          'w': 'standard',
          'b': '阶跃星辰',
          'p': [
            7,
            0.7,
            20
          ],
          'd': '2026-12-01~2026-12-02'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0522,
          'q': [
            157.5,
            304.4,
            1902.8,
            3567.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-23'
        }
      ]
    },
    {
      'slug': 'ra-阶跃星辰-step-plan-pro-199',
      'name': 'Step Plan Pro (¥199)',
      'platform': '阶跃星辰',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 199.65,
      'currency': '¥',
      'feeCny': 199.65,
      'dm': 1,
      'models': [
        {
          'm': 'Step 3.5 Flash',
          't': '',
          'u': 0.0417,
          'q': [
            1185.4,
            1962.8,
            4789.1,
            5492.1
          ],
          's': 'r',
          'w': 'lowCache',
          'b': '阶跃星辰',
          'p': [
            0.7,
            0.14,
            2.1
          ],
          'd': '2026-09-10'
        },
        {
          'm': 'Step 3.7 Flash',
          't': '',
          'u': 0.0838,
          'q': [
            615.7,
            1009.7,
            2381.4,
            2708.5
          ],
          's': 'r',
          'w': 'lowCache',
          'b': '阶跃星辰',
          'p': [
            1.35,
            0.27,
            8.1
          ],
          'd': '2026-09-10'
        }
      ]
    },
    {
      'slug': 'ra-阶跃星辰-step-plan-pro-199-闲时',
      'name': 'Step Plan Pro (¥199) 闲时',
      'platform': '阶跃星辰',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 199.65,
      'currency': '¥',
      'feeCny': 199.65,
      'dm': 1,
      'models': [
        {
          'm': 'Step 5',
          't': '',
          'u': 0.1827,
          'q': [
            167,
            301.4,
            1092.5,
            1425
          ],
          's': 'r',
          'w': 'standard',
          'b': '阶跃星辰',
          'p': [
            7,
            0.7,
            20
          ],
          'd': '2026-12-02'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.021,
          'q': [
            787.4,
            1522.2,
            9514,
            17838.7
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-23'
        }
      ]
    },
    {
      'slug': 'ra-阶跃星辰-step-plan-max-399',
      'name': 'Step Plan Max (¥399)',
      'platform': '阶跃星辰',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 400.25,
      'currency': '¥',
      'feeCny': 400.25,
      'dm': 1,
      'models': [
        {
          'm': 'Step 3.5 Flash',
          't': '',
          'u': 0.0334,
          'q': [
            2963.6,
            4906.9,
            11972.8,
            13730.3
          ],
          's': 'r',
          'w': 'lowCache',
          'b': '阶跃星辰',
          'p': [
            0.7,
            0.14,
            2.1
          ],
          'd': '2026-11-20'
        },
        {
          'm': 'Step 3.7 Flash',
          't': '',
          'u': 0.0672,
          'q': [
            1539.2,
            2524.3,
            5953.6,
            6771.3
          ],
          's': 'r',
          'w': 'lowCache',
          'b': '阶跃星辰',
          'p': [
            1.35,
            0.27,
            8.1
          ],
          'd': '2026-11-20'
        }
      ]
    },
    {
      'slug': 'ra-阶跃星辰-step-plan-max-399-闲时',
      'name': 'Step Plan Max (¥399) 闲时',
      'platform': '阶跃星辰',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 400.25,
      'currency': '¥',
      'feeCny': 400.25,
      'dm': 1,
      'models': [
        {
          'm': 'Step 5',
          't': '',
          'u': 0.1465,
          'q': [
            417.5,
            753.4,
            2731.2,
            3562.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '阶跃星辰',
          'p': [
            7,
            0.7,
            20
          ],
          'd': '2026-12-02'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0168,
          'q': [
            1968.4,
            3805.6,
            23784.9,
            44596.6
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-23'
        }
      ]
    },
    {
      'slug': 'ra-阶跃星辰-step-plan-mini-老客-49',
      'name': 'Step Plan Mini (老客 ¥49)',
      'platform': '阶跃星辰',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 49.16,
      'currency': '¥',
      'feeCny': 49.16,
      'dm': 1,
      'models': [
        {
          'm': 'Step 3.5 Flash',
          't': '',
          'u': 0.2053,
          'q': [
            59.3,
            98.1,
            239.5,
            274.6
          ],
          's': 'r',
          'w': 'lowCache',
          'b': '阶跃星辰',
          'p': [
            0.7,
            0.14,
            2.1
          ],
          'd': '2026-11-20'
        },
        {
          'm': 'Step 3.7 Flash',
          't': '',
          'u': 0.4128,
          'q': [
            30.8,
            50.5,
            119.1,
            135.4
          ],
          's': 'r',
          'w': 'lowCache',
          'b': '阶跃星辰',
          'p': [
            1.35,
            0.27,
            8.1
          ],
          'd': '2026-11-20'
        }
      ]
    },
    {
      'slug': 'ra-阶跃星辰-step-plan-mini-老客-49-闲时',
      'name': 'Step Plan Mini (老客 ¥49) 闲时',
      'platform': '阶跃星辰',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 49.16,
      'currency': '¥',
      'feeCny': 49.16,
      'dm': 1,
      'models': [
        {
          'm': 'Step 5',
          't': '',
          'u': 0.9004,
          'q': [
            8.4,
            15.1,
            54.6,
            71.3
          ],
          's': 'r',
          'w': 'standard',
          'b': '阶跃星辰',
          'p': [
            7,
            0.7,
            20
          ],
          'd': '2026-12-02'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.1033,
          'q': [
            39.4,
            76.1,
            475.7,
            891.9
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-23'
        }
      ]
    },
    {
      'slug': 'ra-阶跃星辰-step-plan-max-老客-699',
      'name': 'Step Plan Max (老客 ¥699)',
      'platform': '阶跃星辰',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 701.22,
      'currency': '¥',
      'feeCny': 701.22,
      'dm': 1,
      'models': [
        {
          'm': 'Step 3.5 Flash',
          't': '',
          'u': 0.0293,
          'q': [
            5927.1,
            9813.8,
            23945.6,
            27460.5
          ],
          's': 'r',
          'w': 'lowCache',
          'b': '阶跃星辰',
          'p': [
            0.7,
            0.14,
            2.1
          ],
          'd': '2026-11-20'
        },
        {
          'm': 'Step 3.7 Flash',
          't': '',
          'u': 0.0589,
          'q': [
            3078.4,
            5048.6,
            11907.2,
            13542.5
          ],
          's': 'r',
          'w': 'lowCache',
          'b': '阶跃星辰',
          'p': [
            1.35,
            0.27,
            8.1
          ],
          'd': '2026-11-20'
        }
      ]
    },
    {
      'slug': 'ra-阶跃星辰-step-plan-max-老客-699-闲时',
      'name': 'Step Plan Max (老客 ¥699) 闲时',
      'platform': '阶跃星辰',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 701.22,
      'currency': '¥',
      'feeCny': 701.22,
      'dm': 1,
      'models': [
        {
          'm': 'Step 5',
          't': '',
          'u': 0.1284,
          'q': [
            835,
            1506.9,
            5462.4,
            7124.8
          ],
          's': 'r',
          'w': 'standard',
          'b': '阶跃星辰',
          'p': [
            7,
            0.7,
            20
          ],
          'd': '2026-12-02'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0147,
          'q': [
            3936.8,
            7611.2,
            47569.8,
            89193.3
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-23'
        }
      ]
    },
    {
      'slug': 'ra-小米-mimo-mimo-token-plan-lite-日间',
      'name': 'MiMo Token Plan Lite 日间',
      'platform': '小米 MiMo',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 39,
      'currency': '¥',
      'feeCny': 39,
      'dm': 1,
      'models': [
        {
          'm': 'MiMo V2.6 Pro',
          't': '',
          'u': 0.1799,
          'q': [
            13.6,
            26.8,
            216.8,
            587.6
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.6 Flash',
          't': '',
          'u': 0.0705,
          'q': [
            40.7,
            79.5,
            553.1,
            1176.2
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.5 Pro',
          't': '',
          'u': 0.1314,
          'q': [
            73.4,
            121.6,
            296.7,
            340.3
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            6.8,
            1.36,
            20.4
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.5',
          't': '',
          'u': 0.0517,
          'q': [
            null,
            null,
            754,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': null,
          'x': 1,
          'd': '2026-09-22'
        }
      ]
    },
    {
      'slug': 'ra-小米-mimo-mimo-token-plan-standard-日间',
      'name': 'MiMo Token Plan Standard 日间',
      'platform': '小米 MiMo',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 99,
      'currency': '¥',
      'feeCny': 99,
      'dm': 1,
      'models': [
        {
          'm': 'MiMo V2.6 Pro',
          't': '',
          'u': 0.1701,
          'q': [
            36.4,
            71.9,
            582,
            1577.3
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.6 Flash',
          't': '',
          'u': 0.0667,
          'q': [
            109.2,
            213.1,
            1483.3,
            3154.2
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.5 Pro',
          't': '',
          'u': 0.1243,
          'q': [
            197.2,
            326.4,
            796.5,
            913.5
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            6.8,
            1.36,
            20.4
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.5',
          't': '',
          'u': 0.049,
          'q': [
            null,
            null,
            2022,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': null,
          'x': 1,
          'd': '2026-09-22'
        }
      ]
    },
    {
      'slug': 'ra-小米-mimo-mimo-token-plan-pro-日间',
      'name': 'MiMo Token Plan Pro 日间',
      'platform': '小米 MiMo',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 329,
      'currency': '¥',
      'feeCny': 329,
      'dm': 1,
      'models': [
        {
          'm': 'MiMo V2.6 Pro',
          't': '',
          'u': 0.1636,
          'q': [
            125.8,
            248.2,
            2010.5,
            5449.3
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.6 Flash',
          't': '',
          'u': 0.0642,
          'q': [
            377.3,
            736.3,
            5124.1,
            10896.1
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.5 Pro',
          't': '',
          'u': 0.1196,
          'q': [
            681.1,
            1127.8,
            2751.8,
            3155.8
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            6.8,
            1.36,
            20.4
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.5',
          't': '',
          'u': 0.0471,
          'q': [
            null,
            null,
            6985,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': null,
          'x': 1,
          'd': '2026-09-22'
        }
      ]
    },
    {
      'slug': 'ra-小米-mimo-mimo-token-plan-max-日间',
      'name': 'MiMo Token Plan Max 日间',
      'platform': '小米 MiMo',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 659,
      'currency': '¥',
      'feeCny': 659,
      'dm': 1,
      'models': [
        {
          'm': 'MiMo V2.6 Pro',
          't': '',
          'u': 0.1519,
          'q': [
            271.4,
            535.6,
            4338.4,
            11758.6
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.6 Flash',
          't': '',
          'u': 0.0596,
          'q': [
            814.2,
            1588.9,
            11058.1,
            23514.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.5 Pro',
          't': '',
          'u': 0.111,
          'q': [
            1469.8,
            2433.6,
            5938,
            6809.6
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            6.8,
            1.36,
            20.4
          ],
          'd': '2026-09-22'
        },
        {
          'm': 'MiMo V2.5',
          't': '',
          'u': 0.0437,
          'q': [
            null,
            null,
            15074,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': null,
          'x': 1,
          'd': '2026-09-22'
        }
      ]
    },
    {
      'slug': 'ra-阿里-百炼-阿里云百炼-token-plan-lite-39',
      'name': '阿里云百炼 Token Plan Lite (¥39)',
      'platform': '阿里·百炼',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 39.1,
      'currency': '¥',
      'feeCny': 39.1,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen4 Max',
          't': '',
          'u': 1.4218,
          'q': [
            2.9,
            5.5,
            27.5,
            42.5
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': [
            10,
            0.5,
            30
          ],
          'd': '2026-11-16'
        },
        {
          'm': 'Qwen3.8 Max',
          't': '',
          'u': 0.3781,
          'q': [
            null,
            null,
            103.4,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-11-09'
        },
        {
          'm': 'Qwen3.8 Flash',
          't': '',
          'u': 0.0255,
          'q': [
            null,
            null,
            1532.6,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-11-09'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0329,
          'q': [
            98.4,
            190.3,
            1189.2,
            2229.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-11-19'
        },
        {
          'm': 'GLM 5.3',
          't': '',
          'u': 0.4786,
          'q': [
            19.2,
            32.1,
            81.7,
            94.7
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-11-09'
        }
      ]
    },
    {
      'slug': 'ra-阿里-百炼-阿里云百炼-token-plan-essential-79',
      'name': '阿里云百炼 Token Plan Essential (¥79)',
      'platform': '阿里·百炼',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 79.22,
      'currency': '¥',
      'feeCny': 79.22,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen4 Max',
          't': '',
          'u': 1.2819,
          'q': [
            6.6,
            12.4,
            61.8,
            95.6
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': [
            10,
            0.5,
            30
          ],
          'd': '2026-11-16'
        },
        {
          'm': 'Qwen3.8 Max',
          't': '',
          'u': 0.3406,
          'q': [
            null,
            null,
            232.6,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-11-09'
        },
        {
          'm': 'Qwen3.8 Flash',
          't': '',
          'u': 0.023,
          'q': [
            null,
            null,
            3448.3,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-11-09'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0296,
          'q': [
            221.4,
            428.1,
            2675.8,
            5017.1
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-11-09'
        },
        {
          'm': 'GLM 5.3',
          't': '',
          'u': 0.431,
          'q': [
            43.1,
            72.2,
            183.8,
            213.1
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-11-09'
        }
      ]
    },
    {
      'slug': 'ra-阿里-百炼-阿里云百炼-token-plan-standard-139',
      'name': '阿里云百炼 Token Plan Standard (¥139)',
      'platform': '阿里·百炼',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 139.47,
      'currency': '¥',
      'feeCny': 139.47,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen4 Max',
          't': '',
          'u': 1.2702,
          'q': [
            11.7,
            22.1,
            109.8,
            169.9
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': [
            10,
            0.5,
            30
          ],
          'd': '2026-11-16'
        },
        {
          'm': 'Qwen3.8 Max',
          't': '',
          'u': 0.3374,
          'q': [
            null,
            null,
            413.4,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-11-09'
        },
        {
          'm': 'Qwen3.8 Flash',
          't': '',
          'u': 0.0228,
          'q': [
            null,
            null,
            6130.3,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-11-09'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0293,
          'q': [
            393.7,
            761.1,
            4757,
            8919.4
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-11-09'
        },
        {
          'm': 'GLM 5.3',
          't': '',
          'u': 0.4268,
          'q': [
            76.7,
            128.4,
            326.8,
            378.8
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-11-09'
        }
      ]
    },
    {
      'slug': 'ra-阿里-百炼-阿里云百炼-token-plan-pro-312',
      'name': '阿里云百炼 Token Plan Pro (¥312)',
      'platform': '阿里·百炼',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 313,
      'currency': '¥',
      'feeCny': 313,
      'dm': 1,
      'models': [
        {
          'm': 'Qwen4 Max',
          't': '',
          'u': 1.1398,
          'q': [
            29.2,
            55.2,
            274.6,
            424.7
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': [
            10,
            0.5,
            30
          ],
          'd': '2026-11-16'
        },
        {
          'm': 'Qwen3.8 Max',
          't': '',
          'u': 0.3028,
          'q': [
            null,
            null,
            1033.6,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-11-09'
        },
        {
          'm': 'Qwen3.8 Flash',
          't': '',
          'u': 0.0204,
          'q': [
            null,
            null,
            15325.7,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': '通义千问',
          'p': null,
          'x': 1,
          'd': '2026-11-09'
        },
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0263,
          'q': [
            984.2,
            1902.8,
            11892.5,
            22298.4
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-11-09'
        },
        {
          'm': 'GLM 5.3',
          't': '',
          'u': 0.3831,
          'q': [
            191.7,
            321,
            817,
            947
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            9.52,
            1.768,
            29.92
          ],
          'd': '2026-11-09'
        }
      ]
    },
    {
      'slug': 'ra-deepseek-opendesign-go',
      'name': 'OpenDesign Go',
      'platform': 'DeepSeek',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 68,
      'currency': '¥',
      'feeCny': 68,
      'dm': 0,
      'models': [
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0143,
          'q': [
            393.7,
            761.1,
            4757,
            8919.4
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-11-23'
        },
        {
          'm': 'DeepSeek V4.1 Flash Eco',
          't': '',
          'u': 0.006,
          'q': [
            null,
            null,
            11387.2,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': null,
          'x': 1,
          'd': '2026-11-23'
        },
        {
          'm': 'MiniMax M3.1 Flash',
          't': '',
          'u': 0.0241,
          'q': [
            null,
            null,
            2816.9,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'MiniMax',
          'p': null,
          'x': 1,
          'd': '2026-11-23'
        },
        {
          'm': 'MiMo V2.6 Pro',
          't': '',
          'u': 0.1241,
          'q': [
            34.3,
            67.7,
            548,
            1485.4
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            2.958,
            0.0245,
            5.916
          ],
          'd': '2026-11-23'
        },
        {
          'm': 'MiMo V2.6 Flash',
          't': '',
          'u': 0.0471,
          'q': [
            106.4,
            207.6,
            1444.8,
            3072.3
          ],
          's': 'r',
          'w': 'standard',
          'b': '小米 MiMo',
          'p': [
            0.952,
            0.019,
            1.904
          ],
          'd': '2026-11-23'
        },
        {
          'm': 'DeepSeek V4 Pro',
          't': '',
          'u': 0.1371,
          'q': [
            45,
            86.3,
            496,
            857.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            8.976,
            0.2992,
            26.928
          ],
          'd': '2026-11-23'
        },
        {
          'm': 'DeepSeek V4 Flash',
          't': '',
          'u': 0.045,
          'q': [
            135.1,
            259.5,
            1512.3,
            2649.5
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.992,
            0.0952,
            8.976
          ],
          'd': '2026-11-23'
        },
        {
          'm': 'GLM 5.3 Flash',
          't': '',
          'u': 0.0214,
          'q': [
            789.6,
            1306,
            3174.3,
            3636.7
          ],
          's': 'r',
          'w': 'standard',
          'b': '智谱 GLM',
          'p': [
            1.02,
            0.204,
            3.4
          ],
          'd': '2026-11-23'
        },
        {
          'm': 'Kimi K2.7 Code',
          't': '',
          'u': 0.2758,
          'q': [
            62.1,
            102.5,
            246.6,
            281.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'Kimi',
          'p': [
            6.46,
            1.292,
            27.2
          ],
          'd': '2026-11-23'
        },
        {
          'm': 'Hy4 Preview',
          't': '',
          'u': 0.1019,
          'q': [
            71.2,
            134.4,
            667.2,
            1030.1
          ],
          's': 'r',
          'w': 'standard',
          'b': '腾讯混元',
          'p': [
            5.6712,
            0.2856,
            17.0068
          ],
          'd': '2026-11-23'
        },
        {
          'm': 'DeepSeek V4 Flash Vision Exp',
          't': '',
          'u': 0.0353,
          'q': [
            null,
            null,
            1924.3,
            null
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': null,
          'x': 1,
          'd': '2026-11-23'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-go-cn-闲时',
      'name': 'MiniMax M Plan Go (CN) 闲时',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 49.16,
      'currency': '¥',
      'feeCny': 49.16,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0529,
          'q': [
            76.9,
            148.7,
            929.6,
            1743
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-13'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-go-cn-annual-闲时',
      'name': 'MiniMax M Plan Go (CN Annual) 闲时',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 40.94,
      'currency': '¥',
      'feeCny': 40.94,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.044,
          'q': [
            76.9,
            148.7,
            929.6,
            1743
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-13'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-explore-cn-闲时',
      'name': 'MiniMax M Plan Explore (CN) 闲时',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 119.34,
      'currency': '¥',
      'feeCny': 119.34,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0428,
          'q': [
            230.8,
            446.2,
            2788.8,
            5229
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-13'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-explore-cn-annual-闲时',
      'name': 'MiniMax M Plan Explore (CN Annual) 闲时',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 99.48,
      'currency': '¥',
      'feeCny': 99.48,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0357,
          'q': [
            230.8,
            446.2,
            2788.8,
            5229
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-13'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-build-cn-闲时',
      'name': 'MiniMax M Plan Build (CN) 闲时',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 470.49,
      'currency': '¥',
      'feeCny': 470.49,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0422,
          'q': [
            923.2,
            1784.8,
            11155.1,
            20915.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-13'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-build-cn-annual-闲时',
      'name': 'MiniMax M Plan Build (CN Annual) 闲时',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 392.09,
      'currency': '¥',
      'feeCny': 392.09,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0351,
          'q': [
            923.2,
            1784.8,
            11155.1,
            20915.8
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-13'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-scale-cn-闲时',
      'name': 'MiniMax M Plan Scale (CN) 闲时',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 1303.08,
      'currency': '¥',
      'feeCny': 1303.08,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0425,
          'q': [
            2538.7,
            4908.2,
            30676.5,
            57518.5
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-13'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-scale-cn-annual-闲时',
      'name': 'MiniMax M Plan Scale (CN Annual) 闲时',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 1085.89,
      'currency': '¥',
      'feeCny': 1085.89,
      'dm': 1,
      'models': [
        {
          'm': 'DeepSeek V4.1 Flash',
          't': '',
          'u': 0.0354,
          'q': [
            2538.7,
            4908.2,
            30676.5,
            57518.5
          ],
          's': 'r',
          'w': 'standard',
          'b': 'DeepSeek',
          'p': [
            2.04,
            0.0408,
            8.16
          ],
          'd': '2026-12-13'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-go-cn-annual',
      'name': 'MiniMax M Plan Go (CN Annual)',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 40.94,
      'currency': '¥',
      'feeCny': 40.94,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax M3.1 Flash Preview',
          't': '',
          'u': 0.0256,
          'q': [
            null,
            null,
            1598,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': null,
          'x': 1,
          'd': '2026-10-01'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-explore-cn-annual',
      'name': 'MiniMax M Plan Explore (CN Annual)',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 99.48,
      'currency': '¥',
      'feeCny': 99.48,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax M3.1 Flash Preview',
          't': '',
          'u': 0.0208,
          'q': [
            null,
            null,
            4794.1,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': null,
          'x': 1,
          'd': '2026-10-01'
        }
      ]
    },
    {
      'slug': 'ra-minimax-minimax-m-plan-build-cn-annual',
      'name': 'MiniMax M Plan Build (CN Annual)',
      'platform': 'MiniMax',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 392.09,
      'currency': '¥',
      'feeCny': 392.09,
      'dm': 1,
      'models': [
        {
          'm': 'MiniMax M3.1 Flash Preview',
          't': '',
          'u': 0.0204,
          'q': [
            null,
            null,
            19176.4,
            null
          ],
          's': 'r',
          'w': 'measured',
          'b': 'MiniMax',
          'p': null,
          'x': 1,
          'd': '2026-10-01'
        }
      ]
    },
    {
      'slug': 'ra-cursor-cursor-ultra-standard',
      'name': 'Cursor Ultra (Standard)',
      'platform': 'Cursor',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 1360,
      'currency': '¥',
      'feeCny': 1360,
      'dm': 0,
      'models': [
        {
          'm': 'Composer 2.5',
          't': '',
          'u': 0.07,
          'q': [
            8571.4,
            12142.8,
            19428.5,
            20523.1
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Cursor',
          'p': [
            3.4,
            1.36,
            17
          ],
          'd': '2026-08-26~2026-09-05'
        }
      ]
    },
    {
      'slug': 'ra-cursor-cursor-pro-standard',
      'name': 'Cursor Pro (Standard)',
      'platform': 'Cursor',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 136,
      'currency': '¥',
      'feeCny': 136,
      'dm': 0,
      'models': [
        {
          'm': 'Composer 2.5',
          't': '',
          'u': 0.1152,
          'q': [
            520.7,
            737.7,
            1180.3,
            1246.8
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Cursor',
          'p': [
            3.4,
            1.36,
            17
          ],
          'd': '2026-08-27'
        }
      ]
    },
    {
      'slug': 'ra-cursor-cursor-pro-standard-2',
      'name': 'Cursor Pro+ (Standard)',
      'platform': 'Cursor',
      'status': 'open',
      'billing': 'subscription',
      'origin': 'realapi',
      'fee': 408,
      'currency': '¥',
      'feeCny': 408,
      'dm': 0,
      'models': [
        {
          'm': 'Composer 2.5',
          't': '',
          'u': 0.0787,
          'q': [
            2285.7,
            3238.1,
            5181,
            5472.8
          ],
          's': 'r',
          'w': 'measured',
          'b': 'Cursor',
          'p': [
            3.4,
            1.36,
            17
          ],
          'd': '2026-08-26~2026-09-05'
        }
      ]
    }
  ]
};
