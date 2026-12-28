// 数据源:BenchLeader 全站补充(T3 第三方聚合/镜像,只补主渠道缺失模型)
// 站点:https://www.benchleader.com/zh/benchmarks
// 做法:按 BOARDS 映射抓取站内已收录基准在 BenchLeader 的对应榜单页,解析 RSC 全量 rows,
//   每模型取最高分档位,写入 data/benchleader_supp.js(window.BENCHLEADER_SUPP);
//   前端渲染前按 canonical 把缺失模型补进对应主渠道数据,已有模型分数一律不动。
// 口径:BenchLeader 数据来自各基准发布方/AA/Vals 等公开榜,作为 T3 仅补缺;不同 harness/版本
//   的补充条目逐行标 src=benchleader,不参与主渠道排名口径的改写。
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const transport = require("../lib/transport");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");
const rsc = require("../lib/benchleader-rsc");
const modelMap = require("../lib/model-map");

// target = 站内 data/*.js 的数据源 id;id = BenchLeader 榜单 slug
const BOARDS = [
  { target: "deepswe", id: "deepswe" },
  { target: "frontiercode", id: "frontiercode_2" },
  { target: "frontiercode_v11", id: "frontiercode" },
  { target: "cursorbench", id: "cursorbench" },
  { target: "frontierswe", id: "frontierswe" },
  { target: "frontiercs", id: "kaggle_frontiercs_2" },
  { target: "designarena", id: "designarena_code" },
  { target: "vals_codemigration", id: "vals_code_migration" },
  { target: "vals_vibe_code", id: "vals_vibe_code_111" },
  { target: "vals_index", id: "vals_index" },
  { target: "vals_finance_agent", id: "vals_finance_agent_21" },
  { target: "vals_finance_index", id: "vals_finance_index" },
  { target: "vals_emb", id: "vals_emb_11" },
  { target: "vals_tax_agent", id: "vals_tax_agent" },
  { target: "posttrainbench", id: "posttrainbench" },
  { target: "programbench", id: "vals_programbench" },
  { target: "hle_diamond", id: "scale_hle_diamond" },
  { target: "gpqa_diamond", id: "gpqa_diamond" },
  { target: "arc_agi_2", id: "arc_agi_2" },
  { target: "frontiermath_v2", id: "frontiermath_t1_3" },
  { target: "critpt", id: "aa_critpt" },
  { target: "arcagi3", id: "arc_agi_3" },
  { target: "lastexam", id: "kaggle_agents_last_exam" },
  { target: "automationbench", id: "aa_automationbench" },
  { target: "tbench", id: "terminal_bench" },
  { target: "tbscience", id: "vals_terminal_bench_science" },
  { target: "tbscience", id: "aa_terminalbench_science" },
  { target: "arena_webdev", id: "lmarena_webdev" },
  { target: "arena_agent", id: "lmarena_agent" }
];

// 站内目标数据文件:file/varName 用于读取主渠道已收录模型,只把缺失的模型写进补充文件
const TARGET_FILES = {
  deepswe: { file: "deepswe.js", varName: "DEEPSWE", nameField: "name" },
  frontiercode: { file: "frontiercode.js", varName: "FRONTIERCODE", nameField: "model" },
  frontiercode_v11: { file: "frontiercode_v11.js", varName: "FRONTIERCODE_V11", nameField: "model" },
  cursorbench: { file: "cursorbench.js", varName: "CURSORBENCH", nameField: "model" },
  frontierswe: { file: "frontierswe.js", varName: "FRONTIERSWE", nameField: "model" },
  frontiercs: { file: "frontiercs.js", varName: "FRONTIERCS", nameField: "model" },
  designarena: { file: "designarena.js", varName: "DESIGNARENA", nameField: "model" },
  vals_codemigration: { file: "vals_codemigration.js", varName: "VALSCODEMIGRATION", nameField: "model" },
  vals_vibe_code: { file: "vals_vibe_code.js", varName: "VALSVIBECODE", nameField: "model" },
  vals_index: { file: "vals_index.js", varName: "VALSINDEX", nameField: "model" },
  vals_finance_agent: { file: "vals_finance_agent.js", varName: "VALSFINANCEAGENT", nameField: "model" },
  vals_finance_index: { file: "vals_finance_index.js", varName: "VALSFINANCEINDEX", nameField: "model" },
  vals_emb: { file: "vals_emb.js", varName: "VALSEMB", nameField: "model" },
  vals_tax_agent: { file: "vals_tax_agent.js", varName: "VALSTAXAGENT", nameField: "model" },
  posttrainbench: { file: "posttrainbench.js", varName: "POSTTRAINBENCH", nameField: "model" },
  programbench: { file: "programbench.js", varName: "PROGRAMBENCH", nameField: "model" },
  hle_diamond: { file: "hle_diamond.js", varName: "HLE_DIAMOND", nameField: "model" },
  gpqa_diamond: { file: "gpqa_diamond.js", varName: "GPQA_DIAMOND", nameField: "model" },
  arc_agi_2: { file: "arc_agi_2.js", varName: "ARC_AGI_2", nameField: "model" },
  frontiermath_v2: { file: "frontiermath_v2.js", varName: "FRONTIERMATH_V2", nameField: "model" },
  critpt: { file: "critpt.js", varName: "CRITPT", nameField: "model" },
  arcagi3: { file: "arcagi3.js", varName: "ARCAGI3", nameField: "model" },
  lastexam: { file: "lastexam.js", varName: "LASTEXAM", nameField: "model" },
  automationbench: { file: "automationbench.js", varName: "AUTOMATIONBENCH", nameField: "model" },
  tbench: { file: "tbench.js", varName: "TBENCH", nameField: "model" },
  tbscience: { file: "tbscience.js", varName: "TBSCIENCE", nameField: "model" },
  arena_webdev: { file: "arena_webdev.js", varName: "ARENA_WEBDEV", nameField: "name" },
  arena_agent: { file: "arena_agent.js", varName: "ARENA_AGENT", nameField: "name" }
};

class BenchLeaderSuppSource extends BaseSource {
  constructor() {
    super({
      id: "benchleader_supp", name: "BenchLeader 补充", type: "rsc",
      url: CONFIG.sources.benchleader_supp.url,
      host: CONFIG.sources.benchleader_supp.host,
      outFile: "benchleader_supp.js", windowVar: "BENCHLEADER_SUPP"
    });
  }

  // 主入口:先抓目录页确认可达;具体榜单页在 parse 阶段逐个抓
  async fetch() {
    console.log("[benchleader_supp] 抓取 BenchLeader 目录页");
    return await transport.fetchWithRetry(this.cfg.url);
  }

  async parse(metaText) {
    const boards = [];
    let failed = 0;
    const existingCache = {};
    const addedKeys = {}; // target -> { canonId: 1 },避免同一目标多张补充榜重复
    for (const b of BOARDS) {
      const pageUrl = "https://www.benchleader.com/zh/benchmarks/" + b.id;
      try {
        const html = await transport.fetchWithRetry(pageUrl);
        const page = rsc.parseLeaderboardPage(html);
        let rows = rsc.bestPerModel(page.rows);
        if (!rows.length) throw new Error("rows 解析为空");
        // 只保留主渠道(站内现有数据)尚未收录的 canonical,控制补充文件体积
        const tf = TARGET_FILES[b.target];
        if (tf) {
          if (!existingCache[b.target]) {
            const obj = writers.loadJsGlobal(tf.file, tf.varName);
            const seen = {};
            ((obj && obj.models) || []).forEach(function (m) {
              const nm = m && m[tf.nameField];
              if (nm) seen[modelMap.canon(nm).id] = 1;
            });
            existingCache[b.target] = seen;
          }
          const seen = existingCache[b.target];
          const added = addedKeys[b.target] || (addedKeys[b.target] = {});
          const before = rows.length;
          rows = rows.filter(function (r) {
            const id = modelMap.canon(r.model).id;
            if (seen[id] || added[id]) return false;
            added[id] = 1;
            return true;
          });
          console.log("  [benchleader_supp] " + b.target + " ← " + b.id + ": " + before + " 个模型中缺 " + rows.length + " 个");
          if (!rows.length) continue;
        } else {
          console.log("  [benchleader_supp] " + b.target + " ← " + b.id + ": " + rows.length + " 个模型");
        }
        boards.push({
          target: b.target,
          id: b.id,
          url: pageUrl,
          dataDate: page.dataDate || "",
          rows: rows
        });
      } catch (e) {
        failed += 1;
        console.log("  [benchleader_supp] " + b.id + " 抓取/解析失败,跳过: " + e.message);
      }
    }
    if (boards.length < 10) throw new Error("只成功解析 " + boards.length + " 个 BenchLeader 榜单,疑似站点改版");
    console.log("[benchleader_supp] 完成 " + boards.length + "/" + BOARDS.length + " 个榜单" + (failed ? "(" + failed + " 个失败)" : ""));
    return { boards: boards };
  }

  toStandard(parsed) {
    const all = [];
    parsed.boards.forEach(function (b) {
      b.rows.forEach(function (r) {
        all.push({ model: r.model, score: r.score, target: b.target, effort: r.effort });
      });
    });
    return normalizer.fromArray("benchleader_supp", all, function (r, idx) {
      return {
        name: r.model, score: r.score, rank: idx, updated: CONFIG.TODAY,
        metrics: {}, meta: { target: r.target, effort: r.effort }
      };
    });
  }

  writeContent(parsed) {
    const T = CONFIG.TODAY, R = CONFIG.REFRESHED_AT;
    const totalModels = parsed.boards.reduce(function (s, b) { return s + b.rows.length; }, 0);
    return writers.windowVarTemplate("BENCHLEADER_SUPP",
      "// 数据源:BenchLeader 全站补充(T3 第三方聚合/镜像,抓取于 " + T + ")\n" +
      "// 来源:" + this.cfg.url + "\n" +
      "// 字段:boards[]=每张 BenchLeader 榜单 -> { target=站内主数据源 id, id=BenchLeader slug, url, dataDate,\n" +
      "//   rows:[{model, modelId, developer, effort, score(%,Elo 等源站原始值), extras, configs}] }\n" +
      "//   其中 rows 为模型级最优档位(同模型多档位取最高分);前端按 target 只补主渠道缺失模型,\n" +
      "//   已有模型分数一律不覆盖,补充条目逐行标 src=benchleader。\n" +
      "// 用途:「权威基准测试」页与总览补充缺失模型;BenchLeader 为 T3 聚合/镜像,不改变主渠道口径。\n",
      {
        source: "BenchLeader 补充",
        url: this.cfg.url,
        updated: T,
        refreshedAt: R,
        stats: { boards: parsed.boards.length, models: totalModels },
        boards: parsed.boards
      }
    );
  }
}

module.exports = registry.register(BenchLeaderSuppSource);
module.exports.BOARDS = BOARDS;
