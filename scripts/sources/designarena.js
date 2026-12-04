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

// 从 HTML 的模型注册表里取 modelId -> displayName 映射。
// 源站榜单行只给内部代号(arbela / washington / california …),真实模型名在同页的
//   \"arbela\":{\"id\":\"arbela\",\"displayName\":\"MiniMax-M4\",\"provider\":\"minimax\",…}
// 这块注册表里。不映射的话站内会显示 "arbela" 这种代号,
// 无法与其它榜的 "MiniMax M4" 归一,榜单上看起来就「没有这个模型」。
function extractModelNames(html) {
  const map = {};
  const re = /\\"id\\":\\"([a-z0-9\-_.]+)\\",\\"displayName\\":\\"([^"\\]+)\\"/g;
  let m;
  while ((m = re.exec(html))) {
    const id = m[1];
    const name = m[2].replace(/\\u([0-9a-f]{4})/gi, function (_, h) {
      return String.fromCharCode(parseInt(h, 16));
    }).trim();
    if (id && name && !map[id]) map[id] = name;
  }
  return map;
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
    // 人类可读名:优先用注册表 displayName,取不到时回退 modelId(不臆造)。
    const names = extractModelNames(raw);
    let renamed = 0;
    const models = rows.map(function (d) {
      const disp = names[d.modelId] || null;
      if (disp) renamed++;
      return {
        modelId: d.modelId,
        model: disp || d.modelId,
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
    if (renamed) console.log("  [designarena] 用源站 displayName 还原 " + renamed + "/" + models.length + " 个模型名");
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
      "// 字段:model=源站 displayName(取不到时回退 modelId);modelId=源站内部代号(如 arbela=MiniMax-M4);\n" +
      "//      elo=Elo 分;winRate=胜率(%);battles=对战场次;\n" +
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
