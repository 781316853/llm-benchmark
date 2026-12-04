// 数据源:FrontierCS 2(frontier-cs.org · CS 研究型 Agent 评测)
// 口径:把论文的关键贡献从它自己发布的代码里删掉,让 agent 写回来,提交版在隐藏 workload 上
//      全面超过人类参考才算通过(单任务 5 小时墙钟)。主指标 FCI(FrontierCS Capabilities Index,
//      Kimi K2.7 定标 5 分,每高 10 分胜算 ×e);另记 pass rate 与 90% 区间。
// 数据:源站把 MODELS / ECI(FCI) / PASS(pass rate) 以 JS 对象字面量形式放在 fcs2-data.js,
//      本文件用同样的字面量求值方式提取(不做正则硬切,避免源站字段顺序变化时误读)。
// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。
// 输出:data/frontiercs.js(window.FRONTIERCS)
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const normalizer = require("../lib/normalizer");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");

// 从 "VARNAME=" 处起截取一个完整的 JS 字面量(数组或对象),按括号配对与字符串状态扫描
function grabLiteral(text, marker) {
  const at = text.indexOf(marker);
  if (at < 0) return null;
  const eq = text.indexOf("=", at);
  const arrStart = text.indexOf("[", eq);
  const objStart = text.indexOf("{", eq);
  const useArr = arrStart >= 0 && (objStart < 0 || arrStart < objStart);
  const start = useArr ? arrStart : objStart;
  if (start < 0) return null;
  const open = useArr ? "[" : "{";
  const close = useArr ? "]" : "}";
  let depth = 0, inStr = false, quote = "";
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (inStr) { if (c === "\\") { i++; continue; } if (c === quote) inStr = false; continue; }
    if (c === '"' || c === "'") { inStr = true; quote = c; continue; }
    if (c === open) depth++;
    else if (c === close) { depth--; if (depth === 0) return text.slice(start, i + 1); }
  }
  return null;
}

function evalLiteral(lit) {
  // 源站数据是纯字面量(无函数调用),用 Function 求值等价于 JSON.parse,但能接受无引号 key
  return new Function("return (" + lit + ");")();
}

class FrontierCSSource extends BaseSource {
  constructor() {
    super({
      id: "frontiercs", name: "FrontierCS 2", type: "js",
      url: CONFIG.sources.frontiercs.url,
      host: CONFIG.sources.frontiercs.host,
      officialUrl: CONFIG.sources.frontiercs.officialUrl,
      outFile: "frontiercs.js", windowVar: "FRONTIERCS"
    });
  }
  parse(raw) {
    const modsLit = grabLiteral(raw, "MODELS=[");
    const eciLit = grabLiteral(raw, "ECI={");
    const passLit = grabLiteral(raw, "PASS={");
    if (!modsLit || !eciLit) throw new Error("未找到 MODELS / ECI 数据块");
    const MODELS = evalLiteral(modsLit);
    const ECI = evalLiteral(eciLit);
    const PASS = passLit ? evalLiteral(passLit) : {};
    const UPD = (raw.match(/UPDATED="([^"]+)"/) || [])[1] || "";
    const models = MODELS.map(function (m) {
      const eci = ECI[m.id];
      if (!eci) return null;
      const pass = PASS[m.id];
      return {
        key: m.id,
        model: m.name,
        fci: Number(eci[0]),
        fciLow: Number(eci[1]),
        fciHigh: Number(eci[2]),
        tasks: eci[3] != null ? Number(eci[3]) : null,
        passRate: pass ? Number(pass[0]) : null,
        passCount: pass ? Number(pass[1]) : null,
        passTotal: pass ? Number(pass[2]) : null,
        harness: m.h || null,
        lab: m.lab || null,
        src: "official"
      };
    }).filter(Boolean);
    if (!models.length) throw new Error("未解析到任何 FrontierCS 模型行");
    models.sort(function (a, b) { return b.fci - a.fci; });
    models.forEach(function (m, i) { m.rank = i + 1; });
    return { updated: UPD, models: models };
  }
  toStandard(parsed) {
    return normalizer.fromArray("frontiercs", parsed.models, function (m, idx) {
      return {
        name: m.model, score: m.fci, rank: idx,
        updated: CONFIG.TODAY,
        metrics: { passRate: m.passRate },
        meta: { harness: m.harness }
      };
    });
  }
  writeContent(parsed) {
    const R = CONFIG.REFRESHED_AT;
    return writers.windowVarTemplate("FRONTIERCS",
      "// 数据源:FrontierCS 2(frontier-cs.org,源站更新 " + (parsed.updated || "未知") + ")\n" +
      "// 来源:" + this.cfg.url + "\n" +
      "// 口径:论文关键贡献从原仓库删除,agent 写回;提交版在隐藏 workload 上全指标超过人类参考才算 pass(单任务 5h)。\n" +
      "// 字段:fci=FCI(Kimi K2.7=5 定标,每 10 分胜算 ×e);fciLow/fciHigh=90% 区间;passRate=通过率(%)\n" +
      "// 用途:「权威基准测试」页展示;仅展示,不计入综合分与命中数。\n",
      {
        source: "FrontierCS 2",
        url: this.cfg.url,
        officialUrl: this.cfg.officialUrl,
        updated: parsed.updated,
        refreshedAt: R,
        stats: { models: parsed.models.length },
        desc: "FrontierCS 2(frontier-cs.org):把每篇论文的关键贡献从其官方代码库中删除,让 agent 重新实现;只有最终提交在隐藏 workload 上、每一项指标都不低于人类参考时才算通过(单任务墙钟预算 5 小时)。主指标 FCI 以 Kimi K2.7 定标为 5 分、每高 10 分胜算约 ×e,并给出 90% 区间;pass rate 为通过率。",
        models: parsed.models
      }
    );
  }
}

module.exports = registry.register(FrontierCSSource);
