// 数据源:Terminal-Bench 4.0(斯坦福/Laude 终端命令行 Agent 评测)
// 站点:https://www.tbench.ai/leaderboard/terminal-bench/4.0
// 数据形态:Next.js App Router 页面,榜单数据以 JSON 内嵌于 self.__next_f RSC 流
//   (形如 \"rows\":[{...}],引号已转义;页面可见的 <tr> 仅为骨架屏)。
// 渠道层级:主源 tbench.ai 官方实测榜 = T1(最高优先级);
//   补充源 datalearner.com/benchmarks/terminal-bench-4-0(全量接口,厂商官方发布)= T2,
//   按"只补缺、不覆盖官方条目"策略合并官方榜未收录模型(官方口径优先)。
// 性质:agent×model 组合条目(66 终端任务);与 3.0/2.1 合并为单一基准组计入总览页综合分(权重 11%)与命中数。
// 输出:data/tbench.js(window.TBENCH),供「权威基准测试」页完整展示与总览矩阵。
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const transport = require("../lib/transport");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const officialSeeds = require("../lib/official-seeds");
const art = require("../lib/aireleasetracker");
const { fetchDataLearnerBenchAll } = require("./datalearner");
const CONFIG = require("../lib/config");

// 模型名归一化(补充源去重匹配):转小写并移除非字母数字字符(与 deepswe 范式一致)
function normName(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }

// 解码 RSC 流字符串转义(与 JS 字符串字面量一致):\" -> "、\\ -> \、\n/\r/\t、\uXXXX
function unescapeStream(s) {
  var out = "", i = 0;
  while (i < s.length) {
    var c = s[i];
    if (c !== "\\") { out += c; i++; continue; }
    var n = s[i + 1];
    if (n === '"') { out += '"'; i += 2; }
    else if (n === "\\") { out += "\\"; i += 2; }
    else if (n === "n") { out += "\n"; i += 2; }
    else if (n === "r" || n === "t") { i += 2; }
    else if (n === "u") { out += String.fromCharCode(parseInt(s.substr(i + 2, 4), 16)); i += 6; }
    else { out += n; i += 2; }
  }
  return out;
}

// 从 RSC 流提取 \"rows\":[...] 数组的 JSON 文本(首个出现的榜单表格)
function extractRowsArray(raw) {
  var marker = '\\"rows\\":[';
  var idx = raw.indexOf(marker);
  if (idx < 0) return null;
  var i = idx + marker.length;
  var depth = 1;
  var start = i;
  while (i < raw.length && depth > 0) {
    var c = raw[i];
    if (c === "\\") { i += 2; continue; }   // 转义序列(如 \" )跳过
    if (c === "[" || c === "{") depth++;
    else if (c === "]" || c === "}") depth--;
    i++;
  }
  if (depth !== 0) return null;
  return unescapeStream("[" + raw.slice(start, i - 1) + "]");
}

// 清理显示成本:"$$3.3k" -> "$3.3k"
function cleanCost(v) {
  return String(v || "").replace(/^\$\$/, "$");
}

// 从 tbench.ai 页面探测当前榜单版本号。
// 依据(2026-12 实测):旧路由 /leaderboard/terminal-bench/4.0|4.1 均已 308 重定向到首页,
// 版本只能从首页解析 —— 页面 h1 为 "TERMINAL-BENCH 4.1",且版本选择器的选中值在同一串里
// (data-slot="select-value">4.1< 或隐藏 input 的 value="4.1")。两处都试,任一命中即可。
// 解析失败返回 null(调用方回退配置里的 version),绝不臆造版本号。
function detectVersion(html) {
  var s = String(html || "");
  // 1) 首选 h1 标题(唯一且语义最明确)
  var m = s.match(/TERMINAL[\s-]*BENCH\s+(\d+(?:\.\d+)?)/i);
  if (m) return m[1];
  // 2) 退回版本选择器的选中值
  var m2 = s.match(/data-slot="select-value"[^>]*>\s*(\d+(?:\.\d+)?)\s*</i);
  if (m2) return m2[1];
  var m3 = s.match(/aria-hidden="true"[^>]*value="(\d+(?:\.\d+)?)"/i);
  if (m3) return m3[1];
  return null;
}

class TBenchSource extends BaseSource {
  constructor() {
    super({
      id: "tbench", name: "Terminal-Bench", type: "html",
      url: CONFIG.sources.tbench.url, host: CONFIG.sources.tbench.host,
      version: CONFIG.sources.tbench.version,
      outFile: "tbench.js", windowVar: "TBENCH"
    });
  }
  async fetch() {
    // 主源(tbench.ai 官方 RSC 流)+ 补充源(datalearner TB 4.0 全量接口)并行抓取
    const [primary, extra, artData] = await Promise.all([
      transport.fetchWithRetry(this.cfg.url),
      fetchDataLearnerBenchAll(CONFIG.sources.datalearner_tbench40.url),
      art.fetchModelsSafe("tbench")
    ]);
    // 自动探测官方榜当前版本号:命中则覆盖配置(配置值退化为兜底默认),
    // 未命中则沿用配置值并在日志里说明,不中断整轮刷新。
    const detected = detectVersion(primary);
    if (detected) {
      if (detected !== this.cfg.version) {
        console.log("  [版本] 探测到官方榜已从 " + this.cfg.version + " 变为 " + detected + ",本次按 " + detected + " 记录");
      }
      this.cfg.version = detected;
    } else {
      console.log("  [版本] 未能从页面探测版本号,沿用配置值 " + this.cfg.version);
    }
    return { art: artData, primary: primary, extra: extra };
  }
  parse(raw) {
    const json = extractRowsArray(raw.primary);
    if (!json) throw new Error("RSC 流中未找到 rows 数组(站点结构变更)");
    let rows;
    try { rows = JSON.parse(json); }
    catch (e) { throw new Error("rows JSON 解析失败: " + e.message); }
    if (!Array.isArray(rows) || !rows.length) throw new Error("rows 数组为空");
    const models = rows.map(function (r) {
      const md = r.metadata || {}, mt = r.metrics || {};
      return {
        rank: r.rank,
        model: (md.model_display && md.model_display.label) || "",
        agent: (md.agent_display && md.agent_display.label) || "",
        effort: md.reasoning_effort || null,
        score: mt.accuracy != null ? Math.round(mt.accuracy * 10) / 10 : null,
        ci: mt.accuracy_ci95_half_width != null ? Math.round(mt.accuracy_ci95_half_width * 10) / 10 : null,
        date: md.display_date || md.date || null,
        tokens: mt.display_total_tokens || null,
        cost: cleanCost(mt.display_cost),
        src: "official"
      };
    }).filter(function (m) { return m.model && m.score != null; });
    if (!models.length) throw new Error("未解析到任何 Terminal-Bench 官方条目");
    models.sort(function (a, b) { return a.rank - b.rank; });
    // 官方榜条目记录其真实榜单版本(tbench.ai 已切到 4.1,该值由 writeContent 解析得到)
    models.forEach(function (m) { m.ver = this.cfg.version; }, this);
    // datalearner 补充:官方已有条目一律不覆盖(官方口径优先),仅追加官方缺失模型。
    // 官方榜模型名为短名(如 "Fable 5.1"),datalearner 为全名("Claude Fable 5.1"),
    // 故除精确匹配外,再做双向后缀匹配(短名 ≥5 字符时)避免同模型重复入库。
    const officialNames = models.map(function (m) { return normName(m.model); });
    function isKnown(name) {
      const n = normName(name);
      return officialNames.some(function (o) {
        return o === n || (o.length >= 5 && n.endsWith(o)) || (n.length >= 5 && o.endsWith(n));
      });
    }
    let dlExtra = raw.extra;
    dlExtra.forEach(function (dl) {
      if (isKnown(dl.name)) return;
      officialNames.push(normName(dl.name));
      models.push({
        rank: null,
        model: dl.name,
        agent: null,
        effort: dl.mode || null,
        score: dl.score,
        ci: null,
        date: dl.date,
        tokens: null,
        cost: null,
        src: "datalearner",
        // datalearner 补充源是 terminal-bench-4-0 详情页,固定为 4.0 口径,
        // 不随官方榜版本号变化(否则会把 4.0 的分数错标成 4.1)
        ver: "4.0"
      });
      console.log("  [datalearner] 补充: " + dl.name + " (" + dl.score + "%)");
    });
    // 厂商官方发布成绩种子层(T2):官方榜与 datalearner 都没有该模型时补入(如 DeepSeek 更新页自测分)。
    // 补充条目不占官方名次:rank 保持 null,绝不重排既有 rank。
    // 种子按「自测时所用榜单版本」分键存放(tbench_v40 / tbench_v41),各自带真实 ver 输出:
    // 官方主榜升到 4.1 后,4.0 的旧种子仍归 4.0 补充口径,4.1 的自测分不得错标成 4.0。
    const SEED_KEYS = [["tbench_v40", "4.0"], ["tbench_v41", "4.1"]];
    SEED_KEYS.forEach(function (pair) {
      officialSeeds.forBenchmark(pair[0]).forEach(function (s) {
        const tag = officialSeeds.srcOf(s);
        if (isKnown(s.name)) { console.log("  [" + tag + "] 已收录,跳过: " + s.name); return; }
        officialNames.push(normName(s.name));
        models.push({
          rank: null,
          model: s.name,
          agent: s.agent || null,
          effort: s.effort || null,
          score: s.score,
          ci: null,
          date: s.date || null,
          tokens: null,
          cost: null,
          src: tag,
          ver: pair[1]
        });
        console.log("  [" + tag + "] 补充(" + pair[1] + "): " + s.name + " (" + s.score + "%)");
      });
    });
    // AI Release Tracker(T3)只补以上渠道都未收录的模型;agent/effort 源站未给出,置空
    // ver:该源按 tbench 4.0 榜单聚合(见 config.js 的 aireleasetracker 配置),固定标 4.0。
    (raw.art ? raw.art.models : []).forEach(function (m) {
      if (isKnown(m.model)) return;
      officialNames.push(normName(m.model));
      models.push({
        rank: null, model: m.model, agent: null, effort: null,
        score: m.score, ci: null, date: null, tokens: null, cost: null,
        src: "aireleasetracker", ver: "4.0"
      });
      console.log("  [aireleasetracker] 补充: " + m.model + " (" + m.score + "%)");
    });
    return { tasks: 66, models: models };
  }
  toStandard(parsed) {
    return normalizer.fromArray(this.cfg.id, parsed.models, function (m, idx) {
      return {
        name: m.model,
        score: m.score,
        rank: idx,
        updated: CONFIG.TODAY,
        metrics: { ci: m.ci },
        meta: { agent: m.agent, effort: m.effort }
      };
    });
  }
  writeContent(parsed) {
    const T = CONFIG.TODAY, R = CONFIG.REFRESHED_AT, v = this.cfg.version, n = parsed.models.length;
    // 条目按真实版本分组计数,供前端/审计区分口径(官方榜 v4.1 + 补充源 v4.0 共存)
    const verCount = {};
    parsed.models.forEach(function (m) { verCount[m.ver || v] = (verCount[m.ver || v] || 0) + 1; });
    const verNote = Object.keys(verCount).sort().reverse().map(function (k) {
      return "v" + k + ":" + verCount[k];
    }).join(" / ");
    return writers.windowVarTemplate("TBENCH",
      "// 数据源:Terminal-Bench " + v + "(斯坦福/Laude)终端命令行 Agent 评测(更新于 " + T + ")\n" +
      "// 主渠道:" + this.cfg.url + "(官方实测榜 T1;榜单版本由页面标题自动探测,当前 v" + v + ")\n" +
      "// 补充:https://www.datalearner.com/benchmarks/terminal-bench-4-0(厂商官方发布 T2,只补缺,官方口径优先)\n" +
      "// 补充:厂商官方发布自测分种子层(如 DeepSeek 更新页 https://api-docs.deepseek.com/zh-cn/updates,官方榜与 datalearner 均缺时补入)\n" +
      "// 补充:https://aireleasetracker.com/benchmark/terminal-bench-4.0(第三方聚合 T3,只补缺失模型)\n" +
      "// " + CONFIG.channelPolicy + "\n" +
      "// 字段说明:model=模型名;effort=推理强度(max 等);agent=Agent 框架(Codex/Claude Code 等);\n" +
      "//          score=解决率(%);ci=95% 置信区间;date=模型发布日期;tokens=总 tokens;cost=总成本($);\n" +
      "//          ver=该条目所属榜单版本(official 条目随官方榜自动更新;datalearner/聚合补缺固定 4.0 口径;种子按厂商自测时所用榜单版本标记,tbench_v40 种子标 4.0、tbench_v41 种子标 4.1);\n" +
      "//          src=数据来源渠道(official=官方榜;datalearner=厂商官方发布补充条目;qwen-official/deepseek-official/tencent-official/moonshot-official 等=厂商官方发布自测分种子,官方榜未收录,无 ci/cost;aireleasetracker=第三方聚合补缺)\n" +
      "// 版本构成:" + verNote + "(顶栏 version 为官方榜版本;补充源沿用其自身口径版本)\n" +
      "// 用途:计入总览页综合分(「榜单基准」组,权重 11%)与命中数;「权威基准测试」页完整展示 agent×model 条目。\n",
      {
        source: "Terminal-Bench",
        url: this.cfg.url,
        channelPolicy: CONFIG.channelPolicy,
        version: v,
        updated: T,
        refreshedAt: R,
        stats: { tasks: parsed.tasks, entries: n, byVersion: verCount },
        desc: "Terminal-Bench " + v + ":在真实命令行环境中评测编码 Agent(66 个任务,校准了时间/CPU/内存资源并移除饱和任务),按 agent×model 组合计分,解决率越高越好。",
        models: parsed.models
      }
    );
  }
}

module.exports = registry.register(TBenchSource);
