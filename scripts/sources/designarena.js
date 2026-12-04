// 数据源:DesignArena(designarena.ai · 人工投票的前端/设计作品竞技场)
// 口径:匿名两两对比投票,按 Bradley-Terry 拟合 Elo 分(1200 起,越高越好);
//      数据为 "allcategories / models / public" 总榜,与页面 ?board=code&section=overall 一致。
// 数据:Next.js 服务端渲染的 flight payload 里内嵌 seed.boards JSON(转义片段),
//      反转义后按括号配对取出并 JSON.parse;不依赖运行时渲染。
// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。
// 输出:data/designarena.js(window.DESIGNARENA)
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");

// 从 HTML 里取 seed.boards 数组:先反转义,再按括号配对截取,避免被 JSON 字符串里的括号干扰
function extractBoards(html) {
  const at = html.indexOf('\\"boards\\":[');
  if (at < 0) return null;
  const tail = html.slice(at).replace(/\\"/g, '"').replace(/\\\\/g, "\\");
  const start = tail.indexOf("[");
  if (start < 0) return null;
  let depth = 0, inStr = false;
  for (let i = start; i < tail.length; i++) {
    const c = tail[i];
    if (inStr) { if (c === "\\") { i++; continue; } if (c === '"') inStr = false; continue; }
    if (c === '"') { inStr = true; continue; }
    if (c === "[") depth++;
    else if (c === "]") { depth--; if (depth === 0) return tail.slice(start, i + 1); }
  }
  return null;
}

class DesignArenaSource extends BaseSource {
  constructor() {
    super({
      id: "designarena", name: "DesignArena", type: "html",
      url: CONFIG.sources.designarena.url,
      host: CONFIG.sources.designarena.host,
      officialUrl: CONFIG.sources.designarena.officialUrl,
      outFile: "designarena.js", windowVar: "DESIGNARENA"
    });
  }
  parse(raw) {
    const lit = extractBoards(raw);
    if (!lit) throw new Error("未找到 seed.boards 数据");
    const boards = JSON.parse(lit);
    if (!Array.isArray(boards) || !boards.length) throw new Error("boards 为空");
    // 优先取总榜(allcategories);源站改版时回退第一个 board
    const board = boards.filter(function (b) { return /allcategories/i.test(String(b.category)); })[0] || boards[0];
    const rows = (board.data || []).filter(function (d) { return d && d.elo != null; });
    if (!rows.length) throw new Error("board 无 elo 数据");
    const models = rows.map(function (d) {
      return {
        modelId: d.modelId,
        model: d.modelId,
        elo: Number(d.elo),
        winRate: d.winRate != null ? Number(d.winRate) : null,
        battles: d.battles != null ? Number(d.battles) : null,
        wins: d.wins != null ? Number(d.wins) : null,
        losses: d.losses != null ? Number(d.losses) : null,
        btStdErr: d.btStdErr != null ? Number(d.btStdErr) : null,
        avgGenerationTimeMs: d.avgGenerationTimeMs != null ? Number(d.avgGenerationTimeMs) : null,
        src: "official"
      };
    });
    models.sort(function (a, b) { return b.elo - a.elo; });
    models.forEach(function (m, i) { m.rank = i + 1; });
    return { updated: CONFIG.TODAY, board: board.category || "", models: models };
  }
  toStandard(parsed) {
    return normalizer.fromArray("designarena", parsed.models, function (m, idx) {
      return {
        name: m.model, score: m.elo, rank: idx,
        updated: parsed.updated || CONFIG.TODAY,
        metrics: { winRate: m.winRate, battles: m.battles }
      };
    });
  }
  writeContent(parsed) {
    const R = CONFIG.REFRESHED_AT;
    return writers.windowVarTemplate("DESIGNARENA",
      "// 数据源:DesignArena(designarena.ai,指纹更新 " + (parsed.updated || "未知") + ")\n" +
      "// 来源:" + this.cfg.url + "\n" +
      "// 口径:匿名两两对比投票,Bradley-Terry 拟合 Elo(1200 起);board=" + (parsed.board || "allcategories") + "\n" +
      "// 字段:elo=Elo 分;winRate=胜率(%);battles=对战场次;\n" +
      "// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。\n",
      {
        source: "DesignArena",
        url: this.cfg.url,
        officialUrl: this.cfg.officialUrl,
        updated: parsed.updated,
        refreshedAt: R,
        board: parsed.board,
        stats: { models: parsed.models.length },
        desc: "DesignArena(designarena.ai):设计作品的人工投票竞技场——两个模型匿名生成同一设计任务(HTML/CSS 网页、3D、数据可视化等),由真实用户二选一,再按 Bradley-Terry 拟合 Elo 分(1200 起)。本表取 allcategories/models/public 总榜,与官网 leaderboard?board=code&section=overall 同口径。",
        models: parsed.models
      }
    );
  }
}

module.exports = registry.register(DesignArenaSource);
