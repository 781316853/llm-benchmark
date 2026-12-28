// 数据装载与转换层:读取 window.* 快照,统一解析、数值化、归一化、模型归一。
// 暴露全局命名空间 window.D,供 charts/compare/app 使用。
(function () {
  "use strict";

  // 字母等级 -> 数值(0.5 等差间隔:Pass 视为满分 4.0;Failed=0;Skip/Pending=null 不参与统计)
  var GRADE_NUM = { "A+": 4.0, A: 3.5, "B+": 3.0, B: 2.5, "C+": 2.0, C: 1.5, "D+": 1.0, D: 0.5 };
  var MAX_GRADE = 4.0;

  // ===== 单元格解析:"7/A" -> {deduction:7, grade:'A', num:4.0, status:'grade'} =====
  // 2026-08 起等级单元格可带单任务测试成本括号:"7/A+(90.52)" -> {grade:'A+', num:4.0, cost:90.52}
  function parseCell(raw) {
    var s = String(raw == null ? "" : raw).trim();
    if (s === "" || /^pending$/i.test(s)) return { raw: s || "Pending", status: "pending", num: null };
    if (/^pass/i.test(s)) return { raw: "Pass", status: "pass", num: MAX_GRADE };
    if (/^skip/i.test(s)) return { raw: "Skip", status: "skip", num: null };
    if (/^fail/i.test(s)) return { raw: s, status: "failed", num: 0 }; // Failed(n/m)
    // "Perfect(211.83)" / "Perfect($33.44)":零扣分的完美完成(2026-09 起出现),按 4.5 计(高于 A+ 的加分档),
    // 括号内为单任务测试成本;2026-11 起源站对美元口径带 $ 符号
    if (/^perfect/i.test(s)) {
      var pm = s.match(/^perfect(?:\(\s*[¥$]?\s*(\d+(?:\.\d+)?)\s*\))?$/i);
      return { raw: s, status: "perfect", num: MAX_GRADE + 0.5,
        cost: pm && pm[1] != null ? Number(pm[1]) : null };
    }
    // 形如 "7/A"、"7/A+"、"7/A+(90.52)"(扣分数 / 字母等级,括号内为测试成本);
    // 成本可带币种符号:"7/A+($16.61)"(2026-11 起源站美元口径)
    var m = s.match(/^(\d+)\s*\/\s*([A-D]\+?)(?:\(\s*[¥$]?\s*(\d+(?:\.\d+)?)\s*\))?$/i);
    if (m) {
      var g = m[2].toUpperCase();
      return { raw: s, deduction: Number(m[1]), grade: g, status: "grade", num: GRADE_NUM[g],
        cost: m[3] != null ? Number(m[3]) : null };
    }
    // 仅档位 + 可选成本(无扣分数):"B"、"B+($14.64)"、"C(2.53)"(2026-12 起 Optimization 列即此格式)
    var g2 = s.match(/^([A-D]\+?)(?:\(\s*[¥$]?\s*(\d+(?:\.\d+)?)\s*\))?$/i);
    if (g2) { var gg = g2[1].toUpperCase(); return { raw: s, grade: gg, status: "grade", num: GRADE_NUM[gg],
      cost: g2[2] != null ? Number(g2[2]) : null }; }
    // 纯数字(旧制扣分数)兜底:无等级信息,按 null 处理
    return { raw: s, status: "unknown", num: null };
  }

  // ===== 字符串归一:小写 + 统一分隔符,用于模型别名匹配 =====
  // 将连续的非字母数字字符(空格、-、_、. 等)统一折叠为单个 "-",再去除首尾连字符。
  // 这样 "gpt-5-6-sol"、"Gpt 5.6 sol"、"gpt_5_6_sol" 均归一为 "gpt-5-6-sol",保证不同写法可匹配;
  // 同时因保留了数字分组,可避免 "5-6"(版本5.6)与 "56"(版本56)被误判为同一模型。
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")  // 连续非字母数字 -> 单个连字符
      .replace(/^-+|-+$/g, "");      // 去除首尾连字符
  }
  // 去掉括号注解:括号内容为日期/构建号(如 0731、2025-08-07)时保留,
  // 其余括号注解 (high)/(max)/(with fallback) 等剥离;且 preview 是真实变体名
  // (如 "DeepSeek V4 Flash preview")不再剥离。
  function stripParen(s) {
    return String(s || "").replace(/\(([^)]*)\)/g, function (m, inner) {
      return /^[\d\s\-/.年月日]+$/.test(inner.trim()) ? m : "";
    });
  }
  // 剥离"结尾"的 effort 标记(high/max/xhigh/thinking 等)。
  // 只在结尾且前方有分隔符时剥离 —— 早期实现用全局子串替换
  // (/(high|max|medium|xhigh|low|think)/gi),会把 "Qwen3.8-Max-0902" 里属于模型名的
  // Max 一并吃掉,并把 "minimax-m3-thinking" 削成 "minimax-m3-ing",
  // 导致同一模型被拆成两条、NL2Repo 的数据落不到正确模型上。
  // 末尾 \s* 用于吸收「去括号注解后残留的尾随空格」(如 "gpt-5.4-medium (codex-harness)"),
  // 否则 $ 锚点会失效、effort 标记剥不掉。
  function stripTailEffort(s) {
    return String(s || "").replace(/[\s\-_/.]+(?:xhigh|high|max|medium|low|thinking|think)\s*$/i, "");
  }
  // 剥离 effort 后缀后再归一(兜底匹配,用于别名命中后的宽松匹配)
  function normLight(s) {
    return norm(stripTailEffort(stripParen(s)));
  }
  // ===== 通用归并规则(2026-12-20):日期/构建号快照 + 渠道前缀 =====
  // 背景:同一模型常以「构建日期」或「宿主渠道」变体出现(DeepSeek-V4.1-Flash-20261214、
  // DeepSeek 1017、Octathlon - deepseek-v4-1-flash-1214、hf-org/model …),旧实现只认
  // 原样/去括号/去 effort 三种键,这些写法会被 profile 成独立「其他」行(总览里出现
  // 单榜幽灵行)。此处把「剥日期」「剥渠道前缀」也纳入候选键,并让 canon 优先命中手工条目。
  function usableBase(t) {
    t = String(t || "").replace(/[\s\-_/.]+$/, "");
    return t.length > 1 && /[a-z]/i.test(t) ? t : null;
  }
  // 是否为「日期/构建号」记号:0910、1017、1214(MM/DD 或 YY/MM)、20261017(YYYYMMDD)、2026-10-17
  function dateToken(v) {
    v = String(v || "").replace(/[\-_.\/\s]/g, "");
    var mo, da;
    if (/^\d{8}$/.test(v)) { mo = +v.slice(4, 6); da = +v.slice(6); return mo >= 1 && mo <= 12 && da >= 1 && da <= 31; }
    if (/^\d{6}$/.test(v)) { mo = +v.slice(2, 4); da = +v.slice(4); return mo >= 1 && mo <= 12 && da >= 1 && da <= 31; }
    if (/^\d{4}$/.test(v)) { mo = +v.slice(0, 2); da = +v.slice(2); return mo >= 1 && mo <= 12 && da >= 1 && da <= 31; }
    return false;
  }
  // 剥离结尾的日期/构建号(可带括号或连字符分隔,最多两层,如 "-20261214 (max)" 先剥 effort 再剥日期)
  function stripDateTail(s) {
    var orig = String(s || "").trim(), str = orig, guard = 0, m;
    while (guard++ < 3) {
      // 结尾 "(20261017)" / "(0910)"(平衡括号内是日期)
      m = str.match(/^(.*?)[\s\-_.\/]*\(([^)]+)\)\s*$/);
      if (m && dateToken(m[2])) {
        var r0 = usableBase(m[1]);
        if (r0) { str = r0; continue; }
        return orig;
      }
      // 结尾 "-20261017" / "-0910" / "-2026-10-17"(连字符/斜杠/点分隔的数值尾巴)
      m = str.match(/^(.*?)[\s\-_.\/]+(\d{1,4}(?:[\-_.\/]\d{1,2}){0,2})$/);
      if (m && dateToken(m[2])) {
        var r1 = usableBase(m[1]);
        if (r1) { str = r1; continue; }
        return orig;
      }
      break;
    }
    return str;
  }
  // 剥离「宿主/评测渠道」前缀("Octathlon - " / "Claude Code - " / "hf-" / "replicate-" 等)。
  // 只剥已知工具/平台名,避免把模型自身的 " - " 段误当渠道。
  var CHANNEL_PREFIX = /^(?:hf|hugging[\s\-_.]?face|replicate|civitai|modelscope|ollama|openrouter|vllm|sglang|lm[\s\-_.]?studio|octathlon|modeldial|terminal[\s\-_.]?bench|swe[\s\-_.]?bench|arena[\s\-_.]?agent|arena|ai[\s\-_.]?coding[\s\-_.]?daily|deepseek[\s\-_.]?harness|claude[\s\-_.]?code|codex[\s\-_.]?cli|codex|cursor[\s\-_.]?cli|cursor|gemini[\s\-_.]?cli|openhands|qwen[\s\-_.]?code|copilot|aider|cline|kilo[\s\-_.]?code|roo[\s\-_.]?code|zed|antigravity|windsurf|cascade|devin|codebuddy|trae|qoder|continue|sourcegraph|cody|sweep|junie|opencode|kimi[\s\-_.]?cli|amp|goose)\s*[-–—_]\s*/i;
  function stripChannelPrefix(s) {
    return String(s || "").trim().replace(CHANNEL_PREFIX, "")
      .replace(/^(?:[a-z0-9][\s\-_.]?){1,4}[\/\\]/i, ""); // hf-org/model 形式
  }
  // 灰度/放量后缀:同一型号同一版本只是放量阶段写法不同,归并到常规名。
  // 仅剥尾部的（灰度）/ (gray) / -gray / _gray;Preview、Thinking、版本/构建号不剥。
  // (与 scripts/lib/model-map.js 的 stripGraySuffix 一致)
  var GRAY_SUFFIX_RE = /(?:[\s\-_.]*[（(]\s*(?:灰度|gray)\s*[）)]|[\s\-_.]+(?:灰度|gray))\s*$/i;
  function stripGraySuffix(s) {
    var cur = String(s || ""), prev;
    for (var i = 0; i < 2; i++) {
      prev = cur;
      cur = cur.replace(GRAY_SUFFIX_RE, "");
      if (cur === prev) break;
    }
    return usableBase(cur) || String(s || "");
  }
  // 去掉 Claude / Anthropic 品牌前缀的裸名尾键:claude-opus-5-6 / anthropic-claude-opus-5-6 → opus-5-6。
  // 只对 Claude 系列生效(各源确实存在 "Opus 5.6" / "Sonnet 5.6" 这类省略写法),避免其他厂商误并。
  // (与 scripts/lib/model-map.js 的 tailKeys 一致)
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
  // 匹配候选键:同一原始名的多种写法策略取并集,任一命中别名索引即视为同一模型。
  // 依次为:原样归一 / 仅去括号 / 去 effort / 去日期 / 去渠道前缀 / 前缀+effort / 前缀+日期。
  // 去括号后的名字(如 "Qwen4-Max (xHigh)" → "qwen4-max")比剥掉尾部 Max 的宽松键("qwen4")
  // 更贴近模型身份,必须先于 effort 剥离匹配:否则带括号 effort 的 Qwen4-Max 行会被抢先归到
  // 单独建档的 Qwen4,webdev / Agent Arena / llm2014 三榜数据在总览被拆散。
  function baseKeyCandidates(raw) {
    var base = stripParen(raw);
    var noEffort = stripTailEffort(base);
    var noDate = stripDateTail(noEffort);
    var noPfx = stripChannelPrefix(base);
    var cands = [norm(raw), norm(base), norm(noEffort), norm(noDate),
                 norm(stripDateTail(base)), norm(noPfx), norm(stripTailEffort(noPfx)),
                 norm(stripDateTail(stripTailEffort(noPfx)))];
    var out = [], seen = {};
    cands.forEach(function (k) { if (k && !seen[k]) { seen[k] = 1; out.push(k); } });
    return out;
  }
  // 通用候选键:全名键(原样/去括号/去 effort/去日期/去渠道前缀) + 灰度剥离版 + 尾部裸名键。
  // 顺序保证「全名优先、裸名兜底」;灰度只剥后缀,Preview/Thinking/版本号不剥。
  // (与 scripts/lib/model-map.js 的 keyCandidates 一致)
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

  // 构建别名索引:先手工 models.js,再自动 models-auto.js;
  // auto 条目只补空缺,绝不覆盖手工别名(id/alias 归一后同名时手工优先)。
  var aliasIndex = {};   // 归一键 -> canonical 对象
  var aliasTailIndex = {}; // 去 Claude/Anthropic 前缀的裸名尾键 -> canonical 对象(优先级低于全名键)
  var manualList = (window.MODEL_MAP && window.MODEL_MAP.canonical) || [];
  var autoList = (window.MODEL_MAP_AUTO && window.MODEL_MAP_AUTO.canonical) || [];
  manualList.concat(autoList).forEach(function (c) {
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

  // 未登记模型自动归并缓存:归一键 -> canonical 对象
  // 未在 MODEL_MAP 登记的模型,按归一键自动合并:仅分隔符/大小写不同的写法
  // (如 "gpt-5-6-sol" 与 "Gpt 5.6 sol")复用首次出现时建立的 canonical,实现自动匹配。
  // 建档/命中同时使用 norm 精确键与 normLight 宽松键,使 "claude-opus-5" 与
  // "Claude Opus 5 (max)" 这类 effort 注解写法自动归并为同一模型,无需手工登记别名。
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

  // 根据原始模型名解析 canonical;未命中别名索引则按归一键自动归并
  function canon(raw) {
    var cs = keyCandidates(raw), i, c;
    // 优先级:手工全名 > 手工裸名尾键 > auto 全名 > auto 裸名尾键 > 运行时兜底。
    // 手工优先,避免 auto 档案抢走手工条目的变体写法;裸名尾键单独一层,避免「Opus 5.6」
    // 这类省略写法命中 auto 已拆出的旧条目而忽略手工的「Claude Opus 5.6」。
    for (i = 0; i < cs.length; i++) { c = cs[i] && aliasIndex[cs[i]]; if (c && !c.auto) return c; }
    for (i = 0; i < cs.length; i++) { c = cs[i] && aliasTailIndex[cs[i]]; if (c && !c.auto) return c; }
    for (i = 0; i < cs.length; i++) { c = cs[i] && aliasIndex[cs[i]]; if (c) return c; }
    for (i = 0; i < cs.length; i++) { c = cs[i] && aliasTailIndex[cs[i]]; if (c) return c; }
    // 自动匹配:逐个候选键查已建档的未登记模型
    for (i = 0; i < cs.length; i++) { c = cs[i] && autoIndex[cs[i]]; if (c) return c; }
    // 首次出现:清洗后的原始名作为显示名,全候选键建档供后续任意写法命中
    var fb = { id: cleanDisplay(raw), vendor: "其他", color: (window.MODEL_MAP && window.MODEL_MAP.vendorDefaultColor) || "#8A8F98" };
    cs.forEach(function (k) { if (k) autoIndex[k] = fb; });
    return fb;
  }

  // 厂商身份色(表格里的模型色点与「厂商」列文字共用):取 MODEL_MAP.vendorColors,
  // 未登记的厂商(含自动建档的「其他」)落 vendorDefaultColor。与 canon().color 分工不同 ——
  // 后者是模型身份色,仍由图表按模型区分曲线时使用。
  // 主题分流:vendorColors 按深色底校准(暗底 ≥4.5:1),白底只有 1.7~3.3:1,
  // 故浅色主题优先取 vendorColorsLight(同色相压暗版),缺项回退 vendorColors。
  function isDarkTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }
  function vendorColor(vendor) {
    var map = (window.MODEL_MAP && window.MODEL_MAP.vendorColors) || {};
    if (!isDarkTheme()) {
      var light = (window.MODEL_MAP && window.MODEL_MAP.vendorColorsLight) || {};
      if (vendor && light[vendor]) return light[vendor];
    }
    return map[vendor] || (window.MODEL_MAP && window.MODEL_MAP.vendorDefaultColor) || "#8A8F98";
  }

  // ===== DeepSWE:v1.1(每日刷新)与 v1.0(历史静态快照)合并 =====
  // 策略:v1.1 优先,同名模型按 canonical 去重只保留 v1.1;v1.0 独有的模型追加进来。
  // v1.1 内同 canonical 的多版本变体(如 Qwen3.8-Max 与其 0902 版)取最高 Pass@1 合为一条。
  // 每条附带 version 字段("v1.1"/"v1.0"),供前端挂版本徽章;最终按 pass1 降序。
  function deepSwe() {
    var v11Src = window.DEEPSWE || { models: [] };
    var v10Src = window.DEEPSWE_V10 || { models: [] };
    // v1.1 为基底:附加版本标记与 canonical
    var merged = v11Src.models.map(function (m) {
      return Object.assign({}, m, { version: "v1.1", canon: canon(m.name) });
    });
    // 用 canonical id 去重:v1.1 已收录的同模型不再重复加入 v1.0
    var seen = {};
    merged.forEach(function (m) { seen[m.canon.id] = true; });
    v10Src.models.forEach(function (m) {
      var c = canon(m.name);
      if (!seen[c.id]) {
        merged.push(Object.assign({}, m, { version: "v1.0", canon: c }));
        seen[c.id] = true;
      }
    });
    // 同 canonical 只保留最高 Pass@1 的一条
    var best = {};
    merged.forEach(function (m) {
      if (!best[m.canon.id] || m.pass1 > best[m.canon.id].pass1) best[m.canon.id] = m;
    });
    // 按 Pass@1 降序,保证表格排名可靠
    return Object.keys(best).map(function (k) { return best[k]; })
      .sort(function (a, b) { return b.pass1 - a.pass1; });
  }

  // 版本构成计数:返回合并集中 v1.1 / v1.0 独有的模型数,供脚注展示
  function deepSweVersionCounts() {
    var counts = { v11: 0, v10: 0 };
    deepSwe().forEach(function (m) {
      if (m.version === "v1.0") counts.v10++; else counts.v11++;
    });
    return counts;
  }

  // ===== Code Arena · WebDev(LMArena):每 canonical 模型取最高 Elo,并做快照内 min-max 归一化到 0-100 =====
  // Elo 原值(约 1079-1692)存于 score 供矩阵列展示;norm 供综合分主基准组使用。
  function webdev() {
    var src = window.ARENA_WEBDEV || { models: [] };
    // 榜内名次:源站快照未给 rank 字段,按原始条目(模型 × 推理档位)Elo 降序计算,
    // 同分并列取最小名次(competition rank);下方按 canonical 取最高分那条,其名次即该模型在该榜的实际序号
    var rawRank = {}, raws = src.models.map(function (m, i) { return { i: i, score: m.score }; })
      .sort(function (a, b) { return b.score - a.score; });
    var prevScore = null, prevRank = 0;
    raws.forEach(function (x, pos) {
      var r = (prevScore != null && x.score === prevScore) ? prevRank : pos + 1;
      rawRank[x.i] = r; prevScore = x.score; prevRank = r;
    });
    var best = {};
    src.models.forEach(function (m, i) {
      var c = canon(m.name);
      if (!best[c.id] || m.score > best[c.id].score) {
        best[c.id] = Object.assign({}, m, { canon: c, rank: rawRank[i] });
      }
    });
    var list = Object.keys(best).map(function (k) { return best[k]; });
    if (!list.length) return [];
    // 快照内 min-max 归一化:norm = (elo - min)/(max - min) * 100
    var min = list.reduce(function (a, m) { return Math.min(a, m.score); }, Infinity);
    var max = list.reduce(function (a, m) { return Math.max(a, m.score); }, -Infinity);
    var span = (max - min) || 1;
    list.forEach(function (m) { m.norm = Math.round((m.score - min) / span * 1000) / 10; });
    return list.sort(function (a, b) { return b.score - a.score; });
  }

  // ===== Agent Arena(LMArena):每 canonical 模型取最高净提升 =====
  // 源站按推理强度分档多条上榜(如 GPT-6 Luna Max/Low),与 WebDev / 亿模亿样同法取最高分那一条;
  // score 为相对 Arena 基线的净提升 %(可为负),CI 为 ±95% 半宽。
  function arenaAgent() {
    var src = window.ARENA_AGENT || { models: [] };
    var best = {};
    (src.models || []).forEach(function (m) {
      var c = canon(m.name);
      if (!best[c.id] || m.score > best[c.id].score) best[c.id] = Object.assign({}, m, { canon: c });
    });
    var list = Object.keys(best).map(function (k) { return best[k]; })
      .sort(function (a, b) { return b.score - a.score; });
    list.forEach(function (m, i) { m.rank = i + 1; });
    return list;
  }

  // 源站同一月份同一原始模型名可能有多条记录(如不同 scaffold):取成绩最高的一条,
  // 与 scripts/sources/llm2014.js 的抓取口径一致;总览与 llm2014 页共用。
  function llmBestRows(rows) {
    var best = {};
    (rows || []).forEach(function (r, i) {
      var cells = (r.cells || []).map(parseCell);
      var nums = cells.map(function (c) { return c.num; }).filter(function (n) { return n != null; });
      var mean = nums.length ? nums.reduce(function (a, b) { return a + b; }, 0) / nums.length : -1;
      var minus = 0;
      cells.forEach(function (c) { if (c.deduction != null) minus += c.deduction; });
      var cur = best[r.model];
      if (!cur || mean > cur.mean || (mean === cur.mean && (nums.length > cur.n ||
        (nums.length === cur.n && minus < cur.minus)))) {
        best[r.model] = { mean: mean, n: nums.length, minus: minus, idx: i };
      }
    });
    return (rows || []).filter(function (r, i) { return best[r.model].idx === i; });
  }

  // ===== llm2014:解析指定月份 -> {projects, rows:[{model, canon, cells:[parseCell...], ide, think, norm, rank}]} =====
  // 综合分(norm,0-100)= 等级均值基础分 + 按源站行序的保序收敛:
  // 1) 基础分 = 各已测项目等级均值(A+=4.0..D=0.5,Pass=4.0,Failed=0),不做档位归并;
  // 2) 绝对等级映射(mean/4.0×100):直接按满分4.0线性折算,跨月可比;
  //    不做月内 min-max 归一化(避免当月极端高分撑大区间、把低分段挤到零点造成失真);
  // 3) 均值完全相同的模型同组,组内按源排名(rank 0=第一)每退一名递减 0.01;
  // 4) 组顶受上一组最低分压制(天花板链),保证基础分跨组不倒挂、全员互异;
  // 5) 全 Skip/Pending(mean=null)不计分,综合分显示 "-";
  // 6) 保序收敛(2026-09-15):以源站行序为准,对基础分求「沿名次严格递减、相邻至少差
  //    1 分」的最小二乘解(PAVA),消除「名次靠前但分数低」的倒挂;
  //    未被合并的模型保持基础分不变,矛盾处相邻合并取均值后按名次拉开 1 分/名。
  // 综合分与明细单元格等级着色解耦。
  function llmMonth(month) {
    var src = window.LLM2014 || { months: {} };
    var mo = src.months[month];
    if (!mo) return null;
    var rows = llmBestRows(mo.rows).map(function (r, idx) {
      var cells = r.cells.map(parseCell);
      // 精确等级均值(仅计已测等级项),不归并档位
      var nums = cells.map(function (c) { return c.num; }).filter(function (n) { return n != null; });
      var mean = nums.length ? nums.reduce(function (a, b) { return a + b; }, 0) / nums.length : null;
      return { model: r.model, canon: canon(r.model), cells: cells, ide: r.ide, think: r.think,
        rank: idx, mean: mean };
    });
    // 赋分全程用整数"百分点"(1 点 = 0.01 分),避免浮点误差造成显示层同分
    var scored = rows.filter(function (r) { return r.mean != null; });
    if (scored.length) {
      var order = scored.slice().sort(function (a, b) {
        return b.mean - a.mean || a.rank - b.rank;
      });
      // 按均值精确相等分组(均值降序、同组按源排名)
      var groups = [];
      order.forEach(function (r) {
        var g = groups[groups.length - 1];
        if (g && g[0].mean === r.mean) g.push(r); else groups.push([r]);
      });
      var ceiling = 10000; // 上一组最低分 - 1(百分点),防跨组倒挂
      groups.forEach(function (g) {
        // 绝对等级映射:mean/满分4.0×100,与当月其它模型分数无关,跨月稳定可比
        var base = Math.round(g[0].mean / MAX_GRADE * 10000);
        var head = Math.min(base + (g.length - 1), ceiling);
        g.forEach(function (r, j) { r._cents = head - j; });
        ceiling = head - g.length;
      });
      // 兜底:极端拥挤月份若被天花板链压出负分,整体平移补差(保持互异)
      var lowest = Math.min.apply(null, order.map(function (r) { return r._cents; }));
      if (lowest < 0) order.forEach(function (r) { r._cents -= lowest; });
      // ===== 保序收敛:源站行序为准,消除「名次靠前但分数低」的倒挂 =====
      // 以上述均值分为基础分,求「沿名次严格递减、相邻至少差 RANK_GAP」的最小二乘解:
      // 反序变换 y_i = 基础分 − RANK_GAP·i 后做非递减 PAVA(相邻违反者合并取加权均值),
      // 再回变换 c_i = y + RANK_GAP·i;未被合并的模型保持基础分不变,合并块内每退一名 −1 分。
      var RANK_GAP = 100; // 相邻名次最小分差(百分点,即 1 分)
      var byRank = order.slice().sort(function (a, b) { return a.rank - b.rank; });
      var nR = byRank.length, ys = [];
      for (var ri = 0; ri < nR; ri++) ys.push(byRank[nR - 1 - ri]._cents - RANK_GAP * ri);
      var stack = [];
      for (var ri = 0; ri < nR; ri++) {
        stack.push({ sum: ys[ri], n: 1 });
        while (stack.length > 1) {
          var pa = stack[stack.length - 2], pb = stack[stack.length - 1];
          if (pb.sum / pb.n < pa.sum / pa.n) { pa.sum += pb.sum; pa.n += pb.n; stack.pop(); } else break;
        }
      }
      var fin = new Array(nR), fi = 0;
      stack.forEach(function (blk) {
        var mean = Math.round(blk.sum / blk.n);
        for (var j = 0; j < blk.n; j++, fi++) fin[fi] = mean + RANK_GAP * fi;
      });
      // 兜底:极端拥挤月份若被保序压出负分,整体平移补差(保持顺序与间隔)
      var minFin = Math.min.apply(null, fin);
      if (minFin < 0) for (var ri = 0; ri < nR; ri++) fin[ri] -= minFin;
      for (var ri = 0; ri < nR; ri++) byRank[nR - 1 - ri].norm = fin[ri] / 100;
    }
    return { projects: mo.projects, rows: rows };
  }
  function llmMonths() { return Object.keys((window.LLM2014 && window.LLM2014.months) || {}).sort(); }

  // ===== llm2014 全历史难度校正(跨月估算;已接入 unified/总览综合分,权重 10%) =====
  // 通用计分规则(对所有月份/模型一致,不依赖具体模型名):
  // 1) 每模型×任务取最新有效值;Pass=4.0、Perfect=4.5、Failed=0,Skip/Pending 缺失;
  // 2) 两向加性拟合(全局均值 + 模型能力 + 任务难度);
  // 3) 从最新月份往旧月份加入各月源站相邻名次约束;冲突时以最新月份为准
  //    (与更新月份成环的旧约束丢弃),再沿拓扑序对加性分做 PAVA(非递增)校准;
  // 4) 校准分保留 1 位小数;同分按拓扑序(最新月份优先)破平,
  //    仍不可比时按校准前加性分、计分项数、模型名;
  // 5) 计分项(含 Pass)≥3 才排名,低于 3 标低样本。
  // 背景:6 个月的任务集并不相同(06: C-G;08: C,E,F,G,H-L;09: H-M;10/11: H-N),
  // 且每月模型池不同,直接把月均分再平均会同时混入「换题库」和「换 roster」两种偏差。
  // 做法:把每个「模型(源站原始名) × 任务字母」的最新一次有效成绩拼成一张稀疏矩阵,
  //      用两向加性模型 y = μ + 模型能力 + 任务难度 拟合(缺失格不参与,交替最小二乘),
  //      得到同一把尺上的模型能力;输出校正分 = (μ + 模型能力) / 4.0 × 100。
  // 口径:
  //   - 跨月取最新有效成绩;后续月份为 Skip/Pending 时不覆盖更早的有效成绩(源站自己也是滚动继承的);
  //   - Pass = 前代模型已拿到 A、该模型不再测试,按 4.0 计(视为继承该档),Pass 列单独标出数量;
  //   - Perfect = 零扣分,按 4.5 计(高于 A+ 的加分档);Failed = 0;Skip/Pending = 缺失;
  //   - 行粒度用源站原始模型名,带日期/推理档位后缀的快照不合并(如 V4 Pro (max) / V4 Pro 0813 (max))。
  // 限制:样本量 3-12 项不等,缺失不是随机的;校正分可能超过 100 或低于 0,仅作能力估算。
  var LLM_ALL_CACHE = null;
  function llmAllTime() {
    if (LLM_ALL_CACHE) return LLM_ALL_CACHE;
    var src = window.LLM2014 || { months: {} };
    var months = Object.keys(src.months || {}).sort();
    var cells = {};       // "model|task" -> 最新有效成绩
    var lastSeen = {};    // "model|task" -> 最近一次状态(含 Skip/Pending,供无有效成绩时展示)
    var info = {};        // model -> { canon, months:{}, ide, think, month }
    var taskSet = {}, taskLabel = {};
    months.forEach(function (mk) {
      var mo = src.months[mk] || {};
      var projects = mo.projects || [];
      var letters = projects.map(function (p) {
        var mm = String(p).match(/\(([A-Z])\)\s*$/);
        return mm ? mm[1] : null;
      });
      projects.forEach(function (p, i) {
        if (!letters[i]) return;
        taskSet[letters[i]] = 1;
        taskLabel[letters[i]] = p; // 后出现的月份覆盖:列名保持源站表头原样
      });
      llmBestRows(mo.rows || []).forEach(function (r) {
        var it = info[r.model] || (info[r.model] = { canon: canon(r.model), months: {} });
        it.months[mk] = 1;
        it.month = mk;
        it.ide = r.ide || "";
        it.think = r.think;
        (r.cells || []).forEach(function (raw, i) {
          var t = letters[i];
          if (!t) return;
          var key = r.model + "|" + t;
          var c = parseCell(raw);
          lastSeen[key] = { status: c.status, month: mk, raw: c.raw };
          if (c.status === "grade" || c.status === "pass" || c.status === "perfect" || c.status === "failed") {
            cells[key] = { status: c.status, month: mk, raw: c.raw, num: c.num,
              grade: c.grade, deduction: c.deduction, cost: c.cost };
          }
        });
      });
    });
    var tasks = Object.keys(taskSet).sort();
    // 观测集:全部有效成绩参与拟合,Pass 按 4.0 计
    var obs = [];
    Object.keys(cells).forEach(function (k) {
      var c = cells[k];
      if (c.num == null) return;
      var parts = k.split("|");
      obs.push({ m: parts[0], t: parts[1], y: c.num });
    });
    var models = Object.keys(info);
    var ability = {}, difficulty = {}, byModel = {}, byTask = {};
    models.forEach(function (m) { ability[m] = 0; });
    tasks.forEach(function (t) { difficulty[t] = 0; });
    obs.forEach(function (o) {
      (byModel[o.m] = byModel[o.m] || []).push(o);
      (byTask[o.t] = byTask[o.t] || []).push(o);
    });
    var mu = obs.length ? obs.reduce(function (s, o) { return s + o.y; }, 0) / obs.length : 0;
    // 交替最小二乘:先更新任务难度(控制模型能力),再更新模型能力(控制任务难度),最后更新全局均值
    for (var it = 0; it < 500; it++) {
      var maxDelta = 0;
      tasks.forEach(function (t) {
        var arr = byTask[t] || [];
        if (!arr.length) return;
        var v = 0;
        for (var i = 0; i < arr.length; i++) v += arr[i].y - mu - ability[arr[i].m];
        v /= arr.length;
        if (Math.abs(v - difficulty[t]) > maxDelta) maxDelta = Math.abs(v - difficulty[t]);
        difficulty[t] = v;
      });
      models.forEach(function (m) {
        var arr = byModel[m] || [];
        if (!arr.length) return;
        var v = 0;
        for (var i = 0; i < arr.length; i++) v += arr[i].y - mu - difficulty[arr[i].t];
        v /= arr.length;
        if (Math.abs(v - ability[m]) > maxDelta) maxDelta = Math.abs(v - ability[m]);
        ability[m] = v;
      });
      var sum = 0;
      for (var i = 0; i < obs.length; i++) sum += obs[i].y - ability[obs[i].m] - difficulty[obs[i].t];
      mu = obs.length ? sum / obs.length : 0;
      if (maxDelta < 1e-10) break;
    }
    // 识别约束:任务难度均值归零;模型能力在有观测的模型上均值归零(μ 保留全池基准的含义)
    var dMean = 0;
    tasks.forEach(function (t) { dMean += difficulty[t]; });
    dMean /= (tasks.length || 1);
    tasks.forEach(function (t) { difficulty[t] -= dMean; });
    mu += dMean;
    var obsModels = models.filter(function (m) { return (byModel[m] || []).length; });
    var aMean = 0;
    obsModels.forEach(function (m) { aMean += ability[m]; });
    aMean /= (obsModels.length || 1);
    obsModels.forEach(function (m) { ability[m] -= aMean; });
    mu += aMean;
    var rows = models.map(function (m) {
      var it = info[m];
      var cellsOut = {}, n = 0, passN = 0, rawSum = 0, obsMonths = {};
      tasks.forEach(function (t) {
        var key = m + "|" + t;
        var c = cells[key];
        if (c) {
          cellsOut[t] = c;
          n++;
          rawSum += c.num;
          obsMonths[c.month] = 1;
          if (c.status === "pass") passN++;
        } else if (lastSeen[key]) {
          cellsOut[t] = { status: lastSeen[key].status, month: lastSeen[key].month, raw: lastSeen[key].raw, num: null };
        }
      });
      return {
        model: m, canon: it.canon, cells: cellsOut, n: n, passN: passN,
        months: Object.keys(it.months).sort(), obsMonths: Object.keys(obsMonths).sort(),
        rawMean: n ? rawSum / n : null,
        adj: n ? mu + ability[m] : null,
        score: n ? (mu + ability[m]) / MAX_GRADE * 100 : null,
        ide: it.ide, think: it.think, month: it.month, rank: null
      };
    });
    // 通用校准:把各月源站相邻名次作为偏序约束,从最新月份往旧月份加入;
    // 若旧约束与已加入的更新月份约束成环,直接丢弃——冲突时以最新月份为准。
    var baseScore = {};
    rows.forEach(function (r) { if (r.score != null) baseScore[r.model] = r.score; });
    var graph = {}, indeg = {};
    rows.forEach(function (r) {
      if (baseScore[r.model] != null) { graph[r.model] = []; indeg[r.model] = 0; }
    });
    function reaches(from, to) {
      var stack = [from], seen = {};
      while (stack.length) {
        var n = stack.pop();
        if (n === to) return true;
        if (seen[n]) continue;
        seen[n] = 1;
        (graph[n] || []).forEach(function (x) { stack.push(x); });
      }
      return false;
    }
    var addedEdge = {};
    for (var mi = months.length - 1; mi >= 0; mi--) {
      var mo = llmMonth(months[mi]);
      if (!mo) continue;
      var order = [];
      mo.rows.forEach(function (x) { if (baseScore[x.model] != null) order.push(x.model); });
      for (var oi = 0; oi + 1 < order.length; oi++) {
        var a = order[oi], b = order[oi + 1];
        if (a === b) continue;
        var ek = a + "|" + b;
        if (addedEdge[ek]) continue;
        // 加这条旧约束会与更新月份的路径成环 => 冲突时以最新月份为准,丢弃旧约束
        if (reaches(b, a)) continue;
        addedEdge[ek] = 1;
        graph[a].push(b);
        indeg[b]++;
      }
    }
    // 拓扑排序;同层按校准前加性分降序,保证确定性
    var byBase = function (a, b) { return (baseScore[b] || 0) - (baseScore[a] || 0) || (a < b ? -1 : 1); };
    var queue = Object.keys(graph).filter(function (m) { return indeg[m] === 0; });
    queue.sort(byBase);
    var topo = [];
    while (queue.length) {
      var cur = queue.shift();
      topo.push(cur);
      graph[cur].forEach(function (n) {
        indeg[n]--;
        if (indeg[n] === 0) { queue.push(n); queue.sort(byBase); }
      });
    }
    // 理论无环;兜底
    var inTopo = {};
    topo.forEach(function (m) { inTopo[m] = 1; });
    Object.keys(graph).filter(function (m) { return !inTopo[m]; }).sort(byBase).forEach(function (m) { topo.push(m); });
    // 沿拓扑序对加性分做 PAVA(非递增),得到最接近加性分且不违反排名的分数
    var blocks = [];
    topo.forEach(function (m) {
      blocks.push({ sum: baseScore[m] || 0, n: 1, members: [m] });
      while (blocks.length > 1) {
        var last = blocks[blocks.length - 1], prev = blocks[blocks.length - 2];
        if (prev.sum / prev.n < last.sum / last.n) {
          prev.sum += last.sum; prev.n += last.n; prev.members = prev.members.concat(last.members);
          blocks.pop();
        } else break;
      }
    });
    var scoreOf = {}, tieOf = {}, pos = 0;
    blocks.forEach(function (blk) {
      var mean = Math.round(blk.sum / blk.n * 10) / 10;
      blk.members.forEach(function (m) { scoreOf[m] = mean; tieOf[m] = pos++; });
    });
    rows.forEach(function (r) {
      r.baseScore = r.score;
      if (scoreOf[r.model] != null) {
        r.score = scoreOf[r.model];
        r.adj = r.score / 100 * MAX_GRADE;
      }
      r.tieRank = tieOf[r.model] != null ? tieOf[r.model] : 999;
    });
    // 排名门槛:计分项(含 Pass)≥ 3;样本不足的模型保留估算分但排在末尾、不占名次
    var ranked = rows.filter(function (r) { return r.n >= 3; }).sort(function (a, b) {
      return b.score - a.score || a.tieRank - b.tieRank || b.baseScore - a.baseScore ||
        b.n - a.n || (a.model < b.model ? -1 : 1);
    });
    ranked.forEach(function (r, i) { r.rank = i + 1; });
    var rest = rows.filter(function (r) { return r.n < 3; }).sort(function (a, b) {
      return (b.score || 0) - (a.score || 0) || a.tieRank - b.tieRank ||
        (b.baseScore || 0) - (a.baseScore || 0) || b.n - a.n || (a.model < b.model ? -1 : 1);
    });
    LLM_ALL_CACHE = {
      months: months, tasks: tasks, taskLabel: taskLabel, taskDiff: difficulty,
      mu: mu, rows: ranked.concat(rest), rankedCount: ranked.length
    };
    return LLM_ALL_CACHE;
  }

  // ===== 亿模亿样 · 模型效果对比(gallery.arenaofbias.icu)前端作品社区盲评 Elo 榜 =====
  // 每 canonical 模型取最高 Elo(源站按推理强度分档多次测试,快照内已是每模型最高分档);
  // 计入综合分(「第三方实测」组计分组之一,权重 12%,接替原 AI 能力专项测试)与命中数。
  // 亿模亿样:同一模型按推理强度分档多条,取最高分档;
  // 归一键用 modelName(源站识别出的模型名),不能只用 name —— 未发布/灰度模型在源站是
  // 代号 slug(如 space-bunny = MiniMax M3.1 Flash、qwen4.0-max = Qwen4 Max),
  // 用 slug 归一会被拆成「其他」幽灵模型,导致总览缺这一榜。
  function arenaofbias() {
    var src = window.ARENAOFBIAS || { models: [] };
    var best = {};
    (src.models || []).forEach(function (m) {
      var c = canon(m.modelName || m.name);
      if (!best[c.id] || m.score > best[c.id].score) best[c.id] = Object.assign({}, m, { canon: c });
    });
    return Object.keys(best).map(function (k) { return best[k]; })
      .sort(function (a, b) { return b.score - a.score; });
  }

  // ===== Terminal-Bench 多版本(官方主榜/3.0/2.1):每 canonical 模型按版本优先级取最高版本解决率 =====
  // 优先级:官方主榜(当前 4.1)> 3.0 > 2.1;同版本内有多个 agent/effort 条目时取最高解决率。
  // 供总览矩阵/综合分使用(多版本合并为一个基准组);权威页完整展示用 tbenchByVersion(ver)。
  //
  // 官方主榜版本号自 2026-12 起由抓取端自动探测(scripts/sources/tbench.js 的 detectVersion),
  // 随上游升级而变化,故这里不写死:取 window.TBENCH.version 的实际值作为主榜版本键。
  // 同一文件内可能同时存在多个口径的条目(官方主榜 + datalearner 等固定 4.0 的补充源),
  // 条目自身的 ver 字段标明其真实口径,dynVer() 按条目 ver 分流,避免把 4.0 的分错算进 4.1。
  function tbMainVer() {
    var s = window.TBENCH || {};
    return String(s.version || "4.0");
  }
  var TB_VERSIONS = [
    { ver: tbMainVer(), src: function () { return window.TBENCH || { models: [] }; }, dyn: true },
    { ver: "3.0", src: function () { return window.TBENCH_V3 || { models: [] }; } },
    { ver: "2.1", src: function () { return window.TBENCH_V21 || { models: [] }; } }
  ];

  // 取某版本在 TBENCH 文件内的条目:
  // 主榜键(当前 4.1)只收 ver 缺失或等于主榜版本的条目;历史口径(如 4.0)只收 ver 明确等于它的条目。
  function tbRawFor(ver, dyn) {
    var src = null;
    if (dyn || ver === "main") {
      src = window.TBENCH || { models: [] };
    } else {
      for (var j = 0; j < TB_VERSIONS.length; j++) {
        if (TB_VERSIONS[j].ver === ver) { src = TB_VERSIONS[j].src(); break; }
      }
      // 同文件内的历史口径(如 4.0 补充源)不在 TB_VERSIONS 里,也从 TBENCH 取再按 ver 过滤
      if (!src && window.TBENCH) src = window.TBENCH;
    }
    if (!src) return [];
    var models = src.models || [];
    var mainVer = tbMainVer();
    if (ver === "3.0" || ver === "2.1") return models.slice();  // 独立文件:整份都是该版本
    return models.filter(function (m) {
      var mv = m.ver ? String(m.ver) : "";
      if (ver === mainVer) return !mv || mv === mainVer;   // 主榜:含无 ver 字段的老数据
      return mv === ver;                                   // 同文件内的历史口径(如 4.0)
    });
  }

  // 某版本是否为「独立数据文件」提供的版本(3.0 / 2.1)
  function tbIsForeignFile(ver) {
    return ver === "3.0" || ver === "2.1";
  }

  // 指定版本原始条目(agent×model,权威页完整表格用),附 version
  function tbenchByVersion(ver) {
    var i, v = null;
    for (i = 0; i < TB_VERSIONS.length; i++) if (TB_VERSIONS[i].ver === ver) { v = TB_VERSIONS[i]; break; }
    var arr = tbRawFor(ver, !!(v && v.dyn));
    return arr.sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { version: ver, canon: canon(m.model) }); });
  }

  // Terminal-Bench 主榜原始条目(agent×model),供兼容/局部引用
  function tbenchAll() {
    return tbenchByVersion(tbMainVer());
  }

  // 聚合:每 canonical 模型以「最高版本」为代表(版本优先级 官方主榜 > 3.0 > 2.1),版本内取该模型最优原始分。
  // 归一口径:以官方主榜版本为基准做跨版本难度折算 —— 非基准版本 X 的难度系数
  //   k_X = Σ(共有模型在 基准 的分) / Σ(共有模型在 X 的分),共有 = 与基准同 canonical 都有成绩,
  // 该版分数 × k_X 即「基准等效分」(clamp 0-100);全池等效分统一 min-max 到 0-100 作 norm。
  // 原因:各版本难度与口径不同(如 2.1 为厂商自报分,88 分只相当于官方 26 分左右),
  // 版本内 min-max 会让低难度版本的虚高分追平官方头名;按共有模型折算后跨版本才可比。
  // 兜底:若 X 与基准直接共有模型不足 3 个,则与低一档版本求系数并乘以该档累计系数(链式折算);
  //       实在无法折算时系数记 1(等效分 = 原始分)。
  //
  // ⚠ 补充源口径:TBENCH 文件内同时含官方主榜(v4.1)与固定 4.0 的补充源(datalearner/种子/聚合)。
  //   这里按条目自身 ver 分流(而非整份文件算一个版本),否则 4.0 的分会被错当成 4.1 参与折算。
  function tbench() {
    var REF = tbMainVer();
    // 每版本按 canonical 取最优分(主榜只看 ver=主榜版本;历史口径单独成组,参与难度折算)
    var byVer = {};
    TB_VERSIONS.forEach(function (v) {
      var byModel = {};
      tbRawFor(v.ver, v.dyn).forEach(function (m) {
        var c = canon(m.model);
        if (!byModel[c.id] || m.score > byModel[c.id].score) byModel[c.id] = m;
      });
      byVer[v.ver] = byModel;
    });
    // 同文件内的历史口径版本(如 4.0 补充源)也要有自己的一组,供折算
    var mainVer = tbMainVer();
    var legacyVers = {};
    (window.TBENCH && window.TBENCH.models ? window.TBENCH.models : []).forEach(function (m) {
      var mv = m.ver ? String(m.ver) : "";
      if (!mv || mv === mainVer) return;
      legacyVers[mv] = legacyVers[mv] || {};
      var c = canon(m.model);
      if (!legacyVers[mv][c.id] || m.score > legacyVers[mv][c.id].score) legacyVers[mv][c.id] = m;
    });
    Object.keys(legacyVers).forEach(function (mv) {
      if (!byVer[mv] || !Object.keys(byVer[mv]).length) byVer[mv] = legacyVers[mv];
    });
    // 版本难度系数:4.0 恒为 1,其余对基准(或链式对低一档)按共有模型分和之比折算
    function sharedRatio(a, b) {
      var sumA = 0, sumB = 0, n = 0;
      Object.keys(byVer[a]).forEach(function (id) {
        if (byVer[b][id]) { sumA += byVer[a][id].score; sumB += byVer[b][id].score; n++; }
      });
      return (n >= 3 && sumA > 0) ? { k: sumB / sumA, n: n } : null;
    }
    var coef = {}, coefN = {};
    // 参与折算的版本序:主榜在前,其后按 TB_VERSIONS 顺序,最后追加同文件内的历史口径(如 4.0 补充源)
    var verOrder = TB_VERSIONS.map(function (v) { return v.ver; });
    Object.keys(byVer).forEach(function (mv) {
      if (verOrder.indexOf(mv) < 0) verOrder.push(mv);
    });
    verOrder.forEach(function (ver, vi) {
      if (ver === REF) { coef[ver] = 1; coefN[ver] = byVer[ver] ? Object.keys(byVer[ver]).length : 0; return; }
      var r = sharedRatio(ver, REF), k = null, n = 0;
      if (r) { k = r.k; n = r.n; }
      else if (vi >= 1) {
        var lower = verOrder[vi - 1];
        var rl = sharedRatio(ver, lower);
        if (rl && coef[lower] != null) { k = rl.k * coef[lower]; n = rl.n; }
      }
      coef[ver] = (k != null) ? k : 1;
      coefN[ver] = n;
    });
    // 每模型代表:最高版本优先(已登记更高版本不覆盖);等效分 = 原始分 × 所在版本难度系数
    var best = {};
    verOrder.forEach(function (ver) {
      var byModel = byVer[ver] || {};
      Object.keys(byModel).forEach(function (id) {
        if (best[id]) return;
        var m = byModel[id];
        var equiv = Math.max(0, Math.min(100, m.score * coef[ver]));
        best[id] = Object.assign({}, m, { version: ver, equiv: equiv, coef: coef[ver], coefN: coefN[ver], canon: canon(m.model) });
      });
    });
    // 全池等效分 min-max → 0-100
    var keys = Object.keys(best), min = Infinity, max = -Infinity, i;
    for (i = 0; i < keys.length; i++) {
      var s = best[keys[i]].equiv;
      if (s < min) min = s;
      if (s > max) max = s;
    }
    keys.forEach(function (id) {
      best[id].norm = (max > min) ? ((best[id].equiv - min) / (max - min)) * 100 : 100;
    });
    return keys.map(function (id) { return best[id]; })
      .sort(function (a, b) { return b.equiv - a.equiv; });
  }

  // ===== 权威基准测试(仅展示,不计入综合分/命中):TB-Science / OSWorld / ALE / ARC-AGI-3 / BenchCAD =====
  function tbScience() {
    var src = window.TBSCIENCE || { models: [] };
    return src.models.slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  function osworld() {
    var src = window.OSWORLD || { models: [] };
    return src.models.slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.system) }); });
  }
  function lastExam(ver) {
    var useV10 = (String(ver) === "1.0" || String(ver) === "v1.0");
    var src = useV10 ? (window.LASTEXAM_V10 || { models: [] }) : (window.LASTEXAM || { models: [] });
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  function arcagi3() {
    var src = window.ARCAGI3 || { models: [] };
    return src.models.slice().sort(function (a, b) { return a.rank - b.rank; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  function benchcad() {
    var src = window.BENCHCAD || { tasks: {} };
    var out = {};
    ["vision2code", "visionqa", "codeqa"].forEach(function (k) {
      var t = src.tasks[k] || {};
      out[k] = {
        label: t.label || k,
        blurb: t.blurb || "",
        primary: t.primary || "total",
        rows: (t.rows || []).map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); })
      };
    });
    return out;
  }
  // BenchCAD 2.1 Core:两张独立榜(标准 2.1 harness / 自定义 harness),score 0-1,原样展示;
  // 仅「权威基准测试」页展示,不进 unified / 综合分 / 命中数。
  function benchcad21() {
    var src = window.BENCHCAD21 || { boards: {} };
    var out = {};
    ["harness", "own"].forEach(function (k) {
      var b = (src.boards || {})[k] || {};
      out[k] = {
        label: b.label || k,
        rows: (b.rows || []).map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); })
      };
    });
    return out;
  }

  // ===== 新引入权威基准:APEX-1 / NL2Repo-Bench / ProgramBench 仅展示;
  // HLE 自 2026-11-15 起计入综合分与命中数(总览矩阵「榜单基准」组),hle() 同时供权威页全表使用 =====
  function apex() {
    var src = window.APEX || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score || (b.pass1 || 0) - (a.pass1 || 0); })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  // HLE-Diamond(1,000 题子集):2026-11-26 起取代原 HLE 在总览矩阵的计分位。
  // ⚠ 原全量 HLE(2500 题)已不再加载(data/hle.js 保留为备用文件),两者题集不同、分数不可直接比较。
  function hleDiamond() {
    var src = window.HLE_DIAMOND || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  // GPQA Diamond(研究生级科学问答):2026-11-26 起计入综合分,2026-12-02 起退出综合分与总览矩阵(仅权威页展示)。
  function gpqaDiamond() {
    var src = window.GPQA_DIAMOND || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  // ARC-AGI-2(ARC Prize 抽象与推理语料 v2,半私有集):仅展示,不计入综合分与命中数。
  // 与 ARC-AGI-3(交互式智能体)是不同测试;入库时已按模型取最优推理档位。
  function arcAgi2() {
    var src = window.ARC_AGI_2 || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  // FrontierMath v2 Tiers 1-3(Epoch AI 私有高难数学题):仅展示,不计入综合分与命中数。
  function frontierMath() {
    var src = window.FRONTIERMATH_V2 || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  // CritPt(研究级物理推理,Artificial Analysis 自测):仅展示,不计入综合分与命中数。
  function critpt() {
    var src = window.CRITPT || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  function nl2repo() {
    var src = window.NL2REPO || { models: [] };
    return src.models.slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  function programbench() {
    var src = window.PROGRAMBENCH || { models: [] };
    // score=null 的厂商 Almost-only 行排在所有有主指标的行之后
    return (src.models || []).slice().sort(function (a, b) {
      if (a.score == null && b.score != null) return 1;
      if (b.score == null && a.score != null) return -1;
      return b.score - a.score || (b.almost || 0) - (a.almost || 0);
    })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  // CursorBench:模型级主榜(每模型取最优档位),按分数降序
  function cursorbench() {
    var src = window.CURSORBENCH || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  // CursorBench 配置明细(model × 推理档位,共 52 条):按源站排名升序,供章节内展开查看
  function cursorbenchConfigs() {
    var src = window.CURSORBENCH || { configs: [] };
    return (src.configs || []).slice().sort(function (a, b) { return (a.rank || 0) - (b.rank || 0); })
      .map(function (c) { return Object.assign({}, c, { canon: canon(c.model) }); });
  }
  // FrontierCode:模型级主榜(main 子集下各档位最优),按分数降序。
  // ver 缺省取 2.0 主榜;传 "1.1" 取历史榜(权威页版本切换用)。
  function frontiercode(ver) {
    var src = (String(ver) === "1.1") ? (window.FRONTIERCODE_V11 || { models: [] }) : (window.FRONTIERCODE || { models: [] });
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  // 总览计分口径:2.0 主榜优先,1.1 只补 2.0 未收录的模型(需求明确「有 2.0 就展示 2.0」)。
  // 两版任务集不同(2.0 main 132 题 / 1.1 main 100 题,官方注明分数不可直接比较),
  // 因此先按版本各自 min-max 归一到 0-100(norm)再进综合分;矩阵展示仍保留原始分并挂版本徽标。
  function frontiercodeBoard() {
    var v2 = (window.FRONTIERCODE || { models: [] }).models || [];
    var v11 = (window.FRONTIERCODE_V11 || { models: [] }).models || [];
    var best = {};   // canon id -> { …, version }
    function absorb(list, version) {
      list.forEach(function (m) {
        if (m.score == null) return;
        var c = canon(m.model);
        var cur = best[c.id];
        if (!cur) { best[c.id] = Object.assign({}, m, { canon: c, version: version }); return; }
        // 2.0 永远优先;同版本取最高分
        if (version === "2.0" && cur.version === "1.1") best[c.id] = Object.assign({}, m, { canon: c, version: version });
        else if (version === cur.version && m.score > cur.score) best[c.id] = Object.assign({}, m, { canon: c, version: version });
      });
    }
    absorb(v11, "1.1");
    absorb(v2, "2.0");
    var list = Object.keys(best).map(function (k) { return best[k]; });
    // 版本内 min-max 归一(两版任务集不同,不能混着直接归一)
    ["2.0", "1.1"].forEach(function (ver) {
      var pool = list.filter(function (m) { return m.version === ver; });
      if (!pool.length) return;
      var min = Infinity, max = -Infinity;
      pool.forEach(function (m) { if (m.score < min) min = m.score; if (m.score > max) max = m.score; });
      var span = (max - min) || 1;
      pool.forEach(function (m) { m.norm = Math.round((m.score - min) / span * 1000) / 10; });
    });
    return list.sort(function (a, b) { return b.score - a.score; });
  }
  // FrontierSWE v2(Epoch AI 官方 · 超长周期软件工程):模型级主榜,按 mean@5 降序
  function frontierSWE() {
    var src = window.FRONTIERSWE || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  // ===== FrontierCode-AA 2.0(Artificial Analysis 复测 · 权威页展示;仅展示,不计入综合分与命中数)=====
  // 模型级主榜:每模型取最优档位;configs 为源站全部 model×档位配置(供折叠明细)
  function frontierCodeAA() {
    var src = window.FRONTIERCODE_AA || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  function frontierCodeAAConfigs() {
    var src = window.FRONTIERCODE_AA || { configs: [] };
    return (src.configs || []).slice().sort(function (a, b) { return (a.rank || 0) - (b.rank || 0); })
      .map(function (c) { return Object.assign({}, c, { canon: canon(c.model) }); });
  }
  // AutomationBench(Zapier 跨应用业务工作流智能体基准):模型级严格全通过率(task_completed_correctly,%),
  // 主源 datalearner(T2 厂商官方发布成绩转录)+ llm-stats / benchlm.ai(T3 补充)按渠道层级合并;仅展示。
  function automationbench() {
    var src = window.AUTOMATIONBENCH || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== ModelDial 雷达(独立页;计入综合分(「第三方实测」组计分组之一,权重 14%)与命中数) =====
  // 主榜为模型级条目:每条取该模型最高分 config(与源站主榜一致),按综合分降序;
  // 综合分口径 = 后端与测试 20% + 前端与交互 25% + 知识与推理 35% + 视觉审美 10% + 可维护性 10%
  // (五分项均 0-100;源站 2026-11 起由 3 轴扩为 5 轴,overview.json 的 overall=五轴加权分)。
  // 源站模型标识为 slug(如 qwen3.8-flash),经 canon() 归一到 canonical 显示名;
  // external=true 为源站外部产品参考条目(apiRankEligible=false),前端加「外部」标记。
  function modeldial() {
    var src = window.MODELDIAL || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.overall - a.overall; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }
  // config 明细(model × 推理强度,条数随源站扩榜而变):按源站排名升序,供「ModelDial」页明细表展示
  function modeldialConfigs() {
    var src = window.MODELDIAL || { configs: [] };
    return (src.configs || []).slice().sort(function (a, b) { return (a.rank || 0) - (b.rank || 0); })
      .map(function (c) { return Object.assign({}, c, { canon: canon(c.model) }); });
  }

    // 主榜为模型级条目:每条取该模型总分最高的 config(模型 × 档位 × harness 组合),按总分降序;
  // ===== AI 十项全能·定时挑战赛(独立第三方限时 Agent 实测;独立页与总览矩阵) =====
  // 主榜为模型级条目:score=总分 0-100(13 题按 10 类各 10% 加权),rank=源站名次;
  // standard/design 为两类题得分,categories/tasks 为逐类/逐题分,cost 为测试开销与 Token/TPS。
  // 注:模型连同其自己的 agent harness 一起测,分数是「模型 + 脚手架」的产物。
  function octathlon() {
    var src = window.OCTATHLON || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.name) }); });
  }

  // ===== Code Migration(Vals AI;「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 40 个真实仓库(30 CLI + 10 COBOL)跨语言重写,隐藏测试判定;主指标 accuracy(%)。
  function valscodemigration() {
    var src = window.VALSCODEMIGRATION || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.accuracy - a.accuracy; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== Vibe Code Bench v1.1(Vals AI;「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 50 个真实 Web 应用迭代场景,隐藏测试判定;主指标 accuracy(%);逐行记录 harness。
  function valsVibeCode() {
    var src = window.VALSVIBECODE || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.accuracy - a.accuracy; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== Vals Index v2.2(Vals AI;「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 金融 / 编码 / 法律 / 税务四类 Agent 任务按各行业占美国 GDP 权重合成的单一指数;主指标 accuracy(%)。
  function valsIndex() {
    var src = window.VALSINDEX || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.accuracy - a.accuracy; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== Finance Agent v2.1(Vals AI;「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 核心金融分析师任务(研究 / 建模 / 估值)的 Agent 实测;主指标 accuracy(%)。
  function valsFinanceAgent() {
    var src = window.VALSFINANCEAGENT || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.accuracy - a.accuracy; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== Vals Finance Index(「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 金融各子行业按占美国 GDP 权重合成的 Agent 金融能力指数;主指标 accuracy(%)。
  function valsFinanceIndex() {
    var src = window.VALSFINANCEINDEX || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.accuracy - a.accuracy; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== Excel Modeling Benchmark v1.1(「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 基于 Excel 的财务建模任务,agentic 评测;主指标 accuracy(%)。
  function valsEmb() {
    var src = window.VALSEMB || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.accuracy - a.accuracy; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== Tax Agent Bench(「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 研究级美国企业税务问题的 Agent 实测;主指标 accuracy(%)。
  function valsTaxAgent() {
    var src = window.VALSTAXAGENT || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.accuracy - a.accuracy; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== Posttrain Bench v1.2(posttrainbench.com;「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // agent 对 4 个开源基座做后训练,6 个 benchmark 加权后对基座平均;主指标 score(Avg)。
  function posttrainBench() {
    var src = window.POSTTRAINBENCH || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== FrontierCS 2(frontier-cs.org;「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 论文关键贡献删除后由 agent 写回,隐藏 workload 全指标超过人类参考才算 pass;主指标 fci。
  function frontierCS() {
    var src = window.FRONTIERCS || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.fci - a.fci; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== DesignArena(designarena.ai;「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 匿名两两对比投票,按 Bradley-Terry 拟合 Elo;主指标 elo(1200 起)。
  function designArena() {
    var src = window.DESIGNARENA || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.elo - a.elo; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== FrontierRSI v1.1(frontier-rsi.org;「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 27 个 RSI 任务按 reward 0-1 打分,跨任务平均 ×100;主指标 score(%)。
  function frontierRSI() {
    var src = window.FRONTIERRSI || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== AA Coding Agent Index v2.0(「权威基准测试」页展示;仅展示,不计入综合分与命中数) =====
  // 榜单粒度为 agent × model × 推理档位配置(30 条),Index = FrontierCode v1.1 + Terminal-Bench 4.0
  // + SWE-Atlas-QnA-AA 三项等权平均;页面按 indexScore 降序展示配置级条目。
  function aaCodingAgents() {
    var src = window.AACODING || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.indexScore - a.indexScore; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== 3D 建模与 CAD(2026-12-07 新增;仅展示,不计入综合分与命中数) =====
  // CAD Arena(Normal AI):原生 CAD 平台重建真实零件,score 为 0-1(几何 + 可编辑性均值)。
  function cadArena() {
    var src = window.CADARENA || { models: [] };
    return (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: canon(m.model) }); });
  }

  // ===== 统一视图:canonical -> {deepswe, llm, webdev, agentarena, tbench, arenaofbias, modeldial, octathlon, hle} 用于矩阵/雷达 =====
  // deepswe:同名取最高;llm:全历史保序校正分(不再用单月);webdev:同名取最高;
  // agentarena:同名取最高净提升(可为负;2026-10-26 起计入综合分与命中数,权重 9%);
  // tbench:同名取最高(计入综合分与命中数);modeldial:同名取最高(2026-09 起计入综合分与命中数);
  // nl2repo 自 2026-09-19 起,与 benchcad 等其余权威基准一样仅展示、不进统一视图;
  // arenaofbias:同名取最高 Elo;2026-11-27 起仅保留独立榜单展示,不再计入综合分与命中数;
  // octathlon:同名取最高总分(2026-11-24 起计入综合分与命中数,权重 8%);
  // hlediamond:同名取最高准确率(2026-11-26 起接替原 HLE 计入综合分与命中数);
  // gpqa:(2026-12-02 起不再写入统一视图,仅「权威基准测试」页经 gpqaDiamond() 取数)
  function unified(llmMonthKey) {
    var map = {}; // canonical id -> entry
    function ensure(c) {
      if (!map[c.id]) map[c.id] = { id: c.id, vendor: c.vendor, color: c.color, benchCount: 0, frontiercode: null, llm: null, webdev: null, agentarena: null, tbench: null, arenaofbias: null, modeldial: null, octathlon: null, hlediamond: null, gpqa: null };
      return map[c.id];
    }
    // FrontierCode:2.0 主榜优先、1.1 只补 2.0 未收录的模型;norm 为版本内 min-max 0-100,
    // 与 tbench 等 0-100 基准同量纲(综合分用它);矩阵列展示仍用原始分并挂版本徽标。
    frontiercodeBoard().forEach(function (m) {
      var e = ensure(m.canon);
      var cur = e.frontiercode;
      if (!cur || (m.version === "2.0" && cur.version === "1.1") || (m.version === cur.version && m.score > cur.score)) {
        e.frontiercode = { score: m.score, version: m.version, norm: m.norm, harness: m.harness, effort: m.effort,
          passRate: m.passRate, costUsd: m.costUsd, name: m.model };
      }
    });
    // llm2014:全历史保序校正分(难度校正 + 月度保序),不再用单月均值。
    // 只收录有排名的模型(计分项≥3);低样本模型不进综合分与命中数。
    var la = llmAllTime();
    la.rows.forEach(function (r) {
      if (r.rank == null || r.score == null) return;
      var e = ensure(r.canon);
      if (!e.llm) {
        e.llm = { norm: r.score, name: r.model, rank: r.rank, baseScore: r.baseScore };
      }
    });
    // Code Arena · WebDev:同名取最高 Elo(前端已做快照内 min-max 归一化到 0-100)
    webdev().forEach(function (m) {
      var e = ensure(m.canon);
      if (!e.webdev || m.score > e.webdev.score) e.webdev = { score: m.score, ci: m.ci, votes: m.votes, org: m.org, name: m.name, norm: m.norm, rank: m.rank };
    });
    // Agent Arena:同名取最高净提升(可为负);CI/会话数/观测数/许可供矩阵悬浮
    arenaAgent().forEach(function (m) {
      var e = ensure(m.canon);
      if (!e.agentarena || m.score > e.agentarena.score)
        e.agentarena = { score: m.score, ci: m.ci, sessions: m.sessions, observations: m.observations,
          license: m.license, srcRank: m.srcRank, org: m.org, name: m.name, rank: m.rank, date: m.date };
    });
    // Terminal-Bench 多版本(4.0/3.0/2.1):合并为一个基准组,优先以最高版本为代表(4.0>3.0>2.1);
    // 计入综合分与命中数。归一口径:以 4.0 为基准,3.0/2.1 按共有模型折算难度系数得「4.0 等效分」
    // (如 2.1 自报分 88 ≈ 4.0 官方 26 分),再全池统一 min-max 到 0-100;矩阵展示的仍是代表版本原始分。
    tbench().forEach(function (m) {
      var e = ensure(m.canon);
      if (!e.tbench || m.score > e.tbench.score) e.tbench = { score: m.score, ci: m.ci, version: m.version, agent: m.agent, effort: m.effort, equiv: m.equiv, name: m.model, norm: m.norm };
    });
    // 亿模亿样(前端作品社区盲评 Elo):同名取最高 Elo;Elo 原值供综合分做榜内稳健标准化
    arenaofbias().forEach(function (m) {
      var e = ensure(m.canon);
      if (!e.arenaofbias || m.score > e.arenaofbias.score)
        e.arenaofbias = { score: m.score, interval: m.interval, effort: m.effort, games: m.games,
          winRate: m.winRate, tasks: m.tasks, provisional: m.provisional, configs: m.configs,
          rank: m.rank, name: m.name };
    });
    // HLE-Diamond(1,000 题子集,无工具 high reasoning):同名取最高分;计入综合分与命中数,
    // 同时保留榜内标准分/档位/来源标注供总览格悬浮。
    hleDiamond().forEach(function (m) {
      if (m.score == null) return;
      var e = ensure(m.canon);
      if (!e.hlediamond || m.score > e.hlediamond.score)
        e.hlediamond = { score: m.score, overallScore: m.overallScore, rank: m.rank, name: m.model,
          org: m.org, effort: m.effort, harness: m.harness, src: m.src,
          protocol: m.protocol, protocolNote: m.protocolNote };
    });
    // GPQA Diamond(研究生级科学问答):2026-12-02 起退出综合分与总览矩阵(仅在「权威基准测试」页展示),
    // 故这里不再写入 e.gpqa、也不计入 benchCount;gpqaDiamond() 保留供权威页取数。
    // NL2Repo-Bench 自 2026-09-19 起移出统一视图(不再计入综合分与命中数、不再进总览矩阵),
    // 仅在「权威基准测试」页经 D.nl2repo() 直接展示,故此处不再写入。
    // ModelDial 雷达:五轴综合分(0-100,直接作 norm);同名取最高分 config
    modeldial().forEach(function (m) {
      if (m.overall == null) return;
      var e = ensure(m.canon);
      if (!e.modeldial || m.overall > e.modeldial.overall)
        e.modeldial = {
          score: m.overall, norm: m.overall, overall: m.overall,
          backend: m.backend, frontend: m.frontend, mainlineClosure: m.mainlineClosure, knowledge: m.knowledge,
          aesthetic: m.aesthetic, maintainability: m.maintainability, threeAxis: m.threeAxis,
          elapsedMs: m.elapsedMs, costUsd: m.costUsd, tokens: m.tokens,
          configs: m.configs, external: !!m.external, apiRankEligible: m.apiRankEligible !== false,
          productName: m.productName || null, releaseDate: m.releaseDate || null, isNew: !!m.isNew,
          name: m.model, displayName: m.displayName || m.model,
          effort: m.effort, provider: m.provider, rank: m.rank
        };
    });
    // AI 十项全能:总分 0-100(13 题按 10 类各 10% 加权);源站 models[] 已是模型级条目,
    // 这里再按 canonical 归并一次(同一模型的不同写法取更高总分)。norm 留空 —— 综合分用原生总分定标。
    octathlon().forEach(function (m) {
      if (m.score == null) return;
      var e = ensure(m.canon);
      if (!e.octathlon || m.score > e.octathlon.score)
        e.octathlon = {
          score: m.score, rank: m.rank, name: m.name, vendor: m.vendor,
          agent: m.agent, effort: m.effort, tested: m.tested,
          standard: m.standard, design: m.design, done: m.done,
          costCny: m.cost ? m.cost.cny : null, tokens: m.cost ? m.cost.tokens : null,
          tps: m.cost ? m.cost.tps : null
        };
    });
    // 统计跨榜命中数:FrontierCode / llm2014 / WebDev / Agent Arena / Terminal-Bench / ModelDial /
    // AI 十项全能 / HLE-Diamond 共 8 基准组;亿模亿样与 GPQA Diamond 不计命中
    // (2026-12-02 起 GPQA 退出计分与矩阵,仅权威页展示)。
    Object.keys(map).forEach(function (k) {
      var e = map[k];
      if (e.frontiercode) e.benchCount++;
      if (e.llm) e.benchCount++;
      if (e.webdev) e.benchCount++;
      if (e.agentarena) e.benchCount++;
      if (e.tbench) e.benchCount++;
      if (e.modeldial) e.benchCount++;
      if (e.octathlon) e.benchCount++;
      if (e.hlediamond) e.benchCount++;
    });
    return map;
  }

  // ===== 汇总卡片信息(FrontierCode / llm2014 / WebDev / Agent Arena / 亿模亿样 / Terminal-Bench / ModelDial / AI 十项全能 / HLE-Diamond 共 10 张) =====
  function benchSummary() {
    var fc = window.FRONTIERCODE || {}, lm = window.LLM2014 || {}, wd = window.ARENA_WEBDEV || {}, aa = window.ARENA_AGENT || {}, ab = window.ARENAOFBIAS || {}, tb = window.TBENCH || {}, md = window.MODELDIAL || {}, oct = window.OCTATHLON || {}, hl = window.HLE_DIAMOND || {};
    var fcList = frontiercodeBoard();
    var fcTop = fcList[0] || { canon: {} };
    var wdTop = wd.models ? webdev()[0] || {} : {};
    var aaTop = arenaAgent()[0] || {};
    var tbTop = tbench()[0] || {};
    var mdTop = modeldial()[0] || {};
    var octTop = octathlon()[0] || {};
    var tbN = (tb.models || []).length + ((window.TBENCH_V3 || {}).models || []).length + ((window.TBENCH_V21 || {}).models || []).length;
    var latest = llmMonths().slice(-1)[0];
    // llm2014 头名 = 全历史保序校正分第一名;卡片展示全历史口径
    var lmAll = llmAllTime();
    var lmRanked = lmAll.rows.filter(function (r) { return r.rank != null; });
    var lmTop = lmRanked[0] || {};
    var lmTopScore = lmTop.score != null ? lmTop.score : null;
    // 亿模亿样:Elo 头名(按 score 降序取首)
    var abTop = arenaofbias()[0] || {};
    // HLE:无工具闭卷分头名(与总览矩阵 HLE 列同源 data/hle.js)
    var hlTop = hleDiamond()[0] || {};
    return [
      { key: "frontiercode", name: "FrontierCode", tag: "生产级代码质量 · 2.0/1.1", url: fc.boardUrl || fc.officialUrl || fc.url, updated: fc.updated,
        stats: [{ l: "模型", v: fcList.length }, { l: "版本", v: "2.0/1.1" }],
        top: (fcTop.canon.id || fcTop.model || "—") + " · " + (fcTop.score != null ? fcTop.score + "% (" + fcTop.version + ")" : "—") },
      { key: "llm2014", name: "llm2014 Agentic", tag: "个人私有题库", url: lm.url, updated: lm.updated || latest,
        stats: [{ l: "月份", v: "06~11" }, { l: "模型", v: lmRanked.length }],
        top: lmTop.model + " · " + (lmTopScore != null ? lmTopScore.toFixed(1) + " 全历史" : "—") },
      { key: "webdev", name: "Code Arena · WebDev", tag: "前端 Web 应用开发", url: wd.officialUrl || wd.url, updated: wd.updated,
        stats: [{ l: "模型", v: (wd.models || []).length }, { l: "Elo", v: (wdTop.score != null ? wdTop.score : "—") }],
        top: (wdTop.name || "—") + " · " + (wdTop.score != null ? wdTop.score + " Elo" : "") },
      { key: "agentarena", name: "Agent Arena", tag: "真实智能体会话 · 净提升", url: aa.officialUrl || aa.url, updated: aa.updated,
        stats: [{ l: "模型", v: (aa.models || []).length },
          { l: "会话", v: (aa.stats && aa.stats.sessions != null) ? (aa.stats.sessions / 1e6).toFixed(2) + "M" : "—" }],
        top: (aaTop.canon ? aaTop.canon.id : (aaTop.name || "—")) + " · " +
          (aaTop.score != null ? (aaTop.score > 0 ? "+" : "") + aaTop.score + "%" : "") },
      { key: "arenaofbias", name: "亿模亿样 · 模型效果对比", tag: "前端作品社区盲评 Elo", url: ab.boardUrl || ab.url || "", updated: ab.updated,
        stats: [{ l: "模型", v: (ab.models || []).length }, { l: "有效比较", v: (ab.stats && ab.stats.votes != null) ? ab.stats.votes : "—" }],
        top: (abTop.name || "—") + " · " + (abTop.score != null ? abTop.score + " Elo" : "") },
      { key: "tbench", name: "Terminal-Bench", tag: "终端命令行任务 · 4.0/3.0/2.1", url: tb.url, updated: tb.updated,
        stats: [{ l: "版本", v: "4.0/3.0/2.1" }, { l: "条目", v: tbN }],
        top: tbTop.model + (tbTop.version ? " · v" + tbTop.version : "") + " · " + (tbTop.score != null ? tbTop.score + "%" : "—") },
      // ModelDial 的模型标识是 slug,卡片展示用 canon() 归一后的显示名(与矩阵一致)
      { key: "modeldial", name: "ModelDial 雷达", tag: "五轴加权 25/20/25/15/15", url: md.url, updated: md.updated,
        stats: [{ l: "模型", v: (md.models || []).length }, { l: "配置", v: (md.configs || []).length }],
        top: (mdTop.canon ? mdTop.canon.id : mdTop.model) + " · " + (mdTop.overall != null ? mdTop.overall + " / 100" : "—") },
      // AI 十项全能:独立第三方限时 Agent 实测(13 题 / 10 类,总分 0-100);卡片展示用 canon() 归一后的显示名
      { key: "octathlon", name: "AI 十项全能", tag: "独立实测 · 13 题 / 10 类", url: oct.boardUrl || oct.url, updated: oct.updated,
        stats: [{ l: "模型", v: (oct.models || []).length }, { l: "题目", v: (oct.stats && oct.stats.tasks) }],
        top: (octTop.canon ? octTop.canon.id : octTop.name) + " · " + (octTop.score != null ? octTop.score + " / 100" : "—") },
      // HLE-Diamond(1000 题子集):2026-11-26 起接替原 HLE 卡;总览矩阵 HLE-Diamond 列与之同源
      { key: "hlediamond", name: "HLE-Diamond", tag: "前沿知识 1000 题 · 无工具 high", url: hl.officialUrl || hl.url, updated: hl.updated,
        stats: [{ l: "题目", v: (hl.stats && hl.stats.tasks) }, { l: "模型", v: (hl.models || []).length }],
        top: (hlTop.model || "—") + " · " + (hlTop.score != null ? hlTop.score + "%" : "") }
    ];
  }

  // 查某 canonical 模型在指定 llm 月份下的跨榜命中数(0-9);用于"仅跨榜模型"过滤
  function hitCount(canonId, llmMonthKey) {
    var u = unified(llmMonthKey);
    var e = u[canonId];
    return e ? e.benchCount : 0;
  }

  // ===== "7 天内新上榜"判定(基于 window.SEEN 首次上榜记录) =====
  var SEEN_WINDOW = 7; // 高亮窗口(天)
  // YYYY-MM-DD -> UTC 0 点时间戳;非法返回 NaN
  function parseDay(s) { return new Date(String(s) + "T00:00:00Z").getTime(); }
  // 两个日期字符串的天数差(向下取整,可为负);任一非法返回 NaN
  function dayDiff(a, b) { return Math.floor((parseDay(b) - parseDay(a)) / 86400000); }
  // 单榜判定:某原始模型名是否在指定榜单上"近 7 天内首次上榜"
  // 规则:记录存在 且 firstSeen>since(排除上线存量) 且 0<=(updated-firstSeen)<=7 天
  function isNewRaw(bench, rawName) {
    var seen = window.SEEN;
    if (!seen || !seen.entries || !seen.updated || !seen.since || rawName == null) return false;
    var firstSeen = seen.entries[bench + "|" + rawName];
    if (!firstSeen) return false;
    if (!(firstSeen > seen.since)) return false; // 守卫:首启存量(firstSeen===since)不算新
    var d = dayDiff(firstSeen, seen.updated);
    return d >= 0 && d <= SEEN_WINDOW;
  }
  // 矩阵行判定:模型在已有基准上"新"即为真(DeepSWE / llm2014 / Terminal-Bench 4.0)
  function isNewAny(dsName, llmName, tbName) {
    if (dsName && isNewRaw("deepswe", dsName)) return true;
    if (llmName && isNewRaw("llm", llmName)) return true;
    if (tbName && isNewRaw("tbench", tbName)) return true;
    return false;
  }

  // ===== Agent 工具更新日志(「Agent工具更新日志」页;非分数数据,不参与综合分与命中数) =====
  // 抓取端在 data/changelog.js 存各源可得的全量条目;页面**每个工具固定渲染最近 CL_RECENT_COUNT 条**。
  // days 是「这条更新是否还算新」的门槛(前端 14/30/全部 切换),不是条目条数的裁剪 ——
  // 条数与窗口无关,早于窗口的条目不会消失,只是标 outOfWindow、由页面加「超出窗口」徽标。
  // days<=0 表示不限。窗口基准取真实的今天而非 data 的 updated:
  // 否则 CI 连续几天不落地时,窗口会跟着数据一起滞后,把早已过期的条目算进窗口内。
  // 与 scripts/lib/changelog.js 的展示条数口径一致(改一处要同步另一处)。
  var CL_RECENT_COUNT = 2;
  function dayOffset(dateStr, delta) {
    var t = parseDay(dateStr) + delta * 86400000;
    return isFinite(t) ? new Date(t).toISOString().slice(0, 10) : "";
  }
  function changelog(days) {
    var src = window.CHANGELOG;
    if (!src || !Array.isArray(src.tools)) return null;
    var win = days == null ? (src.uiWindowDays || 14) : Number(days);
    var cutoff = win > 0 ? dayOffset(new Date().toISOString().slice(0, 10), -(win - 1)) : "";
    var tools = src.tools.map(function (t) {
      // 条目在抓取端已按日期降序排好,首条即该工具最近一次更新
      var all = t.entries || [];
      var latest = all[0] || null;
      var inWindow = !!(latest && (!cutoff || latest.date >= cutoff));
      // 固定取最近 CL_RECENT_COUNT 条(总条数不足则全取);窗口只决定每条算不算「新」,
      // 不影响它显不显示 —— 早于窗口的条目仍展示,标 outOfWindow 供页面加徽标,避免留白。
      var entries = all.slice(0, CL_RECENT_COUNT).map(function (e) {
        return Object.assign({}, e, { outOfWindow: !!(cutoff && e.date < cutoff) });
      });
      return Object.assign({}, t, {
        entries: entries,
        inWindow: inWindow,
        // changelog-lite.js 只带最近 N 条,全量条数由 entryCount 单独给出(否则「全量 N 条」会失真)
        total: (t.entryCount != null ? t.entryCount : all.length),
        latestDate: latest ? latest.date : ""
      });
    });
    return {
      updated: src.updated, refreshedAt: src.refreshedAt, desc: src.desc,
      uiWindowDays: src.uiWindowDays || 14, windowDays: win, cutoff: cutoff, tools: tools
    };
  }

  // 月度新增功能汇总(data/changelog-monthly.js 由抓取管线派生;未加载时返回 null)。
  // 结构已在构建期定稿,前端只读:months[].tools[].items[] + multi[] + zh 译文映射。
  function changelogMonthly() {
    var src = window.CHANGELOG_MONTHLY;
    if (!src || !Array.isArray(src.months)) return null;
    return src;
  }
  // ===== 订阅折算成本(¥/百万 token) =====
  // 合并套餐对比页的两份订阅数据:codingplan.fyi + ModelDial;统一按 95% 缓存档月额度摊销。
  // 平台优先级:Google=Google/Antigravity;Claude=Claude 官方;千问=Qoder/阿里云;
  // 腾讯=WorkBuddy/腾讯云;zAI=智谱/GLM;xAI=xAI Grok/X Subscription。
  // DeepSeek 按官方价折扣最低的前三平台优先,平台内取最低 ¥/M;Meta 仍优先月额度最高。
  // 其余厂商在优先平台内取最低 ¥/M。
  // 订阅套餐月费低于 ¥50 不参与性价比计算;API 按量口径不受影响。
  // ⚠ 订阅是包月摊销,额度用不完就比 API 贵;与按量口径分开显示。
  var SUBS_CACHE = null, SUBS_SIG = "";
  function subsCost() {
    var cp = window.CODINGPLAN, md = window.MODELDIAL_SUBS, pr = window.PRICING;
    var sig = (cp ? (cp.updated || "") + "/" + (cp.refreshedAt || "") : "0") + "|" +
      (md ? (md.updated || "") + "/" + (md.refreshedAt || "") : "0") + "|" +
      (pr ? (pr.updated || "") + "/" + (pr.refreshedAt || "") : "0");
    if (SUBS_CACHE && SUBS_SIG === sig) return SUBS_CACHE;
    var all = {};
    function add(rawName, platform, planName, feeCny, quotaM, costPerM, basis, date, source) {
      if (feeCny == null || !isFinite(Number(feeCny)) || Number(feeCny) < 50) return;
      if (costPerM == null || !isFinite(costPerM) || costPerM <= 0) return;
      var c = canon(rawName);
      if (!all[c.id]) all[c.id] = [];
      all[c.id].push({
        costPerM: costPerM, planName: planName || "", platform: platform || "",
        feeCny: feeCny != null ? feeCny : null, quotaM: quotaM != null ? quotaM : null,
        basis: basis || "", date: date || "", source: source || "", vendor: c.vendor
      });
    }
    ((cp && cp.plans) || []).forEach(function (p) {
      (p.models || []).forEach(function (m) {
        var q = Array.isArray(m.q) ? m.q[2] : null;
        var fee = p.feeCny;
        var cost = q > 0 && fee != null ? fee / q : (m.u != null ? Number(m.u) : null);
        add(m.m || m.mEn, p.platform, p.name || p.slug, fee, q, cost, m.w || m.s || "", m.d || "", "codingplan");
      });
    });
    ((md && md.plans) || []).forEach(function (p) {
      (p.models || []).forEach(function (m) {
        var q = Array.isArray(m.q) ? m.q[2] : null;
        var fee = p.feeCny;
        var u = Number(m.u);
        var cost = isFinite(u) && u > 0 ? u / 100 : (q > 0 && fee != null ? fee / q : null);
        add(m.m || m.mEn, p.platform, p.name || p.slug, fee, q, cost, m.w || "", m.d || "", "modeldial");
      });
    });
    var officialPrice = {};
    ((pr && pr.models) || []).forEach(function (p) {
      if (p && p.id && p.costPerM > 0) officialPrice[p.id] = p.costPerM;
    });
    var deepseekPlatformDiscount = {};
    Object.keys(all).forEach(function (id) {
      if (all[id][0].vendor !== "DeepSeek" || !officialPrice[id]) return;
      all[id].forEach(function (c) {
        var discount = c.costPerM / officialPrice[id] * 10;
        if (!deepseekPlatformDiscount[c.platform] || discount < deepseekPlatformDiscount[c.platform]) {
          deepseekPlatformDiscount[c.platform] = discount;
        }
      });
    });
    var deepseekTopPlatforms = Object.keys(deepseekPlatformDiscount).sort(function (a, b) {
      return deepseekPlatformDiscount[a] - deepseekPlatformDiscount[b] || a.localeCompare(b, "zh-CN");
    }).slice(0, 3);
    function platformKey(s) { return String(s || "").toLowerCase().replace(/[\s·\-_.()（）]/g, ""); }
    function preferred(vendor, platform) {
      var k = platformKey(platform);
      if (vendor === "Google") return k.indexOf("google") >= 0 || k.indexOf("antigravity") >= 0;
      if (vendor === "Anthropic") return k.indexOf("claude") >= 0;
      if (vendor === "Alibaba") return k.indexOf("qoder") >= 0 || k.indexOf("阿里") >= 0 || k.indexOf("百炼") >= 0 || k.indexOf("bailian") >= 0 || k.indexOf("alibaba") >= 0;
      if (vendor === "Tencent") return k.indexOf("workbuddy") >= 0 || k.indexOf("腾讯") >= 0 || k.indexOf("tencent") >= 0;
      if (vendor === "zAI") return k.indexOf("智谱") >= 0 || k.indexOf("glm") >= 0 || k.indexOf("zhipu") >= 0;
      if (vendor === "xAI") return k.indexOf("xaigrok") >= 0 || k.indexOf("grok") >= 0 || k.indexOf("xsubscription") >= 0;
      return false;
    }
    var out = {};
    Object.keys(all).forEach(function (id) {
      var list = all[id];
      var vendor = list[0].vendor;
      var preferredList = list.filter(function (c) { return preferred(vendor, c.platform); });
      var pool = preferredList.length ? preferredList : list;
      if (vendor === "DeepSeek") {
        var discountPool = list.filter(function (c) { return deepseekTopPlatforms.indexOf(c.platform) >= 0; });
        if (discountPool.length) {
          pool = discountPool;
          pool.sort(function (a, b) { return a.costPerM - b.costPerM || (b.quotaM || 0) - (a.quotaM || 0); });
        } else {
          pool.sort(function (a, b) {
            var qa = a.quotaM != null ? a.quotaM : 0, qb = b.quotaM != null ? b.quotaM : 0;
            return qb - qa || a.costPerM - b.costPerM;
          });
        }
      } else if (vendor === "Meta") {
        pool.sort(function (a, b) {
          var qa = a.quotaM != null ? a.quotaM : 0, qb = b.quotaM != null ? b.quotaM : 0;
          return qb - qa || a.costPerM - b.costPerM;
        });
      } else {
        pool.sort(function (a, b) {
          return a.costPerM - b.costPerM ||
            (b.quotaM || 0) - (a.quotaM || 0);
        });
      }
      out[id] = pool[0];
    });
    SUBS_CACHE = out;
    SUBS_SIG = sig;
    return out;
  }

  // 条目显示文本:优先译文,缺失时回落到源文本(英文条目由页面标「原文」)
  function clFeatText(item, zh) {
    if (!item) return "";
    return (zh && zh[item.key]) || item.text || "";
  }

  // 各源原始对象(供渲染脚注)的取值视图。用取值器而非直接快照 window.*:
  // 「权威基准测试」页的 14 个仅展示榜与 codingplan 已改为按需注入(见 app.js 的 DATA_SRC),
  // 若在解析期就取 window.*,这些键会永远停在 undefined。
  var SRC_GLOBALS = {
    deepswe: "DEEPSWE", llm: "LLM2014", webdev: "ARENA_WEBDEV", arena_agent: "ARENA_AGENT", arenaofbias: "ARENAOFBIAS",
    tbench: "TBENCH", tbenchV3: "TBENCH_V3", tbenchV21: "TBENCH_V21", tbscience: "TBSCIENCE",
    osworld: "OSWORLD", lastexam: "LASTEXAM", lastexamV10: "LASTEXAM_V10", arcagi3: "ARCAGI3", benchcad: "BENCHCAD", benchcad21: "BENCHCAD21",
    apex: "APEX", hle: "HLE", hleDiamond: "HLE_DIAMOND", gpqa: "GPQA_DIAMOND",
    arcAgi2: "ARC_AGI_2", frontierMath: "FRONTIERMATH_V2", critpt: "CRITPT",
    nl2repo: "NL2REPO", programbench: "PROGRAMBENCH",
    cursorbench: "CURSORBENCH", frontiercode: "FRONTIERCODE", frontiercodeV11: "FRONTIERCODE_V11", frontiercode_aa: "FRONTIERCODE_AA", frontierswe: "FRONTIERSWE", automationbench: "AUTOMATIONBENCH", modeldial: "MODELDIAL",
    octathlon: "OCTATHLON",
    aa_coding_agents: "AACODING",
    vals_codemigration: "VALSCODEMIGRATION",
    vals_vibe_code: "VALSVIBECODE",
    vals_index: "VALSINDEX",
    vals_finance_agent: "VALSFINANCEAGENT",
    vals_finance_index: "VALSFINANCEINDEX",
    vals_emb: "VALSEMB",
    vals_tax_agent: "VALSTAXAGENT",
    posttrainbench: "POSTTRAINBENCH",
    frontiercs: "FRONTIERCS",
    designarena: "DESIGNARENA",
    frontierrsi: "FRONTIERRSI",
    cad_arena: "CADARENA",
    benchleader_supp: "BENCHLEADER_SUPP"
  };
  var srcView = {};
  Object.keys(SRC_GLOBALS).forEach(function (k) {
    Object.defineProperty(srcView, k, {
      enumerable: true,
      get: function () { return window[SRC_GLOBALS[k]]; }
    });
  });

  // ===== BenchLeader 全站补充(T3,只补主渠道缺失模型,不覆盖已有分数) =====
  // 数据由 scripts/sources/benchleader_supp.js 生成(window.BENCHLEADER_SUPP.boards[]);
  // 渲染前按 canonical 把主渠道没有的模型补进对应 window.* 数据对象,已有模型一律不动。
  function blCost(v) {
    if (v == null) return null;
    var s = String(v).replace(/[^0-9.]/g, "");
    if (!s || !/\d/.test(s)) return null;
    var n = Number(s);
    return isFinite(n) ? n : null;
  }
  function blDate(r) {
    var e = r.extras || {};
    return e.Published || e["Model released"] || null;
  }
  function blNameWithEffort(r) {
    return r.model + (r.effort ? " (" + r.effort + ")" : "");
  }
  var BL_TARGETS = {
    deepswe: { global: "DEEPSWE", nameField: "name", scoreField: "pass1",
      build: function (r) { return { name: r.model, effort: r.effort, pass1: r.score, ci: null, cost: null, outTok: null, steps: null }; } },
    frontiercode: { global: "FRONTIERCODE", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, effort: r.effort, harness: (r.extras && r.extras.Scaffold) || null, score: r.score, passRate: null, costUsd: null, tokens: null, steps: null, flaggedRate: null }; } },
    frontiercode_v11: { global: "FRONTIERCODE_V11", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, effort: r.effort, harness: (r.extras && r.extras.Scaffold) || null, score: r.score, passRate: null, costUsd: null, tokens: null, steps: null, flaggedRate: null }; } },
    cursorbench: { global: "CURSORBENCH", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, effort: r.effort, score: r.score, costUsd: null, tokens: null, steps: null, configs: r.configs || 1 }; } },
    frontierswe: { global: "FRONTIERSWE", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, harness: null, vendor: r.developer || "", score: r.score, best: null, worst: null, costUsd: null, durationS: null, costCaveat: null }; } },
    frontiercs: { global: "FRONTIERCS", nameField: "model", scoreField: "fci",
      build: function (r) { return { key: r.modelId || r.model, model: r.model, fci: r.score, fciLow: null, fciHigh: null, tasks: null, passRate: null, passCount: null, passTotal: null, harness: null, lab: r.developer || null }; } },
    designarena: { global: "DESIGNARENA", nameField: "model", scoreField: "elo",
      build: function (r) { return { modelId: r.modelId || "", model: blNameWithEffort(r), elo: r.score, winRate: null, battles: null, wins: null, losses: null, btStdErr: null, avgGenerationTimeMs: null }; } },
    vals_codemigration: { global: "VALSCODEMIGRATION", nameField: "model", scoreField: "accuracy",
      build: function (r) { return { id: r.modelId || r.model, model: r.model, accuracy: r.score, costPerTest: blCost(r.extras && r.extras["Cost per task"]), latencyS: null, harness: (r.extras && r.extras.Scaffold) || null, avgInputTokens: null, avgOutputTokens: null }; } },
    vals_vibe_code: { global: "VALSVIBECODE", nameField: "model", scoreField: "accuracy",
      build: function (r) { return { id: r.modelId || r.model, model: r.model, accuracy: r.score, costPerTest: blCost(r.extras && r.extras["Cost per task"]), latencyS: null, harness: (r.extras && r.extras.Scaffold) || null, avgInputTokens: null, avgOutputTokens: null }; } },
    vals_index: { global: "VALSINDEX", nameField: "model", scoreField: "accuracy",
      build: function (r) { return { id: r.modelId || r.model, model: r.model, accuracy: r.score, costPerTest: blCost(r.extras && r.extras["Cost per task"]), latencyS: null, harness: (r.extras && r.extras.Scaffold) || null, avgInputTokens: null, avgOutputTokens: null }; } },
    vals_finance_agent: { global: "VALSFINANCEAGENT", nameField: "model", scoreField: "accuracy",
      build: function (r) { return { id: r.modelId || r.model, model: r.model, accuracy: r.score, costPerTest: blCost(r.extras && r.extras["Cost per task"]), latencyS: null, harness: (r.extras && r.extras.Scaffold) || null, avgInputTokens: null, avgOutputTokens: null }; } },
    vals_finance_index: { global: "VALSFINANCEINDEX", nameField: "model", scoreField: "accuracy",
      build: function (r) { return { id: r.modelId || r.model, model: r.model, accuracy: r.score, costPerTest: blCost(r.extras && r.extras["Cost per task"]), latencyS: null, harness: (r.extras && r.extras.Scaffold) || null, avgInputTokens: null, avgOutputTokens: null }; } },
    vals_emb: { global: "VALSEMB", nameField: "model", scoreField: "accuracy",
      build: function (r) { return { id: r.modelId || r.model, model: r.model, accuracy: r.score, costPerTest: blCost(r.extras && r.extras["Cost per task"]), latencyS: null, harness: (r.extras && r.extras.Scaffold) || null, avgInputTokens: null, avgOutputTokens: null }; } },
    vals_tax_agent: { global: "VALSTAXAGENT", nameField: "model", scoreField: "accuracy",
      build: function (r) { return { id: r.modelId || r.model, model: r.model, accuracy: r.score, costPerTest: blCost(r.extras && r.extras["Cost per task"]), latencyS: null, harness: (r.extras && r.extras.Scaffold) || null, avgInputTokens: null, avgOutputTokens: null }; } },
    posttrainbench: { global: "POSTTRAINBENCH", nameField: "model", scoreField: "score",
      build: function (r) { return { key: r.modelId || r.model, model: r.model, score: r.score, perBase: null, baseline: false }; } },
    programbench: { global: "PROGRAMBENCH", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, effort: r.effort, agent: (r.extras && r.extras.Scaffold) || null, score: r.score }; } },
    hle_diamond: { global: "HLE_DIAMOND", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, org: r.developer || null, score: r.score, effort: r.effort, harness: null, context: null, license: null, overallScore: null, confidence: null, srcLabel: r.model, srcUrl: null, protocol: null, protocolNote: null }; } },
    gpqa_diamond: { global: "GPQA_DIAMOND", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, org: r.developer || null, score: r.score, license: null, protocol: null, overallScore: null, context: null }; } },
    arc_agi_2: { global: "ARC_AGI_2", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, org: r.developer || null, score: r.score, effort: r.effort, harness: null, context: null, license: null, confidence: null, srcLabel: r.model, srcUrl: null }; } },
    frontiermath_v2: { global: "FRONTIERMATH_V2", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, org: r.developer || null, score: r.score, effort: r.effort, harness: null, context: null, license: null, confidence: null, protocol: null, protocolNote: null }; } },
    critpt: { global: "CRITPT", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, org: r.developer || null, score: r.score, effort: r.effort, harness: null, context: null, license: null, confidence: null, protocol: null, protocolNote: null }; } },
    arcagi3: { global: "ARCAGI3", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, org: r.developer || null, score: r.score, license: null, effort: r.effort, date: blDate(r) }; } },
    lastexam: { global: "LASTEXAM", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, org: r.developer || null, score: r.score, pass: null, harness: (r.extras && r.extras.Scaffold) || null, effort: r.effort, tasks: null, costUsd: null, date: blDate(r), version: "v1.1" }; } },
    automationbench: { global: "AUTOMATIONBENCH", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, org: r.developer || null, score: r.score, license: null, effort: r.effort, date: blDate(r) }; } },
    tbench: { global: "TBENCH", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, agent: (r.extras && r.extras.Scaffold) || null, effort: r.effort, score: r.score, ci: null, date: blDate(r), tokens: null, cost: null, ver: (window.TBENCH && window.TBENCH.version) || "4.1" }; } },
    tbscience: { global: "TBSCIENCE", nameField: "model", scoreField: "score",
      build: function (r) { return { model: r.model, agent: (r.extras && r.extras.Scaffold) || null, score: r.score }; } },
    arena_webdev: { global: "ARENA_WEBDEV", nameField: "name", scoreField: "score",
      build: function (r) { return { name: blNameWithEffort(r), org: r.developer || "", score: r.score, ci: null, votes: null }; } },
    arena_agent: { global: "ARENA_AGENT", nameField: "name", scoreField: "score",
      build: function (r) { return { name: blNameWithEffort(r), org: r.developer || "", license: null, score: r.score, ci: null, observations: null, sessions: null, srcRank: null, category: "overall", date: blDate(r) }; } }
  };
  var BL_SUPP_APPLIED = false;
  function applyBenchLeaderSupp() {
    if (BL_SUPP_APPLIED) return;
    BL_SUPP_APPLIED = true;
    var supp = window.BENCHLEADER_SUPP;
    if (!supp || !supp.boards) return;
    supp.boards.forEach(function (board) {
      var spec = BL_TARGETS[board.target];
      if (!spec) return;
      var obj = window[spec.global];
      if (!obj) return;
      if (!obj.models) obj.models = [];
      var seen = {};
      obj.models.forEach(function (m) {
        var nm = m && m[spec.nameField];
        if (nm) seen[canon(nm).id] = 1;
      });
      var added = 0;
      (board.rows || []).forEach(function (r) {
        var c = canon(r.model);
        if (seen[c.id]) return;
        var rec = spec.build(r, c);
        rec.src = "benchleader";
        rec.rank = obj.models.length + 1;
        obj.models.push(rec);
        seen[c.id] = 1;
        added += 1;
      });
      if (added) {
        obj.models.sort(function (a, b) {
          return (Number(b[spec.scoreField]) || 0) - (Number(a[spec.scoreField]) || 0);
        });
        obj.models.forEach(function (m, i) { m.rank = i + 1; });
        obj.benchleaderSupp = (obj.benchleaderSupp || 0) + added;
      }
    });
  }

  // 暴露
  window.D = {
    MAX_GRADE: MAX_GRADE,
    // 把内部 0-4.0 等级分折算为 0-10 分制用于对外显示;null 原样返回
    to10: function (s) { return s == null ? null : s / MAX_GRADE * 10; },
    // 百分制折算:0-4.0 等级分 -> 0-100;null 原样返回
    to100: function (s) { return s == null ? null : s / MAX_GRADE * 100; },
    parseCell: parseCell,
    canon: canon,
    vendorColor: vendorColor,
    deepSwe: deepSwe,
    deepSweVersionCounts: deepSweVersionCounts,
    webdev: webdev,
    arenaAgent: arenaAgent,
    arenaofbias: arenaofbias,
    llmMonth: llmMonth,
    llmMonths: llmMonths,
    llmAllTime: llmAllTime,
    tbench: tbench,
    tbenchAll: tbenchAll,
    tbenchByVersion: tbenchByVersion,
    tbScience: tbScience,
    osworld: osworld,
    lastExam: lastExam,
    arcagi3: arcagi3,
    benchcad: benchcad,
    benchcad21: benchcad21,
    apex: apex,
    hleDiamond: hleDiamond,
    gpqaDiamond: gpqaDiamond,
    arcAgi2: arcAgi2,
    frontierMath: frontierMath,
    critpt: critpt,
    nl2repo: nl2repo,
    programbench: programbench,
    cursorbench: cursorbench,
    cursorbenchConfigs: cursorbenchConfigs,
    frontiercode: frontiercode, frontiercodeBoard: frontiercodeBoard,
    frontierCodeAA: frontierCodeAA, frontierCodeAAConfigs: frontierCodeAAConfigs,
    frontierSWE: frontierSWE,
    automationbench: automationbench,
    modeldial: modeldial,
    modeldialConfigs: modeldialConfigs,
    octathlon: octathlon,
    aaCodingAgents: aaCodingAgents,
    valscodemigration: valscodemigration,
    valsVibeCode: valsVibeCode,
    valsIndex: valsIndex,
    valsFinanceAgent: valsFinanceAgent,
    valsFinanceIndex: valsFinanceIndex,
    valsEmb: valsEmb,
    valsTaxAgent: valsTaxAgent,
    posttrainBench: posttrainBench,
    frontierCS: frontierCS,
    designArena: designArena,
    frontierRSI: frontierRSI,
    cadArena: cadArena,
    applyBenchLeaderSupp: applyBenchLeaderSupp,
    // codingplan.fyi 推荐分组快照(「套餐对比」页;文件缺失/加载失败时返回 null)
    codingplan: function () { return window.CODINGPLAN || null; },
    // ModelDial 订阅额度目录(平台 + 实测额度;按需注入,缺失时返回 null)
    modeldialSubs: function () { return window.MODELDIAL_SUBS || null; },
    // 模型 API 标价快照(主源 codingplan.fyi,排名模型缺价由 models.dev 补齐;
    // 总览矩阵「性价比」列;文件缺失/加载失败时返回 null)
    pricing: function () { return window.PRICING || null; },
    // 订阅折算成本表(canon id -> ¥/M;来自 data/modeldial-subs.js)
    subsCost: subsCost,
    // Agent 工具更新日志(「Agent工具更新日志」页;无数据文件时返回 null)
    changelog: changelog,
    changelogMonthly: changelogMonthly,
    clFeatText: clFeatText,
    unified: unified,
    hitCount: hitCount,
    benchSummary: benchSummary,
    // "7 天内新上榜"判定
    isNewRaw: isNewRaw,
    isNewAny: isNewAny,
    seenRef: function () { return window.SEEN || { since: null, updated: null, entries: null }; },
    // 各源原始对象(供渲染脚注)
    src: srcView
  };
})();
