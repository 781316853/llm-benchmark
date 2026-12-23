// 模型 API 标价抓取与维护(data/pricing.js)
// 主源 codingplan.fyi(开源 MIT)plans.json 里每个 plan×model 的 pricing 字段:
// 输入 / 缓存输入 / 输出三档单价($/百万 token)与对应人民币值,以及顶层 workload
// (cacheHitRate / outputRatio / tokensPerRequest)。2026-11 上游已把原 plan-models.json
// 的 planModels 并入 plans.json(旧地址 404),这里改为从 plans[].planModels 展平。
// 补缺:主源没收录的「排名模型(总览命中≥4榜)」,用 models.dev/api.json 官方 provider
//   优先、openrouter 兜底精确匹配补齐;只补空缺、不覆盖主源,每条价格记 priceSource。
// 用途:总览矩阵「性价比」列 —— 按 1M token 实际编程比例折算「每百万 token 综合成本」,
//   再与综合分相除得性价比指数。
//   综合成本 = cacheHitRate×缓存输入价 + (1−cacheHitRate−outputRatio)×输入价 + outputRatio×输出价
//   (源站 workload 实测为 cacheHitRate 0.95 / outputRatio 0.005,即 95% 缓存命中、0.5% 输出占比)
// 只保留可比计价:currency 为 "$"(按汇率折人民币)或 "¥" 的档位;其余 currency=null 的是
//   各平台的「积分 / Credits / AFP / Token」额度单位(inputPerM 出现 450、1000000、300000000
//   这类值),与人民币单价不同量纲,不参与折算。
// 同一 modelSlug 常有多条 pricing(不同平台 / 上下文档 ≤272K·>272K / 谷峰档 / 高速档),
//   取「(输入|缓存|输出) 三元组出现次数最多者」(并列取字典序最小)作为该模型的标准价 ——
//   实测该法能剔除 UltraSpeed 之类的高价档,得到与源站标价一致的结果。
// 与 codingplan.js 同模式:在 fetch_all.js 末尾旁路调用,不进基准 registry(避免污染
//   data/quality.js 的校验),fail-soft 失败由 fetch_all.js 兜底保留旧文件。
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const CONFIG = require("./config");
const transport = require("./transport");
const writers = require("./writers");
const modelMap = require("./model-map");

// 币种 → 人民币汇率:¥/￥/CNY/RMB=1;$ /USD/US$=usdToCnyRate;其余(含 null/undefined)不识别
function currencyRate(currency, usdToCnyRate) {
  var c = String(currency == null ? "" : currency).trim().toUpperCase();
  if (["¥", "￥", "CNY", "RMB"].indexOf(c) >= 0) return 1;
  if (["$", "USD", "US$"].indexOf(c) >= 0) return usdToCnyRate;
  return null;
}
// 正数校验(0 不作有效单价;$0 只在免费档出现,不参与性价比计算)
function positiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
}
// 非负校验:缓存输入价允许为 0(部分平台不计缓存价)
function nonNegativeNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}
// 保留 6 位小数,消除浮点尾差(输出文件按值去重/比对,尾差会让每日刷新产生假变更)
function round6(n) { return Math.round(n * 1e6) / 1e6; }

// 厂商官网价种子:主源(codingplan.fyi)与 models.dev 都无价时的兜底,只补缺、不覆盖已有价。
// 单位与 models[] 一致(人民币/百万 token);costPerM 仍按本次 workload 现算,不写死。
// 2026-11-11:主源 plan-models.json 自 2026-10 起 404,新增模型只能按厂商官网标价人工转录。
// Muse Wonder Full 不设种子:Meta 只通过 Muse Code 订阅提供,无公开 API 价,订阅价无法折算成每百万 token 成本。
const OFFICIAL_PRICE_SEEDS = [
  {
    id: "GPT-6.1 Terra",
    slug: "gpt-6-1-terra",
    currency: "USD",
    inputPerM: 1,
    cachePerM: 0.05,
    outputPerM: 5,
    priceSource: "official:openai",
    note: "OpenAI 标准 API 价 $1 / 缓存输入 $0.05 / 输出 $5 每百万 token(2026-10-27),按源站汇率折算人民币"
  },
  {
    id: "Kimi K3.1 Pro",
    slug: "kimi-k3.1-pro",
    currency: "CNY",
    inputPerM: 13,
    cachePerM: 1.3,
    outputPerM: 68,
    priceSource: "official:moonshot",
    note: "Moonshot 标准 API 价 ¥13 / 缓存命中 ¥1.30 / 输出 ¥68 每百万 token(2026-10-24;Highspeed 双倍不采用)"
  },
  {
    // 阶跃星辰 Step 5 正式版(2026-12-01 发布,模型 ID step-5);官方定价页 step-5 与
    // step-5-preview 同价,Preview 条目已在主源收录,正式版由本种子补齐「性价比」列所需价格。
    id: "Step 5",
    slug: "step-5",
    currency: "CNY",
    inputPerM: 7,
    cachePerM: 0.7,
    outputPerM: 20,
    priceSource: "official:stepfun",
    note: "阶跃星辰开放平台标准 API 价 ¥7 / 缓存命中 ¥0.70 / 输出 ¥20 每百万 token(2026-12-01,与 step-5-preview 同价)"
  },
  {
    // DeepSeek V4.1 Flash 1214(2026-12-14 发布,模型 ID 仍为 deepseek-flash);官方定价页空闲时段价,高峰翻倍。
    id: "DeepSeek V4.1 Flash 1214",
    slug: "deepseek-v4-1-flash-1214",
    currency: "CNY",
    inputPerM: 1,
    cachePerM: 0.02,
    outputPerM: 4,
    priceSource: "official:deepseek",
    note: "DeepSeek 官方定价页(2026-12-14)空闲时段价 ¥1 / 缓存命中 ¥0.02 / 输出 ¥4 每百万 token;高峰时段(工作日 9-12/14-18)翻倍 ¥2/¥0.04/¥8"
  },
  {
    // Gemini 4 Helium(2026-12-18 发布):官方博客 API 价 $1.50 输入 / $7.50 输出;缓存输入按 Gemini 4 系列同价档 $0.075。
    id: "Gemini 4 Helium",
    slug: "gemini-4-helium",
    currency: "USD",
    inputPerM: 1.5,
    cachePerM: 0.075,
    outputPerM: 7.5,
    priceSource: "official:google",
    note: "Google 官方博客 $1.50 输入 / $7.50 输出每百万 token(2026-12-18,1M 上下文);缓存输入按 Gemini 4 系列站内同档 $0.075 计,按源站汇率折算人民币"
  },
  {
    // Claude Opus 5.6(2026-12-21 发布):官方公告定价与 Opus 5.5 相同($4 输入 / $20 输出);
    // 缓存输入取 models.dev Anthropic 官方 provider 同模型 cache_read $0.20。
    id: "Claude Opus 5.6",
    slug: "claude-opus-5-6",
    currency: "USD",
    inputPerM: 4,
    cachePerM: 0.2,
    outputPerM: 20,
    priceSource: "official:anthropic",
    note: "Anthropic 官方公告 $4 输入 / $20 输出每百万 token(2026-12-21,与 Opus 5.5 同价);缓存输入按 models.dev Anthropic 官方 provider 同模型 cache_read $0.20 计,按源站汇率折算人民币"
  },
  {
    // Claude Sonnet 5.6(2026-12-21 发布):官方公告定价与 Sonnet 5.5 相同($2 输入 / $10 输出);
    // 缓存输入取 models.dev Anthropic 官方 provider 同模型 cache_read $0.10。
    id: "Claude Sonnet 5.6",
    slug: "claude-sonnet-5-6",
    currency: "USD",
    inputPerM: 2,
    cachePerM: 0.1,
    outputPerM: 10,
    priceSource: "official:anthropic",
    note: "Anthropic 官方公告 $2 输入 / $10 输出每百万 token(2026-12-21,与 Sonnet 5.5 同价);缓存输入按 models.dev Anthropic 官方 provider 同模型 cache_read $0.10 计,按源站汇率折算人民币"
  }
];

// 单条 pricing 归一为人民币三档单价;不可比(币种不识别/字段缺失)返回 null
function normalizePricing(pricing, usdToCnyRate) {
  if (!pricing || typeof pricing !== "object") return null;
  var rate = currencyRate(pricing.currency, usdToCnyRate);
  if (rate == null) return null;
  var input = positiveNumber(pricing.inputPerM);
  var output = positiveNumber(pricing.outputPerM);
  var cache = nonNegativeNumber(pricing.cachePerM);
  if (input == null || output == null || cache == null) return null;
  // 源站已给人民币字段时优先直采(与源站自身口径一致),缺失再按汇率折算
  var inputCny = positiveNumber(pricing.inputCnyPerM);
  var cacheCny = (pricing.cacheCnyPerM === 0) ? 0 : positiveNumber(pricing.cacheCnyPerM);
  var outputCny = positiveNumber(pricing.outputCnyPerM);
  return {
    input: round6(inputCny != null ? inputCny : input * rate),
    cache: round6(cacheCny != null ? cacheCny : cache * rate),
    output: round6(outputCny != null ? outputCny : output * rate)
  };
}

// 同一 modelSlug 的多条单价取众数:键为三元组,并列时取字典序最小(结果确定,不随抓取顺序漂移)
function pickMode(list) {
  var bucket = {};
  list.forEach(function (p) {
    var k = p.input + "|" + p.cache + "|" + p.output;
    if (!bucket[k]) bucket[k] = { key: k, n: 0, price: p };
    bucket[k].n++;
  });
  var keys = Object.keys(bucket).sort();
  var best = null;
  keys.forEach(function (k) {
    var b = bucket[k];
    if (!best || b.n > best.n) best = b;
  });
  return best ? best.price : null;
}

// ===== 排名模型与 models.dev 缺价补齐 =====
// 排名模型口径复用前端 js/data.js 的 unified():在共享 sandbox 里加载同一批数据文件,
// 取 benchCount>=4 的 canonical id,避免脚本与页面各维护一套「命中≥4榜」判定。
var RANKED_SOURCE_FILES = [
  "data/models.js",
  "data/models-auto.js",
  "data/deepswe.js", "data/deepswe_v10.js",
  "data/llm2014.js", "data/arena_webdev.js",
  "data/tbench.js", "data/tbench_v3.js", "data/tbench_v2.js",
  "data/arenaofbias.js", "data/modeldial.js",
  "data/octathlon.js", "data/hle.js",
  "js/data.js"
];

// 只加载仓库内受版本控制的 data/*.js 与 js/data.js(不拼接外部内容)
function loadSharedWindow(files) {
  // data/*.js 与 js/data.js 都通过 window.* 读写;让 window 指回同一 sandbox
  var w = {};
  w.window = w;
  vm.createContext(w);
  files.forEach(function (rel) {
    var p = path.join(CONFIG.ROOT, rel);
    if (!fs.existsSync(p)) return;
    vm.runInContext(fs.readFileSync(p, "utf8"), w, { filename: rel });
  });
  return w;
}

function rankedModelIds() {
  var w = loadSharedWindow(RANKED_SOURCE_FILES);
  if (!w.D || typeof w.D.unified !== "function") {
    throw new Error("js/data.js 未导出 window.D.unified");
  }
  var unified = w.D.unified();
  return Object.keys(unified).filter(function (id) { return unified[id].benchCount >= 4; });
}

// models.dev 价表索引:归一键 -> { provider, key, cost };同一键取 provider 优先级最高者
function modelsDevIndex(doc) {
  var priority = CONFIG.pricing.modelsDevProviderPriority;
  var rank = {};
  priority.forEach(function (p, i) { rank[p] = i; });
  var idx = {};
  Object.keys(doc || {}).forEach(function (provider) {
    if (rank[provider] == null) return;
    var models = doc[provider] && doc[provider].models;
    if (!models) return;
    Object.keys(models).forEach(function (key) {
      var m = models[key];
      if (!m || !m.cost) return;
      // 0/缺失单价的档位不参与索引,让低优先级 provider 的有效价有机会命中
      if (positiveNumber(m.cost.input) == null || positiveNumber(m.cost.output) == null) return;
      // openrouter 等 provider 的 key 形如 vendor/model,匹配时同时索引末段
      var keys = [key];
      var slash = key.lastIndexOf("/");
      if (slash >= 0) keys.push(key.slice(slash + 1));
      keys.forEach(function (k) {
        var nk = modelMap.norm(k);
        if (!nk) return;
        var prev = idx[nk];
        if (!prev || rank[provider] < rank[prev.provider]) {
          idx[nk] = { provider: provider, key: key, cost: m.cost };
        }
      });
    });
  });
  return idx;
}

// canonical id + 别名表里的全部写法 -> 归一候选键
function pricingKeyCandidates(id) {
  var entry = null;
  (modelMap.MODEL_MAP().canonical || []).forEach(function (c) {
    if (c.id === id) entry = c;
  });
  var seen = {};
  [id].concat((entry && entry.aliases) || []).forEach(function (raw) {
    modelMap.keyCandidates(raw).forEach(function (k) { if (k) seen[k] = 1; });
  });
  return Object.keys(seen);
}

// models.dev cost(USD/百万 token)-> 人民币三档单价。
// 缺 cache_read 时保守按输入价折算,避免把 95% 缓存命中算成免费、虚高性价比。
function normalizeModelsDevPricing(cost, usdToCnyRate) {
  if (!cost || typeof cost !== "object") return null;
  var input = positiveNumber(cost.input);
  var output = positiveNumber(cost.output);
  if (input == null || output == null) return null;
  var cache = nonNegativeNumber(cost.cache_read);
  if (cache == null) cache = input;
  return {
    input: round6(input * usdToCnyRate),
    cache: round6(cache * usdToCnyRate),
    output: round6(output * usdToCnyRate)
  };
}

// 主入口
async function updatePricing() {
  var cfg = CONFIG.pricing;
  // 汇率与单价表分属两个 URL,由 transport 按 host 自动串行限流
  var texts = {};
  for (var key of ["configUrl", "plansUrl"]) {
    texts[key] = await transport.fetchWithRetry(cfg[key]);
  }
  var config = JSON.parse(texts.configUrl);
  var doc = JSON.parse(texts.plansUrl);

  var usdToCnyRate = positiveNumber(config && config.usdToCnyRate) || cfg.fallbackUsdToCny;

  // 折算系数:优先用源站 workload(口径变了要看得见,不能静默沿用旧常量)
  var wl = (doc && doc.workload) || {};
  var cacheHitRate = (typeof wl.cacheHitRate === "number" && Number.isFinite(wl.cacheHitRate))
    ? wl.cacheHitRate : cfg.fallbackCacheHitRate;
  var outputRatio = (typeof wl.outputRatio === "number" && Number.isFinite(wl.outputRatio))
    ? wl.outputRatio : cfg.fallbackOutputRatio;
  if (cacheHitRate !== cfg.fallbackCacheHitRate || outputRatio !== cfg.fallbackOutputRatio) {
    console.warn("[pricing] ⚠ 源站 workload 口径已变化:cacheHitRate=" + cacheHitRate +
      " outputRatio=" + outputRatio + "(原为 " + cfg.fallbackCacheHitRate + " / " +
      cfg.fallbackOutputRatio + "),已按源站新口径折算");
  }
  var restRatio = 1 - cacheHitRate - outputRatio;   // 未命中缓存的输入占比,当前 0.045

  var rows = [];
  (Array.isArray(doc && doc.plans) ? doc.plans : []).forEach(function (p) {
    (p && Array.isArray(p.planModels) ? p.planModels : []).forEach(function (r) { rows.push(r); });
  });
  if (!rows.length) throw new Error("plans.json 未解析到 planModels");

  var withPricing = 0;
  var bySlug = {};
  var comparable = 0;
  rows.forEach(function (r) {
    if (!r || !r.pricing) return;
    withPricing++;
    var p = normalizePricing(r.pricing, usdToCnyRate);
    if (!p) return;
    comparable++;
    if (!r.modelSlug) return;
    (bySlug[r.modelSlug] = bySlug[r.modelSlug] || []).push(p);
  });

  var models = [];
  var unresolved = 0;
  Object.keys(bySlug).forEach(function (slug) {
    var p = pickMode(bySlug[slug]);
    if (!p) return;
    var canon = modelMap.canon(slug);
    var costPerM = round6(p.cache * cacheHitRate + p.input * restRatio + p.output * outputRatio);
    // 未登记进别名表的 slug 会走自动建档(vendor=其他),其 id 与前端榜单展示名不一致、
    // 前端永远查不到;这类条目仍写入(前端查不到自然忽略),但计数出来便于发现源头改名。
    if (!canon || canon.vendor === "其他") unresolved++;
    models.push({
      id: canon.id,
      slug: slug,
      inputCnyPerM: p.input,
      cacheCnyPerM: p.cache,
      outputCnyPerM: p.output,
      costPerM: costPerM,
      priceSource: "codingplan.fyi"
    });
  });
  // 同一 canonical 命中多个 slug 时(连字符写法差异)取成本更低者,保证 id 唯一
  var byId = {};
  models.forEach(function (m) {
    if (!byId[m.id] || m.costPerM < byId[m.id].costPerM) byId[m.id] = m;
  });

  // 排名模型(命中≥4榜)主源缺价时,用 models.dev 只补空缺,绝不覆盖主源价格
  var ranked = [];
  var rankedKnown = true;
  try { ranked = rankedModelIds(); }
  catch (e) {
    rankedKnown = false;
    console.warn("[pricing] ⚠ 排名模型识别失败,跳过 models.dev 缺价补齐:" + e.message);
  }

  var supplemented = 0;
  var carriedOver = 0;
  if (rankedKnown && ranked.length) {
    var devDoc = null;
    try {
      devDoc = JSON.parse(await transport.fetchWithRetry(cfg.modelsDevUrl));
    } catch (e) {
      console.warn("[pricing] ⚠ models.dev 补价源不可用,沿用上次补价并保留主源价格:" + e.message);
    }
    if (devDoc) {
      var devIdx = modelsDevIndex(devDoc);
      ranked.forEach(function (id) {
        if (byId[id]) return;
        var hit = null;
        var keys = pricingKeyCandidates(id);
        for (var i = 0; i < keys.length; i++) {
          if (devIdx[keys[i]]) { hit = devIdx[keys[i]]; break; }
        }
        if (!hit) return;
        var p = normalizeModelsDevPricing(hit.cost, usdToCnyRate);
        if (!p) return;
        byId[id] = {
          id: id,
          slug: hit.key,
          inputCnyPerM: p.input,
          cacheCnyPerM: p.cache,
          outputCnyPerM: p.output,
          costPerM: round6(p.cache * cacheHitRate + p.input * restRatio + p.output * outputRatio),
          priceSource: "models.dev:" + hit.provider
        };
        supplemented++;
      });
    }
    // 本次没匹配到(源站不可用 / 键改名)时不把已有性价比清空:沿用上一版补价条目
    var prev = writers.loadJsGlobal(cfg.outFile, cfg.windowVar);
    var prevSup = {};
    ((prev && prev.models) || []).forEach(function (m) {
      if (m && m.id && /^models\.dev:/.test(m.priceSource || "")) prevSup[m.id] = m;
    });
    ranked.forEach(function (id) {
      if (!byId[id] && prevSup[id]) { byId[id] = prevSup[id]; carriedOver++; }
    });
  }

  // 官方价种子:主源与 models.dev 都缺价时兜底补入;已有价一律不覆盖
  var seeded = 0;
  OFFICIAL_PRICE_SEEDS.forEach(function (s) {
    // 种子 id 以 canonical 的官方写法为准;若 alias 自动建档选出的 canonical 写法与官方名
    // 只在点号/空格/品牌前缀上不同(如 auto id "Claude Opus 5 7" vs 种子 "Claude Opus 5.7"),
    // 先用与前端相同的 canon 规则归到当前 canonical,保证种子挂到正在展示的那一行。
    var cid = s.id;
    try { var c = modelMap.canon(s.id); if (c && c.id) cid = c.id; } catch (e) {}
    if (byId[cid] || byId[s.id]) return;
    var rate = s.currency === "USD" ? usdToCnyRate : 1;
    var input = round6(s.inputPerM * rate);
    var cache = round6(s.cachePerM * rate);
    var output = round6(s.outputPerM * rate);
    byId[cid] = {
      id: cid,
      slug: s.slug,
      inputCnyPerM: input,
      cacheCnyPerM: cache,
      outputCnyPerM: output,
      costPerM: round6(cache * cacheHitRate + input * restRatio + output * outputRatio),
      priceSource: s.priceSource
    };
    seeded++;
  });

  var unique = Object.keys(byId).map(function (k) { return byId[k]; });
  unique.sort(function (a, b) { return b.costPerM - a.costPerM || (a.id < b.id ? -1 : 1); });
  var missing = rankedKnown ? ranked.filter(function (id) { return !byId[id]; }).sort() : [];
  var overLimit = unique.filter(function (m) { return m.costPerM > cfg.costPerMSanityLimit; })
    .map(function (m) { return m.id + "(" + m.costPerM + ")"; });

  var obj = {
    source: "Coding Plan 对比(codingplan.fyi);排名模型缺价由 models.dev / 厂商官网价种子补齐",
    url: cfg.plansUrl,
    supplementUrl: cfg.modelsDevUrl,
    officialUrl: cfg.officialUrl,
    updated: CONFIG.TODAY,
    refreshedAt: CONFIG.REFRESHED_AT,
    usdToCnyRate: usdToCnyRate,
    workload: { cacheHitRate: cacheHitRate, outputRatio: outputRatio },
    formula: "综合成本(¥/百万token) = cacheHitRate×缓存输入价 + (1−cacheHitRate−outputRatio)×输入价 + outputRatio×输出价",
    stats: {
      planModels: rows.length,
      withPricing: withPricing,
      comparable: comparable,
      models: unique.length,
      unresolved: unresolved,
      ranked: rankedKnown ? ranked.length : null,
      supplemented: supplemented,
      carriedOver: carriedOver,
      seeded: seeded,
      missingRanked: rankedKnown ? missing.length : null
    },
    // 两种源都补不到的排名模型:前端「性价比」显示 —;留档便于发现源站漏录/改名
    missingRanked: rankedKnown ? missing : null,
    desc: "模型 API 标价快照(输入 / 缓存输入 / 输出三档单价,¥/百万 token),主源 codingplan.fyi," +
      "排名模型主源缺价时由 models.dev 官方 provider 优先补齐,仍缺价时按厂商官网标准价种子补入(priceSource 标注来源)," +
      "按源站统一工作负载(95% 缓存命中、0.5% 输出占比)折算每百万 token 综合成本,供总览矩阵「性价比」列使用。",
    models: unique
  };
  var header =
    "// 数据源:模型 API 标价主源 codingplan.fyi plans.json(内嵌 planModels);排名模型缺价由 models.dev/api.json 补齐,更新于 " + CONFIG.TODAY + "\n" +
    "// 来源:" + cfg.plansUrl + " + config.json(汇率;" + cfg.modelsDevUrl + " 仅补缺;官方:" + cfg.officialUrl + ")\n" +
    "// 字段说明:models[]=模型级标准价(id=canonical 模型名/slug=源站或 models.dev 键/\n" +
    "//   inputCnyPerM·cacheCnyPerM·outputCnyPerM=输入·缓存输入·输出单价(人民币/百万 token)/\n" +
    "//   costPerM=每百万 token 综合成本/priceSource=价格来源;按 costPerM 降序。\n" +
    "// 口径:" + obj.formula + ";\n" +
    "//   折算系数取自源站 workload(cacheHitRate=" + cacheHitRate + ", outputRatio=" + outputRatio + "),\n" +
    "//   主源仅收 $" + " / ¥ 计价档位(积分·Credits·AFP·Token 额度单位不可比,已丢弃),\n" +
    "//   同 slug 取 (输入|缓存|输出) 三元组众数;美元按汇率 " + usdToCnyRate + " 折算人民币。\n" +
    "// 补缺:排名模型(总览命中≥4榜,判定复用 js/data.js 的 unified())主源无价时,\n" +
    "//   按 models.dev 官方 provider 优先、openrouter 兜底,用 canonical 名/别名精确匹配;\n" +
    "//   补价不覆盖主源;本次未匹配到或补价源不可用时沿用上一版补价;\n" +
    "//   仍缺价的模型按厂商官网价种子补入(OFFICIAL_PRICE_SEEDS,priceSource=official:*),\n" +
    "//   都无价的模型列在 missingRanked。\n" +
    "// 用途:总览矩阵「性价比」列(综合分 ÷ costPerM);价格为快照口径,可能滞后于平台官网。\n";
  writers.writeWindowVar(cfg.outFile, cfg.windowVar, writers.windowVarTemplate(cfg.windowVar, header, obj));

  var costs = unique.map(function (m) { return m.costPerM; });
  var min = costs.length ? Math.min.apply(null, costs) : 0;
  var max = costs.length ? Math.max.apply(null, costs) : 0;
  console.log("[pricing] ✓ " + unique.length + " 个模型有可比标价(planModels " + rows.length +
    " 条,pricing " + withPricing + " 条,可比 " + comparable + " 条;costPerM " + min + " ~ " + max +
    ";排名模型 " + (rankedKnown ? ranked.length : "?") + ",models.dev 补价 " + supplemented +
    (carriedOver ? "(沿用上次 " + carriedOver + ")" : "") +
    (seeded ? ",官网价种子 " + seeded : "") + ")");
  if (unresolved) console.log("[pricing] ! " + unresolved + " 个 slug 未命中别名表(vendor=其他),前端将忽略");
  if (missing.length) console.warn("[pricing] ⚠ " + missing.length + " 个排名模型仍无标价(性价比显示 —):" + missing.join(", "));
  if (overLimit.length) console.warn("[pricing] ⚠ costPerM 超过哨兵上限 " + cfg.costPerMSanityLimit + ":" + overLimit.join(", "));
}

module.exports = { updatePricing: updatePricing };
