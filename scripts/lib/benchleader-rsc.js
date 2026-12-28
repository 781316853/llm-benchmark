// BenchLeader 榜单页 RSC 解析公共函数(供 benchleader_supp / frontiercode_aa 等复用)
// 页面为 Next.js App Router:榜单行在 self.__next_f.push 的 RSC 文本块里,
// RankedBoard props.rows[] 为完整数组(每条 {id, modelId, name, developer, effort, value, extras})。
"use strict";

// 拼接全部 self.__next_f.push([1,"..."]) 文本块;单块解析失败时退化为原文拼接
function buildRscPayload(html) {
  const re = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
  const parts = [];
  let m;
  while ((m = re.exec(html)) !== null) {
    try { parts.push(JSON.parse(m[1])); } catch (e) { parts.push(m[1]); }
  }
  return parts.join("");
}

// 从 RSC 流中取出一个完整数组(从 startIdx 的 "[" 开始做括号配对,跳过字符串内括号)
function extractArray(src, startIdx) {
  let depth = 0, inStr = false, esc = false;
  for (let i = startIdx; i < src.length; i++) {
    const c = src[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "[") depth++;
    else if (c === "]") {
      depth--;
      if (depth === 0) return src.slice(startIdx, i + 1);
    }
  }
  return null;
}

// 解析榜单页 HTML -> { rows, dataDate, payload }
function parseLeaderboardPage(html) {
  const payload = buildRscPayload(html);
  if (!payload) throw new Error("未解析到 Next.js RSC 数据流");
  const at = payload.indexOf('"rows":[');
  if (at < 0) throw new Error("RSC 流中未找到 RankedBoard rows 数组");
  const arrText = extractArray(payload, at + '"rows":'.length);
  if (!arrText) throw new Error("rows 数组括号不配对");
  let rows;
  try { rows = JSON.parse(arrText); } catch (e) { throw new Error("rows 数组 JSON 解析失败: " + e.message); }
  if (!Array.isArray(rows)) throw new Error("rows 不是数组");
  return { rows: rows, dataDate: detectDataDate(payload), payload: payload };
}

// 页面「数据截至」日期:优先取正文的「截至 YYYY年M月D日」,回退 JSON-LD dateModified
function detectDataDate(payload) {
  let m = payload.match(/截至\s*(\d{4})年(\d{1,2})月(\d{1,2})日/);
  if (m) return m[1] + "-" + String(m[2]).padStart(2, "0") + "-" + String(m[3]).padStart(2, "0");
  m = payload.match(/"dateModified":"(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : "";
}

function round2(v) {
  if (v == null || !isFinite(Number(v))) return null;
  return Math.round(Number(v) * 100) / 100;
}

// 同模型多档位 -> 每模型取最高分;记录配置数与该模型最优档位行
function bestPerModel(rows) {
  const map = {}, order = [];
  (rows || []).forEach(function (row) {
    if (!row || row.name == null || row.value == null) return;
    const name = String(row.name).trim();
    if (!name) return;
    const score = round2(row.value);
    if (score == null) return;
    let cur = map[name];
    if (!cur) {
      cur = map[name] = {
        model: name,
        modelId: row.modelId || "",
        developer: row.developer || "",
        effort: row.effort ? String(row.effort).trim() : null,
        score: score,
        extras: row.extras || {},
        configs: 0
      };
      order.push(name);
    }
    cur.configs += 1;
    if (score > cur.score) {
      cur.score = score;
      cur.effort = row.effort ? String(row.effort).trim() : null;
      cur.extras = row.extras || {};
    }
  });
  return order.map(function (k) { return map[k]; })
    .sort(function (a, b) { return b.score - a.score; });
}

module.exports = {
  buildRscPayload: buildRscPayload,
  extractArray: extractArray,
  detectDataDate: detectDataDate,
  parseLeaderboardPage: parseLeaderboardPage,
  bestPerModel: bestPerModel,
  round2: round2
};
