// 模型名归一化与 canonical 解析(抓取端端口)
// 与 js/data.js 的 norm / stripParen / stripTailEffort / keyCandidates / canon 保持同一口径。
// 通用规则(见 docs/model-name-adaptation.md)已代码化:
//   1. 分隔符/点号/大小写/尾部 effort 后缀统一(原有 norm / stripParen / stripTailEffort);
//   2. 同型号「灰度 / gray」后缀剥离(Preview / Thinking / 版本号是真变体,不剥);
//   3. Claude / Anthropic 品牌前缀可省略:裸名「Opus 5.6」与「Claude Opus 5.6」同键;
//   4. 别名索引拆「全名键」与「尾部键(bareKey)」两层,手工 models.js 永远优先于 auto。
// 用途:抓取端标准化、model-auto 自动建档、pricing 与官方种子匹配。
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const CONFIG = require("./config");

// ===== 字符串归一(与 js/data.js 保持一致,确保前后端匹配口径一致) =====
// 连续非字母数字 -> 单个 "-",再去首尾;保留数字分组避免 5.6 与 56 混淆。
function norm(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
// 剥离括号注解:括号内容为日期/构建号(如 0731、2025-08-07)时保留,其余括号注解
// (max)/(high)/(with fallback) 等剥离;且 preview 是真实变体名
// (如 "DeepSeek V4 Flash preview")不再剥离。(与 js/data.js 的 stripParen 一致)
function stripParen(s) {
  return String(s || "").replace(/\(([^)]*)\)/g, function (m, inner) {
    return /^[\d\s\-/.年月日]+$/.test(inner.trim()) ? m : "";
  });
}
// 剥离"结尾"的 effort 标记(high/max/xhigh/thinking 等),且要求前方有分隔符。
// ⚠ 不可改回全局子串替换:早期实现用 /(high|max|medium|xhigh|low|think)/gi 无锚点全局替换,
// 会把 "Qwen3.8-Max-0902" 里属于模型名的 Max、以及品牌名 "MiniMax-M3" 的 Max 一并吃掉
// (minimax-m3 -> mini-m3),并把 "kimi-k2.5-thinking" 削成 "kimi-k2-5-ing"、
// "minimax-m3-thinking" 削成 "mini-m3-ing"、"Claude Opus 4.5 Thinking" 削成 "...-4-5-ing",
// 导致同一模型被拆成两条、源间归并与交叉验证全部失效。前端 js/data.js 早已按尾部剥离实现,
// 此处对齐。(与 js/data.js 的 stripTailEffort 一致)
function stripTailEffort(s) {
  return String(s || "").replace(/[\s\-_/.]+(?:xhigh|high|max|medium|low|thinking|think)\s*$/i, "");
}
// 剥离 effort 后缀后再归一(兜底匹配,用于别名命中后的宽松匹配)
function normLight(s) {
  return norm(stripTailEffort(stripParen(s)));
}

// 灰度/放量后缀:同一型号同一版本,只是放量阶段写法不同,归并到常规名。
// 仅剥「尾部」的（灰度）/ (gray) / -gray / _gray / 灰度;Preview、Thinking、版本/构建号不剥。
var GRAY_SUFFIX_RE = /(?:[\s\-_.]*[（(]\s*(?:灰度|gray)\s*[）)]|[\s\-_.]+(?:灰度|gray))\s*$/i;
function stripGraySuffix(s) {
  var cur = String(s || ""), prev;
  for (var i = 0; i < 2; i++) {
    prev = cur;
    cur = cur.replace(GRAY_SUFFIX_RE, "");
    if (cur === prev) break;
  }
  cur = cur.replace(/[\s\-_.]+$/, "").trim();
  return cur || String(s || "");
}

// 去掉 Claude / Anthropic 品牌前缀的「裸名」键:
//   claude-opus-5-6 → opus-5-6;anthropic-claude-opus-5-6 → claude-opus-5-6 → opus-5-6。
// 只对 Claude 系列生效(各源确实存在 "Opus 5.6" / "Sonnet 5.6" 这类省略写法),
// 不泛化到其他厂商,避免 "GPT-6 Sol" 与不存在的 "6 Sol" 等误并。
var CLAUDE_BRAND_RE = /^(?:claude|anthropic)-(.+)$/;
function tailKeys(keys) {
  var out = [], seen = {};
  (keys || []).forEach(function (k) {
    var t = k;
    for (var guard = 0; guard < 2; guard++) {
      var m = CLAUDE_BRAND_RE.exec(t);
      if (!m) break;
      t = m[1];
      if (t && !seen[t]) { seen[t] = 1; out.push(t); }
    }
  });
  return out;
}

// 单个原始名的全量候选键(不含尾部裸名键;与脚本原实现一致,不做日期/渠道剥离,
// 以保持抓取端既有行为;日期/渠道规则在前端 js/data.js 与 model-auto 中已有各自处理)。
function baseKeyCandidates(raw) {
  var base = stripParen(raw);
  var cands = [norm(raw), normLight(raw), norm(base), norm(stripTailEffort(base))];
  var out = [], seen = {};
  cands.forEach(function (k) { if (k && !seen[k]) { seen[k] = 1; out.push(k); } });
  return out;
}

// 匹配候选键:同一原始名的多种写法策略取并集,任一命中别名索引即视为同一模型。
// 先全名键(原样 / 去括号 / 去 effort / 去日期 / 去渠道前缀 / 组合),再追加灰度剥离版、
// 最后追加 Claude/Anthropic 前缀省略后的尾部键。顺序保证「全名优先、裸名兜底」。
function keyCandidates(raw) {
  var variants = [raw];
  var noGray = stripGraySuffix(raw);
  if (noGray !== String(raw || "")) variants.push(noGray);
  var base = [], seen = {};
  variants.forEach(function (v) {
    baseKeyCandidates(v).forEach(function (k) { if (k && !seen[k]) { seen[k] = 1; base.push(k); } });
  });
  var out = base.slice();
  tailKeys(base).forEach(function (k) { if (k && !seen[k]) { seen[k] = 1; out.push(k); } });
  return out;
}

// 沙箱读取 data/models.js 的 window.MODEL_MAP(迁移自 loadJsGlobal 思路)
// ⚠ 缺表/解析失败/表为空一律抛错,不做「返回空别名表」的静默兜底:
// 空别名表下 canon() 会让**每一个**模型都退化成 vendor=「其他」的自动建档条目,
// 交叉验证与源间归并随即在幽灵条目上互相比对,而管线不报任何错。
function loadWindowVar(file, varName) {
  const p = path.join(CONFIG.DATA_DIR, file);
  if (!fs.existsSync(p)) return null;
  const txt = fs.readFileSync(p, "utf8");
  const sandbox = { window: {} };
  try {
    vm.createContext(sandbox);
    vm.runInContext(txt, sandbox, { filename: p });
  } catch (e) {
    throw new Error("[model-map] 解析 " + p + " 失败:" + e.message);
  }
  return sandbox.window[varName] || null;
}

function loadModelMap() {
  const p = path.join(CONFIG.DATA_DIR, "models.js");
  if (!fs.existsSync(p)) {
    throw new Error("[model-map] 找不到别名表 " + p +
      "(CONFIG.DATA_DIR 是否错位?根目录应由 scripts/lib/config.js 位置推导,不随启动目录变化)");
  }
  const map = loadWindowVar("models.js", "MODEL_MAP");
  if (!map || !Array.isArray(map.canonical) || !map.canonical.length) {
    throw new Error("[model-map] " + p + " 未导出非空的 window.MODEL_MAP.canonical");
  }
  // 自动建档表(可选):只补 models.js 未覆盖的模型;手工表始终优先
  const auto = loadWindowVar("models-auto.js", "MODEL_MAP_AUTO");
  if (auto && Array.isArray(auto.canonical) && auto.canonical.length) {
    auto.canonical.forEach(function (c) { c.auto = true; });
    map.canonical = map.canonical.concat(auto.canonical);
  }
  return map;
}

var MODEL_MAP = loadModelMap();

// 别名索引:全名键 -> canonical;尾部裸名键(去 Claude/Anthropic 前缀)单独一层,优先级更低。
// 先登记手工条目;auto 条目只补空缺,绝不覆盖手工别名。
var aliasIndex = {};
var aliasTailIndex = {};
function buildAliasIndex() {
  aliasIndex = {};
  aliasTailIndex = {};
  (MODEL_MAP.canonical || []).forEach(function (c) {
    var rawKeys = [norm(c.id), normLight(c.id)];
    (c.aliases || []).forEach(function (a) { rawKeys.push(norm(a)); });
    var keys = [], seen = {};
    rawKeys.forEach(function (k) { if (k && !seen[k]) { seen[k] = 1; keys.push(k); } });
    keys.forEach(function (k) {
      if (!aliasIndex[k] || !c.auto) aliasIndex[k] = c;
    });
    tailKeys(keys).forEach(function (k) {
      if (!aliasTailIndex[k] || !c.auto) aliasTailIndex[k] = c;
    });
  });
}
buildAliasIndex();

// 未登记模型自动归并缓存:归一键 -> canonical 对象
// 建档/命中使用 keyCandidates(含 effort 宽松键、灰度剥离与裸名尾键),
// 使 "claude-opus-5" 与 "Claude Opus 5 (max)"、"Opus 5" 这类写法自动归并为同一模型。
var autoIndex = {};

// 未登记模型的显示名清洗:去括号注解 (max)/(high)/(with fallback) 等(日期/构建号如 (0731) 保留)、去 vibe 降级标记 [新]、压缩空白
function cleanDisplay(raw) {
  return String(raw || "")
    .replace(/\(([^)]*)\)/g, function (m, inner) {
      return /^[\d\s\-/.年月日]+$/.test(inner.trim()) ? m : "";
    })
    .replace(/\[新\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// 根据原始模型名解析 canonical;未命中别名索引则按归一键自动归并。
// 优先级:手工全名 > 手工裸名尾键 > auto 全名 > auto 裸名尾键 > 运行时兜底(同键归并)。
function canon(raw) {
  var cs = keyCandidates(raw), i, c;
  for (i = 0; i < cs.length; i++) { c = cs[i] && aliasIndex[cs[i]]; if (c && !c.auto) return c; }
  for (i = 0; i < cs.length; i++) { c = cs[i] && aliasTailIndex[cs[i]]; if (c && !c.auto) return c; }
  for (i = 0; i < cs.length; i++) { c = cs[i] && aliasIndex[cs[i]]; if (c) return c; }
  for (i = 0; i < cs.length; i++) { c = cs[i] && aliasTailIndex[cs[i]]; if (c) return c; }
  // 自动匹配:逐个候选键查已建档的未登记模型
  for (i = 0; i < cs.length; i++) { c = cs[i] && autoIndex[cs[i]]; if (c) return c; }
  // 首次出现:清洗后的原始名作为显示名,全候选键建档供后续任意写法命中
  var fb = {
    id: cleanDisplay(raw),
    vendor: "其他",
    color: MODEL_MAP.vendorDefaultColor || "#8A8F98"
  };
  cs.forEach(function (k) { if (k) autoIndex[k] = fb; });
  return fb;
}

module.exports = {
  norm: norm,
  normLight: normLight,
  stripParen: stripParen,
  stripTailEffort: stripTailEffort,
  stripGraySuffix: stripGraySuffix,
  tailKeys: tailKeys,
  keyCandidates: keyCandidates,
  cleanDisplay: cleanDisplay,
  canon: canon,
  // 重新加载(测试或 models.js / models-auto.js 变更后调用)
  reload: function () {
    MODEL_MAP = loadModelMap();
    buildAliasIndex();
    autoIndex = {};
  },
  MODEL_MAP: function () { return MODEL_MAP; }
};
