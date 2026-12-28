// 英文站翻译字典(由 js/i18n.js 在渲染后应用到 <html lang="en"> 页面)
// 维护方式:
//   dict  —— 纯文本或单个属性值,key 为中文原文(空白折叠后)精确匹配;新增中文文案后在此补译
//   rules —— 带变量的模板文案,按声明顺序取第一条匹配;替换串里的 $1..$9 对应捕获组
//   html  —— 含内联标签的整块文案(少数语序必须整体重排时使用),key 为整块 textContent
// 数字容错:dict 里 key 含数字(日期/价格/条数)时会自动按数字位模糊匹配,译文按顺序复用当前数字,
//   所以快照刷新后不必逐日改字典;但译文里的数字出现顺序必须与原文一致。
// 未收录的中文会原样保留(英文页可能出现中文),补译后刷新即可。
(function () {
  "use strict";

  function boardName(s) {
    return s === "亿模亿样" ? "Arena of Bias" : s;
  }

  var CONFIG = {
    "最高（工具）": "highest (with tools)",
    "最高（无工具）": "highest (no tools)",
    "思考模式（工具）": "thinking (with tools)",
    "思考模式（无工具）": "thinking (no tools)",
    "思考模式 High（工具）": "thinking High (with tools)",
    "思考模式 High（无工具）": "thinking High (no tools)",
    "思考模式 Low（无工具）": "thinking Low (no tools)",
    "思考模式 Medium（无工具）": "thinking Medium (no tools)",
    "极高强度思考（工具）": "extra-high thinking (with tools)",
    "极高强度思考（无工具）": "extra-high thinking (no tools)",
    "深度思考模式（工具）": "deep-thinking mode (with tools)",
    "深度思考模式（无工具）": "deep-thinking mode (no tools)",
    "思考档位未公开（工具）": "effort undisclosed (with tools)",
    "思考档位未公开（无工具）": "effort undisclosed (no tools)"
  };

  function fmtTokens(n) {
    var v = parseFloat(String(n).replace(/,/g, "")) * 1e8;
    var unit = v >= 1e9 ? [1e9, "B"] : v >= 1e6 ? [1e6, "M"] : [1e3, "K"];
    var x = Math.round(v / unit[0] * 10) / 10;
    return x + unit[1] + " tokens";
  }

  // 推理强度取值:多数是 Max/High 这类英文枚举,数据里也有「开启」这种中文值
  function effortLabel(s) {
    return CONFIG[s] || DICT_ALIAS[s] || s;
  }
  var DICT_ALIAS = { "开启": "On", "关闭": "Off" };

  // Terminal-Bench 三版说明里的任务口径片段(含标点,整体替换避免半句残留)
  var TASK_PHRASES = [
    ["校准资源并移除饱和任务", "resources calibrated and saturated tasks removed"],
    ["含更长周期/多容器/GPU 环境", "including longer-horizon, multi-container and GPU environments"],
    ["当前主站 agent×model 榜单", "the current main-site agent×model board"],
    ["snorkel.ai 权威镜像", "snorkel.ai's authoritative mirror"],
    ["每日自动抓取(agent×model)", "collected daily (agent×model)"],
    ["datalearner 厂商官方发布成绩为主源", "datalearner's vendor-published scores are the primary source"],
    ["llm-stats 归一化自报分为补充", "llm-stats normalised self-reports supplement them"]
  ];
  function taskPhrase(s) {
    for (var i = 0; i < TASK_PHRASES.length; i++) {
      s = s.split(TASK_PHRASES[i][0]).join(TASK_PHRASES[i][1]);
    }
    return s;
  }

  var RULES = [
    // ===== 页头快照 =====
    ["^快照数据 · (.+) · 刷新于 (.+)\\(北京时间\\) · 距今 (.+)$", "Snapshot · $1 · refreshed $2 (Beijing time) · $3 old"],
    ["^快照数据 · (.+) · 刷新于 (.+)\\(北京时间\\)$", "Snapshot · $1 · refreshed $2 (Beijing time)"],

    // ===== 总览矩阵提示 =====
    ["^综合分 ([\\d.]+)\\(榜内相对分:50 = 全池中位,每 15 分 = 1 个榜内稳健标准差;不可跨日直接比较\\)$",
      "Composite $1 (board-relative: 50 = median of the pool, 15 points = 1 robust SD within the board; not comparable across days)"],
    ["^综合排名前 30 中性价比指数最高:综合分 ([\\d.]+) ÷ ¥([\\d.]+)/M = ([\\d.]+)$",
      "Best value in the top 30: composite $1 ÷ ¥$2/M = $3"],
    ["^源站快照止于 (\\d{4}-\\d{2}-\\d{2})，该模型尚未上榜$",
      "Source snapshot ends $1; this model is not listed yet"],

    // ===== 总览:矩阵行数提示(app.js 拼装,数字随筛选变化) =====
    ["^当前显示排名前 (\\d+) 的模型,以及 (\\d+) 个跻身前 30 区间的「参考」模型\\(命中 (\\d+) 榜,不计算综合分、不排名\\)。\\s*其余参考模型与命中 2 榜的模型,勾选「显示全部模型」查看;仅命中 1 榜的模型可用搜索查找。(?:\\s*当前高亮 (\\d+) 个国产模型。)?\\s*Terminal-Bench 三版合并计分;ModelDial、AI 十项全能 为第三方实测;Agent Arena 为 LMArena 真实智能体会话净提升;HLE-Diamond 计入综合分与命中数;亿模亿样仅独立展示,不计分;其余权威基准仅参考。\\s*订阅成本仅计入月费 ≥ ¥50 的套餐,数据合并套餐对比页的 codingplan 与 ModelDial;Google 优先 Google/Antigravity,Claude 优先官方订阅,千问优先 Qoder/阿里云,腾讯优先 WorkBuddy/腾讯云,zAI 优先智谱/GLM,xAI 优先 Grok/X Subscription;DeepSeek 优先官方价折扣前三平台,Meta 优先高额度平台。$",
      function (m, ranked, ref, refHits, dom) {
        return "Showing the top " + ranked + " models plus " + ref + " “reference” " +
          (ref === "1" ? "model" : "models") + " inside the top-30 band (" + refHits + " boards, no composite, unranked). " +
          "Other reference models and models covering 2 boards are behind “Show all models”; 1-board models are search-only. " +
          (dom ? dom + " Chinese models highlighted. " : "") +
          "Terminal-Bench 4.0/3.0/2.1 score as one board; ModelDial and AI Decathlon are third-party tests; " +
          "Agent Arena is net gain on LMArena real agent sessions; HLE-Diamond counts toward the composite and coverage. " +
          "Arena of Bias is reference-only and no longer scores. Subscription costs include only plans priced at ¥50/month or more, merging codingplan and ModelDial, with vendor-preferred platforms for Google, Claude, Qwen, Tencent, zAI and xAI; DeepSeek prefers the three lowest-discount platforms; Meta prefers the highest-quota platforms.";
      }],
    ["^当前显示全部 (\\d+) 个命中≥2榜的模型:排名 (\\d+) · 参考 (\\d+)。\\s*命中 ≤(\\d+) 榜的模型不计算综合分、不参与排名;仅命中 1 榜的模型不在此视图,可用搜索查找。(?:\\s*当前高亮 (\\d+) 个国产模型。)?\\s*Terminal-Bench 三版合并计分;ModelDial、AI 十项全能 为第三方实测;Agent Arena 为 LMArena 真实智能体会话净提升;HLE-Diamond 计入综合分与命中数;亿模亿样仅独立展示,不计分;其余权威基准仅参考。\\s*订阅成本仅计入月费 ≥ ¥50 的套餐,数据合并套餐对比页的 codingplan 与 ModelDial;Google 优先 Google/Antigravity,Claude 优先官方订阅,千问优先 Qoder/阿里云,腾讯优先 WorkBuddy/腾讯云,zAI 优先智谱/GLM,xAI 优先 Grok/X Subscription;DeepSeek 优先官方价折扣前三平台,Meta 优先高额度平台。$",
      function (m, total, ranked, ref, refFloor, dom) {
        return "Showing all " + total + " models covering at least 2 boards: ranked " + ranked + " · reference " + ref + ". " +
          "Models covering ≤" + refFloor + " boards get no composite and no rank; 1-board models are search-only. " +
          (dom ? dom + " Chinese models highlighted. " : "") +
          "Terminal-Bench 4.0/3.0/2.1 score as one board; ModelDial and AI Decathlon are third-party tests; " +
          "Agent Arena is net gain on LMArena real agent sessions; HLE-Diamond counts toward the composite and coverage. " +
          "Arena of Bias is reference-only and no longer scores. Subscription costs include only plans priced at ¥50/month or more, merging codingplan and ModelDial, with vendor-preferred platforms for Google, Claude, Qwen, Tencent, zAI and xAI; DeepSeek prefers the three lowest-discount platforms; Meta prefers the highest-quota platforms.";
      }],
    ["^搜索「(.+?)」在全部 ([\\d,]+) 个有成绩的模型中命中 ([\\d,]+) 个(?::排名 ([\\d,]+) · 参考 ([\\d,]+) · 单榜 ([\\d,]+)。|。)\\s*搜索不套用默认视图的前 30 / 参考区间截断,含「参考」与「仅单榜」行;清空搜索框或按 Esc 返回当前视图。(?:\\s*当前高亮 (\\d+) 个国产模型。)?(?:\\s*Terminal-Bench 三版合并计分;ModelDial、AI 十项全能 为第三方实测;Agent Arena 为 LMArena 真实智能体会话净提升;HLE-Diamond 计入综合分与命中数;亿模亿样仅独立展示,不计分;其余权威基准仅参考。\\s*订阅成本仅计入月费 ≥ ¥50 的套餐,数据合并套餐对比页的 codingplan 与 ModelDial;Google 优先 Google/Antigravity,Claude 优先官方订阅,千问优先 Qoder/阿里云,腾讯优先 WorkBuddy/腾讯云,zAI 优先智谱/GLM,xAI 优先 Grok/X Subscription;DeepSeek 优先官方价折扣前三平台,Meta 优先高额度平台。)?$",
      function (m, query, total, hits, ranked, ref, single, dom) {
        return "“" + query + "” matches " + hits + " of " + total + " scoring models" +
          (ranked ? ": ranked " + ranked + " · reference " + ref + " · single-board " + single + "." : ".") +
          " Search ignores the default top-30 / reference band cut and includes “reference” and “single-board” rows; clear the box or press Esc to return.";
      }],

    // ===== 总览:第三方口径 =====
    ["^命中 ≥(\\d+) 榜计分 · 第三方口径$", "Composite (≥$1 third-party groups)"],

    // ===== ModelDial 配置提示 =====
    ["^后端 ([\\d.]+) · 前端 ([\\d.]+) · 自主交付 ([\\d.]+)(?: · 审美 ([\\d.]+))?(?: · 可维护 ([\\d.]+))?(?: · 旧三轴 ([\\d.]+))?(?: · 强度 (\\S+))?(?: · 耗时 (.+?))?(?: · 费用 (\\$[\\d.]+)\\(综合口径\\))?(?: · (\\d+) 个配置取最高)?(?: · (外部产品评测\\(源站标为非 API 排名\\)))?$",
      function (m, be, fe, kn, ae, mt, ta, eff, lat, cost, cfgs, ext) {
        var out = "Backend " + be + " · Frontend " + fe + " · Autonomous delivery " + kn;
        if (ae) out += " · Aesthetic " + ae;
        if (mt) out += " · Maintainability " + mt;
        if (ta) out += " · legacy 3-axis " + ta;
        if (eff) out += " · effort " + effortLabel(eff);
        if (lat) out += " · latency " + lat;
        if (cost) out += " · cost " + cost + " (five-axis)";
        if (cfgs) out += " · best of " + cfgs + " configs";
        if (ext) out += " · external product evaluation (not in API ranking)";
        return out;
      }],

    // ===== 榜内名次 =====
    ["^(.+?) 榜内名次 #(\\d+) / 共 ([\\d,]+) 条上榜记录$", function (m, b, r, n) {
      return boardName(b) + " rank #" + r + " of " + n + " entries";
    }],
    ["^官方 #(\\d+) · ([\\d,]+) 场独立会话 · ([\\d,]+) 次信号观测 · (.+?) · 净提升相对 Arena 基线,可为负;同一模型取最高分档$",
      "Official #$1 · $2 independent sessions · $3 signal observations · $4 · net gain vs the Arena baseline, may be negative; highest config per model"],
    ["^官方 #(\\d+) · ([\\d,]+) 场独立会话 · (.+?) · 净提升相对 Arena 基线,可为负;同一模型取最高分档$",
      "Official #$1 · $2 independent sessions · $3 · net gain vs the Arena baseline, may be negative; highest config per model"],
    ["^排名 #(\\d+) · 强度 (\\S+) · ([\\d,]+) 场有效比较 · 胜率 ([\\d.]+)% · (\\d+) 个档位取最高( · 源站标「暂定」\\(有效比较 < 30 次\\))?$",
      function (m, rank, eff, cmp, win, cfg, prov) {
        return "Rank #" + rank + " · effort " + effortLabel(eff) + " · " + cmp + " comparisons · " + win +
          "% win rate · best of " + cfg + " configs" +
          (prov ? " · marked provisional on source (< 30 comparisons)" : "");
      }],
    ["^排名 #(\\d+) · ([\\d,]+) 场有效比较 · 胜率 ([\\d.]+)% · (\\d+) 个档位取最高( · 源站标「暂定」\\(有效比较 < 30 次\\))?$",
      function (m, rank, cmp, win, cfg, prov) {
        return "Rank #" + rank + " · " + cmp + " comparisons · " + win + "% win rate · best of " + cfg + " configs" +
          (prov ? " · marked provisional on source (< 30 comparisons)" : "");
      }],
    ["^harness OpenHands · 成本 (\\$[\\d.]+)/测试 · 耗时 (.+?)/测试$",
      "OpenHands harness · $1/test · $2/test"],
    ["^HLE 前沿知识广度 · 无工具闭卷口径 · 计入综合分\\(十一组等权,权重 ([\\d.]+)%\\)与命中数(?: · 源站排名 #(\\d+))?$",
      function (m, pct, rank) { return "HLE frontier knowledge breadth · closed-book without tools · counted in the composite (equal weight, " + pct + "%) and coverage" + (rank ? " · source rank #" + rank : ""); }],

    // ===== 版本徽标 / 时间 =====
    ["^榜单版本 (v[\\d.]+)$", "Board version $1"],
    ["^(v[\\d.]+) · (.+)$", function (m, v, cfg) {
      return v + " · " + (CONFIG[cfg] || cfg);
    }],
    ["^更新 (\\d{4}-\\d{2}-\\d{2})$", "Updated $1"],
    ["^源站更新 ([\\d.]+) · 本站抓取 ([\\d\\- :]+)$", "Source updated $1 · fetched $2"],
    ["^源站发布 ([\\d\\-]+) · 本站抓取 ([\\d\\- :]+)( · 批次 (\\S+))?$",
      function (m, pub, fetched, junk, batch) {
        return "Source published " + pub + " · fetched " + fetched + (batch ? " · batch " + batch : "");
      }],
    ["^源站发布 ([\\d\\-]+) · 本站抓取 ([\\d\\- :]+) · 收录 ([\\d,]+) 个模型 · ([\\d,]+) 条配置 · ([\\d,]+) 次有效比较$",
      "Source published $1 · fetched $2 · $3 models · $4 configs · $5 valid comparisons"],
    ["^源站发布 ([\\d\\-]+) · 本站抓取 ([\\d\\- :]+) · 收录 ([\\d,]+) 个模型 / ([\\d,]+) 条实测配置$",
      "Source published $1 · fetched $2 · $3 models / $4 tested configs"],
    ["^源站发布 ([\\d\\-]+) · 本站抓取 ([\\d\\- :]+) · 收录 ([\\d,]+) 个模型$",
      "Source published $1 · fetched $2 · $3 models"],
    ["^源站 ([\\d.]+) · 本站抓取 ([\\d\\- :]+) · 美元按汇率 6.8 折算人民币$",
      "Source $1 · fetched $2 · USD converted to CNY at 6.8"],
    ["^源站 (.*?) · 本站抓取 (.*?) · 美元按汇率 ([\\d.]+) 折算人民币 · ModelDial 源站 (.*)$",
      "Source $1 · fetched $2 · USD→CNY at $3 · ModelDial source $4"],

    // ===== 价格 / 用量 =====
    ["^¥([\\d,.]+) / 月$", "¥$1 / mo"],
    ["^¥([\\d,.]+) / 亿$", "¥$1 / 100M"],
    ["^([\\d.]+) 折$", function (m, n) {
      return (Number(n) * 10).toLocaleString("en-US", { maximumFractionDigits: 2 }) + "% of official";
    }],
    ["^([\\d,.]+)亿$", function (m, n) { return fmtTokens(n); }],
    // ===== 全部套餐视图(动态数字) =====
    // ===== 套餐比价筛选面板(动态数字) =====
    ["^共 (\\d+) 个套餐 · 每月 ([\\d.]+)亿 · 缓存 (\\d+%)(?: · (.+))?$", function (m, n, use, cache, brand) {
      return n + " plans · " + fmtTokens(use) + "/mo · cache " + cache + (brand ? " · " + brand : "");
    }],
    ["^共 (\\d+) 个套餐 · (\\d+) 个平台 · 每月 ([\\d.]+)亿 · 月均额度(?: · (.+))?$", function (m, n, p, use, extra) {
      return n + " plans · " + p + " platforms · " + fmtTokens(use) + "/mo · monthly average" + (extra ? " · " + extra : "");
    }],
    ["^够每月 ([\\d.]+)亿里最便宜$", function (m, use) { return "Cheapest covering " + fmtTokens(use) + "/mo"; }],
    ["^够每月 ([\\d.]+)亿$", function (m, use) { return "Covers " + fmtTokens(use) + "/mo"; }],
    ["^不够每月 ([\\d.]+)亿$", function (m, use) { return "Below " + fmtTokens(use) + "/mo"; }],
    ["^每月 ([\\d.]+)亿$", function (m, use) { return "Monthly " + fmtTokens(use); }],
    ["^缓存 (\\d+%)$", "Cache $1"],
    ["^共 (\\d+) 个套餐$", "$1 plans"],
    ["^(\\d+) 个平台$", "$1 platforms"],
    ["^≤¥([\\d,.]+)/月$", "≤¥$1/mo"],
    ["^展开全部 (\\d+) 个品牌$", "Show all $1 brands"],
    ["^展开全部 (\\d+) 个平台$", "Show all $1 platforms"],
    ["^(\\d+) 个套餐$", function (m, n) { return n + (n === "1" ? " plan" : " plans"); }],
    ["^(\\d+) 条相关档位$", function (m, n) { return n + (n === "1" ? " matching row" : " matching rows"); }],
    ["^(\\d+) 条档位$", function (m, n) { return n + (n === "1" ? " row" : " rows"); }],
    ["^共 (\\d+) 个套餐 · 缓存占比 (.+)$", "$1 plans · cache share $2"],
    ["^展开另外 (\\d+) 个模型$", "Show $1 more models"],
    ["^最低 ¥([\\d,.]+) / 亿 · 最高 ([\\d,.]+)亿$", function (m, u, q) {
      return "Lowest ¥" + u + " / 100M · highest " + fmtTokens(q);
    }],
    ["^单价 — · 最高 ([\\d,.]+)亿$", function (m, q) { return "Unit — · highest " + fmtTokens(q); }],
    ["^最低 ¥([\\d,.]+) / 亿 · 最高 (.+)$", "Lowest ¥$1 / 100M · highest $2"],
    ["^最低 ¥([\\d,.]+) / 亿 · 额度 —$", "Lowest ¥$1 / 100M · quota —"],
    ["^单价 — · 最高 (.+)$", "Unit — · highest $1"],
    ["^单价 — · 额度 —$", "Unit — · quota —"],

    // ===== 取值提示(总览矩阵 / 各榜明细) =====
    ["^性价比 ([\\d.]+) = 综合分 ([\\d.]+) ÷ ¥([\\d.]+)/M · 输入 ¥([\\d.]+) / 缓存输入 ¥([\\d.]+) / 输出 ¥([\\d.]+)\\(¥/百万 token\\)· 综合成本 = 95% 缓存输入 \\+ 4\\.5% 未缓存输入 \\+ 0\\.5% 输出\\(按 1M token 实际编程比例折算\\);单价来源 (.+)$",
      "Value $1 = composite $2 ÷ ¥$3/M · input ¥$4 / cached input ¥$5 / output ¥$6 (¥ per 1M tokens) · blended cost = 95% cached input + 4.5% uncached input + 0.5% output (1M-token coding mix); prices from $7"],
    ["^Laravel ([\\d.]+) · React-TS ([\\d.]+) · Bug Finding ([\\d.]+) · Edge-case ([\\d.]+) · harness (.+?)(?: · 档位 (\\S+))? · 耗时 (.+?)/prompt(?: · 费用 (\\$[\\d.]+)/prompt)? · (\\d+) 个配置取最高$",
      function (m, lar, rts, bug, edge, harness, effort, latency, cost, cfgs) {
        return "Laravel " + lar + " · React-TS " + rts + " · Bug Finding " + bug + " · Edge-case " + edge +
          " · harness " + harness + (effort ? " · effort " + effortLabel(effort) : "") +
          " · latency " + latency + "/prompt" +
          (cost ? " · cost " + cost + "/prompt" : "") + " · best of " + cfgs + " configs";
      }],
    ["^(.+) · 月度 (\\d{4}-\\d{2})$", "$1 · month $2"],

    // ===== 条数 =====
    ["^共 ([\\d,]+) 条$", "$1 entries"],
    ["^([\\d,]+) 条$", "$1 entries"],
    ["^([\\d,]+) 节$", "$1 sections"],
    ["^([\\d,]+) 节 · (\\d+) 组$", "$1 sections · $2 groups"],
    ["^共 ([\\d,]+) 条 config\\(模型 × 推理强度(?:;不含 Bot)?\\)$", "$1 configs (model × effort; excludes bots)"],
    ["^共 ([\\d,]+) 条实测配置\\(模型 × 推理档位 × harness\\)$", "$1 tested configs (model × effort × harness)"],

    // ===== 总览矩阵:单元格悬浮提示(app.js 拼装,字段按是否缺测增减) =====
    ["^(Laravel .+?) · harness (.+?) · (?:档位 (\\S+) · )?耗时 (.+?)/prompt · 费用 (.+?)/prompt · (\\d+) 个配置取最高$",
      function (m, axes, harness, effort, lat, cost, cfgs) {
        return axes + " · harness " + harness + (effort ? " · effort " + effort : "") +
          " · latency " + lat + "/prompt · cost " + cost + "/prompt · best of " + cfgs + " configs";
      }],
    ["^harness (.+?) · 成本 (.+?)/测试 · 耗时 (.+?)/测试$",
      "OpenHands harness · cost $1/test · latency $2/test"],
    ["^仅命中一榜:不计算综合分、不计排名,仅在搜索时展示;「显示全部模型」不展开单榜模型$",
      "Single board only: no composite, no rank, shown only in search; “Show all models” does not expand single-board models"],

    // ===== 套餐页「包含」清单(模型名保留原文,顿号改逗号) =====
    ["^包含：(.+)$", function (m, list) {
      return "Includes: " + list.replace(/、/g, ", ");
    }],
    // 图表轴名带参数(总分上限随题数变化)
    ["^总分\\(0-(\\d+)\\)$", "Total (0-$1)"],
    ["^仅显示命中≥2榜的 (\\d+)/(\\d+) 个模型\\(勾选「显示全部模型」可展开\\)。$",
      "Showing only the $1/$2 models covering ≥2 boards (tick “Show all models” to expand)."],
    // 引用弹窗元信息
    ["^数据快照 ([\\d\\-]+) · 数值随每日刷新变化,引用请保留快照日期。$",
      "Snapshot $1 · values change with the daily refresh; keep the snapshot date when citing."],
    ["^数据快照 ([\\d\\-]+) · (\\d{4}-\\d{2}-\\d{2})$", "Snapshot $1 · $2"],

    // ===== 权威基准页:页头说明与动态快照时间 =====
    ["^各基准由本站自动抓取合并\\(计划每 2 小时一次,GitHub 定时任务在高峰期可能延迟\\),当前快照刷新于 ([\\d\\- :]+)\\(北京时间\\)(?:,距今 (.+))?;$",
      function (m, at, age) {
        return "Each benchmark is collected and merged automatically (every 2 hours planned; GitHub scheduled runs may be delayed at peak hours); the current snapshot was refreshed at " + at + " (Beijing time)" + (age ? ", " + age + " ago" : "") + ";";
      }],
    // 旧格式兼容:抓取端尚未写入「距今」时的句子
    ["^各基准由本站每天 4 次自动抓取合并,当前快照刷新于 ([\\d\\- :]+)\\(北京时间\\);$",
      "Each benchmark is collected and merged automatically 4 times a day; the current snapshot was refreshed at $1 (Beijing time);"],
    ["^Terminal-Bench ([\\d.]+) 解决率排行\\(agent×model Top 25\\)$",
      "Terminal-Bench $1 solve rate (agent×model, top 25)"],

    // ===== 权威基准页:各榜 source-note(URL / 日期 / 条数随抓取变化) =====
    ["^(.+?) 主渠道:(https?://\\S+?)\\(官方实测榜 T1\\)· 补充:datalearner\\(厂商官方发布 T2,只补缺\\)· Qwen 官方博客/模型卡\\(T2 厂商发布,仅补缺,effort 未标注·协议不可比·仅供参考\\) · v1\\.1 更新 ([\\d\\-]+) · v1\\.0 历史快照\\(([\\d\\-]+)\\) · 共 (\\d+) 个模型\\(v1\\.1: (\\d+) / v1\\.0 独有: (\\d+)\\)(?: · v1\\.1 (\\d+) 任务 / (\\d+) 仓库)?。.*本榜属「榜单基准」组,计入总览综合分\\(十一组等权 ([\\d.]+)%\\)与命中数。$",
      function (m, desc, url, upd, hist, total, v11, v10, tasks, repos, w) {
        return "Evaluates frontier coding agents on original, long-horizon software engineering tasks (uncontaminated, 91 repositories, 5 languages). Primary channel: " + url + " (official measured board, T1) · supplements: datalearner (vendor release, T2, gaps only) · Qwen official blog / model card (T2 vendor release, gaps only; effort unlabelled, protocol not comparable, reference only) · v1.1 updated " + upd + " · v1.0 historical snapshot (" + hist + ") · " + total + " models (v1.1: " + v11 + " / v1.0 only: " + v10 + ")" + (tasks ? " · v1.1 " + tasks + " tasks / " + repos + " repositories" : "") + ". Channel priority: official measured board > vendor release (paper / release page) > third-party aggregators and mirrors; lower tiers only fill missing models and fields and never override higher-tier scores. This board belongs to the “Leaderboard benchmarks” group and counts toward the overview composite (weight " + w + "%) and coverage.";
      }],
    ["^来源:(https?://\\S+?) · 更新 ([\\d\\-]+) · (\\d+) 个任务(.*),得分越高越好。.*十一组等权 ([\\d.]+)%\\)与命中数,优先以最高版本为代表\\(4\\.0>3\\.0>2\\.1\\);其中 2\\.1 为厂商发布/归一化自报分口径,与 4\\.0/3\\.0 的官方 agent×model 解决率不同。$",
      function (m, url, upd, tasks, detail, w) {
        return "Source: " + url + " · updated " + upd + " · " + tasks + " tasks" + taskPhrase(detail) +
          "; higher is better. The three versions merge into one benchmark group that counts toward the overview composite (in the “Leaderboard benchmarks” group, weight " + w + "%) and coverage, represented by the highest version (4.0 > 3.0 > 2.1); 2.1 uses vendor-published / normalised self-reported scores, unlike the official agent×model solve rates of 4.0 and 3.0.";
      }],
    ["^来源:(https?://\\S+?)\\(官方:(https?://\\S+?)\\) · 版本 ([\\d.]+) · 更新 ([\\d\\-]+) · (\\d+) 个来自真实科研流程的任务\\(每任务 (\\d+) 次独立试验\\),解决率越高越好。.*本榜仅展示,不计入综合分。$",
      function (m, url, official, ver, upd, tasks, trials) {
        return "Source: " + url + " (official: " + official + ") · version " + ver + " · updated " + upd + " · " + tasks + " tasks drawn from real research workflows (" + trials + " independent trials each); higher solve rate is better. Channel priority: official measured board > vendor release (paper / release page) > third-party aggregators and mirrors; lower tiers only fill missing models and fields and never override higher-tier scores (primary source: the Harbor Hub official board, T1; the explainx blog mirror is a T3 fallback; vendor self-reported T2 scores and the AI Release Tracker T3 aggregation only fill models missing from the official board). Shown for reference only, not counted in the composite.";
      }],
    ["^主渠道:datalearner\\(厂商官方发布 partial 口径\\)· 补充:(https?://\\S+?)\\(官方:(https?://\\S+?),系统级条目仅追加\\) · 更新 ([\\d\\-]+) · (\\d+) 个长时程桌面工作流\\(人类中位耗时约 ([\\d.]+) 小时\\),部分得分\\(检查点达成比例\\)越高越好;二进制完成率极低,故按部分得分排序。.*本榜仅展示,不计入综合分。$",
      function (m, url, official, upd, flows, hours) {
        return "Primary channel: datalearner (vendor release, partial credit) · supplement: " + url + " (official: " + official + "; system-level entries are appended only) · updated " + upd + " · " + flows + " long-horizon desktop workflows (human median about " + hours + " hours); higher partial score (share of checkpoints met) is better, and since binary completion rates are extremely low the board is sorted by partial score. Channel priority: official measured board > vendor release (paper / release page) > third-party aggregators and mirrors; lower tiers only fill missing models and fields and never override higher-tier scores. Shown for reference only, not counted in the composite.";
      }],
    ["^来源:(https?://\\S+?) · 版本 (v1\\.1) · 更新 ([\\d\\-]+) · 122 个公开任务\\(55 细分行业 / 13 行业组\\);.*共 (\\d+) 个模型。.*本榜仅展示,不计入综合分与命中数。$",
      function (m, url, ver, upd, n) {
        return "Source: " + url + " (official API, T1) · version " + ver + " · updated " + upd + " · 122 public tasks (55 sub-industries / 13 industry groups); official API T1 + datalearner v1.1 T2 + llm-stats T3 (gaps only); best configuration per model; mean score (0–100) and perfect-pass rate are reported separately (datalearner rows publish mean score only); Fable 5.2 uses 113 tasks (9 downgraded tasks excluded), all others 122; the official slug qwen-4 is the same model as datalearner's Qwen4-Max (identical pass rate 46.7 / mean score 74.4) and has been merged into one row · " + n + " models. Channel priority: official measured board > vendor release (paper / release page) > third-party aggregators and mirrors; lower tiers only fill missing models and fields and never override higher-tier scores. Shown for reference only, not counted in the composite or coverage.";
      }],
    ["^来源:(https?://\\S+?) · 版本 (v1\\.0) · 更新 ([\\d\\-]+) · 152 个任务历史榜\\(厂商官方发布口径\\);.*共 (\\d+) 个模型。.*本榜仅展示,不计入综合分与命中数。$",
      function (m, url, ver, upd, n) {
        return "Source: " + url + " · version " + ver + " · updated " + upd + " · 152-task historical board (vendor-published scores); the task set differs from v1.1 (122 tasks), so scores are not directly comparable; datalearner rows publish mean score only · " + n + " models. Shown for reference only, not counted in the composite or coverage.";
      }],
    ["^主渠道:datalearner\\(厂商官方发布\\)· 补充:(https?://\\S+?)\\(官方:(https?://\\S+?),原始 HTML 只服务端渲染 Top 10、主榜另用私有 held-out 集,故官方页仅作来源链接\\)· benchlm\\.ai 镜像 · 更新 ([\\d\\-]+) · (\\d+) 个公开任务 / (\\d+) 个模拟 SaaS 工具 / (\\d+) 个业务域\\(([^)]+)\\):.*?本榜仅展示,不计入综合分。$",
      function (m, url, official, upd, tasks, tools, domains, doms) {
        return "Primary channel: datalearner (vendor release) · supplement: " + url + " (official: " + official + "; the raw HTML only server-renders the top 10 and the main board uses a private held-out set, so the official page serves as a source link only) · benchlm.ai mirror · updated " + upd + " · " + tasks + " public tasks / " + tools + " simulated SaaS tools / " + domains + " business domains (Sales / Marketing / Operations / Support / Finance / HR): a real operations request is handed to the agent and a deterministic assertion checks the final environment state (no reading of reply text, no LLM-as-judge); the primary metric task_completed_correctly is the strict all-pass rate, higher is better (scores run low, mainly because agents claim completion while the environment state is wrong). Note: datalearner transcript rows without provenance (evidence missing sourceUrl) enter at the lowest tier — they only fill missing models and never override sourced data (flagged with a row-level “no source” badge), so conflicting values cannot beat llm-stats·benchlm. Channel priority: official measured board > vendor release (paper / release page) > third-party aggregators and mirrors; lower tiers only fill missing models and fields and never override higher-tier scores. Shown for reference only, not counted in the composite.";
      }],
    ["^主渠道:datalearner\\(厂商官方发布,Standard harness 口径\\)· 补充:(https?://\\S+?)\\(官方:(https?://\\S+?)\\) · 更新 ([\\d\\-]+) · (\\d+) 个交互式游戏环境,RHAE\\(相对人类行动效率,人类基线 (\\d+)%\\)越高越好。.*本榜仅展示,不计入综合分。$",
      function (m, url, official, upd, envs, base) {
        return "Primary channel: datalearner (vendor release, Standard harness) · supplement: " + url + " (official: " + official + ") · updated " + upd + " · " + envs + " interactive game environments; higher RHAE (relative human action efficiency, human baseline " + base + "%) is better. Channel priority: official measured board > vendor release (paper / release page) > third-party aggregators and mirrors; lower tiers only fill missing models and fields and never override higher-tier scores. Shown for reference only, not counted in the composite.";
      }],
    ["^来源:(https?://\\S+?)\\(榜单:(https?://\\S+?)\\) · 抓取于 ([\\d\\-]+) · ([\\d,]+) 个执行验证的 CadQuery 程序 / (\\d+) 类工业零件 / (\\d+) 项工程标准\\(([^)]+)\\);total 为 0-1 综合分,越高越好。本榜仅展示,不计入综合分。$",
      function (m, url, board, at, progs, parts, stds, names) {
        return "Source: " + url + " (board: " + board + ") · fetched " + at + " · " + progs + " execution-verified CadQuery programs / " + parts + " industrial part types / " + stds + " engineering standards (" + names + "); total is a 0–1 composite, higher is better. Shown for reference only, not counted in the composite.";
      }],
    ["^来源:(https?://\\S+?)\\(官方榜;发布说明:(https?://\\S+?)\\) · 2\\.1 发布 ([\\d\\-]+) · 抓取于 ([\\d\\-]+) · Core 100 道 held-out 题 / 6 个 CAD·PCB 任务,score 0-1 越高越好;2\\.1 与 2\\.0/1\\.0 分数不可比。标准榜费用为 API 标价;标 ≈ 的分数/成本为官方自系统卡图表读取的估计值,±95% 仅在官方给出时显示。自定义榜中 OpenAI internal model \\(unreleased\\) 未公开,由 Codex 运行且使用 2\\.0 scorer;Claude 行由 Claude Code 运行,OpenAI GPT 行由 Codex 运行;跨 harness 不可横比。本榜仅展示,不计入综合分。$",
      function (m, url, blog, rel, at) {
        return "Source: " + url + " (official board; release notes: " + blog + ") · v2.1 released " + rel + " · fetched " + at + " · Core: 100 held-out cases across 6 CAD/PCB tasks; score 0–1, higher is better; v2.1 scores are not comparable with 2.0/1.0. Standard-board cost is API list price; scores/costs marked ≈ are estimates read off the vendors' system-card charts, and ±95% is shown only where the official board provides it. On the customized board, OpenAI internal model (unreleased) is unpublished, run in Codex with the 2.0 scorer; Claude rows run in Claude Code and OpenAI GPT rows run in Codex; scores across harnesses are not comparable. Shown for reference only, not counted in the composite.";
      }],
    ["^来源:(https?://\\S+?)\\(官方:(https?://\\S+?)\\) · 更新 ([\\d\\-]+) · APEX-1\\(AI Productivity Index,Mercor\\):.*本榜仅展示,不计入综合分与命中数。$",
      function (m, url, official, upd) {
        return "Source: " + url + " (official: " + official + ") · updated " + upd + " · APEX-1 (AI Productivity Index, Mercor): four kinds of real professional work — investment banking / consulting / law / general practice — on a hidden held-out set of 400 tasks (100 each), 8 attempts per model per task, graded by expert rubrics plus an LM judge; Mean Score is the average share of passing criteria across tasks (the primary ordering metric) and Pass@1 is the share of tasks scoring full marks in a single attempt; higher is better. Shown for reference only, not counted in the composite or coverage.";
      }],
    ["^主渠道:datalearner\\(厂商官方发布无工具成绩\\)· 补充:AA 无工具复测 · 更新 ([\\d\\-]+) · (\\d+) 道专家撰写、无联网可检索解的前沿题\\(([^)]+)\\),闭卷得分越高越好;.*本榜计入总览综合分与命中数\\(2026-11-15 起\\)。$",
      function (m, upd, n, fields) {
        return "Primary channel: datalearner (vendor-published no-tool scores) · supplement: AA no-tool retest · updated " + upd + " · " + n + " expert-written frontier questions that cannot be answered by searching the web (maths / science / humanities etc.); higher closed-book scores are better. Channel priority: official measured board > vendor release (paper / release page) > third-party aggregators and mirrors; lower tiers only fill missing models and fields and never override higher-tier scores. This table uses one no-tool (closed-book) basis throughout: entries where the vendor explicitly says no tools take priority, and the AA no-tool retest only fills models the official channels lack, flagged with a row-level “AA retest” badge; models with only tool-assisted scores or no stated protocol are excluded, so scores in the table are directly comparable. Since 2026-11-15 this board counts toward the overview composite and coverage.";
      }],
    ["^主渠道:官方论文评测表\\(arxiv\\)与 datalearner\\(厂商官方发布\\)· 补充:llm-stats 聚合表与 benchlm\\.ai 镜像、Qwen 官方发布\\(T2,仅补缺\\) · 更新 ([\\d\\-]+) · 给定单一 NL 需求文档从零生成可安装 Python 库\\(约 (\\d+) 个任务\\),test-pass-rate 越高越好;.*本榜仅展示。$",
      function (m, upd, tasks) {
        return "Primary channel: official paper tables (arXiv) and datalearner (vendor release) · supplements: the llm-stats aggregator and benchlm.ai mirror, plus Qwen's release (T2, gaps only) · updated " + upd + " · given a single NL requirements document, generate an installable Python library from scratch (about " + tasks + " tasks); higher test-pass-rate is better. Channel priority: official measured board > vendor release (paper / release page) > third-party aggregators and mirrors; lower tiers only fill missing models and fields and never override higher-tier scores. Since 2026-09-19 this board no longer counts toward the overview composite or coverage (formerly 9%) and is shown for reference only.";
      }],
    ["^来源:(https?://\\S+?)\\(官方:(https?://\\S+?),([^)]+)\\)· 补充:官方扩展页 programbench\\.com/extended/ 与 datalearner Almost 协议.*· 更新 ([\\d\\-]+) · 仅给编译后二进制与文档,.*本榜仅展示,不计入综合分与命中数。$",
      function (m, url, official, org, upd) {
        return "Source: " + url + " (official: " + official + ", " + org + ") · supplements: the official /extended page and datalearner's Almost protocol (gaps only) · updated " + upd + " · agents get only the compiled binary and its docs and must rebuild 200 real open-source projects from scratch, reproducing the original behaviour (behaviour-level hidden tests; no network, decompilation forbidden); Almost resolved (a task counts when ≥95% of its hidden behaviour tests pass) is the only primary metric, higher is better. Shown for reference only, not counted in the composite or coverage.";
      }],
    ["^来源:(https?://\\S+?)\\(Vals AI 官方榜\\)· 版本 ([\\d.]+) · 更新 ([\\d\\-]+) · 共 (\\d+) 个模型 · (\\d+) 个真实仓库\\((\\d+) 个 CLI \\+ (\\d+) 个 COBOL\\)跨语言重写,由隐藏测试判定是否保持行为等价;准确率越高越好。源站未公开 harness 字段。本榜仅展示,不计入综合分与命中数。$",
      function (m, url, ver, upd, models, repos, cli, cobol) {
        return "Source: " + url + " (official Vals AI board) · version " + ver + " · updated " + upd + " · " + models + " models · " + repos + " real repositories (" + cli + " CLI + " + cobol + " COBOL) rewritten across languages, with hidden tests judging whether behaviour stays equivalent; higher accuracy is better. The source does not publish a harness field. Shown for reference only, not counted in the composite or coverage.";
      }],
    // Vals 系 5 张榜(2026-12-04 接入):Vals Index / Finance Agent v2.1 / Vals Finance Index / EMB / Tax Agent Bench
    ["^来源:(https?://\\S+?)\\(Vals AI 官方榜\\)· 版本 ([\\d.]+) · 更新 ([\\d\\-]+) · 共 (\\d+) 个模型( · (.+?))? 分数为源站 accuracy\\(%\\),越高越好;成本为每测试平均成本。本榜仅展示,不计入综合分与命中数。$",
      function (m, url, ver, upd, models, desc) {
        return "Source: " + url + " (official Vals AI board) · version " + ver + " · updated " + upd + " · " + models + " models" + (desc ? " · " + desc : "") + ". Score is the board's accuracy (%), higher is better; cost is the average cost per test. Shown for reference only, not counted in the composite or coverage.";
      }],
    // Posttrain Bench(2026-12-04 接入)
    ["^来源:(https?://\\S+?)\\(官方:(https?://\\S+?)\\) · 版本 ([^ ]+) · 更新 ([\\d\\-]+) · 共 (\\d+) 个 agent · (.+?) 本榜仅展示,不计入综合分与命中数。$",
      function (m, url, official, ver, upd, n, desc) {
        return "Source: " + url + " (official: " + official + ") · version " + ver + " · updated " + upd + " · " + n + " agents · " + desc + " Shown for reference only, not counted in the composite or coverage.";
      }],
    // FrontierCS 2(2026-12-04 接入)
    ["^来源:(https?://\\S+?)\\(官方:(https?://\\S+?)\\) · 更新 (.+?) · 共 (\\d+) 个模型( · (.+?))? 本榜仅展示,不计入综合分与命中数。$",
      function (m, url, official, upd, n, desc) {
        return "Source: " + url + " (official: " + official + ") · updated " + upd + " · " + n + " models" + (desc ? " · " + desc : "") + " Shown for reference only, not counted in the composite or coverage.";
      }],
    // DesignArena(2026-12-04 接入)
    ["^来源:(https?://\\S+?)\\(官方:(https?://\\S+?)\\) · 共 (\\d+) 个模型( · (.+?))? Elo 越高越好\\(1200 起\\),battles 为对战场次。本榜仅展示,不计入综合分与命中数。$",
      function (m, url, official, n, desc) {
        return "Source: " + url + " (official: " + official + ") · " + n + " models" + (desc ? " · " + desc : "") + " Higher Elo is better (starting at 1200); battles = number of pairwise votes. Shown for reference only, not counted in the composite or coverage.";
      }],
    // FrontierRSI(2026-12-04 接入)
    ["^来源:(https?://\\S+?)\\(官方:(https?://\\S+?)\\) · 共 (\\d+) 个模型( · (.+?))? 分数为跨任务 reward 均值的百分比,越高越好。本榜仅展示,不计入综合分与命中数。$",
      function (m, url, official, n, desc) {
        return "Source: " + url + " (official: " + official + ") · " + n + " models" + (desc ? " · " + desc : "") + " Score is the mean reward across tasks as a percentage; higher is better. Shown for reference only, not counted in the composite or coverage.";
      }],
    ["^来源:(https?://\\S+?)\\(官方:(https?://\\S+?),([^)]+)\\)· 版本 ([\\w. ]+?) · 更新 ([\\d\\-]+) · 共 (\\d+) 个模型 / (\\d+) 条 model×档位配置 · 在 Cursor 自家 agent harness 上评测来自真实 Cursor 会话的「模糊、跨文件」任务\\(([^)]+)\\),agentic grader 判定、允许多种正确答案;.*本榜仅展示,不计入综合分与命中数\\(harness 口径与其他基准不可比\\)。$",
      function (m, url, official, org, ver, upd, models, rows, kinds) {
        return "Source: " + url + " (official: " + official + ", " + org + ") · version " + ver + " · updated " + upd + " · " + models + " models / " + rows + " model×config rows · evaluated on Cursor's own agent harness with “fuzzy, cross-file” tasks drawn from real Cursor sessions (editing / refactoring / debugging / intent understanding / long-task management / design consistency), judged by an agentic grader that allows several correct answers; this table is the model-level main board (best configuration per model, same basis as the official scatter), and expanding it shows every configuration; cost is the average per-task cost converted from each model's published price. Shown for reference only, not counted in the composite or coverage (the harness basis is not comparable with other benchmarks).";
      }],
    ["^来源:(https?://\\S+?)\\(榜单页:(https?://\\S+?),Cognition 官方\\) · 版本 FrontierCode (2\\.0|1\\.1) · 更新 ([\\d\\-]+) · 共 (\\d+) 个模型\\(main (\\d+) 题口径\\) · .*本榜仅展示,不计入综合分与命中数\\(harness 口径不可比\\)。$",
      function (m, url, page, ver, upd, models, tasks) {
        return "Source: " + url + " (board page: " + page + ", Cognition official) · version FrontierCode " + ver + " · updated " + upd + " · " + models + " models (main " + tasks + "-task basis) · tasks authored by 20+ senior developers (40+ hours each), scored on correctness / test quality / change scope / style / adherence to codebase conventions to assess end-to-end “mergeability” rather than whether it merely runs; “Standard score” is the best effort level on the main subset, Pass Rate is raw correctness, and the harness is each vendor's own CLI. Shown for reference only, not counted in the composite or coverage (the harness basis is not comparable).";
      }],
    // FrontierCode-AA 2.0(2026-12-28 接入;AA 复测、BenchLeader 镜像)
    ["^来源:(https?://\\S+?)\\(官方:(https?://\\S+?)\\) · 数据截至 ([\\d\\-]+) · 抓取 ([\\d\\-]+) · 共 (\\d+) 个模型 / (\\d+) 条 model×档位配置 · Artificial Analysis 按自有协议复测 Cognition FrontierCode 2\\.0\\((\\d+) 题,按维护者是否愿意合并改动评分\\),用于 AA Intelligence Index v5;分数为百分比,越高越好。与 Cognition 官方 FrontierCode 2\\.0 的 harness / 尝试次数 / 聚合口径不同,分数不可直接比较。本表模型级主榜取每模型最优档位,展开可看全部档位明细;本榜仅展示,不计入综合分与命中数。$",
      function (m, url, official, dataDate, fetched, models, configs, tasks) {
        return "Source: " + url + " (official: " + official + ") · data as of " + dataDate + " · fetched " + fetched + " · " + models + " models / " + configs + " model×effort configs · Artificial Analysis reran Cognition's FrontierCode 2.0 under its own protocol (" + tasks + " tasks, scored by whether maintainers would merge the change), used in AA Intelligence Index v5; scores are percentages, higher is better. Not directly comparable with Cognition's official FrontierCode 2.0 (different harness / attempts / aggregation). The model-level main table takes each model's best effort; expand for every effort config. Shown for reference only, not counted in the composite or coverage.";
      }],
    ["^来源:(https?://\\S+?)\\(Epoch AI 官方榜;方法学:(https?://\\S+?)\\) · 版本 FrontierSWE (v[\\d.]+) · 更新 ([\\d\\-]+) · 共 (\\d+) 个模型 · (\\d+) 个超长周期任务\\(([^)]+)\\),每任务 (\\d+) 次试验、单次最长 (\\d+) 小时;.*本榜仅展示,不计入综合分与命中数。$",
      function (m, url, blog, ver, upd, models, tasks, domains, trials, hours) {
        var dom = domains.replace("实现", "implementation").replace("性能优化", "performance optimisation")
          .replace("科学计算", "scientific computing").replace("视觉推理", "visual reasoning")
          .replace("AI 研究", "AI research");
        return "Source: " + url + " (Epoch AI official board; methodology: " + blog + ") · version FrontierSWE " + ver + " · updated " + upd + " · " + models + " models · " + tasks + " ultra-long-horizon tasks (" + dom + "), with " + trials + " trials per task and up to " + hours + " hours each; all models run at maximum reasoning effort inside the benchmark's own minimal agent harness “proximus”. Primary metric mean@5 is the per-task mean of five trials averaged across tasks, with best@5 / worst@5 as the best / worst of the five; cost and time are per-task averages. The official main board shows only each provider's best model by default; this table lists every model. Gemini 4 Argon's cache hit rate is much lower due to a non-production setting, so its cost is inflated (row-level “note”). Shown for reference only, not counted in the composite or coverage.";
      }],
    ["^来源:(https?://\\S+?)\\(方法学:(https?://\\S+?)\\) · 更新 ([\\d\\-]+) · 共 (\\d+) 条配置 / (\\d+) 个 Agent · Index v([\\d.]+) = FrontierCode v([\\d.]+)\\((\\d+) 题\\)\\+ Terminal-Bench ([\\d.]+)\\((\\d+) 题\\)\\+ SWE-Atlas-QnA-AA\\((\\d+) 题\\)三项等权平均,每项取每题三次尝试的均值;榜单粒度为 agent × model × 推理档位,分数同时反映模型能力与 Agent 脚手架;成本/耗时为每任务平均值。本榜仅展示,不计入综合分与命中数。$",
      function (m, url, method, upd, cfgs, agents, idx, fcVer, fcTasks, tbVer, tbTasks, swTasks) {
        return "Source: " + url + " (methodology: " + method + ") · updated " + upd + " · " + cfgs + " configs / " + agents + " agents · Index v" + idx + " = equal-weight average of FrontierCode v" + fcVer + " (" + fcTasks + " tasks) + Terminal-Bench " + tbVer + " (" + tbTasks + " tasks) + SWE-Atlas-QnA-AA (" + swTasks + " tasks), each averaged over three attempts per task; rows are agent × model × effort, so scores reflect both model ability and agent scaffold. Cost/latency are per-task averages. Shown for reference only, not counted in the composite or coverage.";
      }],
    ["^数据来源:Kimi 官方发布博客自测转录\\(T2\\)·reasoning effort=max、temperature=1\\.0/top-p=0\\.95,TB 4\\.0 用 Claude Code 框架,与基准官方实测榜不保证可比,仅补缺失模型,仅供参考$",
      "Source: transcript of Kimi's self-reported results from its official release blog (T2) · reasoning effort=max, temperature=1.0 / top-p=0.95, Terminal-Bench 4.0 uses the Claude Code scaffold; not guaranteed comparable with the official measured board; fills missing models only, for reference"],

    // ===== llm2014 全历史难度校正 =====
    ["^(\\d+) 项$", "$1 items"],
    ["^(.+?) · 全历史 (\\d{4}-\\d{2}) ~ (\\d{4}-\\d{2})$", "$1 · all history $2 – $3"],
    ["^全历史难度校正第 (\\d+) / (\\d+) 名$", "Cross-month adjusted rank $1 of $2"],
    ["^有效样本不足\\(计分项 (\\d+) < 3\\),不参与排名$", "Insufficient sample ($1 scored items < 3); not ranked"],
    ["^原始均分 ([\\d.]+) / 4\\.0 → 保序校准 ([\\d.]+) / 4\\.0;校准前加性分 ([\\d.]+);同分按最新月份优先的保序拓扑序破平,仍不可比时按校准前加性分$",
      "Raw mean $1 / 4.0 → order-calibrated $2 / 4.0; pre-calibration additive $3; ties broken by the newest-month-first order topology, then by the pre-calibration score"],
    ["^(.+?) · ([-\\d.]+) 全历史$", "$1 · $2 all-history"],
    ["^模型全历史分\\(难度校正 \\+ 月度保序\\) · 前 (\\d+)$",
      "All-history score (difficulty-adjusted + monthly order) · top $1"],
    ["^(\\d+) 个计分项\\(其中 (\\d+) 个 Pass 按 4\\.0 计\\);出现月份:(.+);最新成绩来源:(.+)$", "$1 scored items ($2 Pass at 4.0); seen in: $3; latest source months: $4"],
    ["^(\\d+) 个 Pass\\(前代已 A,按 4\\.0 计\\)$", "$1 Pass cells (predecessor already reached A; counted as 4.0)"],
    ["^等级分口径,越高越容易:(.+)$", "Grade-point basis, higher = easier:$1"],
    ["^来自 (\\d{4}-\\d{2}) · 思考:是$", "From $1 · thinking: yes"],
    ["^来自 (\\d{4}-\\d{2}) · 思考:否$", "From $1 · thinking: no"],
    ["^来源 (\\d{4}-\\d{2}) · Pass:前代模型已拿到 A,该模型不再测试,按 4\\.0 计$", "Source $1 · Pass: predecessor already reached A; no longer tested; counted as 4.0"],
    ["^来源 (\\d{4}-\\d{2}) · Perfect\\(零扣分,按 4\\.5 计\\)$", "Source $1 · Perfect (zero deductions, counted as 4.5)"],
    ["^来源 (\\d{4}-\\d{2}) · Failed\\(按 0 计\\)$", "Source $1 · Failed (counted as 0)"],
    ["^来源 (\\d{4}-\\d{2}) · Skip\\(未测试\\)$", "Source $1 · Skip (not tested)"],
    ["^来源 (\\d{4}-\\d{2}) · Pending\\(测试中\\)$", "Source $1 · Pending (in progress)"],
    ["^来源 (\\d{4}-\\d{2}) · 扣分/等级$", "Source $1 · deduction / grade"],
    ["^来源 (\\d{4}-\\d{2}) · 任务 ([A-N])$", "Source $1 · task $2"],

    // ===== 套餐实测目录 =====
    ["共享池", "shared pool"],

    // ===== 总览:厂商新模型发布倒计时 =====
    ["^(\\d+) 天$", "$1 d"],
    ["^条形按天数等比 · 最长 (\\d+) 天$", "Bar length is proportional · max $1 days"],
    ["^展开其余 (\\d+) 家厂商$", "Show $1 more vendors"],
    ["^数据更新于 ([\\d-]+)$", "Data updated $1"],
    ["^(.+?) · ([\\d-]+) 发布 (.+?) · 来源:(.+)$", "$1 · released $2 · $3 · source: $4"],

    // ===== AI 十项全能页:动态口径文案(数字与 agent 清单随数据变化) =====
    ["^的 agent harness 上\\((.+?)\\),分数同时反映模型能力与脚手架质量,与站内其他基准不是同一协议;主办方为独立第三方\\(非被评厂商\\),故计入综合分;2026-11-26 起各计分组等权,不再按分组压低权重。$",
      " agent harness ($1), so scores reflect both model and scaffold quality and are not on the same protocol as other benchmarks here. The organiser is an independent third party (not one of the evaluated vendors), so it counts toward the composite; since 2026-11-26 every scored group carries the same weight."],
    ["^agent harness 一起测\\((.+?)\\),分数同时反映模型能力与脚手架质量;两位评分员本身也在被评名单中,2026-11-26 起与其他计分组等权,但它与站内其他基准仍不是同一协议。$",
      " agent harness ($1), so scores reflect both model and scaffold quality. Both graders are themselves in the evaluated list; since 2026-11-26 it carries the same weight as every other scored group, but it is still not on the same protocol as other benchmarks here."],
    ["^订阅模型按每周额度折算订阅费,或按官方 API 等值与套餐价格比例折算;积分制套餐按档价折算;API 模型按官方标价计算。汇率 1 美元 = ([\\d.]+) 元,额度数据 ([\\d-]+);额度来源$",
      "Subscription models are converted from the weekly quota to a subscription fee, or from the official API equivalent proportional to the plan price; credit-based plans use their tier price; API models use official list price. FX: US$1 = ¥$1, quota data $2; quota source"],
    ["^已计入总览综合分\\(「第三方实测」计分组之一,十一组等权 ([\\d.]+)%\\)与命中数\\(分母 (\\d+)\\);上表为模型级 (\\d+) 条,按站内 canonical 名归并展示。$",
      "Counted in the overview composite (third-party tests group, equal weight $1%) and coverage (out of $2); the table above has $3 model rows, merged under this site's canonical names."],

    // ===== 其它页:随十一组权重变化的动态说明 =====
    ["^已计入总览综合分\\(计分组之一,十一组等权 ([\\d.]+)%\\),该席位来自同期移出计分组的 NL2Repo-Bench;2026-11-26 起取消分组差异化权重,本榜与其余十组同权;命中数分母为 (\\d+)\\(十项基准\\)。上表为模型级 (\\d+) 条\\(含外部产品 (\\d+) 条\\),下方为全部 config 明细 (\\d+) 条\\(不含 Bot\\)。$",
      "Counted in the overview composite (one of the scored groups, equal weight $1%); the seat comes from NL2Repo-Bench, which left the scored groups. Since 2026-11-26 group-specific weights are gone, so this board has the same weight as the other nine. Coverage is out of $2 scored groups. The table above has $3 model rows (including $4 external products); the config table below has $5 rows (excluding bots)."],
    ["^已计入总览综合分\\(「第三方实测」组,十一组等权 ([\\d.]+)%\\)与命中数,计分组共 (\\d+) 组;本页展示 (\\d+) 个模型、源站快照 (\\d+) 次有效比较 / (\\d+) 道题。$",
      "Counted in the overview composite (third-party tests group, equal weight $1%) and coverage, across $2 scored groups; this page shows $3 models, a source snapshot of $4 comparisons and $5 tasks."],
    ["^已计入总览综合分\\(「第三方实测」计分组之一,十一组等权 ([\\d.]+)%\\)与命中数\\(分母 (\\d+)\\);上表为模型级 (\\d+) 条,下方为全部实测配置明细 (\\d+) 条。$",
      "Counted in the overview composite (third-party tests group, equal weight $1%) and coverage (out of $2); the table above has $3 model rows and the details below have $4 tested configurations."],
    ["^均为每 prompt 平均值\\(非每模型总测试成本\\);源站对 (\\d+) 个模型未给成本\\(显示「—」\\),这些条目不进散点图。$",
      "Values are per-prompt averages (not a model's total test cost); the source gives no cost for $1 models (shown as “—”), which stay out of the scatter."],
    ["^本榜属「榜单基准」组,计入总览综合分\\(十一组等权 ([\\d.]+)%\\)与命中数。$",
      "This board is in the “Benchmark boards” group and counts toward the overview composite (equal weight $1%) and coverage."],
    ["^三版合并为一个基准组计入总览综合分\\(「榜单基准」组,十一组等权 ([\\d.]+)%\\)与命中数,优先以最高版本为代表\\(4\\.0>3\\.0>2\\.1\\);其中 2\\.1 为厂商发布/归一化自报分口径,与 4\\.0/3\\.0 的官方 agent×model 解决率不同。$",
      "The three versions merge into one board counted in the overview composite (“Benchmark boards” group, equal weight $1%) and coverage, with the highest version as representative (4.0 > 3.0 > 2.1). Version 2.1 is a vendor-published / normalised self-reported basis and differs from the official agent × model solve rate of 4.0/3.0."],
    // ===== 2026-12-07:CAD Arena 的来源注 =====
    ["^来源:(https?://\\S+?)\\(研究报告:(https?://\\S+?),Normal AI\\)· 更新 ([\\d\\-]+)(\\(源站标注 [^)]+\\))? · 共 (\\d+) 个模型 / (\\d+) 个机械零件 × 5 个原生 CAD 平台.*本榜仅展示,不计入综合分与命中数。$",
      function (m, url, report, upd, note, models, parts) {
        return "Source: " + url + " (report: " + report + ", Normal AI) · updated " + upd + (note ? " " + note.replace("源站标注", "source states") : "") +
          " · " + models + " models / " + parts + " mechanical parts × 5 native CAD platforms " +
          "(SolidWorks / NX Open / Fusion / Build123d / FeatureScript) · " +
          "Given an engineering drawing of a real mechanical part, each model must rebuild it inside a native CAD platform; " +
          "the verifier scores both geometric correctness and how editable the result is, and the total is their mean (0–1). " +
          "One trial = model × part × platform, and trials with no output are not scored (see the “Scored” column, e.g. 88 of 90); " +
          "intervals are 95% bootstrap intervals resampled over parts. " +
          "What sets it apart from the other boards here: it does not just ask whether the part looks right, but whether what the model produced can still be edited in CAD — " +
          "which is exactly where drawing-based delivery actually gets stuck. Shown for reference only, not counted in the composite or coverage.";
      }]
  ];

  window.I18N_EN = {
    // 语境覆盖:按容器标注改写同形异义词。app.js 在基准卡片的统计标签外套了
    // data-i18n-ctx="card-stats"(见 benchSummary),那里「模型/任务/会话」跟在数字后应为复数。
    ctx: {
      "card-stats": {
        "模型": "models", "任务": "tasks", "题目": "tasks", "会话": "sessions", "场景": "scenarios",
        "条目": "entries", "有效比较": "comparisons", "版本": "versions", "配置": "configs"
      },
      "card-weight": { "权重": "weight" },
      "plans-sort": { "性价比": "Value" }
    },
    dict: {
      // ===== 页头 / 页脚 =====
      "大模型编码基准整合门户": "LLM Coding Benchmark Portal",
      "聚合 DeepSWE · llm2014 Agentic · Code Arena·WebDev · Agent Arena · 亿模亿样前端盲评 · Terminal-Bench(4.0/3.0/2.1) · ModelDial 雷达 · AI Coding Daily 独立实测 · AI 十项全能 · AA Coding Agent Index · Code Migration · NL2Repo-Bench · CursorBench · FrontierCode · FrontierSWE 等编码评测,聚焦跨基准模型对比":
        "Aggregating DeepSWE · llm2014 Agentic · Code Arena·WebDev · Agent Arena · Arena of Bias frontend blind test · Terminal-Bench (4.0/3.0/2.1) · ModelDial Radar · AI Coding Daily · AI Decathlon · AA Coding Agent Index · Code Migration · NL2Repo-Bench · CursorBench · FrontierCode · FrontierSWE and more, focused on cross-benchmark model comparison",
      "数据快照": "Data snapshot",
      "基准目录": "Benchmark index",
      "26 个基准 · 每日刷新": "26 benchmarks · Daily refresh",
      "前沿知识广度 · 无工具闭卷": "Frontier knowledge · closed-book, no tools",
      "前沿知识 HLE-Diamond · 1000 题无工具 high": "HLE-Diamond · 1,000 questions, no tools, high reasoning",
      "研究生级科学问答 · GPQA Diamond": "Graduate-level science Q&A · GPQA Diamond",
      "数据来源索引见页首": "Data sources indexed at the top",
      "数据为快照,详见各页脚注": "Snapshot data — see the footnote on each page",
      "计分基准": "Scored benchmarks",
      "权威基准": "Reference benchmarks",
      "刷新间隔": "Refresh interval",
      "数据年龄": "Data age",
      "刚刚": "just now",
      "正在加载数据...": "Loading data…",
      "仅用于学习与对比展示 · 数据版权归原作者 · 各榜单数据以其官方页面为准":
        "For study and comparison only · Data © original authors · Each leaderboard's official page prevails",
      "数据随每日刷新变化;引用或转载请保留快照日期与来源链接":
        "Numbers change with the daily refresh; keep the snapshot date and source link when citing or reposting",
      "中文": "中文",

      // ===== 总览:阅读说明正文(加粗小标题后接整句) =====
      "按可见序金字塔分 12 档(S+ 至 E),高档少、低档多,边界随数据浮动;悬停徽标看精确综合分,默认直接显示,取消勾选「显示综合分」后仅保留梯队。":
        "Tiers follow the visible order on a 12-level pyramid (S+ to E): few at the top, many at the bottom, with boundaries floating with the data. Hover a badge for the exact composite; it is shown inline by default, and untick “Show composite score” to keep only the tier.",
      "各榜原生分先做榜内稳健标准化(z 值,截断 ±3),再按权重归一为 50 + 15 × 加权 z。50 为全池中位,是相对分,不可跨日比较;缺测榜权重自动回流,不奖不罚。":
        "Each board's native score is first robustly standardized within that board (z-score, clipped at ±3), then normalized by weight to 50 + 15 × weighted z. 50 is the median of the pool, so this is a relative score and not comparable across days; weights of missing boards flow back automatically — no bonus, no penalty.",
      "11 个计分基准组中进入榜单的数量:DeepSWE / llm2014 / Code Arena·WebDev / Agent Arena / Terminal-Bench(4.0·3.0·2.1) / HLE-Diamond / GPQA Diamond / ModelDial / 亿模亿样 / AI Coding Daily。":
        "How many of the 11 scored benchmark groups the model appears on: DeepSWE / llm2014 / Code Arena·WebDev / Agent Arena / Terminal-Bench (4.0·3.0·2.1) / HLE-Diamond / GPQA Diamond / ModelDial / Arena of Bias / AI Coding Daily.",
      "HLE-Diamond 准确率(%):Humanity's Last Exam 的 1000 题精炼子集(500 推理 + 500 知识),无工具 high reasoning;与原 2500 题全量 HLE 是不同题集、分数不可直接比较;计入综合分(十一组等权,权重 9.1%)与命中数,完整榜单见「权威基准测试」页":
        "HLE-Diamond accuracy (%): the 1,000-question refined subset of Humanity's Last Exam (500 reasoning + 500 knowledge), no tools at high reasoning effort. A different question set from the original 2,500-question HLE, so scores are not directly comparable. Counted in the composite (eleven equal groups, 9.1% each) and coverage; full board on the “Reference Benchmarks” page.",
      "GPQA Diamond 正确率(%):研究生级科学问答(物理/化学/生物),专家可答、搜索引擎不可答;各厂商发布口径的工具使用不统一,源站未逐行标注 harness;计入综合分(十一组等权,权重 9.1%)与命中数,完整榜单见「权威基准测试」页":
        "GPQA Diamond accuracy (%): graduate-level science questions (physics / chemistry / biology) that experts can answer but search engines cannot. Vendors report under different tool-use protocols and the source does not tag a harness per row, so this table is not a strict cross-model protocol comparison. Counted in the composite (eleven equal groups, 9.1% each) and coverage; full board on the “Reference Benchmarks” page.",
      "综合分相差不到 1.5 分视为同档;同档依次按共榜支配 → 综合分 → 命中数 → 共榜净胜排列。":
        "Models within 1.5 composite points count as the same tier; within a tier, ordering goes by shared-board dominance → composite score → coverage → shared-board net wins.",
      "「第三方实测」组各列数值前的 #N 为该模型在对应榜单中的实际序号(取源站榜单名次;WebDev 按 Elo 降序计名次、同分并列),悬浮名次可见榜内上榜条目总数。":
        "In the “Third-party tests” group, the #N before each value is the model's actual position on that board (taken from the source leaderboard; WebDev ranks by Elo, with tied scores sharing a rank). Hover the rank to see the board's total entry count.",
      "综合分 ÷ 每百万 token 综合成本(95% 缓存输入 + 4.5% 输入 + 0.5% 输出,价格优先取自 codingplan.fyi,排名模型缺价由 models.dev 补齐);仅对命中 ≥4 榜的排名模型计算。":
        "Composite ÷ blended cost per million tokens (95% cached input + 4.5% input + 0.5% output; prices taken from codingplan.fyi first, with missing prices for ranked models filled from models.dev). Computed only for ranked models covering at least 4 boards.",
      "绿底为排名模型;灰蓝 +「参考」为命中 2-3 榜,混排展示但不排名;淡灰 +「仅单榜」为命中 1 榜,仅在搜索时出现;NEW 为近 7 天首次上榜;「最佳性价比」只标在排名前 30 的排名行(不含参考/仅单榜)中性价比指数最高者。":
        "Green background = ranked model; blue-grey with “Ref” = covers 2–3 boards, shown inline but not ranked; pale grey with “Single” = covers 1 board, shown only in search; NEW = first appeared within the last 7 days; “Best value” marks the highest value index among the top-30 ranked rows only (reference and single-board rows excluded).",
      "8 个计分基准组中进入榜单的数量:FrontierCode / llm2014 / Code Arena·WebDev / Agent Arena / Terminal-Bench(4.0·3.0·2.1) / HLE-Diamond / ModelDial / AI 十项全能。亿模亿样仅独立展示,不计命中。":
        "How many of the 8 scored benchmark groups the model appears on: FrontierCode / llm2014 / Code Arena·WebDev / Agent Arena / Terminal-Bench (4.0·3.0·2.1) / HLE-Diamond / ModelDial / AI Decathlon. Arena of Bias is standalone and does not count toward coverage.",
      "八个计分组等权:FrontierCode / Code Arena·WebDev / Terminal-Bench 4.0·3.0·2.1 / ModelDial / llm2014 / AI 十项全能 / Agent Arena / HLE-Diamond 各 12.5%(在场 N 组各 1/N,按在场榜归一;缺测权重回流)。亿模亿样不计分。":
        "Eight scored groups have equal weight: FrontierCode / Code Arena·WebDev / Terminal-Bench 4.0·3.0·2.1 / ModelDial / llm2014 / AI Decathlon / Agent Arena / HLE-Diamond, 12.5% each (1/N over present groups and renormalized; missing weights flow back). Arena of Bias is not scored.",
      "FrontierCode 取原始分(2.0 主榜优先,2.0 未收录的模型回退 1.1;两版任务集不同,综合分按版本内归一定标);Code Arena·WebDev 取原始 Elo;Agent Arena 为相对 Arena 基线的净提升 %(可为负,IPS/因果追踪口径);Terminal-Bench 取 4.0/3.0/2.1 最高版本,3.0/2.1 按共有模型折算 4.0 等效分(2.1 的 88 分约等于 4.0 的 26 分);ModelDial 为五轴 25/20/25/15/15 加权(v3:后端/前端/自主交付/审美/可维护);llm2014 为等级映射 0-100;AI 十项全能为 13 题按 10 类各 10% 加权的总分 0-100;HLE-Diamond 为单列显示(1000 题子集,无工具 high reasoning)。":
        "FrontierCode uses raw scores (2.0 first, 1.1 only when absent from 2.0; the two task sets are standardized separately); Code Arena·WebDev uses raw Elo; Agent Arena is net gain % versus the Arena baseline (may be negative, IPS/causal tracing); Terminal-Bench uses the highest of 4.0/3.0/2.1, converting 3.0/2.1 to a 4.0-equivalent score via shared models (2.1's 88 ≈ 4.0's 26); ModelDial is five-axis 20/25/35/10/10; llm2014 maps grade levels to 0–100; AI Decathlon is a 13-task, 10-category weighted total out of 100. HLE-Diamond has its own column (1,000-question subset, no tools, high reasoning).",
      "每百万 token 成本按量 = 95% 缓存输入 + 4.5% 未缓存输入 + 0.5% 输出 折算,美元按 6.8 折合人民币(models.dev 补齐价同汇率折算);订阅 = 月费 ≥ ¥50 的套餐月费 ÷ 95% 缓存档月额度,数据合并套餐对比页 codingplan 与 ModelDial,并按厂商优先平台选择;指数与综合分同源,不可跨日/跨快照比较。":
        "API cost per million tokens = 95% cached input + 4.5% uncached input + 0.5% output, with USD converted to CNY at 6.8 (models.dev fill-in prices use the same rate). Subscription cost uses plans priced at ¥50/month or more: monthly fee ÷ monthly quota at the 95% cache tier, merging codingplan and ModelDial and selecting vendor-preferred platforms. The index shares its source with the composite and is not comparable across days or snapshots.",
      "自 2026-11-27 起,亿模亿样仅保留独立榜单展示,不再计入总览综合分与命中数;数据为快照,不代表绝对评价。":
        "Since 2026-11-27, Arena of Bias remains a standalone board and no longer counts toward the overview composite or coverage. Data is a snapshot and not an absolute verdict.",
      "DeepSWE 14% · Code Arena·WebDev 18% · Terminal-Bench 9% · ModelDial 14% · llm2014 10% · 亿模亿样 10% · AI Coding Daily 8% · Agent Arena 9%(合计 0.92,按在场榜归一;缺测权重回流)。":
        "All eleven scored groups carry equal weight: DeepSWE / Code Arena·WebDev / Terminal-Bench 4.0·3.0·2.1 / ModelDial / llm2014 / Arena of Bias / AI Coding Daily / AI Decathlon / Agent Arena / HLE at 9.1% each (1/N over the groups present and renormalized; missing weights flow back).",
      "DeepSWE 为 Pass@1 %;Code Arena·WebDev 取原始 Elo;Agent Arena 为相对 Arena 基线的净提升 %(可为负,IPS/因果追踪口径);Terminal-Bench 取 4.0/3.0/2.1 最高版本,3.0/2.1 按共有模型折算 4.0 等效分(2.1 的 88 分约等于 4.0 的 26 分);ModelDial 为五轴 25/20/25/15/15 加权(v3:后端/前端/自主交付/审美/可维护);llm2014 为等级映射 0-100;亿模亿样为 Elo(1000 为平均水平);AI Coding Daily 为四轴总分 0-70。":
        "DeepSWE is Pass@1 %; Code Arena·WebDev uses raw Elo; Agent Arena is net gain % versus the Arena baseline (may be negative, IPS/causal-tracing basis); Terminal-Bench uses the highest of 4.0/3.0/2.1, with 3.0/2.1 converted to a 4.0-equivalent score via shared models (2.1's 88 ≈ 4.0's 26); ModelDial is five-axis 20/25/35/10/10; llm2014 maps grade levels to 0–100; Arena of Bias is Elo (1000 = average); AI Coding Daily is a four-axis total out of 70.",
      "12 级按 1 / 3 / 5 / 7 / 9 / 11 / 13 / 15 / 17 / 19 / 21 / 剩余 的金字塔权重依次分配。":
        "The 12 levels are allocated pyramid weights of 1 / 3 / 5 / 7 / 9 / 11 / 13 / 15 / 17 / 19 / 21 / the remainder, in order.",
      "每百万 token 综合成本按 95% 缓存输入 + 4.5% 未缓存输入 + 0.5% 输出折算,美元按 6.8 折合人民币(models.dev 补齐价同汇率折算);指数与综合分同源,不可跨日/跨快照比较。":
        "Blended cost per million tokens is 95% cached input + 4.5% uncached input + 0.5% output, with USD converted to CNY at 6.8 (models.dev fill-in prices use the same rate). The index shares its source with the composite and is not comparable across days or snapshots.",
      "按 官方实测 > 厂商发布 > 第三方聚合 的优先级合并,低层级只补缺;数据为快照,仅用于学习与对比展示,不代表绝对评价。":
        "Merged by priority of official measurements > vendor releases > third-party aggregators, where lower tiers only fill gaps. Data is a snapshot, used for study and comparison only, and does not constitute an absolute verdict.",

      // ===== 总览:矩阵表头提示 =====
      "性价比指数 = 综合分 ÷ 每百万 token 成本(¥/M)。成本双口径取低者:① API 按量 = 95% 缓存输入 + 4.5% 未缓存输入 + 0.5% 输出 折算(codingplan.fyi 为主、models.dev 补缺,美元按 6.8 折人民币);② 订阅摊销 = 月费 ≥ ¥50 的套餐月费 ÷ 95% 缓存档月额度,合并套餐对比页的 codingplan 与 ModelDial 数据。Google 优先 Google/Antigravity,Claude 优先官方订阅,千问优先 Qoder/阿里云,腾讯优先 WorkBuddy/腾讯云,zAI 优先智谱/GLM,xAI 优先 Grok/X Subscription;DeepSeek 优先官方价折扣前三平台,Meta 优先高额度平台。仅命中≥4榜的排名模型计算,悬浮可见两口径明细 点击按此列排序":
        "Value index = composite ÷ cost per million tokens (¥/M), taking the lower of two bases. API cost uses 95% cached input + 4.5% uncached input + 0.5% output (codingplan.fyi first, models.dev fills gaps, USD at 6.8). Subscription cost uses plans priced at ¥50/month or more: monthly fee ÷ monthly quota at the 95% cache tier, merging codingplan and ModelDial. Google prefers Google/Antigravity, Claude its official plans, Qwen Qoder/Alibaba Cloud, Tencent WorkBuddy/Tencent Cloud, zAI Zhipu/GLM, xAI Grok/X Subscription; DeepSeek prefers the three lowest-discount platforms; Meta prefers the highest-quota platforms. Computed only for ranked models covering at least 4 boards; hover shows both bases · Click to sort by this column",
      "HLE-Diamond 与 GPQA Diamond 合并为一列,分别显示两项原始成绩;点击排序按两项在场成绩的平均值排序,综合分与命中数仍按原两组独立计算 点击按此列排序":
        "HLE-Diamond and GPQA Diamond share one column and show both raw scores. Click to sort by the average of the available scores; composite and coverage still use the two original groups · Click to sort by this column",
      "AI Coding Daily(总分/70)与 AI 十项全能(总分/100)合并展示;格内第一行为 AI Coding Daily,第二行为 AI 十项全能;点击排序按两项归一化百分比的平均值排序,综合分与命中数仍按原两组独立计算 点击按此列排序":
        "AI Coding Daily (total/70) and AI Decathlon (total/100) share one column: AI Coding Daily on the first line, AI Decathlon on the second. Click to sort by the average of their normalized percentages; composite and coverage still use the two original groups · Click to sort by this column",
      "榜单基准:基准官方实测榜(FrontierCode / Terminal-Bench 4.0/3.0/2.1 / HLE-Diamond 与 GPQA Diamond 合并列(分别显示两项成绩,排序取平均))计入综合分与命中数;合并列仅用于展示,综合分仍按原两组独立计算;各榜先按榜内稳健标准分(中位数与 1.4826×MAD 定标、截断 ±3σ)定标,再与其他计分组等权平均(2026-11-26 起:在场 N 组各 1/N,十组时每组 10%),按渠道层级合并数据(基准官方实测榜 > 厂商官方发布 > 第三方聚合与镜像)":
        "Leaderboard benchmarks: official measured boards (FrontierCode / Terminal-Bench 4.0/3.0/2.1 / a combined HLE-Diamond and GPQA Diamond column showing both scores, sorted by their average) count toward the composite and coverage. The combined column is display-only; scoring still uses the two original groups. Each board is standardized by its in-board robust score (median and 1.4826×MAD scaling, clipped at ±3σ), then averaged at equal weight with the other scored groups (1/N over present groups; 10% each with ten groups). Data is merged by channel tier (official measured board > vendor release > third-party aggregator or mirror)",
      "第三方实测:第三方独立实测(ModelDial 雷达,五轴 20/25/35/10/10 合成分;AI 十项全能,13 题 10 类限时 Agent 实测,总分 0-100)、社区盲评与真实使用(Code Arena · WebDev / Agent Arena 净提升)与站主实测口径(llm2014 私有题库全历史保序校正);亿模亿样已退出计分,仅保留独立榜单页;综合分与命中数按当前 8 个计分组计算;各列数值前的 #N 为该模型在对应榜单中的实际名次,悬浮可见榜内条目总数":
        "Third-party tests: independent evaluations (ModelDial Radar five-axis 25/20/25/15/15 composite; AI Decathlon, 13 timed tasks across 10 categories, total out of 100), community blind tests and real-world usage (Code Arena · WebDev / Agent Arena net gain), and the maintainer's own llm2014 all-history order-calibrated suite. Arena of Bias has left scoring and remains a standalone board. Composite and coverage use the current 8 scored groups. #N before a value is the model's actual position on that board; hover to see the board's total entry count",
      "LMArena Agent Arena 净提升(%):IPS(因果追踪)估计模型在真实智能体会话中相对 Arena 基线的提升,可为负;同一模型按推理强度分档多次上榜时取最高分;另记 95% 区间、独立会话数与观测数;计入综合分(十一组等权,权重 9.1%)与命中数 点击按此列排序":
        "LMArena Agent Arena net gain (%): IPS (causal tracing) estimate of a model's improvement over the Arena baseline in real agent sessions, may be negative. When a model appears at several effort levels, its highest score is used. Also records the 95% interval, independent sessions and observation counts; counts toward the composite (equal weight, 10%) and coverage · Click to sort by this column",
      "亿模亿样前端作品社区盲评 Elo(1000 为平均水平,高 400 分约等于被偏好机会高十倍):同一道题匿名盲评两件作品,按 Bradley-Terry 估计偏好强度;同一模型按推理强度分档多次测试后取最高分档入榜;计入综合分(十一组等权,权重 9.1%)与命中数 点击按此列排序":
        "Arena of Bias community blind-test Elo for frontend builds (1000 = average; +400 points ≈ ten times the odds of being preferred): two builds on the same prompt are judged anonymously and Bradley-Terry estimates the preference strength. When a model is tested at several effort levels, its highest-scoring configuration enters the board; counts toward the composite (equal weight, 10%) and coverage · Click to sort by this column",
      "AI 十项全能(octathlon.wendystars.com):13 题 / 10 类限时 Agent 实测,总分 0-100;计入综合分与命中数":
        "AI Decathlon (octathlon.wendystars.com): 13 timed tasks across 10 categories, total 0–100; counted in the composite and coverage.",
      "Vibe Code Bench 1-100(Vals AI)准确率(%):50 个真实 Web 应用迭代场景,从可运行应用起步、最多追加 10 轮产品需求,隐藏测试判定;全部模型跑在固定 OpenHands harness 上,跨模型可比性更好;另记每测试平均成本与耗时;计入综合分(十一组等权,权重 9.1%)与命中数 点击按此列排序":
        "Vibe Code Bench 1-100 (Vals AI) accuracy (%): 50 real web-app iteration scenarios that start from a working app and add up to 10 rounds of product requests, judged by hidden tests. All models run on a fixed OpenHands harness, so cross-model comparability is better. Also records average cost and time per test; counts toward the composite (equal weight, 10%) and coverage · Click to sort by this column",

      // ===== 等权口径新增条目(2026-11-26) =====
      "已计入总览综合分(计分组之一,十一组等权 9.1%),该席位来自同期移出计分组的 NL2Repo-Bench;2026-11-26 起取消分组差异化权重,本榜与其余十组同权;命中数分母为 11(十一项基准)。":
        "Counted in the overview composite (one of the scored groups, equal weight 10%); the seat comes from NL2Repo-Bench, which left the scored groups. Since 2026-11-26 group-specific weights are gone, so this board has the same weight as the other nine. Coverage is out of 10 scored groups.",
      "计入总览综合分(十一组等权 9.1%)与命中数(分母 11);数据为快照,不代表绝对评价。":
        "Counted in the overview composite (equal weight, 10%) and coverage (out of 10); data is a snapshot and not an absolute verdict.",
      "计入总览综合分(十一组等权 9.1%,「第三方实测」组)与命中数(分母 11);数据为快照,不代表绝对评价。":
        "Counted in the overview composite (equal weight, 10%, third-party tests group) and coverage (out of 10); data is a snapshot and not an absolute verdict.",
      "计入总览综合分(十一组等权 9.1%)与命中数(分母 11),2026-10-16 起接替下线的 AI 能力专项测试;数据为快照,不代表绝对评价。":
        "Counted in the overview composite (equal weight, 10%) and coverage (out of 10); it replaced the retired AI capability suite on 2026-10-16. Data is a snapshot and not an absolute verdict.",
      "该席位由移出计分组的 NL2Repo-Bench 调整而来;2026-11-26 起取消分组差异化权重,九个计分组等权,本榜与其余八组各占 11.1%(按在场权重归一,缺测回流)。":
        "The seat comes from NL2Repo-Bench, which left the scored groups; since 2026-11-26 group-specific weights are gone and all nine scored groups are equal, so this board gets 11.1% like the other eight (renormalized over the groups present, with missing weights flowing back).",
      "按站内判据(主办方是否被评厂商自身)独立第三方实测榜计入综合分;因 harness 逐模型混杂,2026-10-19 入组时曾压低权重;2026-11-26 起取消分组差异化权重,九个计分组等权,本榜与其余八组各占 11.1%。":
        "Counts toward the composite as an independent third-party measured board (the organiser is not an evaluated vendor); because each model runs on its own harness the weight was lowered when it joined on 2026-10-19. Since 2026-11-26 group-specific weights are gone and all nine scored groups are equal, so this board gets 11.1%.",
      // ===== 导航 =====
      "总览": "Overview",
      "亿模亿样": "Arena of Bias",
      "权威基准测试": "Reference Benchmarks",
      "套餐对比": "Plans",
      "Agent工具更新日志": "Agent tool changelog",

      // ===== 总览 =====
      "核心基准速览": "Benchmarks at a glance",
      "9 大基准榜单关键指标": "Key metrics across 9 leaderboards",
      "交叉模型矩阵": "Cross-benchmark matrix",
      "厂商新模型发布倒计时": "Vendor new-model countdown",
      "距各厂商上一次发布新模型已过去的天数;条形按天数等比,行内保留天数、上次发布的模型与日期。默认展示主要厂商,可切换为「最久未发」或展开全部厂商。":
        "Days since each vendor last released a new model. Bar length is proportional to the day count, and each row keeps the day count, last model and date. Major vendors are shown by default; switch to “Longest gap” or expand all.",
      "发布倒计时排序": "Release countdown sort order",
      "最近发布": "Most recent",
      "最久未发": "Longest gap",
      "距上次发布天数": "Days since last release",
      "收起其他厂商": "Collapse other vendors",
      "发布日期取自 ModelDial、Terminal-Bench、APEX、datalearner、AutomationBench、Agents' Last Exam 与厂商官方发布监听;仅统计已收录发布日期的主流厂商,天数为本机日期与发布日期的自然日差。":
        "Release dates come from ModelDial, Terminal-Bench, APEX, datalearner, AutomationBench, Agents' Last Exam and vendor release feeds; only major vendors with a recorded release date are counted. Day counts are calendar-day differences between the local date and the release date.",
      "同一模型在多项基准中的成绩;默认按综合分降序展示前 30 个排名模型,仅命中 ≥4 个基准组的模型参与排名并编号。点击表头可按该列排序,右侧搜索框可直接检索模型或厂商,开关控制显示范围、国产高亮与综合分显示。排名前 30 中性价比指数最高者标注「最佳性价比」。":
        "Each model's results across multiple benchmarks. The top 30 ranked models are shown by default in descending composite order; only models covering at least 4 benchmark groups are ranked and numbered. Click a header to sort by that column, use the search box to filter by model or vendor, and use the switches to widen the list, highlight Chinese vendors or show exact scores. Among the top 30 ranked models, the best value index is marked “Best value”.",
      "搜索模型或厂商…": "Search models or vendors…",
      "搜索交叉模型矩阵中的模型或厂商": "Search models or vendors in the cross-benchmark matrix",
      "清空搜索": "Clear search",
      "默认显示命中≥4个基准组且排名前30的模型与跻身前30区间的「参考」模型;勾选可展开全部命中≥2榜的模型(含排名行与「参考」行),仅命中1榜的模型请用搜索查看":
        "By default shows models covering at least 4 benchmark groups and ranked in the top 30, plus “reference” models inside that range. Tick to expand to every model covering at least 2 boards (ranked and “reference” rows); 1-board models are search-only.",
      "显示全部模型": "Show all models",
      "勾选后以醒目底色高亮国产厂商(智谱/月之暗面/深度求索/阿里/腾讯/MiniMax/字节/小米)的模型":
        "Highlight models from Chinese vendors (Zhipu / Moonshot / DeepSeek / Alibaba / Tencent / MiniMax / ByteDance / Xiaomi).",
      "高亮国产模型": "Highlight Chinese models",
      "默认在梯队旁显示精确综合分,取消勾选后只显示梯队(榜内相对分:50 = 全池中位,不可跨日比较)":
        "The exact composite score is shown next to each tier by default; untick to show only the tier (board-relative: 50 = median of the pool, not comparable across days).",
      "显示综合分": "Show composite score",
      "与参考差值": "Delta vs reference",
      "只看第三方": "Third-party only",
      "综合分只按 7 个第三方实测组等权计算,榜单基准 3 组不参与打分":
        "The composite is computed only from the 7 third-party groups (equal weight); the 3 official-benchmark groups do not count.",
      "参考线": "Reference line",
      "选择参考模型": "Choose reference model",
      "选择参考模型:差值模式下,基准列显示各模型与该模型的差值;参考模型自身显示原值":
        "Choose the reference model: in delta mode each benchmark column shows the difference from this model; the reference model itself shows its original score.",
      "基准": "Baseline",
      "勾选后基准列改为与参考模型的差值:参考模型自身显示原值,其余模型显示 该模型成绩 − 参考模型成绩;正数高于参考,负数低于;参考模型某项无成绩时,取排名最靠前且有该成绩的模型(该行原值旁标「基准」)。综合分/梯队/性价比不变":
        "Convert the benchmark columns to the difference from the reference model: the reference model shows its original score, while other models show model score − reference score; positive values beat the reference and negative values fall below it; when the reference has no score for a benchmark, the highest-ranked model with a score is used (its original value is marked “baseline”). Tier, composite score and value index stay unchanged.",
      "与参考差值模式:参考模型自身显示原值,其余模型显示 该模型成绩 − 参考模型成绩;正数表示高于参考,负数表示低于;参考模型可在工具栏下拉选择,某项无成绩时取排名最靠前且有该成绩的模型(该行原值旁标「基准」);参考行高亮并标「参考线」;综合分/梯队/性价比不变。":
        "Delta-vs-reference mode: the reference model shows its original score, while other models show model score − reference score; positive values beat the reference and negative values fall below it; the reference can be chosen from the toolbar; when it has no score for a benchmark, the highest-ranked model with a score is used (its original value is marked “baseline”); the reference row is highlighted and marked “Reference line”; tier, composite score and value index stay unchanged.",
      "阅读说明": "How to read",
      "先看要点;完整计分口径可展开": "Key points first; expand for the full scoring method",
      "展开详细口径与数据来源": "Show the full methodology and data sources",

      // 要点标签
      "梯队": "Tier",
      "综合分": "Composite score",
      "命中": "Coverage",
      "排序": "Ordering",
      "榜内名次": "Rank within a board",
      "性价比": "Value index",
      "行与徽标": "Rows & badges",
      "权重": "Weights",
      "各榜口径": "Per-board metrics",
      "梯队分配": "Tier sizes",
      "性价比换算": "Value calculation",
      "数据来源": "Data sources",

      // ===== 各榜单页共用 =====
      "个人私有题库": "Private benchmark",
      "月份:": "Month:",
      "月份": "Month",
      "默认显示全部模型,取消勾选仅显示命中≥2个榜单的模型":
        "Shows all models by default; untick to keep only models covering at least 2 leaderboards.",
      "模型综合分(按源排序)": "Composite score (source order)",
      "全部月份 · 难度校正": "All months · difficulty-adjusted",
      "模型全历史分(难度校正 + 月度保序)": "All-history score (difficulty-adjusted + monthly order)",
      "模型全历史分(难度校正 + 月度保序) · 前 30": "All-history score (difficulty-adjusted + monthly order) · top 30",
      "校正分(/100)": "Adjusted (/100)",
      "计分项": "Scored",
      "低样本": "low sample",
      "计分规则": "Scoring rule",
      "任务难度": "Task difficulty",
      "样本与限制": "Sample & limits",
      "该模型未测过此任务": "Not tested on this task",
      "每个「模型 × 任务」取最新一次有效成绩;后续月份为 Skip/Pending 时不覆盖更早的有效成绩":
        "Each model × task keeps its latest valid result; a later Skip/Pending does not overwrite an earlier valid result",
      "Pass 按 4.0、Perfect 按 4.5、Failed 按 0;行粒度为源站原始模型名(含推理档位与日期快照),带日期后缀的快照不合并":
        "Pass=4.0, Perfect=4.5, Failed=0; rows use the source's raw model names (including effort level and date snapshots); snapshots with a date suffix are not merged",
      "① 加性拟合:成绩 = 全局均值 + 模型能力 + 任务难度;缺失格不参与,交替最小二乘":
        "1) Additive fit: score = global mean + model ability + task difficulty; missing cells excluded; alternating least squares",
      "② 月度保序(冲突以最新月为准):从最新月份往旧月份加入各月源站相邻名次约束;与更新月份成环的旧约束直接丢弃":
        "2) Monthly order (latest month wins conflicts): add each month's adjacent source-rank constraints from newest to oldest; an older constraint that would create a cycle with newer ones is dropped",
      "③ 拓扑与同分:对约束图做拓扑排序,沿拓扑序对加性分做 PAVA(非递增);校准分保留 1 位小数,同分按拓扑序(最新月份优先),仍不可比时按校准前加性分、计分项数、模型名":
        "3) Topology and ties: topologically sort the constraint graph and run PAVA (non-increasing) on the additive score along that order; calibrated scores keep one decimal; ties follow the topology (newest month first), then the pre-calibration additive score, scored-item count and model name",
      "④ 排名门槛:计分项(含 Pass)≥3;低于 3 标「低样本」,保留分数但不占名次":
        "4) Ranking threshold: at least 3 scored items (Pass included); fewer than 3 is flagged “low sample”, keeps the score but takes no rank",
      "同分表示在约束下已无法再区分;名次由最新月份优先的保序拓扑序决定,不代表分数更高":
        "A tie means the constraints cannot separate the models any further; the rank comes from the newest-month-first order topology, not from a higher score",
      "不同月份任务集不同,单元格右上角数字为该成绩的来源月份(如 09 = 2026-09)":
        "Task sets differ by month; the small number at the top-right of a cell is the result's source month (e.g. 09 = 2026-09)",
      "结果是对跨月能力的估算,不是源站官方分;已计入总览综合分(十一组等权,权重 9.1%)":
        "This is a cross-month ability estimate, not an official source score; it is part of the overview composite (equal weight, 10%)",
      "来源": "Source",
      "配置口径": "Configurations",
      "成本口径": "Cost basis",
      "计分与免责": "Scoring & disclaimer",
      "展开权重席位与费用说明": "Show the weight slot and cost notes",
      "权重席位": "Weight slot",
      "完整度": "Completeness",
      "费用示例": "Cost example",
      "分档": "Configurations",
      "指标": "Metrics",
      "展开抓取方式与区间说明": "Show the collection method and intervals",
      "抓取": "Collection",
      "区间": "Intervals",
      "分数口径": "Score basis",
      "混口径": "Mixed harnesses",
      "展开权重席位与成本说明": "Show the weight slot and cost notes",
      "成本/耗时": "Cost & time",
      "更新频率": "Update cadence",
      "口径优势": "Comparability",
      "展示范围": "Scope",
      "展开成本口径与排名说明": "Show the cost basis and ranking",
      "排名": "Ranking",
      "来源 codingplan.fyi": "Source: codingplan.fyi",
      "要点速览 · 权重与费用口径可展开": "Key points · expand for weights and cost basis",
      "要点速览 · 抓取方式可展开": "Key points · expand for the collection method",
      "要点速览 · 计分席位与口径可展开": "Key points · expand for the weight slot and metrics",
      "要点速览 · 精选模型与平台名单可展开": "Key points · expand for curated models and platforms",
      "要点速览 · 版本筛选与来源可展开": "Key points · expand for version filter and sources",
      "展开精选模型与平台名单": "Show curated models and platforms",
      "标签与范围": "Tags & scope",
      "口径": "Basis",
      "精选模型": "Curated models",
      "平台范围": "Platforms",

      // ===== llm2014 页 =====
      "个人私有滚动题库的长期跟踪评测,要求从零构建实际应用(MacOS/Flutter/Web/Game/Rust 等)并按通过情况评级。":
        "Long-running evaluation on a private rolling task suite: models build real applications from scratch (macOS / Flutter / Web / Game / Rust and more), graded by how far they get.",
      "思考": "Thinking",
      "单元格格式": "Cell format",
      "档位说明": "Grade levels",
      "项目说明": "Project codes",
      "1/A 代表扣分数/档位(数字越小越好)":
        "1/A means points deducted / grade (lower is better)",
      "2026-08 起等级单元格可含单任务测试成本,如 \"7/A+(90.52)\" 表示扣 7 分、A 档、成本 ¥90.52":
        "From 2026-08 a grade cell may also carry the per-task test cost, e.g. \"7/A+(90.52)\" = 7 points deducted, grade A, cost ¥90.52",
      "A档：几乎不犯错，只犯微小的 UI、交互类错误。":
        "A: almost no mistakes, only minor UI or interaction slips.",
      "B档：大概率会错，但只要描述错误现象，都可以1轮修复。":
        "B: likely to go wrong, but describing the symptom is enough to fix it in one round.",
      "C档：大概率错，但需要交互更多轮，模型能自主推进修复，无需人工提供辅助。":
        "C: likely wrong and needs several more rounds, but the model drives the fix itself without human help.",
      "D档：必须有人工提供大量 log、视觉描述，协助操作等才能修复问题。":
        "D: needs heavy human input — logs, visual descriptions, hands-on help — before the problem can be fixed.",
      "Failed：知识或方法论不够，即便有人帮助，也无法完成任务。":
        "Failed: lacks the knowledge or method to finish even with help.",
      "Pass：前代模型已经拿到 A，不再测试。":
        "Pass: an earlier model already reached A, so it is no longer tested.",
      "Skip：各方面原因，不进行测试。":
        "Skip: not tested, for various reasons.",
      "Pending：正在测试中。":
        "Pending: currently being tested.",
      "半档：同档位中，只有少数轮次出现问题，大部分情况表现良好时，会升半档，用 B+、C+ 来表示。":
        "Half grade: within a level, a model that only trips on a few rounds and behaves well otherwise moves up half a grade, written B+ or C+.",
      "F: Godot + 物理算法": "F: Godot + physics algorithms",
      "H: Web + 3D 建模": "H: Web + 3D modelling",
      "J: Web + 2D 动画": "J: Web + 2D animation",
      "K: 鸿蒙 App + C++ 本地插件": "K: HarmonyOS app + native C++ plugin",
      "L: Metal + 图形算法优化": "L: Metal + graphics algorithm optimisation",
      "M: 科学细节的教学可视化展示": "M: teaching visualisations of scientific detail",
      "N: Rust 桌面 App": "N: Rust desktop app",
      "表格列名括号内的字母代号(如 \"MacOS App(C)\")对应上述项目":
        "The letter codes in brackets after column names (e.g. \"MacOS App(C)\") refer to the projects above",
      "以各已测项目等级均值(A+=4.0、A=3.5 … D=0.5,Pass=4.0,Failed=0)为基础分,不归并档位":
        "Base score is the mean grade across tested projects (A+=4.0, A=3.5 … D=0.5, Pass=4.0, Failed=0), without merging levels",
      "保序口径:按源站排名强制分数严格递减、相邻名次至少差 1 分,消除「名次靠前但分数低」的倒挂":
        "Order-preserving basis: scores are forced to strictly decrease along the source ranking with at least 1 point between neighbours, removing the inversion where a higher rank has a lower score",
      "与名次矛盾处相邻模型合并取均值后按名次拉开 1 分/名;未受影响的模型保持基础分不变":
        "Where scores conflict with ranks, adjacent models are averaged and then spaced 1 point per rank; unaffected models keep their base score",

      // ===== ModelDial 页 =====
      "ModelDial Radar:第三方独立实测的编码智能体能力榜,按后端与测试 25% + 前端与交互 20% + 自主交付 25% + 视觉审美 15% + 可维护性 15% 五轴加权,同一模型按推理强度分档多次测试后取最高分配置入榜,并保留外部产品参考条目。":
        "ModelDial Radar: an independent third-party capability board for coding agents, weighted across five axes — backend & testing 25% + frontend & interaction 20% + autonomous delivery 25% + visual aesthetics 15% + maintainability 15%. Each model is tested at several effort levels and its best configuration enters the board; external product reference entries are retained.",
      "综合分越高越好。": "Higher composite is better.",
      "综合分口径": "Composite basis",
      "后端与测试 25% + 前端与交互 20% + 自主交付 25% + 视觉审美 15% + 可维护性 15%(五分项均 0-100;v3 起「知识与推理」退出加权,第三轴改为「自主交付」);同一模型按推理强度分档多次测试,主榜取该模型最高分配置(与源站主榜一致)。外部产品条目保留在主榜,带「外部」标记。":
        "Backend & testing 25% + frontend & interaction 20% + autonomous delivery 25% + visual aesthetics 15% + maintainability 15% (each scored 0–100; since v3, “knowledge & reasoning” is no longer weighted — autonomous delivery carries the third axis); each model is tested at several effort levels and the main board takes its best configuration (matching the source main board). Reference entries from external products stay on the board with an “External” badge.",
      "成本/耗时口径": "Cost / latency basis",
      "耗时与费用取源站五轴汇总口径;外部产品为自报耗时、费用常缺。本页各模型之间口径一致、可直接横向比较。":
        "Latency and cost use the source's five-axis total; external products report latency themselves and often have no cost. Values are consistent across models on this page and directly comparable.",
      "已计入总览综合分(计分组之一,权重 14%),该席位来自同期移出计分组的 NL2Repo-Bench(原 9%),2026-09-21 随「第三方实测」组整体上调(12%→16%),后随计分组扩展按比例回调至 14%;命中数分母为 9(九项基准)。上表为模型级 51 条(含外部产品 1 条),下方为全部 config 明细 102 条(不含 Bot)。":
        "Counted in the overview composite (one of the scored groups, weight 14%). The slot comes from NL2Repo-Bench (formerly 9%), which left the scored set at the same time; it rose with the whole “Third-party tests” group on 2026-09-21 (12%→16%) and was scaled back to 14% as the scored set expanded. The coverage denominator is 9. The table above holds 51 model-level rows (including 1 external product); the full config detail (102 rows, excluding bots) is below.",
      "口径说明 ↗": "Method ↗",
      "ModelDial 雷达(modeldial.com/radar)第三方独立实测,分后端与测试、前端与交互、自主交付、视觉审美、可维护性五类评测,按 25% / 20% / 25% / 15% / 15% 加权为综合分(各 0-100)。":
        "ModelDial Radar (modeldial.com/radar) is independent third-party testing across backend & testing, frontend & interaction, autonomous delivery, visual aesthetics and maintainability, weighted 25% / 20% / 25% / 15% / 15% into a composite (each 0–100).",
      "同一模型按推理强度分档多次测试,主榜取最高分配置;「配置」列为源站条数,展开「全部配置明细」可看逐条成绩。源站「包含 Bot」默认关闭,本页同样不含 Bot。":
        "Each model is tested at several effort levels and the main board takes its best configuration. The “Configs” column is the source's row count; expand “All configurations” for per-row results. The source's “Include bots” toggle is off by default, and bots are excluded here too.",
      "源站主榜含外部产品参考条目(如 Gemini 4 Argon),带「外部」标记;源站标其 api_model_ranking_eligible=false,不与 API 模型排名同口径。":
        "The source main board includes external product reference entries (e.g. Gemini 4 Argon) with an “External” badge; the source marks api_model_ranking_eligible=false, so they are not on the same basis as the API model ranking.",
      "本页费用与耗时取源站五轴汇总口径;外部产品为自报耗时、费用常缺。各模型之间口径一致,可直接横向比较。":
        "Cost and latency here use the source's five-axis total; external products report latency themselves and often have no cost. Values are consistent across models and directly comparable.",
      "计入总览综合分(十一组等权,权重 9.1%)与命中数(分母 9);数据授权 CC BY 4.0,为快照,不代表绝对评价。":
        "Counts toward the overview composite (equal weight, 10%) and coverage (denominator 9). Data is CC BY 4.0 licensed and is a snapshot, not an absolute verdict.",
      "该席位由移出计分组的 NL2Repo-Bench(原 9%)调整而来,2026-09-21 随「第三方实测」组整体上调(12%→16%),后随计分组扩展按比例回调至 12.9%;10 个计分组中第三方实测权重合计约 71.5%、榜单基准约 28.5%(按在场权重归一)。":
        "The slot comes from NL2Repo-Bench (formerly 9%), which left the scored set; it rose with the whole “Third-party tests” group on 2026-09-21 (12%→16%) and was scaled back to 12.9% as the scored set expanded. Across the 10 scored groups, third-party tests total about 71.5% and leaderboard benchmarks about 28.5% (normalized over the boards present).",
      "自 2026-09-20 起取消完整度奖励;在场榜单多少仅通过「缺失权重回流」体现。":
        "The completeness bonus was removed on 2026-09-20; how many boards a model covers now shows up only through missing weights flowing back.",
      "MiniMax-M3 本页约 $0.62(五轴汇总口径,费用完整度 partial);外部产品费用可能缺失,散点图仅画有费用条目。散点图 X 轴为参考费用(对数刻度),气泡面积编码五轴总耗时。":
        "MiniMax-M3 is about $0.62 here (five-axis total, cost coverage partial); external products may lack cost, so the scatter only plots entries with cost. The scatter's X axis is reference cost (log scale) and bubble area encodes five-axis total latency.",

      // ===== Arena of Bias 页 =====
      "前端作品社区盲评竞技场:同一道题匿名盲评两件作品,按 Bradley-Terry 估计偏好强度并折算到 Elo 刻度(1000 为平均水平)。":
        "A community blind-test arena for frontend builds: two builds for the same prompt are judged anonymously and Bradley-Terry estimates the preference strength, mapped onto an Elo scale (1000 = average).",
      "同一模型按推理强度分档多次测试,取最高分那一档计入综合分(权重 12%,属「第三方实测」组)。":
        "Each model is tested at several effort levels; its highest-scoring configuration counts toward the composite (weight 12%, in the “Third-party tests” group).",
      "推理强度": "Effort",
      "Elo 口径": "Elo basis",
      "同一道题匿名盲评两件作品,按 Bradley-Terry 估计偏好强度并折算到 Elo(1000 为平均水平,高 400 分约等于被偏好的机会高十倍);":
        "Two builds for the same prompt are judged anonymously and Bradley-Terry estimates the preference strength, mapped onto Elo (1000 = average; +400 points ≈ ten times the odds of being preferred);",
      " 为源站不确定区间。": " is the source's uncertainty interval.",
      "为源站不确定区间。": "is the source's uncertainty interval.",
      "字段说明": "Field notes",
      "「有效比较」为该档位的有效投票场次,「胜率」= 胜场 ÷ 有效比较,「覆盖任务」= 该模型在该档位参与过的题数,「档位」= 该模型在源站的配置(推理强度)条数;「暂定」表示源站标注有效比较不足 30 次。":
        "“Comparisons” is the number of valid votes for that configuration, “Win rate” = wins ÷ comparisons, “Tasks” is how many prompts the model entered at that configuration, and “Configs” is the model's configuration (effort) count on the source; “Provisional” marks source rows with fewer than 30 valid comparisons.",
      "入榜口径": "Board inclusion",
      "同一模型按推理强度分档多次测试,主榜取": "Each model is tested at several effort levels and the main board takes",
      "最高分那一档": "the highest-scoring configuration",
      "(与源站主榜一致);源站「非官方」条目(社区自跑的量化/改版权重与第三方 harness)已剔除。":
        "(matching the source main board); the source's “unofficial” entries (community-run quantised or modified weights and third-party harnesses) are excluded.",
      "已计入总览综合分(权重 10%,「第三方实测」组)与命中数,计分组共 9 组;本页展示 76 个模型、源站快照 35527 次有效比较 / 118 道题。":
        "Counted in the overview composite (weight 10%, in the “Third-party tests” group) and coverage across 9 scored groups; this page shows 76 models from a source snapshot of 35,527 valid comparisons over 118 prompts.",
      "亿模亿样 · 模型效果对比 ↗": "Arena of Bias · model comparison ↗",
      "公开 API ↗": "Public API ↗",
      "亿模亿样前端作品社区盲评:同题两件作品匿名盲评,按 Bradley-Terry 估计偏好强度折算 Elo(1000 为平均,高 400 分约等于被偏好机会高十倍),并给出 ±95% 区间。":
        "Arena of Bias is a community blind test for frontend builds: two builds for the same prompt are judged anonymously, Bradley-Terry estimates the preference strength and maps it to Elo (1000 = average; +400 points ≈ ten times the odds of being preferred), with a ±95% interval.",
      "同一模型按推理强度分档多次测试,主榜取最高分档;源站「非官方」条目(量化/改版权重、第三方 harness)已剔除。":
        "Each model is tested at several effort levels and the main board takes its highest-scoring configuration; the source's “unofficial” entries (quantised or modified weights, third-party harnesses) are excluded.",
      "有效比较为投票场次;胜率 = 胜场 ÷ 有效比较;覆盖任务为参与题数;有效比较不足 30 次标注「暂定」。":
        "Comparisons are vote counts; win rate = wins ÷ comparisons; tasks are the prompts entered; fewer than 30 comparisons is marked “Provisional”.",
      "计入总览综合分(十一组等权,权重 9.1%)与命中数(分母 9),2026-10-16 起接替下线的 AI 能力专项测试;数据为快照,不代表绝对评价。":
        "Counts toward the overview composite (equal weight, 10%) and coverage (denominator 9), replacing the retired AI capability test from 2026-10-16. Data is a snapshot, not an absolute verdict.",
      "源站为客户端渲染的静态站,本站直接读取其公开接口": "The source is a client-rendered static site, so this site reads its public endpoint directly",
      ",按模型聚合后每日刷新。": " and aggregates per model on a daily refresh.",
      "Elo 与 ±95% 不确定区间均来自源站;主榜为配置聚合后的最高分档,「档位」列为该模型在源站的配置条数。":
        "Elo and the ±95% interval come from the source; the main board is the highest-scoring configuration after aggregating configs, and the “Configs” column is the model's configuration count on the source.",

      // ===== AI Coding Daily 页 =====
      "AI Coding Daily(Povilas Korop 个人实测站):每个模型在 7 个真实项目上跑 27 个 prompt(全站累计 2000+ 次运行),每个 prompt 从项目全新副本起步、模型看不到隐藏测试、无人工反馈;":
        "AI Coding Daily (independent site run by Povilas Korop): each model runs 27 prompts across 7 real projects (2,000+ runs on the site overall). Every prompt starts from a fresh copy of the project, the model cannot see the hidden tests, and there is no human feedback;",
      "总分为 Laravel 代码质量(20)+ React-TS 代码质量(20)+ Bug Finding(10)+ Edge-case Testing(20)四轴之和(0-70),另记每 prompt 平均成本与耗时。":
        "The total is the sum of four axes — Laravel code quality (20) + React-TS code quality (20) + Bug Finding (10) + Edge-case Testing (20) — out of 70, with average cost and time per prompt also recorded.",
      "分数越高越好,成本/耗时越低越优。": "Higher scores are better; lower cost and latency are better.",
      "总分 0-70 = Laravel 代码质量 20 + React-TS 代码质量 20 + Bug Finding 10 + Edge-case Testing 20;每个 prompt 从项目全新副本起步、模型看不到隐藏测试、无人工反馈,同一模型按推理档位与 harness 组合多次实测,主榜取最高总分配置。":
        "Total 0–70 = Laravel code quality 20 + React-TS code quality 20 + Bug Finding 10 + Edge-case Testing 20. Every prompt starts from a fresh copy of the project, the model cannot see the hidden tests, and there is no human feedback; each model is tested across effort levels and harnesses and the main board takes its highest-scoring configuration.",
      "混口径提醒": "Mixed harnesses",
      "每 prompt": "per-prompt",
      "平均值(非每模型总测试成本);源站对 8 个模型未给成本(显示「—」),这些条目不进散点图。":
        "averages (not a model's total testing cost); the source gives no cost for 8 models (shown as “—”) and those rows stay out of the scatter.",
      "已计入总览综合分(「第三方实测」计分组之一,权重 7.4%)与命中数(分母 11);上表为模型级 34 条,下方为全部实测配置明细 51 条。":
        "Counted in the overview composite (one of the “Third-party tests” groups, weight 7.4%) and coverage (out of 10). The table above holds 34 model-level rows; all 51 tested configurations are below.",
      "方法论与计分公式 ↗": "Methodology and scoring ↗",
      "· 源站按周更新": "· updated weekly on the source",
      "AI Coding Daily(aicodingdaily.com),主办方为独立开发者 Povilas Korop,不是被评厂商之一;每个模型在 7 个真实项目上跑 27 个 prompt,源站累计 2000+ 次运行。":
        "AI Coding Daily (aicodingdaily.com) is run by independent developer Povilas Korop, who is not one of the evaluated vendors; each model runs 27 prompts across 7 real projects, 2,000+ runs in total on the source.",
      "总分 0-70 = Laravel 代码质量 20 + React-TS 代码质量 20 + Bug Finding 10 + Edge-case Testing 20;每个 prompt 从项目全新副本起步,模型看不到隐藏测试,无人工反馈。":
        "Total 0–70 = Laravel code quality 20 + React-TS code quality 20 + Bug Finding 10 + Edge-case Testing 20. Every prompt starts from a fresh copy of the project, the model cannot see the hidden tests, and there is no human feedback.",
      "的 agent harness 上(Codex CLI / Claude Code / OpenCode / Cursor / Devin / Antigravity / DeepSeek Harness),分数同时反映模型能力与脚手架质量。":
        "agent harness (Codex CLI / Claude Code / OpenCode / Cursor / Devin / Antigravity / DeepSeek Harness), so scores reflect both model and scaffold quality.",
      "计入总览综合分(十一组等权,权重 9.1%)与命中数(分母 11);数据为快照,不代表绝对评价。":
        "Counts toward the overview composite (equal weight, 10%) and coverage (out of 10). Data is a snapshot, not an absolute verdict.",
      "按站内判据(主办方是否被评厂商自身)独立第三方实测榜计入综合分;因 harness 逐模型混杂、且与同为编码 agent 实测的 ModelDial(12.9%)存在重复计量,2026-10-19 入组时取 10%,2026-11-24 随十组归一回调至 7.4%,与 2026-09-24 无机酸前端实测入组时的处理同法。":
        "Under this site's rule (is the organiser one of the evaluated vendors?), independent third-party boards count toward the composite. Because the harness varies by model and overlaps with ModelDial (12.9%), which also measures coding agents, the seat started at 10% on 2026-10-19 and was scaled to 7.4% when the scored groups were renormalised to 10 on 2026-11-24 — the same treatment applied when the Wujisuan frontend test joined on 2026-09-24.",
      "平均值,不是每模型整轮测试成本;源站对部分模型未给成本(显示「—」),这些条目不进散点图但仍在下表。":
        "averages, not a model's cost for a full test round; the source gives no cost for some models (shown as “—”), which stay out of the scatter but remain in the table.",
      "源站按周更新,本页「源站发布」取页面 Last update 标注,「本站抓取」为每日刷新时间。":
        "The source updates weekly; “Source published” takes the page's Last update marker and “fetched” is this site's daily refresh time.",

      // ===== 权威基准页:页头说明 =====
      "以下权威基准数据按渠道优先级合并:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像,低层级仅补缺不覆盖;":
        "Reference benchmark data below is merged by channel priority: official measured board > vendor release (paper / release page) > third-party aggregators and mirrors, where lower tiers only fill gaps and never override;",
      "AI Release Tracker 聚合页(T3)亦按此只补各基准缺失模型。":
        "the AI Release Tracker aggregator (T3) likewise only fills models each benchmark is missing.",
      "其中 DeepSWE、Terminal-Bench(4.0/3.0/2.1,单章节内可切换版本查看,默认 4.0)、HLE 与 ModelDial 雷达计入总览综合分与命中数(TB 优先以最高版本为代表,其中 2.1 为厂商发布/归一化自报分口径;":
        "DeepSWE, Terminal-Bench (4.0/3.0/2.1, switchable within the section, 4.0 by default), HLE and ModelDial Radar count toward the overview composite and coverage (Terminal-Bench is represented by its highest version, and 2.1 uses vendor-published / normalised self-reported scores;",
      "HLE 统一无工具闭卷口径;":
        "HLE uses a unified closed-book, no-tools protocol;",
      "ModelDial 见独立标签页),其余(APEX-1 / NL2Repo-Bench / ProgramBench / Code Migration / Vibe Code Bench / CursorBench / FrontierCode / FrontierCode-AA 2.0 / FrontierSWE / AA Coding Agent Index / AutomationBench / ARC-AGI-2 / FrontierMath v2 / CritPt / CAD Arena 及 TB-Science/OSWorld/ALE/ARC-AGI-3/BenchCAD 1.0/BenchCAD 2.1)为展示型参考数据;":
        "see ModelDial's own tab); the rest (APEX-1 / NL2Repo-Bench / ProgramBench / Code Migration / Vibe Code Bench / CursorBench / FrontierCode / FrontierCode-AA 2.0 / FrontierSWE / AA Coding Agent Index / AutomationBench / ARC-AGI-2 / FrontierMath v2 / CritPt / CAD Arena plus TB-Science / OSWorld / ALE / ARC-AGI-3 / BenchCAD 1.0 / BenchCAD 2.1) are reference data for display;",
      "NL2Repo-Bench 自 2026-09-19 起由计入改为仅展示。":
        "NL2Repo-Bench moved from counted to display-only on 2026-09-19.",
      "某基准源站未发布新数据时,数字保持不变。":
        "When a benchmark's source publishes no new data, its numbers stay unchanged.",
      // 榜单状态标注(BenchLeader 基准目录):章节标题旁的状态胶囊与页头脚注
      "标题旁的状态(活跃 / 接近饱和 / 已饱和 / 已退役)参考":
        "The status beside each title (Active / Near-saturated / Saturated / Retired) follows the",
      "BenchLeader 基准目录": "BenchLeader benchmark catalogue",
      "(data as of 2026-12-02),仅提示该榜是否还能区分模型;分数不取自该目录,仍以各基准发布方为准。":
        "(data as of 2026-12-02) and only hints whether the board can still separate models; scores are not taken from that catalogue and remain those of each publisher.",
      "活跃": "Active",
      "接近饱和": "Near-saturated",
      "已饱和": "Saturated",
      "已退役": "Retired",

      // ===== 权威基准页:章节小标(大纲卡片) =====
      "长程软件工程": "Long-horizon software engineering",
      "终端命令行任务": "Terminal command-line tasks",
      "科研工作流": "Research workflows",
      "长时程桌面计算机使用": "Long-horizon desktop computer use",
      "真实专业工作流": "Real professional workflows",
      "跨应用业务工作流": "Cross-app business workflows",
      "交互式智能体推理": "Interactive agent reasoning",
      "程序化 CAD 生成": "Procedural CAD generation",
      "专业工作产出": "Professional work output",
      "无工具口径": "No-tool basis",
      "长程仓库生成": "Long-horizon repository generation",
      "cleanroom 程序重建": "Cleanroom program reconstruction",
      "跨语言程序重写": "Cross-language program rewriting",
      "编码 Agent 实测": "Coding agent testing",
      "生产级代码质量": "Production-grade code quality",
      "生产级代码质量 · AA 复测 · 仅展示": "Production-grade code quality · AA rerun · display only",
      "编码 Agent 综合指数": "Coding agent composite index",
      "计": "Scored",
      "Pass@1 排行": "Pass@1 ranking",
      "成本 vs 成绩(气泡=步数)": "Cost vs score (bubble = steps)",
      "全部档位明细": "All configurations",
      "耗时/任务": "Time/task",
      "注": "note",

      // ===== 权威基准页:章节标签与版本切换 =====
      "长程软件工程 · 计入总览 · 主基准": "Long-horizon SWE · counts toward overview · primary",
      "终端命令行任务 · 计入总览 · 版本切换": "Terminal tasks · counts toward overview · versions",
      "科研工作流 · 仅展示": "Research workflows · display only",
      "长时程桌面计算机使用 · 仅展示": "Long-horizon desktop use · display only",
      "真实专业工作流 · 仅展示": "Real professional workflows · display only",
      "真实专业工作流 · 仅展示 · 版本切换": "Real professional workflows · display only · versions",
      "跨应用业务工作流 · 仅展示": "Cross-app business workflows · display only",
      "交互式智能体推理 · 仅展示": "Interactive agent reasoning · display only",
      "抽象模式推理 · 仅展示": "Abstract pattern reasoning · display only",
      "私有高难数学 · 仅展示": "Private hard mathematics · display only",
      "研究级物理推理 · 仅展示": "Research-level physics · display only",
      // 左侧大纲副标题取章节标签的第一段,这些短语需单独收录(缺失时英文站会回落成中文)
      "抽象模式推理": "Abstract pattern reasoning",
      "私有高难数学": "Private hard mathematics",
      "研究级物理推理": "Research-level physics",
      "无工具": "No tools",
      "研究生级科学问答": "Graduate-level science Q&A",
      "超长周期软件工程": "Ultra-long-horizon software engineering",
      "程序化 CAD 生成 · 仅展示": "Procedural CAD generation · display only",
      "程序化 CAD Core": "Procedural CAD Core",
      "程序化 CAD Core · 仅展示": "Procedural CAD Core · display only",
      "金融·编码·法律·税务 GDP 加权 · 仅展示": "Finance · coding · legal · tax, GDP-weighted · display only",
      "金融分析师任务 · 仅展示": "Finance analyst tasks · display only",
      "金融各子行业 GDP 加权 · 仅展示": "Finance sub-sectors, GDP-weighted · display only",
      "Excel 财务建模 · 仅展示": "Excel financial modelling · display only",
      "企业税务研究 · 仅展示": "Corporate tax research · display only",
      "模型后训练能力 · 仅展示": "Post-training capability · display only",
      "CS 研究型任务 · 仅展示": "Computer-science research tasks · display only",
      "设计作品人工投票 · 仅展示": "Human-voted design arena · display only",
      "模型自我改进 · 仅展示": "Model self-improvement · display only",
      "专业工作产出 · 仅展示": "Professional work output · display only",
      "无工具口径 · 计分": "No-tool basis · scored",
      "长程仓库生成 · 仅展示": "Long-horizon repo generation · display only",
      "cleanroom 程序重建 · 仅展示": "Cleanroom reconstruction · display only",
      "跨语言程序重写 · 仅展示": "Cross-language rewriting · display only",
      "编码 Agent 实测 · 仅展示": "Coding agent testing · display only",
      "生产级代码质量 · 仅展示": "Production-grade code quality · display only",
      "生产级代码质量 · 仅展示 · 版本切换": "Production-grade code quality · display only · versions",
      "超长周期软件工程 · 仅展示": "Ultra-long-horizon software engineering · display only",
      "编码 Agent 综合指数 · 仅展示": "Coding agent composite index · display only",
      "4.0 主榜": "4.0 main",
      "3.0 备选": "3.0 alt",
      "2.1 历史": "2.1 legacy",
      "Terminal-Bench 版本切换": "Terminal-Bench version switch",
      "Agents' Last Exam 版本切换": "Agents' Last Exam version switch",
      "FrontierCode 版本切换": "FrontierCode version switch",
      "Vision2Code(图像→CadQuery 代码,主指标 total = 64³ 体素 IoU×exec%)":
        "Vision2Code (image → CadQuery code; primary metric total = 64³ voxel IoU × exec%)",
      "Vision QA(渲染图数值几何推理)": "Vision QA (numeric geometric reasoning on renders)",
      "Code QA(CadQuery 源码数值几何推理)": "Code QA (numeric geometric reasoning on CadQuery source)",
      "标准 2.1 harness（60 轮 / 每题 50 万输出 token / 推理跨轮保留；5 次通过均值，±95%）":
        "Standard 2.1 harness (60 rounds / 500k output tokens per case / reasoning carried across rounds; mean of 5 passes, ±95%)",
      "自定义 harness（Claude Code / Codex 等；不同 harness 分数不可横比，与标准榜分列）":
        "Customized harness (Claude Code / Codex etc.; scores across harnesses are not comparable and kept apart from the standard board)",
      "成本/题": "Cost / case",

      // ===== 套餐对比页 =====
      "codingplan.fyi「额度/价格对比」快速对比快照:按固定精选模型分列的套餐比价(月价 / 综合单价 / 实测月用量)。":
        "A quick-comparison snapshot of codingplan.fyi's quota/price view: plans side by side for fixed curated models (monthly price / blended unit price / measured monthly usage).",
      "综合单价(¥/亿 Token)与月用量为源站实测/计算值,按综合单价升序排列;完整套餐筛选与购买入口请前往源站查看。":
        "Blended unit price (¥ per 100M tokens) and monthly usage are measured or calculated by the source and sorted by unit price ascending; for full plan filtering and purchase links, see the source site.",
      "codingplan.fyi「额度/价格对比」的快速对比快照,按精选模型分列、每列按综合单价升序,随全站每日刷新。":
        "A quick-comparison snapshot of codingplan.fyi's quota/price view, one column per curated model sorted by blended unit price and refreshed with the rest of the site daily.",
      "综合单价为 ¥/亿 Token,统一按 95% 缓存命中 + 0.5% 输出构造;月价为连续包月价,按量调用行无月用量。":
        "Blended unit price is ¥ per 100M tokens, built on 95% cache hits + 0.5% output; monthly prices are recurring subscriptions, and usage-based rows have no monthly usage.",
      "[谷] / [峰] 为错峰/高峰时段档,[高速] 为高速服务档;默认仅精选平台,可切换显示全部;推广跳转链接已去除。":
        "[Off-peak] / [Peak] mark discounted or peak-hour slots and [Hi-speed] the high-speed service tier; by default only featured platforms show, with a switch to show all; referral links are stripped.",
      "DeepSeek V4 Flash 0731 / DeepSeek V4.1 Flash / GLM 5.3 Flash / GPT 5.6 Luna,以及甜品级、SOTA 两组多模型对比。":
        "DeepSeek V4 Flash 0731 / DeepSeek V4.1 Flash / GLM 5.3 Flash / GPT 5.6 Luna, plus two multi-model comparisons for sweet-spot and SOTA models.",
      "精选平台覆盖阿里·百炼 / 智谱 / 字节·方舟 / Codex / Claude / DeepSeek / Kimi / MiniMax / OpenCode 九家。价格为快照口径,可能滞后于平台官网;完整筛选与购买入口请前往":
        "Featured platforms cover nine providers: Alibaba Bailian / Zhipu / ByteDance Ark / Codex / Claude / DeepSeek / Kimi / MiniMax / OpenCode. Prices are snapshot values and may lag the platforms' own sites; for full filtering and purchase links see",
      "套餐比价快照：按用量、缓存占比、品牌、购买地区与使用时段筛选全部在售套餐，对比月费、月可用额度、每亿单价与官方价折扣，并支持性价比排序；另保留精选模型分列对比，实测额度目录来自 ModelDial 订阅额度页。":
        "Plan-comparison snapshot: filter all on-sale plans by monthly usage, cache share, model brand, purchase region and usage time, and compare monthly fee, usable quota, ¥ per 100M tokens and the official-price ratio, with value sorting; the curated-model comparison is also kept, and the measured-quota catalog comes from ModelDial's subscription page.",
      "套餐比价快照：按用量、缓存占比、平台、品牌、购买地区与使用时段筛选全部在售套餐，对比月费、月可用额度、每亿单价与官方价折扣，并支持性价比排序；另保留精选模型分列对比，ModelDial 平台与额度数据已并入全部套餐。":
        "Plan-comparison snapshot: filter all on-sale plans by monthly usage, cache share, platform, model brand, purchase region and usage time, and compare monthly fee, usable quota, ¥ per 100M tokens and the official-price ratio, with value sorting; the curated-model comparison is also kept, and ModelDial's platform and quota data is merged into all plans.",
      "套餐比价快照：按用量、缓存占比、品牌、购买地区与使用时段筛选全部在售套餐，对比月费、月可用额度、每亿单价与官方价折扣，并支持性价比排序；另保留精选模型分列对比，ModelDial 平台与额度数据已并入全部套餐。":
        "Plan-comparison snapshot: filter all on-sale plans by monthly usage, cache share, model brand, purchase region and usage time, and compare monthly fee, usable quota, ¥ per 100M tokens and the official-price ratio, with value sorting; the curated-model comparison is also kept, and ModelDial's platform and quota data is merged into all plans.",
      "套餐比价快照：按用量、缓存占比、品牌、购买地区与使用时段筛选全部在售套餐，对比月费、月可用额度、每亿单价与官方价折扣；另保留精选模型分列对比。":
        "Plan-comparison snapshot: filter all on-sale plans by monthly usage, cache share, model brand, purchase region and usage time, and compare monthly fee, usable quota, ¥ per 100M tokens and the official-price ratio; the curated-model comparison is also kept.",
      "套餐比价快照：精选模型分列对比 + 全部在售套餐（月费 / 每模型 4 档缓存占比下的月可用额度 / ¥每亿单价）。":
        "Plan pricing snapshot: curated-model comparison plus all on-sale plans (monthly fee / usable quota at four cache shares / ¥ per 100M tokens).",
      "视图": "View",
      "全部套餐": "All plans",
      "缓存占比": "Cache share",
      "月费": "Monthly fee",
      "每亿单价": "¥ per 100M",
      "可用额度": "Usable quota",
      "月可用额度": "Monthly usable quota",
      "平台": "Platform",
      "全部平台": "All platforms",
      "购买受限": "Restricted",
      "补充": "Supplement",
      "实测": "Measured",
      "单值": "Single value",
      "收起": "Collapse",
      "平台 / 套餐 / 月费": "Platform / plan / monthly fee",
      "模型 · 档位": "Model · tier",
      "全部套餐 + 精选模型": "All plans + curated models",
      "全部套餐 + 精选模型 + 实测额度": "All plans + curated models + measured quotas",
      "全部套餐（含 ModelDial 额度）+ 精选模型": "All plans (with ModelDial quotas) + curated models",
      "智谱 GLM": "Zhipu GLM",
      "通义千问": "Qwen",
      "小米 MiMo": "Xiaomi MiMo",
      "腾讯混元": "Tencent Hunyuan",
      "阶跃星辰": "StepFun",
      "豆包": "Doubao",
      "讯飞星火": "iFlytek Spark",
      "商汤": "SenseTime",
      "当前筛选下暂无可比较的套餐。": "No comparable plans under this filter.",
      "套餐视图": "Plan view",
      "套餐排序": "Plan sort",
      "对比平台范围": "Platform scope",
      "套餐比价": "Plan comparison",
      "分享此页": "Share this page",
      "已复制链接": "Link copied",
      "每月用量": "Monthly usage",
      "选平台": "Platforms",
      "不限平台": "All platforms",
      "收起平台": "Collapse platforms",
      "选模型": "Models",
      "具体模型": "Specific model",
      "全部模型": "All models",
      "不限模型": "All models",
      "的模型 · 数字是能用它的套餐数；可选最多 4 个。":
        "models · the number is how many plans can use it; select up to 4.",
      "月费上限": "Monthly fee cap",
      "不限": "No limit",
      "清除": "Clear",
      "不限品牌": "All brands",
      "收起品牌": "Collapse brands",
      "在哪买": "Where to buy",
      "国内能直接买": "Buy in China",
      "全球": "Worldwide",
      "什么时候用": "When you use it",
      "白天为主": "Mostly daytime",
      "主要在夜间用": "Mostly at night",
      "国内能买的加上要海外付款的，全部一起比": "Plans purchasable in China plus those needing overseas payment, all compared",
      "只显示国内可直接购买的套餐": "Only plans purchasable directly in China",
      "夜间谷时档位优先": "Night off-peak tiers first",
      "白天高峰档位优先": "Daytime peak tiers first",
      "能用多少": "Usable quota",
      "官方价几折": "% of official price",
      "实测额度": "Measured quotas",
      "ModelDial 额度": "ModelDial quotas",
      "ModelDial 订阅目录：新平台/档位整包追加；已有套餐只补缺失模型，已有模型保留原缓存档位额度":
        "ModelDial catalog: new platforms/tiers are appended in full; existing plans only add missing models and keep their original cache-tier quotas",
      "额度口径": "Quota basis",
      "月均实测": "Measured monthly",
      "月均额度": "Monthly average",
      "性价比最高": "Best value",
      "API 等值/月": "API value/mo",
      "估算": "Estimated",
      "旧订阅": "Legacy",
      "按每 ¥1 可用月 Token 排序（每亿单价最低）":
        "Sort by monthly tokens per ¥1 (lowest ¥ per 100M)",
      "源站标记为旧订阅，可能已停止新购":
        "The source marks this as a legacy subscription, possibly closed to new purchases",
      "源站月均可用 Token；周套餐按 52/12 折算，不做缓存档位换算。":
        "Source monthly-average usable tokens; weekly plans use 52/12 conversion and are not remapped across cache tiers.",
      "ModelDial 实测目录：月额度为源站月均可用 Token（周额度按 52/12 折算），不做缓存档位换算；性价比 = 月可用 Token ÷ 月费，越高越划算。":
        "ModelDial measured catalog: monthly quota is the source's monthly-average usable tokens (weekly quota × 52/12), with no cache-tier remapping; value = monthly usable tokens ÷ monthly fee, higher is better.",
      "「实测额度」目录来自 ModelDial 订阅额度页(21 个平台 / 68 个套餐):月额度为源站月均可用 Token,周套餐按 52/12 折算,不做缓存档位换算;行内「实测/估算」沿用源站口径,「API 等值」为源站按官方 API 价折算;性价比 = 月可用 Token ÷ 月费,越高越划算。":
        "The “Measured quotas” catalog comes from ModelDial's subscription page (21 platforms / 68 plans): monthly quota is the source's monthly-average usable tokens; weekly plans use 52/12 conversion with no cache-tier remapping. “Measured/Estimated” follows the source basis, and “API value” is the source's conversion at official API prices. Value = monthly usable tokens ÷ monthly fee, higher is better.",
      "订阅额度已并入「全部套餐」:49 个档位并入已有套餐(只补缺失模型,不覆盖原有缓存档位),19 个新平台/档位作为套餐追加;月额度为源站月均可用 Token,周套餐按 52/12 折算,无官方三段价的单值行只在 95% 档显示;行内「实测/估算」沿用源站口径;性价比 = 每 ¥1 可买到的月可用 Token 最多。":
        "Subscription quotas are merged into “All plans”: 49 tiers are merged into existing plans (adding only missing models without overriding existing cache tiers), and 19 new platforms/tiers are appended. Monthly quota is the source's monthly-average usable tokens; weekly plans use 52/12 conversion, and single-value rows without an official three-part price appear only at the 95% cache tier. “Measured/Estimated” follows the source basis; value = monthly usable tokens per ¥1, higher is better.",
      "主模型": "Main model",
      "置顶": "Pinned",
      "选中具体模型后，该模型的所有档位行（谷/峰/厂直供等）置顶；套餐是否够用按该模型在当前缓存档位下的最高额度判断，其余模型可展开。":
        "After selecting a model, all of its tier rows (off-peak/peak/direct-supply, etc.) are pinned; coverage is judged by its highest quota at the current cache share, and other models can be expanded.",
      "选中具体模型后，该模型的所有档位行（谷/峰/厂直供等）置顶；套餐是否够用按该模型在当前缓存与所选时段下的最高额度判断，其余模型可展开。":
        "After selecting a model, all of its tier rows (off-peak/peak/direct-supply, etc.) are pinned; coverage is judged by its highest quota at the current cache share and usage time, and other models can be expanded.",
      "选中具体模型后，该模型的所有档位行置顶；套餐是否够用按所选模型在当前缓存档位下的最高额度判断；「实测」为补充源实测/官方口径，「单值」为源站只给单一额度、不参与档位换算；已下架套餐不展示，受限套餐标「购买受限」。":
        "After selecting a model, all of its tier rows are pinned; coverage is judged by its highest quota at the current cache share. “Measured” marks the supplement source's measured/official values, “Single value” means the source gives only one quota figure that cannot be converted across cache tiers; delisted plans are hidden and restricted plans are marked “Restricted”.",
      "选中具体模型后，该模型的所有档位行置顶；套餐是否够用按所选模型在当前缓存与所选时段下的最高额度判断；「实测」为补充源实测/官方口径，「单值」为源站只给单一额度、不参与档位换算；已下架套餐不展示，受限套餐标「购买受限」。":
        "After selecting a model, all of its tier rows are pinned; coverage is judged by its highest quota at the current cache share and usage time. “Measured” marks the supplement source's measured/official values, “Single value” means the source gives only one quota figure that cannot be converted across cache tiers; delisted plans are hidden and restricted plans are marked “Restricted”.",
      "「每月用量」用于判断套餐是否够用并生成推荐排序;缓存占比按 0% / 50% / 95% / 99% 换算月可用额度(输出固定 0.5%);品牌、购买地区与使用时段会改变候选套餐与置顶行。":
        "“Monthly usage” decides whether a plan covers the need and drives the recommended order; cache share converts usable monthly quota at 0% / 50% / 95% / 99% (output fixed at 0.5%); brand, purchase region and usage time change the candidate plans and pinned rows.",
      "「每月用量」用于判断套餐是否够用并生成推荐排序;缓存占比按 0% / 50% / 95% / 99% 换算月可用额度(输出固定 0.5%);品牌/购买地区改变候选套餐，使用时段决定够用判断采用的峰/谷档位。":
        "“Monthly usage” decides whether a plan covers the need and drives the recommended order; cache share converts usable monthly quota at 0% / 50% / 95% / 99% (output fixed at 0.5%); brand/purchase region narrow the candidate plans, and usage time decides whether peak or off-peak tiers are used for coverage.",
      "官方价折扣": "Official-price ratio",
      "能用得最多": "Most usable quota",
      "每亿单价最低": "Cheapest per 100M",
      "购买地区": "Purchase region",
      "使用时段": "Usage time",
      "月可用额度按 0% / 50% / 95% / 99% 缓存占比换算(输出固定 0.5%);「每月用量」只用于判断是否够用与推荐排序,不改变显示的额度;官方价折扣 = 套餐每亿单价 ÷ 同模型官方 API 每亿价,越低越划算。":
        "Usable quota is converted at 0% / 50% / 95% / 99% cache share (output fixed at 0.5%); “Monthly usage” only decides coverage and the recommended order, not the displayed quota; official-price ratio = plan ¥ per 100M ÷ the same model's official API ¥ per 100M, lower is better.",
      "月可用额度按 0% / 50% / 95% / 99% 缓存占比换算(输出固定 0.5%);只有单一额度的套餐只在 95% 档显示;「每月用量」只用于判断是否够用与推荐排序,不改变显示的额度;官方价折扣 = 套餐每亿单价 ÷ 同模型官方 API 每亿价,越低越划算。":
        "Usable quota is converted at 0% / 50% / 95% / 99% cache share (output fixed at 0.5%); plans with only a single quota figure appear only at 95%; “Monthly usage” only decides coverage and the recommended order, not the displayed quota; official-price ratio = plan ¥ per 100M ÷ the same model's official API ¥ per 100M, lower is better.",
      "偶尔用": "Occasional",
      "天天写代码": "Daily coding",
      "整天跑 Agent": "All-day agents",
      "每次都是新问题": "Every prompt is new",
      "聊天为主": "Mostly chat",
      "写代码常见": "Common for coding",
      "长时间跑 Agent": "Long agent runs",
      "额度补充": "Quota supplement",
      "主模型取品牌/时段筛选后官方价最高的一行,其余模型可展开;「实测」为补充源实测/官方口径,「单值」为源站只给单一额度、不参与档位换算;已下架套餐不展示,受限套餐标「购买受限」。":
        "The main model is the highest official-price row remaining after brand/time filters; other models can be expanded. “Measured” marks the supplement source's measured/official values, “Single value” means the source gives only one quota figure that cannot be converted across cache tiers; delisted plans are hidden and restricted plans are marked “Restricted”.",
      "要点速览 · 筛选口径与数据来源可展开": "Key points · expand for filters and data sources",
      "筛选": "Filters",
      "折扣": "Discount",
      "「每月用量」用于判断套餐是否够用并生成推荐排序;缓存占比按 0% / 50% / 95% / 99% 换算月可用额度(输出固定 0.5%);品牌、购买地区与使用时段会改变主模型与候选套餐。":
        "“Monthly usage” decides whether a plan covers the need and drives the recommended order; cache share converts usable monthly quota at 0% / 50% / 95% / 99% (output fixed at 0.5%); brand, purchase region and usage time change the main model and candidate plans.",
      "官方价折扣 = 套餐每亿单价 ÷ 同模型官方 API 每亿价,数值越低越划算;约一半行有可核实的官方三段价,其余显示 —。":
        "Official-price ratio = plan ¥ per 100M ÷ the same model's official API ¥ per 100M; lower is better. About half of the rows have a verifiable official three-part price; the rest show —.",
      "展开筛选口径、精选模型与数据来源": "Show filter basis, curated models and data sources",
      "按所选品牌与时段筛出候选后,取官方 API 价最高的一行作为主模型(近似主推/最强),其余模型可展开查看。":
        "After filtering by brand and time, the highest official-priced row becomes the main model (approximating the flagship/strongest), and other models can be expanded.",
      "月可用额度按 0% / 50% / 95% / 99% 缓存占比换算(输出固定 0.5%),默认 95%;「实测」为补充源实测/官方口径,「单值」为源站只给单一额度、不参与档位换算。":
        "Usable quota is converted at 0% / 50% / 95% / 99% cache share (output fixed at 0.5%), default 95%; “Measured” marks the supplement source's measured/official values, “Single value” means the source gives only one quota figure that cannot be converted across cache tiers.",
      "每亿单价 = 折算月费 ÷ 当前档位月可用额度(亿);已下架套餐不展示,受限套餐标记「购买受限」;推广跳转已去除。":
        "¥ per 100M = converted monthly fee ÷ usable quota (in 100M tokens) at the current cache share; delisted plans are hidden, restricted plans are marked “Restricted”, and referral links are stripped.",
      "套餐与月价来自 codingplan.fyi(开源 MIT),额度由 realapipricing.com(开源 MIT)补充实测值;随全站每日刷新。":
        "Plans and monthly prices come from codingplan.fyi (open-source, MIT); quotas are supplemented with measured values from realapipricing.com (open-source, MIT). Refreshed with the rest of the site daily.",
      "「每月用量」决定套餐是否够用与推荐排序,折叠预览优先展示额度够用的模型;缓存占比按 0% / 50% / 95% / 99% 换算月可用额度(输出固定 0.5%);平台/品牌/购买地区改变候选套餐，使用时段决定够用判断采用的峰/谷档位。":
        "“Monthly usage” decides coverage and the recommended order, and previews prioritize models with enough quota; cache share converts monthly usable quota at 0% / 50% / 95% / 99% (output fixed at 0.5%); platform, brand and purchase region narrow the candidate plans, while usage time decides whether peak or off-peak tiers are used for coverage.",
      "新增「性价比」排序 = 每 ¥1 可买到的月可用 Token 最多(等价于每亿单价最低);ModelDial 单值额度没有缓存档位,按源站月均额度直接比较。":
        "The new “Value” sort ranks by monthly usable tokens per ¥1 (equivalent to the lowest ¥ per 100M); ModelDial single-value quotas have no cache tiers and compare the source's monthly-average quota directly.",
      "ModelDial 订阅目录(21 个平台 / 68 个套餐)已并入「全部套餐」:平台、套餐名与月价能确认同款的,按别名并入已有套餐并只补该套餐缺失的模型,不覆盖原有缓存档位;Kiro / WorkBuddy / Cline / OpenDesign / X Subscription · Cursor 等无对应档位作为新套餐追加。月额度为源站月均可用 Token,周套餐按 52/12 折算;第三方平台含共享额度池,模型额度不一定可相加。":
        "ModelDial's subscription catalog (21 platforms / 68 plans) is merged into “All plans”: plans with a confirmed platform, name and monthly-price match use aliases, adding only models the plan does not already have without overriding existing cache tiers; tiers without a match — such as Kiro / WorkBuddy / Cline / OpenDesign / X Subscription · Cursor — are appended as new plans. Monthly quota is the source's monthly-average usable tokens, and weekly plans use 52/12 conversion; third-party platforms contain shared quota pools, so per-model quotas are not necessarily additive.",
      "选中品牌或具体模型后，折叠预览只展示相关档位，所选模型的档位行置顶；套餐是否够用按所选模型在当前缓存与所选时段下的最高额度判断，其余模型可展开。":
        "After selecting a brand or specific model, the collapsed preview shows only matching tiers and pins the selected model\'s rows; coverage uses the selected model\'s highest quota at the current cache tier and usage time, and other models can be expanded.",
      "「全部套餐」可按 0% / 50% / 95% / 99% 缓存占比切换月可用额度(输出固定 0.5%,默认 95%);「精选模型」为同一 95% 口径下的综合单价对比。":
        "“All plans” switches usable monthly quota across 0% / 50% / 95% / 99% cache shares (output fixed at 0.5%, default 95%); “Curated models” compares blended unit prices on the same 95% basis.",
      "[谷] / [峰] 为错峰/高峰时段档,[高速] 为高速服务档;已下架套餐不展示,受限套餐标「购买受限」;推广跳转链接已去除。":
        "[Off-peak] / [Peak] mark discounted or peak-hour slots and [Hi-speed] the high-speed service tier; delisted plans are hidden, restricted plans are marked “Restricted”, and referral links are stripped.",
      "展开精选模型、平台范围与数据来源": "Show curated models, platform scope and data sources",
      "覆盖 codingplan.fyi 的在售/受限套餐,并补入 ChatGPT、Gemini、Grok、Devin、Factory Droid 等补充源套餐;只比较价格与额度,不引入第三方评分。":
        "Covers on-sale/restricted plans from codingplan.fyi and adds supplement-source plans such as ChatGPT, Gemini, Grok, Devin and Factory Droid; compares price and quota only, with no third-party scoring.",
      "精选平台覆盖阿里·百炼 / 智谱 / 字节·方舟 / Codex / Claude / DeepSeek / Kimi / MiniMax / OpenCode 九家。价格为快照口径,可能滞后于平台官网;完整筛选与购买入口请前往 codingplan.fyi ↗ 与 realapipricing.com ↗。":
        "Featured platforms cover nine providers: Alibaba Bailian / Zhipu / ByteDance Ark / Codex / Claude / DeepSeek / Kimi / MiniMax / OpenCode. Prices are snapshot values and may lag the platforms' own sites; for full filtering and purchase links see codingplan.fyi ↗ and realapipricing.com ↗.",

      // ===== 页头标题与榜单标签 =====
      "llm2014 Agentic 编程榜": "llm2014 Agentic Coding",
      "ModelDial 雷达": "ModelDial Radar",
      "第三方独立实测 · 综合能力分": "Independent third-party · composite capability",
      "成本 vs 综合分(气泡=耗时 · 费用为五轴汇总口径)":
        "Cost vs composite score (bubble = latency · cost on the five-axis total)",
      "全部配置明细": "All configurations",
      "亿模亿样 · 模型效果对比": "Arena of Bias · Model comparison",
      "前端作品社区盲评 Elo · 独立展示不计分": "Community blind-test Elo for frontend builds · standalone, not scored",
      "Elo 排行(前 20,完整榜单见下表;1000 为平均水平)":
        "Elo ranking (top 20; full board below; 1000 = average)",
      "独立第三方实测 · 7 项目 27 prompt · 计入综合分 10%":
        "Independent test · 7 projects, 27 prompts · 10% of composite",
      "成本 vs 总分(气泡=每 prompt 平均耗时)":
        "Cost vs total score (bubble = average time per prompt)",
      "全部实测配置明细": "All tested configurations",
      "Vals AI 独立实测 · 固定 OpenHands · 计入总览 7%":
        "Independent Vals AI test · fixed OpenHands · 7% of composite",
      "成本 vs 准确率(气泡=每测试平均耗时)":
        "Cost vs accuracy (bubble = average time per test)",
      "17 大权威基准": "17 reference benchmarks",
      "22 大权威基准": "22 reference benchmarks",
      "27 大权威基准": "27 reference benchmarks",
      "28 大权威基准": "28 reference benchmarks",
      "29 大权威基准": "29 reference benchmarks",
      "30 大权威基准": "30 reference benchmarks",
      "31 大权威基准": "31 reference benchmarks",
      "权威基准大纲预览": "Reference benchmark outline",
      "大纲预览": "Outline",
      "软件工程与编码 Agent": "Software engineering & coding agents",
      "终端与计算机操作": "Terminal & computer use",
      "工作流与专业产出": "Workflows & professional deliverables",
      "金融与商业": "Finance & business",
      "科研与模型研发": "Research & model development",
      "设计与创作": "Design & creative work",
      "3D 建模与 CAD": "3D modeling & CAD",
      "以可编辑 CAD 程序为交付物的专项评测:在原生 CAD 平台里重建真实零件,并同时考察几何正确性与结果的可编辑性。":
        "A board whose deliverable is an editable CAD program: rebuilding real mechanical parts inside native CAD platforms, scored on both geometric correctness and how editable the result is.",
      "原生 CAD 零件重建 · 仅展示": "Native CAD part rebuild · display only",
      "总分(0-1)±95%": "Score (0–1) ± 95%",
      "几何": "Geometry",
      "可编辑性": "Editability",
      "Harness": "Harness",
      "成本/trial": "Cost / trial",
      "轮次": "Turns",
      "有效计分": "Scored",
      "推理与知识": "Reasoning & knowledge",
      "其他基准": "Other benchmarks",
      "真实 issue→PR、仓库生成、程序重建、跨语言迁移与超长周期软件工程,以及以 Agent 端到端产出、可合并性与综合指数为单位的编码评测。":
        "Real issue→PR fixes, repo generation, program reconstruction, cross-language migration and ultra-long-horizon software engineering, plus coding evaluations measured by agents' end-to-end output, mergeability and composite index.",
      "终端命令行、科研终端工作流与桌面 GUI 长时程操作。":
        "Terminal command-line tasks, research terminal workflows and long-horizon desktop GUI operation.",
      "真实职业任务、跨应用业务流程、专业交付与参数化 CAD 生成。":
        "Real professional tasks, cross-app business workflows, professional deliverables and parametric CAD generation.",
      "金融分析师任务、财务建模、企业税务与企业经营模拟等专业交付型 Agent 评测。":
        "Finance analyst tasks, financial modelling, corporate tax research and business-simulation agent evaluations with professional deliverables.",
      "模型自我改进、后训练与计算机科学研究型任务的 Agent 评测。":
        "Agent evaluations of model self-improvement, post-training and computer-science research tasks.",
      "以设计作品为交付物、靠真实用户盲投评分的能力评测。":
        "Capability evaluations scored by real users' blind votes on design deliverables.",
      "交互式智能体推理、抽象模式推理、私有高难数学、研究级物理、研究生级科学问答与闭卷前沿知识。":
        "Interactive agent reasoning, abstract pattern reasoning, private hard mathematics, research-level physics, graduate-level science Q&A and closed-book frontier knowledge.",
      "交互式智能体推理与闭卷前沿知识。":
        "Interactive agent reasoning and closed-book frontier knowledge.",
      "尚未归类的榜单。": "Benchmarks not yet categorized.",
      "订阅套餐 · 额度/价格快速对比": "Coding plans · quota and price comparison",

      // ===== 意见反馈 =====
      "意见反馈": "Feedback",
      "反馈": "Feedback",
      "感谢你的反馈！提交后将跳转到 GitHub Issue 页面完成创建。":
        "Thanks for your feedback! Submitting opens a prefilled GitHub Issue.",
      "反馈类型": "Feedback type",
      "Bug 报告": "Bug report",
      "功能建议": "Feature request",
      "数据纠错": "Data correction",
      "其他": "Other",
      "反馈内容": "Details",
      "请描述你遇到的问题或建议...": "Describe the problem or suggestion…",
      "取消": "Cancel",
      "提交到 GitHub": "Submit on GitHub",

      // ===== 总览：基准卡片 =====
      "长程软件工程任务": "Long-horizon software engineering",
      "真实 GitHub issue → PR 的长程软件工程评测": "Long-horizon SWE on real GitHub issue → PR tasks",
      "任务": "tasks",
      "私有题库全历史保序校正,含单任务测试成本": "Private suite with all-history order calibration, including per-task test cost",
      "前端 Web 应用开发": "Frontend web app development",
      "LMArena 前端竞技场 · 匿名盲测 Elo": "LMArena frontend arena · anonymous blind-test Elo",
      "真实智能体会话 · 净提升": "Real agent sessions · net gain",
      "LMArena 真实智能体会话 · 净提升": "LMArena real agent sessions · net gain",
      "会话": "sessions",
      "前端作品社区盲评 Elo": "Community blind-test Elo for frontend builds",
      "前端作品社区盲评 Elo 竞技场": "Community blind-test Elo arena for frontend builds",
      "终端命令行任务 · 4.0/3.0/2.1": "Terminal command-line tasks · 4.0/3.0/2.1",
      "终端 Agent 评测 · 4.0 / 3.0 / 2.1 合并": "Terminal agent evaluation · 4.0 / 3.0 / 2.1 merged",
      "条目": "entries",
      "五轴加权 25/20/25/15/15": "Five-axis 25/20/25/15/15",
      "第三方实测 · 五轴 25/20/25/15/15": "Third-party tests · five-axis 25/20/25/15/15",
      "独立实测 · 7 项目 / 27 prompt": "Independent test · 7 projects / 27 prompts",
      "独立第三方实测 · 7 项目 27 prompt · 总分 70": "Independent test · 7 projects, 27 prompts · total 70",
      "独立实测 · 应用迭代 · 固定 OpenHands": "Independent test · app iteration · fixed OpenHands",
      "独立第三方实测 · 应用迭代 · 固定 OpenHands · 准确率":
        "Independent test · app iteration · fixed OpenHands · accuracy",
      "场景": "scenarios",
      "命中 ≥4 榜计分": "Composite (≥4 boards)",
      "第三方口径:综合分只按 5 个第三方实测组(WebDev / Agent Arena / ModelDial / AI 十项全能 / llm2014)等权计算,每组 1/5;榜单基准列已隐藏,不参与打分。":
        "Third-party basis: the composite averages only the 5 third-party groups (WebDev / Agent Arena / ModelDial / AI Decathlon / llm2014) at 1/5 each; the official-benchmark columns are hidden and do not count.",
      "榜单基准": "Leaderboard benchmarks",
      "第三方实测": "Third-party tests",
      "Terminal-Bench (解决率)": "Terminal-Bench (solve rate)",
      "HLE / GPQA (两项%)": "HLE / GPQA (two scores)",
      "AI Coding / 十项全能": "AI Coding / Decathlon",
      "ModelDial (综合分)": "ModelDial (composite)",
      "Agent Arena (净提升)": "Agent Arena (net gain)",
      "llm2014 (全历史/100)": "llm2014 (all-history/100)",
      // 表头拆成「名称 + 单位」两行后,单位是独立文本节点,需单独给词条
      "(解决率)": "(solve rate)",
      "(两项%)": "(two scores)",
      "(综合分)": "(composite)",
      "(净提升)": "(net gain)",
      "(全历史/100)": "(all-history/100)",
      "(总分/70)": "(total/70)",
      "(总分/100)": "(total/100)",
      "llm2014 全历史保序校正分:难度校正 + 月度保序,同分按最新月份优先;可超过 100 或为负;已计入综合分(十一组等权,权重 9.1%)与命中数":
        "llm2014 all-history order-calibrated score: difficulty adjustment + monthly order, ties go to the newest month; may exceed 100 or be negative; counts toward the composite (equal weight, 10%) and coverage",
      "总览综合分使用「全部月份 · 难度校正」分,不是本页月度分":
        "The overview composite uses the all-months difficulty-adjusted score, not this page's monthly score",
      "亿模亿样 (Elo)": "Arena of Bias (Elo)",
      "AI Coding Daily (总分/70)": "AI Coding Daily (total/70)",
      "最佳性价比": "Best value",
      "综合分(/100)": "Composite (/100)",

      // ===== 表格表头与短标签 =====
      "模型": "Model",
      "样本数": "Samples",
      "厂商": "Vendor",
      "头名": "Leader",
      "解决率": "Solve rate",
      "Tokens": "Tokens",
      "更新": "Updated",
      "版本": "Version",
      "档位": "Configs",
      "配置": "Config",
      "组合": "Combo",
      "强度": "Effort",
      "步数": "Steps",
      "成本": "Cost",
      "耗时": "Latency",
      "费用": "Cost",
      "总分": "Total",
      "准确率": "Accuracy",
      "胜率": "Win rate",
      "覆盖任务": "Tasks",
      "状态": "Status",
      "有效比较": "Comparisons",
      "后端": "Backend",
      "前端": "Frontend",
      "知识": "Knowledge",
      "自主交付": "Autonomous delivery",
      "审美": "Aesthetic",
      "可维护": "Maintainability",
      "视觉审美": "Visual aesthetics",
      "可维护性": "Maintainability",
      "外部": "External",
      "外部产品": "External product",
      "分数": "Score",
      "说明": "Notes",
      "月用量": "Monthly usage",
      "Tokens/任务": "Tokens/task",
      "步数/任务": "Steps/task",
      "成本/任务": "Cost/task",
      "成本/测试": "Cost/test",
      "耗时/测试": "Time/test",
      "平均成本": "Avg cost",
      "输出tokens": "Output tokens",
      "参数量": "Params",
      "上下文": "Context",
      "API 价格": "API price",
      "发布日期": "Release date",
      "源站排名": "Source rank",
      "标准分": "Standard score",
      "平均得分": "Mean score",
      "完美通过率": "Perfect pass rate",
      "Harness / 档位": "Harness / effort",
      "1.1 主榜": "1.1 main",
      "1.0 历史": "1.0 history",
      "2.0 主榜": "2.0 main",
      "1.1 历史": "1.1 history",
      "解决率±CI": "Solve rate ±CI",
      "平台 / 模型 / 套餐": "Platform / model / plan",
      "综合单价 / 月用量": "Blended price / monthly usage",

      // 单元格取值 / 徽标
      "是": "Yes",
      "否": "No",
      "暂定": "Provisional",
      "开启": "On",
      "关闭": "Close",
      "国产": "CN",
      "参考": "Ref",
      "官方榜": "Official board",
      "厂商发布": "Vendor release",
      "vals 镜像": "vals mirror",
      "第三方": "Third-party",
      "官方": "Official",
      "最高（工具）": "Highest (with tools)",
      "最高（无工具）": "Highest (no tools)",
      "思考模式（工具）": "Thinking (with tools)",
      "思考模式（无工具）": "Thinking (no tools)",
      "思考模式 High（工具）": "Thinking High (with tools)",
      "思考模式 High（无工具）": "Thinking High (no tools)",
      "思考模式 Low（无工具）": "Thinking Low (no tools)",
      "思考模式 Medium（无工具）": "Thinking Medium (no tools)",
      "极高强度思考（工具）": "Extra-high thinking (with tools)",
      "极高强度思考（无工具）": "Extra-high thinking (no tools)",
      "深度思考模式（工具）": "Deep-thinking mode (with tools)",
      "深度思考模式（无工具）": "Deep-thinking mode (no tools)",
      "深度思考模式（无工具） · Text only": "Deep-thinking mode (no tools) · Text only",
      "思考模式 High（无工具） · Text only": "Thinking High (no tools) · Text only",
      "最高（无工具） · Text only": "Highest (no tools) · Text only",
      "思考档位未公开（工具）": "Effort undisclosed (with tools)",
      "思考档位未公开（无工具）": "Effort undisclosed (no tools)",
      "推荐": "Recommended",
      "快速": "Fast",
      "轻量/高性价比": "Light / best value",
      "新Max": "New Max",
      "新Pro": "New Pro",
      "新Lite": "New Lite",
      "按量": "Usage-based",
      "按量 API": "Usage-based API",
      "取低": "Lower of two",
      "订阅": "Subscription",
      "性价比成本口径": "Cost basis for value index",
      "原站 ↗": "Source ↗",
      "查看源站 ↗": "View source ↗",
      "更新日志源站 ↗": "Changelog source ↗",
      "更新日志源站": "Changelog source",

      // ===== 厂商 / 平台 / 套餐 =====
      "阿里巴巴": "Alibaba",
      "字节跳动": "ByteDance",
      "腾讯云": "Tencent Cloud",
      "腾讯AI实验室": "Tencent AI Lab",
      "智谱AI": "Zhipu AI",
      "字节·方舟 Coding Plan": "ByteDance · Ark Coding Plan",
      "Allegretto（老套餐）": "Allegretto (legacy)",
      "Allegro（老套餐）": "Allegro (legacy)",
      "Moderato（老套餐）": "Moderato (legacy)",
      "甜品级模型": "Sweet-spot models",
      "头部级模型": "Frontier models",
      "精选模型价格与用量": "Curated model prices and usage",
      "仅显示精选平台": "Featured platforms",
      "显示所有平台": "All platforms",
      "对比平台范围": "Compare platform scope",
      "统一口径：有具体输入、输出、缓存价格的为计算得出，其余的除了Kimi套餐没有购买到之外，均为实测数据，实测尽量构造95%缓存命中率和0.5%的输出占比。":
        "Method: values are calculated where explicit input, output and cache prices exist; the rest are measured (except the Kimi plan, which could not be purchased), with tests built to approximate a 95% cache-hit rate and 0.5% output share.",
      "订阅套餐与按量 API 使用同一口径比较综合单价；用量为参考值，各模型额度不相加。":
        "Plans and pay-as-you-go APIs are compared on the same blended unit price; usage is indicative and model quotas are not additive.",
      "codingplan.fyi · 额度/价格对比 ↗": "codingplan.fyi · quota/price comparison ↗",

      // ===== 来源徽标 =====
      "数据来源:基准官方实测榜(T1)": "Source: official benchmark leaderboard (T1)",
      "数据来源:厂商官方发布成绩转录(T2)": "Source: vendor-published result transcript (T2)",
      "数据来源:vals.ai 官方镜像榜(T3)": "Source: official vals.ai mirror (T3)",
      "数据来源:第三方镜像 benchlm(T3)": "Source: third-party mirror benchlm (T3)",
      "数据来源:基准作者论文评测表(T2)": "Source: benchmark authors' paper table (T2)",
      "数据来源:第三方聚合站 llm-stats(T3)": "Source: third-party aggregator llm-stats (T3)",
      "数据来源:Qwen 官方博客/模型卡转录(T2)·effort 未标注、协议与官方实测榜不可比,仅补缺失模型,仅供参考":
        "Source: Qwen official blog/model-card transcript (T2) · effort unlabelled and protocol not comparable with the official leaderboard; fills missing models only, for reference",
      "数据来源:DeepSeek 官方更新页自测转录(T2)·官方标注 harness(TB 用 Claude Code、DeepSWE 用 Mini-SWE-V2),与基准官方实测榜不保证可比,仅补缺失模型,仅供参考":
        "Source: DeepSeek official update-page self-test transcript (T2) · vendor-specified harness (Claude Code for TB, Mini-SWE-V2 for DeepSWE); not guaranteed comparable with the official leaderboard; fills missing models only, for reference",
      "数据来源:腾讯混元官方发布页自测转录(T2)·DeepSWE 用 mini-SWE-agent,TB 4.0 / TB-Science 用 Claude Code 框架,与基准官方实测榜不保证可比,仅补缺失模型,仅供参考":
        "Source: Tencent Hunyuan official release-page self-test transcript (T2) · mini-SWE-agent for DeepSWE, Claude Code for TB 4.0 / TB-Science; not guaranteed comparable with the official leaderboard; fills missing models only, for reference",

      // ===== 图表轴名与气泡量纲(canvas 内文字,由 app.js 的 T() 在绘制前查表) =====
      "平均成本($)": "Avg cost ($)",
      "参考费用($)": "Reference cost ($)",
      "参考费用($后端轴)": "Reference cost ($, backend axis)",
      "每 prompt 平均成本($)": "Avg cost per prompt ($)",
      "每测试平均成本($)": "Avg cost per test ($)",
      "准确率(%)": "Accuracy (%)",
      "平均步数": "Avg steps",

      // ===== 总览矩阵:统计栏与徽标 =====
      "匹配": "Matched",
      "跨全部基准搜索": "searching every benchmark",
      "单榜": "Single",
      "仅单榜": "Single board",

      // ===== 引用弹窗 =====
      "纯文本": "Plain text",
      "复制": "Copy",
      "已复制": "Copied",
      "综合分为榜内相对分(50 = 全池中位),不可跨日或跨快照比较;数据来源按 官方实测 > 厂商发布 > 第三方聚合 合并,低层级仅补缺。引用时请保留数据快照日期。":
        "The composite is a board-relative score (50 = median of the pool) and is not comparable across days or snapshots; data is merged by priority of official measurement > vendor release > third-party aggregator, with lower tiers filling gaps only. Keep the snapshot date when citing.",

      // ===== 套餐页档位徽标(源站 qualifier 原样带方括号) =====
      "[谷]": "[Off-peak]",
      "[峰]": "[Peak]",
      "[Fast] [谷]": "[Fast] [Off-peak]",
      "[Fast] [峰]": "[Fast] [Peak]",
      "[32K<输入≤64K]": "[32K < input ≤64K]",

      // ===== 来源徽标(逐行) =====
      "AA 复测": "AA retest",
      "数据来源:Artificial Analysis 复测口径(T3,第三方自家 harness,分数口径偏严,仅供参考)":
        "Source: Artificial Analysis retest (T3, third-party's own harness, stricter scoring; reference only)",

      // ===== 通用提示 (title) =====
      "源站暂定:有效比较不足 30 次,排名与区间不稳定": "Provisional on source: fewer than 30 comparisons, rank and interval unstable",
      "源站标记": "Source flag",
      "并入总览综合分与命中数": "Counted in the overview composite and coverage",
      "多模型组合配置:无法归到单一模型,仅本榜展示":
        "Multi-model combo: cannot be attributed to a single model; shown on this board only",
      "codingplan.fyi 与 models.dev 均未匹配到该模型的 API 标价,性价比不可计算":
        "No API price found on codingplan.fyi or models.dev; value index unavailable",
      "点击按此列排序": "Click to sort by this column",
      "导出本表(当前排序与筛选后的视图)为 CSV": "Export this table (current sort and filters) as CSV",
      "命中 2-3 榜:按在场各榜的榜内稳健标准分加权(与排名行综合分同口径)与排名模型比对落入相应名次区间,不计算综合分、不计排名;序号计「—」;默认视图仅前30区间内显示,勾选「显示全部模型」可见全部":
        "2–3 boards: the model's board-relative robust z-scores are weighted (same basis as ranked composite) and placed in the matching rank band against ranked models. No composite and no rank are computed; the index shows “—”. Only bands inside the top 30 are shown by default; tick “Show all models” to see every one.",
      "ModelDial 雷达五轴综合分(0-100):第三方独立实测,后端与测试 20% + 前端与交互 25% + 知识与推理 35% + 视觉审美 10% + 可维护性 10% 加权;同一模型按推理强度分档多次测试后取最高分配置入榜;外部产品条目带「外部」标记(源站标为非 API 排名);计入综合分(十一组等权,权重 9.1%)与命中数":
        "ModelDial Radar five-axis composite (0-100): independent third-party test weighted backend & testing 25% + frontend & interaction 20% + autonomous delivery 25% + visual aesthetics 15% + maintainability 15%; each model is tested at several effort levels and its best configuration enters the board; external product entries carry an “External” badge (marked as not in the API ranking); counted in the composite (equal weight, 10%) and coverage.",

      // ===== AI 十项全能页(2026-11-24 入组) =====
      "AI 十项全能·定时挑战赛": "AI Decathlon · Timed Agent Challenge",
      "独立第三方实测 · 13 题 10 类 · 计入综合分 10%":
        "Independent test · 13 tasks, 10 categories · 10% of composite",
      "AI 十项全能·定时挑战赛(octathlon.wendystars.com):13 道题 / 10 个类别,AI 编程智能体在 60–100 分钟内独立作答、到时中止、无人答疑。":
        "AI Decathlon · timed challenge (octathlon.wendystars.com): 13 tasks across 10 categories. Coding agents answer independently within 60–100 minutes per task, are stopped at the deadline, and receive no help.",
      "7 道标准评判题由程序校验(Lean 编译、加速比、对局实力值、拆解步数、形状吻合度等),6 道主动设计题由 Claude Opus 5.5 与 GPT 6.1 Sol 各评一次取平均;":
        "Seven standard tasks are program-checked (Lean compilation, speedup, battle rating, disassembly steps, surface match, etc.); six design tasks are scored once each by Claude Opus 5.5 and GPT 6.1 Sol and averaged;",
      "每题折算 0-100,类别权重各 10%,总分 0-100。":
        "each task is normalised to 0–100, categories weigh 10% each, total 0–100.",
      "模型连同其自己的 agent harness 一起测。":
        "Models are tested together with their own agent harness.",
      "源站发布 2026-11-23 · 本站抓取 2026-11-24 09:37 · 收录 27 个模型 / 13 道题 / 10 个类别":
        "Source published 2026-11-23 · fetched 2026-11-24 09:37 · 27 models / 13 tasks / 10 categories",
      "个参赛模型": " models",
      "道题 / 10 个类别": " tasks / 10 categories",
      "道标准评判题 ·": " standard-checked tasks ·",
      "道主动设计题": " design tasks",
      "分钟 / 题": " min / task",
      "总榜": "Leaderboard",
      "总分 = 10 个类别按权重相加(每类 10%,类内各题平分);标准评判题由程序校验,主动设计题由两位评分员各评一次取平均。":
        "Total = the 10 categories weighted equally (10% each, split across their tasks); standard tasks are program-checked and design tasks average two graders.",
      "成绩(0–100)": "Score (0–100)",
      "测试开销": "Test cost",
      "实测配置": "Test setup",
      "标准题": "Standard",
      "设计题": "Design",
      "开销(¥)": "Cost (¥)",
      "推理档位": "Effort",
      "测试日": "Tested",
      "成绩与开销": "Score vs. cost",
      "横轴开销、纵轴成绩:越靠左上越划算。紫线为帕累托前沿,灰线为厂商内部前沿,其余为前沿下方的点;悬浮看口径,源站未给开销的模型不进图。":
        "Cost on x, score on y: the upper-left is the better deal. The violet line is the Pareto frontier, grey lines are each vendor's own frontier, and the rest sit below it. Hover for the basis; models without a cost on the source are skipped.",
      "纵轴": "Y axis",
      "订阅折算": "subscription basis",
      "API 等值": "API-equivalent",
      "Token 用量": "tokens",
      "存为图片": "Save PNG",
      "帕累托前沿": "Pareto frontier",
      "厂商自家的前沿": "Vendor frontier",
      "前沿下方": "Below frontier",
      "测试开销(¥ · 订阅折算)": "Test cost (¥ · subscription basis)",
      "官方 API 等值开销(¥)": "Official API-equivalent cost (¥)",
      "13 题累计 Token": "Tokens across the 13 tasks",
      "标准评判题": "Standard-checked",
      "主动设计题": "Design",
      "按 API 标价": "API list price",
      "Token": "Tokens",
      "TPS": "TPS",
      "类别成绩": "Category scores",
      "10 个类别各占 10 分;悬浮表头可看类别说明。":
        "Each category weighs 10 points; hover a header for its description.",
      "数学推理": "Math Reasoning",
      "性能优化": "Performance Optimization",
      "算法对抗": "Algorithm Battle",
      "空间推理": "Spatial Reasoning",
      "几何建模": "Geometric Modeling",
      "复杂交互应用": "Complex Interactive Apps",
      "游戏设计与开发": "Game Design & Development",
      "物理模拟": "Physics Simulation",
      "视觉设计与渲染": "Visual Design & Rendering",
      "系统架构与实现": "System Architecture & Implementation",
      "13 题成绩明细": "All 13 task scores",
      "共 13 题 · 与类别表同源": "13 tasks · same data as the category table",
      "01 形式化证明": "01 Formal Proofs",
      "02 数学竞赛": "02 Math Olympiad",
      "03 光线追踪加速": "03 Ray Tracing",
      "04 电路仿真加速": "04 Circuit Sim",
      "05 攻城略地": "05 Conquest",
      "06 鲁班锁拆解": "06 Burr Puzzle",
      "07 结构重建": "07 Structure Rebuild",
      "08 AE 动效编辑器": "08 AE Editor",
      "09 动态路由塔防": "09 Routing TD",
      "10 果冻水槽": "10 Jelly Tank",
      "11 太阳雨渔港": "11 Sun-Rain Harbor",
      "12 星际战舰": "12 Starship Fleet",
      "13 操作系统嵌套": "13 Nested OS",
      "总分口径": "Scoring basis",
      "13 题各折算 0–100,类别权重各 10%、类内各题平分;7 道标准评判题由程序校验,6 道主动设计题由 Claude Opus 5.5 与 GPT 6.1 Sol 各评一次取平均。":
        "Each of the 13 tasks is normalised to 0–100; categories weigh 10% each and split evenly across their tasks. Seven standard tasks are program-checked; six design tasks are scored once each by Claude Opus 5.5 and GPT 6.1 Sol and averaged.",
      "混口径提醒": "Mixed harnesses",
      "模型连同其": "Models are tested together with ",
      "自己的": "their own",
      "agent harness 一起测(": " agent harness (",
      "开销口径": "Cost basis",
      "说明": "Notes",
      "要点速览 · 权重席位与混口径可展开":
        "Key points · weight seat and mixed harness details expandable",
      "AI 十项全能·定时挑战赛(octathlon.wendystars.com),主办方为独立第三方,不是被评厂商之一;13 道题、10 个类别,单题限时 60–100 分钟,无人答疑、到时中止。":
        "AI Decathlon · timed challenge (octathlon.wendystars.com) is run by an independent third party, not one of the evaluated vendors. It has 13 tasks across 10 categories, each limited to 60–100 minutes, with no help and a hard stop at the deadline.",
      "每题折算 0–100 分,类别权重各 10%、类内各题平分,总分 0–100。7 道标准评判题由程序校验(Lean 编译、加速比、对局实力值、拆解步数、形状吻合度等),6 道主动设计题由 Claude Opus 5.5 与 GPT 6.1 Sol 各评一次、逐项取平均。":
        "Each task is normalised to 0–100; categories weigh 10% each and split evenly across their tasks, for a 0–100 total. Seven standard tasks are program-checked (Lean compilation, speedup, battle rating, disassembly steps, surface match, etc.); six design tasks are scored item by item by Claude Opus 5.5 and GPT 6.1 Sol and averaged.",
      "模型连同": "Models are tested together with ",
      "它自己的 agent harness": "their own agent harness",
      "一起测(Claude Code / Codex / Qwen Code / Kimi Code / ZCode / OpenCode 等),分数同时反映模型能力与脚手架质量;两位评分员本身也在被评名单中。":
        " (Claude Code / Codex / Qwen Code / Kimi Code / ZCode / OpenCode and others); scores reflect both model and scaffold quality, and both graders are themselves in the evaluated list.",
      "计入总览综合分(权重 8%,「第三方实测」组)与命中数(分母 11);数据为快照,不代表绝对评价。":
        "Counted in the overview composite (weight 8%, “third-party tests” group) and coverage (out of 10); data are a snapshot, not an absolute judgement.",
      "展开开销口径与题目清单": "Expand cost basis and task list",
      "开销": "Cost",
      "订阅模型按每周额度折算订阅费,或按官方 API 等值与套餐价格比例折算;积分制套餐按档价折算;API 模型按官方标价计算;汇率与额度数据源见页脚。":
        "Subscription models are converted from the weekly quota to a subscription fee, or from the official API equivalent proportional to the plan price; credit-based plans use their tier price; API models use official list price; see the footer for FX and quota sources.",
      "Token 为该次全部 13 题的累计消耗;TPS 为源站记录的每秒输出 token 数,「—」表示源站未给。":
        "Tokens are the cumulative usage across all 13 tasks; TPS is the source's output tokens per second, and “—” means the source did not provide it.",
      "题目清单": "Task list",
      "数学推理 / 性能优化 / 算法对抗 / 空间推理 / 几何建模 / 复杂交互应用 / 游戏设计与开发 / 物理模拟 / 视觉设计与渲染 / 系统架构与实现,共 13 题。":
        "Math Reasoning / Performance Optimization / Algorithm Battle / Spatial Reasoning / Geometric Modeling / Complex Interactive Apps / Game Design & Development / Physics Simulation / Visual Design & Rendering / System Architecture & Implementation — 13 tasks in total.",
      "测试开销(元);悬浮可见折算方式与订阅套餐": "Test cost (CNY); hover for the conversion basis and subscription plan",
      "源站未给该模型的测试开销": "The source did not provide a test cost for this model",
      "总分 0-100,10 类各 10% 加权": "Total 0–100, 10 categories weighted 10% each",
      "7 道标准评判题得分(程序校验)": "Seven standard tasks (program-checked)",
      "6 道主动设计题得分(两位评分员各评一次取平均)": "Six design tasks (two graders averaged)",
      "全部 13 题累计 Token": "Cumulative tokens across all 13 tasks",
      "源站记录的每秒输出 token": "Output tokens per second reported by the source",
      "所用 agent harness": "Agent harness used",
      "源站测试日期": "Source test date",
      "按订阅折算": "subscription basis",
      "按 API 标价折算": "API list price basis",
      "官方 API 等值": "official API equivalent",
      "作答": "run",
      " 小时": " h",
      "回复": "replies",
      " 次": "",
      "类别权重": "category weight",
      "权重": "weight",
      "标准评判题(程序校验)": "standard task (program-checked)",
      "主动设计题(两位评分员取平均)": "design task (two graders averaged)",
      " 分钟": " min",
      "测试于": "tested",
      "13 题 / 10 类,模型连同自身 harness 一起测": "13 tasks / 10 categories, model tested with its own harness",
      "排行总榜 ↗": "Leaderboard ↗",
      "挑战赛说明 ↗": "About the challenge ↗",
      "题目与评测脚本 ↗": "Tasks & evaluation scripts ↗",
      "ModelDial 订阅额度 ↗": "ModelDial subscription quotas ↗",
      "AI 十项全能 (总分/100)": "AI Decathlon (total/100)",
      "AI 十项全能": "AI Decathlon",
      "独立实测 · 13 题 / 10 类": "Independent · 13 tasks / 10 categories",
      "独立第三方实测 · 13 题 10 类 · 总分 100": "Independent test · 13 tasks, 10 categories · total 100",
      "AI 十项全能·定时挑战赛总分(0-100):独立第三方(octathlon.wendystars.com)实测,13 道题 / 10 个类别,单题限时 60–100 分钟、无人答疑、到时中止;总分 = 10 类各 10% 加权,类内各题平分。7 道标准评判题由程序校验,6 道主动设计题由 Claude Opus 5.5 与 GPT 6.1 Sol 各评一次取平均。注:模型连同它自己的 agent harness(Claude Code / Codex / Qwen Code / Kimi Code / ZCode / OpenCode 等)一起测,分数混杂模型与脚手架质量;计入综合分(十一组等权,权重 9.1%)与命中数,完整榜单见「AI 十项全能」页":
        "AI Decathlon total (0–100): independent third-party test (octathlon.wendystars.com) with 13 tasks across 10 categories, each limited to 60–100 minutes with no help and a hard stop. Total = 10 categories weighted 10% each, split across their tasks. Seven standard tasks are program-checked; six design tasks are scored once each by Claude Opus 5.5 and GPT 6.1 Sol and averaged. Note: models run with their own agent harness (Claude Code / Codex / Qwen Code / Kimi Code / ZCode / OpenCode etc.), so scores mix model and scaffold quality; counted in the composite (equal weight, 10%) and coverage. Full board on the “AI Decathlon” page.",
      "11 个计分基准组中进入榜单的数量:FrontierCode / llm2014 / Code Arena·WebDev / Agent Arena / Terminal-Bench(4.0·3.0·2.1) / HLE-Diamond / GPQA Diamond / ModelDial / 亿模亿样 / AI Coding Daily / AI 十项全能。":
        "How many of the 11 scored benchmark groups the model appears on: FrontierCode / llm2014 / Code Arena·WebDev / Agent Arena / Terminal-Bench (4.0·3.0·2.1) / HLE-Diamond / GPQA Diamond / ModelDial / Arena of Bias / AI Coding Daily / AI Decathlon.",
      "外部产品": "External product",

      // ===== 2026-11-24 十组权重(历史;2026-11-26 起十一组等权) =====
      "榜单基准:基准官方实测榜(DeepSWE 9.1% / Terminal-Bench 4.0/3.0/2.1 9.1% / HLE-Diamond 9.1% / GPQA Diamond 9.1%)计入综合分与命中数;各榜先按榜内稳健标准分(中位数与 1.4826×MAD 定标、截断 ±3σ)定标后按权重加权,再按渠道层级合并数据(基准官方实测榜 > 厂商官方发布 > 第三方聚合与镜像)":
        "Benchmark boards: official leaderboards (DeepSWE 9.1% / Terminal-Bench 4.0/3.0/2.1 9.1% / HLE-Diamond 9.1% / GPQA Diamond 9.1%) count toward the composite and coverage. Each board is standardised by within-board robust z-scores (median and 1.4826×MAD, clipped at ±3σ), weighted, then merged by channel tier (official leaderboard > vendor release > third-party aggregate or mirror).",
      "第三方实测:第三方独立实测(ModelDial 雷达,五轴 25/20/25/15/15 合成分,权重 12.9%;AI Coding Daily 编码榜,7 项目 27 prompt 实测、总分 0-70,权重 7.4%;AI 十项全能,13 题 10 类限时 Agent 实测、总分 0-100,权重 8%,注:各模型跑在各自 agent harness 上)、社区盲评与真实使用(Code Arena · WebDev 16.6% / Agent Arena 净提升 8.3% / 亿模亿样 9.2%)与站主实测口径(llm2014 私有题库全历史保序校正 9.2%);七组同纲计入综合分与命中数;综合分为各榜榜内相对分的加权,未测榜按该模型自身水平填补;各列数值前的 #N 为该模型在对应榜单中的实际名次(WebDev 源站无序号,按原始条目 Elo 并列计名次),悬浮可见榜内条目总数":
        "Third-party tests: independent third-party evaluations (ModelDial Radar, five-axis 25/20/25/15/15, weight 12.9%; AI Coding Daily, 7 projects × 27 prompts, total 0-70, weight 7.4%; AI Decathlon, 13 tasks / 10 categories timed agent test, total 0-100, weight 8% — each model runs on its own agent harness), community blind tests and real-world usage (Code Arena · WebDev 16.6% / Agent Arena net gain 8.3% / Arena of Bias 9.2%) and the maintainer's own suite (llm2014 all-history order-calibrated, 9.2%). Seven groups count toward the composite and coverage on the same footing. The composite is a weighted sum of in-board relative scores, with untested boards imputed from the model's own level. The #N before each value is the model's actual position on that board (WebDev has no source rank, so ties are ranked by raw entry Elo); hover to see the board's total entry count.",
      "HLE-Diamond 准确率(%):Humanity's Last Exam 的 1000 题精炼子集(500 推理 + 500 知识),无工具 high reasoning;与原 2500 题全量 HLE 是不同题集、分数不可直接比较;计入综合分(十一组等权,权重 9.1%)与命中数,完整榜单见「权威基准测试」页":
        "HLE-Diamond accuracy (%): the 1,000-question refined subset of Humanity's Last Exam (500 reasoning + 500 knowledge), no tools at high reasoning effort. A different question set from the original 2,500-question HLE, so scores are not directly comparable. Counted in the composite (eleven equal groups, 9.1% each) and coverage; full board on the “Reference Benchmarks” page.",

      "LMArena Agent Arena 净提升(%):IPS(因果追踪)估计模型在真实智能体会话中相对 Arena 基线的提升,可为负;同一模型按推理强度分档多次上榜时取最高分;另记 95% 区间、独立会话数与观测数;计入综合分(十一组等权,权重 9.1%)与命中数":
        "LMArena Agent Arena net gain (%): IPS (causal tracing) estimate of a model's improvement over the Arena baseline in real agent sessions; may be negative. When a model appears at several effort levels, its best score is used; the 95% interval, unique sessions and observations are also recorded. Counted in the composite (equal weight, 10%) and coverage.",
      "亿模亿样前端作品社区盲评 Elo(1000 为平均水平,高 400 分约等于被偏好机会高十倍):同一道题匿名盲评两件作品,按 Bradley-Terry 估计偏好强度;同一模型按推理强度分档多次测试后取最高分档入榜;计入综合分(十一组等权,权重 9.1%)与命中数":
        "Arena of Bias community blind-test Elo for frontend builds (1000 = average; +400 points ≈ ten times the odds of being preferred): two builds for the same prompt are judged anonymously and Bradley-Terry estimates preference strength. When a model is tested at several effort levels, its best config enters the board. Counted in the composite (equal weight, 10%) and coverage.",
      "AI Coding Daily 总分(0-70):独立第三方(aicodingdaily.com)实测,每模型 7 个真实项目 / 27 个 prompt,总分 = Laravel 20 + React-TS 20 + Bug Finding 10 + Edge-case 20;同一模型按推理档位与 harness 多次实测后取最高分配置入榜。注:各模型跑在各自 agent harness(Codex CLI / Claude Code / OpenCode 等)上,分数混杂模型与脚手架质量;计入综合分(十一组等权,权重 9.1%)与命中数,完整榜单见「AI Coding Daily」页":
        "AI Coding Daily total (0–70): independent third-party testing (aicodingdaily.com), 7 real projects and 27 prompts per model, total = Laravel 20 + React-TS 20 + Bug Finding 10 + Edge-case 20. When a model is tested at several effort levels and harnesses, its highest-scoring configuration enters the board. Note each model runs on its own agent harness (Codex CLI / Claude Code / OpenCode etc.), so scores mix model and scaffold quality; counts toward the composite (equal weight, 10%) and coverage. Full board on the “AI Coding Daily” page.",
      "llm2014 全历史保序校正分:难度校正 + 月度保序,同分按最新月份优先;可超过 100 或为负;已计入综合分(十一组等权,权重 9.1%)与命中数":
        "llm2014 all-history order-calibrated score: difficulty adjustment + monthly order, ties go to the newest month; may exceed 100 or be negative; counts toward the composite (equal weight, 10%) and coverage.",
      "ModelDial 雷达五轴综合分(0-100):第三方独立实测,后端与测试 20% + 前端与交互 25% + 知识与推理 35% + 视觉审美 10% + 可维护性 10% 加权;同一模型按推理强度分档多次测试后取最高分配置入榜;外部产品条目带「外部」标记(源站标为非 API 排名);计入综合分(十一组等权,权重 9.1%)与命中数":
        "ModelDial Radar five-axis composite (0-100): independent third-party test weighted backend & testing 25% + frontend & interaction 20% + autonomous delivery 25% + visual aesthetics 15% + maintainability 15%; each model is tested at several effort levels and its best configuration enters the board; external product entries carry an “External” badge (marked as not in the API ranking); counted in the composite (equal weight, 10%) and coverage.",
      "计入总览综合分(十一组等权 9.1%)与命中数(分母 11);数据授权 CC BY 4.0,为快照,不代表绝对评价。":
        "Counted in the overview composite (equal weight, 10%) and coverage (out of 10); data licensed CC BY 4.0, a snapshot, not an absolute judgement.",
      "计入总览综合分(十一组等权,权重 9.1%)与命中数(分母 11),2026-10-16 起接替下线的 AI 能力专项测试;数据为快照,不代表绝对评价。":
        "Counted in the overview composite (equal weight, 10%) and coverage (out of 10); replaced the retired AI Capability suite on 2026-10-16. Data are a snapshot, not an absolute judgement.",
      "计入总览综合分(十一组等权,权重 9.1%)与命中数(分母 11);数据为快照,不代表绝对评价。":
        "Counted in the overview composite (equal weight, 10%) and coverage (out of 10); data are a snapshot, not an absolute judgement.",
      "结果是对跨月能力的估算,不是源站官方分;已计入总览综合分(十一组等权,权重 9.1%)":
        "The result is an estimate of cross-month capability, not an official source score; counted in the overview composite (equal weight, 10%).",
      "十一个计分组等权:FrontierCode / Code Arena·WebDev / Terminal-Bench 4.0·3.0·2.1 / ModelDial / llm2014 / 亿模亿样 / AI Coding Daily / AI 十项全能 / Agent Arena / HLE-Diamond / GPQA Diamond 各 9.1%(在场 N 组各 1/N,按在场榜归一;缺测权重回流)。":
        "All eleven scored groups carry equal weight: FrontierCode / Code Arena·WebDev / Terminal-Bench 4.0·3.0·2.1 / ModelDial / llm2014 / Arena of Bias / AI Coding Daily / AI Decathlon / Agent Arena / HLE at 9.1% each (1/N over the groups present and renormalised; missing weights flow back).",
      "FrontierCode 取原始分(2.0 主榜优先,2.0 未收录的模型回退 1.1;两版任务集不同,综合分按版本内归一定标);Code Arena·WebDev 取原始 Elo;Agent Arena 为相对 Arena 基线的净提升 %(可为负,IPS/因果追踪口径);Terminal-Bench 取 4.0/3.0/2.1 最高版本,3.0/2.1 按共有模型折算 4.0 等效分(2.1 的 88 分约等于 4.0 的 26 分);ModelDial 为五轴 25/20/25/15/15 加权(v3:后端/前端/自主交付/审美/可维护);llm2014 为等级映射 0-100;亿模亿样为 Elo(1000 为平均水平);AI Coding Daily 为四轴总分 0-70;AI 十项全能 为 13 题按 10 类各 10% 加权的总分 0-100。":
        "FrontierCode uses its raw score (2.0 main board first, falling back to 1.1 for models 2.0 has not listed; the two versions use different task sets, so the composite standardises each version separately); Code Arena·WebDev uses raw Elo; Agent Arena is net gain % versus the Arena baseline (may be negative, IPS/causal-tracing basis); Terminal-Bench uses the highest of 4.0/3.0/2.1, with 3.0/2.1 converted to a 4.0-equivalent score via shared models (2.1's 88 ≈ 4.0's 26); ModelDial is five-axis 20/25/35/10/10; llm2014 maps grade levels to 0–100; Arena of Bias is Elo (1000 = average); AI Coding Daily is a four-axis total out of 70; AI Decathlon is a 0–100 total from 13 tasks across 10 categories weighted 10% each.",
      "微软": "Microsoft",

      // ===== 反馈 / 引用 =====
      "引用此榜单": "Cite this page",
      "切换到中文": "Switch to Chinese"
    },
    html: {
      // 含内联标签且中英语序不同的整块文案:key 为块内 textContent(空白折叠),
      // value 为整块 innerHTML。用于「加粗词卡在句子中间」、逐节点替换会把空格/语序拆坏的地方。
      "混口径提醒源站「Tested with」列显示各模型跑在各自的 agent harness 上(Claude Code / Codex CLI / OpenCode / DeepSeek Harness / Cursor / Devin / Antigravity),分数同时反映模型能力与脚手架质量,与站内其他基准不是同一协议;主办方为独立第三方(非被评厂商),故仍计入综合分,但按站内判据压低权重。":
        '<b>Mixed harnesses</b><span>The source\'s “Tested with” column shows each model running on <strong>its own</strong> agent harness (Claude Code / Codex CLI / OpenCode / DeepSeek Harness / Cursor / Devin / Antigravity), so scores reflect both model and scaffold quality and are not on the same protocol as other benchmarks here. The organiser is an independent third party (not one of the evaluated vendors), so it still counts toward the composite, but with a reduced weight under this site\'s criteria.</span>',
      "混口径源站「Tested with」列显示每个模型跑在各自的 agent harness 上(Codex CLI / Claude Code / OpenCode / Cursor / Devin / Antigravity / DeepSeek Harness),分数同时反映模型能力与脚手架质量。":
        '<b class="note-term">Mixed harnesses</b>The source\'s “Tested with” column shows each model running on <b>its own</b> agent harness (Codex CLI / Claude Code / OpenCode / Cursor / Devin / Antigravity / DeepSeek Harness), so scores reflect both model and scaffold quality.',
      "成本/耗时口径均为每 prompt 平均值(非每模型总测试成本);源站对 8 个模型未给成本(显示「—」),这些条目不进散点图。":
        '<b>Cost &amp; time basis</b><span>Values are <strong>per-prompt</strong> averages (not a model\'s total testing cost); the source gives no cost for 8 models (shown as “—”) and those rows stay out of the scatter.</span>',
      "成本/耗时均为每 prompt 平均值,不是每模型整轮测试成本;源站对部分模型未给成本(显示「—」),这些条目不进散点图但仍在下表。":
        '<b class="note-term">Cost &amp; time</b>Values are <b>per-prompt</b> averages, not a model\'s cost for a full test round; the source gives no cost for some models (shown as “—”), which stay out of the scatter but remain in the table.',
      "口径优势全部模型跑在固定 OpenHands harness 上(OpenHands),与 AI Coding Daily 的逐模型 harness 不同,跨模型可比性更好。":
        '<b>Comparability</b><span>All models run on <strong>a fixed</strong> OpenHands harness (OpenHands); unlike AI Coding Daily\'s per-model harnesses, this makes cross-model comparison cleaner.</span>',
      "口径优势全部模型跑在固定 OpenHands harness 上,与 AI Coding Daily 的逐模型 harness 不同,跨模型可比性更好。":
        '<b class="note-term">Comparability</b>All models run on <b>a fixed</b> OpenHands harness; unlike AI Coding Daily\'s per-model harnesses, this makes cross-model comparison cleaner.',
      "成本/耗时口径均为每测试平均值(美元 / 秒);源站对部分模型未给成本(显示「—」),这些条目不进散点图。":
        '<b>Cost &amp; time basis</b><span>Values are <strong>per-test</strong> averages (USD / seconds); the source gives no cost for some models (shown as “—”), which stay out of the scatter.</span>',
      "成本/耗时为每测试平均值(美元 / 秒);源站对部分模型未给成本(显示「—」),这些条目不进散点图。":
        '<b class="note-term">Cost &amp; time</b>Values are per-test averages (USD / seconds); the source gives no cost for some models (shown as “—”), which stay out of the scatter.',
      "入榜口径同一模型按推理强度分档多次测试,主榜取最高分那一档(与源站主榜一致);源站「非官方」条目(社区自跑的量化/改版权重与第三方 harness)已剔除。":
        '<b>Board inclusion</b><span>Each model is tested at several effort levels and the main board takes <strong>the highest-scoring configuration</strong> (matching the source main board); the source\'s “unofficial” entries (community-run quantised or modified weights and third-party harnesses) are excluded.</span>',
      "Elo 口径同一道题匿名盲评两件作品,按 Bradley-Terry 估计偏好强度并折算到 Elo(1000 为平均水平,高 400 分约等于被偏好的机会高十倍);±95% 为源站不确定区间。":
        '<b>Elo basis</b><span>Two builds for the same prompt are judged anonymously and Bradley-Terry estimates the preference strength, mapped onto Elo (1000 = average; +400 points ≈ ten times the odds of being preferred); <strong>±95%</strong> is the source\'s uncertainty interval.</span>',
      "[谷] / [峰] 为错峰/高峰时段档,[高速] 为高速服务档;默认仅精选平台,可切换显示全部;推广跳转链接已去除。":
        '<b class="note-term">Tags &amp; scope</b><b>[Off-peak]</b> / <b>[Peak]</b> mark discounted or peak-hour slots and <b>[Hi-speed]</b> the high-speed service tier; by default only featured platforms show, with a switch to show all; referral links are stripped.',
      "精选平台覆盖阿里·百炼 / 智谱 / 字节·方舟 / Codex / Claude / DeepSeek / Kimi / MiniMax / OpenCode 九家。价格为快照口径,可能滞后于平台官网;完整筛选与购买入口请前往 <a href=\"https://www.codingplan.fyi/?view=usage\" target=\"_blank\" rel=\"noopener\">codingplan.fyi ↗</a>。":
        '<b class="note-term">Platforms</b>Featured platforms cover nine providers: Alibaba Bailian / Zhipu / ByteDance Ark / Codex / Claude / DeepSeek / Kimi / MiniMax / OpenCode. Prices are snapshot values and may lag the platforms\' own sites; for full filtering and purchase links see <a href="https://www.codingplan.fyi/?view=usage" target="_blank" rel="noopener">codingplan.fyi ↗</a>.',
      "来源套餐与月价来自 codingplan.fyi(开源 MIT),额度由 realapipricing.com(开源 MIT)补充实测值;ModelDial 平台与额度数据来自 ModelDial 订阅额度 ↗(平台与社区实测/估算口径),已并入全部套餐。随全站每日刷新。":
        '<b class="note-term">Source</b>Plans and monthly prices come from codingplan.fyi (open-source, MIT), with quotas supplemented by measured values from realapipricing.com (open-source, MIT); ModelDial platform and quota data comes from <a href="https://modeldial.com/subscriptions?period=week&amp;view=catalog" target="_blank" rel="noopener">ModelDial subscriptions ↗</a> (platforms with community-measured or estimated values) and is merged into all plans. Refreshed with the rest of the site daily.',
      "来源codingplan.fyi ↗ · 额度补充 realapipricing.com ↗(MIT) · ModelDial 订阅额度 ↗":
        '<b>Source</b><a href="https://www.codingplan.fyi/?view=usage" target="_blank" rel="noopener">codingplan.fyi ↗</a> · quota supplement <a href="https://realapipricing.com/" target="_blank" rel="noopener">realapipricing.com ↗</a> (MIT) · <a href="https://modeldial.com/subscriptions?period=week&amp;view=catalog" target="_blank" rel="noopener">ModelDial subscriptions ↗</a>',
      "说明折叠预览优先露出额度够所选用量的模型，够用的行里再优先当前缓存/时段的峰谷档位；选中品牌或具体模型后，折叠预览只展示相关档位，所选模型的档位行置顶；套餐是否够用按所选模型在当前缓存与所选时段下的最高额度判断；「实测」为补充源实测/官方口径，「单值」为源站只给单一额度、不参与档位换算；已下架套餐不展示，受限套餐标「购买受限」。":
        '<b>Notes</b>Preview rows prioritize models that cover the selected monthly usage; among covering rows, current cache tier and peak/off-peak time are preferred. After selecting a brand or specific model, the preview shows only matching tiers and pins the selected model\'s rows. Coverage uses the highest quota for the selected model at the current cache tier and usage time. “Measured” marks the supplement source\'s measured/official values; “Single value” means the source gives only one quota figure that cannot be converted across cache tiers. Delisted plans are hidden and restricted plans are marked “Restricted”.',
      "折扣 / 实测官方价折扣 = 套餐每亿单价 ÷ 同模型官方 API 每亿价,数值越低越划算;约一半行有可核实的官方三段价,其余显示 —。实测目录行内「实测/估算」沿用 ModelDial 口径,「API 等值」为源站按模型官方 API 价折算的月价值。":
        '<b class="note-term">Discount / measured</b>Official-price ratio = plan ¥ per 100M ÷ the same model\'s official API ¥ per 100M; lower is better, and about half the rows have a verifiable official three-part price (the rest show —). In the measured catalog, “Measured/Estimated” follows ModelDial\'s basis, and “API value” is the source\'s monthly value at official API prices.',
      "标签与范围[谷] / [峰] 为错峰/高峰时段档,[高速] 为高速服务档;已下架套餐不展示,受限套餐标「购买受限」,旧订阅标「旧订阅」;推广跳转链接已去除。":
        '<b class="note-term">Tags &amp; scope</b>[Off-peak] / [Peak] mark discounted or peak-hour slots and [Hi-speed] the high-speed service tier; delisted plans are hidden, restricted plans are marked “Restricted”, legacy subscriptions are marked “Legacy”, and referral links are stripped.',
      "平台范围精选视图覆盖阿里·百炼 / 智谱 / 字节·方舟 / Codex / Claude / DeepSeek / Kimi / MiniMax / OpenCode 九家。价格为快照口径,可能滞后于平台官网;完整筛选与购买入口请前往 codingplan.fyi ↗ 与 realapipricing.com ↗,实测目录见 ModelDial ↗。":
        '<b class="note-term">Platforms</b>Featured platforms cover nine providers: Alibaba Bailian / Zhipu / ByteDance Ark / Codex / Claude / DeepSeek / Kimi / MiniMax / OpenCode. Prices are snapshot values and may lag the platforms\' own sites; for full filtering and purchase links see <a href="https://www.codingplan.fyi/?view=usage" target="_blank" rel="noopener">codingplan.fyi ↗</a> and <a href="https://realapipricing.com/" target="_blank" rel="noopener">realapipricing.com ↗</a>; the measured catalog is at <a href="https://modeldial.com/subscriptions?period=week&amp;view=catalog" target="_blank" rel="noopener">ModelDial ↗</a>.',
      "权重十一个计分组等权:FrontierCode / Code Arena·WebDev / Terminal-Bench 4.0·3.0·2.1 / ModelDial / llm2014 / 亿模亿样 / AI Coding Daily / AI 十项全能 / Agent Arena / HLE-Diamond / GPQA Diamond 各 9.1%(在场 N 组各 1/N,按在场榜归一;缺测权重回流)。":
        "<b class=\"note-term\">Weights</b>All eleven scored groups carry <b>equal weight</b>: FrontierCode / Code Arena·WebDev / Terminal-Bench 4.0·3.0·2.1 / ModelDial / llm2014 / Arena of Bias / AI Coding Daily / AI Decathlon / Agent Arena / HLE at <b>9.1%</b> each (1/N over the N groups present, renormalised; missing weights flow back).",
      "排序综合分相差不到 1.5 分视为同档;同档依次按共榜支配 → 综合分 → 命中数 → 共榜净胜排列(分数优先,覆盖数只作同分次序)。":
        "<b class=\"note-term\">Ordering</b>Models within 1.5 composite points count as the same tier; within a tier, ordering goes by shared-board dominance → composite score → coverage → shared-board net wins (score first; coverage only breaks ties).",
      "权重席位该席位由移出计分组的 NL2Repo-Bench 调整而来;取消分组差异化权重,八个计分组等权,本榜与其余七组各占 12.5%(按在场权重归一,缺测回流)。":
        "<b class=\"note-term\">Weight slot</b>The seat comes from NL2Repo-Bench, which left the scored groups; all scored groups now carry equal weight — eight groups at 12.5% each (renormalized over the groups present; missing weights flow back).",
      "计分与免责计入总览综合分(八组等权 12.5%)与命中数(分母 8);数据授权 CC BY 4.0,为快照,不代表绝对评价。":
        "<b class=\"note-term\">Scoring &amp; disclaimer</b>Counted in the overview composite (eight groups, equal weight 12.5%) and coverage (out of 8); CC BY 4.0 data, a snapshot, not an absolute verdict.",
      "计分与免责计入总览综合分(八组等权 12.5%,「第三方实测」组)与命中数(分母 8);数据为快照,不代表绝对评价。":
        "<b class=\"note-term\">Scoring &amp; disclaimer</b>Counted in the overview composite (eight groups, equal weight 12.5%; “Third-party tests” group) and coverage (out of 8); data is a snapshot, not an absolute verdict.",
      "权重席位按站内判据(主办方是否被评厂商自身)独立第三方实测榜计入综合分;因 harness 逐模型混杂,2026-10-19 入组时曾压低权重;2026-11-26 起取消分组差异化权重,九个计分组等权,本榜与其余八组各占 11.1%。":
        "<b class=\"note-term\">Weight slot</b>Counts toward the composite as an independent third-party measured board (the organiser is not an evaluated vendor). Because each model runs on its own harness the weight was lowered when it joined on 2026-10-19; since 2026-11-26 group-specific weights are gone and all nine scored groups are equal, so this board gets 11.1%.",
      "计分与免责计入总览综合分(十一组等权 9.1%)与命中数(分母 11);数据授权 CC BY 4.0,为快照,不代表绝对评价。":
        "<b class=\"note-term\">Scoring &amp; disclaimer</b>Counted in the overview composite (equal weight, 10%) and coverage (out of 10); data is CC BY 4.0 licensed, a snapshot, and not an absolute verdict.",
      "计分与免责计入总览综合分(十一组等权 9.1%)与命中数(分母 11);数据为快照,不代表绝对评价。":
        "<b class=\"note-term\">Scoring &amp; disclaimer</b>Counted in the overview composite (equal weight, 10%) and coverage (out of 10); data is a snapshot and not an absolute verdict.",
      "计分与免责计入总览综合分(十一组等权 9.1%,「第三方实测」组)与命中数(分母 11);数据为快照,不代表绝对评价。":
        "<b class=\"note-term\">Scoring &amp; disclaimer</b>Counted in the overview composite (equal weight, 10%, third-party tests group) and coverage (out of 10); data is a snapshot and not an absolute verdict.",
      "计分与免责计入总览综合分(十一组等权 9.1%)与命中数(分母 11),2026-10-16 起接替下线的 AI 能力专项测试;数据为快照,不代表绝对评价。":
        "<b class=\"note-term\">Scoring &amp; disclaimer</b>Counted in the overview composite (equal weight, 10%) and coverage (out of 10); it replaced the retired AI capability suite on 2026-10-16. Data is a snapshot and not an absolute verdict."
    },
    rules: RULES
  };
})();
