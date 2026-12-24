// 数据源:LMArena Code Arena | WebDev(前端 Web 开发权威竞技场,Elo 评分)
// 官方榜:https://arena.ai/leaderboard/code(Cloudflare 防护,直连 403)
// 官方数据集:https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset · config=webdev · split=latest
//   主抓源(2026-12-24 起):官方 webdev 子集 parquet,只取 category=overall(整体 WebDev 榜)。
//   列:model_name / organization / license / rating / rating_lower / rating_upper / vote_count /
//       rank / category / leaderboard_publish_date;rating 为 Elo,lower/upper 为 95% 区间两端。
//   镜像:ModelScope / Hugging Face / hf-mirror 三源并行抓取,按 leaderboard_publish_date 选最新批次
//   (与 arena_agent 同法:ModelScope 可能滞后,不能只在主源失败时才切备源)。
//   ⚠ 2026-11-26~12-24 的主源 llmbenchmark.ai 只覆盖自家 catalog(2026-12-24 页面自述 126 个模型有成绩),
//     而官方 overall 子集在 2026-12-23 已有 177 行 / 155 个 canonical;因此改为官方数据集为主,
//     llmbenchmark.ai 与旧镜像 m.aitntnews.com 仅在官方三镜像全部失败时作 HTML 兜底(不混排)。
// 补充:Arena 官方公告(2026-10-19 / 2026-11-16)转录的 ANNOUNCED 种子仍保留,仅官方批次缺该模型时补缺,
//   同名条目收录后按 seedKey 自动去重。
// 输出:data/arena_webdev.js(window.ARENA_WEBDEV),按原始条目写盘(同一 canonical 的多个推理档位
//   由前端取最高分),供总览「第三方实测」组计分与命中数使用。
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const transport = require("../lib/transport");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");

// 官方数据集只取渲染与计分需要的列(与 arena_agent 相同,hyparquet 的 Int64 可能解成 BigInt,统一转 Number)
const COLUMNS = [
  "model_name", "organization", "license", "rating",
  "rating_lower", "rating_upper", "vote_count",
  "rank", "category", "leaderboard_publish_date"
];

// Arena 官方公告补充(2026-10-19):官方批次尚未收录的新模型由公告人工转录。
// 仅补缺失模型,不覆盖数据集条目;待官方收录同名条目后自动去重失效。
// 公告:DeepSeek-V4.1-Flash-20261017 (Max) 以 1670 分登顶开源模型、总榜 #12
const ANNOUNCED = [
  { name: "deepseek-v4.1-flash-20261017 (max)", org: "DeepSeek", score: 1670, ci: null, votes: null,
    date: "2026-10-19", src: "selftest", sourceUrl: "https://arena.ai/leaderboard/code" },
  // Qwen 官方发布图(2026-11-16)CodeArena Elo 1750;数据集批次未收录时先补缺。
  { name: "qwen4-max (xhigh)", org: "Alibaba", score: 1750, ci: null, votes: null,
    date: "2026-11-16", src: "qwen-official", sourceUrl: "https://qwen.ai/blog?id=qwen4-max" }
];

function round2(n) { return Math.round(n * 100) / 100; }
function toNum(v) {
  if (typeof v === "bigint") return Number(v);
  return v == null ? null : Number(v);
}

// 去重键:忽略 effort 注解,并把 Arena 的 20261017 写法与本站 1017 写法折叠为同一键
function seedKey(s) {
  return String(s || "").toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[\s\-_/.]+(?:xhigh|high|max|medium|low|thinking|think)\s*$/i, "")
    .replace(/2026-10-17|20261017/, "1017")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function mergeAnnounced(models) {
  const have = {};
  models.forEach(function (m) { have[seedKey(m.name)] = true; });
  ANNOUNCED.forEach(function (s) {
    if (have[seedKey(s.name)]) return;
    models.push({ name: s.name, org: s.org, score: s.score, ci: s.ci, votes: s.votes,
      src: s.src || "selftest", date: s.date, sourceUrl: s.sourceUrl });
  });
  models.sort(function (a, b) { return b.score - a.score || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0); });
  return models;
}

// 源站数据日期(HTML 兜底用):优先 JSON-LD 的 temporalCoverage,其次 dateModified(格式 YYYY-MM-DD)。
// 为什么不用抓取日:镜像经常连续多日不更新(如 2026-11-14 的快照一直挂到 11-26),
// 抓取日只能说明"哪天来抓的",拿它当 updated 会让页面把陈旧数据标成当天更新。
function parseSourceDate(html) {
  const blocks = String(html || "").match(/<script[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi) || [];
  const DAY = /^\d{4}-\d{2}-\d{2}$/;
  let fallback = null;
  for (let i = 0; i < blocks.length; i++) {
    const body = blocks[i].replace(/^[\s\S]*?>/, "").replace(/<\/script>\s*$/i, "");
    let data = null;
    try { data = JSON.parse(body); } catch (e) { continue; }
    const list = Array.isArray(data) ? data : [data];
    for (let j = 0; j < list.length; j++) {
      const d = list[j] || {};
      const tc = typeof d.temporalCoverage === "string" ? d.temporalCoverage.trim() : "";
      if (DAY.test(tc)) return tc;
      const dm = typeof d.dateModified === "string" ? d.dateModified.trim() : "";
      if (DAY.test(dm) && !fallback) fallback = dm;
    }
  }
  return fallback;
}

// 从旧镜像页 HTML 解析模型行数组
// 每行:{name, org, score(整数 Elo), ci(±), votes(去掉 K 后缀的近似整数)}
function parseArenaWebdev(html) {
  const rows = html.match(/<tr[^>]*class\s*=\s*"main-row"[\s\S]*?<\/td>\s*<\/tr>/g) || [];
  const models = [];
  rows.forEach(function (tr) {
    // tr 开标签内:data-name / data-org / data-score / data-detail-votes
    const openTag = tr.slice(0, tr.indexOf(">") + 1);
    const nameM = openTag.match(/data-name\s*=\s*"([^"]+)"/);
    const orgM = openTag.match(/data-org\s*=\s*"([^"]+)"/);
    const scoreM = openTag.match(/data-score\s*=\s*"([\d.]+)"/);
    const votesM = openTag.match(/data-detail-votes\s*=\s*"([^"]+)"/);
    if (!nameM || !scoreM) return;
    // 置信区间:行内 <span class="score-ci-inline">±N</span>
    const ciM = tr.match(/class="score-ci-inline"[^>]*>\s*±([\d.]+)/);
    // 投票数 "8.1K" / "3.2K" / 纯数字 -> 近似整数(千分)
    let votes = null;
    if (votesM && votesM[1]) {
      const v = votesM[1].trim();
      const km = v.match(/^([\d.]+)K$/i);
      votes = km ? Math.round(parseFloat(km[1]) * 1000) : (isFinite(Number(v)) ? Number(v) : null);
    }
    models.push({
      name: nameM[1].trim(),
      org: orgM ? orgM[1].trim() : "",
      score: Math.round(parseFloat(scoreM[1]) * 1000) / 1000,
      ci: ciM ? parseFloat(ciM[1]) : null,
      votes: votes,
      src: "selftest"
    });
  });
  if (!models.length) throw new Error("镜像页未解析到 main-row 数据(站点结构变更)");
  models.sort(function (a, b) { return b.score - a.score; });
  return mergeAnnounced(models);
}

// 从 llmbenchmark.ai HTML 兜底页解析 LMArena WebDev 表(<table class="pt">):
// 行内 <a class="name">模型</a> + <span class="by">厂商</span>,结果在 span.mono.tabular.key-n,
// 其后两个 mono 单元格依次是投票数与 ±95% 区间(部分行可能缺其一)。
function decodeEntities(s) {
  return String(s || "")
    .replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").trim();
}
function parseLlmBenchmarkWebdev(html) {
  const rows = html.match(/<tr>[\s\S]*?<\/tr>/g) || [];
  const models = [];
  rows.forEach(function (tr) {
    const nm = tr.match(/<a class="name"[^>]*>([\s\S]*?)<\/a>/);
    const sc = tr.match(/key-n">([\d.]+)</);
    if (!nm || !sc) return;
    const org = tr.match(/<span class="by">([\s\S]*?)<\/span>/);
    const monos = (tr.match(/<span class="mono tabular">[\s\S]*?<\/span>/g) || []).map(function (x) {
      return decodeEntities(x.replace(/<[^>]+>/g, ""));
    });
    const votes = monos.find(function (s) { return /^[\d,]+$/.test(s); });
    const ci = monos.find(function (s) { return /^±/.test(s); });
    models.push({
      name: decodeEntities(nm[1]),
      org: org ? decodeEntities(org[1]) : "",
      score: Math.round(parseFloat(sc[1]) * 1000) / 1000,
      ci: ci ? parseFloat(ci.replace(/[^\d.]/g, "")) : null,
      votes: votes ? Number(votes.replace(/,/g, "")) : null,
      src: "llmbenchmark"
    });
  });
  if (!models.length) throw new Error("llmbenchmark 页未解析到 WebDev 表格(站点结构变更)");
  models.sort(function (a, b) { return b.score - a.score; });
  return mergeAnnounced(models);
}

class ArenaWebdevSource extends BaseSource {
  constructor() {
    super({
      id: "arena_webdev", name: "Code Arena WebDev (LMArena)", type: "parquet",
      url: CONFIG.sources.arena_webdev.url, host: CONFIG.sources.arena_webdev.host,
      outFile: "arena_webdev.js", windowVar: "ARENA_WEBDEV"
    });
    this.fallbackUrl = CONFIG.sources.arena_webdev.fallbackUrl;
    this.mirrorUrl = CONFIG.sources.arena_webdev.mirrorUrl;
    this.datasetUrl = CONFIG.sources.arena_webdev.datasetUrl;
    this.htmlUrl = CONFIG.sources.arena_webdev.htmlUrl;
    this.legacyUrl = CONFIG.sources.arena_webdev.legacyUrl;
    this.officialUrl = CONFIG.sources.arena_webdev.officialUrl;
  }
  async fetch() {
    // 官方数据集三镜像并行:单源少重试,避免某个镜像被墙时 4 次 × 30s 超时拖慢整轮刷新
    const mirrors = [
      { label: "ModelScope", url: this.cfg.url },
      { label: "Hugging Face", url: this.fallbackUrl },
      { label: "hf-mirror", url: this.mirrorUrl }
    ].filter(function (m) { return m.url; });
    const results = await Promise.allSettled(mirrors.map(async function (m) {
      return { label: m.label, buf: await transport.fetchWithRetry(m.url, { binary: true, retries: 1 }) };
    }));
    const ok = [], errs = [];
    results.forEach(function (r, i) {
      if (r.status === "fulfilled") ok.push(r.value);
      else {
        errs.push(mirrors[i].label + ": " + r.reason.message);
        console.log("  [arena_webdev] " + mirrors[i].label + " 官方数据集抓取失败: " + r.reason.message);
      }
    });
    if (ok.length) return { kind: "dataset", mirrors: ok };

    // 官方数据集三镜像全部失败时,依次回退 llmbenchmark.ai → 旧镜像 aitntnews → 官方 HTML(大概率 403)
    console.log("  [arena_webdev] 官方数据集三镜像全部失败,回退 llmbenchmark.ai HTML 快照(" + errs.join("; ") + ")");
    try {
      return { kind: "html", sourceKind: "llmbenchmark", html: await transport.fetchWithRetry(this.htmlUrl, { retries: this.cfg.retries }) };
    } catch (e) {
      console.log("  [arena_webdev] llmbenchmark.ai 也失败,尝试旧镜像(" + e.message + ")");
      try {
        return { kind: "html", sourceKind: "aitntnews", html: await transport.fetchWithRetry(this.legacyUrl) };
      } catch (e2) {
        console.log("  [arena_webdev] 旧镜像也失败,尝试官方 HTML(" + e2.message + ")");
        return { kind: "html", sourceKind: "official", html: await transport.fetchWithRetry(this.officialUrl) };
      }
    }
  }
  async parse(raw) {
    if (raw && raw.kind === "html") return this.parseHtml(raw.html);
    const sources = (raw && raw.mirrors) || [];
    const parsed = [];
    for (const s of sources) {
      try {
        parsed.push(Object.assign({ label: s.label }, await this.parseBuffer(s.buf)));
      } catch (e) {
        console.log("  [arena_webdev] " + s.label + " 解析失败: " + e.message);
      }
    }
    if (!parsed.length) throw new Error("Code Arena WebDev 数据集未解析到有效条目(所有镜像均失败)");
    // 选最新批次:优先 leaderboard_publish_date 最新,日期相同再取条目多者
    parsed.sort(function (a, b) {
      if (a.datasetUpdated !== b.datasetUpdated) return a.datasetUpdated < b.datasetUpdated ? 1 : -1;
      return b.models.length - a.models.length;
    });
    const best = parsed[0];
    parsed.slice(1).forEach(function (o) {
      if (o.datasetUpdated !== best.datasetUpdated) {
        console.log("  [arena_webdev] 选用 " + best.label + "(" + best.datasetUpdated + ")," +
          o.label + " 批次较旧(" + o.datasetUpdated + ")");
      }
    });
    const ageDays = (Date.now() - new Date(best.datasetUpdated + "T00:00:00Z").getTime()) / 86400000;
    if (ageDays > 8) {
      console.log("  [arena_webdev] ⚠ 数据集批次 " + best.datasetUpdated + " 已 " + Math.round(ageDays) + " 天未更新");
    }
    const models = best.models;
    mergeAnnounced(models);
    return {
      models: models,
      updated: best.datasetUpdated,
      datasetUpdated: best.datasetUpdated,
      stats: { models: models.length },
      kind: "dataset"
    };
  }
  async parseBuffer(buf) {
    if (!Buffer.isBuffer(buf) || !buf.length) throw new Error("未取到 webdev parquet 二进制内容");
    const { parquetReadObjects } = await import("hyparquet");
    const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
    const raw = await parquetReadObjects({ file: ab, columns: COLUMNS });
    if (!raw.length) throw new Error("webdev 子集未解析到数据(数据集结构变更)");

    // 只取官方最新一次发布(防御:latest 分片若混入历史日期,按日期取最新一批)
    const dates = raw.map(function (r) { return String(r.leaderboard_publish_date || "").slice(0, 10); })
      .filter(Boolean).sort();
    const updated = dates[dates.length - 1] || CONFIG.TODAY;
    // 只取整体榜 overall(另有 webdev-html / webdev-react / image_to_webdev 等子项,不混入总分)
    const rows = raw.filter(function (r) {
      return String(r.leaderboard_publish_date || "").slice(0, 10) === updated && r.category === "overall";
    });

    const models = [];
    rows.forEach(function (r) {
      const name = String(r.model_name || "").trim();
      const rating = toNum(r.rating);
      if (!name || rating == null || !isFinite(rating)) return;
      const lo = toNum(r.rating_lower), hi = toNum(r.rating_upper);
      const votes = toNum(r.vote_count);
      models.push({
        name: name,
        org: String(r.organization || ""),
        score: round2(rating),                                   // 原始 Elo 保留 2 位小数
        ci: (lo != null && hi != null && isFinite(lo) && isFinite(hi)) ? round2((hi - lo) / 2) : null,
        votes: votes != null && isFinite(votes) ? votes : null,  // 投票数
        src: "lmarena-webdev",
        _rating: rating
      });
    });
    if (!models.length) throw new Error("webdev 子集 overall 未解析到有效条目");
    // 先按未舍入的 rating 降序排,再去掉临时字段,避免四舍五入把相邻名次排乱
    models.sort(function (a, b) { return b._rating - a._rating || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0); });
    models.forEach(function (m) { delete m._rating; });
    return { models: models, datasetUpdated: updated };
  }
  parseHtml(html) {
    // 记源站数据日期(写文件时作 updated),再按页面结构选择解析器
    const dataDate = parseSourceDate(html);
    if (!dataDate) console.log("  [arena_webdev] 源页未声明数据日期,updated 退回抓取日");
    const lmb = /<a class="name"[^>]*>/.test(html) && /class="mono tabular key-n"/.test(html);
    const models = lmb ? parseLlmBenchmarkWebdev(html) : parseArenaWebdev(html);
    return {
      models: models,
      updated: dataDate || CONFIG.TODAY,
      stats: { models: models.length },
      kind: "html"
    };
  }
  toStandard(parsed) {
    var srcId = this.cfg.id;
    return normalizer.fromArray(srcId, parsed.models, function (m, idx) {
      return {
        name: m.name, score: m.score, rank: idx, updated: parsed.updated,
        metrics: { ci: m.ci, votes: m.votes, org: m.org },
        meta: {}
      };
    });
  }
  writeContent(parsed) {
    const isDataset = parsed.kind === "dataset";
    const dateNote = isDataset
      ? "数据集批次 " + parsed.datasetUpdated + "(官方 webdev/latest,category=overall)"
      : "HTML 兜底快照,源页数据日期 " + parsed.updated;
    const payload = {
      source: "Code Arena WebDev (LMArena)",
      officialUrl: this.officialUrl,
      datasetUrl: this.datasetUrl
    };
    if (isDataset) {
      payload.url = this.cfg.url;
      payload.fallbackUrl = this.fallbackUrl;
      payload.mirrorUrl = this.mirrorUrl;
    } else {
      payload.url = this.htmlUrl;
      payload.fallbackUrl = this.legacyUrl;
    }
    payload.updated = parsed.updated;
    if (isDataset) payload.datasetUpdated = parsed.datasetUpdated;
    payload.version = "overall";
    payload.metric = "Elo score";
    payload.desc = "LMArena Code Arena 前端竞技场:社区匿名盲测投票,衡量模型生成可交互 Web 应用的能力,Elo 评分(0-2000 区间)。";
    payload.stats = { models: parsed.models.length };
    payload.models = parsed.models;
    return writers.windowVarTemplate("ARENA_WEBDEV",
      "// 数据源:LMArena Code Arena | WebDev(前端 Web 开发权威竞技场,Elo 评分)\n" +
      "// 官方榜:" + this.officialUrl + "(Cloudflare 防护,直连 403)\n" +
      "// 官方数据集:" + this.datasetUrl + " · config=webdev · split=latest · category=overall\n" +
      "// 主抓源(2026-12-24 起):官方数据集 webdev/latest parquet;ModelScope / Hugging Face / hf-mirror 三源并行,按 leaderboard_publish_date 选最新批次\n" +
      "// 批次:" + dateNote + "\n" +
      "// 回退源:" + this.htmlUrl + "(仅自家 catalog,覆盖不全) → " + this.legacyUrl + "(停在 2026-11-14),仅官方数据集三镜像全部失败时兜底,不混排\n" +
      "// 说明:旧主源 llmbenchmark.ai 2026-12-24 自述 catalog 内仅 126 个模型有 WebDev 成绩,官方 overall 子集为 177 行;\n" +
      "//      故改为官方为主。补充:Arena 官方公告转录的 ANNOUNCED 种子仅补缺,同名条目收录后按 seedKey 自动去重。\n" +
      "// 字段说明:name=官方原始名(含 effort 档位);org=厂商;score=Elo 得分(保留 2 位小数);ci=±95% 半置信区间;votes=投票数\n" +
      "// 用途:总览页「第三方实测」组基准之一,计入综合分与命中数;前端按 canonical 取最高分归入。\n",
      payload
    );
  }
}

module.exports = registry.register(ArenaWebdevSource);
