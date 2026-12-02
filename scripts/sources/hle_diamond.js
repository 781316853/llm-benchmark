// 数据源:HLE-Diamond(Humanity's Last Exam 的 1,000 题精炼子集)
// 主源:benchlm.ai/benchmarks/hle-diamond(内嵌 __NEXT_DATA__ 全量榜,无工具 · high reasoning)
// 补充源(2026-12-02 起,只补缺不覆盖):
//   1) datalearner HLE-Diamond 详情 API —— 同题集、全档位(max/xhigh/high/medium/low/thinking),
//      带 evidence 与发布日期,转录自发布方成绩(T2);
//   2) BenchLeader 的 AA 复测榜页 —— RSC payload 内含全量 201 个配置(119 个模型),
//      页面表格只渲染前 60 行、翻页是前端状态而非请求;取每模型最高档,并只保留已登记 canon 的模型
//      (未登记的多为榜单独有小模型,补进来也进不了总览矩阵),口径为 AA 自家 harness 复测(T3)。
// 为何要补:主源只收录 25 个模型,缺的是 Grok 4.6 / DeepSeek V4.1 Flash 系列 / Qwen4-Max /
//   Tencent Hy4 / Step 5 / GPT-5.5 等头部模型,总览矩阵该列曾大面积「—」。
// 口径纪律:主源是 high reasoning,补充条目档位可能是 max/xhigh/thinking —— 故合并**只做补缺**,
//   已收录模型的分数一律不动(不能让 max 档覆盖 high 档,否则同列分数不可比);
//   补充条目的档位在页面上逐行标出(见 js/app.js 的 HLE 表)。
// 口径:1,000 题(500 推理 + 500 知识),无工具;与 2500 题全量 HLE 不是同一题集,分数不可直接比较
//   (原 HLE 表已降为备用文件 data/hle.js,前端不再加载)。
// 输出:data/hle_diamond.js(window.HLE_DIAMOND)
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const transport = require("../lib/transport");
const CONFIG = require("../lib/config");
const { parseBenchlmBoard } = require("../lib/parseBenchlmBoard");
const { createTierMerger } = require("../lib/mergeByTier");
const { keyCandidates, MODEL_MAP } = require("../lib/model-map");

const EFFORT_WORDS = /^(max|xhigh|high|medium|low|none|minimal|thinking)$/i;

// 已登记模型键集合(models.js + models-auto.js):用于「只补能进矩阵的模型」。
// 甲案(2026-12-02 定)只补已登记 canon 的模型 —— 未登记的多是榜单独有的小模型
// (Nemotron 3 Nano 4B / Granite 4.2 3B 之类),补进来只会在表里形成永远进不了矩阵的孤立行。
let KNOWN_KEYS = null;
function knownKeys() {
  if (KNOWN_KEYS) return KNOWN_KEYS;
  KNOWN_KEYS = new Set();
  ((MODEL_MAP() || {}).canonical || []).forEach(function (c) {
    [c.id].concat(c.aliases || []).forEach(function (raw) {
      keyCandidates(raw).forEach(function (k) { if (k) KNOWN_KEYS.add(k); });
    });
  });
  return KNOWN_KEYS;
}
function isKnownModel(name) {
  if (!name) return false;
  const keys = keyCandidates(name);
  for (let i = 0; i < keys.length; i++) { if (keys[i] && knownKeys().has(keys[i])) return true; }
  return false;
}

// BenchLeader 的 AA 榜页:RSC payload(self.__next_f)里嵌着**全部** 201 个配置,
// 页面表格只渲染前 60 行、「Show 100 more」只是前端 visibleCount +100(不是请求)。
// 这里把 rows 数组整段取出,每模型取最高档 —— 119 个模型一次 HTTP 拿全,无需浏览器。
function rscPayload(html) {
  const parts = [];
  const re = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    try { parts.push(JSON.parse(m[1])); } catch (e) { /* 跳过无法解析的片段 */ }
  }
  return parts.join("");
}

// 从 RSC 文本里取出 "rows":[...] 的完整数组(括号扫描,跳过字符串内的括号)
function pickRowsArray(rsc) {
  const key = '"rows":[';
  const i = rsc.indexOf(key);
  if (i < 0) return null;
  const start = i + key.length - 1;
  let depth = 0, inStr = false, esc = false;
  for (let j = start; j < rsc.length; j++) {
    const ch = rsc[j];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === "\"") inStr = false;
      continue;
    }
    if (ch === "\"") { inStr = true; continue; }
    if (ch === "[") depth++;
    else if (ch === "]") { depth--; if (depth === 0) return rsc.slice(start, j + 1); }
  }
  return null;
}

function parseBenchleaderRsc(html) {
  const arrText = pickRowsArray(rscPayload(html));
  if (!arrText) return [];
  let rows;
  try { rows = JSON.parse(arrText); }
  catch (e) { throw new Error("RSC rows 解析失败:" + e.message); }
  if (!Array.isArray(rows) || !rows.length) return [];
  const byModel = {};
  rows.forEach(function (r) {
    if (!r || !r.name || typeof r.value !== "number") return;
    const k = String(r.modelId || r.name).toLowerCase();
    if (!byModel[k] || r.value > byModel[k].value) byModel[k] = r;
  });
  return Object.keys(byModel).map(function (k) {
    const r = byModel[k];
    return {
      model: r.name,
      score: r.value,
      effort: r.effort || null,
      org: r.developer || null,
      date: (r.extras && r.extras.Published) || null,
      harness: "No tools"
    };
  });
}

// datalearner 详情 API → 统一记录(每模型取最高档;只要无工具口径,有工具的分数不可比)
function parseDatalearner(text) {
  let data;
  try { data = JSON.parse(text); }
  catch (e) { throw new Error("datalearner JSON 解析失败:" + e.message); }
  const list = (data && data.results) || [];
  const byModel = {};
  list.forEach(function (x) {
    const meta = (x && x.modeMeta) || {};
    if (meta.toolUsage && meta.toolUsage !== "without") return;   // 有工具口径不并入
    const name = String(x.modelAbbrName || x.modelFullName || "").trim();
    const score = Number(x.evalResult);
    if (!name || !isFinite(score)) return;
    const rec = {
      model: name, score: score,
      effort: meta.thinkingModeKey || null,
      org: x.orgName || null,
      date: x.publishTime || null,
      harness: "No tools"
    };
    const k = name.toLowerCase();
    if (!byModel[k] || rec.score > byModel[k].score) byModel[k] = rec;
  });
  return Object.keys(byModel).map(function (k) { return byModel[k]; });
}

// BenchLeader 的 AA 榜页(服务端渲染前 60 个配置)→ 统一记录(每模型取最高档)
// 行结构:序号 | 模型+档位+厂商 | 分数% | Index | 发布日期
function parseBenchleaderAA(html) {
  const rows = transport.parseTableRows(html);
  const strip = function (s) { return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); };
  const byModel = {};
  rows.forEach(function (r) {
    const t = r.text || [], h = r.html || [];
    if (t.length < 4 || !/^\d+$/.test(String(t[0] || "").trim())) return;
    const sm = String(t[2] || "").match(/([\d.]+)%/);
    if (!sm) return;
    const cell = String(h[1] || "");
    let model = null, effort = null;
    const re = /href="\/models\/([a-z0-9.\-]+)#([a-z]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    let m;
    while ((m = re.exec(cell)) !== null) {
      const text = strip(m[3]);
      if (!text || EFFORT_WORDS.test(text)) { effort = effort || m[2]; continue; }
      model = text; effort = m[2]; break;
    }
    if (!model) return;
    const orgM = cell.match(/class="ml-2 hidden[^"]*"[^>]*>([^<]+)<\/span>/i);
    const rec = {
      model: model, score: Number(sm[1]),
      effort: effort, org: orgM ? strip(orgM[1]) : null,
      date: t[4] || null, harness: "No tools"
    };
    const k = model.toLowerCase();
    if (!byModel[k] || rec.score > byModel[k].score) byModel[k] = rec;
  });
  return Object.keys(byModel).map(function (k) { return byModel[k]; });
}

class HleDiamond extends BaseSource {
  constructor() {
    const c = CONFIG.sources.hle_diamond;
    super({
      id: "hle_diamond",
      name: "HLE-Diamond",
      type: "html",
      url: c.url,
      host: c.host,
      outFile: "hle_diamond.js",
      windowVar: "HLE_DIAMOND"
    });
  }

  // 主源必须成功;两个补充源失败只跳过(不拖垮主源,主源数据照常落盘)
  async fetch() {
    const c = CONFIG.sources.hle_diamond;
    const main = await transport.fetchWithRetry(this.cfg.url, { retries: this.cfg.retries });
    const supp = {};
    const jobs = [["datalearner", c.supp.datalearnerUrl], ["aa", c.supp.aaUrl]];
    for (let i = 0; i < jobs.length; i++) {
      const key = jobs[i][0], url = jobs[i][1];
      try {
        supp[key] = await transport.fetchWithRetry(url, { retries: 1 });
      } catch (e) {
        console.log("  [HLE-Diamond] 补充源 " + key + " 抓取失败,本次跳过:" + e.message);
        supp[key] = null;
      }
    }
    return { main: main, supp: supp };
  }

  parse(raw) {
    const board = parseBenchlmBoard(raw.main);
    const meta = board.meta;
    const mainRows = board.rows;
    let dlRows = [], aaRows = [];
    if (raw.supp && raw.supp.datalearner) {
      try { dlRows = parseDatalearner(raw.supp.datalearner); }
      catch (e) { console.log("  [HLE-Diamond] datalearner 解析失败,本次跳过:" + e.message); }
    }
    if (raw.supp && raw.supp.aa) {
      try { aaRows = parseBenchleaderRsc(raw.supp.aa); }
      catch (e) { console.log("  [HLE-Diamond] AA RSC 解析失败,退回表格前 60 配置:" + e.message); }
      if (!aaRows.length) {
        try { aaRows = parseBenchleaderAA(raw.supp.aa); }
        catch (e) { console.log("  [HLE-Diamond] AA 表格解析失败,本次跳过:" + e.message); }
      }
      // 甲案(2026-12-02):只保留已登记 canon 的模型 —— 未登记的补进来也进不了矩阵
      const before = aaRows.length;
      aaRows = aaRows.filter(function (m) { return isKnownModel(m.model); });
      console.log("  [HLE-Diamond] AA 解析 " + before + " 个模型,其中已登记 " + aaRows.length + " 个");
    }
    // 主源先入库;两个补充源 fillOnly —— 只补主源缺失的模型,已收录的一律不动
    const merger = createTierMerger();
    merger.add(mainRows, "benchlm");
    merger.add(dlRows, "datalearner", { fillOnly: true });
    merger.add(aaRows, "aa", { fillOnly: true });
    const models = merger.values();   // 已按 score 降序 + 重编 rank
    const supp = { datalearner: 0, aa: 0 };
    models.forEach(function (m) { if (supp[m.src] != null) supp[m.src] += 1; });
    return { meta: meta, models: models, mainCount: mainRows.length, supp: supp };
  }

  toStandard(parsed) {
    return normalizer.fromArray(this.cfg.id, parsed.models, function (m, idx) {
      return {
        name: m.model,
        score: m.score,
        rank: idx,
        updated: CONFIG.TODAY,
        metrics: { overallScore: m.overallScore, confidence: m.confidence },
        meta: { org: m.org, effort: m.effort, harness: m.harness, src: m.src }
      };
    });
  }

  writeContent(parsed) {
    const T = CONFIG.TODAY, R = CONFIG.REFRESHED_AT, c = CONFIG.sources.hle_diamond;
    const models = parsed.models.map(function (m) {
      const rec = {
        rank: m.rank,
        model: m.model,
        org: m.org || null,
        score: m.score,
        effort: m.effort || null,
        harness: m.harness || "No tools",
        context: m.context || null,
        license: m.license || null,
        src: m.src
      };
      if (m.overallScore != null) rec.overallScore = m.overallScore;
      if (m.confidence != null) rec.confidence = m.confidence;
      if (m.srcLabel) rec.srcLabel = m.srcLabel;
      if (m.srcUrl) rec.srcUrl = m.srcUrl;
      if (m.date) rec.date = m.date;
      // 工具口径统一标注:主源与两个补充源都只收无工具成绩,档位逐行保留
      rec.protocol = "无工具";
      rec.protocolNote = [m.harness || "No tools", m.effort ? m.effort + " reasoning" : null]
        .filter(Boolean).join(" · ");
      return rec;
    });
    const suppTotal = (parsed.supp.datalearner || 0) + (parsed.supp.aa || 0);
    const suppNote = suppTotal
      ? "补充 " + suppTotal + " 个主源未收录的模型(datalearner 转录 " + parsed.supp.datalearner +
        " · AA 复测 " + parsed.supp.aa + "),按只补缺规则入库,档位已在表内逐行标注"
      : null;

    const header =
      "// 数据源:HLE-Diamond(Humanity's Last Exam 1,000 题精炼子集,更新于 " + T + ")\n" +
      "// 主源:" + c.url + "(内嵌 __NEXT_DATA__ 全量榜,无工具 · high reasoning)· " + c.officialUrl + "(题集发布博文)\n" +
      "// 补充源(只补缺不覆盖):" + c.supp.datalearnerUrl + "(T2 转录,全档位) · " + c.supp.aaUrl + "(T3 AA 复测,RSC 全量 201 配置,只取已登记模型)\n" +
      "// " + CONFIG.channelPolicy + "\n" +
      "// 口径:1,000 题(500 推理 + 500 知识),无工具;与 2500 题全量 HLE 不是同一题集,两者分数不可直接比较。\n" +
      "// 合并纪律:主源为 high reasoning,补充条目档位可能为 max/xhigh/thinking,故只补缺、不覆盖已收录分数,\n" +
      "//   否则同列会混入不同推理档位的分数(实测同模型 max 与 high 可差 5~6 个百分点)。\n" +
      "// 字段:model=模型名;score=准确率(%);overallScore=榜内标准分(0-100);org=厂商;\n" +
      "//   effort=推理档位;harness=工具口径;context=上下文;license=开源情况;src=数据来源渠道\n" +
      "// 用途:「权威基准测试」页展示 + 总览矩阵计分列,计入综合分与命中数(2026-11-26 起)。\n";

    return writers.windowVarTemplate("HLE_DIAMOND", header, {
      source: "HLE-Diamond",
      url: c.url,
      officialUrl: c.officialUrl,
      channelPolicy: CONFIG.channelPolicy,
      version: c.version || null,
      updated: T,
      refreshedAt: R,
      dataDate: parsed.meta.lastUpdated || null,
      scoreLabel: parsed.meta.scoreLabel || null,
      stats: {
        tasks: c.tasks || (typeof parsed.meta.tasks === "number" ? parsed.meta.tasks : null),
        entries: models.length,
        mainEntries: parsed.mainCount,
        suppDatalearner: parsed.supp.datalearner || 0,
        suppAa: parsed.supp.aa || 0
      },
      variantNote: parsed.meta.variantNote || null,
      suppNote: suppNote,
      desc: "HLE-Diamond:Humanity's Last Exam 的 1,000 题精炼子集(500 道推理题 + 500 道知识题)," +
        "用作原 2500 题全量集饱和后的更高区分度版本;主源统一为无工具、high reasoning 口径。" +
        "⚠️ 它与原 HLE(2500 题)、HLE-Rolling、HLE-Verified 是不同题集,分数不可直接比较。" +
        "主源 benchlm.ai 只收录 " + parsed.mainCount + " 个模型,故另接两路只补缺渠道(datalearner 转录、AA 复测)," +
        "补入条目档位可能为 max/xhigh/thinking,已在表内逐行标注,不与主源 high 口径混算。",
      models: models
    });
  }
}

module.exports = registry.register(HleDiamond);
