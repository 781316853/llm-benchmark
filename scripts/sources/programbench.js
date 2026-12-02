// 数据源:ProgramBench(cleanroom 程序重建·编码 Agent)
// 站点:官方 https://programbench.com/(Meta Superintelligence Labs · Stanford · Harvard);
//       扩展页 https://programbench.com/extended/(同一官方榜的逐档位行,含样本数,作主站兜底);
//       补充源 datalearner 详情接口(protocolCode=programbench-almost-resolved,含厂商官方发布成绩转录,T2)。
// 数据形态:官方 HTML 表格(Rank | Model(+effort) | Agent | Resolved% | Almost% | Cost | Samples);
//          datalearner 为 JSON(results[].evalResult 即 Almost resolved,%);
//          厂商官方发布种子(T2)只补缺失模型的 Almost 行(如 Kimi K3.1 Pro / 腾讯 Hy4)。
// 口径(2026-12-02 起):主指标只保留 Almost resolved(单个任务 ≥95% 隐藏行为测试通过即计为 Almost,
//       取分任务通过率 %);Fully Resolved 与 Raw Pass Rate 不再入库 —— 前者整体 0-7 分区分度极低,
//       后者口径混杂(vals 的 Raw Pass Rate 与厂商 avg pass rate 不可比)。
//       合并按渠道优先级:官方(T1)> datalearner(T2)> 厂商种子(T2),低层级只补缺、不覆盖;
//       同层同模型多档位/多批次取最高分。
// 性质:agent×model 条目(200 个从零重建任务,行为级隐藏测试);仅展示(不计入综合分与命中数)。
// 输出:data/programbench.js(window.PROGRAMBENCH)。
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const transport = require("../lib/transport");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");
const officialSeeds = require("../lib/official-seeds");

function num(v) {
  const n = Number(String(v || "").replace(/[^\d.]/g, ""));
  return isFinite(n) ? n : null;
}

// 模型名归一键(与 js/data.js / model-map.js 同规则)
function normKey(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// 解析官方 programbench.com 榜单(主站与扩展页同构):
// Rank | Model(+effort) | Agent | Resolved% | Almost% | Cost | Samples
// 主指标取 Almost(cells[5]);同模型多档位(如 xhigh / max)取最高分,并保留该档位 effort。
function parseOfficial(html) {
  const map = {};
  if (!html) return map;
  transport.parseTableRows(html).forEach(function (row) {
    const cells = row.text;
    if (cells.length < 6) return;
    const rank = Number(cells[0]);
    if (!isFinite(rank)) return;                  // 表头行跳过(Resolved/Almost 列含 help_outline 文案)
    const almost = num(cells[5]);
    if (almost == null) return;
    let model = String(cells[2] || "").trim();
    if (!model) return;
    // 剥离尾部努力等级:形如 "Claude Opus 5.5 (xhigh)" -> model="Claude Opus 5.5", effort="xhigh"
    let effort = null;
    const em = model.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
    if (em) { model = em[1].trim(); effort = em[2].trim(); }
    const k = normKey(model);
    if (!map[k] || almost > map[k].score) {
      map[k] = { model: model, effort: effort, agent: cells[3] || null, score: almost, src: "official" };
    }
  });
  return map;
}

// 解析 datalearner 的 Almost resolved 协议接口(results[].evalResult 即 Almost %)
// 接口:https://www.datalearner.com/api/get-benchmark-detail/programbench?protocolCode=programbench-almost-resolved
function parseDatalearner(text) {
  const map = {};
  if (!text) return map;
  let j;
  try { j = JSON.parse(text); } catch (e) { return map; }
  (j.results || []).forEach(function (r) {
    const ev = r.evidence || {};
    // 只收 Almost 协议(接口若改回默认 avg-pass-rate,这里直接跳过,避免口径串味)
    if (ev.protocolCode && ev.protocolCode !== "programbench-almost-resolved") return;
    const score = num(r.evalResult);
    const name = String(r.modelAbbrName || r.modelFullName || "").trim();
    if (score == null || !name) return;
    const k = normKey(name);
    if (!map[k] || score > map[k].score) {
      map[k] = { model: name, effort: null, agent: null, score: score, src: "datalearner" };
    }
  });
  return map;
}

class ProgramBenchSource extends BaseSource {
  constructor() {
    super({
      id: "programbench", name: "ProgramBench", type: "html",
      url: CONFIG.sources.programbench.url, host: CONFIG.sources.programbench.host,
      officialUrl: CONFIG.sources.programbench.officialUrl,
      outFile: "programbench.js", windowVar: "PROGRAMBENCH"
    });
  }
  async fetch() {
    // 主源(官方主页)+ 官方扩展页(同榜兜底)+ datalearner Almost 协议,三路并行;补充源失败不阻断主源
    const urls = [
      this.cfg.url,
      CONFIG.sources.programbench.extendedUrl,
      CONFIG.sources.programbench_datalearner.url
    ];
    const [primary, extended, dl] = await Promise.all([
      transport.fetchWithRetry(urls[0]),
      transport.fetchWithRetry(urls[1]).catch(function (e) {
        console.log("  [programbench] 官方扩展页失败:" + e.message); return null;
      }),
      transport.fetchWithRetry(urls[2]).catch(function (e) {
        console.log("  [programbench] datalearner 失败:" + e.message); return null;
      })
    ]);
    return { primary: primary, extended: extended, datalearner: dl };
  }
  parse(raw) {
    const official = parseOfficial(raw.primary);
    const extended = parseOfficial(raw.extended);
    Object.keys(extended).forEach(function (k) {
      if (!official[k] || extended[k].score > official[k].score) official[k] = extended[k];
    });
    const dl = parseDatalearner(raw.datalearner);

    // 渠道优先级:官方(T1)先入,低层级只补缺、不覆盖
    const map = {};
    Object.keys(official).forEach(function (k) { map[k] = Object.assign({}, official[k]); });
    Object.keys(dl).forEach(function (k) {
      if (!map[k]) map[k] = Object.assign({}, dl[k]);
    });
    officialSeeds.forBenchmark("programbench").forEach(function (s) {
      if (s.almost == null) return;                 // 只收 Almost 口径,其余种子不参与
      const tag = officialSeeds.srcOf(s);
      const k = normKey(s.name);
      if (map[k]) { console.log("  [" + tag + "] 已收录,跳过: " + s.name); return; }
      map[k] = {
        model: s.name, effort: s.effort || null, agent: s.agent || null,
        score: s.almost, src: tag
      };
      console.log("  [" + tag + "] 补缺: " + s.name + " (Almost " + s.almost + "%)");
    });

    const models = Object.keys(map).map(function (k) { return map[k]; });
    models.sort(function (a, b) {
      return b.score - a.score || String(a.model).localeCompare(String(b.model));
    });
    models.forEach(function (m, i) { m.rank = i + 1; });
    if (!models.length) throw new Error("未解析到任何 ProgramBench 行");
    return { tasks: 200, models: models };
  }
  toStandard(parsed) {
    return normalizer.fromArray(this.cfg.id, parsed.models, function (m, idx) {
      return { name: m.model, score: m.score, rank: idx, updated: CONFIG.TODAY, metrics: {}, meta: { agent: m.agent, effort: m.effort } };
    });
  }
  writeContent(parsed) {
    const T = CONFIG.TODAY, R = CONFIG.REFRESHED_AT, n = parsed.models.length;
    return writers.windowVarTemplate("PROGRAMBENCH",
      "// 数据源:ProgramBench(cleanroom 程序重建·编码 Agent,更新于 " + T + ")\n" +
      "// 来源:" + this.cfg.url + "(官方:" + this.cfg.officialUrl + ")" +
      " · 官方扩展页 " + CONFIG.sources.programbench.extendedUrl +
      " · datalearner Almost 协议 " + CONFIG.sources.programbench_datalearner.url + "\n" +
      "// 字段说明:model=模型名;effort=推理档位;agent=代理;score=Almost resolved(单个任务 ≥95% 隐藏行为测试通过即计为 Almost,取分任务通过率,%);src=数据来源渠道(official/datalearner/moonshot-official/tencent-official)\n" +
      "// 口径:主指标只保留 Almost resolved;Fully Resolved 与 Raw Pass Rate 已不再入库(区分度低/口径混杂)。\n" +
      "// 用途:「权威基准测试」页完整展示;仅展示,不计入综合分与命中数。\n",
      {
        source: "ProgramBench",
        url: this.cfg.url,
        officialUrl: this.cfg.officialUrl,
        metric: "almost",
        metricLabel: "Almost resolved (≥95%)",
        updated: T,
        refreshedAt: R,
        stats: { tasks: parsed.tasks, entries: n },
        desc: "ProgramBench:仅给编译后二进制与文档,智能体需从零重建完整代码库并复现原程序行为(200 个真实开源项目任务,行为级隐藏测试,不联网、禁止反编译);主指标为 Almost resolved(单个任务 ≥95% 隐藏行为测试通过即计入,取分任务通过率),越高越好。",
        models: parsed.models
      }
    );
  }
}

module.exports = registry.register(ProgramBenchSource);
