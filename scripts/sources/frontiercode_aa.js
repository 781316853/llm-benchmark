// 数据源:FrontierCode-AA 2.0(Artificial Analysis 复测 · 生产级代码质量)
// 站点:官方 https://artificialanalysis.ai/evaluations/frontiercode-2-0 (本机网络不可达)
//       镜像 https://www.benchleader.com/zh/benchmarks/aa_frontiercode_20
// 数据形态:Next.js App Router 页面,榜单行在 RSC 流(self.__next_f.push 文本块)里,
//   RankedBoard 的 props.rows[] 为完整数组(2026-12-28 实测 214 条 model×effort 配置 / 113 个模型);
//   每条 {id, modelId, name, developer, effort, value, extras}。value 为 0-100 百分制原始值,
//   本源保留 1 位小数。页面另含 AA Intelligence Index(extras.Index),那是跨榜综合指数,
//   不是本榜分数,不落盘。
// 口径:FrontierCode 2.0 的 AA 实现——Cognition 的 132 道真实开源仓库任务,按维护者是否愿意合并改动评分;
//   与 Cognition 官方 FrontierCode 2.0 的 harness / 尝试次数 / 聚合口径不同,分数不可直接比较,独立章节展示。
// 性质:仅「权威基准测试」页展示,不计入综合分与命中数。
// 输出:data/frontiercode_aa.js(window.FRONTIERCODE_AA)。
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");

function round1(v) {
  if (v == null || !isFinite(Number(v))) return null;
  return Math.round(Number(v) * 10) / 10;
}

// 模型名归一键(与 js/data.js / model-map.js 同规则)
function normKey(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// 拼接全部 self.__next_f.push([1,"..."]) 文本块;单块解析失败时退化为原文拼接
function buildRscPayload(html) {
  const re = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
  const parts = [];
  let m;
  while ((m = re.exec(html)) !== null) {
    try { parts.push(JSON.parse(m[1])); } catch (e) { parts.push(m[1]); }
  }
  return parts.join("");
}

// 从 RSC 流中取出一个完整数组(从 startIdx 的 "[" 开始做括号配对,跳过字符串内括号)
function extractArray(src, startIdx) {
  let depth = 0, inStr = false, esc = false;
  for (let i = startIdx; i < src.length; i++) {
    const c = src[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "[") depth++;
    else if (c === "]") {
      depth--;
      if (depth === 0) return src.slice(startIdx, i + 1);
    }
  }
  return null;
}

// 页面「数据截至」日期:优先取正文的「截至 YYYY年M月D日」,回退 JSON-LD dateModified
function detectDataDate(payload) {
  let m = payload.match(/截至\s*(\d{4})年(\d{1,2})月(\d{1,2})日/);
  if (m) return m[1] + "-" + String(m[2]).padStart(2, "0") + "-" + String(m[3]).padStart(2, "0");
  m = payload.match(/"dateModified":"(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : "";
}

class FrontierCodeAASource extends BaseSource {
  constructor() {
    super({
      id: "frontiercode_aa", name: "FrontierCode-AA 2.0", type: "rsc",
      url: CONFIG.sources.frontiercode_aa.url,
      host: CONFIG.sources.frontiercode_aa.host,
      officialUrl: CONFIG.sources.frontiercode_aa.officialUrl,
      boardUrl: CONFIG.sources.frontiercode_aa.boardUrl,
      version: CONFIG.sources.frontiercode_aa.version,
      outFile: "frontiercode_aa.js", windowVar: "FRONTIERCODE_AA"
    });
  }

  parse(html) {
    const payload = buildRscPayload(html);
    if (!payload) throw new Error("未解析到 Next.js RSC 数据流");
    if (payload.indexOf("aa_frontiercode_20") < 0) {
      throw new Error("页面不是 FrontierCode-AA 2.0(aa_frontiercode_20),疑似镜像地址变更");
    }
    const at = payload.indexOf('"rows":[');
    if (at < 0) throw new Error("RSC 流中未找到 RankedBoard rows 数组");
    const arrText = extractArray(payload, at + '"rows":'.length);
    if (!arrText) throw new Error("rows 数组括号不配对");
    let rows;
    try { rows = JSON.parse(arrText); } catch (e) { throw new Error("rows 数组 JSON 解析失败: " + e.message); }
    if (!Array.isArray(rows)) throw new Error("rows 不是数组");

    const configs = [];
    rows.forEach(function (row) {
      if (!row || row.name == null || row.value == null) return;
      const score = round1(row.value);
      if (score == null) return;
      configs.push({
        key: row.id || (normKey(row.name) + "@" + (row.effort || "")),
        model: String(row.name).trim(),
        effort: row.effort ? String(row.effort).trim() : null,
        score: score,                       // FrontierCode-AA 2.0 分(%)
        developer: row.developer || "",
        modelId: row.modelId || "",
        src: "aggregate"
      });
    });
    if (configs.length < 20) throw new Error("只解析到 " + configs.length + " 条配置,疑似站点改版");
    configs.sort(function (a, b) { return b.score - a.score; });
    configs.forEach(function (c, i) { c.rank = i + 1; });

    // 模型级主榜:每模型取分数最高的配置;同分保留源站靠前(排序后先出现)者
    const map = {};
    configs.forEach(function (c) {
      const k = normKey(c.model);
      if (!map[k] || c.score > map[k].score) map[k] = c;
    });
    const models = Object.keys(map).map(function (k) {
      const best = map[k];
      return {
        model: best.model,
        effort: best.effort,
        score: best.score,
        developer: best.developer,
        configs: configs.filter(function (c) { return normKey(c.model) === k; }).length,
        src: best.src
      };
    });
    models.sort(function (a, b) { return b.score - a.score; });
    models.forEach(function (m, i) { m.rank = i + 1; });

    return {
      version: this.cfg.version || "2.0",
      tasks: CONFIG.sources.frontiercode_aa.tasks || 132,
      dataDate: detectDataDate(payload),
      models: models,
      configs: configs
    };
  }

  toStandard(parsed) {
    return normalizer.fromArray(this.cfg.id, parsed.models, function (m, idx) {
      return {
        name: m.model, score: m.score, rank: idx,
        updated: parsed.dataDate || CONFIG.TODAY,
        metrics: {}, meta: { effort: m.effort }
      };
    });
  }

  writeContent(parsed) {
    const T = CONFIG.TODAY, R = CONFIG.REFRESHED_AT;
    return writers.windowVarTemplate("FRONTIERCODE_AA",
      "// 数据源:FrontierCode-AA 2.0(Artificial Analysis 复测 · 生产级代码质量,抓取于 " + T + ")\n" +
      "// 来源:" + this.cfg.url + "(官方:" + this.cfg.officialUrl + ")\n" +
      "// 字段:models[]=模型级主榜(每模型取最优档位);configs[]=源站全表 model×档位配置\n" +
      "//      score=FrontierCode-AA 2.0 分(%,0-100);effort=推理档位;configs=该模型配置数\n" +
      "// 口径:AA 按自有协议复测 Cognition FrontierCode 2.0(132 题,按维护者是否愿意合并改动评分),\n" +
      "//      与 Cognition 官方 FrontierCode 2.0 分数不可直接比较。\n" +
      "// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。\n",
      {
        source: "FrontierCode-AA 2.0",
        url: this.cfg.url,
        officialUrl: this.cfg.officialUrl,
        boardUrl: this.cfg.boardUrl,
        version: parsed.version,
        updated: T,
        refreshedAt: R,
        dataDate: parsed.dataDate || null,
        stats: { tasks: parsed.tasks, entries: parsed.configs.length, models: parsed.models.length },
        desc: "FrontierCode-AA 2.0(Artificial Analysis):Cognition FrontierCode 2.0 的 AA 复测版,132 道来自真实开源仓库的编程任务,以维护者是否愿意合并改动来评分,用于 AA Intelligence Index v5;本表每模型取最优档位,展开可看全部 model×档位配置,分数越高越好。",
        models: parsed.models,
        configs: parsed.configs
      }
    );
  }
}

module.exports = registry.register(FrontierCodeAASource);
