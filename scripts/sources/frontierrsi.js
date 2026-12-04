// 数据源:FrontierRSI v1.1(frontier-rsi.org · 模型自我改进基准)
// 口径:27 个任务覆盖预训练/后训练/harness/推理/内核,每个任务由 agent 实际改进后按 reward 打分
//      (0-1,越高越好);模型总分 = 跨 27 个任务的 avg 平均,换算为百分比。
// 数据:源站把 window.FRSI(categories / tasks / models / stats)发布在 data.js,
//      每个 task 的 models[] 含每模型 4 次试验的 reward 与 avg。
// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。
// 输出:data/frontierrsi.js(window.FRONTIERRSI)
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");

class FrontierRSISource extends BaseSource {
  constructor() {
    super({
      id: "frontierrsi", name: "FrontierRSI", type: "js",
      url: CONFIG.sources.frontierrsi.url,
      host: CONFIG.sources.frontierrsi.host,
      officialUrl: CONFIG.sources.frontierrsi.officialUrl,
      outFile: "frontierrsi.js", windowVar: "FRONTIERRSI"
    });
  }
  parse(raw) {
    const eq = raw.indexOf("=", raw.indexOf("window.FRSI"));
    if (eq < 0) throw new Error("未找到 window.FRSI");
    const data = new Function("return (" + raw.slice(eq + 1).trim().replace(/;\s*$/, "") + ");")();
    if (!data || !Array.isArray(data.tasks)) throw new Error("FRSI 结构异常");

    // 聚合:每个模型跨任务取 avg 的均值;同时记录任务数与最佳单任务
    const agg = {};
    data.tasks.forEach(function (task) {
      const list = Array.isArray(task.models) ? task.models : [];
      list.forEach(function (m) {
        if (m.avg == null) return;
        const name = m.model || "?";
        const rec = agg[name] = agg[name] || { model: name, sums: [], harness: m.harness || null, effort: m.effort || null, tasks: 0, categories: {} };
        rec.sums.push(Number(m.avg));
        rec.tasks += 1;
        rec.categories[task.category] = (rec.categories[task.category] || []).concat([Number(m.avg)]);
      });
    });
    const models = Object.keys(agg).map(function (k) {
      const r = agg[k];
      const avg = r.sums.reduce(function (a, b) { return a + b; }, 0) / r.sums.length;
      const cats = {};
      Object.keys(r.categories).forEach(function (c) {
        const v = r.categories[c];
        cats[c] = Math.round((v.reduce(function (a, b) { return a + b; }, 0) / v.length) * 1000) / 10;
      });
      return {
        model: r.model,
        score: Math.round(avg * 1000) / 10, // 百分比,保留 1 位
        tasks: r.tasks,
        harness: r.harness,
        effort: r.effort,
        categories: cats,
        src: "official"
      };
    });
    if (!models.length) throw new Error("未解析到任何 FrontierRSI 模型行");
    models.sort(function (a, b) { return b.score - a.score; });
    models.forEach(function (m, i) { m.rank = i + 1; });
    const stats = data.stats || {};
    return { updated: CONFIG.TODAY, tasks: stats.tasks || data.tasks.length, models: models };
  }
  toStandard(parsed) {
    return normalizer.fromArray("frontierrsi", parsed.models, function (m, idx) {
      return {
        name: m.model, score: m.score, rank: idx,
        updated: parsed.updated || CONFIG.TODAY,
        meta: { harness: m.harness, tasks: m.tasks }
      };
    });
  }
  writeContent(parsed) {
    const R = CONFIG.REFRESHED_AT;
    return writers.windowVarTemplate("FRONTIERRSI",
      "// 数据源:FrontierRSI v1.1(frontier-rsi.org,指纹更新 " + (parsed.updated || "未知") + ")\n" +
      "// 来源:" + this.cfg.url + "\n" +
      "// 口径:27 个 RSI 任务(预训练/后训练/推理/内核),每任务 agent 实际改进后按 reward 0-1 打分;\n" +
      "//      score=跨任务 avg 平均 ×100(%);categories=各领域均分\n" +
      "// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。\n",
      {
        source: "FrontierRSI v1.1",
        url: this.cfg.url,
        officialUrl: this.cfg.officialUrl,
        updated: parsed.updated,
        refreshedAt: R,
        stats: { models: parsed.models.length, tasks: parsed.tasks },
        desc: "FrontierRSI v1.1(frontier-rsi.org):评测「模型能不能做改进自己所需的研发」——27 个任务覆盖预训练(优化器/目标函数/架构)、后训练与 harness、推理与服务、H100 内核,agent 需产出可验证的改进,按 reward 0-1 打分;总分是跨任务均值的百分比。",
        models: parsed.models
      }
    );
  }
}

module.exports = registry.register(FrontierRSISource);
