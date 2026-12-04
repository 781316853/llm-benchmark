// 数据源:Vals AI 的 5 张榜(Vals Index v2.2 / Finance Agent v2.1 / Vals Finance Index /
//         Excel Modeling Benchmark v1.1 / Tax Agent Bench)
// 站点:https://www.vals.ai/benchmarks/*(Astro 服务端渲染,props 内嵌 devalue 序列化的
//       benchmarkView JSON,单请求即得全表;解析见 scripts/lib/vals.js)
// 口径:均为 Vals AI 自建自测的官方榜(T1),主指标 accuracy(%)越高越好;另记每测试平均成本($)与平均耗时(s)。
// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。
// 输出:data/vals_index.js / vals_finance_agent.js / vals_finance_index.js / vals_emb.js / vals_tax_agent.js
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");
const valsLib = require("../lib/vals");

// 5 张榜的差异全部收敛在这张表:源配置键 / benchmark_id 校验 / 输出变量 / 展示口径
const DEFS = [
  {
    id: "vals_index", cfgKey: "vals_index", name: "Vals Index", expectId: "vals_index",
    windowVar: "VALSINDEX", outFile: "vals_index.js", section: "Vals Index",
    tag: "金融·编码·法律·税务 GDP 加权 · 仅展示",
    desc: "Vals Index v2.2(Vals AI):把金融、编码、法律、税务四类 Agent 任务的成绩按各行业占美国 GDP 的比重加权合成单一指数,衡量 AI 的潜在经济影响;分数越高越好。"
  },
  {
    id: "vals_finance_agent", cfgKey: "vals_finance_agent", name: "Finance Agent v2.1", expectId: "finance_agent_v2_1",
    windowVar: "VALSFINANCEAGENT", outFile: "vals_finance_agent.js", section: "Finance Agent v2.1",
    tag: "金融分析师任务 · 仅展示",
    desc: "Finance Agent v2.1(Vals AI):核心金融分析师任务(研究、建模、估值)的 Agent 实测,由隐藏测试判定,准确率(%)越高越好。"
  },
  {
    id: "vals_finance_index", cfgKey: "vals_finance_index", name: "Vals Finance Index", expectId: "finance_index",
    windowVar: "VALSFINANCEINDEX", outFile: "vals_finance_index.js", section: "Vals Finance Index",
    tag: "金融各子行业 GDP 加权 · 仅展示",
    desc: "Vals Finance Index(Vals AI):金融各子行业(分析师研究、财务建模、企业税务研究)按占美国 GDP 权重合成的 Agent 金融能力指数。"
  },
  {
    id: "vals_emb", cfgKey: "vals_emb", name: "Excel Modeling Benchmark v1.1", expectId: "emb_v1_1",
    windowVar: "VALSEMB", outFile: "vals_emb.js", section: "Excel Modeling Benchmark v1.1",
    tag: "Excel 财务建模 · 仅展示",
    desc: "Excel Modeling Benchmark v1.1(Vals AI,EMB):基于 Excel 的财务建模任务,agentic 评测,准确率(%)越高越好。"
  },
  {
    id: "vals_tax_agent", cfgKey: "vals_tax_agent", name: "Tax Agent Bench", expectId: "tax_agent_bench",
    windowVar: "VALSTAXAGENT", outFile: "vals_tax_agent.js", section: "Tax Agent Bench",
    tag: "企业税务研究 · 仅展示",
    desc: "Tax Agent Bench(Vals AI):研究级美国企业税务问题的 Agent 实测,准确率(%)越高越好。"
  }
];

function makeSource(def) {
  class ValsIndexSource extends BaseSource {
    constructor() {
      super({
        id: def.id, name: def.name, type: "html",
        url: CONFIG.sources[def.cfgKey].url,
        host: CONFIG.sources[def.cfgKey].host,
        officialUrl: CONFIG.sources[def.cfgKey].officialUrl,
        outFile: def.outFile, windowVar: def.windowVar
      });
    }
    parse(raw) {
      const parsed = valsLib.parseBenchmarkView(raw);
      if (!parsed) throw new Error("未解析到 " + def.name + " benchmarkView(tasks.overall)");
      const meta = parsed.metadata || {};
      // benchmark_id 与预期不一致说明抓到的不是这张榜(源站改版/重定向),宁可失败不写错数据
      if (meta.benchmark_id && meta.benchmark_id !== def.expectId) {
        throw new Error("benchmark_id 不匹配:" + meta.benchmark_id + " != " + def.expectId);
      }
      const models = parsed.models.slice().sort(function (a, b) { return b.accuracy - a.accuracy; });
      models.forEach(function (m, i) { m.rank = i + 1; m.src = "official"; });
      if (!models.length) throw new Error("未解析到任何 " + def.name + " 行");
      return {
        updated: meta.updated || "",
        version: meta.version || "",
        totalModels: meta.total_models || models.length,
        models: models
      };
    }
    toStandard(parsed) {
      return normalizer.fromArray(def.id, parsed.models, function (m, idx) {
        return {
          name: m.model, score: m.accuracy, rank: idx,
          updated: parsed.updated || CONFIG.TODAY,
          metrics: { cost: m.costPerTest, latencyS: m.latencyS },
          meta: { harness: m.harness }
        };
      });
    }
    writeContent(parsed) {
      const R = CONFIG.REFRESHED_AT;
      return writers.windowVarTemplate(def.windowVar,
        "// 数据源:" + def.name + "(Vals AI,源站更新 " + (parsed.updated || "未知") + ")\n" +
        "// 来源:" + this.cfg.url + "\n" +
        "// 字段:models[]=模型级主榜(按 accuracy 降序);accuracy=准确率/指数分(%);costPerTest=每测试平均成本($);\n" +
        "//      latencyS=每测试平均耗时(秒);harness=实测所用 harness(源站有则记)\n" +
        "// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。\n",
        {
          source: def.name,
          url: this.cfg.url,
          officialUrl: this.cfg.officialUrl,
          version: parsed.version,
          updated: parsed.updated,
          refreshedAt: R,
          stats: { models: parsed.models.length },
          desc: def.desc,
          models: parsed.models
        }
      );
    }
  }
  return registry.register(ValsIndexSource);
}

DEFS.forEach(makeSource);

module.exports = { DEFS: DEFS };
