// 数据源:CAD Arena(Normal AI · 原生 CAD 平台的真实零件重建)
// 站点:https://normal.ai/leaderboard/cad-arena(研究报告:https://normal.ai/research/cadarena)
// 数据形态:服务端渲染 HTML 表格(Next.js 但榜单行直接出现在 <tbody> 里,无需解析 RSC)。
//   每行 = 一个模型,总分在 <td class="*_score">0.754</td> 里;
//   同一行 bar 单元格上的 aria-label 才带完整口径:
//     "CAD Arena score 0.754, 95 percent interval 0.706 to 0.795, geometry 0.890, editability 0.493"
//   其余列(harness / cost / tokens / turns / scored)是纯文本 td。
// 口径:18 个机械零件(每个都以工程图纸给出)× 5 个原生 CAD 平台
//   (SolidWorks / NX Open / Fusion / Build123d / FeatureScript),一个 trial = 一个模型 × 一个零件 × 一个平台;
//   验证器同时评几何正确性(geometry)与结果的可编辑性(editability),总分是两者均值,0-1。
//   被丢弃的无输出 trial 不参与计分,故 scored 列形如 "88 of 90"。
// 渠道:Normal AI 自建自测的官方榜(T1),无更高优先级渠道可合并。
// 性质:仅展示,不计入综合分与命中数(0-1 量纲,且属 3D/CAD 专项能力,与编码类主基准不同量纲)。
// 输出:data/cadarena.js(window.CADARENA)。
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const transport = require("../lib/transport");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");

// 榜单表体:<tbody> ... </tbody>(页面里只有这一张表,首个 tbody 即榜单)
function extractTbody(html) {
  const m = /<tbody>([\s\S]*?)<\/tbody>/.exec(html);
  return m ? m[1] : null;
}

// 取首个捕获组,缺失返回 null
function grab(re, s) {
  const m = re.exec(s);
  return m ? m[1] : null;
}

function num(v) {
  if (v == null || v === "") return null;
  const n = Number(v);
  return isFinite(n) ? n : null;
}

// 保留 3 位小数(源站总分/子分都是 0-1 三位小数)
function round3(v) { return v == null ? null : Math.round(Number(v) * 1000) / 1000; }

// "<div><span>...</span></div>" 之类取纯文本
function plain(s) {
  return transport.htmlDecode(String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

class CadArenaSource extends BaseSource {
  constructor() {
    super({
      id: "cad_arena", name: "CAD Arena", type: "html",
      url: CONFIG.sources.cad_arena.url, host: CONFIG.sources.cad_arena.host,
      officialUrl: CONFIG.sources.cad_arena.officialUrl,
      reportUrl: CONFIG.sources.cad_arena.reportUrl,
      outFile: "cadarena.js", windowVar: "CADARENA"
    });
  }
  parse(html) {
    const tbody = extractTbody(html);
    if (!tbody) throw new Error("未找到榜单表体 <tbody>(站点改版?)");

    const trs = tbody.match(/<tr>[\s\S]*?<\/tr>/g) || [];
    if (!trs.length) throw new Error("榜单表体里没有数据行(站点改版?)");

    const models = [];
    trs.forEach(function (tr) {
      const name = grab(/class="[^"]*_modelName">([^<]+)</, tr);
      // 没有模型名的行(表头/空行)直接跳过,不静默产出无主名条目
      if (!name) return;

      const org = grab(/class="[^"]*_modelFull">([^<]+)</, tr);
      const score = num(grab(/class="[^"]*_score">([\d.]+)</, tr));
      if (score == null) throw new Error("模型 " + name + " 缺少总分单元格(站点改版?)");

      // aria-label 是唯一带子分与区间的字段,缺失说明 bar 单元格结构变了
      const aria = grab(/aria-label="(CAD Arena score [^"]+)"/, tr);
      if (!aria) throw new Error("模型 " + name + " 缺少 aria-label(站点改版?)");

      // 纯文本 td:索引 0/1 是排名与模型单元格,2 是总分,3 是 bar 单元格,
      // 其后依次是 harness / cost / tokens / turns / scored
      const tds = (tr.match(/<td[^>]*>[\s\S]*?<\/td>/g) || []).map(plain);
      const rest = tds.slice(4);

      models.push({
        model: transport.htmlDecode(name).trim(),
        org: org ? transport.htmlDecode(org).trim() : null,
        score: round3(score),                                        // 总分 0-1(geometry 与 editability 均值)
        geometry: round3(num(grab(/geometry ([\d.]+)/, aria))),      // 几何正确性子分 0-1
        editability: round3(num(grab(/editability ([\d.]+)/, aria))),// 结果可编辑性子分 0-1
        ciLow: round3(num(grab(/interval ([\d.]+) to/, aria))),       // 95% bootstrap 下界
        ciHigh: round3(num(grab(/to ([\d.]+),/, aria))),              // 95% bootstrap 上界
        harness: rest[0] || null,                                    // 实测所用 Agent 脚手架
        costUsd: num(String(rest[1] || "").replace(/[$,\s]/g, "")),  // 单次计分 trial 的平均成本($)
        tokens: rest[2] || null,                                     // 平均 token(源站已按 k/M 缩写)
        turns: num(rest[3]),                                         // 平均轮次
        scored: rest[4] || null,                                     // "88 of 90":有效计分 trial 占比
        src: "official"
      });
    });

    if (!models.length) throw new Error("未解析到任何 CAD Arena 行");
    models.sort(function (a, b) { return b.score - a.score; });
    models.forEach(function (m, i) { m.rank = i + 1; });

    // 页面级元数据(缺失不影响榜单,回退为空/默认)
    // ⚠ 这个页面是 React 服务端渲染,数字与文字之间会插 <!-- --> 注释占位,
    //   所以 "18<!-- --> mechanical parts" 不能直接写成 /Parts\s*(\d+)\s*mechanical/。
    const updatedM = /Last updated\s*([A-Z][a-z]{2} \d{1,2}, \d{4})/.exec(html);
    const stripped = html.replace(/<!--[\s\S]*?-->/g, "");
    const partsM = /Parts<\/dt>\s*<dd>\s*(\d+)\s*mechanical parts/.exec(stripped);

    return {
      models: models,
      updatedRaw: updatedM ? updatedM[1] : null,
      parts: partsM ? Number(partsM[1]) : null
    };
  }
  toStandard(parsed) {
    return normalizer.fromArray(this.cfg.id, parsed.models, function (m, idx) {
      return {
        name: m.model,
        // 质量报告/一致性校验用百分制;本榜总分原生 0-1,乘 100 仅作标准化记录
        score: m.score != null ? Math.round(m.score * 1000) / 10 : null,
        rank: idx,
        updated: CONFIG.TODAY,
        metrics: { cost: m.costUsd },
        meta: { org: m.org, harness: m.harness }
      };
    });
  }
  writeContent(parsed) {
    const T = CONFIG.TODAY, R = CONFIG.REFRESHED_AT, cfg = CONFIG.sources.cad_arena;
    return writers.windowVarTemplate("CADARENA",
      "// 数据源:CAD Arena(Normal AI · 原生 CAD 平台真实零件重建,抓取于 " + T + ")\n" +
      "// 来源:" + cfg.url + "(研究报告:" + cfg.reportUrl + ")\n" +
      "// " + CONFIG.channelPolicy + "(本榜即 Normal AI 自建自测的官方榜 T1,无更高优先级渠道)\n" +
      "// 字段说明:score=总分 0-1(geometry 与 editability 均值);geometry=几何正确性子分;\n" +
      "//          editability=结果可编辑性子分;ciLow/ciHigh=95% bootstrap 区间(按零件重采样);\n" +
      "//          harness=实测所用 Agent 脚手架;costUsd=单次计分 trial 平均成本($);\n" +
      "//          tokens=平均 token 数(源站缩写);turns=平均轮次;scored=有效计分 trial(如 88 of 90);\n" +
      "//          org=源站标注厂商;src=数据来源渠道(official)\n" +
      "// 用途:「权威基准测试」页 3D 建模与 CAD 分组展示,仅参考,不计入综合分/命中数。\n",
      {
        source: "CAD Arena",
        url: cfg.url,
        officialUrl: cfg.officialUrl,
        reportUrl: cfg.reportUrl,
        channelPolicy: CONFIG.channelPolicy,
        updated: T,
        refreshedAt: R,
        sourceUpdated: parsed.updatedRaw || null,
        stats: { parts: parsed.parts, entries: parsed.models.length },
        desc: "CAD Arena(Normal AI):给一份真实机械零件的工程图纸,要求模型在原生 CAD 平台里把它重建出来," +
          "验证器同时评几何正确性(geometry)与结果的可编辑性(editability),总分取两者均值(0-1)。" +
          (parsed.parts ? parsed.parts + " 个机械零件" : "真实机械零件") +
          " × 5 个原生 CAD 平台(SolidWorks / NX Open / Fusion / Build123d / FeatureScript)," +
          "一个 trial = 模型 × 零件 × 平台;无输出的 trial 不计分,故每行附有效计分 trial 数。",
        models: parsed.models
      }
    );
  }
}

module.exports = registry.register(CadArenaSource);
