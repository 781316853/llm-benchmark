// 数据源:BenchCAD 2.1 Core(程序化 CAD 基准 2.1 版,官方榜单页内嵌 HTML 表格)
// 站点:https://benchcad.com/leaderboard(发布说明:https://benchcad.com/blog/benchcad-2-1)
// 渠道:benchcad.com 官方榜 = T1;GitHub(BenchCAD-org/benchcad-2-main)仅提供参考结果与发布说明,
//   不含完整 2.1 榜单,故从官方榜单页解析两张 embedded table:
//   - data-lb21="harness":标准 2.1 harness(60 轮 / 每题 50 万输出 token / 推理跨轮保留)
//   - data-lb21="own":自定义 harness(Claude Code / Codex 等,各 harness 分数不可横比)
// 口径:Core 100 道 held-out 题 / 6 个 CAD·PCB 任务,score 0-1;2.1 与 2.0/1.0 分数不可比。
//   官方榜含折叠行(lbt__more hidden),含每个推理档位;标 ≈ 的分数/成本为官方自系统卡图表读取的估计值。
// 性质:主办方 BenchCAD 自建自测的官方榜,但各榜为不同 harness 独立评分,不与其他基准混算。
// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数;列入一致性校验排除项。
// 输出:data/benchcad21.js(window.BENCHCAD21)。
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const transport = require("../lib/transport");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");

function text(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function parseScore(cell) {
  const s = text(cell);
  const m = /([0-9]+(?:\.[0-9]+)?)/.exec(s);
  if (!m) throw new Error("BenchCAD 2.1 分数无法解析:" + s);
  return { score: parseFloat(m[1]), scoreApprox: /^≈/.test(s) };
}

function parseCi(cell) {
  const s = text(cell);
  if (!s || s === "—") return null;
  const v = parseFloat(s);
  return isFinite(v) ? v : null;
}

function parseCost(cell) {
  const s = text(cell);
  const m = /\$([0-9]+(?:\.[0-9]+)?)/.exec(s);
  if (!m) return { costUsd: null, costApprox: false };
  return { costUsd: parseFloat(m[1]), costApprox: /^≈/.test(s) };
}

// 解析一张 data-lb21 表;own 榜比 harness 榜多一列 Harness
function parseBoard(html, key) {
  const re = new RegExp('<div class="lbt21" data-lb21="' + key + '"[^>]*>([\\s\\S]*?)</table>');
  const m = re.exec(html);
  if (!m) throw new Error("未找到 BenchCAD 2.1 的 data-lb21=" + key + " 榜单表");
  const own = key === "own";
  const rows = [];
  const trRe = /<tr[^>]*>([\s\S]*?)<\/tr>/g;
  let tr;
  while ((tr = trRe.exec(m[1]))) {
    const tds = [];
    const tdRe = /<td[^>]*>([\s\S]*?)<\/td>/g;
    let td;
    while ((td = tdRe.exec(tr[1]))) tds.push(td[1]);
    if (!tds.length) continue; // 表头行
    let i = 0;
    const rank = parseInt(text(tds[i++]), 10);
    if (!isFinite(rank)) continue;
    const modelCell = tds[i++];
    const b = /<b>([\s\S]*?)<\/b>/.exec(modelCell);
    const small = /<small[^>]*>([\s\S]*?)<\/small>/.exec(modelCell);
    let rawModel = text(b ? b[1] : modelCell);
    let effort = null;
    const em = /^(.*?)\s*\((max|xhigh|high|medium|low)\)\s*$/i.exec(rawModel);
    if (em) { rawModel = em[1].trim(); effort = em[2].toLowerCase(); }
    const credit = text(small ? small[1] : "");
    const om = /credit to ([A-Za-z][A-Za-z ]+?)(?:\s*[·,]|$)/.exec(credit);
    const org = om ? om[1].trim() : null;
    let harness = null;
    if (own) harness = text(tds[i++]) || null;
    const sc = parseScore(tds[i++]);
    const ci = parseCi(tds[i++]);
    const cost = parseCost(tds[i++]);
    const rec = {
      rank: rank,
      board: key,
      model: rawModel,
      org: org,
      effort: effort,
      score: sc.score,
      scoreApprox: sc.scoreApprox,
      ci: ci,
      costUsd: cost.costUsd,
      costApprox: cost.costApprox
    };
    if (harness) rec.harness = harness;
    rows.push(rec);
  }
  if (!rows.length) throw new Error("BenchCAD 2.1 " + key + " 榜未解析到任何行");
  rows.sort(function (a, b) { return a.rank - b.rank; });
  return rows;
}

class BenchCAD21Source extends BaseSource {
  constructor() {
    super({
      id: "benchcad21", name: "BenchCAD 2.1", type: "html",
      url: CONFIG.sources.benchcad21.url, host: CONFIG.sources.benchcad21.host,
      boardUrl: CONFIG.sources.benchcad21.boardUrl,
      blogUrl: CONFIG.sources.benchcad21.blogUrl,
      repoUrl: CONFIG.sources.benchcad21.repoUrl,
      outFile: "benchcad21.js", windowVar: "BENCHCAD21"
    });
  }
  async fetch() {
    return transport.fetchWithRetry(this.cfg.url);
  }
  parse(raw) {
    const html = String(raw || "");
    if (!/data-lb21="harness"/.test(html)) {
      throw new Error("未找到 BenchCAD 2.1 标准榜(data-lb21=harness),源站结构可能已变");
    }
    return {
      boards: {
        harness: { label: "标准 2.1 harness", rows: parseBoard(html, "harness") },
        own: { label: "自定义 harness", rows: parseBoard(html, "own") }
      }
    };
  }
  toStandard(parsed) {
    // 仅取标准 2.1 harness 行供质量报告完整性;0-1 分 → 百分制
    return normalizer.fromArray(this.cfg.id, parsed.boards.harness.rows, function (m, idx) {
      return {
        name: m.model,
        score: Math.round(m.score * 1000) / 10,
        rank: idx,
        updated: CONFIG.TODAY,
        metrics: {},
        meta: { org: m.org, effort: m.effort }
      };
    });
  }
  writeContent(parsed) {
    const T = CONFIG.TODAY, R = CONFIG.REFRESHED_AT;
    const nStd = parsed.boards.harness.rows.length;
    const nOwn = parsed.boards.own.rows.length;
    return writers.windowVarTemplate("BENCHCAD21",
      "// 数据源:BenchCAD 2.1 Core(官方榜单 HTML,抓取于 " + T + ")\n" +
      "// 来源:" + this.cfg.url + "(官方榜;发布说明:" + this.cfg.blogUrl + ";代码:" + this.cfg.repoUrl + ")\n" +
      "// 渠道优先级:官方榜单 = T1;2.1 与 2.0/1.0 分数不可比,独立章节/独立数据文件,不改写旧 BenchCAD(1.0)。\n" +
      "// 口径:Core 100 道 held-out 题 / 6 个 CAD·PCB 任务,score 0-1;两张独立榜:\n" +
      "//   harness=标准 2.1 harness(60 轮 / 每题 50 万输出 token / 推理跨轮保留,5 次通过均值,±95% 仅官方给出时显示);\n" +
      "//   own=自定义 harness(Claude Code / Codex 等,跨 harness 分数不可横比,与标准榜分列)。\n" +
      "// 字段:rows[]=rank(官方名次)/board/model/org(credit to 厂商)/effort/score(0-1)/scoreApprox(≈ 估计值)\n" +
      "//       /ci(±95%)/costUsd/costApprox(≈ 成本估计);harness 仅 own 榜有。\n" +
      "// 说明:标 ≈ 的分数与成本为官方自厂商 system card 图表读取的估计值;官方榜折叠行(lbt__more)已全部收录。\n" +
      "// 用途:「权威基准测试」页展示;仅展示,不计入综合分/命中数,列入跨源一致性校验排除项。\n",
      {
        source: "BenchCAD 2.1",
        version: "2.1",
        releaseDate: "2026-11-05",
        url: this.cfg.url,
        boardUrl: this.cfg.boardUrl,
        blogUrl: this.cfg.blogUrl,
        repoUrl: this.cfg.repoUrl,
        channelPolicy: CONFIG.channelPolicy,
        updated: T,
        refreshedAt: R,
        stats: { cases: 100, tasks: 6, standardRows: nStd, customRows: nOwn },
        desc: "BenchCAD 2.1 Core:程序化 CAD 基准 2.1 版,100 道 held-out 题、6 个 CAD/PCB 任务,"
          + "每个推理档位一行,score 0-1(越高越好);两张独立榜分别为标准 2.1 harness 与自定义 harness"
          + "(Claude Code / Codex 等),不同 harness 分数不可横比,2.1 与 2.0/1.0 分数亦不可比;仅展示。",
        boards: parsed.boards
      }
    );
  }
}

module.exports = registry.register(BenchCAD21Source);
