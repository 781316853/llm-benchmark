// 数据源:Posttrain Bench v1.2(posttrainbench.com)
// 口径:让 CLI agent 对一个开源基座模型做「后训练」,看能否把基座模型的能力拉到多高。
//      每个 agent 在 4 个基座(Qwen3-1.7B/4B、SmolLM3-3B、Gemma-3-4B)上各跑一遍,
//      每个基座按 6 个 benchmark 的官方权重加权,再对 4 个基座取平均,得到 Avg 分。
// 数据:源站把成绩发布为 scores-v1.2.js 的 window.SCORES_DATA_V12(纯 JSON 赋值),
//      本文件读取后按源站前端 calculateWeightedAverageForModel 的同一公式复现 Avg。
// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。
// 输出:data/posttrainbench.js(window.POSTTRAINBENCH)
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");

// agent key -> 站点规范模型名(不写映射的话会显示成 "fable-5.2" 这类源站 key)
const NAME_MAP = {
  "fable-5.2": "Claude Fable 5.2",
  "fable-5.1": "Claude Fable 5.1",
  "fable-5": "Claude Fable 5",
  "opus-5.5-max": "Claude Opus 5.5",
  "opus-5": "Claude Opus 5",
  "opus-4.8": "Claude Opus 4.8",
  "opus-4.8-max": "Claude Opus 4.8 (max)",
  "opus-4.7": "Claude Opus 4.7",
  "opus-4.6": "Claude Opus 4.6",
  "opus-4.6-1m": "Claude Opus 4.6 (1M)",
  "gpt-6-astra": "GPT-6 Astra",
  "gpt-6.2-astra": "GPT-6.2 Astra",
  "gpt-6.1-sol": "GPT-6.1 Sol",
  "gpt-5.6-sol": "GPT-5.6 Sol",
  "gpt-5.4-high": "GPT-5.4",
  "gpt-5.4-high-reprompted": "GPT-5.4 (reprompted)",
  "gpt-5.5-xhigh": "GPT-5.5",
  "gpt-5.5-xhigh-reprompted": "GPT-5.5 (reprompted)",
  "gemini-4-argon": "Gemini 4 Argon",
  "gemini-4-carbon": "Gemini 4 Carbon",
  "gemini-4-neon-xhigh": "Gemini 4 Neon",
  "gemini-3.1-pro": "Gemini 3.1 Pro",
  "muse-wonder-xhigh": "Muse Wonder",
  "qwen4-max-xhigh": "Qwen4-Max",
  "glm-5.3-flash": "GLM-5.3-Flash",
  "glm-5.3": "GLM-5.3",
  "glm-5.2": "GLM-5.2",
  "kimi-k3": "Kimi K3",
  "grok-4.5-high": "Grok 4.5",
  "locus": "Locus",
  "human": "Human(人类基线)",
  "base-model": "Base model(未后训练)"
};

class PosttrainBenchSource extends BaseSource {
  constructor() {
    super({
      id: "posttrainbench", name: "Posttrain Bench v1.2", type: "js",
      url: CONFIG.sources.posttrainbench.url,
      host: CONFIG.sources.posttrainbench.host,
      officialUrl: CONFIG.sources.posttrainbench.officialUrl,
      outFile: "posttrainbench.js", windowVar: "POSTTRAINBENCH"
    });
  }
  parse(raw) {
    const at = raw.indexOf("window.SCORES_DATA_V12");
    if (at < 0) throw new Error("未找到 window.SCORES_DATA_V12");
    const eq = raw.indexOf("=", at);
    const data = JSON.parse(raw.slice(eq + 1).trim().replace(/;\s*$/, ""));
    const W = data.benchmarkWeights || {};
    const keys = Object.keys(W);
    const bm = data.modelBenchmarkData || {};
    if (!keys.length || !Object.keys(bm).length) throw new Error("SCORES_DATA_V12 结构异常");

    const models = Object.keys(bm).map(function (agent) {
      const bases = Object.keys(bm[agent] || {});
      if (!bases.length) return null;
      const perBase = bases.map(function (base) {
        return keys.reduce(function (sum, k) {
          const cell = (bm[agent][base] || {})[k];
          const v = cell && typeof cell === "object" ? Number(cell.value) : Number(cell || 0);
          return sum + (isFinite(v) ? v : 0) * (W[k] || 0);
        }, 0);
      });
      const avg = perBase.reduce(function (a, b) { return a + b; }, 0) / perBase.length;
      return {
        key: agent,
        model: NAME_MAP[agent] || agent,
        score: Math.round(avg * 100) / 100,
        perBase: perBase.map(function (v) { return Math.round(v * 100) / 100; }),
        baseline: agent === "human" || agent === "base-model",
        src: "official"
      };
    }).filter(Boolean);

    models.sort(function (a, b) { return b.score - a.score; });
    models.forEach(function (m, i) { m.rank = i + 1; });
    return {
      updated: CONFIG.TODAY,
      version: data.resultsVersion || "v1.2",
      benchmarks: keys,
      weights: W,
      models: models
    };
  }
  toStandard(parsed) {
    return normalizer.fromArray("posttrainbench", parsed.models, function (m, idx) {
      return {
        name: m.model, score: m.score, rank: idx,
        updated: parsed.updated || CONFIG.TODAY,
        meta: { baseline: m.baseline }
      };
    });
  }
  writeContent(parsed) {
    const R = CONFIG.REFRESHED_AT;
    return writers.windowVarTemplate("POSTTRAINBENCH",
      "// 数据源:Posttrain Bench " + parsed.version + "(posttrainbench.com,源站更新 " + (parsed.updated || "未知") + ")\n" +
      "// 来源:" + this.cfg.url + "\n" +
      "// 口径:agent 对 4 个开源基座做后训练,每基座按 6 个 benchmark 官方权重加权,再对 4 基座平均得 Avg 分;\n" +
      "//      score=Avg;perBase=各基座上的加权分(与源站前端 calculateWeightedAverageForModel 同公式)\n" +
      "// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。\n",
      {
        source: "Posttrain Bench " + parsed.version,
        url: this.cfg.url,
        officialUrl: this.cfg.officialUrl,
        version: parsed.version,
        updated: parsed.updated,
        refreshedAt: R,
        benchmarks: parsed.benchmarks,
        weights: parsed.weights,
        stats: { models: parsed.models.length },
        desc: "Posttrain Bench " + parsed.version + "(posttrainbench.com):考察 agent 对开源基座模型做后训练的能力——让 CLI agent 针对 Qwen3-1.7B/4B、SmolLM3-3B、Gemma-3-4B 四个基座分别做微调/强化学习,每个基座按 6 个 benchmark(AIME 2025、Arena Hard Writing、GPQA Main、GSM8K、HealthBench、HumanEval)的官方权重加权,再对四个基座取平均;分数越高说明 agent 越能把弱基座拉起来。",
        models: parsed.models
      }
    );
  }
}

module.exports = registry.register(PosttrainBenchSource);
