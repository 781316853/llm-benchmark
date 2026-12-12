// 主控:九个页面各自的渲染入口(每个 HTML 由 scripts/build_pages.js 从 pages/shell.html 生成)。
(function () {
  "use strict";
  var D = window.D, CH = window.CH, CMP = window.CMP;
  // 「只看第三方」口径下的命中数/排名门槛(全口径:命中≥4 排名;第三方口径:7 组里≥3 排名)
  function hitOf(r) { return CMP && CMP.hitCount ? CMP.hitCount(r) : (r.benchCount || 0); }
  function rankedFloor() { return CMP && CMP.rankedFloor ? CMP.rankedFloor() : 4; }
  // 当前页由 <body data-page> 指定:每页只渲染自己那一节,页间跳转是普通链接而非页内切 class
  var CURRENT_TAB = (document.body && document.body.getAttribute("data-page")) || "overview";
  // 英文页位于 /en/ 子目录,按需注入的数据脚本要加 ../ 前缀(生成器写入 body[data-base])
  var SITE_BASE = (document.body && document.body.getAttribute("data-base")) || "";
  // 图表文字画在 canvas 里,DOM 翻译够不到,故传给 ECharts 之前先用同一张字典译好。
  // i18n.js 只在 <html lang=en> 下初始化,中文站 T 原样返回。
  function T(s) {
    var L = window.I18N && window.I18N.lookup;
    if (!L || !s) return s;
    var out = L(s);
    return out == null ? s : out;
  }
  var state = { tab: CURRENT_TAB, llmMonth: null,
    sortKey: null, sortDir: null, // sortKey 为 null 时使用默认综合排序
    highlightDomestic: true, // 总览页「高亮国产模型」开关:默认开启,高亮国产厂商模型
    showScore: true, // 总览页「显示综合分」开关:默认显示梯队旁的精确综合分
    relativeFirst: false, // 总览页「与参考差值」开关:默认关闭;开启后基准列显示与参考模型的差值
    thirdPartyOnly: false, // 总览页「只看第三方」开关:综合分只按 6 个第三方实测组等权计算
    costMode: "best",       // 性价比成本口径:"best"=API 与订阅取低(默认) / "api"=只用按量 / "subs"=只用订阅
    refModelId: null, // 差值模式的参考模型 canonical id;null=综合第1
    releaseSort: "recent", // 总览「厂商新模型发布倒计时」排序:recent=最近发布在前/stale=最久未发在前
    releaseExpanded: false, // 发布倒计时是否展开全部厂商(默认只列 MODEL_MAP.mainVendors)
    searchQuery: "", // 总览页矩阵搜索:非空时跨全部有成绩的模型筛选,不套用默认前30/参考区间截断
    plansScope: "featured", // 套餐对比页平台范围:featured=仅精选平台(默认,与源站一致)/all=所有平台
    plansView: "all", // 套餐页视图:all=全部套餐(默认)/groups=精选模型对比
    plansUsage: 5, // 每月用量(亿):用于判断套餐是否够用与推荐排序
    plansCache: 2, // 缓存占比档位索引:0/50/95/99%,默认 95%
    plansBrand: "all", // 选模型品牌筛选
    plansModels: [], // 已选具体模型(归一化模型名,最多 4 个;空=不限)
    plansMaxFee: null, // 月费上限(¥/月;null=不限)
    plansPlatforms: [], // 已选平台(空=不限;可多选)
    plansPlatformsExpanded: false, // 平台 chips 是否展开全部
    plansBrandsExpanded: false, // 品牌 chips 是否展开全部
    plansRegion: "global", // global=国内+海外全部/domestic=仅国内可直接购买
    plansTime: "day", // day=白天(峰时)/night=夜间(谷时)
    plansSort: "fit", // 排序:fit=推荐/fee=月费/quota=能用多少/value=性价比(每 ¥1 月 Token 最多)/discount=官方价几折
    plansExpanded: {}, // 全部套餐中已展开全部模型的套餐 slug
    changelogDays: 14, // 更新日志页时间窗口(天):14(默认)/30/0=不限
    clView: "tools", // 更新日志页视图:tools=按工具(默认)/monthly=按月新增功能汇总
    // 各页"仅跨榜模型"开关:false=仅显示命中≥2榜的模型,true=显示全部
    // 总览默认收起(聚焦跨榜命中),llm2014 页默认展开全部模型
    showAll: { overview: false, llm: true } };
  // 国产厂商集合(来自 MODEL_MAP.domesticVendors):用于总览页判定模型是否为国产
  var DOMESTIC = {};
  ((window.MODEL_MAP && window.MODEL_MAP.domesticVendors) || []).forEach(function (v) { DOMESTIC[v] = 1; });
  var fmtK = function (n) { return n >= 1000 ? (n / 1000).toFixed(0) + "k" : n; };
  // HLE 分数统一保留一位小数(数据源与合并结果可能是两位,页面上只展示到 0.1)
  var fmtHle = function (v) {
    return (v == null || !isFinite(v)) ? "—" : Number(v).toFixed(1) + "%";
  };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>\"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '\"': "&quot;" }[c]; }); };
  var dot = function (c) { return '<span class="vdot" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:' + (c || "#888") + ';margin-right:7px;vertical-align:middle"></span>'; };
  // 外链协议白名单:更新日志的 url/锚点取自各源站页面,不信任非 http(s) 协议(如 javascript:),
  // 不合法就退回该工具自己的日志页地址 —— 跳转入口不能因为源站被篡改而变成可执行脚本。
  function safeUrl(u, fallback) {
    var s = String(u || "").trim();
    return /^(https?:)?\/\//i.test(s) ? s : String(fallback || "");
  }
  // 表格里的模型色点 / 厂商列文字:统一取厂商身份色,使同一厂商的模型与其厂商名同色(便于按厂商扫视归类)。
  // 模型名本身不上色(避免整表变成彩色文字墙);图表按模型区分曲线时仍用 canon.color,不走这两个助手。
  // vname 的着色键固定用 canonical 厂商(与色点同一个键),第二参给实际显示的文案 ——
  // 权威基准页的部分列表格显示来源侧 org 文案,用它当着色键会取不到色、与左侧色点脱节,故二者分离。
  var vdot = function (vendor) { return dot(D.vendorColor(vendor)); };
  var vname = function (vendor, label) {
    return '<span class="vname" style="color:' + D.vendorColor(vendor) + '">' + esc(label || vendor) + '</span>';
  };
  // 榜色数值包装(榜色类见 styles.css 的 .bv-*):v 为空时返回原色占位「—」——
  // 占位符代表"该榜无此模型数据",上色会读成"这里有个值"
  var bvSpan = function (tone, v) {
    return v == null ? "—" : '<span class="bv bv-' + tone + '">' + v + '</span>';
  };
  // 给表头类数组的 [from, to] 列追加榜色类,使表头列名与格内数值同色(表头与数值共用 .bv-<tone> 绑定的 --bv-color)
  var headTone = function (headerClasses, from, to, tone) {
    for (var i = from; i <= to; i++) {
      headerClasses[i] = (headerClasses[i] ? headerClasses[i] + " " : "") + "bv bv-" + tone;
    }
    return headerClasses;
  };
  // "NEW" 徽标(近 7 天内首次上榜的模型);仅对判定为新的模型追加在模型名后
  var newBadge = function () { return ' <span class="badge-new">NEW</span>'; };
  // 版本徽标:区分 DeepSWE v1.1(默认每日刷新)与 v1.0(历史快照)数据来源
  var verBadge = function (v) {
    return v === "v1.0" ? ' <span class="badge-v10">v1.0</span>' : ' <span class="badge-v11">v1.1</span>';
  };
  // Terminal-Bench 版本徽标:标注该值取自的榜单版本(优先级 主榜 > 3.0 > 2.1)
  // 主榜版本号随抓取自动变化(当前 4.1),颜色按「是否主榜」而非写死版本号选取。
  // 注意:本文件后面的 TB_MAIN_VER 是模块级 var(在其声明处才赋值),此处用惰性读取避免取到 undefined。
  var tbMainVerLazy = function () {
    var s = (window.D && D.src && D.src.tbench) || {};
    return String(s.version || "4.0");
  };
  var tbVerBadge = function (v) {
    if (!v) return "";
    var mainV = tbMainVerLazy();
    var cls = (String(v) === mainV) ? "badge-tb40" : (v === "3.0" ? "badge-tb30" : "badge-tb21");
    return ' <span class="' + cls + '" title="榜单版本 v' + esc(v) + '">v' + esc(v) + '</span>';
  };
  // FrontierCode 版本徽标:2.0 主榜优先,1.1 只补 2.0 未收录的模型(两版任务集不同,不可直接比)
  var fcVerBadge = function (v) {
    if (!v) return "";
    var cls = v === "2.0" ? "badge-fc20" : "badge-fc11";
    return ' <span class="' + cls + '" title="FrontierCode 榜单版本 ' + esc(v) + (v === "1.1" ? "(2.0 未收录,任务集与 2.0 不同)" : "") + '">' + esc(v) + '</span>';
  };
  // 数据来源渠道徽标:official/selftest=官方榜/实测;paper/datalearner/qwen-official/deepseek-official=厂商官方发布;其余=第三方
  var SRC_LABELS = {
    official: ["官方榜", "基准官方实测榜(T1)"],
    selftest: ["官方榜", "官方竞技场/站主实测(T1)"],
    paper: ["厂商发布", "基准作者论文评测表(T2)"],
    datalearner: ["厂商发布", "厂商官方发布成绩转录(T2)"],
    "datalearner-unsourced": ["无出处", "datalearner 转录行缺出处(evidence 无 sourceUrl)· 按最低层级仅补缺,不覆盖有出处数据"],
    "qwen-official": ["厂商发布", "Qwen 官方博客/模型卡转录(T2)·effort 未标注、协议与官方实测榜不可比,仅补缺失模型,仅供参考"],
    "deepseek-official": ["厂商发布", "DeepSeek 官方更新页自测转录(T2)·官方标注 harness(TB 用 Claude Code、DeepSWE 用 Mini-SWE-V2),与基准官方实测榜不保证可比,仅补缺失模型,仅供参考"],
    "moonshot-official": ["厂商发布", "Kimi 官方发布博客自测转录(T2)·reasoning effort=max、temperature=1.0/top-p=0.95,TB 4.0 用 Claude Code 框架,与基准官方实测榜不保证可比,仅补缺失模型,仅供参考"],
    "tencent-official": ["厂商发布", "腾讯混元官方发布页自测转录(T2)·DeepSWE 用 mini-SWE-agent,TB 4.0 / TB-Science 用 Claude Code 框架,与基准官方实测榜不保证可比,仅补缺失模型,仅供参考"],
    "anthropic-official": ["厂商发布", "Anthropic 官方发布页自测转录(T2)·标注 highest-available effort,未标注 harness/温度,与基准官方实测榜不保证可比,仅补缺失模型,仅供参考"],
    "openai-official": ["厂商发布", "OpenAI 官方发布自测转录(T2)·Terminal-Bench 4.0 最高推理档 50.3%,未标注 harness/温度,与基准官方实测榜不保证可比,仅补缺失模型,仅供参考"],
    "meta-official": ["厂商发布", "Meta 官方模型卡自测转录(T2)·Terminal-Bench 4.0-AA 52.0,官方标注竞品为 best-effort,与 tbench.ai 官方榜不保证可比,仅补缺失模型,仅供参考"],
    "llm-stats": ["第三方", "第三方聚合站 llm-stats(T3)"],
    aireleasetracker: ["ART 聚合", "AI Release Tracker 第三方聚合站(T3)·分数取自各实验室公开报告、不自行复测;仅补缺失模型,不覆盖主渠道分数"],
    benchlm: ["第三方", "第三方镜像 benchlm(T3)"],
    aa: ["AA 复测", "Artificial Analysis 复测口径(T3,第三方自家 harness,分数口径偏严,仅供参考)"],
    mirror: ["第三方", "第三方镜像(T3)"],
    vals: ["vals 镜像", "vals.ai 官方镜像榜(T3)"],
    aggregate: ["第三方", "第三方评测机构(T3)"]
  };
  var srcBadge = function (src) {
    var l = SRC_LABELS[src];
    if (!l) return "";
    return ' <span class="badge-src" title="数据来源:' + esc(l[1]) + '">' + esc(l[0]) + '</span>';
  };
  // 仅当该表混合多个数据渠道时逐行标注来源徽标(单渠道表在脚注说明即可,避免视觉噪音)
  function mixedSrc(list) {
    var seen = {};
    (list || []).forEach(function (m) { if (m.src) seen[m.src] = 1; });
    return Object.keys(seen).length > 1;
  }
  // 各源 refreshedAt(定长 "YYYY-MM-DD HH:mm",字典序即时间序)取最新,作为"本站抓取"时间点;
  // 旧数据缺字段时返回 undefined,调用方须兜底不显示
  function maxRefreshedAt() {
    return [D.src.deepswe, D.src.llm, D.src.tbench, D.src.tbscience, D.src.osworld,
      D.src.lastexam, D.src.arcagi3, D.src.benchcad, D.src.hleDiamond, D.src.gpqa, D.src.nl2repo, D.src.programbench,
      D.src.cursorbench, D.src.frontiercode, D.src.frontierswe, D.src.arena_agent, D.src.arenaofbias, D.src.aicodingdaily, D.src.octathlon, D.src.aa_coding_agents]
      .map(function (s) { return s && s.refreshedAt; })
      .filter(Boolean).sort().pop();
  }
  // 快照距今多少小时:refreshedAt 是北京时间 "YYYY-MM-DD HH:mm",换成 UTC 毫秒后与当前时刻比。
  // GitHub Actions 的 schedule 在高峰期会晚数小时甚至丢点,所以页面不能把刷新时间显示成固定间隔,
  // 必须给出真实年龄,让访客自己判断这份数据有多旧。无法解析时返回 null,调用方显示 "—"。
  function refreshedAgeHours() {
    var at = maxRefreshedAt();
    if (!at) return null;
    var m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})$/.exec(at);
    if (!m) return null;
    var utc = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4] - 8, +m[5]);
    var h = (Date.now() - utc) / 36e5;
    return h > 0 ? h : 0;
  }
  // 年龄文案:"刚刚" / "17h" / "2d";null 兜底 "—"(短文案,避免在仪表框三等分格子里换行)
  function ageLabel(h) {
    if (h == null) return "—";
    if (h < 1) return "刚刚";
    if (h < 24) return Math.max(1, Math.round(h)) + "h";
    return Math.floor(h / 24) + "d";
  }
  // 长说明按句读(。;;,全半角)分行:每句一行、保留原标点,用于页头 desc 等大段落
  // 必须先分行后 esc:先转义会把 &gt; 等实体里的半角分号误当句读;产出 HTML,调用方用 innerHTML 写入
  var paraHtml = function (text) {
    if (!text) return "";
    return String(text).replace(/([。;;])\s*/g, "$1\n").split("\n")
      .filter(function (l) { return l.trim(); }).map(esc).join("<br>");
  };

  // 基准概览行文案与权重;按 benchSummary 的 key 索引
  var BENCH_DESC = {
    frontiercode: "生产级代码质量 · 2.0 主榜 / 1.1 兜底",
    llm2014: "私有题库全历史保序校正,含单任务测试成本",
    webdev: "LMArena 前端竞技场 · 匿名盲测 Elo",
    agentarena: "LMArena 真实智能体会话 · 净提升",
    arenaofbias: "前端作品社区盲评 Elo 竞技场",
    tbench: "终端 Agent 评测 · 4.0 / 3.0 / 2.1 合并",
    modeldial: "第三方实测 · 五轴 25/20/25/15/15",
    aicodingdaily: "独立第三方实测 · 7 项目 27 prompt · 总分 70",
    octathlon: "独立第三方实测 · 13 题 10 类 · 总分 100",
    hlediamond: "前沿知识 HLE-Diamond · 1000 题无工具 high"
  };
  // 综合分权重口径(2026-12-02 起九组等权):在场 N 个计分组,每组 1/N(当前 9 组各 11.1%)。
  // 文案里的百分比统一从这里取,避免「权重 12.9%」这类硬编码在分组增减后再次走样。
  var N_GROUPS = (CMP && CMP.groupCount) ? CMP.groupCount() : 9;
  var W_PCT = (CMP && CMP.groupPct) ? CMP.groupPct() : 11.1;
  var W_TXT = W_PCT + "%";
  // 九组等权,各 11.1%(随 CMP.GROUPS 自动跟随;分组增减时这里自动同步)
  var BENCH_WEIGHT = {
    frontiercode: W_TXT, llm2014: W_TXT, webdev: W_TXT, agentarena: W_TXT,
    arenaofbias: "不计分", tbench: W_TXT, modeldial: W_TXT, aicodingdaily: W_TXT,
    octathlon: W_TXT, hlediamond: W_TXT
  };

  // 毫秒 -> "34m 26s"(ModelDial 耗时展示;不足 1 分钟只显示秒)
  function fmtDur(ms) {
    if (ms == null || !isFinite(ms)) return "—";
    var s = Math.round(ms / 1000), m = Math.floor(s / 60);
    return m > 0 ? (m + "m " + (s % 60) + "s") : (s + "s");
  }
  // 美元金额(参考费用):小额保留 2 位小数,大额仍保留 2 位以免列宽跳动
  function fmtUsd(v) {
    return (v == null || !isFinite(v)) ? "—" : "$" + Number(v).toFixed(2);
  }
  // 带符号百分比(Agent Arena 净提升可为负):保留 1 位小数,正值显式加「+」,0 不显示负号
  function fmtSignedPct(v) {
    if (v == null || !isFinite(v)) return "—";
    var n = Math.round(v * 10) / 10;
    if (n === 0) n = 0;
    return (n > 0 ? "+" : "") + n.toFixed(1) + "%";
  }
  // 榜内名次徽标:第三方实测各列在数值前显示该模型在该榜的实际序号(#N)。
  // 名次取源站榜单序号(WebDev 源站无 rank 字段,按原始条目 Elo 并列计名次);
  // total 为榜内上榜条目数,放悬浮提示避免挤占窄列
  function rankBadge(rank, board, total) {
    if (rank == null || !isFinite(rank)) return "";
    var tip = board + " 榜内名次 #" + rank + (total ? " / 共 " + total + " 条上榜记录" : "");
    return '<span class="cell-rank" title="' + esc(tip) + '">#' + rank + '</span>';
  }

  // 单元格 HTML:等级分沿用等级着色,成本用较小的次要色展示
  function lmCellHtml(c) {
    var inner;
    if ((c.status === "grade" || c.status === "perfect") && c.cost != null) {
      inner = esc(c.raw.replace(/\(\s*[¥$]?\s*\d+(?:\.\d+)?\s*\)$/, "")) + ' <span class="cell-cost">¥' + c.cost + '</span>';
    } else {
      inner = esc(c.raw);
    }
    return '<span class="' + gradeClass(c) + '">' + inner + '</span>';
  }

  // 通用表格构造;headerClasses 可选(与 headers 等长),给对应 <th> 附加类(如 "num" 使表头与数据同对齐)
  function fillTable(id, headers, rowsHtml, headerClasses) {
    var t = document.getElementById(id);
    var head = "<thead><tr>" + headers.map(function (h, i) {
      var cls = headerClasses && headerClasses[i] ? ' class="' + headerClasses[i] + '"' : "";
      return "<th" + cls + ">" + h + "</th>";
    }).join("") + "</tr></thead>";
    t.innerHTML = head + "<tbody>" + rowsHtml.join("") + "</tbody>";
  }
  // 仅设置表头(用于含 data-key/排序指示符的自定义表头);headHtml 为完整的一个或多个 <tr>;tbody 单独填充
  function fillTableHead(id, headHtml) {
    var t = document.getElementById(id);
    var thead = t.querySelector("thead");
    if (thead) thead.innerHTML = headHtml;
    else t.insertAdjacentHTML("afterbegin", "<thead>" + headHtml + "</thead>");
    if (!t.querySelector("tbody")) t.insertAdjacentHTML("beforeend", "<tbody></tbody>");
  }

  // llm 等级 -> CSS class
  function gradeClass(cell) {
    if (cell.status === "pass") return "g-Pass";
    if (cell.status === "failed") return "g-Failed";
    if (cell.status === "skip") return "g-Skip";
    if (cell.status === "pending") return "g-Pending";
    // Perfect = 零扣分,与 A+ 同色
    if (cell.status === "perfect") return "g-Ap";
    if (cell.status === "grade") {
      var g = cell.grade;
      return { "A+": "g-Ap", A: "g-A", "B+": "g-Bp", B: "g-B", "C+": "g-Cp", C: "g-C", "D+": "g-Dp", D: "g-D" }[g] || "";
    }
    return "";
  }

  // 模型 API 标价查找表:{ canonId -> pricing 条目 }(data/pricing.js,由 scripts/lib/pricing.js 生成)。
  // 「性价比」列用:每百万 token 综合成本(costPerM,¥/M)与三档单价;数据缺文件时为空表,该列全显示「—」
  var PRICE_IDX = null;
  function priceIndex() {
    if (PRICE_IDX) return PRICE_IDX;
    PRICE_IDX = {};
    var P = D.pricing();
    ((P && P.models) || []).forEach(function (m) { if (!PRICE_IDX[m.id]) PRICE_IDX[m.id] = m; });
    return PRICE_IDX;
  }
  function priceOf(id) { return priceIndex()[id] || null; }
  // 订阅折算成本索引(canon id -> { costPerM, planName, ... }),合并套餐对比页的 codingplan 与 ModelDial 数据。
  // 与 API 按量并列参与性价比:两个口径都算,成本取低者(对用户最有利),悬浮里两个值都给。
  function subsOf(id) {
    var t = D.subsCost ? D.subsCost() : null;
    return t ? (t[id] || null) : null;
  }
  // 某行的双口径成本:api=按量付费,subs=订阅摊销,used=实际参与指数计算的较低值
  function costOf(r) {
    if (!r) return null;
    var api = priceOf(r.id);
    var subs = subsOf(r.id);
    var apiC = api ? api.costPerM : null;
    var subsC = subs ? subs.costPerM : null;
    var used = null, mode = null;
    var cm = state.costMode || "best";
    if (cm === "api") { if (apiC != null) { used = apiC; mode = "api"; } }
    else if (cm === "subs") { if (subsC != null) { used = subsC; mode = "subs"; } }
    else if (apiC != null && subsC != null) { if (subsC < apiC) { used = subsC; mode = "subs"; } else { used = apiC; mode = "api"; } }
    else if (apiC != null) { used = apiC; mode = "api"; }
    else if (subsC != null) { used = subsC; mode = "subs"; }
    if (used == null) return null;
    return { api: apiC, subs: subsC, used: used, mode: mode, apiSrc: api ? (api.priceSource || "") : "", subsInfo: subs };
  }
  // 性价比指数 = 综合分 ÷ 每百万 token 综合成本;仅参与排名的行(命中≥4榜)且匹配到标价时可算。
  // 列排序、格内显示与「最佳性价比」标记共用这一处,避免同一口径写三遍后走样
  function valueIndexOf(r) {
    if (!r || hitOf(r) < rankedFloor()) return null;
    var p = priceOf(r.id);
    var c2 = costOf(r);
    return c2 && c2.used ? CMP.composite(r) / c2.used : null;
  }
  // 每百万 token 成本(¥)按量级保留小数:避免「¥0.05」与「¥11.22」在同一列里宽度跳动
  function fmtCostPerM(v) {
    if (v == null || !isFinite(v)) return "—";
    var d = v < 1 ? 3 : (v < 100 ? 2 : 1);
    return "¥" + Number(v).toFixed(d);
  }

  // 总览矩阵表的列定义:key=排序键;val=取值函数;type=数据类型;bench=是否评测列(排序时过滤无值);
  // grp=分组表头归属(bench 列须按 grp 连续排列,供两级表头 colspan 合并;grp 值即分组表头显示名:
  // "榜单基准"=权威基准榜,"第三方实测"=第三方独立实测/社区盲测与站主自测);
  // tone=该榜的数据色类后缀(bv-<tone>),表头列名与格内数值同色,色值见 styles.css 的 --bench-* ——
  // 只给评测列标注,让同一列的数值颜色与列名对应,读者能一眼确认这个数出自哪个榜
  var MATRIX_COLS = [
    { key: "model",   label: "模型", type: "text", bench: false, val: function (r) { return r.id; } },
    { key: "vendor",  label: "厂商", type: "text", bench: false, val: function (r) { return r.vendor; } },
    // 梯队:综合分按金字塔权重动态分档(S+~E);作为默认排序主键,bench=false 表示排序时不过滤无值行
    // 排序取值用 -_posKey 取负:posKey 越小越好,取负后"降序=更好在前",与默认序一致;无 _posKey 时兜底综合分
    { key: "composite", label: "梯队", type: "num", bench: false,
      val: function (r) { return -(r._posKey != null ? r._posKey : CMP.composite(r)); } },
    // 性价比:综合分 ÷ 每百万 token 综合成本(data/pricing.js 的 costPerM,口径 95% 缓存输入
    // + 4.5% 未缓存输入 + 0.5% 输出,单价取 codingplan.fyi 模型 API 标价)。
    // bench:false → 渲染为纵跨两级表头的非评测列(不占用「榜单基准/第三方实测」分组);
    // 取值与格内显示严格一致:仅参与排名的行(命中≥4榜)才有值,「参考」「仅单榜」行一律 null
    //   (它们格内显示「—」,若这里仍返回数,排序时会把它们按比值插进排名行之间 —— 排序依据与
    //    看到的内容就对不上了);nullLast 再把 null 行恒定沉底,不随升/降序翻转跑到最前
    { key: "value", label: "性价比", type: "num", bench: false, nullLast: true,
      tip: "性价比指数 = 综合分 ÷ 每百万 token 成本(¥/M)。成本双口径取低者:① API 按量 = 95% 缓存输入 + 4.5% 未缓存输入 + 0.5% 输出 折算(codingplan.fyi 为主、models.dev 补缺,美元按 6.8 折人民币);② 订阅摊销 = 月费 ≥ ¥50 的套餐月费 ÷ 95% 缓存档月额度,合并套餐对比页的 codingplan 与 ModelDial 数据。Google 优先 Google/Antigravity,Claude 优先官方订阅,千问优先 Qoder/阿里云,腾讯优先 WorkBuddy/腾讯云,zAI 优先智谱/GLM,xAI 优先 Grok/X Subscription;DeepSeek 优先官方价折扣前三平台,Meta 优先高额度平台。仅命中≥4榜的排名模型计算,悬浮可见两口径明细",
      val: valueIndexOf },
    { key: "frontiercode", label: "FrontierCode (2.0/1.1)", type: "num", bench: true, grp: "榜单基准", tone: "frontiercode",
      tip: "FrontierCode(Cognition 生产级代码质量榜):真实仓库任务端到端交付并通过隐藏测试的比例;2.0 主榜优先,未收录的模型回退 1.1(两版任务集不同、分数不可直接比较,故综合分按版本内归一定标);计入综合分(九组等权)与命中数",
      val: function (r) { return r.frontiercode ? r.frontiercode.score : null; } },
    // Terminal-Bench 多版本(4.0/3.0/2.1)单值列:得分%,版本内取最高、跨版本取优先级最高版本(4.0>3.0>2.1);计入综合分与命中数;完整条目见「权威基准测试」页
    { key: "tbench", label: "Terminal-Bench (解决率)", type: "num", bench: true, grp: "榜单基准", tone: "tbench",
      val: function (r) { return r.tbench ? r.tbench.score : null; } },
    // NL2Repo-Bench 自 2026-09-19 起移出总览矩阵(不再计入综合分与命中数),改由
    // 「权威基准测试」页仅展示;数据仍加载(data/nl2repo.js)供该页使用。
    // HLE-Diamond:权威知识基准,归入「榜单基准」组;计入综合分(九组等权)与命中数,
    // 分数统一为无工具(闭卷)口径;完整榜单见「权威基准测试」页。
    // 2026-12-02 起 GPQA Diamond 退出本列与综合分(仅在权威页展示),本列只显示 HLE-Diamond 原值;
    // key 沿用 knowledgeavg,避免排序状态与外部引用失效。
    { key: "knowledgeavg", label: "HLE-Diamond (%)", type: "num", bench: true, grp: "榜单基准", tone: "hle",
      tip: "HLE-Diamond(1000 题子集,无工具 high reasoning)准确率",
      val: function (r) { return (r.hlediamond && r.hlediamond.score != null) ? r.hlediamond.score : null; } },
    // ModelDial 雷达单值列(归入「第三方实测」组首位):第三方独立实测的五轴综合能力分
    // (0-100,后端 25%/前端 20%/自主交付 25%/审美 15%/可维护 15% 加权);计入综合分与命中数;
    // 格内为综合分,口径与分项/耗时/费用放 th 悬浮提示;完整榜见「ModelDial」页
    // 2026-12-04 源站升 v3:第三轴由「知识与推理」换成「自主交付」(mainline closure),五轴权重同步调整
    { key: "modeldial", label: "ModelDial (综合分)", type: "num", bench: true, grp: "第三方实测", tone: "modeldial",
      tip: "ModelDial 雷达五轴综合分(0-100):第三方独立实测,后端与测试 25% + 前端与交互 20% + 自主交付 25% + 视觉审美 15% + 可维护性 15% 加权(v3 起「知识与推理」退出加权,改由「自主交付」承担第三轴);同一模型按推理强度分档多次测试后取最高分配置入榜;外部产品条目带「外部」标记(源站标为非 API 排名);计入综合分(九组等权,权重 " + W_TXT + ")与命中数",
      val: function (r) { return r.modeldial ? r.modeldial.score : null; } },
    // Code Arena · WebDev 单值列(Elo 原值):归入「第三方实测」组(社区盲测竞技场);排序时仅显示有值的模型
    { key: "webdev", label: "WebDev (Elo)", type: "num", bench: true, grp: "第三方实测", tone: "webdev",
      val: function (r) { return (r.webdev && r.webdev.score != null) ? r.webdev.score : null; } },
    // Agent Arena:真实智能体会话的净提升 %(可为负;同一模型按推理强度取最高分档);计入综合分(2026-11-26 起等权)与命中数
    { key: "agentarena", label: "Agent Arena (净提升)", type: "num", bench: true, grp: "第三方实测", tone: "agentarena",
      tip: "LMArena Agent Arena 净提升(%):IPS(因果追踪)估计模型在真实智能体会话中相对 Arena 基线的提升,可为负;同一模型按推理强度分档多次上榜时取最高分;另记 95% 区间、独立会话数与观测数;计入综合分(九组等权,权重 " + W_TXT + ")与命中数",
      val: function (r) { return (r.agentarena && r.agentarena.score != null) ? r.agentarena.score : null; } },
    { key: "llm",     label: "llm2014 (全历史/100)", type: "num", bench: true, grp: "第三方实测", tone: "llm",
      tip: "llm2014 全历史保序校正分:难度校正 + 月度保序,同分按最新月份优先;可超过 100 或为负;已计入综合分(九组等权,权重 " + W_TXT + ")与命中数",
      val: function (r) { return (r.llm && r.llm.norm != null) ? r.llm.norm : null; } },
    // 亿模亿样已从矩阵展示与综合分计分组移除,仅保留独立榜单页
    // AI Coding Daily 与 AI 十项全能合并为一列,格内保留两项原始成绩与各自满分
    { key: "agentdaily", label: "AI Coding / 十项全能", type: "num", bench: true, grp: "第三方实测", tone: "aicodingdaily",
      tip: "AI Coding Daily(总分/70)与 AI 十项全能(总分/100)合并展示;格内第一行为 AI Coding Daily,第二行为 AI 十项全能;点击排序按两项归一化百分比的平均值排序,综合分与命中数仍按原两组独立计算",
      val: function (r) {
        var ac = r.aicodingdaily && r.aicodingdaily.score;
        var oc = r.octathlon && r.octathlon.score;
        var vals = [];
        if (ac != null && isFinite(ac)) vals.push(ac / 70 * 100);
        if (oc != null && isFinite(oc)) vals.push(oc);
        return vals.length ? vals.reduce(function (a, b) { return a + b; }, 0) / vals.length : null;
      } },
    { key: "hits",    label: "命中", type: "num", bench: false, val: function (r) { return hitOf(r); } }
  ];

  // 计算点击某列后的排序方向:新列首击一律降序(高->低),同列在升序/降序间翻转
  function nextSortDir(key) {
    if (state.sortKey !== key) return "desc";
    return state.sortDir === "asc" ? "desc" : "asc";
  }

  // 对矩阵行执行 过滤(评测列去无值)+ 排序;返回新数组,不改原数据
  // keepMissing:搜索态与「显示全部模型」下按评测列排序时保留该列无值的行(显示「—」)并沉底 ——
  // 搜到/要求全量的模型不该因为恰好缺这一榜就从结果里消失;非搜索且非全量时仍维持「按评测列排序只列有值模型」
  function sortedMatrixRows(rows, keepMissing) {
    if (!state.sortKey) return rows; // null => 默认综合排序,沿用 CMP.matrix 原序
    var col = MATRIX_COLS.filter(function (c) { return c.key === state.sortKey; })[0];
    if (!col) return rows;
    var list = rows.slice();
    // 评测列排序时仅保留该列有值的模型(搜索/显示全部时除外)
    if (col.bench && !keepMissing) list = list.filter(function (r) { return col.val(r) != null; });
    list.sort(function (a, b) {
      var va = col.val(a), vb = col.val(b);
      if (col.type === "text") return String(va).localeCompare(String(vb), "zh");
      return (va == null ? -1 : va) - (vb == null ? -1 : vb); // 默认升序(低→高)
    });
    if (state.sortDir === "desc") list.reverse(); // 降序(高→低):反转升序结果
    // 无值行恒定沉底:声明了 nullLast 的列(性价比)与搜索态(保留了缺测行)需要 —— 升序时 null
    // 已被排到最前,降序 reverse 后又跑到最前,两种方向都得挪到末尾;其余情况此处为 no-op
    if (col.nullLast || keepMissing) {
      var withV = [], withoutV = [];
      list.forEach(function (r) { (col.val(r) == null ? withoutV : withV).push(r); });
      list = withV.concat(withoutV);
    }
    return list;
  }

  // 跨榜命中映射:{ canonId -> benchCount }(基于当前 llm 月份)
  function hitMap() {
    var u = D.unified(state.llmMonth), m = {};
    Object.keys(u).forEach(function (k) { m[k] = u[k].benchCount; });
    return m;
  }
  // 按 showAll 过滤:list=待过滤项; getId=取 canonical id; showAll=真则全量,否则仅命中≥2榜
  // 第二批榜源还没到时不筛:否则会按半个数据集把命中 2-3 榜的模型整批砍掉
  // (到达后由 refreshAfterDeferred 重绘一次自动修正)。
  // 过滤后若为空(理论上不会)自动回退全量,保证页面不空
  function filterHits(list, getId, showAll) {
    if (showAll || !benchComplete()) return list;
    var m = hitMap();
    var kept = list.filter(function (it) { return (m[getId(it)] || 0) >= 2; });
    return kept.length ? kept : list;
  }

  // ===== 总览矩阵模型搜索 =====
  // 检索范围:canonical 名 + 厂商(含 models.js 的中文别名,如「智谱」「阿里」)+ 各榜登记的
  // 别名(如 llm2014 的 "Kimi 2.6")。归一形式抹掉大小写、空格与连字符差异,
  // 输入多个词时要求全部命中(AND)。
  var SEARCH_HAY = null;
  var VENDOR_ALIAS = (window.MODEL_MAP && window.MODEL_MAP.vendorAliases) || {};
  function searchHaystack(r) {
    if (!SEARCH_HAY) {
      SEARCH_HAY = {};
      var manualList = (window.MODEL_MAP && window.MODEL_MAP.canonical) || [];
      var autoList = (window.MODEL_MAP_AUTO && window.MODEL_MAP_AUTO.canonical) || [];
      manualList.concat(autoList).forEach(function (m) {
        SEARCH_HAY[m.id] = [m.id, m.vendor].concat(m.aliases || [], VENDOR_ALIAS[m.vendor] || []).join(" ");
      });
    }
    return SEARCH_HAY[r.id] || (r.id + " " + (r.vendor || "") + " " + (VENDOR_ALIAS[r.vendor] || []).join(" "));
  }
  var normSearch = function (s) { return String(s == null ? "" : s).toLowerCase().replace(/[\s\-_·/]+/g, ""); };
  // 只保留归一后仍有内容的词:纯连字符/空格查询会归一成空串,indexOf("") 命中一切
  function searchTokens(q) {
    return String(q == null ? "" : q).trim().split(/\s+/).filter(function (t) { return normSearch(t); });
  }
  function matchRow(r, tokens) {
    if (!tokens.length) return true;
    var hay = normSearch(searchHaystack(r));
    return tokens.every(function (t) { return hay.indexOf(normSearch(t)) !== -1; });
  }
  // 高亮按用户原始输入匹配:归一形式(去连字符/空格)后的位置对不回原名,故两者分工 ——
  // 命中判定用归一形式,高亮只用原样片段,匹配不上(如走别名命中)就不加标记
  var reEscape = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); };
  function hlSearch(text, tokens) {
    var s = String(text == null ? "" : text);
    if (!tokens.length) return esc(s);
    var re = new RegExp("(" + tokens.map(reEscape).join("|") + ")", "gi");
    return s.split(re).map(function (seg, i) {
      return i % 2 ? '<mark class="search-hit">' + esc(seg) + '</mark>' : esc(seg);
    }).join("");
  }

  // ===== 总览页 AI 热点总结(仿「AI 早报」:概览目录 + 详情卡片,面板内滚动) =====
  // 从 window.NEWS 读取近 2 天新闻;按类型分组编号 #1..#N,顶部目录可跳到下方详情卡片。
  // 关键术语高亮:对已 esc 的文本单遍包 <b>,只加标签不重解释(转义实体为小写,不会被下列规则误命中)。
  // 覆盖:百分比 / 模型版本号(字母+数字,如 Qwen-Image-2.1、Step 5)/ 带单位数字(600B、5美元、100万 Token)/ 全大写缩写。
  var KW_STOP = { AI: 1 }; // 停用词:避免整屏「AI」都加粗
  var KW_RE = /(\d+(?:\.\d+)?%|[A-Za-z][\w.\-]*\d[\w.\-]*|\d+(?:\.\d+)?\s*(?:B|K|M|亿|万|美元|元|tokens?|层|个|组|条|人|倍)|[A-Z]{2,})/g;
  function hl(escaped) {
    return String(escaped).replace(KW_RE, function (m) {
      return KW_STOP[m.trim()] ? m : '<b class="news-kw">' + m + '</b>';
    });
  }
  function renderNews() {
    var inner = document.getElementById("newsTickerInner");
    if (!inner) return;
    var NEWS = window.NEWS || {};
    var items = (NEWS.items || []).slice().sort(function (a, b) {
      return (a.date || "") < (b.date || "") ? 1 : ((a.date || "") > (b.date || "") ? -1 : 0);
    });
    // 顶部提示:更新频率 + 保留天数 + 更新时间
    var hint = document.getElementById("newsHint");
    if (hint) {
      var base = "每 2 小时更新 · 仅保留最近 " + (NEWS.retentionDays || 2) + " 天";
      hint.textContent = NEWS.updated ? (base + " · 更新于 " + NEWS.updated) : base;
    }
    if (!items.length) {
      inner.innerHTML = '<div class="news-empty">暂无热点新闻,等待每日数据刷新…</div>';
      return;
    }
    // 按类型分组(展示顺序取数据文件中的 types 列表)
    var order = NEWS.types || ["模型发布", "公司动态", "技术研究", "政策与安全", "行业动态"];
    var groups = {};
    items.forEach(function (it) { (groups[it.type] = groups[it.type] || []).push(it); });
    // 展平成「分类顺序」的一维列表并赋全局排名 #1..#N(目录与详情卡片共用同一 rank)
    var flat = [], inFlat = {};
    var push = function (it) { if (inFlat[it.url]) return; inFlat[it.url] = 1; it._rank = flat.length + 1; flat.push(it); };
    order.forEach(function (t) { (groups[t] || []).forEach(push); });
    items.forEach(push); // 兜底:types 未覆盖到的类型条目追加在末尾
    // 翻译降级标注:标题里一个中文字符都没有,说明自动翻译没成功(英文源),标出「原文」。
    var origBadge = function (it) {
      return /[\u4e00-\u9fff]/.test(it.title || "") ? ""
        : '<span class="news-orig" title="自动翻译未成功,此处为英文原文">原文</span>';
    };
    // 1) 概览目录:按类型分组,每行 #N + 标题(单行省略),点击跳到详情卡片
    var tocHtml = order.filter(function (t) { return groups[t] && groups[t].length; }).map(function (t) {
      var links = groups[t].map(function (it) {
        return '<a class="news-toc-link" data-rank="' + it._rank + '" title="' + esc(it.title) + '">' +
          '<span class="news-toc-rank">#' + it._rank + '</span>' +
          '<span class="news-toc-title">' + esc(it.title) + '</span></a>';
      }).join("");
      return '<div class="news-toc-group">' +
        '<div class="news-toc-head">' + esc(t) + '<span class="news-toc-count">' + groups[t].length + ' 条</span></div>' +
        links + '</div>';
    }).join("");
    // 2) 详情卡片:按 rank 平铺,标题可换行 + 完整摘要(关键词加粗)+ 来源/日期/原文链接
    var cardsHtml = flat.map(function (it) {
      var date = (it.date || "").slice(5); // YYYY-MM-DD -> MM-DD
      var showBrief = it.brief && it.brief !== it.title; // HN 等无独立摘要时不重复标题
      return '<article class="news-card" id="news-card-' + it._rank + '">' +
        '<header class="news-card-head">' +
          '<span class="news-card-rank">#' + it._rank + '</span>' +
          '<h3 class="news-card-title">' + esc(it.title) + '</h3>' + origBadge(it) +
        '</header>' +
        (showBrief ? '<p class="news-card-brief">' + hl(esc(it.brief)) + '</p>' : "") +
        '<div class="news-card-meta">' +
          (it.source ? '<span class="news-card-source">' + esc(it.source) + '</span>' : "") +
          (date ? '<span class="news-card-date">' + esc(date) + '</span>' : "") +
          '<a class="news-card-link" href="' + esc(it.url) + '" target="_blank" rel="noopener">原文 ↗</a>' +
        '</div>' +
        '</article>';
    }).join("");
    inner.innerHTML = '<div class="news-toc">' + tocHtml + '</div><div class="news-cards">' + cardsHtml + '</div>';
  }

  // ===== 厂商新模型发布倒计时(总览) =====
  // 数据:data/releases.js(window.RELEASES),由 scripts/lib/release-clock.js 每日汇总各源发布日期。
  // 天数按本机日期计算;条形长度按当前可见厂商的最大天数等比,行内保留天数/模型/日期文字。
  function releasePack() {
    var data = window.RELEASES;
    if (!data || !Array.isArray(data.vendors) || !data.vendors.length) return null;
    var now = new Date();
    var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    var rows = data.vendors.map(function (v) {
      var t = Date.parse(v.date + "T00:00:00Z");
      var days = isFinite(t) ? Math.max(0, Math.round((today - t) / 86400000)) : 0;
      return { vendor: v.vendor, date: v.date, model: v.model, src: v.src, days: days,
        color: D.vendorColor(v.vendor) };
    });
    rows.sort(function (a, b) {
      if (a.days !== b.days) return state.releaseSort === "stale" ? b.days - a.days : a.days - b.days;
      return a.vendor < b.vendor ? -1 : (a.vendor > b.vendor ? 1 : 0);
    });
    var main = {};
    ((window.MODEL_MAP && window.MODEL_MAP.mainVendors) || []).forEach(function (v) { main[v] = 1; });
    var primary = rows.filter(function (r) { return main[r.vendor]; });
    var rest = rows.filter(function (r) { return !main[r.vendor]; });
    // 主要厂商清单缺失或全被过滤时兜底取前 12 家,保证区块不会空
    if (!primary.length) { primary = rows.slice(0, 12); rest = rows.slice(12); }
    return { data: data, rows: rows, primary: primary, rest: rest };
  }

  function renderReleaseClock() {
    var section = document.getElementById("releaseSection");
    var chart = document.getElementById("releaseChart");
    if (!section || !chart) return;
    var pack = releasePack();
    if (!pack) { section.hidden = true; return; }
    section.hidden = false;
    var visible = state.releaseExpanded ? pack.rows : pack.primary;
    var maxDays = visible.reduce(function (m, r) { return Math.max(m, r.days); }, 0);
    var scaleMax = Math.max(1, maxDays);
    var bars = visible.map(function (r) {
      var pct = Math.max(1.2, r.days / scaleMax * 100);
      var fill = "width:" + pct.toFixed(2) + "%;" +
        (r.days <= 7 ? "background:var(--accent)" : "background:" + r.color);
      var tip = r.vendor + " · " + r.date + " 发布 " + r.model + " · 来源:" + r.src;
      return '<div class="release-bar-row' + (r.days <= 7 ? " is-fresh" : "") +
        (r.days > 60 ? " is-stale" : "") + '" title="' + esc(tip) + '">' +
        '<span class="release-bar-vendor">' + vdot(r.vendor) +
          '<span class="release-bar-name">' + esc(r.vendor) + '</span></span>' +
        '<span class="release-bar-track"><i class="release-bar-fill" style="' + fill + '"></i></span>' +
        '<span class="release-bar-days">' + r.days + ' 天</span>' +
        '<span class="release-bar-last"><span class="release-bar-model">' + esc(r.model) + '</span>' +
          '<span class="release-bar-date">' + esc(r.date.slice(5)) + '</span></span>' +
        '</div>';
    }).join("");
    chart.innerHTML =
      '<div class="release-chart-head"><b>距上次发布天数</b><em>条形按天数等比 · 最长 ' + maxDays + ' 天</em></div>' +
      '<div class="release-bars">' + bars + '</div>' +
      '<div class="release-scale"><span></span><span class="release-scale-bar"><i>0</i><i>' + maxDays + ' 天</i></span>' +
        '<span></span><span></span></div>';
    var more = document.getElementById("releaseMore");
    if (more) {
      more.hidden = !pack.rest.length;
      more.textContent = state.releaseExpanded ? "收起其他厂商" : "展开其余 " + pack.rest.length + " 家厂商";
      more.setAttribute("aria-expanded", state.releaseExpanded ? "true" : "false");
    }
    var sortWrap = document.getElementById("releaseSort");
    if (sortWrap) {
      Array.prototype.forEach.call(sortWrap.querySelectorAll("[data-release-sort]"), function (b) {
        var on = b.getAttribute("data-release-sort") === state.releaseSort;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
    var note = document.getElementById("releaseNote");
    if (note) {
      note.innerHTML = esc("发布日期取自 ModelDial、Terminal-Bench、APEX、datalearner 等榜单与厂商官方发布监听;仅统计已收录发布日期的主流厂商,天数为本机日期与发布日期的自然日差。") +
        (pack.data.updated ? ' <span class="release-updated">数据更新于 ' + esc(pack.data.updated) + "</span>" : "");
    }
  }

  // ===== 1) 总览 =====
  function renderOverview() {
    renderNews();
    // 发布倒计时:位于首屏之下,先出骨架,滚到附近再渲染(图表容器独立,不动 section 里的工具条)
    lazyRender(document.getElementById("releaseChart"), "block", 0, 0, renderReleaseClock);
    // 核心基准速览:紧凑榜单行(序号 / 名称与描述 / 权重与规模 / 头名)
    var sum = D.benchSummary();
    document.getElementById("benchCards").innerHTML = '<div class="bench-list">' + sum.map(function (b, i) {
      var idx = i + 1 < 10 ? "0" + (i + 1) : String(i + 1);
      var stats = b.stats.map(function (s) {
        return '<span data-i18n-ctx="card-stats"><b>' + esc(s.v) + '</b>' + esc(s.l) + '</span>';
      }).join("");
      return '<a class="bench-item" href="' + esc(b.url || "") + '" target="_blank" rel="noopener">' +
        '<span class="bi-idx">' + idx + '</span>' +
        '<span class="bi-content">' +
          '<span class="bi-head"><span class="bi-name">' + esc(b.name) + '</span>' +
            '<span class="bc-tag">' + esc(b.tag) + '</span></span>' +
          '<span class="bi-desc">' + esc(BENCH_DESC[b.key] || "") + '</span>' +
          '<span class="bi-meta"><span data-i18n-ctx="card-weight"><b>' + (BENCH_WEIGHT[b.key] || "—") + '</b>权重</span>' + stats +
            '<span>更新 ' + esc(b.updated || "—") + '</span></span>' +
        '</span>' +
        '<span class="bi-top"><span class="bi-top-label">头名</span>' +
          '<span class="bi-top-value">' + esc(b.top) + '</span></span>' +
        '</a>';
    }).join("") + '</div>';

    // 矩阵在首屏之下(实测顶部 1759px,视口 1108px):骨架先占位,滚到附近再真正构建。
    // 骨架按 10 列 × 12 行铺,让区块预先有接近真实的高度,滚动时不会突然撑开。
    lazyRender(document.getElementById("matrixTable"), "table", 10, 12, renderMatrix);
  }

  // 交叉模型矩阵:搜索、开关与表头排序只重绘这一块,不连带重建新闻目录与基准卡片
  // (整页重绘会把新闻面板的滚动位置重置回顶部,长列表里每敲一个字都会跳)
  function renderMatrix() {
    // 矩阵表:先分配梯队(基于全量排名行(命中≥4榜),按 matrix 的可见序),再选取展示行。
    // 默认:排名行按综合分排序取前30;命中 2-3 榜的「参考」模型不计算综合分(展示为「—」),按在场各榜
    // 的榜内稳健标准分加权(与排名行综合分完全同口径:无豁免、无折减)比对落入相应名次间隔,
    // 仅在前30区间内混排计入(序号计「—」,不占前30名额),第 30 个排名行之后的行(含参考行)一律截断。
    // 勾选「显示全部模型」:行集门槛降到 2 榜,展开全部命中≥2榜的模型(排名行 + 参考行);
    // 命中 1 榜的单榜模型不展开,只在搜索态出现,避免单榜长尾淹没跨榜对比。
    // 搜索态:行集门槛同样降到 1 榜(命中 1 榜的模型也要能被搜到),再只保留命中查询的行 ——
    // 默认视图的前30/参考区间截断不生效,否则默认收起的目标模型搜不到。
    var query = String(state.searchQuery || "").trim();
    var tokens = searchTokens(query);
    var searching = tokens.length > 0;
    var matrixRows = CMP.matrix(state.llmMonth, searching ? 1 : (state.showAll.overview ? 2 : 3));
    CMP.assignTiers(matrixRows.filter(function (r) { return hitOf(r) >= rankedFloor(); }));
    // 排名序号按 CMP.matrix 的默认排名序取:搜索结果里显示真实名次,而不是「第几个匹配」
    var rankById = {}, rankSeq = 0;
    matrixRows.forEach(function (r) { if (hitOf(r) >= rankedFloor()) rankById[r.id] = ++rankSeq; });
    var allRows = sortedMatrixRows(matrixRows, searching || state.showAll.overview);
    var rows = allRows;
    if (searching) {
      rows = allRows.filter(function (r) { return matchRow(r, tokens); });
    } else if (!state.showAll.overview) {
      rows = [];
      var ranked = 0;
      for (var ri = 0; ri < allRows.length && ranked < 30; ri++) {
        var r0 = allRows[ri];
        if (hitOf(r0) >= rankedFloor()) { rows.push(r0); ranked++; }
        else if (hitOf(r0) >= rankedFloor() - 1) rows.push(r0);
      }
    }
    if (!rows.length && !searching) rows = allRows;
    // 差值模式参考模型:默认综合第 1;工具栏下拉可选当前可见行中的任意模型。
    // 选中行在矩阵里加 row-ref 高亮,未选中时下拉框隐藏。
    var rankedRows = matrixRows.filter(function (r) { return hitOf(r) >= rankedFloor(); });
    var firstOverall = rankedRows[0] || null;
    var selectedRefRow = null;
    var refWrap = document.getElementById("ovRefWrap");
    var refSel = document.getElementById("ovRefModel");
    if (state.relativeFirst) {
      selectedRefRow = state.refModelId
        ? (rows.filter(function (r) { return r.id === state.refModelId; })[0] ||
           matrixRows.filter(function (r) { return r.id === state.refModelId; })[0] || null)
        : null;
      if (!selectedRefRow) selectedRefRow = firstOverall;
      if (selectedRefRow) state.refModelId = selectedRefRow.id;
      if (refWrap) refWrap.hidden = false;
      if (refSel) {
        var refOptions = rows.slice();
        if (selectedRefRow && !refOptions.some(function (r) { return r.id === selectedRefRow.id; })) {
          refOptions.unshift(selectedRefRow);
        }
        refSel.innerHTML = refOptions.map(function (r) {
          var rk = rankById[r.id];
          var label = rk ? "#" + rk + " · " + r.id
            : ((hitOf(r) >= 2 && hitOf(r) < rankedFloor()) ? T("参考") + " · " + r.id : T("单榜") + " · " + r.id);
          return '<option value="' + esc(r.id) + '">' + esc(label) + '</option>';
        }).join("");
        refSel.value = selectedRefRow ? selectedRefRow.id : "";
      }
    } else if (refWrap) {
      refWrap.hidden = true;
    }
    // 前20名「最佳性价比」标记:只在排名行(命中≥4榜,不含参考/单榜)里取性价比指数最高者。
    // 以 matrixRows 的排名序而非当前可见序为准 —— 点其它列排序或勾选「显示全部」时,标记对象保持不变。
    // 并列时保留排名更靠前者(严格大于,首个最大值即排名最高者)
    var topRanked = matrixRows.filter(function (r) { return hitOf(r) >= rankedFloor(); }).slice(0, 20);
    var bestValueRow = null, bestValueIdx = -Infinity;
    topRanked.forEach(function (r) {
      var idx = valueIndexOf(r);
      if (idx != null && idx > bestValueIdx) { bestValueIdx = idx; bestValueRow = r; }
    });
    // 未参与排名的行(命中 <4 榜)序号列固定「—」;参与排名的行取全量排名序中的真实名次
    // 第三方实测各榜的上榜条目数:名次徽标(#N)悬浮提示的分母,直接取各源榜单条目数
    var rsrc = function (k) { return (D.src[k] || {}).models || []; };
    var llmAll = D.llmAllTime();
    var RANK_TOTAL = {
      modeldial: rsrc("modeldial").length,
      webdev: rsrc("webdev").length,
      agentarena: rsrc("arena_agent").length,
      llm: llmAll.rankedCount,
      arenaofbias: rsrc("arenaofbias").length,
      aicodingdaily: rsrc("aicodingdaily").length,
      octathlon: rsrc("octathlon").length
    };
    // ===== 与参考差值模式 =====
    // 参考模型默认综合排名第 1,可在工具栏下拉切换;某项参考模型无成绩时,
    // 取排名最靠前且有该成绩的模型(该行原值旁标「基准」)。仅转换基准列,综合分/梯队/性价比/命中数保持原口径。
    var REL_COLS = MATRIX_COLS.filter(function (c) { return c.bench; });
    // 合并列内仍分别计算两项原始成绩的参考差值(2026-12-02 起 GPQA 退出矩阵,不再参与)
    REL_COLS.push(
      { key: "hlediamond", label: "HLE-Diamond", val: function (e) { return e.hlediamond ? e.hlediamond.score : null; } },
      { key: "aicodingdaily", label: "AI Coding Daily", val: function (e) { return e.aicodingdaily ? e.aicodingdaily.score : null; } },
      { key: "octathlon", label: "AI 十项全能", val: function (e) { return e.octathlon ? e.octathlon.score : null; } }
    );
    var relRefs = {};
    var relBaseModel = null;
    if (state.relativeFirst) {
      if (selectedRefRow) relBaseModel = selectedRefRow.id;
      REL_COLS.forEach(function (c) {
        var refRow = null, refVal = null;
        if (selectedRefRow) {
          var v0 = c.val(selectedRefRow);
          if (v0 != null && isFinite(v0)) { refRow = selectedRefRow; refVal = v0; }
        }
        if (!refRow) {
          for (var i = 0; i < rankedRows.length; i++) {
            var v = c.val(rankedRows[i]);
            if (v != null && isFinite(v)) { refRow = rankedRows[i]; refVal = v; break; }
          }
        }
        relRefs[c.key] = refRow
          ? { value: refVal, model: refRow.id, primary: refRow === selectedRefRow, label: c.label }
          : null;
      });
    }
    // 基准列数值:常规模式原样输出;差值模式输出「该模型成绩 − 基准模型成绩」,正数高于基准、负数低于基准。
    // 基准模型自身显示原值(方便看第一名真实分数);若该项基准不是综合第 1(第一名缺该项),原值旁标「基准」。
    // rawText 为原值文案(带单位/符号),baseTitle 为原有悬浮说明,extraClass 例:cell-val,rowId 为该行 canonical id。
    function scoreSpan(key, raw, tone, rawText, baseTitle, extraClass, rowId) {
      var cls = (extraClass ? extraClass + " " : "") + "bv bv-" + tone;
      if (raw == null || !isFinite(raw)) return "—";
      if (!state.relativeFirst) {
        return '<span class="' + cls + '"' + (baseTitle ? ' title="' + esc(baseTitle) + '"' : "") + '>' + rawText + '</span>';
      }
      var ref = relRefs[key];
      if (!ref) return '<span class="' + cls + '" title="基准模型在该项无成绩,无法计算差值">—</span>';
      if (rowId && rowId === ref.model) {
        var baseParts = [];
        if (baseTitle) baseParts.push(baseTitle);
        baseParts.push(ref.primary
          ? "参考模型原值:" + rawText
          : "基准模型原值:" + rawText + "(该项参考模型无成绩,取排名最靠前且有该成绩的模型)");
        return '<span class="' + cls + '" title="' + esc(baseParts.join(" · ")) + '">' + rawText + '</span>' +
          (ref.primary ? "" : ' <span class="cell-cost">基准</span>');
      }
      var precision = key === "llm" ? 2 : (key === "webdev" || key === "arenaofbias" ? 0 : 1);
      var scale = Math.pow(10, precision);
      var rounded = Math.round((raw - ref.value) * scale) / scale;
      if (rounded === 0) rounded = 0; // 消除 -0
      var txt = (rounded > 0 ? "+" : "") + rounded.toFixed(precision);
      var titleParts = [];
      if (baseTitle) titleParts.push(baseTitle);
      titleParts.push("与" + (ref.primary ? "参考模型" : "排名最靠前且有该成绩的模型") + " " + ref.model +
        " 的 " + ref.label + " 差值:" + txt + "(原值 " + rawText + ";基准 " + ref.value + ")");
      return '<span class="' + cls + '" title="' + esc(titleParts.join(" · ")) + '">' + txt + '</span>';
    }
    // 亿模亿样单元格:Elo 原值上该榜数据色 + ±95% 区间(灰字元数据,与 WebDev 列同款分工);
    // 悬浮补排名/推理强度/比较场次/胜率/档位数与源站「暂定」标记
    var biasCell = function (r) {
      var m = r.arenaofbias;
      if (!m || m.score == null) return "—";
      var meta = ["排名 #" + m.rank];
      if (m.effort) meta.push("强度 " + m.effort);
      if (m.games != null) meta.push(m.games + " 场有效比较");
      if (m.winRate != null) meta.push("胜率 " + (Math.round(m.winRate * 1000) / 10) + "%");
      if (m.configs) meta.push(m.configs + " 个档位取最高");
      if (m.provisional) meta.push("源站标「暂定」(有效比较 < 30 次)");
      return rankBadge(m.rank, "亿模亿样", RANK_TOTAL.arenaofbias) +
        scoreSpan("arenaofbias", m.score, "arenaofbias", String(m.score), meta.join(" · "), null, r.id) +
        (typeof m.interval === "number" ? '<span class="cell-cost">±' + m.interval + '</span>' : "");
    };
    // WebDev 空单元格提示:带上源站数据日期(口径见 scripts/sources/arena_webdev.js 的 temporalCoverage),
    // 区分「源站快照还没收录这个型号」与「页面没抓到数据」—— 前者是事实,后者是故障。
    var wdSnapshot = (window.ARENA_WEBDEV && window.ARENA_WEBDEV.updated) || "";
    var wdMissTitle = wdSnapshot ? "源站快照止于 " + wdSnapshot + "，该模型尚未上榜" : "";
    // 第三方口径:榜单基准 3 列(FrontierCode / Terminal-Bench / HLE-Diamond)不参与打分,直接隐藏,避免"看得见不算分"
    var visibleCols = state.thirdPartyOnly
      ? MATRIX_COLS.filter(function (c) { return !c.bench || c.grp !== "榜单基准"; })
      : MATRIX_COLS;
    var html = rows.map(function (r) {
      // 参考行:命中 2-3 个基准组,按各榜成绩与排名模型比对插入展示但不计排名、不计算综合分
      var inserted = (hitOf(r) >= 2 && hitOf(r) < rankedFloor());
      // 单榜行:仅命中 1 个基准组,只在搜索态出现,不排名、不计算综合分
      var single = hitOf(r) === 1;
      // 不参与排名的行(命中<4榜):梯队列与序号列均显示「—」
      var unranked = inserted || single;
      // HLE-Diamond 单元格:单值显示(2026-12-02 起 GPQA 退出本列与综合分,不再合并展示)
      var hleScore = r.hlediamond && r.hlediamond.score;
      var hleMeta = ["HLE-Diamond 1000 题 · 无工具 high reasoning"];
      if (r.hlediamond && r.hlediamond.rank != null) hleMeta.push("源站排名 #" + r.hlediamond.rank);
      var knowledgeAvgHtml = (hleScore != null && isFinite(hleScore))
        ? scoreSpan("hlediamond", hleScore, "hle", fmtHle(hleScore), hleMeta.join(" · "), null, r.id)
        : "—";
      // FrontierCode 单元格:原始分 + 版本徽标(2.0 主榜 / 1.1 兜底) + harness 灰字;
      // 分数包一层 .cell-val 固定宽度轨道:分数位数不同(44.2% / 3.8%)时,版本徽标仍落在整列同一 x 上
      var fc = r.frontiercode;
      var fcHtml = fc
        ? scoreSpan("frontiercode", fc.score, "frontiercode", fc.score + "%", "", "cell-val", r.id) +
          fcVerBadge(fc.version) +
          (fc.harness ? ' <span class="cell-cost cell-harness" title="' + esc(fc.harness) + '">' + esc(fc.harness) + '</span>' : "")
        : "—";
      var lm = (r.llm && r.llm.norm != null) ? r.llm.norm.toFixed(2) : "-";
      // Code Arena · WebDev 单值显示:原始 Elo + 可选 ±ci
      // (不再追加 norm 折算分小字:2026-09-22 起综合分改用各榜榜内稳健标准分,快照内 min-max
      //  norm 不再参与任何计算,留着只会让人误以为它是综合分输入)
      var wd = r.webdev ? r.webdev.score : null;
      var wdCi = (r.webdev && typeof r.webdev.ci === "number")
        ? '<span class="cell-cost cell-ci">±' + r.webdev.ci + '</span>' : "";
      var wdRank = (r.webdev && r.webdev.rank != null)
        ? rankBadge(r.webdev.rank, "Code Arena · WebDev", RANK_TOTAL.webdev) : "";
      // Agent Arena 单元格:净提升 %(带符号,可为负) + ±95% 区间;悬停补官方名次/会话数/观测数/许可
      var aaHtml = "—";
      if (r.agentarena) {
        var aa = r.agentarena, aaParts = [];
        if (aa.srcRank != null) aaParts.push("官方 #" + aa.srcRank);
        if (aa.sessions != null) aaParts.push(aa.sessions.toLocaleString("en-US") + " 场独立会话");
        if (aa.observations != null) aaParts.push(aa.observations.toLocaleString("en-US") + " 次信号观测");
        if (aa.license) aaParts.push(aa.license);
        aaParts.push("净提升相对 Arena 基线,可为负;同一模型取最高分档");
        aaHtml = rankBadge(aa.srcRank != null ? aa.srcRank : aa.rank, "Agent Arena", RANK_TOTAL.agentarena) +
          scoreSpan("agentarena", aa.score, "agentarena", fmtSignedPct(aa.score), aaParts.join(" · "), null, r.id) +
          (typeof aa.ci === "number" ? '<span class="cell-cost cell-ci">±' + aa.ci + '</span>' : "");
      }
      // Terminal-Bench 单元格:解决率% + 版本徽标 + agent/effort 小字(title 悬浮);悬停显示版本/Agent 与强度
      var tbMeta = [];
      if (r.tbench && r.tbench.version) tbMeta.push("v" + r.tbench.version);
      if (r.tbench && r.tbench.agent) tbMeta.push(r.tbench.agent);
      if (r.tbench && r.tbench.effort) tbMeta.push(r.tbench.effort);
      var tbHtml = r.tbench
        ? scoreSpan("tbench", r.tbench.score, "tbench", r.tbench.score + "%", tbMeta.join(" · "), "cell-val", r.id) +
          tbVerBadge(r.tbench.version) +
          ((r.tbench.agent || r.tbench.effort) ? ' <span class="cell-cost cell-harness" title="' + esc([r.tbench.agent, r.tbench.effort].filter(Boolean).join("·")) + '">' + esc([r.tbench.agent, r.tbench.effort].filter(Boolean).join("·")) + '</span>' : "")
        : "—";
      // ModelDial 单元格:五轴综合分(0-100);悬浮显示五分项/推理强度/耗时/费用
      // (费用与耗时为五轴汇总口径,故在提示里显式标注)
      var mdHtml = "—";
      if (r.modeldial) {
        var mdParts = [];
        if (r.modeldial.backend != null) mdParts.push("后端 " + r.modeldial.backend);
        if (r.modeldial.frontend != null) mdParts.push("前端 " + r.modeldial.frontend);
        if (r.modeldial.mainlineClosure != null) mdParts.push("自主交付 " + r.modeldial.mainlineClosure);
        if (r.modeldial.aesthetic != null) mdParts.push("审美 " + r.modeldial.aesthetic);
        if (r.modeldial.maintainability != null) mdParts.push("可维护 " + r.modeldial.maintainability);
        if (r.modeldial.threeAxis != null) mdParts.push("旧三轴 " + r.modeldial.threeAxis);
        if (r.modeldial.effort) mdParts.push("强度 " + r.modeldial.effort);
        if (r.modeldial.elapsedMs != null) mdParts.push("耗时 " + fmtDur(r.modeldial.elapsedMs));
        if (r.modeldial.costUsd != null) mdParts.push("费用 " + fmtUsd(r.modeldial.costUsd) + "(综合口径)");
        if (r.modeldial.configs) mdParts.push(r.modeldial.configs + " 个配置取最高");
        if (r.modeldial.external) mdParts.push("外部产品评测(源站标为非 API 排名)");
        mdHtml = rankBadge(r.modeldial.rank, "ModelDial", RANK_TOTAL.modeldial) +
          scoreSpan("modeldial", r.modeldial.score, "modeldial", r.modeldial.score.toFixed(1), mdParts.join(" · "), null, r.id) +
          (r.modeldial.external ? ' <span class="badge-two" title="源站外部产品参考条目:api_model_ranking_eligible=false">外部</span>' : "");
      }
      // AI Coding Daily 单元格:总分(0-70);悬浮显示四轴分项/推理档位/harness/耗时/费用
      var acdHtml = "—";
      if (r.aicodingdaily) {
        var ac = r.aicodingdaily, acParts = [];
        if (ac.laravel != null) acParts.push("Laravel " + ac.laravel);
        if (ac.reactTs != null) acParts.push("React-TS " + ac.reactTs);
        if (ac.bugFinding != null) acParts.push("Bug Finding " + ac.bugFinding);
        if (ac.edgeCase != null) acParts.push("Edge-case " + ac.edgeCase);
        if (ac.harness) acParts.push("harness " + ac.harness);
        if (ac.effort) acParts.push("档位 " + ac.effort);
        if (ac.timeSec != null) acParts.push("耗时 " + fmtDur(ac.timeSec * 1000) + "/prompt");
        if (ac.costUsd != null) acParts.push("费用 " + fmtUsd(ac.costUsd) + "/prompt");
        if (ac.configs) acParts.push(ac.configs + " 个配置取最高");
        acdHtml = rankBadge(ac.rank, "AI Coding Daily", RANK_TOTAL.aicodingdaily) +
          scoreSpan("aicodingdaily", ac.score, "aicodingdaily", String(ac.score), acParts.join(" · "), null, r.id) +
          (ac.harness ? ' <span class="cell-cost cell-harness" title="' + esc(ac.harness) + '">' + esc(ac.harness) + '</span>' : "");
      }
      // AI 十项全能单元格:总分(0-100);悬浮显示两类题得分/开销/Token/TPS/agent/档位/测试日
      var octHtml = "—";
      if (r.octathlon) {
        var oc = r.octathlon, ocParts = [];
        if (oc.standard != null) ocParts.push(T("标准题") + " " + oc.standard);
        if (oc.design != null) ocParts.push(T("设计题") + " " + oc.design);
        if (oc.agent) ocParts.push("agent " + oc.agent);
        if (oc.effort) ocParts.push(T("档位") + " " + oc.effort);
        if (oc.costCny != null) ocParts.push(T("开销") + " ¥" + oc.costCny);
        if (oc.tokens != null) ocParts.push("Token " + (oc.tokens >= 1e8
          ? (oc.tokens / 1e8).toFixed(1) + " 亿"
          : Math.round(oc.tokens / 1e4) + " 万"));
        if (oc.tps != null) ocParts.push("TPS " + oc.tps);
        if (oc.tested) ocParts.push(T("测试于") + " " + oc.tested);
        ocParts.push(T("13 题 / 10 类,模型连同自身 harness 一起测"));
        octHtml = rankBadge(oc.rank, "AI 十项全能", RANK_TOTAL.octathlon) +
          scoreSpan("octathlon", oc.score, "octathlon", String(oc.score), ocParts.join(" · "), null, r.id) +
          (oc.agent ? ' <span class="cell-cost cell-harness" title="' + esc(oc.agent) + '">' + esc(oc.agent) + '</span>' : "");
      }
      // 两项原始成绩上下排列,保留各自满分,不做跨量纲平均
      var agentDailyHtml = "—";
      if ((r.aicodingdaily && r.aicodingdaily.score != null) || (r.octathlon && r.octathlon.score != null)) {
        var agentDailyRows = [];
        if (r.aicodingdaily && r.aicodingdaily.score != null) {
          agentDailyRows.push('<span class="matrix-combined-label">AI Coding Daily</span>' +
            scoreSpan("aicodingdaily", r.aicodingdaily.score, "aicodingdaily", r.aicodingdaily.score + "/70", acParts.join(" · "), null, r.id));
        }
        if (r.octathlon && r.octathlon.score != null) {
          agentDailyRows.push('<span class="matrix-combined-label">AI 十项全能</span>' +
            scoreSpan("octathlon", r.octathlon.score, "octathlon", r.octathlon.score + "/100", ocParts.join(" · "), null, r.id));
        }
        agentDailyHtml = '<span class="matrix-combined-score">' + agentDailyRows.join("") + '</span>';
      }
      // NEW 判定:基于 FrontierCode / llm2014 / Terminal-Bench 三基准
      var nw = D.isNewAny(null, r.llm && r.llm.name, r.tbench && r.tbench.name);
      // 国产高亮:开关开启且该模型厂商属于国产清单时,加行高亮类与「国产」徽标
      var dom = state.highlightDomestic && DOMESTIC[r.vendor];
      // 差值模式选中的参考模型:整行高亮 + 「参考线」徽标
      var isRefRow = !!(state.relativeFirst && selectedRefRow && r.id === selectedRefRow.id);
      // row-hit(跨榜命中)、row-new(新上榜)、row-domestic(国产高亮)、row-ref(参考线)可并存;
      // CSS 中 row-ref 置后,确保参考线高亮视觉优先
      var cls = (hitOf(r) >= rankedFloor() ? "row-hit " : "") + (inserted ? "row-two " : "") + (single ? "row-one " : "") + (nw ? "row-new " : "") + (dom ? "row-domestic " : "") + (isRefRow ? "row-ref" : "");
      var domBadge = dom ? ' <span class="badge-domestic">国产</span>' : "";
      var refBadge = isRefRow ? ' <span class="badge-ref">' + T("参考线") + '</span>' : "";
      var insertedBadge = (inserted && !isRefRow) ? ' <span class="badge-two" title="命中 2-3 榜:按在场各榜的榜内稳健标准分加权(与排名行综合分同口径)与排名模型比对落入相应名次区间,不计算综合分、不计排名;序号计「—」;默认视图仅前30区间内显示,勾选「显示全部模型」可见全部">参考</span>' : "";
      var singleBadge = single ? ' <span class="badge-one" title="仅命中一榜:不计算综合分、不计排名,仅在搜索时展示;「显示全部模型」不展开单榜模型">仅单榜</span>' : "";
      // 前20名「最佳性价比」标记:只在排名行上出现
      var bestBadges = "";
      if (bestValueRow === r) {
        bestBadges += '<span class="badge-best badge-best-value" title="综合排名前 20 中性价比指数最高:综合分 ' +
          CMP.composite(r).toFixed(1) + ' ÷ ' + fmtCostPerM(costOf(r).used) + '/M = ' + bestValueIdx.toFixed(1) + '">最佳性价比</span>';
      }
      var rowBadges = refBadge + bestBadges + (nw ? newBadge() : "") + domBadge + insertedBadge + singleBadge;
      // 序号列:参与排名的行取全量排名序中的名次;参考行 / 单榜行固定「—」,不参与排序
      return '<tr class="' + cls.trim() + '">' +
        '<td class="num">' + (unranked ? "—" : (rankById[r.id] || "—")) + '</td>' +
        // 模型名与徽标分两行:名称独占一行,徽标在下方 flex 排布,长名称换行时不会把徽标挤进名字中间
        // 搜索命中的名称/厂商片段用 <mark> 标出(空查询时 hlSearch 等价于 esc)
        '<td class="model-cell"><span class="model-name">' + vdot(r.vendor) + hlSearch(r.id, tokens) + '</span>' +
          (rowBadges ? '<span class="model-tags">' + rowBadges + '</span>' : '') + '</td>' +
        '<td><span class="vname" style="color:' + D.vendorColor(r.vendor) + '">' + hlSearch(r.vendor, tokens) + '</span></td>' +
        // 梯队徽标:默认同时显示梯队标签与精确综合分;showScore 关闭时只留梯队
        // 参考 / 单榜行不作梯队分档展示:梯队列显示「—」
        (function () {
          if (unranked) return '<td class="num"><span class="tier-na">—</span></td>';
          var score = CMP.composite(r).toFixed(1);
          var t = r.tier || "E";
          var tc = t.replace("+", "p"); // S+ -> Sp,用作 CSS 类名
          var badge = '<span class="tier-badge tier-' + tc + '" title="综合分 ' + score + '(榜内相对分:50 = 全池中位,每 15 分 = 1 个榜内稳健标准差;不可跨日直接比较)">' + t + '</span>';
          var num = state.showScore ? ' <span class="tier-score">' + score + '</span>' : "";
          return '<td class="num">' + badge + num + '</td>';
        })() +
        // 性价比列:综合分 ÷ 每百万 token 综合成本。仅参与排名的行(命中≥4榜)且匹配到 API 标价的模型计算,
        // 参考行 / 单榜行 / 上游未收录标价的模型显示「—」(与梯队列同款占位,不参与排序,见 nullLast)。
        // 主值 = 性价比指数,次行小灰字 = 每百万 token 综合成本;三档单价与公式放悬浮提示
        (function () {
          if (unranked) return '<td class="num"><span class="tier-na">—</span></td>';
          var p = priceOf(r.id);
          var cst = costOf(r);
          if (!cst) return '<td class="num"><span class="tier-na" title="API 标价(codingplan.fyi / models.dev)与订阅套餐(套餐对比页 codingplan + ModelDial)均未匹配到该模型，性价比不可计算">—</span></td>';
          var score = CMP.composite(r);
          var idx = valueIndexOf(r);
          var modeTxt = cst.mode === "subs" ? "订阅摊销" : "API 按量";
          var tip = "性价比 " + idx.toFixed(1) + " = 综合分 " + score.toFixed(1) + " ÷ " + fmtCostPerM(cst.used) + "/M（" + modeTxt + "）";
          if (cst.api != null) {
            tip += " · API 按量：输入 ¥" + (p ? p.inputCnyPerM : "—") + " / 缓存输入 ¥" + (p ? p.cacheCnyPerM : "—") + " / 输出 ¥" + (p ? p.outputCnyPerM : "—") +
              " → 综合 " + fmtCostPerM(cst.api) + "/M（95% 缓存输入 + 4.5% 未缓存 + 0.5% 输出，来源 " + (cst.apiSrc || "codingplan.fyi") + "）";
          }
          if (cst.subs != null) {
            var si = cst.subsInfo || {};
            tip += " · 订阅摊销：" + (si.platform ? si.platform + " · " : "") + (si.planName || "") + " ¥" + (si.feeCny != null ? si.feeCny : "—") + "/月 ÷ 月额度 " +
              (si.quotaM != null ? si.quotaM + "M" : "—") + " → " + fmtCostPerM(cst.subs) + "/M" +
              (si.basis || si.source ? "（" + (si.basis || "") + (si.basis && si.source ? " · " : "") + (si.source || "") + "）" : "");
          }
          if (cst.api != null && cst.subs != null) tip += " · 两口径取低者参与指数；订阅为包月摊销，额度用满才便宜";
          return '<td class="num"><span class="bv bv-value" title="' + esc(tip) + '">' + idx.toFixed(1) + '</span>' +
            '<br><span class="cell-cost">' + fmtCostPerM(cst.used) + '/M</span></td>';
        })() +
        // ds=榜单基准组起点、wd=第三方实测组起点:grp-start 竖线与表头 th-grp 左边框对齐,须随 MATRIX_COLS 分组调整同步
        // 第三方口径下这三列被隐藏(见 visibleCols)
        (state.thirdPartyOnly ? "" :
          '<td class="num grp-start">' + fcHtml + '</td>' +
          '<td class="num">' + tbHtml + '</td>' +
          '<td class="num knowledge-cell">' + knowledgeAvgHtml + '</td>') +
        // ModelDial 列:第三方实测组起点,须带 grp-start(与表头 th-grp 左边框对齐)
        '<td class="num grp-start">' + mdHtml + '</td>' +
        // WebDev 仅给 Elo 原值上色,其后的 ±ci 属元数据,保持灰
        '<td class="num">' + (wd != null
          ? wdRank + scoreSpan("webdev", wd, "webdev", String(wd), "", null, r.id) + wdCi
          : (wdMissTitle ? '<span title="' + esc(wdMissTitle) + '">—</span>' : "—")) + '</td>' +
        // Agent Arena 列:净提升带符号上该榜数据色,后随 ±95% 半宽(灰字)
        '<td class="num">' + aaHtml + '</td>' +
        '<td class="num">' + (lm === "-" ? lm : rankBadge(r.llm.rank, "llm2014", RANK_TOTAL.llm) + scoreSpan("llm", r.llm.norm, "llm", lm, "", null, r.id)) + '</td>' +
        // AI Coding Daily 与 AI 十项全能合并为一列,保留两项原始成绩
        '<td class="num">' + agentDailyHtml + '</td>' +
        '<td class="num">' + hitOf(r) + '/' + CMP.activeGroupCount() + '</td></tr>';
    });
    // 搜索无结果:给出覆盖范围提示,避免误以为搜的是全站(表里只有计分基准组有成绩的模型)
    if (searching && !rows.length) {
      html = ['<tr class="matrix-empty"><td colspan="' + (visibleCols.length + 1) + '">' +
        '未找到匹配「' + esc(query) + '」的模型' +
        '<span class="matrix-empty-hint">可试试模型名(Kimi、Qwen、GPT-5.4)或厂商(Moonshot、Alibaba、Anthropic);仅能检索本矩阵已收录计分基准成绩的模型。</span>' +
        '</td></tr>'];
    }
    // 两级表头:第 1 行为分组行(「榜单基准」「第三方实测」colspan 合并)与非评测列的 rowspan 纵跨格;
    // 第 2 行仅评测列(bench)的列名。可点击排序逻辑不变,激活列显示方向指示符;
    // 默认综合排序(sortKey=null)时,综合分列视为激活(降序),让默认排序依据可见
    // GROUP_TITLES 的键即 MATRIX_COLS 的 grp 值(grp 直接用作分组表头显示名)
    var GROUP_TITLES = {
      "榜单基准": "榜单基准:基准官方实测榜(FrontierCode / Terminal-Bench 4.0/3.0/2.1 / HLE-Diamond)计入综合分与命中数;各榜先按榜内稳健标准分(中位数与 1.4826×MAD 定标、截断 ±3σ)定标,再与其他计分组等权平均(2026-11-26 起:在场 N 组各 1/N,九组时每组 11.1%),按渠道层级合并数据(基准官方实测榜 > 厂商官方发布 > 第三方聚合与镜像)",
      "第三方实测": "第三方实测:第三方独立实测(ModelDial 雷达,v3 五轴 25/20/25/15/15 合成分,后端/前端/自主交付/审美/可维护;AI Coding Daily 编码榜,7 项目 27 prompt 实测、总分 0-70;AI 十项全能,13 题 10 类限时 Agent 实测,总分 0-100,两项合并为一列展示)、社区盲评与真实使用(Code Arena · WebDev / Agent Arena 净提升)与站主实测口径(llm2014 私有题库全历史保序校正);亿模亿样已退出计分,仅保留独立榜单页;综合分与命中数按当前 9 个计分组计算;各列数值前的 #N 为该模型在对应榜单中的实际名次,悬浮可见榜内条目总数"
    };
    function thAttr(c, extra) {
      var isDefaultComposite = state.sortKey === null && c.key === "composite";
      var active = state.sortKey === c.key || isDefaultComposite;
      var dir = state.sortKey === null ? "desc" : state.sortDir;
      var ind = active ? ' <span class="sort-ind">' + (dir === "asc" ? "▲" : "▼") + '</span>' : "";
      var classes = [];
      if (active) classes.push("sort-active");
      if (c.type === "num") classes.push("num");
      // 榜色:表头列名与格内数值同色,便于把颜色对回榜单(色值见 styles.css 的 --bench-*)
      if (c.tone) { classes.push("bv", "bv-" + c.tone); }
      if (extra) classes.push(extra);
      var cls = classes.length ? ' class="' + classes.join(" ") + '"' : "";
      var tip = (c.tip ? esc(c.tip) + " " : "") + "点击按此列排序";
      // 列名拆成「名称 + 括号单位」两行:单位整段不换行,避免窄列里出现
      // "Terminal-Bench (解 / 决率)" 这种把括号短语拦腰截断、看着像和邻列串了的排版
      var lm = String(c.label || "").match(/^(.+?)\s*(\([^)]*\))\s*$/);
      var labelHtml;
      if (c.bench) {
        // 评测列统一两行:名称 + 单位;没有单位的列补一个空行,保证所有列名在同一基线上
        labelHtml = '<span class="th-name">' + (lm ? lm[1] : c.label) + '</span>' +
          '<span class="th-unit">' + (lm ? lm[2] : "&nbsp;") + '</span>';
      } else {
        labelHtml = '<span class="th-name">' + c.label + '</span>';
      }
      return '<th data-key="' + c.key + '"' + cls + ' title="' + tip + '">' + labelHtml + ind + '</th>';
    }
    // 第 1 行:非评测列 rowspan=2 纵跨两行(可排序);评测列按 grp 连续段输出分组格(colspan=组内列数)
    var grpRow = '<th class="num" rowspan="2">#</th>', subRow = "";
    visibleCols.forEach(function (c, i) {
      if (!c.bench) {
        grpRow += thAttr(c).replace("<th ", '<th rowspan="2" ');
        return;
      }
      var span = 1;
      while (i + span < visibleCols.length && visibleCols[i + span].grp === c.grp) span++;
      var grpStart = i === 0 || visibleCols[i - 1].grp !== c.grp;
      if (grpStart) {
        grpRow += '<th class="th-grp" colspan="' + span + '" title="' + GROUP_TITLES[c.grp] + '">' +
          c.grp + '</th>';
      }
      // grp-start 与 th-grp 同列:分组区隔竖线 CSS 按类选择,不依赖列号,见 styles.css
      subRow += thAttr(c, grpStart ? "th-sub grp-start" : "th-sub");
    });
    fillTableHead("matrixTable", '<tr class="grp-row">' + grpRow + '</tr><tr class="col-row">' + subRow + '</tr>');
    // 列宽:必须与「当前实际渲染的列」一一对应,否则 colgroup 会把前几列宽度套给错位的列。
    // 旧实现只在首次渲染时插一次写死的 14 列;「只看第三方」下少 3 个榜单列 → 只剩 11 列 td,
    // 却仍套 14 个宽度,命中列拿到 llm2014 的宽度、AI Coding 列拿到 agentarena 的宽度,
    // 于是命中数挤进窄列、AI Coding 挤成两行(2026-11-27 修复)。
    // 新做法:
    //   全口径   —— 严格用原设计列宽(总和 1190,零回归);
    //   第三方口径 —— 非评测列保持原宽,评测列(只剩「第三方实测」5 列)等分剩余宽度,
    //                实现「均分平铺」,不再一堆窄列挤在左边、右边留空。
    var matrixTableEl = document.getElementById("matrixTable");
    matrixTableEl.querySelectorAll("colgroup").forEach(function (g) { g.remove(); });
    var matrixColgroup = document.createElement("colgroup");
    // 各列设计宽度(= 修复前写死的 14 列,顺序与 MATRIX_COLS 一致,# 列单列)
    var DESIGN_W = {
      "": 30, model: 134, vendor: 74, composite: 64, value: 74,
      frontiercode: 100, tbench: 98, knowledgeavg: 88,
      modeldial: 82, webdev: 88, agentarena: 98, llm: 78, agentdaily: 132, hits: 50
    };
    // 表格固定总宽(与设计列宽之和一致,保证全口径下逐像素不变)
    var TABLE_W = 1190;
    var benchCols = visibleCols.filter(function (c) { return c.bench; });
    var nonBenchSum = DESIGN_W[""] + visibleCols.reduce(function (s, c) {
      return s + (c.bench ? 0 : (DESIGN_W[c.key] || 0));
    }, 0);
    // 评测列等分剩余宽度(全口径下 hiddenW=0,直接用各自设计宽)
    var hidden = MATRIX_COLS.filter(function (c) { return c.bench && visibleCols.indexOf(c) < 0; }).length;
    var evenW = (hidden && benchCols.length)
      ? Math.floor((TABLE_W - nonBenchSum) / benchCols.length)
      : 0;
    matrixColgroup.innerHTML = '<col style="width:' + DESIGN_W[""] + 'px">' +
      visibleCols.map(function (c) {
        var w = evenW && c.bench ? evenW : (DESIGN_W[c.key] || 92);
        return '<col style="width:' + w + 'px">';
      }).join("");
    matrixTableEl.insertBefore(matrixColgroup, matrixTableEl.firstChild);
    document.querySelector("#matrixTable tbody").innerHTML = html.join("");
    // 动态行数提示与工具区摘要(默认视图含混排的参考模型,排名数与参考数分开统计)
    var note, rankedCnt, refCnt, singleCnt = 0;
    if (searching) {
      rankedCnt = rows.filter(function (r) { return hitOf(r) >= rankedFloor(); }).length;
      refCnt = rows.filter(function (r) { return (hitOf(r) >= 2 && hitOf(r) < rankedFloor()); }).length;
      singleCnt = rows.filter(function (r) { return hitOf(r) === 1; }).length;
      note = '搜索「' + query + '」在全部 ' + matrixRows.length + ' 个有成绩的模型中命中 ' + rows.length + ' 个' +
        (rows.length ? ':排名 ' + rankedCnt + ' · 参考 ' + refCnt + ' · 单榜 ' + singleCnt + '。' : '。') + '\n' +
        '搜索不套用默认视图的前 30 / 参考区间截断,含「参考」与「仅单榜」行;清空搜索框或按 Esc 返回当前视图。';
    } else if (state.showAll.overview) {
      rankedCnt = rows.filter(function (r) { return hitOf(r) >= rankedFloor(); }).length;
      refCnt = rows.filter(function (r) { return (hitOf(r) >= 2 && hitOf(r) < rankedFloor()); }).length;
      note = '当前显示全部 ' + rows.length + ' 个命中≥2榜的模型:排名 ' + rankedCnt + ' · 参考 ' + refCnt + '。\n' +
        '命中 ≤' + (rankedFloor() - 1) + ' 榜的模型不计算综合分、不参与排名;仅命中 1 榜的模型不在此视图,可用搜索查找。';
    } else {
      refCnt = rows.filter(function (r) { return hitOf(r) === rankedFloor() - 1; }).length;
      rankedCnt = rows.length - refCnt;
      note = '当前显示排名前 ' + rankedCnt + ' 的模型,以及 ' + refCnt + ' 个跻身前 30 区间的「参考」模型(命中 ' + (rankedFloor() - 1) + ' 榜,不计算综合分、不排名)。\n' +
        '其余参考模型与命中 2 榜的模型,勾选「显示全部模型」查看;仅命中 1 榜的模型可用搜索查找。';
    }
    var statsEl = document.getElementById("matrixStats");
    if (statsEl) {
      var relStats = state.relativeFirst
        ? '<span class="ms-rule">与参考差值</span>' +
          (relBaseModel ? '<span>参考 <b>' + esc(relBaseModel) + '</b></span>' : '')
        : '';
      statsEl.innerHTML = searching
        ? '<span>匹配 <b>' + rows.length + '</b></span>' +
          '<span>排名 <b>' + rankedCnt + '</b></span>' +
          '<span>参考 <b>' + refCnt + '</b></span>' +
          (singleCnt ? '<span>单榜 <b>' + singleCnt + '</b></span>' : '') +
          '<span class="ms-rule">跨全部基准搜索</span>' + relStats
        : '<span>排名 <b>' + rankedCnt + '</b></span>' +
          '<span>参考 <b>' + refCnt + '</b></span>' +
          (singleCnt ? '<span>单榜 <b>' + singleCnt + '</b></span>' : '') +
          '<span class="ms-rule">命中 ≥' + rankedFloor() + ' 榜计分' + (state.thirdPartyOnly ? ' · 第三方口径' : '') + '</span>' + relStats;
    }
    if (state.highlightDomestic) {
      var domCnt = rows.filter(function (r) { return DOMESTIC[r.vendor]; }).length;
      note += '\n当前高亮 ' + domCnt + ' 个国产模型。';
    }
    var relNote = "";
    if (state.relativeFirst) {
      relNote = "与参考差值模式:参考模型自身显示原值,其余模型显示 该模型成绩 − 参考模型成绩;正数表示高于参考,负数表示低于;" +
        "参考模型可在工具栏下拉选择,某项无成绩时取排名最靠前且有该成绩的模型(该行原值旁标「基准」);参考行高亮并标「参考线」;综合分/梯队/性价比不变。";
    }
    // 口径细节统一收进下方「阅读说明」
    note += '\nTerminal-Bench 三版合并计分;ModelDial、AI Coding Daily、AI 十项全能 为第三方实测;Agent Arena 为 LMArena 真实智能体会话净提升;HLE-Diamond 计入综合分与命中数;亿模亿样仅独立展示,不计分;其余权威基准仅参考。';
    note += '\n订阅成本仅计入月费 ≥ ¥50 的套餐,数据合并套餐对比页的 codingplan 与 ModelDial;Google 优先 Google/Antigravity,Claude 优先官方订阅,千问优先 Qoder/阿里云,腾讯优先 WorkBuddy/腾讯云,zAI 优先智谱/GLM,xAI 优先 Grok/X Subscription;DeepSeek 优先官方价折扣前三平台,Meta 优先高额度平台。';
    var noteEl = document.getElementById("overviewNote");
    noteEl.textContent = note;
    // 第三方口径说明单独成节点,便于英文站按整句翻译(主 note 是多行拼接,无法整句命中)
    if (state.thirdPartyOnly) {
      var tpNote = document.createElement("span");
      tpNote.className = "note-line";
      tpNote.textContent = "第三方口径:综合分只按 6 个第三方实测组(WebDev / Agent Arena / ModelDial / AI Coding Daily / AI 十项全能 / llm2014)等权计算,每组 1/6;榜单基准列已隐藏,不参与打分。";
      noteEl.insertBefore(tpNote, noteEl.firstChild);
      noteEl.insertBefore(document.createElement("br"), noteEl.firstChild.nextSibling);
    }
    // 相对模式说明单独成节点,便于英文站按整句翻译(主 note 是多行拼接,无法整句命中)
    if (relNote) {
      noteEl.appendChild(document.createElement("br"));
      var relEl = document.createElement("span");
      relEl.className = "note-line note-sub";
      relEl.textContent = relNote;
      noteEl.appendChild(relEl);
    }
  }

  // ===== DeepSWE 双图(Pass@1 排行 + 成本-成绩散点)=====
  // 原为独立「DeepSWE」标签页,2026-10-16 起取消该标签页,数据与图表合入「权威基准测试」页的 DeepSWE 章节。
  // 本函数只画两张图(容器 id 由权威页提供:authDsBar / authDsScatter),渲染时机交给 scheduleAuthChart。
  function paintDsCharts(ms) {
    if (!ms || !ms.length) return;
    // 柱状(pass1 升序,使最高在上);模型名后缀版本简标便于区分数据来源
    var sorted = ms.slice().sort(function (a, b) { return a.pass1 - b.pass1; });
    // Pass@1 排行按模型数量动态加高,避免行距过小导致模型名/数值文字重叠。
    // 上限 1600px:50+ 模型时每行仍有约 26px,不会把长模型名挤成叠字。
    var dsH = Math.min(1600, Math.max(380, ms.length * 26 + 90));
    var dsBarEl = document.getElementById("authDsBar");
    if (dsBarEl) { dsBarEl.style.height = dsH + "px"; var dsInst = CH.inst("authDsBar"); if (dsInst) dsInst.resize(); }
    CH.apply("authDsBar", CH.barOption(sorted.map(function (m) { return m.name + (m.version === "v1.0" ? " ·v1.0" : ""); }),
      sorted.map(function (m) { return m.pass1; }), CH.brand(), "%", { max: 80 }));
    // 散点:成本 vs pass1,气泡面积=步数;v1.1(实心)与 v1.0(空心)分两个系列,
    // 版本由图例承担,标签里不再挂 "(v1.0)" 后缀 —— 数十个点的标签空间有限,先省掉这段冗余文字。
    // 注意:标签该显示哪些由 hideOverlap 按矩形位置决定,与传点顺序无关(实测倒序结果一致),
    // 所以这里保持 pass1 降序只是为了与上表/柱状图同序,别指望它能给高分模型加权。
    var groups = [
      { name: "v1.1", points: [] },
      { name: "v1.0", points: [], style: "hollow" }
    ];
    ms.forEach(function (m) {
      var g = m.version === "v1.0" ? groups[1] : groups[0];
      g.points.push([m.cost, m.pass1, m.steps, m.name]);
    });
    CH.apply("authDsScatter", CH.scatterOption(groups.filter(function (g) { return g.points.length; }), {
      xName: T("平均成本($)"), yName: "Pass@1(%)", bubble: true,
      xLog: true, xMin: 0.05, xMax: 30, yMin: 0, yMax: 80 }));
  }

  // ===== 4) llm2014 =====
  var LLM_ALL_KEY = "__all__"; // 月份下拉的「全部月份 · 难度校正」虚拟月份

  // 脚注单条渲染:字符串内容单行跟随标签;数组内容套 note-body 逐行展示,折行对齐
  function noteLineHtml(p) {
    var body = Array.isArray(p.v)
      ? '<div class="note-body">' + p.v.map(function (l) { return "<div>" + esc(l) + "</div>"; }).join("") + "</div>"
      : esc(p.v);
    return '<div class="note-line"><b>' + esc(p.k) + "</b>" + body + "</div>";
  }
  function setLlmChartTitle(text) {
    var el = document.getElementById("lmChartTitle");
    if (el) el.textContent = text;
  }
  function resetLlmTableMode() {
    var t = document.getElementById("lmTable");
    if (!t) return;
    t.classList.remove("lm-all");
    t.style.removeProperty("--lm-c1");
    t.style.removeProperty("--lm-c2");
  }
  // 全历史表横向滚动时冻结前 3 列(# / 模型 / 校正分);列宽随内容变化,
  // 这里量出前两列的实际宽度写入 CSS 变量,避免用固定偏移导致错位
  function syncLlmAllSticky() {
    var t = document.getElementById("lmTable");
    if (!t || !t.classList.contains("lm-all")) return;
    var ths = t.querySelectorAll("thead th");
    if (ths.length < 3) return;
    t.style.setProperty("--lm-c1", ths[0].getBoundingClientRect().width + "px");
    t.style.setProperty("--lm-c2", ths[1].getBoundingClientRect().width + "px");
  }
  var lmStickyTimer = 0;
  function scheduleLlmAllSticky() {
    clearTimeout(lmStickyTimer);
    lmStickyTimer = setTimeout(syncLlmAllSticky, 80);
  }
  // 全历史矩阵单元格:值沿用月度视图的等级着色,右上角标成绩来源月份;
  // 只有 Skip/Pending 而没有有效成绩的格按最近状态展示,完全没测过的格显示「·」
  function lmAllCellHtml(c, task) {
    if (!c) return '<span class="lm-cell-missing" title="该模型未测过此任务"></span>';
    var title = "来源 " + c.month + " · 任务 " + task;
    if (c.status === "pass") title = "来源 " + c.month + " · Pass:前代模型已拿到 A,该模型不再测试,按 4.0 计";
    else if (c.status === "perfect") title = "来源 " + c.month + " · Perfect(零扣分,按 4.5 计)";
    else if (c.status === "failed") title = "来源 " + c.month + " · Failed(按 0 计)";
    else if (c.status === "skip") title = "来源 " + c.month + " · Skip(未测试)";
    else if (c.status === "pending") title = "来源 " + c.month + " · Pending(测试中)";
    else if (c.status === "grade") title = "来源 " + c.month + " · 扣分/等级";
    // 月份用 CSS 伪元素显示,避免进入 textContent/CSV 导出
    return '<span class="lm-cell" data-month="' + esc(String(c.month).slice(5)) + '" title="' + esc(title) + '">' +
      lmCellHtml(c) + "</span>";
  }
  function renderLlm2014(month) {
    if (month === LLM_ALL_KEY) { state.llmMonth = month; renderLlmAll(); return; }
    var src = D.src.llm || {};
    var mo = D.llmMonth(month);
    if (!mo) return;
    state.llmMonth = month;
    resetLlmTableMode();
    setLlmChartTitle("模型综合分(按源排序)");
    document.getElementById("lmDesc").textContent = src.desc || "";
    var xLabels = mo.projects;
    // 排名按原站 CSV 行序(rank 升序),不再按均值重排
    var allRows = mo.rows.slice().sort(function (a, b) { return (a.rank || 0) - (b.rank || 0); });
    // 仅跨榜模型过滤(命中<2榜默认收起;勾选"显示全部"恢复)
    var rows = filterHits(allRows, function (r) { return r.canon.id; }, state.showAll.llm);

    // 按行数动态加高综合分柱状图,行数多时避免标签拥挤
    var lmH = Math.min(760, Math.max(380, rows.length * 26 + 90));
    ["lmBar"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.style.height = lmH + "px";
      var inst = CH.inst(id);
      if (inst) inst.resize();
    });

    // 综合分柱(百分制:等级均值为基础分,按源站名次保序收敛,公式见底部「综合分」说明)
    var bsorted = rows.slice().sort(function (a, b) { return (a.norm || 0) - (b.norm || 0); });
    CH.apply("lmBar", CH.barOption(bsorted.map(function (r) { return r.model; }),
      bsorted.map(function (r) { return r.norm == null ? 0 : Number(r.norm.toFixed(2)); }), CH.brand(), "", { max: 100 }));

    // 明细表
    var html = rows.map(function (r, i) {
      var nw = D.isNewRaw("llm", r.model);
      var tds = '<td class="rank">' + (i + 1) + '</td><td>' + vdot(r.canon.vendor) + esc(r.model) + (nw ? newBadge() : "") + '</td>';
      r.cells.forEach(function (c) {
        tds += '<td class="num">' + lmCellHtml(c) + '</td>';
      });
      tds += '<td class="num"><span class="bv bv-llm">' + (r.norm != null ? r.norm.toFixed(2) : "-") + '</span></td>';
      tds += '<td>' + esc(r.ide) + '</td><td class="num">' + (r.think ? "是" : "否") + '</td>';
      return '<tr class="' + (nw ? "row-new" : "") + '">' + tds + '</tr>';
    });
    // 表头:各 project 列与综合分/思考为数值列,加 num 类居中;#、模型、IDE/CLI 为文本列
    // 综合分列与格内数值同色(bv bv-llm);各 project 列保持源站的等级色(g-A/g-B/…),不覆盖为榜色
    var lmHeaders = ["#", "模型"].concat(xLabels).concat(["综合分(/100)", "IDE/CLI", "思考"]);
    var lmHeadCls = ["", ""].concat(xLabels.map(function () { return "num"; })).concat(["num bv bv-llm", "", "num"]);
    fillTable("lmTable", lmHeaders, html, lmHeadCls);
    // 底部说明按结构分块:标签固定在左,内容为数组时逐行展示(档位/项目等长文案分行更易读)
    // 档位/项目说明优先用数据快照携带的源站官方文案(notes,随每日刷新同步);
    // 旧数据文件无 notes 时回退手写摘述
    var lmNotes = src.notes;
    var gradeFallback = [
      "A档:几乎不犯错,只犯微小的 UI、交互类错误。",
      "B档:大概率会错,但只要描述错误现象,都可以1轮修复。",
      "C档:大概率错,但需要交互更多轮,模型能自主推进修复,无需人工提供辅助。",
      "D档:必须有人工提供大量 log、视觉描述,协助操作等才能修复问题。",
      "Failed:知识或方法论不够,即便有人帮助,也无法完成任务。",
      "Pass:前代模型已经拿到 A,不再测试。",
      "Skip:各方面原因,不进行测试。",
      "Pending:正在测试中。",
      "半档：同档位中,只有少数轮次出现问题,大部分情况表现良好时,会升半档,用 B+、C+ 来表示。"
    ];
    var gradeLines = gradeFallback, projectLines = null;
    if (lmNotes && lmNotes.grades && lmNotes.projects) {
      // 源站文案惯例:A-D 档以"档："开头,Pass/Skip/Pending 以"："开头,Failed 无前缀
      gradeLines = lmNotes.grades.map(function (g) {
        return /^[：:]|^档/.test(g.t) ? g.k + g.t : g.k + "：" + g.t;
      });
      if (lmNotes.halfGrade) gradeLines = gradeLines.concat(["半档：" + lmNotes.halfGrade]);
      projectLines = lmNotes.projects.map(function (p) { return p.k + ": " + p.t; });
    }
    var noteParts = [
      { k: "来源", v: src.url + " · 月度 " + month },
      { k: "单元格格式", v: [
        (lmNotes && lmNotes.cellFormat ? lmNotes.cellFormat : "扣分数/档位") + "(数字越小越好)",
        "2026-08 起等级单元格可含单任务测试成本,如 \"7/A+(90.52)\" 表示扣 7 分、A 档、成本 ¥90.52"
      ] },
      { k: "档位说明", v: gradeLines }
    ];
    if (projectLines) {
      noteParts.push({ k: "项目说明", v: projectLines.concat(["表格列名括号内的字母代号(如 \"MacOS App(C)\")对应上述项目"]) });
    }
    noteParts.push({ k: "综合分（本站口径）", v: [
      "源站只提供档位,不提供综合分;以下是本站换算口径,仅供参考",
      "以各已测项目等级均值(Perfect=4.5、A+=4.0、A=3.5 … D=0.5,Pass=4.0,Failed=0)为基础分,不归并档位",
      "保序口径:按源站排名强制分数严格递减、相邻名次至少差 1 分,消除「名次靠前但分数低」的倒挂",
      "与名次矛盾处相邻模型合并取均值后按名次拉开 1 分/名;未受影响的模型保持基础分不变",
      "总览综合分使用「全部月份 · 难度校正」分,不是本页月度分"
    ] });
    var noteHtml = noteParts.map(noteLineHtml).join("");
    if (!state.showAll.llm) {
      noteHtml += '<div class="note-line note-sub">仅显示命中≥2榜的 ' + rows.length + '/' + allRows.length + ' 个模型(勾选「显示全部模型」可展开)。</div>';
    }
    document.getElementById("lmNote").innerHTML = noteHtml;
  }

  // 全历史视图:各月任务集不同,用两向加性模型把模型能力放到同一把尺上(估算;见 D.llmAllTime)
  function renderLlmAll() {
    var src = D.src.llm || {};
    var all = D.llmAllTime();
    document.getElementById("lmDesc").textContent = src.desc || "";
    var allRows = all.rows;
    var rows = filterHits(allRows, function (r) { return r.canon.id; }, state.showAll.llm);
    var ranked = rows.filter(function (r) { return r.rank != null; });
    // 50+ 根横向柱会挤在一起,图表只画前 20;完整排名见表格
    var chartRows = ranked.slice(0, 20);
    setLlmChartTitle("模型全历史分(难度校正 + 月度保序)" + (ranked.length > chartRows.length ? " · 前 20" : ""));
    var lmH = Math.min(760, Math.max(380, chartRows.length * 26 + 90));
    var barEl = document.getElementById("lmBar");
    if (barEl) {
      barEl.style.height = lmH + "px";
      var inst = CH.inst("lmBar");
      if (inst) inst.resize();
    }
    var asc = chartRows.slice().sort(function (a, b) { return a.score - b.score; });
    var peak = Math.max(100, Math.ceil(Math.max.apply(null,
      ranked.map(function (r) { return r.score; }).concat([100])) / 10) * 10);
    CH.apply("lmBar", CH.barOption(
      asc.map(function (r) { return r.model; }),
      asc.map(function (r) { return Number(r.score.toFixed(1)); }),
      CH.brand(), "", { max: peak }));
    // 明细表:12 个任务列 + 校正分 + 有效项 + Pass + 最新 IDE(源站每月 IDE 可能不同,取最新月份)
    var tasks = all.tasks;
    var html = rows.map(function (r) {
      var nw = D.isNewRaw("llm", r.model);
      var rankTip = r.rank != null
        ? "全历史难度校正第 " + r.rank + " / " + all.rankedCount + " 名"
        : "有效样本不足(计分项 " + r.n + " < 3),不参与排名";
      var tds = '<td class="rank" title="' + esc(rankTip) + '">' + (r.rank != null ? r.rank : "—") + "</td>";
      tds += "<td>" + vdot(r.canon.vendor) + esc(r.model) + (nw ? newBadge() : "");
      if (r.rank == null) tds += '<span class="lm-cell-low" data-export-skip title="' + esc(rankTip) + '">低样本</span>';
      tds += "</td>";
      // 校正分等关键列紧跟模型名:12 个任务列会把表格撑宽,关键指标不能落在横向滚动区外
      var score = r.score != null ? r.score.toFixed(1) : "-";
      var scoreTip = "原始均分 " + (r.rawMean != null ? r.rawMean.toFixed(2) : "-") + " / 4.0 → 保序校准 " +
        (r.adj != null ? r.adj.toFixed(2) : "-") + " / 4.0;校准前加性分 " +
        (r.baseScore != null ? r.baseScore.toFixed(1) : "-") + ";同分按最新月份优先的保序拓扑序破平,仍不可比时按校准前加性分";
      tds += '<td class="num"><span class="bv bv-llm" title="' + esc(scoreTip) + '">' + score + "</span></td>";
      var obsTip = r.n + " 个计分项(其中 " + r.passN + " 个 Pass 按 4.0 计);出现月份:" +
        (r.months.join("、") || "无") + ";最新成绩来源:" + (r.obsMonths.join("、") || "无");
      tds += '<td class="num" title="' + esc(obsTip) + '">' + r.n + "</td>";
      tds += '<td class="num" title="' + esc(r.passN + " 个 Pass(前代已 A,按 4.0 计)") + '">' + r.passN + "</td>";
      tds += '<td title="' + esc("来自 " + r.month + " · 思考:" + (r.think ? "是" : "否")) + '">' + esc(r.ide || "—") + "</td>";
      tasks.forEach(function (t) { tds += '<td class="num">' + lmAllCellHtml(r.cells[t], t) + "</td>"; });
      return '<tr class="' + (nw ? "row-new" : "") + '">' + tds + "</tr>";
    });
    var headers = ["#", "模型", "校正分(/100)", "计分项", "Pass", "IDE/CLI"]
      .concat(tasks.map(function (t) { return all.taskLabel[t] || t; }));
    var headCls = ["", "", "num bv bv-llm", "num", "num", ""]
      .concat(tasks.map(function () { return "num"; }));
    var lmTable = document.getElementById("lmTable");
    if (lmTable) lmTable.classList.add("lm-all");
    fillTable("lmTable", headers, html, headCls);
    syncLlmAllSticky();
    scheduleLlmAllSticky();
    var diffLine = tasks.map(function (t) {
      return t + " " + (all.taskDiff[t] >= 0 ? "+" : "") + all.taskDiff[t].toFixed(2);
    }).join(" · ");
    var noteParts = [
      { k: "来源", v: src.url + " · 全历史 " + all.months[0] + " ~ " + all.months[all.months.length - 1] },
      { k: "口径", v: [
        "每个「模型 × 任务」取最新一次有效成绩;后续月份为 Skip/Pending 时不覆盖更早的有效成绩",
        "Pass 按 4.0、Perfect 按 4.5、Failed 按 0;行粒度为源站原始模型名(含推理档位与日期快照),带日期后缀的快照不合并"
      ] },
      { k: "计分规则", v: [
        "① 加性拟合:成绩 = 全局均值 + 模型能力 + 任务难度;缺失格不参与,交替最小二乘",
        "② 月度保序(冲突以最新月为准):从最新月份往旧月份加入各月源站相邻名次约束;与更新月份成环的旧约束直接丢弃",
        "③ 拓扑与同分:对约束图做拓扑排序,沿拓扑序对加性分做 PAVA(非递增);校准分保留 1 位小数,同分按拓扑序(最新月份优先),仍不可比时按校准前加性分、计分项数、模型名",
        "④ 排名门槛:计分项(含 Pass)≥3;低于 3 标「低样本」,保留分数但不占名次",
        "同分表示在约束下已无法再区分;名次由最新月份优先的保序拓扑序决定,不代表分数更高"
      ] },
      { k: "任务难度", v: "等级分口径,越高越容易:" + diffLine },
      { k: "样本与限制", v: [
        "不同月份任务集不同,单元格右上角数字为该成绩的来源月份(如 09 = 2026-09)",
        "结果是对跨月能力的估算,不是源站官方分;已计入总览综合分(九组等权,权重 " + W_TXT + ")"
      ] }
    ];
    var noteHtml = noteParts.map(noteLineHtml).join("");
    if (!state.showAll.llm) {
      noteHtml += '<div class="note-line note-sub">仅显示命中≥2榜的 ' + rows.length + '/' + allRows.length + ' 个模型(勾选「显示全部模型」可展开)。</div>';
    }
    document.getElementById("lmNote").innerHTML = noteHtml;
  }

  // ===== 6) ModelDial 雷达(第三方独立实测的综合能力榜;计入综合分(计分组之一,2026-11-26 起等权)与命中数) =====
  // 主榜为模型级条目(每条取该模型最高分 config,与源站主榜一致),config 明细另附折叠表(条数取源站快照)。
  function renderModeldial() {
    var src = D.src.modeldial || {};
    var ms = D.modeldial();
    var cfgs = D.modeldialConfigs();
    var w = src.weights || {};
    document.getElementById("mdDesc").innerHTML = paraHtml(src.desc || "") +
      ((src.updated || src.refreshedAt) ? "<br>" +
        [(src.updated ? "源站发布 " + esc(src.updated) : ""),
          (src.refreshedAt ? "本站抓取 " + esc(src.refreshedAt) : ""),
          (src.batchRevision != null ? "批次 r" + esc(src.batchRevision) : "")]
          .filter(Boolean).join(" · ") : "");
    if (!ms.length) {
      document.getElementById("mdNote").innerHTML =
        '<div class="note-line"><b>暂无数据</b>抓取失败或尚未生成 data/modeldial.js(待下次每日刷新后恢复)。</div>';
      return;
    }
    // 成本 vs 综合分散点:X=费用(五轴汇总口径,对数轴)、Y=综合分、气泡=耗时(分钟)
    var pts = ms.filter(function (m) { return m.costUsd != null && m.overall != null; })
      .map(function (m) { return [m.costUsd, m.overall, m.elapsedMs != null ? m.elapsedMs / 60000 : 1, m.canon.id]; });
    var costs = pts.map(function (p) { return p[0]; });
    var overs = pts.map(function (p) { return p[1]; });
    // 对数轴上下界收敛到 1 位有效数字(如 0.01 / 20):既给端点标签留出宽度,又让刻度读数干净
    // (直接取极值会得到 0.010781 / 28.09321 这类刻度)
    var span = function (v) { var t = Number(v.toPrecision(1)); return t > 0 ? t : v; };
    CH.apply("mdScatter", CH.scatterOption([{ name: T("模型"), points: pts }], {
      xName: T("参考费用($)"), yName: T("综合分"),
      bubble: true, bubbleName: T("耗时"), bubbleScale: 2.2,
      bubbleFormat: function (min) { return fmtDur(min * 60000); },
      xFormat: fmtUsd,
      xLog: true,
      xMin: span(Math.min.apply(null, costs) / 2.2),
      xMax: span(Math.max.apply(null, costs) * 1.8),
      yMin: Math.max(0, Math.floor((Math.min.apply(null, overs) - 6) / 10) * 10),
      yMax: Math.min(100, Math.ceil((Math.max.apply(null, overs) + 5) / 5) * 5)
    }));
    // 源站决策标记转中文(源站为英文枚举 recommended/value/speed/lightweight)
    var TAG_CN = { recommended: "推荐", value: "高性价比", speed: "快速", lightweight: "轻量" };
    // 主榜表:排名 / 模型(厂商色点) / 厂商 / 综合分 / 后端 / 前端 / 自主交付 / 审美 / 可维护 / 耗时 / 费用 / 配置数
    // 综合分与五个分项都是 ModelDial 自己的数值,统一上该榜数据色;耗时/费用属元数据,不上色
    // v3 起第三轴为「自主交付」(mainlineClosure);knowledge 字段仍在数据里,但不再进主榜列
    var rows = ms.map(function (m) {
      var tagList = (m.tags || []).map(function (t) { return TAG_CN[t] || t; });
      var tag = tagList.length ? ' <span class="badge-two" title="源站标记">' + esc(tagList.join("/")) + '</span>' : "";
      var ext = m.external ? ' <span class="badge-two" title="源站外部产品参考条目:api_model_ranking_eligible=false">外部</span>' : "";
      return '<tr><td class="rank">' + m.rank + '</td>' +
        '<td>' + vdot(m.canon.vendor) + esc(m.canon.id) + tag + ext +
          (m.effort ? ' <span class="cell-cost">' + esc(m.effort) + '</span>' : "") + '</td>' +
        '<td>' + vname(m.canon.vendor) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", m.overall.toFixed(1)) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", m.backend != null ? m.backend : null) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", m.frontend != null ? m.frontend : null) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", m.mainlineClosure != null ? m.mainlineClosure : null) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", m.aesthetic != null ? m.aesthetic : null) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", m.maintainability != null ? m.maintainability : null) + '</td>' +
        '<td class="num">' + fmtDur(m.elapsedMs) + '</td>' +
        '<td class="num">' + fmtUsd(m.costUsd) + '</td>' +
        '<td class="num">' + (m.configs || 1) + '</td></tr>';
    });
    fillTable("mdTable",
      ["#", "模型", "厂商", "综合分", "后端", "前端", "自主交付", "审美", "可维护", "耗时", "费用", "配置"],
      rows, headTone(["", "", "", "num", "num", "num", "num", "num", "num", "num", "num", "num"], 3, 8, "modeldial"));
    // config 明细:模型 × 推理强度,按综合分排名升序
    var cfgRows = cfgs.map(function (c) {
      var ext = c.external ? ' <span class="badge-two" title="源站外部产品参考条目:api_model_ranking_eligible=false">外部</span>' : "";
      return '<tr><td class="rank">' + (c.rank != null ? c.rank : "—") + '</td>' +
        '<td>' + vdot(c.canon.vendor) + esc(c.canon.id) + ext +
          (c.effort ? ' <span class="cell-cost">' + esc(c.effort) + '</span>' : "") + '</td>' +
        '<td>' + vname(c.canon.vendor) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", c.overall != null ? c.overall.toFixed(1) : null) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", c.backend != null ? c.backend : null) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", c.frontend != null ? c.frontend : null) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", c.mainlineClosure != null ? c.mainlineClosure : null) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", c.aesthetic != null ? c.aesthetic : null) + '</td>' +
        '<td class="num">' + bvSpan("modeldial", c.maintainability != null ? c.maintainability : null) + '</td>' +
        '<td class="num">' + fmtDur(c.elapsedMs) + '</td>' +
        '<td class="num">' + fmtUsd(c.costUsd) + '</td></tr>';
    });
    fillTable("mdCfgTable",
      ["config #", "模型", "厂商", "综合分", "后端", "前端", "自主交付", "审美", "可维护", "耗时", "费用"],
      cfgRows, headTone(["", "", "", "num", "num", "num", "num", "num", "num", "num", "num"], 3, 8, "modeldial"));
    document.getElementById("mdCfgCount").textContent = "共 " + cfgs.length + " 条 config(模型 × 推理强度;不含 Bot)";
    // 脚注:口径说明 + 成本口径提醒 + 来源
    document.getElementById("mdNote").innerHTML =
      '<div class="note-line"><b>综合分口径</b>后端与测试 ' + esc(Math.round((w.backend || 0) * 100)) + '% + 前端与交互 ' +
        esc(Math.round((w.frontend || 0) * 100)) + '% + 自主交付 ' + esc(Math.round((w.mainlineClosure || 0) * 100)) +
        '% + 视觉审美 ' + esc(Math.round((w.aesthetic || 0) * 100)) + '% + 可维护性 ' + esc(Math.round((w.maintainability || 0) * 100)) +
        '%(五分项均 0-100;v3 起「知识与推理」退出加权,第三轴改为「自主交付」);同一模型按推理强度分档多次测试,主榜取该模型最高分配置(与源站主榜一致)。外部产品条目保留在主榜,带「外部」标记。</div>' +
      '<div class="note-line"><b>成本/耗时口径</b>' + esc(src.costBasisNote || "") +
        '本页各模型之间口径一致、可直接横向比较。</div>' +
      '<div class="note-line"><b>说明</b>已计入总览综合分(计分组之一,九组等权 ' + W_TXT + '),该席位来自同期移出计分组的 NL2Repo-Bench;2026-11-26 起取消分组差异化权重,本榜与其余九组同权;命中数分母为 9(九项基准)。上表为模型级 ' +
        ms.length + ' 条(含外部产品 ' + ms.filter(function (m) { return m.external; }).length + ' 条),下方为全部 config 明细 ' + cfgs.length + ' 条(不含 Bot)。</div>' +
      '<div class="note-line"><b>来源</b>' +
        '<a href="' + esc(src.url || "") + '" target="_blank" rel="noopener">' + esc(src.url || "") + ' ↗</a>' +
        (src.methodUrl ? ' · <a href="' + esc(src.methodUrl) + '" target="_blank" rel="noopener">口径说明 ↗</a>' : "") +
        (src.license ? ' · ' + esc(src.license) : "") + '</div>';
  }

  // ===== 7) 亿模亿样 · 模型效果对比(前端作品社区盲评 Elo 竞技场;2026-11-27 起仅展示,不计分) =====
  // 源站按推理强度分档多次测试;data/arenaofbias.js 已是每模型最高分档,表内展示 Elo 与源站统计字段。
  function renderArenaofbias() {
    var src = D.src.arenaofbias || {};
    // 本页按源站条目展示(同名不同版本如 Seed 2.1 Pro / Preview 不合并;综合分侧仍走 D.arenaofbias 的 canonical 归并)
    var ms = (src.models || []).slice().sort(function (a, b) { return b.score - a.score; })
      .map(function (m) { return Object.assign({}, m, { canon: D.canon(m.name) }); });
    var st = src.stats || {};
    document.getElementById("abDesc").innerHTML = paraHtml(src.desc || "") +
      ((src.updated || src.refreshedAt) ? "<br>" +
        [(src.updated ? "源站发布 " + esc(src.updated) : ""),
          (src.refreshedAt ? "本站抓取 " + esc(src.refreshedAt) : ""),
          (st.models != null ? "收录 " + esc(st.models) + " 个模型" : ""),
          (st.configs != null ? esc(st.configs) + " 条配置" : ""),
          (st.votes != null ? esc(st.votes) + " 次有效比较" : "")]
          .filter(Boolean).join(" · ") : "");
    if (!ms.length) {
      document.getElementById("abNote").innerHTML =
        '<div class="note-line"><b>暂无数据</b>抓取失败或尚未生成 data/arenaofbias.js(待下次每日刷新后恢复)。</div>';
      return;
    }
    // 72 个模型塞进固定高度画布会挤成一条线,柱图只画前 20 名(完整榜单见下表)
    var TOP_N = 20;
    var top = ms.slice(0, TOP_N);
    CH.apply("abBar", CH.barOption(
      top.map(function (m) { return m.modelName || m.canon.id; }).slice().reverse(),
      top.map(function (m) { return m.score; }).slice().reverse(),
      null, ""));
    // 主榜表:# / 模型 / 厂商 / 推理强度 / Elo / ±95% / 有效比较 / 胜率 / 覆盖任务 / 档位 / 状态
    var rows = ms.map(function (m, i) {
      var status = m.provisional
        ? '<span class="cell-cost" title="源站暂定:有效比较不足 30 次,排名与区间不稳定">暂定</span>' : "—";
      return '<tr><td class="rank">' + (i + 1) + '</td>' +
        '<td>' + vdot(m.canon.vendor) + esc(m.modelName || m.canon.id) + '</td>' +
        '<td>' + vname(m.canon.vendor, m.vendor) + '</td>' +
        '<td>' + (m.effort ? '<span class="cell-cost">' + esc(m.effort) + '</span>' : "—") + '</td>' +
        '<td class="num">' + bvSpan("arenaofbias", m.score) + '</td>' +
        '<td class="num">' + (m.interval != null ? "±" + m.interval : "—") + '</td>' +
        '<td class="num">' + (m.games != null ? m.games : "—") + '</td>' +
        '<td class="num">' + (m.winRate != null ? (m.winRate * 100).toFixed(1) + "%" : "—") + '</td>' +
        '<td class="num">' + (m.tasks != null ? m.tasks : "—") + '</td>' +
        '<td class="num">' + (m.configs != null ? m.configs : "—") + '</td>' +
        '<td>' + status + '</td></tr>';
    });
    fillTable("abTable",
      ["#", "模型", "厂商", "推理强度", "Elo", "±95%", "有效比较", "胜率", "覆盖任务", "档位", "状态"],
      rows, headTone(["", "", "", "", "num", "num", "num", "num", "num", "num", ""], 4, 4, "arenaofbias"));
    // 脚注:Elo 口径 + 入榜口径 + 计分说明 + 来源
    document.getElementById("abNote").innerHTML =
      '<div class="note-line"><b>Elo 口径</b>同一道题匿名盲评两件作品,按 Bradley-Terry 估计偏好强度并折算到 Elo(' +
        '1000 为平均水平,高 400 分约等于被偏好的机会高十倍);<b>±95%</b> 为源站不确定区间。</div>' +
      '<div class="note-line"><b>字段说明</b>「有效比较」为该档位的有效投票场次,「胜率」= 胜场 ÷ 有效比较,「覆盖任务」= 该模型在该档位参与过的题数,' +
        '「档位」= 该模型在源站的配置(推理强度)条数;「暂定」表示源站标注有效比较不足 30 次。</div>' +
      '<div class="note-line"><b>入榜口径</b>同一模型按推理强度分档多次测试,主榜取<b>最高分那一档</b>(与源站主榜一致);' +
        '源站「非官方」条目(社区自跑的量化/改版权重与第三方 harness)已剔除。</div>' +
      '<div class="note-line"><b>说明</b>自 2026-11-27 起,亿模亿样仅保留独立榜单展示,不再计入总览综合分与命中数;' +
        '本页展示 ' + ms.length + ' 个模型' +
        (st.votes != null ? '、源站快照 ' + esc(st.votes) + ' 次有效比较' : '') +
        (st.tasks != null ? ' / ' + esc(st.tasks) + ' 道题' : '') + '。</div>' +
      '<div class="note-line"><b>来源</b>' +
        '<a href="' + esc(src.boardUrl || src.url || "") + '" target="_blank" rel="noopener">亿模亿样 · 模型效果对比 ↗</a>' +
        (src.url ? ' · <a href="' + esc(src.url) + '" target="_blank" rel="noopener">公开 API ↗</a>' : '') + '</div>';
  }

  // ===== 7b) AI Coding Daily 编码榜(独立第三方实测;计分组之一,2026-11-26 起等权) =====
  // 主榜为模型级条目(每模型取总分最高的「档位 × harness」配置),config 明细另附折叠表。
  function renderAicodingdaily() {
    var src = D.src.aicodingdaily || {};
    var ms = D.aicodingdaily();
    var cfgs = D.aicodingdailyConfigs();
    var axes = src.axes || {};
    var maxPts = src.maxPoints || 70;
    document.getElementById("acdDesc").innerHTML = paraHtml(src.desc || "") +
      ((src.updated || src.refreshedAt) ? "<br>" +
        [(src.updated ? "源站发布 " + esc(src.updated) : ""),
          (src.refreshedAt ? "本站抓取 " + esc(src.refreshedAt) : ""),
          ("收录 " + ms.length + " 个模型 / " + cfgs.length + " 条实测配置")]
          .filter(Boolean).join(" · ") : "");
    if (!ms.length) {
      document.getElementById("acdNote").innerHTML =
        '<div class="note-line"><b>暂无数据</b>抓取失败或尚未生成 data/aicodingdaily.js(待下次每日刷新后恢复)。</div>';
      return;
    }
    // 成本 vs 总分散点:X=每 prompt 平均成本(对数轴)、Y=总分、气泡=平均耗时
    // 源站对部分模型未给成本(显示 N/A),这些条目不进散点、仍在下表展示
    var pts = ms.filter(function (m) { return m.costUsd != null && m.score != null; })
      .map(function (m) { return [m.costUsd, m.score, m.timeSec != null ? m.timeSec / 60 : 1, m.canon.id]; });
    var costs = pts.map(function (p) { return p[0]; });
    var scores = pts.map(function (p) { return p[1]; });
    var span = function (v) { var t = Number(v.toPrecision(1)); return t > 0 ? t : v; };
    CH.apply("acdScatter", CH.scatterOption([{ name: T("模型"), points: pts }], {
      xName: T("每 prompt 平均成本($)"), yName: T("总分(0-" + maxPts + ")"),
      bubble: true, bubbleName: T("耗时"), bubbleScale: 2.2,
      bubbleFormat: function (min) { return fmtDur(min * 60000); },
      xFormat: fmtUsd,
      xLog: true,
      xMin: span(Math.min.apply(null, costs) / 2.2),
      xMax: span(Math.max.apply(null, costs) * 1.8),
      yMin: Math.max(0, Math.floor((Math.min.apply(null, scores) - 6) / 10) * 10),
      yMax: Math.min(maxPts, Math.ceil((Math.max.apply(null, scores) + 3) / 10) * 10)
    }));
    // 主榜表:# / 模型 / 厂商 / 总分 / 四轴 / harness / 档位 / 耗时 / 成本 / 配置数
    // 总分与四轴是本榜数值(上 bv-aicodingdaily 色);harness/档位/耗时/成本属元数据,保持灰字
    var rowHtml = function (m) {
      return '<tr><td class="rank">' + m.rank + '</td>' +
        '<td>' + vdot(m.canon.vendor) + esc(m.canon.id) + '</td>' +
        '<td>' + vname(m.canon.vendor) + '</td>' +
        '<td class="num">' + bvSpan("aicodingdaily", m.score) + '</td>' +
        '<td class="num">' + bvSpan("aicodingdaily", m.laravel) + '</td>' +
        '<td class="num">' + bvSpan("aicodingdaily", m.reactTs) + '</td>' +
        '<td class="num">' + bvSpan("aicodingdaily", m.bugFinding) + '</td>' +
        '<td class="num">' + bvSpan("aicodingdaily", m.edgeCase) + '</td>' +
        '<td>' + esc(m.harness || "—") + '</td>' +
        '<td>' + esc(m.effort || "—") + '</td>' +
        '<td class="num">' + (m.timeSec != null ? fmtDur(m.timeSec * 1000) : "—") + '</td>' +
        '<td class="num">' + fmtUsd(m.costUsd) + '</td>' +
        '<td class="num">' + (m.configs || 1) + '</td></tr>';
    };
    var acdHeads = ["#", "模型", "厂商", "总分", "Laravel", "React-TS", "Bug Find", "Edge-case", "Harness", "档位", "耗时", "成本", "配置"];
    // 4 个分项列 + 总分列同色(总分在第 4 列、分项 5~8 列)
    fillTable("acdTable", acdHeads, ms.map(rowHtml),
      headTone(["", "", "", "num", "num", "num", "num", "num", "", "", "num", "num", "num"], 3, 7, "aicodingdaily"));
    var cfgRows = cfgs.map(function (c) {
      return '<tr><td class="rank">' + (c.rank != null ? c.rank : "—") + '</td>' +
        '<td>' + vdot(c.canon.vendor) + esc(c.canon.id) + '</td>' +
        '<td>' + vname(c.canon.vendor) + '</td>' +
        '<td class="num">' + bvSpan("aicodingdaily", c.score) + '</td>' +
        '<td class="num">' + bvSpan("aicodingdaily", c.laravel) + '</td>' +
        '<td class="num">' + bvSpan("aicodingdaily", c.reactTs) + '</td>' +
        '<td class="num">' + bvSpan("aicodingdaily", c.bugFinding) + '</td>' +
        '<td class="num">' + bvSpan("aicodingdaily", c.edgeCase) + '</td>' +
        '<td>' + esc(c.harness || "—") + '</td>' +
        '<td>' + esc(c.effort || "—") + '</td>' +
        '<td class="num">' + (c.timeSec != null ? fmtDur(c.timeSec * 1000) : "—") + '</td>' +
        '<td class="num">' + fmtUsd(c.costUsd) + '</td></tr>';
    });
    fillTable("acdCfgTable", ["#", "模型", "厂商", "总分", "Laravel", "React-TS", "Bug Find", "Edge-case", "Harness", "档位", "耗时", "成本"],
      cfgRows, headTone(["", "", "", "num", "num", "num", "num", "num", "", "", "num", "num"], 3, 7, "aicodingdaily"));
    document.getElementById("acdCfgCount").textContent =
      "共 " + cfgs.length + " 条实测配置(模型 × 推理档位 × harness)";
    document.getElementById("acdNote").innerHTML =
      '<div class="note-line"><b>分数口径</b>总分 0-' + maxPts + ' = Laravel 代码质量 ' + (axes.laravel || 20) +
        ' + React-TS 代码质量 ' + (axes.reactTs || 20) + ' + Bug Finding ' + (axes.bugFinding || 10) +
        ' + Edge-case Testing ' + (axes.edgeCase || 20) + ';每个 prompt 从项目全新副本起步、模型看不到隐藏测试、无人工反馈,' +
        '同一模型按推理档位与 harness 组合多次实测,主榜取最高总分配置。</div>' +
      '<div class="note-line"><b>混口径提醒</b>源站「Tested with」列显示各模型跑在<b>各自</b>的 agent harness 上' +
        '(' + harnessList(ms).join(" / ") + '),分数同时反映模型能力与脚手架质量,与站内其他基准不是同一协议;' +
        '主办方为独立第三方(非被评厂商),故计入综合分;2026-11-26 起各计分组等权,不再按分组压低权重。</div>' +
      '<div class="note-line"><b>成本/耗时口径</b>均为<b>每 prompt</b> 平均值(非每模型总测试成本);源站对 ' +
        ms.filter(function (m) { return m.costUsd == null; }).length + ' 个模型未给成本(显示「—」),这些条目不进散点图。</div>' +
      '<div class="note-line"><b>说明</b>已计入总览综合分(「第三方实测」计分组之一,九组等权 ' + W_TXT + ')与命中数(分母 ' +
        CMP.GROUPS.length + ');上表为模型级 ' + ms.length + ' 条,下方为全部实测配置明细 ' + cfgs.length + ' 条。</div>' +
      '<div class="note-line"><b>来源</b>' +
        '<a href="' + esc(src.url || "") + '" target="_blank" rel="noopener">' + esc(src.url || "") + ' ↗</a>' +
        (src.methodUrl ? ' · <a href="' + esc(src.methodUrl) + '" target="_blank" rel="noopener">方法论与计分公式 ↗</a>' : "") +
        (src.refreshNote ? ' · ' + esc(src.refreshNote) : "") + '</div>';
  }
  // 本页出现过的 harness 清单(去重、按首次出现序),用于「混口径提醒」文案
  function harnessList(ms) {
    var out = [];
    ms.forEach(function (m) { if (m.harness && out.indexOf(m.harness) < 0) out.push(m.harness); });
    return out;
  }

  // ===== 7c) AI 十项全能·定时挑战赛(独立第三方限时 Agent 实测;计分组之一,2026-11-26 起等权) =====
  // 总榜 + 10 类得分 + 折叠的 13 题矩阵;模型连同自身 agent harness 一起测。
  function renderOctathlon() {
    var src = D.src.octathlon || {};
    var ms = D.octathlon();
    var cats = src.categories || [];
    var tasks = (src.tasks || []).slice().sort(function (a, b) { return (a.no || 0) - (b.no || 0); });
    var stats = src.stats || {};
    var maxPts = src.maxPoints || 100;
    var fmtTokens = function (v) {
      if (v == null || !isFinite(v)) return "—";
      try {
        return new Intl.NumberFormat(/^en/i.test(document.documentElement.lang || "") ? "en" : "zh-CN",
          { notation: "compact", maximumFractionDigits: 1 }).format(v);
      } catch (e) {
        return v >= 1e8 ? (v / 1e8).toFixed(1) + " 亿" : (v >= 1e4 ? Math.round(v / 1e4) + " 万" : String(Math.round(v)));
      }
    };
    document.getElementById("octaDesc").innerHTML = paraHtml(src.desc || "") +
      ((src.updated || src.refreshedAt) ? "<br>" +
        [(src.updated ? "源站发布 " + esc(src.updated) : ""),
          (src.refreshedAt ? "本站抓取 " + esc(src.refreshedAt) : ""),
          ("收录 " + ms.length + " 个模型 / " + tasks.length + " 道题 / " + cats.length + " 个类别")]
          .filter(Boolean).join(" · ") : "");
    document.getElementById("octaStats").innerHTML =
      "<span><b>" + ms.length + "</b>个参赛模型</span>" +
      "<span><b>" + tasks.length + "</b>道题 / " + cats.length + " 个类别</span>" +
      "<span><b>" + (stats.standardTasks != null ? stats.standardTasks : "—") + "</b>道标准评判题 · <b>" +
        (stats.designTasks != null ? stats.designTasks : "—") + "</b>道主动设计题</span>" +
      "<span><b>60–100</b>分钟 / 题</span>";
    if (!ms.length) {
      document.getElementById("octaNote").innerHTML =
        '<div class="note-line"><b>暂无数据</b>抓取失败或尚未生成 data/octathlon.js(待下次每日刷新后恢复)。</div>';
      return;
    }
    // 总榜:两级表头(成绩 / 测试开销 / 实测配置);数值列用本榜色,元数据保持灰字
    var totalRows = ms.map(function (m) {
      var c = m.canon;
      var cost = m.cost || {};
      var costParts = [];
      if (cost.basis === "subscription") costParts.push(T("按订阅折算"));
      else if (cost.basis === "api") costParts.push(T("按 API 标价折算"));
      else if (cost.basis) costParts.push(cost.basis);
      if (cost.plan && cost.plan.name) {
        costParts.push(cost.plan.name + (cost.plan.price != null ? " $" + cost.plan.price + "/" + (cost.plan.period || "month") : ""));
      }
      if (cost.apiCny != null) costParts.push(T("官方 API 等值") + " ¥" + cost.apiCny);
      if (cost.hours != null) costParts.push(T("作答") + " " + cost.hours + T(" 小时"));
      if (cost.tpsReplies != null) costParts.push(T("回复") + " " + cost.tpsReplies + T(" 次"));
      return '<tr><td class="rank">' + esc(m.rank) + '</td>' +
        '<td>' + vdot(c.vendor) + esc(c.id) + '</td>' +
        '<td>' + vname(c.vendor) + '</td>' +
        '<td class="num">' + bvSpan("octathlon", m.score) + '</td>' +
        '<td class="num">' + bvSpan("octathlon", m.standard) + '</td>' +
        '<td class="num">' + bvSpan("octathlon", m.design) + '</td>' +
        '<td class="num">' + (cost.cny != null
          ? '<span title="' + esc(costParts.join(" · ") || "测试开销(元)") + '">¥' + cost.cny + '</span>'
          : '<span title="源站未给该模型的测试开销">—</span>') + '</td>' +
        '<td class="num">' + fmtTokens(cost.tokens) + '</td>' +
        '<td class="num">' + (cost.tps != null ? cost.tps : "—") + '</td>' +
        '<td>' + esc(m.agent || "—") + '</td>' +
        '<td>' + esc(m.effort || "—") + '</td>' +
        '<td>' + esc(m.tested || "—") + '</td></tr>';
    });
    fillTableHead("octaTable",
      '<tr class="octa-group-row">' +
        '<th rowspan="2">#</th><th rowspan="2">模型</th><th rowspan="2">厂商</th>' +
        '<th colspan="3">成绩(0–' + maxPts + ')</th><th colspan="3">测试开销</th><th colspan="3">实测配置</th></tr><tr>' +
        '<th class="num" title="总分 0-' + maxPts + ',10 类各 10% 加权">总分</th>' +
        '<th class="num" title="7 道标准评判题得分(程序校验)">标准题</th>' +
        '<th class="num" title="6 道主动设计题得分(两位评分员各评一次取平均)">设计题</th>' +
        '<th class="num" title="测试开销(元);悬浮可见折算方式与订阅套餐">开销(¥)</th>' +
        '<th class="num" title="全部 13 题累计 Token">Token</th>' +
        '<th class="num" title="源站记录的每秒输出 token">TPS</th>' +
        '<th title="' + esc(T("所用 agent harness")) + '">Agent</th>' +
        '<th title="' + esc(T("推理档位")) + '">' + T("推理档位") + '</th>' +
        '<th title="' + esc(T("源站测试日期")) + '">' + T("测试日") + '</th></tr>');
    document.querySelector("#octaTable tbody").innerHTML = totalRows.join("");

    // 类别成绩:10 类各 10%;表头带类别说明,数值列同榜色
    var catHeads = ["#", "模型", "厂商"].concat(cats.map(function (g) {
      return esc(g.name) + ' <span class="cell-cost">' + (g.weight != null ? g.weight + "%" : "") + '</span>';
    })).concat(["总分"]);
    var catClasses = ["", "", ""].concat(cats.map(function () { return "num"; })).concat(["num"]);
    var catRows = ms.map(function (m) {
      var c = m.canon;
      return '<tr><td class="rank">' + esc(m.rank) + '</td>' +
        '<td>' + vdot(c.vendor) + esc(c.id) + '</td>' +
        '<td>' + vname(c.vendor) + '</td>' +
        cats.map(function (g) {
          var v = m.categories ? m.categories[g.key] : null;
          return '<td class="num">' + bvSpan("octathlon", v) + '</td>';
        }).join("") +
        '<td class="num">' + bvSpan("octathlon", m.score) + '</td></tr>';
    });
    // 类别表头悬浮:类别简介
    var catHeadHtml = '<tr>' + catHeads.map(function (h, i) {
      var tip = (i >= 3 && i < 3 + cats.length)
        ? T(cats[i - 3].name) + " · " + T("类别权重") + " " + cats[i - 3].weight + "%"
        : "";
      var cls = catClasses[i] ? ' class="' + catClasses[i] + (i >= 3 ? " bv bv-octathlon" : "") + '"' : "";
      return "<th" + cls + (tip ? ' title="' + esc(tip) + '"' : "") + ">" + h + "</th>";
    }).join("") + '</tr>';
    fillTableHead("octaCatTable", catHeadHtml);
    document.querySelector("#octaCatTable tbody").innerHTML = catRows.join("");

    // 13 题明细:列头带题号、简称与限时/权重悬浮
    var taskHeads = ["#", "模型"].concat(tasks.map(function (t) {
      return (t.no < 10 ? "0" : "") + t.no + " " + esc(t.short);
    })).concat(["总分"]);
    var taskTips = [null, null].concat(tasks.map(function (t) {
      return T(t.name) + " · " + t.minutes + T(" 分钟") + " · " + T("权重") + " " + t.weight + "%" +
        " · " + (t.kind === "standard" ? T("标准评判题(程序校验)") : T("主动设计题(两位评分员取平均)"));
    })).concat([T("总分") + " 0-" + maxPts]);
    var taskHeadHtml = '<tr>' + taskHeads.map(function (h, i) {
      var cls = i >= 2 ? ' class="num bv bv-octathlon"' : "";
      return "<th" + cls + (taskTips[i] ? ' title="' + esc(taskTips[i]) + '"' : "") + ">" + h + "</th>";
    }).join("") + '</tr>';
    var taskRows = ms.map(function (m) {
      var c = m.canon;
      return '<tr><td class="rank">' + esc(m.rank) + '</td>' +
        '<td>' + vdot(c.vendor) + esc(c.id) + '</td>' +
        tasks.map(function (t) {
          var v = m.tasks ? m.tasks[t.key] : null;
          return '<td class="num">' + bvSpan("octathlon", v) + '</td>';
        }).join("") +
        '<td class="num">' + bvSpan("octathlon", m.score) + '</td></tr>';
    });
    fillTableHead("octaTaskTable", taskHeadHtml);
    document.querySelector("#octaTaskTable tbody").innerHTML = taskRows.join("");
    document.getElementById("octaTaskCount").textContent = "共 " + tasks.length + " 题 · 与类别表同源";

    var cs = src.costSource || {};
    var agentList = [];
    ms.forEach(function (m) { if (m.agent && agentList.indexOf(m.agent) < 0) agentList.push(m.agent); });
    document.getElementById("octaNote").innerHTML =
      '<div class="note-line"><b>总分口径</b>13 题各折算 0–' + maxPts + ',类别权重各 10%、类内各题平分;' +
        '7 道标准评判题由程序校验,6 道主动设计题由 Claude Opus 5.5 与 GPT 6.1 Sol 各评一次取平均。</div>' +
      '<div class="note-line"><b>混口径提醒</b>模型连同其<b>自己的</b> agent harness 一起测(' +
        esc(agentList.join(" / ")) + '),分数同时反映模型能力与脚手架质量;两位评分员本身也在被评名单中,' +
        '2026-11-26 起与其他计分组等权,但它与站内其他基准仍不是同一协议。</div>' +
      '<div class="note-line"><b>开销口径</b>订阅模型按每周额度折算订阅费,或按官方 API 等值与套餐价格比例折算;' +
        '积分制套餐按档价折算;API 模型按官方标价计算。' +
        (cs.usdCny ? '汇率 1 美元 = ' + esc(cs.usdCny) + ' 元' : "") +
        (cs.fetched ? ',额度数据 ' + esc(cs.fetched) : "") +
        (cs.name ? ';额度来源 <a href="' + esc(cs.url || "") + '" target="_blank" rel="noopener">' + esc(cs.name) + ' ↗</a>' : "") + '。</div>' +
      '<div class="note-line"><b>说明</b>已计入总览综合分(「第三方实测」计分组之一,九组等权 ' + W_TXT + ')与命中数(分母 ' +
        CMP.GROUPS.length + ');上表为模型级 ' + ms.length + ' 条,按站内 canonical 名归并展示。</div>' +
      '<div class="note-line"><b>来源</b>' +
        '<a href="' + esc(src.boardUrl || "") + '" target="_blank" rel="noopener">排行总榜 ↗</a>' +
        (src.aboutUrl ? ' · <a href="' + esc(src.aboutUrl) + '" target="_blank" rel="noopener">挑战赛说明 ↗</a>' : "") +
        (src.repoUrl ? ' · <a href="' + esc(src.repoUrl) + '" target="_blank" rel="noopener">题目与评测脚本 ↗</a>' : "") + '</div>';

    OCTA_COST_CATS = cats;
    var ySel = document.getElementById("octaCostY");
    if (ySel && !ySel.options.length) {
      ySel.innerHTML = '<option value="total">' + esc(T("总分")) + '</option><option value="standard">' + esc(T("标准评判题")) + '</option>' +
        '<option value="design">' + esc(T("主动设计题")) + '</option>' +
        cats.map(function (k) { return '<option value="' + esc(k.key) + '">' + esc(T(k.name)) + '</option>'; }).join("");
    }
    renderOctaCost(ms);
  }

  // ===== 成绩与开销:横轴开销口径 × 纵轴成绩指标的帕累托散点 =====
  // 源站「SCORE × COST」那张图的本地版:x 越左、y 越上越划算,紫线为帕累托前沿,
  // 灰线为厂商自家前沿,其余点用半透明小圆表示。开销口径可切订阅折算 / API 等值 / Token。
  var OCTA_COST = { y: "total", x: "sub", bound: false };
  var OCTA_COST_CATS = [];
  function octaCostNum(v) { return (v == null || !isFinite(v)) ? null : Number(v); }
  function octaCostName(m) { return (m.canon && m.canon.id) || m.name; }
  function octaCostVendor(m) { return (m.canon && m.canon.vendor) || m.vendor || "其他"; }
  // 任一维缺值即不进图(源站「—」的行),口径与表格里的开销列一致
  function octaCostPoints(ms) {
    return ms.map(function (m) {
      var c = m.cost || {};
      var x = OCTA_COST.x === "api" ? octaCostNum(c.apiCny)
        : OCTA_COST.x === "token" ? octaCostNum(c.tokens) : octaCostNum(c.cny);
      var y = OCTA_COST.y === "total" ? octaCostNum(m.score)
        : OCTA_COST.y === "standard" ? octaCostNum(m.standard)
        : OCTA_COST.y === "design" ? octaCostNum(m.design)
        : octaCostNum((m.categories || {})[OCTA_COST.y]);
      if (x == null || y == null) return null;
      return { x: x, y: y, m: m, name: octaCostName(m), vendor: octaCostVendor(m) };
    }).filter(Boolean);
  }
  // 帕累托前沿:按开销升序扫一遍,分数创新高者上榜
  function octaPareto(pts) {
    var best = -Infinity;
    return pts.slice().sort(function (a, b) { return a.x - b.x || b.y - a.y; }).filter(function (p) {
      if (p.y <= best) return false;
      best = p.y;
      return true;
    });
  }
  function octaEn() { return /^en/i.test(document.documentElement.lang || ""); }
  function octaCompact(v) {
    if (v == null || !isFinite(v)) return "—";
    try {
      return new Intl.NumberFormat(/^en/i.test(document.documentElement.lang || "") ? "en" : "zh-CN",
        { notation: "compact", maximumFractionDigits: 1 }).format(v);
    } catch (e) {
      return v >= 1e8 ? (v / 1e8).toFixed(1) + " 亿" : (v >= 1e4 ? Math.round(v / 1e4) + " 万" : String(Math.round(v)));
    }
  }
  function octaCostAxisLabel(v) {
    if (OCTA_COST.x === "token") return octaCompact(v);
    return "¥" + (v >= 100 ? Math.round(v) : Math.round(v * 10) / 10);
  }
  function renderOctaCost(ms) {
    var box = document.getElementById("octaCostScatter");
    if (!box) return;
    var C = window.CH.theme ? window.CH.theme() : { c: {}, a: {} };
    var c = C.c || {}, A = C.a || {};
    var pts = octaCostPoints(ms);
    var front = octaPareto(pts);
    var onFront = {};
    front.forEach(function (p) { onFront[p.name + "@" + p.x] = 1; });
    var rest = pts.filter(function (p) { return !onFront[p.name + "@" + p.x]; });
    // 厂商自家前沿:同一厂商内部的帕累托线,用 null 断点串成一条系列(图例只占一项)
    var byVendor = {}, segs = [];
    pts.forEach(function (p) { (byVendor[p.vendor] = byVendor[p.vendor] || []).push(p); });
    Object.keys(byVendor).forEach(function (v) {
      var f = byVendor[v].length < 2 ? [] : octaPareto(byVendor[v]);
      if (f.length < 2) return;
      f.forEach(function (p) { segs.push([p.x, p.y]); });
      // 用裸 null 断开,而不是 [null,null]:后者在 ECharts 里是一个合法坐标点,
      // connectNulls:false 不会断线,几条厂商前沿会被连成一条横跨全图的长虚线。
      segs.push(null);
    });
    var byName = {};
    pts.forEach(function (p) { byName[p.name] = p; });
    var xName = T(OCTA_COST.x === "api" ? "官方 API 等值开销(¥)"
      : OCTA_COST.x === "token" ? "13 题累计 Token" : "测试开销(¥ · 订阅折算)");
    var yName = T(OCTA_COST.y === "total" ? "总分"
      : OCTA_COST.y === "standard" ? "标准评判题"
      : OCTA_COST.y === "design" ? "主动设计题"
      : (OCTA_COST_CATS.filter(function (k) { return k.key === OCTA_COST.y; })[0] || {}).name || OCTA_COST.y);
    var label = { show: true, position: "right", distance: 4, align: "left", color: c.textTertiary, fontSize: 9.5,
      textBorderColor: c.panel, textBorderWidth: 3 };
    // 28 个点 + 逐点标签:不走进场动画,否则标签在 600ms 内反复重排,首屏也像没画出来
    var option = {
      animation: false,
      grid: { left: 58, right: 88, top: 34, bottom: 58 },
      tooltip: { trigger: "item", confine: true, formatter: function (p) {
        var q = byName[p.value[2]];
        if (!q) return "";
        var m = q.m, cost = m.cost || {};
        var raw = OCTA_COST.x === "token" ? cost.tokens : OCTA_COST.x === "api" ? cost.apiCny : cost.cny;
        var scale = OCTA_COST.x === "token" ? octaCompact(raw)
          : "¥" + (raw >= 100 ? Math.round(raw) : Math.round(raw * 10) / 10);
        var basis = cost.basis === "subscription" ? T("按订阅折算") : cost.basis === "api" ? T("按 API 标价") : "";
        var plan = cost.plan && cost.plan.name ? " · " + esc(cost.plan.name) : "";
        var rankTxt = octaEn() ? " · #" + esc(m.rank) : " · 第 " + esc(m.rank) + " 名";
        return "<b>" + esc(q.name) + "</b> · " + esc(q.vendor) +
          "<br/>" + T("总分") + " <b>" + esc(m.score) + "</b> · " + T("标准题") + " " + esc(m.standard != null ? m.standard : "—") +
          " · " + T("设计题") + " " + esc(m.design != null ? m.design : "—") +
          "<br/>" + T("开销") + " " + esc(scale) + (basis ? "(" + basis + plan + ")" : "") +
          "<br/>" + T("Token") + " " + esc(octaCompact(cost.tokens)) + " · " + T("TPS") + " " + esc(cost.tps != null ? cost.tps : "—") +
          "<br/>" + esc(m.agent || "—") + " · " + esc(m.effort || "—") + rankTxt;
      } },
      // 注意:主题的 axisStyle 里也带 axisLabel,直接 Object.assign 会把 formatter 盖掉,
      // 所以轴样式合并后必须再单独写回 axisLabel(保留 formatter)。
      xAxis: Object.assign({}, {
        type: "value", min: 0, name: xName, nameLocation: "middle", nameGap: 34,
        nameTextStyle: { color: c.textTertiary, fontSize: 10.5 }
      }, A, {
        axisTick: { show: false },
        splitLine: { show: false },
        axisLine: { lineStyle: { color: c.split || "#ececf0" } },
        axisLabel: Object.assign({}, (A.axisLabel || {}),
          { color: c.textTertiary, fontSize: 10, margin: 10, formatter: octaCostAxisLabel }) }),
      yAxis: Object.assign({}, {
        type: "value", min: 0, max: 100, name: yName, nameLocation: "end", nameGap: 12,
        nameTextStyle: { color: c.textTertiary, fontSize: 10.5, align: "left" }
      }, A, {
        axisTick: { show: false },
        splitLine: { show: true, lineStyle: { color: c.split || "#f2f2f5", width: 1 } },
        axisLine: { show: true, lineStyle: { color: c.split || "#ececf0" } },
        axisLabel: Object.assign({}, (A.axisLabel || {}), { color: c.textTertiary, fontSize: 10 })
      }),
      series: [
        { name: "厂商自家的前沿", type: "line", data: segs, symbol: "none", smooth: false,
          connectNulls: false, silent: true, z: 1,
          lineStyle: { color: c.textTertiary, width: 1, opacity: .55, type: [5, 4] } },
        // 前沿线只画线,点归到下面的散点系列里 —— 这样所有标签同属一个系列,
        // labelLayout.hideOverlap 才能跨“前沿/非前沿”统一避让(分两个系列时会互相压字)。
        { name: "帕累托前沿", type: "line", z: 3, smooth: false, silent: true, symbol: "none",
          data: front.map(function (p) { return [p.x, p.y]; }),
          lineStyle: { color: c.brand, width: 1.6 },
          areaStyle: { color: c.brand, opacity: .05, origin: "start" } },
        { name: "模型开销与成绩", type: "scatter", z: 2,
          data: pts.map(function (p) {
            var hot = !!onFront[p.name + "@" + p.x];
            return { value: [p.x, p.y, p.name],
              symbolSize: hot ? 6.5 : 4.5,
              itemStyle: hot
                ? { color: c.brand, opacity: 1, borderColor: c.panel, borderWidth: 1.2 }
                : { color: c.textTertiary, opacity: 1, borderColor: c.panel, borderWidth: 0 },
              label: hot ? { color: c.text, fontWeight: 600, fontSize: 10, distance: 6 } : {} };
          }),
          symbol: "circle",
          itemStyle: { color: c.textTertiary, opacity: 1 },
          label: Object.assign({}, label, { formatter: function (p) { return p.value[2]; } }),
          labelLayout: { hideOverlap: true },
          emphasis: { scale: 1.6, itemStyle: { color: c.brand, opacity: 1 },
            label: { color: c.text, fontWeight: 600, fontSize: 10.5 } } }
      ]
    };
    window.CH.apply("octaCostScatter", option);
    var miss = ms.length - pts.length;
    document.getElementById("octaCostCount").textContent = octaEn()
      ? pts.length + " of " + ms.length + " models plotted" + (miss ? " (" + miss + " without a cost)" : "") +
        " · " + front.length + " on the frontier"
      : "入图 " + pts.length + " / " + ms.length + " 个模型" + (miss ? "(" + miss + " 个源站未给开销)" : "") +
        " · 前沿 " + front.length + " 个";
    if (!OCTA_COST.bound) {
      OCTA_COST.bound = true;
      document.getElementById("octaCostY").addEventListener("change", function (e) {
        OCTA_COST.y = e.target.value;
        renderOctaCost(D.octathlon());
      });
      document.getElementById("octaCostX").addEventListener("change", function (e) {
        OCTA_COST.x = e.target.value;
        renderOctaCost(D.octathlon());
      });
      document.getElementById("octaCostSave").addEventListener("click", function () {
        var inst = window.CH.inst("octaCostScatter");
        if (!inst) return;
        var dataUrl = inst.getDataURL({ type: "png", pixelRatio: 2, backgroundColor: "#fff" });
        // 走 blob 通道下载:data: URL 直接挂到 <a download> 上,在部分浏览器/受限策略下
        // 不会派发下载事件,表现就是“点了没反应”。blob 是标准下载路径,稳定得多。
        var href = dataUrl, objUrl = null;
        try {
          var bin = atob(dataUrl.slice(dataUrl.indexOf(",") + 1));
          var arr = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          objUrl = URL.createObjectURL(new Blob([arr], { type: "image/png" }));
          href = objUrl;
        } catch (e) { /* 老浏览器退回 data URL */ }
        var btn = this, label = btn.textContent;
        if (btn.dataset.busy !== "1") {          // 点击回执:让"有没有反应"一眼可辨
          btn.dataset.busy = "1";
          btn.textContent = document.documentElement.lang === "en" ? "Exporting…" : "导出中…";
          setTimeout(function () { btn.textContent = label; delete btn.dataset.busy; }, 1200);
        }
        var a = document.createElement("a");
        a.href = href;
        a.download = "octathlon-score-cost.png";
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
          if (a.parentNode) a.parentNode.removeChild(a);
          if (objUrl) URL.revokeObjectURL(objUrl);
        }, 4000);
      });
    }
  }

  // ===== 7) 权威基准测试(权威基准) =====
  // Terminal-Bench(4.0/3.0/2.1)合并为一个基准组计入总览/综合分/命中数;
  // 其余源(TB-Science/OSWorld/ALE/AutomationBench/ARC-AGI-3/BenchCAD/APEX-1)仅本页展示;
  // NL2Repo-Bench 自 2026-09-19 起由「计入综合分」改为仅本页展示
  // ----- 大纲预览相关状态 -----
  var authSecSeq = 0;        // 章节锚点序号:每次重渲染自 0 起,保证 id 稳定可复用
  var authNavItems = [];     // 当前大纲对应的章节元素(与大纲项同序一一对应)
  var authPendingTarget = null; // 平滑跳转进行中的目标 id:动画期间锁定高亮,落位/超时后解除
  var authPendingDeadline = 0;
  var authSpyRaf = 0;

  // 权威基准分组:按任务领域归类,正文与左侧大纲共用同一顺序。
  // match 按 data-outline 前缀匹配;新基准未登记时落「其他基准」,不会被静默塞进现有组。
  var AUTH_GROUPS = [
    { key: "swe", title: "软件工程与编码 Agent",
      desc: "真实 issue→PR、仓库生成、程序重建、跨语言迁移与超长周期软件工程,以及以 Agent 端到端产出、可合并性与综合指数为单位的编码评测。",
      match: ["DeepSWE", "NL2Repo-Bench", "ProgramBench", "Code Migration", "Vibe Code Bench", "FrontierSWE",
        "CursorBench", "FrontierCode", "AA Coding Agent Index"] },
    { key: "terminal", title: "终端与计算机操作", desc: "终端命令行、科研终端工作流与桌面 GUI 长时程操作。",
      match: ["Terminal-Bench", "OSWorld 2.0"] },
    { key: "workflow", title: "工作流与专业产出", desc: "真实职业任务、跨应用业务流程、专业交付与参数化 CAD 生成。",
      match: ["Agents' Last Exam", "AutomationBench", "APEX-1", "BenchCAD"] },
    // 2026-12-04:Vals 系 5 张金融/商业榜独立成组(章节见 11d)
    { key: "finance", title: "金融与商业",
      desc: "金融分析师任务、财务建模、企业税务与企业经营模拟等专业交付型 Agent 评测。",
      match: ["Vals Index", "Finance Agent", "Vals Finance Index", "Excel Modeling", "Tax Agent"] },
    // 2026-12-04:科研/模型研发类(第 2 批),按批次逐项接入
    { key: "research", title: "科研与模型研发",
      desc: "模型自我改进、后训练与计算机科学研究型任务的 Agent 评测。",
      match: ["Posttrain Bench", "FrontierCS", "FrontierRSI", "RSI-Infra"] },
    // 2026-12-04:设计/创作类(第 2 批),目前只有 DesignArena
    { key: "design", title: "设计与创作",
      desc: "以设计作品为交付物、靠真实用户盲投评分的能力评测。",
      match: ["DesignArena"] },
    // 2026-12-07:3D 建模与 CAD 独立成组。与 BenchCAD(仍在「工作流与专业产出」组)不同:
    // 它测的是「把 3D 对象/CAD 零件当产出物」的能力,与工作流自动化的评估对象不同。
    // 注:同轮调研的 3DCodeBench 与 P3D-Bench 因模型过旧未收录(详见 config.js 说明)。
    { key: "3dcad", title: "3D 建模与 CAD",
      desc: "以可编辑 CAD 程序为交付物的专项评测:在原生 CAD 平台里重建真实零件,并同时考察几何正确性与结果的可编辑性。",
      match: ["CAD Arena"] },
    // 2026-11-27:HLE-Diamond / GPQA Diamond 由「其他基准」并入本组;ARC-AGI-2 / FrontierMath v2 /
    // CritPt 同日新增。原「其他基准」只在出现未登记新基准时兜底显示(正常不渲染),
    // 不再作为独立分类出现在页面上。match 顺序即组内章节顺序。
    { key: "reasoning", title: "推理与知识",
      desc: "交互式智能体推理、抽象模式推理、私有高难数学、研究级物理、研究生级科学问答与闭卷前沿知识。",
      match: ["ARC-AGI-3", "ARC-AGI-2", "HLE-Diamond", "GPQA Diamond", "FrontierMath", "CritPt"] },
    { key: "other", title: "其他基准", desc: "尚未归类的榜单。", match: [] }
  ];

  function authGroupOf(name) {
    var s = String(name || "");
    for (var i = 0; i < AUTH_GROUPS.length; i++) {
      var g = AUTH_GROUPS[i];
      for (var j = 0; j < g.match.length; j++) {
        if (s.indexOf(g.match[j]) === 0) return g;
      }
    }
    return null;
  }
  function authGroupOrder(g, name) {
    var s = String(name || "");
    for (var i = 0; i < g.match.length; i++) if (s.indexOf(g.match[i]) === 0) return i;
    return g.match.length;
  }
  function authGroupHead(g, n) {
    var d = document.createElement("div");
    d.className = "auth-group-head";
    d.setAttribute("data-group", g.key);
    d.setAttribute("data-group-title", g.title);
    d.innerHTML = '<h3 class="auth-group-title">' + esc(g.title) +
      '<span class="auth-group-count">' + n + " 项</span></h3>" +
      '<p class="auth-group-desc">' + esc(g.desc) + "</p>";
    return d;
  }
  // 把已渲染的 .auth-block 按组重排,并在每组前插入组标题;返回实际分组数
  function groupAuthSections(wrap) {
    var secs = Array.prototype.slice.call(wrap.querySelectorAll(".auth-block"));
    var buckets = {}, other = [];
    secs.forEach(function (sec) {
      var name = sec.getAttribute("data-outline") || "";
      var g = authGroupOf(name);
      if (!g) { other.push(sec); return; }
      (buckets[g.key] = buckets[g.key] || []).push(sec);
    });
    var frag = document.createDocumentFragment();
    var groups = 0;
    AUTH_GROUPS.forEach(function (g) {
      if (!g.match.length) return;
      var list = buckets[g.key];
      if (!list || !list.length) return;
      list.sort(function (a, b) {
        return authGroupOrder(g, a.getAttribute("data-outline") || "") -
          authGroupOrder(g, b.getAttribute("data-outline") || "");
      });
      frag.appendChild(authGroupHead(g, list.length));
      list.forEach(function (sec) { frag.appendChild(sec); });
      groups += 1;
    });
    if (other.length) {
      var rest = AUTH_GROUPS[AUTH_GROUPS.length - 1];
      frag.appendChild(authGroupHead(rest, other.length));
      other.forEach(function (sec) { frag.appendChild(sec); });
      groups += 1;
    }
    wrap.appendChild(frag);
    return groups;
  }

  // ----- 榜单状态标注(数据:BenchLeader 基准目录,仅提示「这条榜还能不能用」) -----
  // 章节标题 → 目录条目 id。顺序敏感:更具体的前缀必须排在前(Terminal-Bench-Science 不能
  // 落到 Terminal-Bench 上)。未登记的章节不显示标注 —— 目录里没有对应条目时宁可不标,
  // 也不拿别的基准顶上(如 BenchCAD 与目录里的 CadEval 是不同评测,不能互相映射)。
  var AUTH_BL_MAP = [
    ["DeepSWE", "deepswe"],
    ["Terminal-Bench-Science", "aa_terminalbench_science"],
    ["Terminal-Bench", "terminal_bench"],
    ["OSWorld 2.0", "osworld_2"],
    ["AutomationBench", "aa_automationbench"],
    ["ARC-AGI-3", "arc_agi_3"],
    ["ARC-AGI-2", "arc_agi_2"],
    ["HLE-Diamond", "scale_hle_diamond"],
    ["GPQA Diamond", "gpqa_diamond"],
    ["FrontierMath v2", "frontiermath_t1_3"],
    ["CritPt", "aa_critpt"],
    ["ProgramBench", "vals_programbench"],
    ["Code Migration", "vals_code_migration"],
    ["Vibe Code Bench", "vals_vibe_code"],
    ["CursorBench", "cursorbench"],
    ["FrontierCode", "frontiercode"],
    ["FrontierSWE", "frontierswe"]
  ];
  // 状态 → 站内文案 + 样式后缀(颜色全部走 token,暗色主题自动跟随)
  var AUTH_BL_STATUS = {
    "Active": ["活跃", "ok"],
    "Near-saturated": ["接近饱和", "warn"],
    "Saturated": ["已饱和", "sat"],
    "Retired": ["已退役", "ret"]
  };
  function authBenchStatus(head) {
    var cat = window.BENCH_CATALOG;
    if (!cat || !Array.isArray(cat.benchmarks)) return null;
    var s = String(head || ""), id = null;
    for (var i = 0; i < AUTH_BL_MAP.length; i++) {
      if (s.indexOf(AUTH_BL_MAP[i][0]) === 0) { id = AUTH_BL_MAP[i][1]; break; }
    }
    if (!id) return null;
    for (var j = 0; j < cat.benchmarks.length; j++) {
      if (cat.benchmarks[j].id === id) return cat.benchmarks[j];
    }
    return null;
  }
  // 标题右侧的状态胶囊;无映射、无目录数据或无 status 时返回空串(页面与改动前一致)
  function authStatusHtml(head) {
    var b = authBenchStatus(head);
    if (!b || !b.status) return "";
    var lab = AUTH_BL_STATUS[b.status] || [b.status, "ok"];
    var tip = "BenchLeader 基准目录:" + b.status +
      (b.configs != null ? " · 该榜 " + b.configs + " 个模型×推理档位配置有结果" : "") +
      (b.lastResult ? " · 最近结果 " + b.lastResult : "");
    return ' <span class="auth-status as-' + esc(lab[1]) + '" title="' + esc(tip) + '">' + esc(lab[0]) + "</span>";
  }

  // 状态标注的来源说明(目录数据到位时才出现;署名与数据日期是使用该目录的条件)
  function authStatusNote() {
    var cat = window.BENCH_CATALOG;
    if (!cat || !cat.total) return "";
    return "<br>标题旁的状态(活跃 / 接近饱和 / 已饱和 / 已退役)参考 " +
      '<a href="' + esc(cat.url) + '" target="_blank" rel="noopener">BenchLeader 基准目录</a>' +
      "(data as of " + esc(cat.asOf || "—") + "),仅提示该榜是否还能区分模型;分数不取自该目录,仍以各基准发布方为准。";
  }

  function authSectionHtml(head, tag, url, tableHtml, noteHtml) {
    authSecSeq += 1;
    return '<section class="auth-block" id="authSec' + authSecSeq + '" data-outline="' + esc(head) + '">' +
      '<h3 class="auth-title">' + esc(head) + ' <span class="tag">' + esc(tag) + '</span>' + authStatusHtml(head) +
      (url ? ' <a class="auth-link" href="' + esc(url) + '" target="_blank" rel="noopener">原站 ↗</a>' : '') +
      '</h3>' + tableHtml +
      (noteHtml ? '<p class="source-note">' + noteHtml + '</p>' : '') +
      '</section>';
  }

  // ----- 大纲预览:快速跳转与滚动高亮 -----
  // 顶部粘性标签栏底边高度:跳转落点与滚动高亮共用的基准线(再下移 AUTH_GAP 留出间距)
  var AUTH_GAP = 16;
  function authAnchorTop() {
    var tabs = document.getElementById("tabs");
    return tabs ? tabs.getBoundingClientRect().height : 0;
  }
  function setAuthNavActive(id) {
    var list = document.getElementById("authOutlineList");
    if (!list) return;
    Array.prototype.forEach.call(list.children, function (a) {
      a.classList.toggle("active", a.getAttribute("data-target") === id);
    });
  }
  // 依据各章节相对基准线的位置判定当前章节(章节在文档中单调排列,取最后一个已越线者)
  function syncAuthNav() {
    if (state.tab !== "authority" || !authNavItems.length) return;
    // 平滑跳转动画期间:保持已点选的高亮不动,直到落位(或超时),避免高亮在中途章节间闪跳
    if (authPendingTarget) {
      var pt = document.getElementById(authPendingTarget);
      var atBottom = window.pageYOffset + window.innerHeight >= document.documentElement.scrollHeight - 2;
      var landed = !pt || atBottom ||
        Math.abs(pt.getBoundingClientRect().top - (authAnchorTop() + AUTH_GAP)) <= 2;
      if (!landed && Date.now() < authPendingDeadline) return;
      authPendingTarget = null;
    }
    var line = authAnchorTop() + AUTH_GAP, current = authNavItems[0].id;
    // 2px 容差:跳转落点常精确落在基准线上,亚像素取整会让「<=」判定漏掉当前章节
    for (var i = 0; i < authNavItems.length; i++) {
      if (authNavItems[i].getBoundingClientRect().top - line <= 2) current = authNavItems[i].id;
      else break;
    }
    // 滚动到底部时末章可能尚未越过基准线,强制高亮末章
    if (window.pageYOffset + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      current = authNavItems[authNavItems.length - 1].id;
    }
    setAuthNavActive(current);
  }
  function jumpToAuthSection(id) {
    var el = document.getElementById(id);
    if (!el) return;
    flushAuthLazy(); // 先补齐下方章节表格,滚动落点基于最终布局(见 flushAuthLazy 注释)
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var top = el.getBoundingClientRect().top + window.pageYOffset - authAnchorTop() - AUTH_GAP;
    // 无动效偏好时动画瞬时完成,无需锁定;否则锁定至落位或最长 3s
    authPendingTarget = reduce ? null : id;
    authPendingDeadline = Date.now() + 3000;
    setAuthNavActive(id); // 立即高亮,避免平滑滚动期间高亮滞后
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
  }
  // 由已渲染的 .auth-block 生成大纲项(标题取 data-outline,副标题取 tag 首段);
  // 组标题(.auth-group-head)渲染成不可点击的分组标签,章节序号跨组连续编号
  function renderAuthOutline(groupCount) {
    var list = document.getElementById("authOutlineList");
    var wrap = document.getElementById("authWrap");
    if (!list || !wrap) return;
    authNavItems = [];
    list.innerHTML = wrap.children.length ? "" : '<span class="auth-outline-empty">暂无章节</span>';
    Array.prototype.forEach.call(wrap.children, function (node) {
      if (node.classList && node.classList.contains("auth-group-head")) {
        var gl = document.createElement("div");
        gl.className = "auth-outline-group";
        gl.setAttribute("data-group", node.getAttribute("data-group") || "");
        var gLabel = node.getAttribute("data-group-title") || "";
        var gCountEl = node.querySelector(".auth-group-count");
        var gN = gCountEl ? gCountEl.textContent.replace(/[^\d]/g, "") : "";
        gl.title = gLabel + (gN ? " · " + gN : "");
        gl.innerHTML = '<span class="aog-label">' + esc(gLabel) + "</span>" +
          (gN ? '<span class="aog-n">' + gN + "</span>" : "");
        list.appendChild(gl);
        return;
      }
      if (!node.classList || !node.classList.contains("auth-block")) return;
      var sec = node;
      var h = sec.querySelector(".auth-title");
      var tagTxt = h && h.querySelector(".tag") ? h.querySelector(".tag").textContent.trim() : "";
      var label = sec.getAttribute("data-outline") || (h ? h.textContent.trim() : "");
      var a = document.createElement("a");
      a.className = "auth-outline-item";
      a.href = "#" + sec.id;
      a.setAttribute("data-target", sec.id);
      a.title = label; // 名称过长被省略号截断时,悬停可见全称
      // 副标题 = 标签首段(如「终端命令行任务」「科研工作流」);含「计入总览」者打「计」标
      a.innerHTML = '<span class="ao-idx">' + (authNavItems.length + 1) + '</span>' +
        '<span class="ao-body"><span class="ao-label">' + esc(label) + '</span>' +
        (tagTxt ? '<span class="ao-sub">' + esc(tagTxt.split("·")[0].trim()) + '</span>' : "") + '</span>' +
        (tagTxt.indexOf("计入总览") >= 0
          ? '<span class="ao-badge" title="并入总览综合分与命中数">计</span>' : "");
      list.appendChild(a);
      authNavItems.push(sec);
    });
    var cnt = document.getElementById("authOutlineCount");
    if (cnt) cnt.textContent = authNavItems.length
      ? authNavItems.length + " 节" + (groupCount ? " · " + groupCount + " 组" : "")
      : "";
    // 下一帧之后再同步高亮:此时表格/图表已填充完毕,章节高度才是最终值(进入时立即正确高亮)
    scheduleAuthNavSync();
  }
  // 延迟到下一帧「之后」再同步高亮:
  // 页面刚从 display:none 切为可见时,首个 getBoundingClientRect 会触发整页强制布局(约 20ms);
  // 放在点击处理函数内会直接卡住切页反馈,双 rAF 让浏览器先按正常帧管线完成布局与首绘,此时再读即为廉价操作。
  function scheduleAuthNavSync() {
    requestAnimationFrame(function () { requestAnimationFrame(syncAuthNav); });
  }
  // TB 柱状图(升序使最高在上):容器高度已在 setAuthTbVer 同步设定,仅重画数据
  function paintAuthTbChart() {
    var tbSorted = authTbMs.slice().sort(function (a, b) { return a.score - b.score; }).slice(-25);
    CH.apply("authTBBar", CH.barOption(
      tbSorted.map(tbBarLabel),
      tbSorted.map(function (m) { return m.score; }),
      CH.brand(), "%", { max: 100, left: 200, labelSize: 11 }
    ));
  }
  // 权威页图表统一延后到首帧之后再初始化:ECharts 首次 init 约 100ms,留在同步渲染里会让进入该页明显卡顿。
  // 回调时若该页仍在后台(空闲预渲染场景,display:none)则不 init——对 0 尺寸容器 init 只会得到空图,
  // authChartDone 保持 false,等下次进入该页时由 renderAuthority 早退分支补挂。
  // 覆盖:DeepSWE 双图(原独立标签页合入)+ Terminal-Bench 柱状图。
  function scheduleAuthChart() {
    if (authChartQueued || (!authTbMs.length && !authDsMs.length)) return;
    authChartQueued = true;
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      authChartQueued = false;
      var page = document.getElementById("page-authority");
      if (!page || page.offsetParent === null) return;
      authChartDone = true;
      paintDsCharts(authDsMs);
      paintAuthTbChart();
    }); });
  }
  // 权威基准页一次性渲染并缓存:
  // 1) 该页约 3200 个 DOM 节点,重复重建会造成可见卡顿(首次同步约 200ms);
  // 2) 更关键的是 wrap.innerHTML 会销毁 #authTBBar,而 CH 的实例注册表仍指向旧节点,
  //    导致 ECharts 实例与容器失联、图表空白。渲染一次并复用可同时修掉两者。
  // 现在每页独立(本页只在 authority.html 渲染),缓存主要用于内部重渲染兜底;
  // 数据为页面加载时固定的快照(无运行时刷新),缓存安全;视口变化由 renderPage 派发的 resize 事件兜底。
  var authRendered = false;
  // 图表初始化状态:DOM 已就绪但图表未必已画(容器不可见 / 0 尺寸时无法 init);
  // authDsMs=DeepSWE 条目(双图),authTbMs=当前所选 TB 版本条目(柱状图)
  var authChartDone = false, authChartQueued = false, authTbMs = [], authDsMs = [];
  // 下方章节表格懒填表:进页只建章节骨架,表格滚动临近可视区(提前约 200px)才填充,
  // 显著降低每次进页的节点构建与布局/绘制开销(下方章节表格占整页约 3200 节点的大半);
  // 每表填充一次后即注销观察。不支持 IntersectionObserver 的环境由 authDeferTable 回退为立即填充。
  var authLazyMap = new Map(), authLazyObs = null;
  function authDeferTable(id, headers, rowsHtml, headerClasses) {
    var t = document.getElementById(id);
    if (!t) return;
    if (!("IntersectionObserver" in window)) { fillTable(id, headers, rowsHtml, headerClasses); return; }
    if (!authLazyObs) {
      authLazyObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var spec = authLazyMap.get(en.target);
          if (!spec) return;
          authLazyObs.unobserve(en.target);
          authLazyMap.delete(en.target);
          fillTable(en.target.id, spec.headers, spec.rowsHtml, spec.headerClasses);
          if (window.EXP) EXP.decorate(); // 延迟表填充后补 CSV 按钮(空表在首轮 decorate 时被跳过)
        });
      }, { rootMargin: "200px 0px" });
    }
    authLazyMap.set(t, { headers: headers, rowsHtml: rowsHtml, headerClasses: headerClasses });
    authLazyObs.observe(t);
  }
  // 冲刷全部待填表格(大纲跳转前调用):跳转落点按点击时刻的布局计算,若平滑滚动途中逐表
  // 填充,章节高度陆续变化会让目标位置漂移;先补齐全部表格再滚动,落点与滚动高亮都基于最终布局
  function flushAuthLazy() {
    if (!authLazyMap.size) return;
    if (authLazyObs) authLazyObs.disconnect();
    authLazyMap.forEach(function (spec, t) {
      fillTable(t.id, spec.headers, spec.rowsHtml, spec.headerClasses);
    });
    authLazyMap.clear();
    if (window.EXP) EXP.decorate();
  }
  // 取消某张表的待填任务(版本切换时手动填表前调用,避免观察器随后用旧版本内容覆盖)
  function cancelAuthDefer(id) {
    var t = document.getElementById(id);
    if (!t) return;
    if (authLazyMap.has(t)) {
      if (authLazyObs) authLazyObs.unobserve(t);
      authLazyMap.delete(t);
    }
  }
  // 立即填表并取消待填任务:版本切换/用户主动操作时使用
  function fillAuthTableNow(id, headers, rowsHtml, headerClasses) {
    cancelAuthDefer(id);
    fillTable(id, headers, rowsHtml, headerClasses);
    if (window.EXP) EXP.decorate();
  }
  // ----- Terminal-Bench 版本切换 -----
  // 官方主榜版本号由抓取端自动探测(window.TBENCH.version,随上游升级变化,当前 4.1),
  // 故默认版本与元数据主榜项都按实际值动态生成,不再写死 4.0。
  var TB_MAIN_VER = (function () {
    var s = D.src.tbench || {};
    return String(s.version || "4.0");
  })();
  // 会话内记住所选版本,页面刷新回默认主榜;章节 DOM 一次渲染,切换只重填内容不重建
  var authTbVer = TB_MAIN_VER;
  // 各版本元数据:srcKey 对应 D.src 键以取各自的更新日期;dynUrl=展示链接优先取数据文件 url(主榜随抓取更新);
  // tasks 文案描述各版任务规模与口径,抓取端调整主源时需同步
  var TB_VER_META = [
    { ver: TB_MAIN_VER, label: TB_MAIN_VER + " 主榜", srcKey: "tbench", dynUrl: true,
      url: "https://www.tbench.ai/",
      tasks: "66 个任务(校准资源并移除饱和任务),当前主站 agent×model 榜单" },
    { ver: "3.0", label: "3.0 备选", srcKey: "tbenchV3",
      url: "https://snorkel.ai/leaderboard/terminal-bench-3-0/",
      tasks: "74 个任务(含更长周期/多容器/GPU 环境),snorkel.ai 权威镜像,每日自动抓取(agent×model)" },
    { ver: "2.1", label: "2.1 历史", srcKey: "tbenchV21",
      url: "https://www.datalearner.com/benchmarks/terminal-bench-2-1",
      tasks: "89 个任务;datalearner 厂商官方发布成绩为主源,llm-stats 归一化自报分为补充" }
  ];
  // 同文件内的历史口径版本(如官方主榜已升到 4.1,但补充源仍为 4.0):有数据才加入切换器
  (function () {
    var byV = (D.src.tbench && D.src.tbench.stats && D.src.tbench.stats.byVersion) || {};
    Object.keys(byV).forEach(function (v) {
      if (v === TB_MAIN_VER || v === "3.0" || v === "2.1") return;
      if (!byV[v]) return;
      TB_VER_META.push({
        ver: v, label: v + " 补充口径", srcKey: "tbench", dynUrl: true,
        url: "https://www.tbench.ai/",
        tasks: "datalearner 厂商官方发布补充条目(该页为 Terminal-Bench " + v +
          " 口径),只补官方榜未收录的模型,不占官方名次"
      });
    });
  })();
  function tbMeta(ver) {
    for (var i = 0; i < TB_VER_META.length; i++) if (TB_VER_META[i].ver === ver) return TB_VER_META[i];
    return TB_VER_META[0];
  }
  function tbVerUrl(meta) {
    var s = D.src[meta.srcKey] || {};
    return (meta.dynUrl && s.url) ? s.url : meta.url;
  }
  // 版本来源注:版本特定段(来源/更新日期/任务规模与口径)+ 公共段(多版本合并计分规则)
  function tbNoteHtml(meta) {
    var s = D.src[meta.srcKey] || {};
    var isExtra = (meta.ver !== TB_MAIN_VER && meta.ver !== "3.0" && meta.ver !== "2.1");
    return '来源:' + esc(tbVerUrl(meta)) + ' · 更新 ' + esc(s.updated || "") + ' · ' + meta.tasks +
      ',得分越高越好。' +
      (isExtra
        ? '该口径为厂商官方发布补充条目,只补官方榜未收录的模型,不占官方名次,与官方 ' + esc(TB_MAIN_VER) + ' 榜不保证可比。'
        : '多版本合并为一个基准组计入总览综合分(「榜单基准」组,九组等权 ' + W_TXT + ')与命中数,优先以最高版本为代表(' +
          esc(TB_MAIN_VER) + '>3.0>2.1);其中 2.1 为厂商发布/归一化自报分口径,与官方 agent×model 解决率不同。');
  }
  // 柱状图条目标签:2.1 为模型级数据无 agent 字段,以「—」占位
  function tbBarLabel(m) {
    return m.model + "·" + (m.agent || "—") + (m.effort ? "(" + m.effort + ")" : "");
  }
  // 指定版本表格行(条目已按解决率降序;混合多渠道时逐行标注来源徽标)
  function buildTbRows(ms) {
    var mixed = mixedSrc(ms);
    return ms.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) +
        (m.effort ? ' <span class="cell-cost">' + esc(m.effort) + '</span>' : "") + (mixed ? srcBadge(m.src) : "") + '</td>' +
        '<td>' + esc(m.agent || "—") + '</td><td class="num"><span class="bv bv-tbench">' + m.score + '±' + (m.ci != null ? m.ci : "—") + '%</span></td>' +
        '<td class="num">' + esc(m.date || "—") + '</td><td class="num">' + esc(m.tokens || "—") + '</td>' +
        '<td class="num">' + esc(m.cost || "—") + '</td></tr>';
    });
  }
  // 版本切换按钮组(复用套餐页胶囊按钮组样式)
  function tbSwitchHtml() {
    return '<div class="tb-ver-switch"><span class="tb-ver-label">版本</span>' +
      '<div class="qc-scope" id="authTbSwitch" role="group" aria-label="Terminal-Bench 版本切换">' +
      TB_VER_META.map(function (t) {
        var act = t.ver === authTbVer;
        return '<button type="button" class="qc-scope-btn' + (act ? " is-active" : "") +
          '" data-tb-ver="' + t.ver + '" aria-pressed="' + act + '">' + t.label + '</button>';
      }).join("") + '</div></div>';
  }
  // 版本切换单一入口:只重填表格/来源注/原站链接/柱状图,不重建章节 DOM(ECharts 实例安全)。
  // 柱状图 >25 条取 Top 25(2.1 全量 43 条,避免高度上限内挤压);已 init 则直接重画,
  // 否则(后台预渲染、图表未挂)走 scheduleAuthChart 延后补挂。
  function setAuthTbVer(ver, defer) {
    var meta = tbMeta(ver);
    authTbVer = meta.ver;
    var ms = D.tbenchByVersion(authTbVer);
    var headers = ["#", "模型", "Agent", "解决率±CI", "发布日期", "Tokens", "成本"];
    var classes = ["", "", "", "num bv bv-tbench", "num", "num", "num"];
    var rowsHtml = buildTbRows(ms);
    var table = document.getElementById("authTBTable");
    var hasRows = table && table.querySelector("tbody tr");
    if (defer && table && !hasRows) authDeferTable("authTBTable", headers, rowsHtml, classes);
    else fillAuthTableNow("authTBTable", headers, rowsHtml, classes);
    var note = document.getElementById("authTBNote");
    if (note) note.innerHTML = tbNoteHtml(meta);
    var link = document.getElementById("authTBLink");
    if (link) link.href = tbVerUrl(meta);
    var sw = document.getElementById("authTbSwitch");
    if (sw) Array.prototype.forEach.call(sw.querySelectorAll("[data-tb-ver]"), function (b) {
      var act = b.getAttribute("data-tb-ver") === authTbVer;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    });
    authTbMs = ms;
    var tbBarEl = document.getElementById("authTBBar");
    if (tbBarEl && ms.length) {
      var shown = ms.slice().sort(function (a, b) { return a.score - b.score; }).slice(-25);
      tbBarEl.style.height = Math.min(760, Math.max(280, shown.length * 30 + 90)) + "px";
      var h3 = document.getElementById("authTBBarTitle");
      if (h3) h3.textContent = "Terminal-Bench " + authTbVer + " 解决率排行(agent×model Top 25)";
      if (authChartDone) paintAuthTbChart();
      else scheduleAuthChart();
    }
  }
  // ----- Agents' Last Exam 版本切换(v1.1 主榜 / v1.0 历史) -----
  // 两版任务集不同,分数不可直接比较;切换只重填表格/来源注/原站链接,不重建章节。
  var authAleVer = "1.1";
  var ALE_VER_META = [
    { ver: "1.1", label: "1.1 主榜", srcKey: "lastexam",
      url: "https://agents-last-exam.org/leaderboard",
      note: "122 个公开任务(55 细分行业 / 13 行业组);官方 API T1 + datalearner v1.1 T2 + llm-stats T3 补缺;每模型取最高分配置;平均得分为 0-100 平均分,完美通过率为整任务全部检查通过的运行占比(datalearner 行仅公布平均得分);Fable 5.2 为 113 题(剔除 9 道降级题),其余 122 题;官方 slug qwen-4 与 datalearner 的 Qwen4-Max 为同一模型(通过率 46.7 / 平均分 74.4 一致),已并为一行" },
    { ver: "1.0", label: "1.0 历史", srcKey: "lastexamV10",
      url: "https://www.datalearner.com/benchmarks/agents-last-exam",
      note: "152 个任务历史榜(厂商官方发布口径);与 v1.1 任务集不同,分数不可直接比较;datalearner 行仅公布平均得分" }
  ];
  function aleMeta(ver) {
    for (var i = 0; i < ALE_VER_META.length; i++) if (ALE_VER_META[i].ver === ver) return ALE_VER_META[i];
    return ALE_VER_META[0];
  }
  function aleVerUrl(meta) {
    var s = D.src[meta.srcKey] || {};
    return s.url || meta.url || "";
  }
  function aleNoteHtml(meta) {
    var s = D.src[meta.srcKey] || {};
    var ms = D.lastExam(meta.ver);
    return '来源:' + esc(aleVerUrl(meta)) + ' · 版本 ' + esc(s.version || meta.ver) +
      ' · 更新 ' + esc(s.updated || "") + ' · ' + meta.note + ' · 共 ' + ms.length + ' 个模型。' +
      esc(s.channelPolicy || "") + '。本榜仅展示,不计入综合分与命中数。';
  }
  function buildAleRows(ms) {
    var mixed = mixedSrc(ms);
    return ms.map(function (m, i) {
      var he = [m.harness, m.effort].filter(Boolean).join(" · ");
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) +
        esc(m.canon.id || m.model) + (mixed ? srcBadge(m.src) : "") + '</td>' +
        '<td>' + (he ? esc(he) : "—") + '</td>' +
        '<td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td>' +
        '<td class="num">' + m.score + '%</td>' +
        '<td class="num">' + (m.pass != null ? m.pass + '%' : "—") + '</td>' +
        '<td class="num">' + esc(m.size || "—") + '</td>' +
        '<td class="num">' + esc(m.context || "—") + '</td></tr>';
    });
  }
  function aleSwitchHtml() {
    return '<div class="tb-ver-switch"><span class="tb-ver-label">版本</span>' +
      '<div class="qc-scope" id="authAleSwitch" role="group" aria-label="Agents\' Last Exam 版本切换">' +
      ALE_VER_META.map(function (t) {
        var act = t.ver === authAleVer;
        return '<button type="button" class="qc-scope-btn' + (act ? " is-active" : "") +
          '" data-ale-ver="' + t.ver + '" aria-pressed="' + act + '">' + t.label + '</button>';
      }).join("") + '</div></div>';
  }
  function setAuthAleVer(ver, defer) {
    var meta = aleMeta(ver);
    authAleVer = meta.ver;
    var ms = D.lastExam(authAleVer);
    var headers = ["#", "模型", "Harness / 档位", "厂商", "平均得分", "完美通过率", "参数量", "上下文"];
    var classes = ["", "", "", "", "num", "num", "num", "num"];
    var rowsHtml = buildAleRows(ms);
    var table = document.getElementById("authLastExamTable");
    var hasRows = table && table.querySelector("tbody tr");
    if (defer && table && !hasRows) authDeferTable("authLastExamTable", headers, rowsHtml, classes);
    else fillAuthTableNow("authLastExamTable", headers, rowsHtml, classes);
    var note = document.getElementById("authALENote");
    if (note) note.innerHTML = aleNoteHtml(meta);
    var link = document.getElementById("authALELink");
    if (link) link.href = aleVerUrl(meta);
    var sw = document.getElementById("authAleSwitch");
    if (sw) Array.prototype.forEach.call(sw.querySelectorAll("[data-ale-ver]"), function (b) {
      var act = b.getAttribute("data-ale-ver") === authAleVer;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    });
  }
  // ----- FrontierCode 版本切换(2.0 主榜 / 1.1 历史) -----
  var authFcVer = "2.0";
  var FC_VER_META = [
    { ver: "2.0", label: "2.0 主榜", srcKey: "frontiercode",
      url: "https://cognition.com/frontiercode", note: "main 132 题;各推理档位最优" },
    { ver: "1.1", label: "1.1 历史", srcKey: "frontiercodeV11",
      url: "https://cognition.com/frontiercode", note: "main 100 题;与 2.0 任务集不同,分数不可直接比较" }
  ];
  function fcMeta(ver) {
    for (var i = 0; i < FC_VER_META.length; i++) if (FC_VER_META[i].ver === ver) return FC_VER_META[i];
    return FC_VER_META[0];
  }
  function fcVerUrl(meta) {
    var s = D.src[meta.srcKey] || {};
    return s.boardUrl || s.officialUrl || s.url || meta.url || "";
  }
  function fcNoteHtml(meta) {
    var s = D.src[meta.srcKey] || {};
    var st = s.stats || {};
    var ms = D.frontiercode(meta.ver);
    return '来源:' + esc(fcVerUrl(meta)) + '(榜单页:' + esc(s.boardUrl || "") + ',Cognition 官方) · 版本 FrontierCode ' +
      esc(s.version || meta.ver) + ' · 更新 ' + esc(s.updated || "") + ' · 共 ' + ms.length +
      ' 个模型(main ' + (st.tasks != null ? st.tasks : "—") + ' 题口径) · ' + meta.note +
      ' · 任务由 20+ 资深开发者制作(每任务投入 40+ 小时),按正确性/测试质量/改动范围/风格/贴合代码库规范评估端到端「可合并性」;' +
      '「标准分」为 main 子集下各推理档位最优,Pass Rate 为原始正确率,harness 为各厂商自家 CLI。本榜仅展示,不计入综合分与命中数(harness 口径不可比)。';
  }
  function buildFcRows(ms) {
    return ms.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.canon.id || m.model) + '</td>' +
        '<td>' + esc(m.harness || "—") + '</td>' +
        (m.effort ? '<td>' + esc(m.effort) + '</td>' : '<td>—</td>') +
        '<td class="num">' + bvSpan("frontiercode", m.score + '%') + '</td>' +
        '<td class="num">' + (m.passRate != null ? m.passRate + '%' : "—") + '</td>' +
        '<td class="num">' + fmtUsd(m.costUsd) + '</td>' +
        '<td class="num">' + (m.tokens != null ? fmtK(m.tokens) : "—") + '</td></tr>';
    });
  }
  function fcSwitchHtml() {
    return '<div class="tb-ver-switch"><span class="tb-ver-label">版本</span>' +
      '<div class="qc-scope" id="authFcSwitch" role="group" aria-label="FrontierCode 版本切换">' +
      FC_VER_META.map(function (t) {
        var act = t.ver === authFcVer;
        return '<button type="button" class="qc-scope-btn' + (act ? " is-active" : "") +
          '" data-fc-ver="' + t.ver + '" aria-pressed="' + act + '">' + t.label + '</button>';
      }).join("") + '</div></div>';
  }
  function setAuthFcVer(ver, defer) {
    var meta = fcMeta(ver);
    authFcVer = meta.ver;
    var ms = D.frontiercode(authFcVer);
    var headers = ["#", "模型", "Harness", "档位", "标准分", "Pass Rate", "成本/任务", "Tokens/任务"];
    var classes = ["", "", "", "", "num bv bv-frontiercode", "num", "num", "num"];
    var rowsHtml = buildFcRows(ms);
    var table = document.getElementById("authFrontiercodeTable");
    var hasRows = table && table.querySelector("tbody tr");
    if (defer && table && !hasRows) authDeferTable("authFrontiercodeTable", headers, rowsHtml, classes);
    else fillAuthTableNow("authFrontiercodeTable", headers, rowsHtml, classes);
    var note = document.getElementById("authFCNote");
    if (note) note.innerHTML = fcNoteHtml(meta);
    var link = document.getElementById("authFCLink");
    if (link) link.href = fcVerUrl(meta);
    var sw = document.getElementById("authFcSwitch");
    if (sw) Array.prototype.forEach.call(sw.querySelectorAll("[data-fc-ver]"), function (b) {
      var act = b.getAttribute("data-fc-ver") === authFcVer;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    });
  }
  function renderAuthority() {
    if (authRendered) {
      if (!authChartDone) scheduleAuthChart();
      scheduleAuthNavSync();
      return;
    }
    var S = D.src;
    var html = "";
    authSecSeq = 0;
    // 0) DeepSWE(主基准,官方实测榜 T1 + datalearner 厂商发布 T2 只补缺;v1.1 每日刷新 + v1.0 历史快照)
    var ds = S.deepswe || {};
    var dsMs = D.deepSwe();
    var dsMixed = mixedSrc(dsMs);
    var dsAuthRows = dsMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.name) + verBadge(m.version) + (dsMixed ? srcBadge(m.src) : "") + '</td>' +
        '<td>' + esc(m.effort || "—") + '</td><td class="num"><span class="bv bv-deepswe">' + m.pass1 + (m.ci != null ? '±' + m.ci : "") + '%</span></td>' +
        '<td class="num">' + (m.cost != null ? '$' + m.cost : "—") + '</td>' +
        '<td class="num">' + (m.outTok != null ? fmtK(m.outTok) : "—") + '</td>' +
        '<td class="num">' + (m.steps != null ? m.steps : "—") + '</td></tr>';
    });
    var dsvc = D.deepSweVersionCounts();
    var v10At = (window.DEEPSWE_V10 && window.DEEPSWE_V10.captured) || "";
    authDsMs = dsMs; // 供 scheduleAuthChart 在首帧后绘制下方双图
    html += authSectionHtml("DeepSWE", "长程软件工程 · 计入总览 · 主基准", ds.url,
      '<div class="chart-row single"><div class="chart-box"><h3>Pass@1 排行</h3><div id="authDsBar" class="chart"></div></div></div>' +
      '<div class="chart-row single"><div class="chart-box"><h3>成本 vs 成绩(气泡=步数)</h3><div id="authDsScatter" class="chart chart-scatter"></div></div></div>' +
      '<div class="table-wrap"><table id="authDeepSweTable" class="data-table"></table></div>',
      (ds.desc ? esc(ds.desc) + ' ' : '') +
      '主渠道:https://deepswe.datacurve.ai/(官方实测榜 T1)· 补充:datalearner(厂商官方发布 T2,只补缺)· Qwen 官方博客/模型卡(T2 厂商发布,仅补缺,effort 未标注·协议不可比·仅供参考) · v1.1 更新 ' + esc(ds.updated || "") +
      (v10At ? ' · v1.0 历史快照(' + esc(v10At) + ')' : '') +
      ' · 共 ' + dsMs.length + ' 个模型(v1.1: ' + dsvc.v11 + ' / v1.0 独有: ' + dsvc.v10 + ')' +
      (ds.stats ? ' · v1.1 ' + ds.stats.tasks + ' 任务 / ' + ds.stats.repos + ' 仓库' : "") + '。' + esc(ds.channelPolicy || "") +
      '。本榜属「榜单基准」组,计入总览综合分(九组等权 ' + W_TXT + ')与命中数。');
    // 1) Terminal-Bench 多版本(主榜/3.0/2.1):合并为单一章节,章节内切换版本查看(默认取当前主榜);
    //    多版本仍合并为一个基准组计入总览,优先以最高版本为代表
    html += authSectionHtml("Terminal-Bench", "终端命令行任务 · 计入总览 · 版本切换", tbVerUrl(tbMeta(authTbVer)),
      tbSwitchHtml() +
      '<div class="chart-box"><h3 id="authTBBarTitle">Terminal-Bench ' + authTbVer + ' 解决率排行(agent×model Top 25)</h3><div id="authTBBar" class="chart"></div></div>' +
      '<div class="table-wrap"><table id="authTBTable" class="data-table"></table></div>',
      tbNoteHtml(tbMeta(authTbVer)));
    // 2) Terminal-Bench-Science 0.1
    var tbs = S.tbscience || {};
    var tbsMs = D.tbScience();
    var tbsMixed = mixedSrc(tbsMs);
    var tbsRows = tbsMs.map(function (m, i) {
      var agentCell = esc(m.agent || "—") +
        (m.effort ? ' <span class="cell-cost">' + esc(m.effort) + '</span>' : "");
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) + (tbsMixed ? srcBadge(m.src) : "") + '</td>' +
        '<td>' + agentCell + '</td>' +
        '<td class="num">' + (m.releaseDate ? esc(m.releaseDate) : "—") + '</td>' +
        '<td class="num">' + m.score + (m.ci != null ? '±' + m.ci + '%' : "%") + '</td>' +
        '<td class="num">' + (m.totalTokens != null ? (m.totalTokens >= 1e9 ? (m.totalTokens / 1e9).toFixed(1) + "B" : (m.totalTokens / 1e6).toFixed(1) + "M") : "—") + '</td>' +
        '<td class="num">' + (m.costUsd != null ? fmtUsd(m.costUsd) : "—") + '</td></tr>';
    });
    html += authSectionHtml("Terminal-Bench-Science 0.1", "科研工作流 · 仅展示", tbs.announcementUrl || tbs.url,
      '<div class="table-wrap"><table id="authTBScienceTable" class="data-table"></table></div>',
      '来源:' + esc(tbs.url || "") + '(官方:' + esc(tbs.announcementUrl || "") + ') · 版本 ' + esc(tbs.version || "") + ' · 更新 ' + esc(tbs.updated || "") +
      ' · 70 个来自真实科研流程的任务(每任务 3 次独立试验),解决率越高越好。' + esc(tbs.channelPolicy || "") +
      '(主源 Harbor Hub 官方榜 T1;explainx 镜像仅作回退;厂商官方发布自测分 T2 与 ART 聚合 T3 仅补官方榜未收录的模型)。本榜仅展示,不计入综合分。');
    // 3) OSWorld 2.0
    var os = S.osworld || {};
    var osMs = D.osworld();
    var osMixed = mixedSrc(osMs);
    var osRows = osMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td' + (m.note ? ' title="' + esc(m.note) + '"' : "") + '>' + vdot(m.canon.vendor) + esc(m.system) + (osMixed ? srcBadge(m.src) : "") + '</td>' +
        '<td class="num">' + m.score + '%</td><td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td>' +
        '<td class="num">' + esc(m.reported || "—") + '</td>' +
        '<td>' + (m.url ? '<a href="' + esc(m.url) + '" target="_blank" rel="noopener">来源 ↗</a>' : "—") + '</td></tr>';
    });
    html += authSectionHtml("OSWorld 2.0", "长时程桌面计算机使用 · 仅展示", os.officialUrl || os.url,
      '<div class="table-wrap"><table id="authOSWorldTable" class="data-table"></table></div>',
      '主渠道:datalearner(厂商官方发布 partial 口径)· 补充:' + esc(os.url || "") + '(官方:' + esc(os.officialUrl || "") + ',系统级条目仅追加) · 更新 ' + esc(os.updated || "") +
      ' · 108 个长时程桌面工作流(人类中位耗时约 1.6 小时),部分得分(检查点达成比例)越高越好;二进制完成率极低,故按部分得分排序。' + esc(os.channelPolicy || "") + '。本榜仅展示,不计入综合分。');
    // 4) Agents' Last Exam(v1.1 主榜 / v1.0 历史,章节内切换;两版任务集不同,分数不可直接比较)
    var ale = S.lastexam || {};
    html += authSectionHtml("Agents' Last Exam", "真实专业工作流 · 仅展示 · 版本切换", ale.officialUrl || ale.url,
      aleSwitchHtml() +
      '<div class="table-wrap"><table id="authLastExamTable" class="data-table"></table></div>',
      aleNoteHtml(aleMeta(authAleVer)));
    // 5) AutomationBench(Zapier 跨应用业务工作流自动化)
    var abz = S.automationbench || {};
    var abzMs = D.automationbench();
    var abzMixed = mixedSrc(abzMs);
    var abzRows = abzMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) + (abzMixed ? srcBadge(m.src) : "") + '</td>' +
        '<td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td><td class="num">' + m.score + '%</td>' +
        '<td class="num">' + esc(m.size || "—") + '</td><td class="num">' + esc(m.context || "—") + '</td></tr>';
    });
    html += authSectionHtml("AutomationBench", "跨应用业务工作流 · 仅展示", abz.officialUrl || abz.url,
      '<div class="table-wrap"><table id="authAutomationBenchTable" class="data-table"></table></div>',
      '主渠道:datalearner(厂商官方发布)· 补充:' + esc(abz.url || "") + '(官方:' + esc(abz.officialUrl || "") +
      ',原始 HTML 只服务端渲染 Top 10、主榜另用私有 held-out 集,故官方页仅作来源链接)· benchlm.ai 镜像 · 更新 ' + esc(abz.updated || "") +
      ' · 600 个公开任务 / 47 个模拟 SaaS 工具 / 6 个业务域(销售/营销/运营/客服/财务/HR):把一条真实运营请求交给智能体,再按最终环境状态做确定性断言(不看回复文本、无 LLM-as-judge);主指标 task_completed_correctly 为严格全通过率,越高越好(分数普遍偏低,主因「宣称完成但环境状态错误」)。口径注:datalearner 转录行中无出处(evidence 缺 sourceUrl)的按最低层级入库 —— 只补缺失模型、不覆盖有出处数据(行级「无出处」徽标),故其与 llm-stats·benchlm 冲突的数值不会压过后者。' + esc(abz.channelPolicy || "") + '。本榜仅展示,不计入综合分。');
    // 6) ARC-AGI-3
    var ar = S.arcagi3 || {};
    var arMs = D.arcagi3();
    var arMixed = mixedSrc(arMs);
    var arRows = arMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) + (arMixed ? srcBadge(m.src) : "") + '</td>' +
        '<td class="num">' + m.score + '%</td><td class="num">' + esc(m.size || "—") + '</td>' +
        '<td class="num">' + esc(m.context || "—") + '</td><td class="num">' + esc(m.cost || "—") + '</td></tr>';
    });
    html += authSectionHtml("ARC-AGI-3", "交互式智能体推理 · 仅展示", ar.officialUrl || ar.url,
      '<div class="table-wrap"><table id="authARCAGI3Table" class="data-table"></table></div>',
      '主渠道:datalearner(厂商官方发布,Standard harness 口径)· 补充:' + esc(ar.url || "") + '(官方:' + esc(ar.officialUrl || "") + ') · 更新 ' + esc(ar.updated || "") +
      ' · 135 个交互式游戏环境,RHAE(相对人类行动效率,人类基线 100%)越高越好。' + esc(ar.channelPolicy || "") + '。本榜仅展示,不计入综合分。');
    // 7) BenchCAD
    var bc = S.benchcad || {};
    var bcData = D.benchcad();
    function bcTable(id, rows, cols, headCls) {
      var body = rows.map(function (m, i) {
        return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) +
          (m.think ? ' <span class="cell-cost">' + esc(m.think) + '</span>' : "") + '</td><td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td>' +
          cols.map(function (c) { return '<td class="num">' + (m[c] != null ? m[c] : "—") + '</td>'; }).join("") + '</tr>';
      });
      // 下方章节表格走懒填表(滚动临近才建 DOM),首屏章节(DeepSWE/TB)仍同步填
      authDeferTable(id, ["#", "模型", "厂商"].concat(cols), body, ["", "", ""].concat(headCls));
    }
    var v2cRows = bcData.vision2code.rows.slice().sort(function (a, b) { return b.total - a.total; });
    var vqaRows = bcData.visionqa.rows.slice().sort(function (a, b) { return b.total - a.total; });
    var cqaRows = bcData.codeqa.rows.slice().sort(function (a, b) { return b.total - a.total; });
    html += authSectionHtml("BenchCAD", "程序化 CAD 生成 · 仅展示", bc.boardUrl || bc.url,
      '<div class="table-wrap"><h4 class="auth-sub">Vision2Code(图像→CadQuery 代码,主指标 total = 64³ 体素 IoU×exec%)</h4>' +
      '<table id="authBCV2CTable" class="data-table"></table></div>' +
      '<div class="table-wrap"><h4 class="auth-sub">Vision QA(渲染图数值几何推理)</h4><table id="authBCVQATable" class="data-table"></table></div>' +
      '<div class="table-wrap"><h4 class="auth-sub">Code QA(CadQuery 源码数值几何推理)</h4><table id="authBCCQATable" class="data-table"></table></div>',
      '来源:' + esc(bc.url || "") + '(榜单:' + esc(bc.boardUrl || "") + ') · 抓取于 ' + esc(bc.updated || "") +
      ' · 17,900 个执行验证的 CadQuery 程序 / 106 类工业零件 / 47 项工程标准(ISO/DIN/EN/ASME/IEC);total 为 0-1 综合分,越高越好。本榜仅展示,不计入综合分。');
    // 8) APEX-1(AI Productivity Index,Mercor)
    var ap = S.apex || {};
    var apMs = D.apex();
    var apRows = apMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) + '</td>' +
        '<td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td>' +
        '<td class="num">' + bvSpan("apex", m.score + '%') + (m.meanErr != null ? '<span class="cell-cost">±' + m.meanErr + '</span>' : "") + '</td>' +
        '<td class="num">' + (m.pass1 != null ? m.pass1 + '%' + (m.pass1Err != null ? '<span class="cell-cost">±' + m.pass1Err + '</span>' : "") : "—") + '</td>' +
        '<td class="num">' + esc(m.effort || "—") + '</td><td class="num">' + (m.n != null ? m.n : "—") + '</td></tr>';
    });
    html += authSectionHtml("APEX-1", "专业工作产出 · 仅展示", ap.officialUrl || ap.url,
      '<div class="table-wrap"><table id="authApexTable" class="data-table"></table></div>',
      '来源:' + esc(ap.url || "") + '(官方:' + esc(ap.officialUrl || "") + ') · 更新 ' + esc(ap.updated || "") +
      ' · APEX-1(AI Productivity Index,Mercor):投行 / 咨询 / 律所 / 全科医生四类真实专业工作,隐藏 held-out 集 400 题(每类 100),每题每模型 8 次,专家 rubric + LM judge 评分;Mean Score = 所有任务通过标准比例的平均(主排序指标),Pass@1 = 单次尝试拿到满分的任务比例;越高越好。本榜仅展示,不计入综合分与命中数。');
    // 9) HLE-Diamond(1000 题子集;2026-11-26 起接替原全量 HLE 的计分位)
    var hl = S.hleDiamond || {};
    var hlMs = D.hleDiamond();
    // 主源 benchlm 为 high reasoning,补充条目档位可能为 max/xhigh/thinking:逐行标注档位,
    // 并在混合渠道时显示来源徽标(否则看不出这行来自哪一路)
    var hlMixed = mixedSrc(hlMs);
    var hlRows = hlMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) +
          (m.effort ? ' <span class="cell-cost">' + esc(m.effort) + '</span>' : "") +
          (hlMixed ? srcBadge(m.src) : "") + '</td>' +
        '<td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td>' +
        '<td class="num">' + bvSpan("hle", fmtHle(m.score)) + '</td>' +
        '<td class="num">' + esc(m.overallScore != null ? m.overallScore : "—") + '</td>' +
        '<td class="num">' + esc(m.context || "—") + '</td></tr>';
    });
    html += authSectionHtml("HLE-Diamond", "无工具 · 计分 · 档位逐行标注", hl.officialUrl || hl.url,
      '<div class="table-wrap"><table id="authHleTable" class="data-table"></table></div>',
      '来源:' + esc(hl.url || "") + ' · 更新 ' + esc(hl.updated || "") +
      ' · Humanity’s Last Exam 的 1000 题精炼子集(500 推理 + 500 知识),无工具;' + esc(hl.variantNote || "") +
      '。⚠ 与原 2500 题全量 HLE 是不同题集、分数不可直接比较(原全量 HLE 表已降为备用文件,前端不再加载)。' +
      (hl.suppNote ? esc(hl.suppNote) + ';' : '') +
      '本榜计入总览综合分与命中数(2026-11-26 起)。');
    // 9.5) GPQA Diamond(研究生级科学问答;2026-11-26 新增,2026-12-02 起退出综合分与总览矩阵,仅本页展示)
    var gq = S.gpqa || {};
    var gqMs = D.gpqaDiamond();
    var gqRows = gqMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) + srcBadge(m.src) + '</td>' +
        '<td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td>' +
        '<td class="num">' + bvSpan("gpqa", fmtHle(m.score)) + '</td>' +
        '<td class="num">' + esc(m.overallScore != null ? m.overallScore : "—") + '</td>' +
        '<td class="num">' + esc(m.context || "—") + '</td></tr>';
    });
    html += authSectionHtml("GPQA Diamond", "研究生级科学问答 · 仅展示", gq.officialUrl || gq.url,
      '<div class="table-wrap"><table id="authGpqaTable" class="data-table"></table></div>',
      '来源:' + esc(gq.url || "") + ' · 更新 ' + esc(gq.updated || "") +
      ' · 物理 / 化学 / 生物研究生级四选一题,专家可答、搜索引擎不可答;score 为原始正确率(%);' +
      '各厂商发布口径的工具使用不统一、源站未逐行标注 harness,故本表不做跨模型工具口径的严格比较。' +
      '本榜计入总览综合分与命中数(2026-11-26 起)。');

    // 9.6) ARC-AGI-2(ARC Prize 抽象与推理 v2,半私有集;2026-11-27 新增)
    // 表内不列 benchlm 的 overallScore:该字段是 benchlm 自家跨榜综合分(同一模型在 HLE /
    // FrontierMath / CritPt 上取值完全相同),不是本榜榜内标准分,且大量为 0,列出来只会误导。
    var ag2 = S.arcAgi2 || {};
    var ag2Ms = D.arcAgi2();
    var ag2Rows = ag2Ms.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) +
          (m.effort ? ' <span class="cell-cost">' + esc(m.effort) + '</span>' : "") + '</td>' +
        '<td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td>' +
        '<td class="num">' + bvSpan("arcagi2", fmtHle(m.score)) + '</td>' +
        '<td class="num">' + esc(m.context || "—") + '</td></tr>';
    });
    html += authSectionHtml("ARC-AGI-2", "抽象模式推理 · 仅展示", ag2.officialUrl || ag2.url,
      '<div class="table-wrap"><table id="authArcAgi2Table" class="data-table"></table></div>',
      '来源:' + esc(ag2.url || "") + '(ARC Prize 官方:' + esc(ag2.officialUrl || "") + ') · 更新 ' + esc(ag2.updated || "") +
      ' · 半私有集 120 个网格变换谜题:只给若干组「输入→输出」示例,模型须自行归纳变换规则再套用到新网格;' +
      '源站按推理档位分行,本表每模型取最优档,模型名后的档位即取得该分数时所用档位。' +
      '⚠ 与 ARC-AGI-1(头部已饱和至 98.5)与 ARC-AGI-3(交互式游戏环境)是不同测试,分数不可直接比较。' +
      '本榜仅展示,不计入综合分与命中数。');
    // 9.7) FrontierMath v2(Epoch AI 私有高难数学,Tiers 1-3;2026-11-27 新增)
    var fmv2 = S.frontierMath || {};
    var fmv2Ms = D.frontierMath();
    var fmv2Rows = fmv2Ms.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) + '</td>' +
        '<td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td>' +
        '<td class="num">' + bvSpan("frontiermath", fmtHle(m.score)) + '</td>' +
        '<td class="num">' + esc(m.context || "—") + '</td></tr>';
    });
    html += authSectionHtml("FrontierMath v2", "私有高难数学 · 仅展示", fmv2.officialUrl || fmv2.url,
      '<div class="table-wrap"><table id="authFrontierMathTable" class="data-table"></table></div>',
      '来源:' + esc(fmv2.url || "") + '(Epoch AI 官方:' + esc(fmv2.officialUrl || "") + ') · 更新 ' + esc(fmv2.updated || "") +
      ' · 285 道私有数学题(Tiers 1-3),难度自奥赛以上到早期研究级,题目不公开以防污染;评测允许模型写 Python 迭代求解,' +
      'score 为私有集通过率(%)。同基准的 Tier 4(41 题极限难度)前六名已达 95-100、头部饱和,单列区分度不足故不收录。' +
      '本榜仅展示,不计入综合分与命中数。');
    // 9.8) CritPt(研究级物理推理,Artificial Analysis 自测;2026-11-27 新增)
    var cp = S.critpt || {};
    var cpMs = D.critpt();
    var cpRows = cpMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) + '</td>' +
        '<td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td>' +
        '<td class="num">' + bvSpan("critpt", fmtHle(m.score)) + '</td>' +
        '<td class="num">' + esc(m.context || "—") + '</td></tr>';
    });
    html += authSectionHtml("CritPt", "研究级物理推理 · 仅展示", cp.url,
      '<div class="table-wrap"><table id="authCritptTable" class="data-table"></table></div>',
      '来源:' + esc(cp.url || "") + '(指标由独立第三方 Artificial Analysis 自建自测、经 benchlm 转录) · 更新 ' + esc(cp.updated || "") +
      ' · 研究级物理题正确率(%),题目面向科研场景而非教科书习题;与厂商自报口径不同,分数整体偏低(榜首约 35 分)。' +
      '源站未逐行标注 harness 与推理档位,故本表不做跨模型工具口径的严格比较。本榜仅展示,不计入综合分与命中数。');

    // 10) NL2Repo-Bench
    var n2 = S.nl2repo || {};
    var n2Ms = D.nl2repo();
    var n2Mixed = mixedSrc(n2Ms);
    var n2Rows = n2Ms.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) + (n2Mixed ? srcBadge(m.src) : "") + '</td>' +
        '<td>' + (m.org ? vname(m.canon.vendor, m.org) : "—") + '</td><td class="num">' + m.score + '%</td>' +
        '<td class="num">' + esc(m.size || "—") + '</td><td class="num">' + esc(m.context || "—") + '</td>' +
        '<td class="num">' + esc(m.cost || "—") + '</td></tr>';
    });
    html += authSectionHtml("NL2Repo-Bench", "长程仓库生成 · 仅展示", n2.officialUrl || n2.url,
      '<div class="table-wrap"><table id="authNl2repoTable" class="data-table"></table></div>',
      '主渠道:官方论文评测表(arxiv)与 datalearner(厂商官方发布)· 补充:llm-stats 聚合表与 benchlm.ai 镜像、Qwen 官方发布(T2,仅补缺) · 更新 ' + esc(n2.updated || "") +
      ' · 给定单一 NL 需求文档从零生成可安装 Python 库(约 103 个任务),test-pass-rate 越高越好;' + esc(n2.channelPolicy || "") +
      ',自 2026-09-19 起不再计入总览综合分与命中数(原权重 9%),本榜仅展示。');
    // 11) ProgramBench
    var pb = S.programbench || {};
    var pbMs = D.programbench();
    var pbMixed = mixedSrc(pbMs);
    var pbRows = pbMs.map(function (m, i) {
      // 显示名用 canon.id:镜像 slug 经别名归一后回显规范名
      return '<tr><td class="rank">' + (m.score != null ? i + 1 : "—") + '</td><td>' + vdot(m.canon.vendor) + esc(m.canon.id || m.model) +
        (m.effort ? ' <span class="cell-cost">' + esc(m.effort) + '</span>' : "") + (pbMixed ? srcBadge(m.src) : "") + '</td>' +
        '<td>' + esc(m.agent || "—") + '</td><td class="num">' + (m.score != null ? bvSpan("programbench", m.score + '%') : "—") + '</td></tr>';
    });
    html += authSectionHtml("ProgramBench", "cleanroom 程序重建 · 仅展示", pb.officialUrl || pb.url,
      '<div class="table-wrap"><table id="authProgrambenchTable" class="data-table"></table></div>',
      '来源:' + esc(pb.url || "") + '(官方:' + esc(pb.officialUrl || "") + ',Meta Superintelligence Labs · Stanford · Harvard)· 补充:官方扩展页 programbench.com/extended/ 与 datalearner Almost 协议(仅补官方榜未收录模型)· 更新 ' + esc(pb.updated || "") +
      ' · 仅给编译后二进制与文档,智能体从零重建 200 个真实开源项目并复现原程序行为(行为级隐藏测试,不联网、禁止反编译);主指标 Almost resolved(单个任务 ≥95% 隐藏行为测试通过即计入,取分任务通过率),越高越好。本榜仅展示,不计入综合分与命中数。');
    // 11b) Code Migration(Vals AI · 跨语言程序重写)
    var cm = S.vals_codemigration || {};
    var cmMs = D.valscodemigration();
    var cmRows = cmMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.canon.id || m.model) + '</td>' +
        '<td class="num">' + bvSpan("valscodemigration", m.accuracy + '%') + '</td>' +
        '<td class="num">' + fmtUsd(m.costPerTest) + '</td>' +
        '<td class="num">' + (m.latencyS != null ? fmtDur(m.latencyS * 1000) : "—") + '</td></tr>';
    });
    html += authSectionHtml("Code Migration", "跨语言程序重写 · 仅展示", cm.officialUrl || cm.url,
      '<div class="table-wrap"><table id="authCodeMigrationTable" class="data-table"></table></div>',
      '来源:' + esc(cm.url || "") + '(Vals AI 官方榜)· 版本 ' + esc(cm.version || "") +
      ' · 更新 ' + esc(cm.updated || "") + ' · 共 ' + cmMs.length + ' 个模型' +
      ' · 40 个真实仓库(30 个 CLI + 10 个 COBOL)跨语言重写,由隐藏测试判定是否保持行为等价;准确率越高越好。源站未公开 harness 字段。本榜仅展示,不计入综合分与命中数。');
    // 11c) Vibe Code Bench v1.1(Vals AI · 从零构建 Web 应用的编码 Agent 实测)
    var vvc = S.vals_vibe_code || {};
    var vvcMs = D.valsVibeCode();
    var vvcRows = vvcMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.canon.id || m.model) + '</td>' +
        '<td class="num">' + bvSpan("valsvibecode", m.accuracy != null ? m.accuracy + '%' : "—") + '</td>' +
        '<td class="num">' + fmtUsd(m.costPerTest) + '</td>' +
        '<td class="num">' + (m.latencyS != null ? fmtDur(m.latencyS * 1000) : "—") + '</td>' +
        '<td>' + esc(m.harness || "—") + '</td></tr>';
    });
    html += authSectionHtml("Vibe Code Bench v1.1", "从零构建 Web 应用 · 仅展示", vvc.officialUrl || vvc.url,
      '<div class="table-wrap"><table id="authValsVibeCodeTable" class="data-table"></table></div>',
      '来源:' + esc(vvc.url || "") + '(Vals AI 官方榜)· 版本 ' + esc(vvc.version || "") +
      ' · 更新 ' + esc(vvc.updated || "") + ' · 共 ' + vvcMs.length + ' 个模型×harness 条目' +
      (vvc.desc ? ' · ' + esc(vvc.desc) : '') +
      ' 逐行标注实测所用 harness(多数为 OpenHands,另有 Claude Code / Codex / Factory 等),跨 harness 分数不可直接比较;准确率越高越好。本榜仅展示,不计入综合分与命中数。');
    // 11d) Vals 系 5 张榜(Vals AI 官方榜 · 金融 / 商业;仅展示,不计入综合分与命中数)
    // 5 张榜同源(www.vals.ai)、同解析器,渲染统一在此循环;新增/下线榜单只需改这张表
    // + app.js 的 DATA_SRC / TAB_DATA.authority + data.js 的取值函数。
    var valsBoards = [
      { key: "vals_index", id: "authValsIndexTable", title: "Vals Index", tag: "金融·编码·法律·税务 GDP 加权 · 仅展示", get: D.valsIndex },
      { key: "vals_finance_agent", id: "authValsFinanceAgentTable", title: "Finance Agent v2.1", tag: "金融分析师任务 · 仅展示", get: D.valsFinanceAgent },
      { key: "vals_finance_index", id: "authValsFinanceIndexTable", title: "Vals Finance Index", tag: "金融各子行业 GDP 加权 · 仅展示", get: D.valsFinanceIndex },
      { key: "vals_emb", id: "authValsEmbTable", title: "Excel Modeling Benchmark v1.1", tag: "Excel 财务建模 · 仅展示", get: D.valsEmb },
      { key: "vals_tax_agent", id: "authValsTaxAgentTable", title: "Tax Agent Bench", tag: "企业税务研究 · 仅展示", get: D.valsTaxAgent }
    ];
    valsBoards.forEach(function (b) {
      var bs = S[b.key] || {};
      var bms = b.get();
      html += authSectionHtml(b.title, b.tag, bs.officialUrl || bs.url,
        '<div class="table-wrap"><table id="' + b.id + '" class="data-table"></table></div>',
        '来源:' + esc(bs.url || "") + '(Vals AI 官方榜)· 版本 ' + esc(bs.version || "") +
        ' · 更新 ' + esc(bs.updated || "") + ' · 共 ' + bms.length + ' 个模型' +
        (bs.desc ? ' · ' + esc(bs.desc) : '') +
        ' 分数为源站 accuracy(%),越高越好;成本为每测试平均成本。本榜仅展示,不计入综合分与命中数。');
    });
    // 11e) Posttrain Bench v1.2(posttrainbench.com · 模型后训练能力 · 仅展示)
    var pt = S.posttrainbench || {};
    var ptMs = D.posttrainBench();
    var ptRankMs = ptMs.filter(function (m) { return !m.baseline; });
    var ptBaseMs = ptMs.filter(function (m) { return m.baseline; });
    var ptRows = ptRankMs.map(function (m, i) {
      var pb = (m.perBase || []).slice(0, 4);
      while (pb.length < 4) pb.push(null);
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.canon.id || m.model) + '</td>' +
        '<td class="num"><b>' + m.score.toFixed(2) + '</b></td>' +
        pb.map(function (v) { return '<td class="num">' + (v != null ? v.toFixed(1) : "—") + '</td>'; }).join("") +
        '</tr>';
    });
    var ptBaseRows = ptBaseMs.map(function (m) {
      var pb = (m.perBase || []).slice(0, 4);
      while (pb.length < 4) pb.push(null);
      return '<tr><td>' + esc(m.model) + '</td><td class="num">' + m.score.toFixed(2) + '</td>' +
        pb.map(function (v) { return '<td class="num">' + (v != null ? v.toFixed(1) : "—") + '</td>'; }).join("") +
        '</tr>';
    });
    html += authSectionHtml("Posttrain Bench " + (pt.version || "v1.2"), "模型后训练能力 · 仅展示", pt.officialUrl || pt.url,
      '<div class="table-wrap"><table id="authPosttrainbenchTable" class="data-table"></table></div>' +
      (ptBaseMs.length ? '<details class="md-details" id="authPosttrainbenchBaseDetails"><summary>人类基线与未后训练基座 <span class="hint">' + ptBaseMs.length + ' 行</span></summary>' +
        '<div class="table-wrap"><table id="authPosttrainbenchBaseTable" class="data-table"></table></div></details>' : ""),
      '来源:' + esc(pt.url || "") + '(官方:' + esc(pt.officialUrl || "") + ') · 版本 ' + esc(pt.version || "") +
      ' · 更新 ' + esc(pt.updated || "") + ' · 共 ' + ptRankMs.length + ' 个 agent' +
      (pt.desc ? ' · ' + esc(pt.desc) : '') +
      ' 本榜仅展示,不计入综合分与命中数。');
    // 11f) FrontierCS 2(frontier-cs.org · CS 研究型任务 · 仅展示)
    var fcs = S.frontiercs || {};
    var fcsMs = D.frontierCS();
    var fcsRows = fcsMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.canon.id || m.model) + '</td>' +
        '<td class="num"><b>' + (m.fci != null ? m.fci.toFixed(1) : "—") + '</b></td>' +
        '<td class="num">' + (m.fciLow != null && m.fciHigh != null ? m.fciLow.toFixed(1) + " – " + m.fciHigh.toFixed(1) : "—") + '</td>' +
        '<td class="num">' + (m.passRate != null ? m.passRate.toFixed(1) + "%" : "—") + '</td>' +
        '<td>' + esc(m.harness || "—") + '</td></tr>';
    });
    html += authSectionHtml("FrontierCS 2", "CS 研究型任务 · 仅展示", fcs.officialUrl || fcs.url,
      '<div class="table-wrap"><table id="authFrontierCSTable" class="data-table"></table></div>',
      '来源:' + esc(fcs.url || "") + '(官方:' + esc(fcs.officialUrl || "") + ') · 更新 ' + esc(fcs.updated || "") +
      ' · 共 ' + fcsMs.length + ' 个模型' + (fcs.desc ? ' · ' + esc(fcs.desc) : '') +
      ' 本榜仅展示,不计入综合分与命中数。');
    // 11g) DesignArena(designarena.ai · 设计作品人工投票 · 仅展示)
    var da = S.designarena || {};
    var daMs = D.designArena();
    var daRows = daMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.canon.id || m.model) + '</td>' +
        '<td class="num"><b>' + (m.elo != null ? m.elo : "—") + '</b></td>' +
        '<td class="num">' + (m.winRate != null ? m.winRate.toFixed(1) + "%" : "—") + '</td>' +
        '<td class="num">' + (m.battles != null ? m.battles.toLocaleString() : "—") + '</td></tr>';
    });
    html += authSectionHtml("DesignArena", "设计作品人工投票 · 仅展示", da.officialUrl || da.url,
      '<div class="table-wrap"><table id="authDesignArenaTable" class="data-table"></table></div>',
      '来源:' + esc(da.url || "") + '(官方:' + esc(da.officialUrl || "") + ') · 共 ' + daMs.length + ' 个模型' +
      (da.desc ? ' · ' + esc(da.desc) : '') +
      ' Elo 越高越好(1200 起),battles 为对战场次。本榜仅展示,不计入综合分与命中数。');
    // 11h) FrontierRSI v1.1(frontier-rsi.org · 模型自我改进 · 仅展示)
    var frsi = S.frontierrsi || {};
    var frsiMs = D.frontierRSI();
    var frsiRows = frsiMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.canon.id || m.model) + '</td>' +
        '<td class="num"><b>' + (m.score != null ? m.score.toFixed(1) + "%" : "—") + '</b></td>' +
        '<td class="num">' + (m.tasks != null ? m.tasks : "—") + '</td>' +
        '<td>' + esc(m.harness || "—") + '</td></tr>';
    });
    html += authSectionHtml("FrontierRSI v1.1", "模型自我改进 · 仅展示", frsi.officialUrl || frsi.url,
      '<div class="table-wrap"><table id="authFrontierRSITable" class="data-table"></table></div>',
      '来源:' + esc(frsi.url || "") + '(官方:' + esc(frsi.officialUrl || "") + ') · 共 ' + frsiMs.length + ' 个模型' +
      (frsi.desc ? ' · ' + esc(frsi.desc) : '') +
      ' 分数为跨任务 reward 均值的百分比,越高越好。本榜仅展示,不计入综合分与命中数。');
    // 12) CursorBench(Cursor 官方 · 编码 Agent 实测)
    var cb = S.cursorbench || {};
    var cbMs = D.cursorbench();
    var cbRows = cbMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.canon.id || m.model) + '</td>' +
        '<td>' + (m.effort ? esc(m.effort) : "—") + '</td><td class="num">' + bvSpan("cursorbench", m.score + '%') + '</td>' +
        '<td class="num">' + fmtUsd(m.costUsd) + '</td>' +
        '<td class="num">' + (m.tokens != null ? fmtK(m.tokens) : "—") + '</td>' +
        '<td class="num">' + (m.steps != null ? m.steps : "—") + '</td></tr>';
    });
    html += authSectionHtml("CursorBench", "编码 Agent 实测 · 仅展示", cb.officialUrl || cb.url,
      '<div class="table-wrap"><table id="authCursorbenchTable" class="data-table"></table></div>' +
      '<details class="md-details" id="authCbDetails"><summary>全部档位明细 <span class="hint" id="cbCfgCount"></span></summary>' +
      '<div class="table-wrap"><table id="authCursorbenchCfgTable" class="data-table"></table></div></details>',
      '来源:' + esc(cb.url || "") + '(官方:' + esc(cb.officialUrl || "") + ',Cursor/Anysphere)· 版本 CursorBench ' + esc(cb.version || "") +
      ' · 更新 ' + esc(cb.updated || "") + ' · 共 ' + cbMs.length + ' 个模型 / ' + (cb.stats ? cb.stats.entries : "—") + ' 条 model×档位配置' +
      ' · 在 Cursor 自家 agent harness 上评测来自真实 Cursor 会话的「模糊、跨文件」任务(编辑/重构/排查/意图理解/长任务管理/设计一致性),agentic grader 判定、允许多种正确答案;' +
      '本表为模型级主榜(每模型取最优档位,与官方散点图同口径),展开可看全部档位明细;成本为按各模型公布单价折算的每任务平均成本。本榜仅展示,不计入综合分与命中数(harness 口径与其他基准不可比)。');
    // 13) FrontierCode(2.0 主榜 / 1.1 历史,章节内切换)
    var fc = S.frontiercode || {};
    html += authSectionHtml("FrontierCode", "生产级代码质量 · 仅展示 · 版本切换", fc.boardUrl || fc.officialUrl || fc.url,
      fcSwitchHtml() +
      '<div class="table-wrap"><table id="authFrontiercodeTable" class="data-table"></table></div>',
      fcNoteHtml(fcMeta(authFcVer)));
    // 14) FrontierSWE v2(Epoch AI 官方 · 超长周期软件工程)
    var fswe = S.frontierswe || {};
    var fsweMs = D.frontierSWE();
    var fsweRows = fsweMs.map(function (m, i) {
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) + '</td>' +
        '<td>' + vname(m.canon.vendor) + '</td>' +
        '<td class="num">' + (m.score != null ? bvSpan("frontierswe", m.score.toFixed(1) + '%') : "—") + '</td>' +
        '<td class="num">' + (m.best != null ? m.best.toFixed(1) + '%' : "—") + '</td>' +
        '<td class="num">' + (m.worst != null ? m.worst.toFixed(1) + '%' : "—") + '</td>' +
        '<td class="num">' + fmtUsd(m.costUsd) +
          (m.costCaveat ? ' <span class="cell-cost" title="' + esc(m.costCaveat) + '">注</span>' : "") + '</td>' +
        '<td class="num">' + (m.durationS != null ? (m.durationS / 3600).toFixed(1) + 'h' : "—") + '</td></tr>';
    });
    var fsweStats = fswe.stats || {};
    html += authSectionHtml("FrontierSWE", "超长周期软件工程 · 仅展示", fswe.officialUrl || fswe.url,
      '<div class="table-wrap"><table id="authFrontierSweTable" class="data-table"></table></div>',
      '来源:' + esc(fswe.url || "") + '(Epoch AI 官方榜;方法学:' + esc(fswe.blogUrl || "") + ') · 版本 FrontierSWE ' + esc(fswe.version || "") +
      ' · 更新 ' + esc(fswe.updated || "") + ' · 共 ' + fsweMs.length + ' 个模型 · ' + (fsweStats.tasks || "—") + ' 个超长周期任务' +
      '(实现 / 性能优化 / 科学计算 / 视觉推理 / AI 研究),每任务 5 次试验、单次最长 20 小时;' +
      '所有模型在基准自带的极简 agent harness「proximus」内以最高推理强度运行。主指标 mean@5 = 每任务五次试验均值再跨任务平均,' +
      'best@5 / worst@5 为五次试验的最好 / 最差;成本与耗时为每任务平均值。官方主表默认仅列每厂商最佳模型,本表展示全部上榜模型;' +
      'Gemini 4 Argon 的缓存命中率因非生产设置明显偏低,成本偏高(行内「注」)。本榜仅展示,不计入综合分与命中数。');
    // 15) AA Coding Agent Index v2.0(Artificial Analysis 独立评测 · 配置级合成分)
    var aac = S.aa_coding_agents || {};
    var aacMs = D.aaCodingAgents();
    var aacRows = aacMs.map(function (m, i) {
      var modelCell = (m.multiModel ? esc(m.model) : esc(m.canon.id || m.model)) +
        (m.effort ? ' <span class="cell-cost">' + esc(m.effort) + '</span>' : "") +
        (m.multiModel ? ' <span class="badge-two" title="多模型组合配置:无法归到单一模型,仅本榜展示">组合</span>' : "");
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + esc(m.agent || "—") + '</td>' +
        '<td>' + vdot(m.vendor) + modelCell + '</td>' +
        '<td>' + vname(m.vendor) + '</td>' +
        '<td class="num">' + bvSpan("aacoding", m.indexScore) + '</td>' +
        '<td class="num">' + bvSpan("aacoding", m.frontiercode) + '</td>' +
        '<td class="num">' + bvSpan("aacoding", m.terminalBench) + '</td>' +
        '<td class="num">' + bvSpan("aacoding", m.sweAtlas) + '</td>' +
        '<td class="num">' + fmtUsd(m.costUsd) + '</td>' +
        '<td class="num">' + (m.wallTimeSec != null ? fmtDur(m.wallTimeSec * 1000) : "—") + '</td>' +
        '<td class="num">' + (m.steps != null ? m.steps : "—") + '</td>' +
        '<td class="num">' + (m.totalTokens != null ? (m.totalTokens >= 1e6 ? (m.totalTokens / 1e6).toFixed(1) + "M" : fmtK(m.totalTokens)) : "—") + '</td></tr>';
    });
    var aacStats = aac.stats || {};
    html += authSectionHtml("AA Coding Agent Index " + (aac.version || "v2.0"), "编码 Agent 综合指数 · 仅展示", aac.officialUrl || aac.url,
      '<div class="table-wrap"><table id="authAaCodingTable" class="data-table"></table></div>',
      '来源:' + esc(aac.url || "") + '(方法学:' + esc(aac.methodUrl || "") + ') · 更新 ' + esc(aac.updated || "") +
      ' · 共 ' + aacMs.length + ' 条配置' + (aacStats.agents != null ? ' / ' + aacStats.agents + ' 个 Agent' : "") +
      ' · Index ' + esc(aac.version || "v2.0") + ' = FrontierCode v1.1(100 题)+ Terminal-Bench 4.0(66 题)+ SWE-Atlas-QnA-AA(124 题)三项等权平均,每项取每题三次尝试的均值;' +
      '榜单粒度为 agent × model × 推理档位,分数同时反映模型能力与 Agent 脚手架;成本/耗时为每任务平均值。本榜仅展示,不计入综合分与命中数。');
    // 16) CAD Arena(原生 CAD 平台零件重建 · 唯一记录「可编辑性」的权威榜;2026-12-07 新增)
    var cadA = S.cad_arena || {};
    var cadAMs = D.cadArena();
    var cadARows = cadAMs.map(function (m, i) {
      var ci = (m.ciLow != null && m.ciHigh != null) ? '<span class="cell-cost">' +
        m.ciLow.toFixed(3) + '–' + m.ciHigh.toFixed(3) + '</span>' : "";
      return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.model) + '</td>' +
        '<td class="num"><b>' + (m.score != null ? m.score.toFixed(3) : "—") + '</b>' + ci + '</td>' +
        '<td class="num">' + (m.geometry != null ? m.geometry.toFixed(3) : "—") + '</td>' +
        '<td class="num">' + (m.editability != null ? m.editability.toFixed(3) : "—") + '</td>' +
        '<td>' + esc(m.harness || "—") + '</td>' +
        '<td class="num">' + fmtUsd(m.costUsd) + '</td>' +
        '<td class="num">' + esc(m.tokens || "—") + '</td>' +
        '<td class="num">' + (m.turns != null ? m.turns : "—") + '</td>' +
        '<td class="num">' + esc(m.scored || "—") + '</td></tr>';
    });
    var cadAStats = cadA.stats || {};
    html += authSectionHtml("CAD Arena", "原生 CAD 零件重建 · 仅展示", cadA.officialUrl || cadA.url,
      '<div class="table-wrap"><table id="authCadArenaTable" class="data-table"></table></div>',
      '来源:' + esc(cadA.url || "") + '(研究报告:' + esc(cadA.reportUrl || "") + ',Normal AI)· 更新 ' + esc(cadA.updated || "") +
      (cadA.sourceUpdated ? '(源站标注 ' + esc(cadA.sourceUpdated) + ')' : "") +
      ' · 共 ' + cadAMs.length + ' 个模型 / ' + (cadAStats.parts || "—") + ' 个机械零件 × 5 个原生 CAD 平台' +
      '(SolidWorks / NX Open / Fusion / Build123d / FeatureScript)' +
      ' · 给一份真实机械零件的工程图纸,要求模型在原生 CAD 平台里把它重建出来,验证器同时评几何正确性与结果的可编辑性,' +
      '总分取两者均值(0-1)。一个 trial = 模型 × 零件 × 平台,无输出的 trial 不计分(见「有效计分」列,如 88 of 90);' +
      '区间为按零件重采样的 95% bootstrap 区间。与同组其它榜的区别:它不只看模型画得像不像,' +
      '还看模型产出的东西在 CAD 里能不能继续编辑 —— 这是图纸交付场景真正卡住的地方。' +
      '本榜仅展示,不计入综合分与命中数。');
    // 渲染 + 图表 + 表格
    var wrap = document.getElementById("authWrap");
    if (wrap) wrap.innerHTML = html;
    var authGroupN = wrap ? groupAuthSections(wrap) : 0;
    renderAuthOutline(authGroupN); // 由已渲染章节生成左侧大纲预览(按类型分组)
    authDeferTable("authDeepSweTable", ["#", "模型", "强度", "Pass@1±CI", "平均成本", "输出tokens", "步数"], dsAuthRows, ["", "", "", "num bv bv-deepswe", "num", "num", "num"]);
    // TB 章节:定位章节容器,给来源注与标题原站链接补 id(authSectionHtml 不支持自定义 id),供版本切换时更新
    var tbTableEl = document.getElementById("authTBTable");
    var tbSec = tbTableEl ? tbTableEl.closest(".auth-block") : null;
    if (tbSec) {
      var tbNoteEl = tbSec.querySelector(".source-note"); if (tbNoteEl) tbNoteEl.id = "authTBNote";
      var tbLinkEl = tbSec.querySelector(".auth-link"); if (tbLinkEl) tbLinkEl.id = "authTBLink";
    }
    setAuthTbVer(authTbVer, true); // 按当前版本填表 + 来源注 + 柱状图(默认 4.0;表格滚动到附近再填)
    // 版本切换(事件委托绑在按钮组容器上;重填不重建 DOM,ECharts 实例安全)
    var tbSw = document.getElementById("authTbSwitch");
    if (tbSw) tbSw.onclick = function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-tb-ver]") : null;
      if (btn) setAuthTbVer(btn.getAttribute("data-tb-ver"));
    };
    // ALE / FrontierCode 版本切换:补来源注与原站链接 id,再按当前版本填表
    var aleTableEl = document.getElementById("authLastExamTable");
    var aleSec = aleTableEl ? aleTableEl.closest(".auth-block") : null;
    if (aleSec) {
      var aleNoteEl = aleSec.querySelector(".source-note"); if (aleNoteEl) aleNoteEl.id = "authALENote";
      var aleLinkEl = aleSec.querySelector(".auth-link"); if (aleLinkEl) aleLinkEl.id = "authALELink";
    }
    setAuthAleVer(authAleVer, true);
    var aleSw = document.getElementById("authAleSwitch");
    if (aleSw) aleSw.onclick = function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-ale-ver]") : null;
      if (btn) setAuthAleVer(btn.getAttribute("data-ale-ver"));
    };
    var fcTableEl = document.getElementById("authFrontiercodeTable");
    var fcSec = fcTableEl ? fcTableEl.closest(".auth-block") : null;
    if (fcSec) {
      var fcNoteEl = fcSec.querySelector(".source-note"); if (fcNoteEl) fcNoteEl.id = "authFCNote";
      var fcLinkEl = fcSec.querySelector(".auth-link"); if (fcLinkEl) fcLinkEl.id = "authFCLink";
    }
    setAuthFcVer(authFcVer, true);
    var fcSw = document.getElementById("authFcSwitch");
    if (fcSw) fcSw.onclick = function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-fc-ver]") : null;
      if (btn) setAuthFcVer(btn.getAttribute("data-fc-ver"));
    };
    // 首屏以下章节表格统一懒填表(见 authDeferTable 注释):进页只构建章节骨架,
    // 滚动临近时才填充,降低每次进页的构建与布局开销;不支持时自动回退为立即填充
    authDeferTable("authTBScienceTable", ["#", "模型", "Agent", "发布日期", "解决率", "Tokens", "成本"], tbsRows, ["", "", "", "num", "num", "num", "num"]);
    authDeferTable("authOSWorldTable", ["#", "系统(模型·配置)", "部分得分", "厂商", "上报时间", "来源"], osRows, ["", "", "num", "", "num", ""]);
    authDeferTable("authAutomationBenchTable", ["#", "模型", "厂商", "得分", "参数量", "上下文"], abzRows, ["", "", "", "num", "num", "num"]);
    authDeferTable("authARCAGI3Table", ["#", "模型", "RHAE", "参数量", "上下文", "API 价格"], arRows, ["", "", "num", "num", "num", "num"]);
    bcTable("authBCV2CTable", v2cRows, ["exec", "IoU-score", "total"], ["num", "num", "num"]);
    bcTable("authBCVQATable", vqaRows, ["l1", "l2", "l3", "l4", "total"], ["num", "num", "num", "num", "num"]);
    bcTable("authBCCQATable", cqaRows, ["l1", "l2", "l3", "l4", "total"], ["num", "num", "num", "num", "num"]);
    authDeferTable("authApexTable", ["#", "模型", "厂商", "Mean Score", "Pass@1", "强度", "样本数"], apRows, ["", "", "", "num bv bv-apex", "num", "num", "num"]);
    authDeferTable("authHleTable", ["#", "模型", "厂商", "HLE-Diamond", "榜内标准分", "上下文"], hlRows, ["", "", "", "num bv bv-hle", "num", "num"]);
    authDeferTable("authGpqaTable", ["#", "模型", "厂商", "GPQA Diamond", "榜内标准分", "上下文"], gqRows, ["", "", "", "num bv bv-gpqa", "num", "num"]);
    authDeferTable("authArcAgi2Table", ["#", "模型", "厂商", "ARC-AGI-2", "上下文"], ag2Rows, ["", "", "", "num bv bv-arcagi2", "num"]);
    authDeferTable("authFrontierMathTable", ["#", "模型", "厂商", "FrontierMath v2", "上下文"], fmv2Rows, ["", "", "", "num bv bv-frontiermath", "num"]);
    authDeferTable("authCritptTable", ["#", "模型", "厂商", "CritPt", "上下文"], cpRows, ["", "", "", "num bv bv-critpt", "num"]);
    authDeferTable("authNl2repoTable", ["#", "模型", "厂商", "Score", "参数量", "上下文", "API 价格"], n2Rows, ["", "", "", "num", "num", "num", "num"]);
    authDeferTable("authProgrambenchTable", ["#", "模型", "Agent", "Almost (≥95%)"], pbRows, ["", "", "", "num bv bv-programbench"]);
    authDeferTable("authCodeMigrationTable", ["#", "模型", "准确率", "成本/测试", "耗时/测试"], cmRows, ["", "", "num bv bv-valscodemigration", "num", "num"]);
    authDeferTable("authValsVibeCodeTable", ["#", "模型", "准确率", "成本/测试", "耗时/测试", "Harness"], vvcRows, ["", "", "num bv bv-valsvibecode", "num", "num", ""]);
    // 11d) Vals 系 5 张榜:统一填充(分数 + 每测试成本 + 每测试耗时)
    valsBoards.forEach(function (b) {
      var bRows = b.get().map(function (m, i) {
        return '<tr><td class="rank">' + (i + 1) + '</td><td>' + vdot(m.canon.vendor) + esc(m.canon.id || m.model) + '</td>' +
          '<td class="num">' + (m.accuracy != null ? m.accuracy + '%' : "—") + '</td>' +
          '<td class="num">' + fmtUsd(m.costPerTest) + '</td>' +
          '<td class="num">' + (m.latencyS != null ? fmtDur(m.latencyS * 1000) : "—") + '</td></tr>';
      });
      authDeferTable(b.id, ["#", "模型", "分数", "成本/测试", "耗时/测试"], bRows, ["", "", "num", "num", "num"]);
    });
    // 11e) Posttrain Bench:主榜懒填;基线与未后训练基座在折叠区,展开时才填
    authDeferTable("authPosttrainbenchTable", ["#", "Agent", "Avg", "Qwen3-1.7B", "Qwen3-4B", "SmolLM3-3B", "Gemma-3-4B"], ptRows, ["", "", "num", "num", "num", "num", "num"]);
    if (ptBaseRows.length) {
      var ptDetails = document.getElementById("authPosttrainbenchBaseDetails");
      if (ptDetails) {
        var ptFilled = false;
        ptDetails.addEventListener("toggle", function () {
          if (!ptDetails.open || ptFilled) return;
          ptFilled = true;
          fillTable("authPosttrainbenchBaseTable", ["基线", "Avg", "Qwen3-1.7B", "Qwen3-4B", "SmolLM3-3B", "Gemma-3-4B"], ptBaseRows, ["", "num", "num", "num", "num", "num"]);
        });
      }
    }
    // 11f) FrontierCS 2:主榜懒填(FCI + 90% 区间 + 通过率)
    authDeferTable("authFrontierCSTable", ["#", "模型", "FCI", "90% 区间", "Pass Rate", "Harness"], fcsRows, ["", "", "num", "num", "num", ""]);
    // 11g) DesignArena:主榜懒填(Elo + 胜率 + 对战场次)
    authDeferTable("authDesignArenaTable", ["#", "模型", "Elo", "胜率", "对战场次"], daRows, ["", "", "num", "num", "num"]);
    // 11h) FrontierRSI:主榜懒填(总分 + 任务数 + Harness)
    authDeferTable("authFrontierRSITable", ["#", "模型", "总分", "任务数", "Harness"], frsiRows, ["", "", "num", "num", ""]);
    authDeferTable("authCursorbenchTable", ["#", "模型", "档位", "CursorBench " + (cb.version || ""), "成本/任务", "Tokens/任务", "步数/任务"], cbRows, ["", "", "", "num bv bv-cursorbench", "num", "num", "num"]);
    // CursorBench 档位明细(52 条 model×档位):折叠区内展示,同样懒填表
    var cbCfgMs = D.cursorbenchConfigs();
    var cbCfgRows = cbCfgMs.map(function (c) {
      return '<tr><td class="rank">' + c.rank + '</td><td>' + vdot(c.canon.vendor) + esc(c.canon.id || c.model) + '</td>' +
        '<td>' + (c.effort ? esc(c.effort) : "—") + '</td><td class="num">' + c.score + '%</td>' +
        '<td class="num">' + fmtUsd(c.costUsd) + '</td>' +
        '<td class="num">' + (c.tokens != null ? fmtK(c.tokens) : "—") + '</td>' +
        '<td class="num">' + (c.steps != null ? c.steps : "—") + '</td></tr>';
    });
    var cbCfgCnt = document.getElementById("cbCfgCount");
    if (cbCfgCnt) cbCfgCnt.textContent = "共 " + cbCfgMs.length + " 条";
    // 档位明细在折叠的 <details> 内:展开时才填表,避免首屏为空建 53 行 DOM
    var cbDetails = document.getElementById("authCbDetails");
    if (cbDetails) {
      var cbCfgFilled = false;
      cbDetails.addEventListener("toggle", function () {
        if (!cbDetails.open || cbCfgFilled) return;
        cbCfgFilled = true;
        fillTable("authCursorbenchCfgTable", ["源站排名", "模型", "档位", "CursorBench " + (cb.version || ""), "成本/任务", "Tokens/任务", "步数/任务"], cbCfgRows, ["", "", "", "num", "num", "num", "num"]);
      });
    }
    authDeferTable("authFrontierSweTable", ["#", "模型", "厂商", "mean@5", "best@5", "worst@5", "成本/任务", "耗时/任务"], fsweRows, ["", "", "", "num bv bv-frontierswe", "num", "num", "num", "num"]);
    authDeferTable("authAaCodingTable", ["#", "Agent", "模型", "厂商", "Index", "FrontierCode", "TB 4.0", "SWE-Atlas", "成本/任务", "耗时/任务", "步数", "Tokens"], aacRows,
      ["", "", "", "", "num bv bv-aacoding", "num bv bv-aacoding", "num bv bv-aacoding", "num bv bv-aacoding", "num", "num", "num", "num"]);
    // 17) CAD Arena:总分 + 几何/可编辑性 + harness + 成本/tokens/轮次/有效计分
    authDeferTable("authCadArenaTable", ["#", "模型", "总分(0-1)±95%", "几何", "可编辑性", "Harness",
      "成本/trial", "Tokens", "轮次", "有效计分"], cadARows, ["", "", "num", "num", "num", "", "num", "num", "num", "num"]);
    var authRefAt = maxRefreshedAt();
    document.getElementById("authDesc").innerHTML = paraHtml(
      "以下权威基准数据按渠道优先级合并:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像,低层级仅补缺不覆盖;AI Release Tracker 聚合页(T3)亦按此只补各基准缺失模型。其中 DeepSWE、Terminal-Bench(4.0/3.0/2.1,单章节内可切换版本查看,默认 4.0)、HLE-Diamond、GPQA Diamond 与 ModelDial 雷达计入总览综合分与命中数" +
      "(TB 优先以最高版本为代表,其中 2.1 为厂商发布/归一化自报分口径;HLE-Diamond 为 1000 题子集、GPQA Diamond 为研究生级科学问答但自 2026-12-02 起不计入综合分、仅本页展示;ModelDial 见独立标签页),其余(APEX-1 / NL2Repo-Bench / ProgramBench / Code Migration / Vibe Code Bench / CursorBench / FrontierCode / FrontierSWE / AA Coding Agent Index / AutomationBench / ARC-AGI-2 / FrontierMath v2 / CritPt / CAD Arena 及 TB-Science/OSWorld/ALE/ARC-AGI-3/BenchCAD)为展示型参考数据;NL2Repo-Bench 自 2026-09-19 起由计入改为仅展示。" +
      "各基准由本站自动抓取合并(计划每 2 小时一次,GitHub 定时任务在高峰期可能延迟),当前快照刷新于 " +
      (authRefAt || "—") + "(北京时间)" +
      (function () { var h = refreshedAgeHours(); return h != null ? ",距今 " + ageLabel(h) : ""; })() +
      ";某基准源站未发布新数据时,数字保持不变。") +
      authStatusNote();
    authRendered = true; // 标记已渲染,后续切页仅复用(不再重建 DOM / 重init 图表)
  }

  // ===== 8) 套餐对比(codingplan.fyi「额度/价格对比」快速对比,按模型分列比价) =====
  // 行数据已在抓取端按综合单价升序排好,这里仅做平台范围过滤(featured=精选平台)与渲染
  function qcCardHtml(g, scope) {
    var rows = g.rows.filter(function (r) { return scope === "all" || r.featured; });
    var multi = g.kind === "multi";
    var body = rows.map(function (r) {
      // 主行:平台(+多模型列附模型名)+ 月价;副行:套餐(+单模型列附 谷/峰 等档位标签)
      var primary = '<b>' + esc(r.platform) + '</b>' +
        (multi ? '<span class="qc-model">' + esc(r.model) + '</span>' : "") +
        '<span class="qc-price">' + esc(r.price) + '</span>';
      var secondary = esc(r.plan) +
        (!multi && r.qualifier ? ' <i class="qc-tier">' + esc(r.qualifier) + '</i>' : "");
      return '<tr><td class="qc-identity"><div class="qc-primary">' + primary + '</div>' +
        '<div class="qc-secondary">' + secondary + '</div></td>' +
        '<td class="qc-metrics"><div class="qc-unit">' + esc(r.unit) + '</div>' +
        '<div class="qc-usage"><span>月用量</span><span>' + esc(r.usage) + '</span></div></td></tr>';
    }).join("");
    return '<article class="qc-card">' +
      '<header><div><h4>' + esc(g.title) + '</h4>' +
      (g.desc ? '<p>' + esc(g.desc) + '</p>' : "") + '</div>' +
      '<span class="qc-count">' + rows.length + ' 条</span></header>' +
      '<div class="qc-table-scroll"><table class="qc-table"><thead><tr><th>' +
      (multi ? "平台 / 模型 / 套餐" : "平台 / 套餐") + '</th><th>综合单价 / 月用量</th></tr></thead>' +
      '<tbody>' + (body || '<tr><td colspan="2" class="qc-empty">当前暂无可比较的套餐。</td></tr>') +
      '</tbody></table></div></article>';
  }
  var QC_CACHE = [
    [0, "0%", "每次都是新问题"], [1, "50%", "聊天为主"],
    [2, "95%", "写代码常见"], [3, "99%", "长时间跑 Agent"]
  ];
  var QC_CACHE_H = [0, 0.5, 0.95, 0.99];
  var QC_USAGE = [
    [0.1, "0.1亿", "偶尔用"], [0.5, "0.5亿", ""], [1, "1亿", ""],
    [5, "5亿", "天天写代码"], [10, "10亿", ""], [30, "30亿", "整天跑 Agent"], [100, "100亿", ""]
  ];
  var QC_FEE = [
    ["0", "不限", ""], ["70", "¥70", ""], ["140", "¥140", ""],
    ["700", "¥700", ""], ["1400", "¥1400", ""]
  ];
  function qcSeg(attr, opts, cur, label) {
    return '<div class="qc-scope" role="group" aria-label="' + esc(label) + '">' +
      opts.map(function (o) {
        var on = String(o[0]) === String(cur);
        return '<button type="button" class="qc-scope-btn' + (on ? " is-active" : "") +
          '" data-' + attr + '="' + esc(o[0]) + '" aria-pressed="' + on + '"' +
          (o[2] ? ' title="' + esc(o[2]) + '"' : "") + '>' + esc(o[1]) + '</button>';
      }).join("") + "</div>";
  }
  // 刻度滑杆:点选刻度(比原生 range 更好点按,也便于显示档位说明)
  function qcSlider(attr, opts, cur) {
    var n = opts.length;
    var idx = 0;
    opts.forEach(function (o, i) { if (String(o[0]) === String(cur)) idx = i; });
    var pct = n > 1 ? idx / (n - 1) * 100 : 0;
    return '<div class="qc-slider" style="--n:' + n + '">' +
      '<div class="qc-slider-track"><span style="width:' + pct + '%"></span></div>' +
      '<div class="qc-slider-stops">' + opts.map(function (o) {
        var on = String(o[0]) === String(cur);
        return '<button type="button" class="qc-stop' + (on ? " is-on" : "") +
          '" data-' + attr + '="' + esc(o[0]) + '" aria-pressed="' + on + '"><i></i><b>' +
          esc(o[1]) + '</b>' + (o[2] ? '<em>' + esc(o[2]) + '</em>' : "") + '</button>';
      }).join("") + '</div></div>';
  }
  function qcFmtQuota(qM) {
    if (qM == null || !isFinite(qM) || qM <= 0) return "—";
    var yi = qM / 100;
    var d = yi < 1 ? 3 : yi < 10 ? 2 : 1;
    return yi.toLocaleString("zh-CN", { maximumFractionDigits: d }) + "亿";
  }
  function qcMoney(v) {
    if (v == null || !isFinite(v)) return "—";
    var d = v < 1 ? 3 : v < 10 ? 2 : 1;
    return "¥" + v.toLocaleString("zh-CN", { maximumFractionDigits: d }) + " / 亿";
  }
  function qcFee(v) {
    if (v == null || !isFinite(v)) return "按量";
    return "¥" + v.toLocaleString("zh-CN", { maximumFractionDigits: 2 }) + " / 月";
  }
  // ¥/亿 = 折算月费 ÷ 当前档位月可用额度(亿);按量行回退源站每百万单价
  function qcUnitYi(plan, row, idx) {
    var q = row && row.q && row.q[idx];
    if (q > 0 && plan.feeCny != null) return plan.feeCny * 100 / q;
    if (row && row.u != null) return row.u * 100;
    return null;
  }
  // 官方 API 混合价(¥/亿):p = [输入, 缓存, 输出] ¥/百万 token
  function qcOfficialYi(row, idx) {
    if (!row || !row.p) return null;
    var h = QC_CACHE_H[idx] || 0.95;
    var perM = row.p[0] * (1 - h - 0.005) + row.p[1] * h + row.p[2] * 0.005;
    return perM > 0 ? perM * 100 : null;
  }
  function qcDiscount(plan, row, idx) {
    var u = qcUnitYi(plan, row, idx);
    var o = qcOfficialYi(row, idx);
    return u != null && o != null && o > 0 ? u / o * 10 : null;
  }
  function qcDiscountText(d) {
    return d == null ? "—" : (d < 1 ? d.toFixed(2) : d.toFixed(1)) + " 折";
  }
  // 模型名归一:忽略大小写、空格、连字符、下划线、点,便于跨源匹配同一模型
  function qcModelKey(name) {
    return String(name || "").toLowerCase().replace(/[\s\-_.]/g, "");
  }
  // 合并 ModelDial 行时忽略厂商前缀:ModelDial 首批记录常写 "Opus 5.5"/"K3.1 Pro",
  // 站内已有行写 "Claude Opus 5.5"/"Kimi K3.1 Pro",不剥前缀会把同一模型补成两行。
  function qcMergeKey(name) {
    return qcModelKey(name).replace(
      /^(anthropic|claude|openai|gpt|google|gemini|zhipu|glm|moonshot|kimi|xiaomi|mimo|minimax|grok|xai|deepseek)/,
      ""
    );
  }
  function qcIsEn() {
    return (document.documentElement.getAttribute("lang") || "").toLowerCase().indexOf("en") === 0;
  }
  function qcPlanName(p) { return qcIsEn() && p.nameEn ? p.nameEn : p.name; }
  function qcPlatformName(p) { return qcIsEn() && p.platformEn ? p.platformEn : p.platform; }
  // 平台筛选:按 platform 名做键(英文站只换显示名),套餐数按去重后的平台统计
  function qcPlatformCounts(plans) {
    var counts = {}, names = {};
    plans.forEach(function (p) {
      if (!p.models || !p.models.length) return;
      counts[p.platform] = (counts[p.platform] || 0) + 1;
      if (!names[p.platform]) names[p.platform] = qcPlatformName(p);
    });
    return { counts: counts, names: names };
  }
  // 热门平台/品牌置顶:名称归一(去空白与分隔符)后按关键词组匹配,组序即热门优先级;
  // 未命中的仍按套餐数从多到少。平台名带套餐后缀(阿里·百炼 Token Plan 等),按关键词归组。
  var QC_HOT_PLATFORMS = [
    ["claude"],
    ["codex", "chatgpt", "openai"],
    ["gemini", "google"],
    ["cursor"],
    ["deepseek"],
    ["kimi"],
    ["智谱", "glm", "zhipu"],
    ["minimax"],
    ["百炼", "bailian"],
    ["方舟", "火山", "bytedance", "volcengine"],
    ["mimo", "小米", "xiaomi"],
    ["opencode"]
  ];
  var QC_HOT_BRANDS = [
    ["claude"],
    ["chatgpt"],
    ["gemini"],
    ["deepseek"],
    ["kimi"],
    ["智谱", "glm", "zhipu"],
    ["minimax"],
    ["通义千问", "qwen"],
    ["mimo", "小米", "xiaomi"],
    ["grok"]
  ];
  function qcHotKey(name) {
    return String(name || "").toLowerCase().replace(/[\s·\-_.()（）]/g, "");
  }
  function qcHotRank(name, table) {
    var k = qcHotKey(name);
    for (var i = 0; i < table.length; i++) {
      for (var j = 0; j < table[i].length; j++) {
        if (k.indexOf(table[i][j]) >= 0) return i;
      }
    }
    return table.length;
  }
  function qcPlatformChips(plans) {
    var pc = qcPlatformCounts(plans);
    state.plansPlatforms = (state.plansPlatforms || []).filter(function (k) { return pc.counts[k]; });
    var sel = state.plansPlatforms;
    var keys = Object.keys(pc.counts).sort(function (a, b) {
      return qcHotRank(pc.names[a], QC_HOT_PLATFORMS) - qcHotRank(pc.names[b], QC_HOT_PLATFORMS) ||
        pc.counts[b] - pc.counts[a] || String(pc.names[a]).localeCompare(String(pc.names[b]), "zh-CN");
    });
    var shown = state.plansPlatformsExpanded ? keys : keys.slice(0, 12);
    var chips = '<button type="button" class="qc-chip' + (sel.length ? "" : " is-on") +
      '" data-qc-platform="all">不限平台</button>' +
      shown.map(function (k) {
        var on = sel.indexOf(k) >= 0;
        return '<button type="button" class="qc-chip' + (on ? " is-on" : "") +
          '" data-qc-platform="' + esc(k) + '" title="' + esc(pc.counts[k]) + ' 个套餐">' +
          esc(pc.names[k]) + '<span>' + pc.counts[k] + '</span></button>';
      }).join("") +
      (keys.length > 12 ? '<button type="button" class="qc-chip qc-chip--more" data-qc-platforms="toggle">' +
        (state.plansPlatformsExpanded ? "收起平台" : "展开全部 " + keys.length + " 个平台") + '</button>' : "");
    return '<div class="qc-filter-row"><span class="qc-filter-label">选平台</span>' +
      '<div class="qc-chips">' + chips + '</div></div>';
  }
  function qcModelName(r) { return qcIsEn() && r.mEn ? r.mEn : r.m; }
  function qcEffectiveSort() {
    var s = state.plansSort;
    return (s === "fee" || s === "quota" || s === "value" || s === "discount") ? s : "fit";
  }
  // 把 ModelDial 的单值月额度换算成 0/50/95/99% 四档:有官方三段价时按同一混合价公式
  // 反推,没有价格时只保留 95% 单值(与 realapi 单值行一致)。
  function qcMdTiers(monthlyM, p) {
    if (!(monthlyM > 0)) return [null, null, null, null];
    if (p && p.length === 3 && p[0] > 0 && p[1] >= 0 && p[2] > 0) {
      var b95 = p[0] * 0.045 + p[1] * 0.95 + p[2] * 0.005;
      if (b95 > 0) {
        return QC_CACHE_H.map(function (h) {
          var b = p[0] * (1 - h - 0.005) + p[1] * h + p[2] * 0.005;
          return b > 0 ? Math.round(monthlyM * b95 / b * 10) / 10 : null;
        });
      }
    }
    return [null, null, monthlyM, null];
  }
  // 模型 → 官方三段价(¥/百万 token):先取套餐行内价格,再取定价快照(含 models.dev 补价)。
  function qcPriceMap(plans) {
    var map = {};
    function add(name, price) {
      if (!price || price.length !== 3) return;
      var k = qcModelKey(name);
      if (k && !map[k]) map[k] = price;
    }
    plans.forEach(function (p) {
      (p.models || []).forEach(function (r) { add(r.m, r.p); });
    });
    var pr = window.PRICING;
    (pr && pr.models || []).forEach(function (m) {
      var price = [m.inputCnyPerM, m.cacheCnyPerM, m.outputCnyPerM];
      add(m.id, price);
      add(m.slug, price);
    });
    return map;
  }
  function qcMdRow(plan, mr, price) {
    var q = qcMdTiers(mr.q && mr.q[2], price);
    var row = {
      m: mr.m,
      mEn: mr.mEn || mr.m,
      t: mr.t || "",
      u: plan.feeCny != null && q[2] > 0 ? Math.round(plan.feeCny * 100 / q[2] * 100) / 100 : null,
      q: q,
      s: "m",
      w: mr.w || "estimate",
      d: mr.d || "",
      a: mr.a != null ? mr.a : null,
      b: mr.b || ""
    };
    if (q[0] == null && q[1] == null && q[3] == null) row.x = 1;
    return row;
  }
  // 把 ModelDial 目录并入「全部套餐」:
  //   - 有 alias 的套餐并入已有套餐,只补该套餐还没有的模型(不覆盖原有档位/额度);
  //   - 无 alias 的套餐作为新套餐追加(ModelDial 新增平台/档位)。
  function qcMergeModeldial(plans, md) {
    var merged = plans.map(function (p) {
      return Object.assign({}, p, {
        models: (p.models || []).map(function (r) {
          return Object.assign({}, r, { q: r.q ? r.q.slice() : r.q });
        })
      });
    });
    if (!md || !md.plans || !md.plans.length) return merged;
    var bySlug = {};
    merged.forEach(function (p) { bySlug[p.slug] = p; });
    var priceMap = qcPriceMap(plans);
    md.plans.forEach(function (mp) {
      var target = mp.alias && bySlug[mp.alias];
      if (target) {
        target.md = 1;
        var have = {};
        target.models.forEach(function (r) { have[qcMergeKey(r.m)] = 1; });
        (mp.models || []).forEach(function (mr) {
          var k = qcMergeKey(mr.m);
          if (!k || have[k]) return;
          have[k] = 1;
          target.models.push(qcMdRow(target, mr, priceMap[qcModelKey(mr.m)]));
        });
        return;
      }
      var added = Object.assign({}, mp, {
        origin: "modeldial",
        md: 1,
        models: (mp.models || []).map(function (mr) {
          return qcMdRow(mp, mr, priceMap[qcModelKey(mr.m)]);
        })
      });
      merged.push(added);
      bySlug[added.slug] = added;
    });
    return merged;
  }
  function qcModelCatalog(plans) {
    var map = {};
    plans.forEach(function (p) {
      var seen = {};
      (p.models || []).forEach(function (r) {
        var k = qcModelKey(r.m);
        if (!k || seen[k]) return;
        seen[k] = 1;
        var e = map[k] || (map[k] = { key: k, names: {}, brand: r.b || "", plans: 0 });
        e.plans++;
        e.names[r.m] = (e.names[r.m] || 0) + 1;
        if (!e.brand) e.brand = r.b || "";
      });
    });
    var out = {};
    Object.keys(map).forEach(function (k) {
      var e = map[k];
      var name = Object.keys(e.names).sort(function (a, b) {
        return e.names[b] - e.names[a] || a.localeCompare(b);
      })[0];
      out[k] = { key: k, name: name, brand: e.brand, plans: e.plans };
    });
    return out;
  }
  // 选中品牌后,在其下方平铺该品牌的模型 chips(可选最多 4 个)
  function qcModelPanel(catalog) {
    if (state.plansBrand === "all") return "";
    var entries = Object.keys(catalog).map(function (k) { return catalog[k]; })
      .filter(function (e) { return e.brand === state.plansBrand; })
      .sort(function (a, b) { return b.plans - a.plans || a.name.localeCompare(b.name, "zh-CN"); });
    if (!entries.length) return "";
    var selected = state.plansModels || [];
    var chips = '<button type="button" class="qc-chip' + (selected.length ? "" : " is-on") +
      '" data-qc-model="">不限模型</button>' +
      entries.map(function (e) {
        var on = selected.indexOf(e.key) >= 0;
        var full = !on && selected.length >= 4;
        return '<button type="button" class="qc-chip qc-model-chip' + (on ? " is-on" : "") +
          '" data-qc-model="' + esc(e.key) + '"' + (full ? " disabled" : "") + '>' +
          esc(e.name) + '<span>' + e.plans + '</span></button>';
      }).join("");
    return '<div class="qc-model-panel"><p class="qc-model-hint"><b>' + esc(state.plansBrand) +
      '</b> <span>的模型 · 数字是能用它的套餐数；可选最多 4 个。</span></p>' +
      '<div class="qc-chips">' + chips + '</div></div>';
  }
  // 当前筛选范围内参与比较的行:选了具体模型只看该模型;否则按品牌;都不限则看全部。
  // 时段:白天优先峰时档、夜间优先谷时档;没有对应档位时回落到无档位行,再回落到全部。
  function qcRelevantRows(plan, idx) {
    var rows = (plan.models || []).filter(function (r) { return r.q && r.q[idx] != null; });
    var models = state.plansModels || [];
    if (models.length) {
      rows = rows.filter(function (r) { return models.indexOf(qcModelKey(r.m)) >= 0; });
    } else if (state.plansBrand !== "all") {
      rows = rows.filter(function (r) { return r.b === state.plansBrand; });
    }
    var night = state.plansTime === "night";
    var timed = rows.filter(function (r) { return night ? /谷/.test(r.t) : /峰/.test(r.t); });
    if (timed.length) return timed;
    var untiered = rows.filter(function (r) { return !r.t; });
    return untiered.length ? untiered : rows;
  }
  // 套餐级汇总:够用看最高额度(任一档位够即可),单价/折扣看最划算的一行
  function qcPlanAgg(plan, rows, idx) {
    var maxQ = 0, unit = null, discount = null;
    rows.forEach(function (r) {
      if (r.q[idx] > maxQ) maxQ = r.q[idx];
      var u = qcUnitYi(plan, r, idx);
      if (u != null && (unit == null || u < unit)) unit = u;
      var d = qcDiscount(plan, r, idx);
      if (d != null && (discount == null || d < discount)) discount = d;
    });
    return { maxQ: maxQ, unit: unit, discount: discount };
  }
  // 行置顶:选了具体模型只置顶这些模型(按选择顺序);仅选品牌时置顶同品牌行
  function qcModelRank(row) {
    var models = state.plansModels || [];
    if (models.length) {
      var mi = models.indexOf(qcModelKey(row.m));
      return mi >= 0 ? mi : 999;
    }
    if (state.plansBrand !== "all") return row.b === state.plansBrand ? 0 : 999;
    return 999;
  }
  function qcSrcBadge(r) {
    var s = "";
    if (r && r.s === "m") {
      var label = r.w === "measured" ? "实测" : "估算";
      s += ' <span class="qc-badge qc-badge--src" title="ModelDial ' + label + '口径' +
        (r.d ? "，数据日期 " + esc(r.d) : "") + '">' + label + '</span>';
    } else if (r && r.s === "r" && r.w === "measured") {
      s += ' <span class="qc-badge qc-badge--src" title="补充源实测/官方口径' +
        (r.d ? "，数据日期 " + esc(r.d) : "") + '">实测</span>';
    }
    if (r && r.x && r.s !== "m") {
      s += ' <span class="qc-badge" title="源站只给出单一额度值，不参与缓存档位换算">单值</span>';
    }
    return s;
  }
  function qcAllHtml(data, catalog, opts) {
    opts = opts || {};
    var plans = opts.plans || data.plans || [];
    var idx = state.plansCache;
    var usage = state.plansUsage;
    var domestic = state.plansRegion === "domestic";
    var maxFee = state.plansMaxFee;
    var platSel = state.plansPlatforms || [];
    var items = [];
    plans.forEach(function (p) {
      if (!p.models || !p.models.length) return;
      if (platSel.length && platSel.indexOf(p.platform) < 0) return;
      if (domestic && !p.dm) return;
      if (maxFee != null && p.feeCny != null && p.feeCny > maxFee) return;
      var rel = qcRelevantRows(p, idx);
      if (!rel.length) return;
      var agg = qcPlanAgg(p, rel, idx);
      items.push({
        plan: p, rel: rel, maxQ: agg.maxQ, unit: agg.unit, discount: agg.discount,
        covers: agg.maxQ >= usage * 100
      });
    });
    if (!items.length) return '<p class="qc-empty">当前筛选下暂无可比较的套餐。</p>';
    var mode = qcEffectiveSort();
    items.sort(function (a, b) {
      if (mode === "fee") {
        return (a.plan.feeCny == null ? Infinity : a.plan.feeCny) -
          (b.plan.feeCny == null ? Infinity : b.plan.feeCny);
      }
      if (mode === "quota") return b.maxQ - a.maxQ;
      if (mode === "value") {
        // 性价比:每 ¥1 能买到的月 Token 最多 ⇔ 每亿单价最低
        return (a.unit == null ? Infinity : a.unit) - (b.unit == null ? Infinity : b.unit) ||
          (a.plan.feeCny == null ? Infinity : a.plan.feeCny) -
          (b.plan.feeCny == null ? Infinity : b.plan.feeCny) || b.maxQ - a.maxQ;
      }
      if (mode === "discount") {
        return (a.discount == null ? Infinity : a.discount) -
          (b.discount == null ? Infinity : b.discount);
      }
      // 推荐:够用且可购买的优先,其次够用但受限,最后不够用;同级按价格
      var fitRank = function (it) {
        if (!it.covers) return 2;
        return it.plan.status === "restricted" ? 1 : 0;
      };
      var ra = fitRank(a), rb = fitRank(b);
      if (ra !== rb) return ra - rb;
      return (a.plan.feeCny == null ? Infinity : a.plan.feeCny) -
        (b.plan.feeCny == null ? Infinity : b.plan.feeCny) || b.maxQ - a.maxQ;
    });

    var cheapest = null, most = null, cheapUnit = null;
    items.forEach(function (it) {
      if (it.plan.status === "restricted") return; // 推荐位只给可直接购买的套餐
      if (it.covers && it.plan.feeCny != null &&
        (!cheapest || it.plan.feeCny < cheapest.plan.feeCny)) cheapest = it;
      if (!most || it.maxQ > most.maxQ) most = it;
      if (it.unit != null && (!cheapUnit || it.unit < cheapUnit.unit)) cheapUnit = it;
    });
    function tile(label, it, value) {
      return '<div class="qc-tile"><span>' + esc(label) + '</span><b>' +
        (it ? '<span>' + esc(qcPlatformName(it.plan)) + '</span> · ' + esc(qcPlanName(it.plan)) : "—") + '</b><em>' +
        (it ? esc(value) : "—") + '</em></div>';
    }

    var body = items.map(function (it) {
      var p = it.plan;
      // 预览优先露出额度够当前用量的行,够用的行里再优先相关档位(品牌/模型/缓存/时段);
      // 当前缓存档无额度的行排最后;同组内选中模型按选择顺序置顶,其余保持源站单价升序。
      var needQ = usage * 100;
      var explicit = (state.plansModels || []).length || state.plansBrand !== "all";
      var rows = (p.models || []).slice();
      function rowRank(r) {
        var qv = r.q && r.q[idx];
        var covers = qv != null && qv >= needQ;
        return (covers ? 0 : qv != null ? 2 : 4) + (it.rel.indexOf(r) >= 0 ? 0 : 1);
      }
      function rowCmp(a, b) {
        return rowRank(a) - rowRank(b) ||
          qcModelRank(a) - qcModelRank(b) ||
          (p.models.indexOf(a) - p.models.indexOf(b));
      }
      rows.sort(rowCmp);
      var expanded = !!state.plansExpanded[p.slug];
      // 选了品牌/具体模型时,折叠态只展示相关档位,不拿其他模型凑数
      var shown = expanded ? rows
        : (explicit ? it.rel.slice().sort(rowCmp) : rows).slice(0, 4);
      var hidden = rows.length - shown.length;
      var badges = (p.status === "restricted" ? '<span class="qc-badge qc-badge--restricted">购买受限</span>' : "") +
        (p.legacy ? '<span class="qc-badge" title="源站标记为旧订阅，可能已停止新购">旧订阅</span>' : "") +
        (p.billing === "payg" ? '<span class="qc-badge">按量</span>' : "") +
        (p.origin === "realapi" ? '<span class="qc-badge qc-badge--src" title="该套餐及其额度来自补充源 realapipricing.com">补充</span>' : "") +
        ((p.md || p.origin === "modeldial") ? '<span class="qc-badge qc-badge--src" title="ModelDial 订阅目录：新平台/档位整包追加；已有套餐只补缺失模型，已有模型保留原缓存档位额度">ModelDial</span>' : "");
      var filtered = (state.plansModels || []).length || state.plansBrand !== "all";
      var countText = filtered ? it.rel.length + " 条相关档位" : rows.length + " 条档位";
      var head = '<tr class="qc-plan-head"><td colspan="5"><div class="qc-plan-main">' +
        '<b class="qc-plan-platform">' + esc(qcPlatformName(p)) + '</b>' +
        '<span class="qc-plan-name">' + esc(qcPlanName(p)) + '</span>' +
        '<span class="qc-plan-fee">' + esc(qcFee(p.feeCny)) + '</span>' + badges +
        '<i class="qc-fit' + (it.covers ? " is-ok" : "") + '" title="当前筛选范围内最高月可用额度 ' +
        esc(qcFmtQuota(it.maxQ)) + '">' +
        (it.covers ? "够每月 " + usage + "亿" : "不够每月 " + usage + "亿") + '</i>' +
        '<span class="qc-plan-count">' + countText + '</span>' +
        '</div></td></tr>';
      var modelRows = shown.map(function (r) {
        return '<tr class="qc-plan-model"><td></td>' +
          '<td><span class="qc-mdl">' + esc(qcModelName(r)) + '</span>' +
          (r.t ? ' <i class="qc-tier">' + esc(r.t) + '</i>' : "") + qcSrcBadge(r) + '</td>' +
          '<td class="num">' + esc(qcMoney(qcUnitYi(p, r, idx))) + '</td>' +
          '<td class="num">' + esc(qcFmtQuota(r.q && r.q[idx])) + '</td>' +
          '<td class="num">' + esc(qcDiscountText(qcDiscount(p, r, idx))) + '</td></tr>';
      }).join("");
      var more = (expanded || hidden > 0)
        ? '<tr class="qc-plan-more"><td colspan="5"><button type="button" class="qc-expand" data-qc-expand="' +
          esc(p.slug) + '">' + (expanded ? "收起" : "展开另外 " + hidden + " 个模型") + '</button></td></tr>'
        : "";
      return '<tbody class="qc-plan-group">' + head + modelRows + more + '</tbody>';
    }).join("");

    var selectedNames = (state.plansModels || []).map(function (k) {
      return catalog[k] ? catalog[k].name : k;
    });
    var joinSep = qcIsEn() ? ", " : "、";
    var platNames = [];
    if (platSel.length) {
      var pn = {};
      plans.forEach(function (p) { if (!pn[p.platform]) pn[p.platform] = qcPlatformName(p); });
      platNames = platSel.map(function (k) { return pn[k] || k; });
    }
    return '<div class="qc-all-meta"><span>共 ' + items.length + ' 个套餐</span> · <span>每月 ' +
      usage + '亿</span> · <span>缓存 ' + QC_CACHE[idx][1] + '</span>' +
      (platNames.length ? ' · <span>' + esc(T("平台")) + ' ' + esc(platNames.join(joinSep)) + '</span>' : "") +
      (state.plansBrand !== "all" ? ' · <span>' + esc(state.plansBrand) + '</span>' : "") +
      (selectedNames.length ? ' · <span>' + esc(selectedNames.join(joinSep)) + '</span>' : "") +
      (maxFee != null ? ' · <span>≤¥' + maxFee.toLocaleString("zh-CN") + '/月</span>' : "") +
      '</div>' +
      '<div class="qc-tiles">' +
      tile("够每月 " + usage + "亿里最便宜", cheapest, cheapest ? qcFee(cheapest.plan.feeCny) : "") +
      tile("能用得最多", most, most ? qcFmtQuota(most.maxQ) : "") +
      tile("每亿单价最低", cheapUnit, cheapUnit ? qcMoney(cheapUnit.unit) : "") +
      '</div>' +
      '<div class="qc-table-scroll"><table class="qc-table qc-all-table"><thead><tr>' +
      '<th>平台 / 套餐 / 月费</th><th>模型 · 档位</th><th class="num">每亿单价</th>' +
      '<th class="num">月可用额度</th><th class="num">官方价折扣</th>' +
      '</tr></thead>' + body + '</table></div>';
  }
  function qcFiltersHtml(data, catalog, plans) {
    var idx = state.plansCache;
    var usage = state.plansUsage;
    plans = plans || data.plans || [];
    // 品牌计数按已选平台收敛:换平台后品牌/模型仍可选,但与平台无交集的会被重置
    var platSel = state.plansPlatforms || [];
    var scoped = platSel.length ? plans.filter(function (p) { return platSel.indexOf(p.platform) >= 0; }) : plans;
    var brandCounts = {};
    scoped.forEach(function (p) {
      var seen = {};
      (p.models || []).forEach(function (r) {
        if (r.b && !seen[r.b]) { seen[r.b] = 1; brandCounts[r.b] = (brandCounts[r.b] || 0) + 1; }
      });
    });
    if (state.plansBrand !== "all" && !brandCounts[state.plansBrand]) state.plansBrand = "all";
    var brands = Object.keys(brandCounts).sort(function (a, b) {
      return qcHotRank(a, QC_HOT_BRANDS) - qcHotRank(b, QC_HOT_BRANDS) ||
        brandCounts[b] - brandCounts[a] || String(a).localeCompare(String(b), "zh-CN");
    });
    if (state.plansBrand !== "all" && !brandCounts[state.plansBrand]) {
      state.plansBrand = "all";
      state.plansModels = [];
    }
    var shownBrands = state.plansBrandsExpanded ? brands : brands.slice(0, 12);
    var chips = '<button type="button" class="qc-chip' + (state.plansBrand === "all" ? " is-on" : "") +
      '" data-qc-brand="all">不限品牌</button>' +
      shownBrands.map(function (b) {
        return '<button type="button" class="qc-chip' + (state.plansBrand === b ? " is-on" : "") +
          '" data-qc-brand="' + esc(b) + '">' + esc(b) + '<span>' + brandCounts[b] + '</span></button>';
      }).join("") +
      (brands.length > 12 ? '<button type="button" class="qc-chip qc-chip--more" data-qc-brands="toggle">' +
        (state.plansBrandsExpanded ? "收起品牌" : "展开全部 " + brands.length + " 个品牌") + '</button>' : "");
    var viewOpts = [["all", "全部套餐"]];
    if (data.groups && data.groups.length) viewOpts.push(["groups", "精选模型"]);
    var sortOpts = [["fit", "推荐"], ["fee", "月费"], ["quota", "能用多少"],
      ["value", "性价比", "按每 ¥1 可用月 Token 排序（每亿单价最低）"], ["discount", "官方价几折"]];
    return '<div class="qc-filters">' +
      '<div class="qc-filter-row qc-filter-view"><span class="qc-filter-label">视图</span>' +
      qcSeg("qc-view", viewOpts, state.plansView, "套餐视图") + '</div>' +
      '<div class="qc-filter-grid">' +
      '<div class="qc-filter-block"><div class="qc-filter-head"><span>每月用量</span><b>' + usage + '亿</b></div>' +
      qcSlider("qc-use", QC_USAGE, usage) + '</div>' +
      '<div class="qc-filter-block"><div class="qc-filter-head"><span>缓存占比</span><b>' +
      QC_CACHE[idx][1] + '</b></div>' + qcSlider("qc-cache", QC_CACHE, idx) + '</div>' +
      '</div>' +
      '<div class="qc-filter-block qc-fee-block"><div class="qc-filter-head"><span>月费上限</span><b>' +
      (state.plansMaxFee == null ? "不限" : "≤¥" + state.plansMaxFee + "/月") + '</b></div>' +
      qcSlider("qc-fee", QC_FEE, state.plansMaxFee == null ? "0" : String(state.plansMaxFee)) + '</div>' +
      qcPlatformChips(plans) +
      '<div class="qc-filter-row"><span class="qc-filter-label">选模型</span><div class="qc-chips">' + chips + '</div></div>' +
      qcModelPanel(catalog) +
      '<div class="qc-filter-row qc-filter-split">' +
      '<div class="qc-filter-inline"><span class="qc-filter-label">在哪买</span>' +
      qcSeg("qc-region", [["domestic", "国内能直接买"], ["global", "全球"]], state.plansRegion, "购买地区") +
      '<em>' + (state.plansRegion === "global" ? "国内能买的加上要海外付款的，全部一起比" : "只显示国内可直接购买的套餐") + '</em></div>' +
      '<div class="qc-filter-inline"><span class="qc-filter-label">什么时候用</span>' +
      qcSeg("qc-time", [["day", "白天为主"], ["night", "主要在夜间用"]], state.plansTime, "使用时段") +
      '<em>' + (state.plansTime === "night" ? "夜间谷时档位优先" : "白天高峰档位优先") + '</em></div>' +
      '</div>' +
      '<div class="qc-filter-row" data-i18n-ctx="plans-sort"><span class="qc-filter-label">排序</span>' +
      qcSeg("qc-sort", sortOpts, qcEffectiveSort(), "套餐排序") +
      '</div>' +
      '</div>';
  }
  function renderPlans() {
    var wrap = document.getElementById("plansWrap");
    if (!wrap) return;
    var data = D.codingplan();
    var share = document.getElementById("plansShare");
    if (share && !share.getAttribute("data-bound")) {
      share.setAttribute("data-bound", "1");
      share.onclick = function () {
        var done = function () {
          share.textContent = "已复制链接";
          setTimeout(function () { share.textContent = "分享此页"; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(location.href).then(done, done);
        } else done();
      };
    }
    document.getElementById("plansDesc").innerHTML = data
      ? (paraHtml(data.desc || "") +
        ((data.siteUpdated || data.refreshedAt) ? "<br>" +
          [(data.siteUpdated ? "源站更新 " + esc(data.siteUpdated) : ""),
            (data.refreshedAt ? "本站抓取 " + esc(data.refreshedAt) : "")]
            .filter(Boolean).join(" · ") : ""))
      : "暂无数据:抓取失败或尚未生成 data/codingplan.js(待下次每日刷新后恢复)。";
    if (!data || (!(data.groups && data.groups.length) && !(data.plans && data.plans.length))) {
      wrap.innerHTML = "";
      document.getElementById("plansNote").innerHTML = "";
      return;
    }
    var hasAll = !!(data.plans && data.plans.length);
    var md = D.modeldialSubs ? D.modeldialSubs() : null;
    if (!hasAll) state.plansView = "groups";
    var vAll = state.plansView !== "groups";
    var mergedPlans = qcMergeModeldial(data.plans || [], md);
    // 平台筛选:剔除已不存在的平台;模型目录与品牌计数都按所选平台收敛
    var platExists = {};
    mergedPlans.forEach(function (p) { platExists[p.platform] = 1; });
    state.plansPlatforms = (state.plansPlatforms || []).filter(function (k) { return platExists[k]; });
    var scopedPlans = state.plansPlatforms.length
      ? mergedPlans.filter(function (p) { return state.plansPlatforms.indexOf(p.platform) >= 0; })
      : mergedPlans;
    var catalog = qcModelCatalog(scopedPlans);
    state.plansModels = (state.plansModels || []).filter(function (k) { return !!catalog[k]; });
    var body;
    if (vAll) {
      body = qcFiltersHtml(data, catalog, mergedPlans) +
        qcAllHtml(data, catalog, { plans: mergedPlans });
    } else {
      var scope = state.plansScope === "all" ? "all" : "featured";
      var scopeBtn = function (value, label) {
        return '<button type="button" class="qc-scope-btn' + (scope === value ? " is-active" : "") +
          '" data-qc-scope="' + value + '" aria-pressed="' + (scope === value) + '">' + label + '</button>';
      };
      var singles = data.groups.filter(function (g) { return g.kind === "single"; });
      var multis = data.groups.filter(function (g) { return g.kind === "multi"; });
      body = '<div class="qc-filters"><div class="qc-filter-row"><span class="qc-filter-label">视图</span>' +
        qcSeg("qc-view", [["all", "全部套餐"], ["groups", "精选模型"]], "groups", "套餐视图") +
        '<span class="qc-filter-label qc-filter-label--push">平台范围</span>' +
        '<div class="qc-scope" role="group" aria-label="对比平台范围">' +
        scopeBtn("featured", "仅显示精选平台") + scopeBtn("all", "显示所有平台") + '</div></div></div>' +
        (data.caliberNote ? '<div class="qc-note">' + esc(data.caliberNote) + '</div>' : "") +
        '<div class="qc-head"><div><h3 class="qc-title">' + esc(data.presetTitle || "快速对比") + '</h3>' +
        (data.presetDesc ? '<p class="qc-desc">' + esc(data.presetDesc) + '</p>' : "") + '</div></div>' +
        '<div class="qc-grid qc-grid--single">' + singles.map(function (g) { return qcCardHtml(g, scope); }).join("") + '</div>' +
        '<div class="qc-grid qc-grid--multi">' + multis.map(function (g) { return qcCardHtml(g, scope); }).join("") + '</div>';
    }
    wrap.innerHTML = body;
    wrap.onclick = function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var viewBtn = t.closest("[data-qc-view]");
      if (viewBtn) { state.plansView = viewBtn.getAttribute("data-qc-view"); renderPlans(); return; }
      var useBtn = t.closest("[data-qc-use]");
      if (useBtn) { state.plansUsage = Number(useBtn.getAttribute("data-qc-use")); renderPlans(); return; }
      var cacheBtn = t.closest("[data-qc-cache]");
      if (cacheBtn) { state.plansCache = Number(cacheBtn.getAttribute("data-qc-cache")) || 0; renderPlans(); return; }
      var platBtn = t.closest("[data-qc-platform]");
      if (platBtn) {
        var pv = platBtn.getAttribute("data-qc-platform");
        if (pv === "all") {
          state.plansPlatforms = [];
        } else {
          var pi = state.plansPlatforms.indexOf(pv);
          if (pi >= 0) state.plansPlatforms.splice(pi, 1);
          else state.plansPlatforms.push(pv);
        }
        renderPlans(); return;
      }
      if (t.closest("[data-qc-platforms]")) { state.plansPlatformsExpanded = !state.plansPlatformsExpanded; renderPlans(); return; }
      var brandBtn = t.closest("[data-qc-brand]");
      if (brandBtn) {
        state.plansBrand = brandBtn.getAttribute("data-qc-brand");
        state.plansModels = []; // 换品牌时清空具体模型
        renderPlans(); return;
      }
      var modelBtn = t.closest("[data-qc-model]");
      if (modelBtn) {
        var key = modelBtn.getAttribute("data-qc-model");
        if (!key) state.plansModels = [];
        else {
          var mi = state.plansModels.indexOf(key);
          if (mi >= 0) state.plansModels.splice(mi, 1);
          else if (state.plansModels.length < 4) state.plansModels.push(key);
        }
        renderPlans(); return;
      }
      var feeBtn = t.closest("[data-qc-fee]");
      if (feeBtn) {
        var fv = Number(feeBtn.getAttribute("data-qc-fee"));
        state.plansMaxFee = fv > 0 ? fv : null;
        renderPlans(); return;
      }
      if (t.closest("[data-qc-brands]")) { state.plansBrandsExpanded = !state.plansBrandsExpanded; renderPlans(); return; }
      var regionBtn = t.closest("[data-qc-region]");
      if (regionBtn) { state.plansRegion = regionBtn.getAttribute("data-qc-region"); renderPlans(); return; }
      var timeBtn = t.closest("[data-qc-time]");
      if (timeBtn) { state.plansTime = timeBtn.getAttribute("data-qc-time"); renderPlans(); return; }
      var sortBtn = t.closest("[data-qc-sort]");
      if (sortBtn) { state.plansSort = sortBtn.getAttribute("data-qc-sort"); renderPlans(); return; }
      var expBtn = t.closest("[data-qc-expand]");
      if (expBtn) {
        var slug = expBtn.getAttribute("data-qc-expand");
        if (state.plansExpanded[slug]) delete state.plansExpanded[slug]; else state.plansExpanded[slug] = 1;
        renderPlans(); return;
      }
      var scopeBtnEl = t.closest("[data-qc-scope]");
      if (scopeBtnEl) { state.plansScope = scopeBtnEl.getAttribute("data-qc-scope"); renderPlans(); }
    };
    var src1 = data.sources && data.sources[0];
    var src2 = data.sources && data.sources[1];
    document.getElementById("plansNote").innerHTML =
      '<div class="note-line"><b>来源</b>' +
      '<a href="' + esc((src1 && src1.url) || data.officialUrl || "") + '" target="_blank" rel="noopener">codingplan.fyi ↗</a>' +
      (src2 ? ' · 额度补充 <a href="' + esc(src2.url) + '" target="_blank" rel="noopener">realapipricing.com ↗</a>(' + esc(src2.license || "MIT") + ')' : "") +
      (md ? ' · ModelDial <a href="' + esc(md.pageUrl || md.url) + '" target="_blank" rel="noopener">订阅额度 ↗</a>' : "") +
      '</div>' +
      '<div class="note-line"><b>更新</b>源站 ' + esc(data.siteUpdated || "—") + ' · 本站抓取 ' + esc(data.refreshedAt || data.updated || "—") + ' · 美元按汇率 ' + esc(data.usdToCnyRate) + ' 折算人民币' +
      (md ? ' · ModelDial 源站 ' + esc(md.sourceUpdated || "—") : "") + '</div>' +
      '<div class="note-line"><b>口径</b>月可用额度按 0% / 50% / 95% / 99% 缓存占比换算(输出固定 0.5%);只有单一额度的套餐只在 95% 档显示;「每月用量」只用于判断是否够用与推荐排序,不改变显示的额度;官方价折扣 = 套餐每亿单价 ÷ 同模型官方 API 每亿价,越低越划算。</div>' +
      (md ? '<div class="note-line"><b>ModelDial</b>订阅额度已并入「全部套餐」:' +
        esc(md.stats ? md.stats.aliasedPlans : "—") + ' 个档位并入已有套餐(只补缺失模型,不覆盖原有缓存档位),' +
        esc(md.stats ? md.stats.appendedPlans : "—") + ' 个新平台/档位作为套餐追加;月额度为源站月均可用 Token,周套餐按 52/12 折算,无官方三段价的单值行只在 95% 档显示;行内「实测/估算」沿用源站口径;性价比 = 每 ¥1 可买到的月可用 Token 最多。</div>' : "") +
      '<div class="note-line"><b>说明</b>折叠预览优先露出额度够所选用量的模型，够用的行里再优先当前缓存/时段的峰谷档位；选中品牌或具体模型后，折叠预览只展示相关档位，所选模型的档位行置顶；套餐是否够用按所选模型在当前缓存与所选时段下的最高额度判断；「实测」为补充源实测/官方口径，「单值」为源站只给单一额度、不参与档位换算；已下架套餐不展示，受限套餐标「购买受限」。</div>';
  }

  // ===== 9) 更新日志(10 个 Agent 工具的官方 changelog;非分数数据,不参与综合分) =====
  // 抓取端存全量条目;D.changelog(days) 固定取每个工具最近 2 条,并按窗口给每条标 outOfWindow。
  // 本页只做目录 + 卡片渲染。
  // 正文一律完整输出到 DOM(需求要求"保留全部更新日志"),仅在超长(>900 字)时默认折叠,
  // 折叠只是视觉收起、不删任何字,点「展开全文」即可看全。
  // data/changelog.js 含 10 个工具的全量历史(实测约 3.4MB),不进首屏脚本清单:
  // 首次切到本页时才注入,避免每个访客都为低频页面付一次大文件下载与解析。
  var CL_DATA_SRC = SITE_BASE + "data/changelog-lite.js?v=20261125a";
  var CL_MONTHLY_SRC = SITE_BASE + "data/changelog-monthly.js?v=20261118b";
  var clLoadState = "idle"; // idle -> loading -> ready | failed
  // 重试时附加的缓存戳:一次失败就把这个会话永久钉在「加载失败」上(见下方 onerror 注释),
  // 换戳重注入即可原地恢复,不必刷整页。
  var clRetryStamp = "";
  // 月度汇总独立懒加载与独立失败态:工具视图的 4MB 文件与它互不牵连
  var clMonthlyState = "idle";
  var clMonthlyRetryStamp = "";
  var clMonthlyData = null;
  var CL_FOLD_CHARS = 900;
  function clStatusBadge(t) {
    if (t.status === "stale") {
      return '<span class="cl-badge cl-badge--stale" title="本轮抓取失败,以下为上一次成功抓到的条目">' +
        '数据滞后' + (t.lastOkAt ? ' · ' + esc(t.lastOkAt) : '') + '</span>';
    }
    if (t.status === "empty") return '<span class="cl-badge cl-badge--error">抓取失败</span>';
    return "";
  }
  function clCardHtml(t, e) {
    var body = e.body || "";
    var long = body.length > CL_FOLD_CHARS;
    // 免费翻译额度按天分批补,页面渲染的条目(每工具最近 2 条)仍可能有尚未译出的。
    // 这种情况标出来,免得读者以为页面把英文更新漏掉了。
    var orig = (body || e.title) && !/[\u4e00-\u9fff]/.test(body + (e.title || ""));
    // 标题与版本号只差一个 v 前缀时(GitHub Atom 的 release 名常就等于 tag)不重复显示
    var showTitle = !!(e.version && e.title) &&
      String(e.title).replace(/^v/i, "") !== String(e.version).replace(/^v/i, "");
    return '<article class="cl-card">' +
      '<header class="cl-card-head">' +
        '<span class="cl-ver">' + esc(e.version ? "v" + e.version : e.title) + '</span>' +
        (showTitle ? '<span class="cl-title">' + esc(e.title) + '</span>' : "") +
        (orig ? '<span class="cl-badge cl-badge--orig" title="该条尚未译出(免费翻译额度按天分批补),此处为源站原文">原文</span>' : "") +
        (e.outOfWindow ? '<span class="cl-badge cl-badge--window" title="该条早于所选时间窗口,不算新;仍保留展示">超出窗口</span>' : "") +
        '<span class="cl-date"' + (e.dateRaw ? ' title="源站原文:' + esc(e.dateRaw) + '"' : "") + '>' + esc((e.date || "").slice(5)) + '</span>' +
      '</header>' +
      (e.tags && e.tags.length ? '<div class="cl-tags">' + e.tags.map(function (g) {
        return '<span class="cl-tag">' + esc(g) + '</span>';
      }).join("") + '</div>' : "") +
      (body ? '<div class="cl-body' + (long ? " is-clamped" : "") + '">' + esc(body) + '</div>' : "") +
      (long ? '<button type="button" class="cl-fold" data-cl-fold aria-expanded="false">展开全文(' +
        body.length + ' 字)</button>' : "") +
      '<footer class="cl-card-foot"><a class="cl-src" href="' + esc(safeUrl(e.url, t.changelogUrl)) +
        '" target="_blank" rel="noopener">查看源站 ↗</a></footer>' +
      '</article>';
  }

  // 更新日志页的视图切换与目录标题。按钮是静态骨架,选中态与目录标题在每次渲染时同步。
  function clViewBtnsHtml() {
    return [["tools", "按工具"], ["monthly", "按月汇总"]].map(function (v) {
      var on = state.clView === v[0];
      return '<button type="button" class="qc-scope-btn' + (on ? " is-active" : "") +
        '" data-cl-view="' + v[0] + '" aria-pressed="' + on + '">' + v[1] + '</button>';
    }).join("");
  }
  function renderClChrome() {
    var vb = document.getElementById("clViewBtns");
    if (vb) vb.innerHTML = clViewBtnsHtml();
    var range = document.getElementById("clRangeBtns");
    if (range) range.style.display = state.clView === "monthly" ? "none" : "";
    var title = document.getElementById("clOutlineTitle");
    if (title) title.textContent = state.clView === "monthly" ? "月份" : "工具";
  }
  function renderChangelog() {
    renderClChrome();
    if (state.clView === "monthly") renderClMonthly();
    else renderClTools();
  }

  // 按工具视图:每个工具最近 2 条更新(原逻辑,保留完整正文与折叠)
  function renderClTools() {
    var wrap = document.getElementById("clWrap");
    if (!wrap) return;
    var data = D.changelog(state.changelogDays);
    var descEl = document.getElementById("clDesc");
    if (!data) {
      // 首次进入:注入数据脚本,加载完成再渲染(失败只试一次,不反复重试)
      if (clLoadState === "idle") {
        clLoadState = "loading";
        var s = document.createElement("script");
        s.src = CL_DATA_SRC + clRetryStamp;
        s.onload = function () { clLoadState = "ready"; renderChangelog(); };
        s.onerror = function () { clLoadState = "failed"; renderChangelog(); };
        document.head.appendChild(s);
        wrap.innerHTML = '<div class="cl-empty-page">正在加载更新日志数据…</div>';
        return;
      }
      if (descEl) {
        descEl.textContent = clLoadState === "failed"
          ? "更新日志数据加载失败(网络或 data/changelog-lite.js 缺失),重试本页或等待下次每日刷新。"
          : "暂无数据:抓取失败或尚未生成 data/changelog-lite.js(待下次每日刷新后恢复)。";
      }
      wrap.innerHTML = '<div class="cl-empty-page">' + esc(descEl ? descEl.textContent : "暂无更新日志数据。") +
        ' <button type="button" class="qc-scope-btn" data-cl-retry>重新加载数据</button></div>';
      var out0 = document.getElementById("clOutlineList");
      if (out0) out0.innerHTML = "";
      var cnt0 = document.getElementById("clOutlineCount");
      if (cnt0) cnt0.textContent = "";
      return;
    }
    // 生效窗口取 state.changelogDays(点按钮即改它再重渲染);
    // D.changelog() 只在收到 null 时才回落到数据文件的 uiWindowDays,这里始终传数字,
    // 若改读 data.uiWindowDays 会让按钮选中态与提示文案停在默认值上。
    var days = state.changelogDays;
    var badCount = data.tools.filter(function (t) { return t.status !== "ok"; }).length;
    // 条数固定为每工具 2 条,窗口不再影响「有没有卡片」,只决定哪些条目算新 ——
    // 故此处按 inWindow(最近一条在窗口内)统计,而非「有卡片的工具数」。
    var inWindowTools = data.tools.filter(function (t) { return t.inWindow; }).length;
    if (descEl) {
      descEl.innerHTML = esc(data.desc || "") + "<br>" +
        [ "更新于 " + esc(data.updated || ""),
          data.refreshedAt ? "本站抓取 " + esc(data.refreshedAt) + "(北京时间)" : "",
          inWindowTools + " / " + data.tools.length + " 个工具在窗口内有新版本" ]
        .filter(Boolean).join(" · ");
    }
    // 时间范围切换:决定「这条更新算不算新」—— 条数固定(每工具最近 2 条),
    // 超出范围的条目不隐藏,只加「超出窗口」徽标
    var btns = document.getElementById("clRangeBtns");
    if (btns) {
      btns.innerHTML = [[14, "近 14 天"], [30, "近 30 天"], [0, "全部"]].map(function (o) {
        var on = days === o[0];
        return '<button type="button" class="qc-scope-btn' + (on ? " is-active" : "") +
          '" data-cl-days="' + o[0] + '" aria-pressed="' + on + '">' + o[1] + '</button>';
      }).join("");
    }
    var hint = document.getElementById("clHint");
    if (hint) {
      hint.textContent = "每个工具显示最近 2 条更新 · 每 2 小时刷新" +
        (days > 0 ? " · 早于最近 " + days + " 天的条目标注「超出窗口」" : " · 当前不限时间") +
        (badCount ? " · 异常源 " + badCount + " 个(沿用上次数据并标注)" : "");
    }
    var cnt = document.getElementById("clOutlineCount");
    if (cnt) cnt.textContent = data.tools.length + " 个工具";
    // 左目录:每个工具一行(名称 + 最近一次更新日期 + 滞后标记),点击跳到该工具区块
    var out = document.getElementById("clOutlineList");
    if (out) {
      out.innerHTML = data.tools.map(function (t) {
        return '<a class="auth-outline-item" data-cl-target="cl-tool-' + esc(t.id) + '" href="#cl-tool-' + esc(t.id) + '" title="' +
          esc(t.name + "(" + t.vendor + ")· 最近一次更新 " + (t.latestDate || "—")) + '">' +
          '<span class="cl-ol-name' + (t.status !== "ok" ? " is-stale" : "") + '">' + esc(t.name) + '</span>' +
          '<span class="auth-outline-count">' + (t.entries.length ? esc(t.latestDate.slice(5)) : "—") + '</span></a>';
      }).join("");
    }
    // 右主体:每工具一个区块,只渲染最近 2 条更新(数据文件仍存全量历史)
    wrap.innerHTML = data.tools.map(function (t) {
      var cards = t.entries.map(function (e) { return clCardHtml(t, e); }).join("");
      var emptyLine = "";
      if (!t.entries.length) {
        emptyLine = '<p class="cl-empty">' +
          (t.status !== "ok" ? "抓取失败:" + esc(t.error || "未知原因") + "。" : "暂无可用更新条目。") +
          ' <a class="cl-src" href="' + esc(t.changelogUrl) + '" target="_blank" rel="noopener">查看源站 ↗</a></p>';
      }
      return '<section class="cl-tool" id="cl-tool-' + esc(t.id) + '">' +
        '<header class="cl-tool-head">' +
          '<h3 class="cl-tool-name">' + esc(t.name) + '</h3>' +
          '<span class="cl-tool-vendor">' + esc(t.vendor) + '</span>' +
          clStatusBadge(t) +
          '<span class="cl-tool-count">' + (t.total > t.entries.length
            ? "全量 " + t.total + " 条 · 显示最近 " + t.entries.length + " 条"
            : (t.entries.length ? t.entries.length + " 条更新" : "暂无更新记录")) + '</span>' +
          '<a class="cl-src cl-tool-src" href="' + esc(t.changelogUrl) + '" target="_blank" rel="noopener">更新日志源站 ↗</a>' +
        '</header>' +
        '<div class="cl-entries">' + cards + emptyLine + '</div>' +
        '</section>';
    }).join("");
  }

  // 一条新增功能:中文译文(缺失则源文本 + 「原文」徽标)+ 描述后的 Agent 标签 + 版本 + 日期 + 源站链接
  function clFeatHtml(item, fallbackUrl, tags) {
    var zh = (clMonthlyData && clMonthlyData.zh) || {};
    var text = D.clFeatText(item, zh);
    var orig = !zh[item.key] && !/[\u4e00-\u9fff]/.test(item.text || "");
    var tagHtml = "";
    if (tags && tags.length) {
      tagHtml = '<span class="cl-feat-tags">' + tags.map(function (t) {
        return '<span class="cl-feat-tag">' + esc(t.name) + '</span>';
      }).join("") + "</span>";
    }
    var meta = [];
    if (item.version) meta.push("v" + esc(item.version));
    if (item.date) meta.push(esc(item.date.slice(5)));
    meta.push('<a class="cl-feat-src" href="' + esc(safeUrl(item.url, fallbackUrl)) +
      '" target="_blank" rel="noopener">源 ↗</a>');
    return '<li class="cl-feat">' +
      '<span class="cl-feat-text">' + esc(text) + (tagHtml ? " " + tagHtml : "") +
        (orig ? ' <span class="cl-feat-badge" title="该条尚未译出,此处为源站原文">原文</span>' : "") +
      '</span>' +
      '<span class="cl-feat-meta">' + meta.join(" · ") + '</span>' +
      '</li>';
  }

  // ===== 月度汇总的「精选」口径 =====
  // 用户口径:每个 Agent 每个月最多 3 条,且只从「功能」里选,修复 / 优化 / 体验类不进精选。
  // 月内按 Agent 分组、每组精选:
  //   1) 先剔除修复、优化、调整、体验类条目(见 clIsFeature);
  //   2) 再按发布日期从新到旧,每个版本只取 1 条;
  //   3) 同一版本内优先「影响面」词,其次正文更长;
  //   4) 版本不足 3 个时,用同一口径的剩余功能条目补齐到 3 条。
  // 精选只改展示:数据文件仍是全量,每组「展开全部」可看原样,左目录的月份计数也不变。
  var CL_PICK_MAX = 3;
  var CL_PICK_KEYS = /(model|模型|agent|智能体|subagent|子智能体|mcp|plugin|插件|skill|技能|cli|ide|terminal|终端|sandbox|沙箱|permission|权限|team|团队|协作|enterprise|企业|voice|语音|image|图像|multimodal|多模态|review|审查|workflow|工作流|context|上下文|memory|记忆|browser|浏览器|automation|自动化|plan mode|plan模式|deploy|部署|hook|钩子)/i;

  // 「功能」判定:标题以修复 / 优化 / 调整等动词开头的、或正文本身就是修 bug / 性能 / 体验的条目排除。
  // 不在句中排除「优化」等词 —— 很多功能条目会写「新增 X,并优化 Y」,那仍然是功能。
  var CL_NONFEATURE_HEAD = /^(修复|修正|优化|改进|改善|调整|回退|回滚|移除|删除|废弃|解决|完善|打磨|重构|文案|文档|体验)/;
  var CL_NONFEATURE_TEXT = /(修复了|问题修复|偶现修复|bug ?(?:fix|修复)|崩溃|闪退|白屏|卡死|异常退出|内存占用过高|性能优化|体验优化|交互优化|稳定性优化|加载速度|启动速度)/i;
  function clIsFeature(it, zh) {
    var text = D.clFeatText(it, zh || {}) || "";
    return !CL_NONFEATURE_HEAD.test(text) && !CL_NONFEATURE_TEXT.test(text);
  }

  // 影响面打分:命中关键词算一档,正文更长算细档(同一版本内用来挑"最值得看"的那一条)
  function clPickScore(it, zh) {
    var text = D.clFeatText(it, zh || {}) || "";
    return (CL_PICK_KEYS.test(text) ? 10000 : 0) + Math.min(text.length, 1999);
  }
  // 一组条目里挑精选:先剔除修复/优化/体验类,再一个版本一条(新→旧),不足上限用次优功能条目补齐
  function clPickItems(items, zh) {
    var list = (items || []).filter(function (it) { return clIsFeature(it, zh); });
    if (list.length <= CL_PICK_MAX) return list;
    // 稳定排序:日期新→旧,同日保留数据原顺序
    list = list.map(function (it, i) { return { it: it, i: i }; }).sort(function (a, b) {
      if (a.it.date !== b.it.date) return a.it.date < b.it.date ? 1 : -1;
      return a.i - b.i;
    });
    // 按版本分组(组的顺序＝首次出现的日期序,即新→旧)
    var order = [], byVer = {};
    list.forEach(function (x) {
      var v = x.it.version || "";
      if (!byVer[v]) { byVer[v] = []; order.push(v); }
      byVer[v].push(x);
    });
    // 版本内按影响面挑代表项
    order.forEach(function (v) {
      byVer[v].sort(function (a, b) {
        var d = clPickScore(b.it, zh) - clPickScore(a.it, zh);
        return d || a.i - b.i;
      });
    });
    var picked = order.map(function (v) { return byVer[v][0].it; });
    if (picked.length >= CL_PICK_MAX) return picked.slice(0, CL_PICK_MAX);
    // 版本数不足 5 个:同口径补齐
    var rest = [];
    order.forEach(function (v) {
      rest = rest.concat(byVer[v].slice(1).map(function (x) { return x.it; }));
    });
    rest.sort(function (a, b) {
      var d = clPickScore(b, zh) - clPickScore(a, zh);
      if (d) return d;
      return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0);
    });
    return picked.concat(rest.slice(0, CL_PICK_MAX - picked.length));
  }

  // 一组精选条目(纯列表;工具分组与跨工具合并共用)
  function clFeatListHtml(items, fallbackUrl, tags) {
    return '<ul class="cl-feat-list cl-feat-list--flat">' + (items || []).map(function (it) {
      return clFeatHtml(it, fallbackUrl, tags);
    }).join("") + "</ul>";
  }

  // 月内单个 Agent 分组:标题 + 「精选 N / 共 M 条」+ 展开全部
  function clAgentHtml(m, t, zh) {
    var all = t.items || [];
    if (!all.length) return "";
    var picked = clPickItems(all, zh);
    var more = all.length > picked.length;
    return '<div class="cl-agent" data-cl-month="' + esc(m.month) + '" data-cl-tool="' + esc(t.id) + '">' +
      '<div class="cl-agent-head">' +
        '<span class="cl-agent-name">' + esc(t.name) + '</span>' +
        '<span class="cl-agent-count">' + (more
          ? "精选 " + picked.length + " / 共 " + all.length + " 条"
          : all.length + " 条") + '</span>' +
        (more
          ? '<button type="button" class="cl-agent-more" data-cl-agent-more="' + esc(m.month) + "|" + esc(t.id) +
            '" aria-expanded="false">展开全部</button>'
          : "") +
        (t.changelogUrl
          ? '<a class="cl-src cl-agent-src" href="' + esc(t.changelogUrl) + '" target="_blank" rel="noopener">源站 ↗</a>'
          : "") +
      '</div>' +
      clFeatListHtml(picked, t.changelogUrl) +
      '</div>';
  }

  // 一个月:月头统计 + 按 Agent 分组的精选列表(每组 ≤3 条)+ 同月跨工具合并条目
  function clMonthHtml(m, open) {
    var zh = (clMonthlyData && clMonthlyData.zh) || {};
    var total = 0, shown = 0, groups = [];
    (m.tools || []).forEach(function (t) {
      var n = (t.items || []).length;
      if (!n) return;
      total += n;
      shown += clPickItems(t.items, zh).length;
      groups.push(clAgentHtml(m, t, zh));
    });
    var multiHtml = "";
    if (m.multi && m.multi.length) {
      total += m.multi.length;
      shown += m.multi.length;
      // 跨工具合并条目:描述后带上各自工具标签(这条是多家同月发布同一功能)
      multiHtml = '<div class="cl-agent cl-agent--multi">' +
        '<div class="cl-agent-head">' +
          '<span class="cl-agent-name">同月跨工具合并</span>' +
          '<span class="cl-agent-count">' + m.multi.length + ' 条</span>' +
        '</div><ul class="cl-feat-list cl-feat-list--flat">' +
        m.multi.map(function (it) {
          return clFeatHtml(it, it.url, (it.sources || []).map(function (s) { return { id: s.id, name: s.name }; }));
        }).join("") + "</ul></div>";
    }
    var head = '<summary class="cl-month-sum">' +
      '<span class="cl-month-name">' + esc(m.label) + '</span>' +
      '<span class="cl-month-count">精选 ' + shown + ' / 共 ' + total + ' 项</span>' +
      '<span class="cl-month-meta">' + m.toolCount + ' 个工具 · 每个 Agent 最多 ' + CL_PICK_MAX + ' 条' +
        (m.multi && m.multi.length ? ' · 同月合并 ' + m.multi.length + ' 条' : "") +
      '</span></summary>';
    return '<details class="cl-month" id="cl-month-' + esc(m.month) + '"' + (open ? " open" : "") + '>' +
      head + '<div class="cl-month-body">' + groups.join("") + multiHtml + "</div></details>";
  }

  // 按月汇总视图:数据脚本独立懒加载,失败可原地重试
  function renderClMonthly() {
    var wrap = document.getElementById("clWrap");
    if (!wrap) return;
    var data = D.changelogMonthly();
    var descEl = document.getElementById("clDesc");
    if (!data) {
      clMonthlyData = null;
      if (clMonthlyState === "idle") {
        clMonthlyState = "loading";
        var s = document.createElement("script");
        s.src = CL_MONTHLY_SRC + clMonthlyRetryStamp;
        s.onload = function () { clMonthlyState = "ready"; renderChangelog(); };
        s.onerror = function () { clMonthlyState = "failed"; renderChangelog(); };
        document.head.appendChild(s);
        wrap.innerHTML = '<div class="cl-empty-page">正在加载月度汇总数据…</div>';
        return;
      }
      var msg = clMonthlyState === "failed"
        ? "月度汇总数据加载失败(网络或 data/changelog-monthly.js 缺失),可重试或等待下次刷新。"
        : "暂无月度汇总数据(待下次每日刷新生成)。";
      if (descEl) descEl.textContent = msg;
      wrap.innerHTML = '<div class="cl-empty-page">' + esc(msg) +
        ' <button type="button" class="qc-scope-btn" data-cl-monthly-retry>重新加载数据</button></div>';
      var out0 = document.getElementById("clOutlineList");
      if (out0) out0.innerHTML = "";
      var cnt0 = document.getElementById("clOutlineCount");
      if (cnt0) cnt0.textContent = "";
      return;
    }
    clMonthlyData = data;
    var st = data.stats || {};
    if (descEl) {
      descEl.innerHTML = "把各工具的新增功能按首次出现月份归组,月内按 Agent 分组、每组最多 " + CL_PICK_MAX +
        " 条精选(按版本覆盖选,同版本取影响面最大的一条;点「展开全部」可看该 Agent 当月全部条目)。" +
        "修复 / 优化 / 文档类更新不计。" +
        "<br>更新于 " + esc(data.updated || "") +
        (data.refreshedAt ? " · 本站生成 " + esc(data.refreshedAt) + "(北京时间)" : "") +
        " · " + esc(String(st.months || data.months.length)) + " 个月 · " +
        esc(String(st.afterMerge || 0)) + " 项新增" +
        (st.needsZh ? " · 译文覆盖 " + esc(String(st.translated || 0)) + "/" + esc(String(st.needsZh)) : "");
    }
    var hint = document.getElementById("clHint");
    if (hint) {
      hint.textContent = "按月归档 · 点组头「展开全部」看该 Agent 当月全部条目 · " +
        "同月跨工具同一功能已合并 · 每条附源站链接" +
        (st.needsZh && st.untranslated ? " · 尚有 " + st.untranslated + " 条未译(标「原文」)" : "");
    }
    var cnt = document.getElementById("clOutlineCount");
    if (cnt) cnt.textContent = data.months.length + " 个月";
    var out = document.getElementById("clOutlineList");
    if (out) {
      out.innerHTML = data.months.map(function (m) {
        return '<a class="auth-outline-item" data-cl-month="' + esc(m.month) +
          '" href="#cl-month-' + esc(m.month) + '" title="' +
          esc(m.label + " · " + m.count + " 项新增 · " + m.toolCount + " 个工具") + '">' +
          '<span class="cl-ol-name">' + esc(m.label) + '</span>' +
          '<span class="auth-outline-count">' + m.count + '</span></a>';
      }).join("");
    }
    wrap.innerHTML = data.months.length
      ? data.months.map(function (m, i) { return clMonthHtml(m, i === 0); }).join("")
      : '<div class="cl-empty-page">暂无新增功能条目。</div>';
  }

  // 月度汇总:展开某 Agent 当月的全部条目(再点一次收回精选)。数据已在内存里,不重新下载。
  function clFindTool(month, id) {
    var d = D.changelogMonthly();
    var m = d && (d.months || []).filter(function (x) { return x.month === month; })[0];
    var t = m && (m.tools || []).filter(function (x) { return x.id === id; })[0];
    return t || null;
  }
  function clToggleAgent(group, btn) {
    var t = clFindTool(group.getAttribute("data-cl-month"), group.getAttribute("data-cl-tool"));
    var listEl = group.querySelector(".cl-feat-list");
    if (!t || !listEl) return;
    var expanded = group.getAttribute("data-expanded") === "1";
    var zh = (clMonthlyData && clMonthlyData.zh) || {};
    var items = expanded ? clPickItems(t.items, zh) : (t.items || []).slice();
    listEl.innerHTML = items.map(function (it) {
      return clFeatHtml(it, t.changelogUrl, null);
    }).join("");
    group.setAttribute("data-expanded", expanded ? "0" : "1");
    btn.setAttribute("aria-expanded", expanded ? "false" : "true");
    btn.textContent = expanded ? "展开全部" : "收起,只看精选";
  }

  // ===== 滚动与排序的轻微反馈(克制动效) =====
  // 粘性标签栏:滚动离顶后加一层抬升阴影,让"内容在其下滚动"这件事有视觉交代。
  // 与下面权威基准页的滚动高亮各用各的 rAF 节流变量,互不干扰。
  var stuckRaf = 0;
  function syncTabsStuck() {
    stuckRaf = 0;
    var t = document.getElementById("tabs");
    if (t) t.classList.toggle("is-stuck", (window.pageYOffset || 0) > 8);
  }
  function onScrollStuck() { if (!stuckRaf) stuckRaf = requestAnimationFrame(syncTabsStuck); }

  // 视觉:滚动揭示。只加透明度 / 位移 / 轻微 blur,不改变布局;
  // 不把大容器(表格、目录)纳入,避免 transform 破坏内部 sticky 与图表尺寸计算。
  var revealObserver = null;
  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var scope = document.querySelector(".page.active");
    if (!scope) return;
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("ds-in");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    }
    var nodes = scope.querySelectorAll(
      ".page-head, .section-title, .qc-hero, .qc-filters, .matrix-head, .cl-tool, .overview-top");
    Array.prototype.forEach.call(nodes, function (el, i) {
      if (el.getAttribute("data-ds-reveal")) return;
      el.setAttribute("data-ds-reveal", "1");
      el.style.setProperty("--ds-delay", ((i % 4) * 60) + "ms");
      el.classList.add("ds-reveal");
      revealObserver.observe(el);
    });
  }

  // 排序后给该列一次短暂的底色扫过,让"表格被重排了"这件事可见。
  // 总览矩阵是双行表头:非评测列 rowspan=2 纵跨、评测列被 colspan 分组,且「命中」列同样
  // 是 rowspan 却排在两个分组之后 —— 列号必须按表头结构逐格模拟累加。用「rowspan 格总数 +
  // col-row 内序号」这类简化公式会把分组之后的评测列整体错开一位(实测 WebDev 会被算到 llm2014)。
  // 时机:点击时 app.js 会 renderOverview 重建表头,手上那个 th 随即脱离文档,故同步阶段
  // 只取 data-key,待重渲染后再按 key 从新表头找回列号。
  function matrixBodyCol(tbl, key) {
    var grpRow = tbl.querySelector("thead tr.grp-row");
    if (!grpRow) return -1;
    var colRow = tbl.querySelector("thead tr.col-row");
    var evalThs = colRow ? Array.prototype.slice.call(colRow.children) : [];
    var col = 0, evalPos = 0, answer = -1;
    Array.prototype.forEach.call(grpRow.children, function (cell) {
      if (cell.hasAttribute("rowspan")) {
        if (cell.getAttribute("data-key") === key) answer = col;
        col += 1;
        return;
      }
      var cs = parseInt(cell.getAttribute("colspan") || "1", 10);
      for (var i = 0; i < cs; i++) {
        var t = evalThs[evalPos + i];
        if (t && t.getAttribute("data-key") === key) answer = col + i;
      }
      evalPos += cs;
      col += cs;
    });
    return answer;
  }
  function flashSortedColumn(key) {
    var tbl = document.getElementById("matrixTable");
    if (!tbl) return;
    var col = matrixBodyCol(tbl, key);
    if (col < 0) return;
    var tds = [];
    Array.prototype.forEach.call(tbl.querySelectorAll("tbody tr"), function (tr) {
      if (tr.children[col]) tds.push(tr.children[col]);
    });
    if (!tds.length) return;
    tds.forEach(function (td) { td.classList.remove("col-flash"); });
    void tbl.offsetWidth; // 单次强制重排即可让动画重放(逐格读 offsetWidth 会触发 N 次重排)
    tds.forEach(function (td) { td.classList.add("col-flash"); });
  }

  // ===== 按需注入的数据脚本 =====
  // 「权威基准测试」页的展示型榜单与「套餐对比」页的 codingplan,只在这两页被读取,
  // 且都不参与总览综合分与命中数。与下方 changelog 同策略:不进首屏脚本清单 —— 它们同样是
  // defer 脚本,会在 DOMContentLoaded 之前挤进首屏请求队列并逐个执行;改为首次需要时才注入。
  // Terminal-Bench 4.0/3.0/2.1 三版已合并进总览(unified),不在此列,仍属首屏。
  // 缓存戳与 index.html 的首屏脚本一致维护(?v= 变更时同步)。
  var DATA_SRC = {
    // ===== 首屏榜源(2026-11-25 起从 HTML 静态标签改为这里声明,按页分批) =====
    pricing: { src: "data/pricing.js?v=20261111a", global: "PRICING" },
    deepswe: { src: "data/deepswe.js?v=20261116b", global: "DEEPSWE" },
    deepswe_v10: { src: "data/deepswe_v10.js?v=20260824a", global: "DEEPSWE_V10" },
    llm2014: { src: "data/llm2014.js?v=20261127b", global: "LLM2014" },
    arena_webdev: { src: "data/arena_webdev.js?v=20261126b", global: "ARENA_WEBDEV" },
    arena_agent: { src: "data/arena_agent.js?v=20261117b", global: "ARENA_AGENT" },
    arenaofbias: { src: "data/arenaofbias.js?v=20261116a", global: "ARENAOFBIAS" },
    tbench: { src: "data/tbench.js?v=20261117b", global: "TBENCH" },
    tbench_v3: { src: "data/tbench_v3.js?v=20260912b", global: "TBENCH_V3" },
    tbench_v2: { src: "data/tbench_v2.js?v=20261117a", global: "TBENCH_V21" },
    hle_diamond: { src: "data/hle_diamond.js?v=20261126a", global: "HLE_DIAMOND" },
    gpqa_diamond: { src: "data/gpqa_diamond.js?v=20261126a", global: "GPQA_DIAMOND" },
    // 2026-11-27 新增三个「推理与知识」展示型榜(权威页按需注入,不进首屏)
    arc_agi_2: { src: "data/arc_agi_2.js?v=20261127a", global: "ARC_AGI_2" },
    frontiermath_v2: { src: "data/frontiermath_v2.js?v=20261127a", global: "FRONTIERMATH_V2" },
    critpt: { src: "data/critpt.js?v=20261127a", global: "CRITPT" },
    // 2026-12-02:BenchLeader 基准目录(T3 元数据,只含榜单状态/覆盖数/最近结果日期,不含分数),
    // 权威页按需注入,仅用于章节标题旁的状态标注;未落地时页面与改动前完全一致。
    bench_catalog: { src: "data/bench_catalog.js?v=20261202a", global: "BENCH_CATALOG" },
    modeldial: { src: "data/modeldial.js?v=20261116a", global: "MODELDIAL" },
    releases: { src: "data/releases.js?v=20261119b", global: "RELEASES" },
    aicodingdaily: { src: "data/aicodingdaily.js?v=20261110b", global: "AICODINGDAILY" },
    octathlon: { src: "data/octathlon.js?v=20261212g", global: "OCTATHLON" },
    seen: { src: "data/seen.js?v=20261116b", global: "SEEN" },
    news: { src: "data/news.js?v=20260921a", global: "NEWS" },
    // ===== 仅展示榜(权威基准页 / 套餐对比页首屏,其余页面从不加载) =====
    tbscience: { src: "data/tbscience.js?v=20261111g", global: "TBSCIENCE" },
    osworld: { src: "data/osworld.js?v=20260912a", global: "OSWORLD" },
    lastexam: { src: "data/lastexam.js?v=20261120a", global: "LASTEXAM" },
    lastexamV10: { src: "data/lastexam_v10.js?v=20261120a", global: "LASTEXAM_V10" },
    arcagi3: { src: "data/arcagi3.js?v=20260912a", global: "ARCAGI3" },
    benchcad: { src: "data/benchcad.js?v=20260912a", global: "BENCHCAD" },
    apex: { src: "data/apex.js?v=20261017a", global: "APEX" },
    nl2repo: { src: "data/nl2repo.js?v=20261017a", global: "NL2REPO" },
    programbench: { src: "data/programbench.js?v=20261202a", global: "PROGRAMBENCH" },
    cursorbench: { src: "data/cursorbench.js?v=20260923a", global: "CURSORBENCH" },
    frontiercode: { src: "data/frontiercode.js?v=20261120a", global: "FRONTIERCODE" },
    frontiercodeV11: { src: "data/frontiercode_v11.js?v=20261120a", global: "FRONTIERCODE_V11" },
    frontierswe: { src: "data/frontierswe.js?v=20261110a", global: "FRONTIERSWE" },
    automationbench: { src: "data/automationbench.js?v=20261116b", global: "AUTOMATIONBENCH" },
    vals_codemigration: { src: "data/vals_codemigration.js?v=20261020a", global: "VALSCODEMIGRATION" },
    vals_vibe_code: { src: "data/vals_vibe_code.js?v=20261204a", global: "VALSVIBECODE" },
    vals_index: { src: "data/vals_index.js?v=20261204a", global: "VALSINDEX" },
    vals_finance_agent: { src: "data/vals_finance_agent.js?v=20261204a", global: "VALSFINANCEAGENT" },
    vals_finance_index: { src: "data/vals_finance_index.js?v=20261204a", global: "VALSFINANCEINDEX" },
    vals_emb: { src: "data/vals_emb.js?v=20261204a", global: "VALSEMB" },
    vals_tax_agent: { src: "data/vals_tax_agent.js?v=20261204a", global: "VALSTAXAGENT" },
    posttrainbench: { src: "data/posttrainbench.js?v=20261204a", global: "POSTTRAINBENCH" },
    frontiercs: { src: "data/frontiercs.js?v=20261204a", global: "FRONTIERCS" },
    designarena: { src: "data/designarena.js?v=20261204a", global: "DESIGNARENA" },
    frontierrsi: { src: "data/frontierrsi.js?v=20261204a", global: "FRONTIERRSI" },
    aa_coding_agents: { src: "data/aa_coding_agents.js?v=20261027a", global: "AACODING" },
    // 2026-12-07:CAD Arena(权威页按需注入,不进首屏)
    cad_arena: { src: "data/cadarena.js?v=20261207a", global: "CADARENA" },
    codingplan: { src: "data/codingplan.js?v=20261116a", global: "CODINGPLAN" },
    modeldialSubs: { src: "data/modeldial-subs.js?v=20261116c", global: "MODELDIAL_SUBS" }
  };
  // 各标签页渲染前必须就绪的数据
  var TAB_DATA = {
    authority: ["tbscience", "osworld", "lastexam", "lastexamV10", "automationbench", "arcagi3", "benchcad", "apex", "nl2repo", "programbench", "cursorbench", "frontiercode", "frontiercodeV11", "frontierswe", "vals_codemigration", "vals_vibe_code", "vals_index", "vals_finance_agent", "vals_finance_index", "vals_emb", "vals_tax_agent", "posttrainbench", "frontiercs", "designarena", "frontierrsi", "aa_coding_agents", "arc_agi_2", "frontiermath_v2", "critpt", "bench_catalog", "cad_arena"],
    plans: ["codingplan", "modeldialSubs"]
  };

  // ===== 首屏批次计划(2026-11-25) =====
  // 每页首屏只等「自己这张表 + 新闻/发布时钟」需要的榜源,拿到就渲染;
  // 其余榜源(其余页面从不独立使用,只为 D.unified() 的跨榜命中数与综合分服务)留到第二批。
  // 第二批在首屏渲染后的空闲时段注入,到达后再修正一次行数(见 refreshAfterDeferred)。
  // 这样首屏字节:总览 ~524KB(仅延后 pricing/deepswe_v10/hle 三个仅矩阵列),
  // 子页 46~138KB(原先每页固定 631KB)。
  var BENCH_KEYS = [
    "pricing", "codingplan", "deepswe", "deepswe_v10", "frontiercode", "frontiercodeV11", "llm2014", "arena_webdev", "arena_agent",
    "arenaofbias", "tbench", "tbench_v3", "tbench_v2", "hle_diamond", "gpqa_diamond", "modeldial", "modeldialSubs",
    "releases", "aicodingdaily", "octathlon", "seen", "news"
  ];
  // 总览已把矩阵的 DeepSWE 列换成 FrontierCode;DeepSWE 两版与 GPQA Diamond 在总览不展示,
  // 只在权威页使用,故既不进第二批注入也不额外加载
  var PAGE_SKIP = { overview: ["deepswe", "deepswe_v10", "gpqa_diamond"] };
  var PAGE_EAGER = {
    // 总览:新闻 + 基准速览(benchSummary 读 10 个榜)+ 矩阵。矩阵要 pricing/hle/deepswe_v10 三列,
    // 但那三列只在矩阵里用,矩阵本身在首屏之下且是懒渲染,故一并留到第二批。
    overview: ["frontiercode", "frontiercodeV11", "llm2014", "arena_webdev", "arena_agent", "arenaofbias", "tbench",
      "tbench_v3", "tbench_v2", "hle_diamond", "modeldial", "releases", "aicodingdaily", "octathlon", "seen", "news"],
    llm2014: ["llm2014", "seen"],
    modeldial: ["modeldial", "seen"],
    arenaofbias: ["arenaofbias", "seen"],
    aicodingdaily: ["aicodingdaily", "seen"],
    octathlon: ["octathlon", "seen"],
    // 权威基准页要把 DeepSWE / Terminal-Bench 三版 / HLE / ModelDial 等已计入综合分的榜单
    // 连同自己的 16 个展示型榜源一起渲染,少了这些表会整片空白(2026-11-25 实测发现),
    // 故这里与旧版「19 个脚本全量首屏」保持一致,不做精简。
    authority: BENCH_KEYS.slice(),
    plans: [],
    changelog: []
  };
  // 本页第二批榜源(第一批之外的都算);authority/plans/changelog 自己有成套按需数据,不需要第二批
  function deferredKeys(tab) {
    if (tab === "authority" || tab === "plans" || tab === "changelog") return [];
    var eager = PAGE_EAGER[tab] || [];
    var skip = PAGE_SKIP[tab] || [];
    return BENCH_KEYS.filter(function (k) { return eager.indexOf(k) < 0 && skip.indexOf(k) < 0; });
  }
  // 第二批是否已经全部落地(含失败):未落地时跨榜命中筛选先不生效,避免按半个数据集砍掉行
  var deferredSettled = false;
  function benchComplete() {
    var keys = deferredKeys(CURRENT_TAB).concat(PAGE_EAGER[CURRENT_TAB] || []);
    return keys.every(function (k) { return dataLoaded(k) || dataState[k] === "failed"; });
  }
  var dataState = {};    // key -> "loading" | "ready" | "failed"
  var dataWaiters = {};  // key -> 待回调队列
  function dataLoaded(key) {
    var d = DATA_SRC[key];
    return !d || window[d.global] !== undefined;
  }
  function settleData(key) {
    var ws = dataWaiters[key] || [];
    dataWaiters[key] = [];
    ws.forEach(function (f) { f(); });
    markLoading();
  }
  // 加载指示器进度:按「本页首屏批次里已落地(含失败)的源数」推进
  function markLoading() {
    var el = document.getElementById("appLoading");
    if (!el) return;
    var keys = (TAB_DATA[CURRENT_TAB] || []).concat(PAGE_EAGER[CURRENT_TAB] || []);
    var total = keys.length;
    var done = keys.filter(function (k) { return dataLoaded(k) || dataState[k] === "failed"; }).length;
    var bar = el.querySelector(".app-loading-bar > i");
    var txt = el.querySelector(".app-loading-text");
    if (bar) bar.style.transform = "scaleX(" + (total ? done / total : 1) + ")";
    if (txt) txt.textContent = total ? "正在加载数据 " + done + " / " + total : "正在加载数据";
  }
  // 确保 keys 全部就绪后回调 done;并发调用对同一 key 合并等待,不重复注入
  function ensureData(keys, done) {
    var need = keys.filter(function (k) { return !dataLoaded(k) && dataState[k] !== "failed"; });
    if (!need.length) { done(); return; }
    var left = need.length;
    var one = function () { if (--left <= 0) done(); };
    need.forEach(function (k) {
      dataWaiters[k] = dataWaiters[k] || [];
      dataWaiters[k].push(one);
      if (dataState[k] === "loading") return;
      dataState[k] = "loading";
      var s = document.createElement("script");
      s.src = SITE_BASE + DATA_SRC[k].src;
      // 失败只降级不重试:按「该源缺数据」渲染(各 D.* 对缺数据已返回空集),避免每次进页重打请求
      s.onload = function () { dataState[k] = "ready"; settleData(k); };
      s.onerror = function () { dataState[k] = "failed"; settleData(k); };
      document.head.appendChild(s);
    });
  }
  // 数据未就绪时的页面占位,待 ensureData 回调后由 renderTab 覆盖
  function setPagePending(name) {
    var hint = '<div class="cl-empty-page">正在加载数据…</div>';
    if (name === "authority") {
      var w = document.getElementById("authWrap");
      if (w) w.innerHTML = hint;
      var o = document.getElementById("authOutlineList");
      if (o) o.innerHTML = "";
      var c = document.getElementById("authOutlineCount");
      if (c) c.textContent = "";
      var d = document.getElementById("authDesc");
      if (d) d.textContent = "正在加载权威基准数据…";
    } else if (name === "plans") {
      var pw = document.getElementById("plansWrap");
      if (pw) pw.innerHTML = hint;
    }
  }

  // ===== 可见即渲染(懒渲染)+ 骨架屏 + 进场动画 =====
  // 2026-11-25:重区块(总览矩阵、发布倒计时、子页长表与图表)不再在 init 里同步构建。
  // 首屏先出骨架占位,IntersectionObserver 提前 260px 触达才真正渲染,渲染后逐行/逐块进场。
  // 尊重 prefers-reduced-motion:直接渲染、不加动画(与 initReveal 的口径一致)。
  var lazyReduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var lazyObserver = null;
  var lazyThreshold = 260;

  function lazyNear(el) {
    var r = el.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    return r.top < vh + lazyThreshold && r.bottom > -lazyThreshold;
  }

  // 骨架:表格型(表头一条 + N 行,每行若干不同宽度的块)
  function skeletonTableRows(cols, rows) {
    var out = [];
    for (var i = 0; i < cols; i++) {
      out.push('<td><span class="sk-cell" style="width:' + (52 + ((i * 37) % 46)) + '%"></span></td>');
    }
    var head = '<thead><tr>' + out.join("") + '</tr></thead>';
    var body = [];
    for (var r = 0; r < rows; r++) {
      var cells = [];
      for (var c = 0; c < cols; c++) {
        cells.push('<td><span class="sk-cell" style="width:' + (40 + ((r * 23 + c * 41) % 52)) + '%"></span></td>');
      }
      body.push('<tr class="sk-row">' + cells.join("") + '</tr>');
    }
    return head + '<tbody>' + body.join("") + '</tbody>';
  }

  // 骨架:块型(卡片/图表占位)
  function skeletonBlock(height) {
    return '<div class="sk-block" style="min-height:' + (height || 220) + 'px">' +
      '<span class="sk-bar" style="width:38%"></span>' +
      '<span class="sk-bar" style="width:64%"></span>' +
      '<span class="sk-bar" style="width:52%"></span>' +
      '</div>';
  }

  // 给容器塞骨架;kind: table=按表格结构(需容器是 table 或含 table),block=块
  function showSkeleton(host, kind, cols, rows) {
    if (!host) return;
    var t = host.tagName === "TABLE" ? host : host.querySelector("table");
    if (kind === "table" && t) {
      t.innerHTML = skeletonTableRows(cols || 6, rows || 10);
      t.classList.add("is-skeleton");
      return;
    }
    host.innerHTML = skeletonBlock();
    host.classList.add("is-skeleton");
  }
  function hideSkeleton(host) {
    if (!host) return;
    host.classList.remove("is-skeleton");
    var t = host.tagName === "TABLE" ? host : host.querySelector("table");
    if (t) t.classList.remove("is-skeleton");
  }

  // 登记一个可见才渲染的任务:已在视口附近 → 立即执行;否则先出骨架,进视口再执行
  function lazyRender(host, kind, cols, rows, fn) {
    if (!host || lazyReduceMotion || !("IntersectionObserver" in window) || lazyNear(host)) {
      hideSkeleton(host);
      fn();
      return;
    }
    if (host.__lzDone) return;
    showSkeleton(host, kind, cols, rows);
    // 调试/预览用:?skeleton=1 只画骨架不渲染,便于核对骨架样式与高度
    if (/(?:^|[?&])skeleton=1/.test(location.search)) return;
    host.__lzFn = function () {
      if (host.__lzDone) return;
      host.__lzDone = 1;
      hideSkeleton(host);
      fn();
      staggerRegion(host);
    };
    if (!lazyObserver) {
      lazyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          lazyObserver.unobserve(entry.target);
          var f = entry.target.__lzFn;
          entry.target.__lzFn = null;
          if (f) f();
        });
      }, { rootMargin: lazyThreshold + "px 0px", threshold: 0 });
    }
    lazyObserver.observe(host);
  }

  // 渲染后逐行进场(表格行只做透明度:tr 上加 transform 会让内部 sticky 列临时失去包含块)
  function staggerRows(tbody) {
    if (!tbody || lazyReduceMotion) return;
    var rows = tbody.children;
    var n = Math.min(rows.length, 30);
    for (var i = 0; i < n; i++) {
      rows[i].style.animationDelay = Math.min(i, 14) * 18 + "ms";
      rows[i].classList.add("st-in");
    }
  }
  // 渲染后逐块进场(卡片/统计数字/图表容器)
  function staggerNodes(list, sel) {
    if (lazyReduceMotion) return;
    var nodes = list.querySelectorAll(sel);
    Array.prototype.forEach.call(nodes, function (el, i) {
      el.style.animationDelay = Math.min(i, 10) * 45 + "ms";
      el.classList.add("st-rise");
    });
  }

  // 一次把某块区域里的表格行 + 卡片块都排进动画队列。
  // 由 renderPage / lazyRender / refreshAfterDeferred 统一调用,各页 renderX 不必各自关心。
  function staggerRegion(root) {
    if (!root || lazyReduceMotion) return;
    Array.prototype.forEach.call(root.querySelectorAll("table tbody"), function (tb) {
      var t = tb.parentNode;
      if (t && t.classList && t.classList.contains("is-skeleton")) return;
      staggerRows(tb);
    });
    staggerNodes(root, ".bench-item, .matrix-stat, .octa-stat, .stats-row, .qc-hero, .pl-card, .cl-tool");
  }

  // 第二批榜源到达后的修正:只在表格区块重绘,不重建新闻面板(否则滚动位置被重置)
  function refreshAfterDeferred() {
    if (CURRENT_TAB === "overview") {
      var mt = document.getElementById("matrixTable");
      if (mt && mt.__lzDone) { renderMatrix(); staggerRegion(mt); }
      return;
    }
    if (CURRENT_TAB === "llm2014") renderLlm2014(state.llmMonth);
    else if (CURRENT_TAB === "modeldial") renderModeldial();
    else if (CURRENT_TAB === "arenaofbias") renderArenaofbias();
    else if (CURRENT_TAB === "aicodingdaily") renderAicodingdaily();
    else if (CURRENT_TAB === "octathlon") renderOctathlon();
    staggerRegion(document.querySelector(".page.active"));
    if (window.EXP) EXP.decorate();
  }

  // 首屏渲染之后,空闲时段取第二批榜源;一到齐就修正一次
  function scheduleDeferredData() {
    var todo = deferredKeys(CURRENT_TAB).filter(function (k) {
      return !dataLoaded(k) && dataState[k] !== "failed";
    });
    if (!todo.length) { deferredSettled = true; return; }
    var run = function () {
      ensureData(todo, function () {
        deferredSettled = true;
        refreshAfterDeferred();
      });
    };
    // 首屏先让出主线程:空闲回调优先,3s 兜底;慢网下也不会一直不取
    if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 3000 });
    else setTimeout(run, 800);
  }

  // ===== 当前页渲染 =====
  // 旧的 #page-<tab> 深链(上一版的引用链接、搜索结果可能还带着)改跳独立页面,
  // 由 init 在渲染前调用;返回 true 表示已发起跳转,本次不再渲染。
  function redirectLegacyHash() {
    var m = /^#page-([a-z0-9]+)$/.exec(location.hash || "");
    if (!m || m[1] === CURRENT_TAB) return false;
    if (!document.querySelector('.tab[data-tab="' + m[1] + '"]')) return false;
    location.replace(m[1] === "overview" ? "index.html" : m[1] + ".html");
    return true;
  }
  function renderPage() {
    var name = CURRENT_TAB;
    // 首屏批次(本页榜单数据)+ 该页特有的按需数据(authority/plans)
    var needData = (TAB_DATA[name] || []).concat(PAGE_EAGER[name] || []);
    // 只有「未加载且非 failed」的源才等待;failed 的源按缺数据直接渲染,
    // 否则 ensureData 对全 failed 的 keys 会同步回调 renderPage,形成无限递归。
    var pending = needData.some(function (k) {
      return !dataLoaded(k) && dataState[k] !== "failed";
    });
    if (pending) {
      // 主题切换等重绘路径上若数据还没到:先占位,注入完成后再渲染
      setPagePending(name);
      ensureData(needData, renderPage);
      return;
    }
    renderTab(name);
    // 逐行/逐块进场(表格行只淡入,块做位移;reduced-motion 下整体跳过)
    staggerRegion(document.querySelector(".page.active"));
    // 补引用/导出控件(表格随渲染重建,由 export.js 幂等装饰)
    if (window.EXP) EXP.decorate();
    // 回放因所在页不可见而暂缓的图表绘制(队列为空时零开销)
    if (window.CH && CH.flush) CH.flush();
    // 视觉:滚动揭示(只做透明度/位移,不动布局)
    initReveal();
    // 渲染后重绘图表以适配可见尺寸
    setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 60);
  }
  function renderTab(name) {
    if (name === "overview") renderOverview();
    else if (name === "llm2014") renderLlm2014(state.llmMonth);
    else if (name === "modeldial") renderModeldial();
    else if (name === "arenaofbias") renderArenaofbias();
    else if (name === "aicodingdaily") renderAicodingdaily();
    else if (name === "octathlon") renderOctathlon();
    else if (name === "authority") renderAuthority();
    else if (name === "plans") renderPlans();
    else if (name === "changelog") renderChangelog();
  }

  // ===== 初始化 =====
  function init() {
    if (redirectLegacyHash()) return;
    // 移动端胶囊导航:把当前页签滚进可视区(8 个页签在窄屏会横向溢出,最后一页默认在屏幕外)
    var activeTab = document.querySelector(".tab.active");
    if (activeTab && activeTab.parentElement &&
        activeTab.parentElement.scrollWidth > activeTab.parentElement.clientWidth) {
      requestAnimationFrame(function () {
        activeTab.scrollIntoView({ block: "nearest", inline: "center" });
      });
    }
    // 月份下拉(仅 llm2014 页存在):数据到位后再填,故抽成函数由首屏批次回调调用
    function fillLlmMonthSelect() {
      var ms = D.llmMonths();
      var llmMonthEl = document.getElementById("llmMonth");
      if (!llmMonthEl) return;
      llmMonthEl.innerHTML = ms.map(function (m) {
        return '<option value="' + m + '"' + (m === state.llmMonth ? " selected" : "") + ">" + m + "</option>";
      }).join("") + '<option value="' + LLM_ALL_KEY + '">全部月份 · 难度校正</option>';
      llmMonthEl.addEventListener("change", function (e) {
        renderLlm2014(e.target.value);
      });
    }
    // 矩阵表头点击排序(事件委托挂在稳定父级 table 上;仅总览页存在)
    var matrixEl = document.getElementById("matrixTable");
    if (matrixEl) matrixEl.addEventListener("click", function (e) {
      var th = e.target.closest ? e.target.closest("th[data-key]") : null;
      if (!th) return;
      var key = th.getAttribute("data-key");
      // 先计算方向再更新 sortKey,否则 nextSortDir 内 state.sortKey 已被覆盖,无法区分新旧列
      state.sortDir = nextSortDir(key);
      state.sortKey = key;
      renderMatrix();
      // 渲染完成后扫一次该列(表头已重建,故按 key 重新定位列号)
      requestAnimationFrame(function () { flashSortedColumn(key); });
    });
    // 发布倒计时:排序切换与「展开更多厂商」只重绘该区块
    var releaseSortEl = document.getElementById("releaseSort");
    if (releaseSortEl) releaseSortEl.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-release-sort]") : null;
      if (!btn) return;
      var key = btn.getAttribute("data-release-sort");
      if (key === state.releaseSort) return;
      state.releaseSort = key;
      renderReleaseClock();
    });
    var releaseMoreEl = document.getElementById("releaseMore");
    if (releaseMoreEl) releaseMoreEl.addEventListener("click", function () {
      state.releaseExpanded = !state.releaseExpanded;
      renderReleaseClock();
    });
    // 各页"仅跨榜模型/显示全部"开关
    [
      { id: "ovShowAll", key: "overview", render: function () { renderMatrix(); } },
      { id: "lmShowAll", key: "llm", render: function () { renderLlm2014(state.llmMonth); } }
    ].forEach(function (sw) {
      var el = document.getElementById(sw.id);
      if (!el) return;
      el.addEventListener("change", function () {
        state.showAll[sw.key] = el.checked;
        sw.render();
      });
    });
    // 全历史表冻结列:窗口尺寸变化后重新测量前两列宽度
    window.addEventListener("resize", scheduleLlmAllSticky);
    // 总览页「高亮国产模型」开关:切换后重渲染矩阵以应用/取消国产高亮
    var hdEl = document.getElementById("ovHighlightDomestic");
    if (hdEl) hdEl.addEventListener("change", function () {
      state.highlightDomestic = hdEl.checked;
      renderMatrix();
    });
    // 总览页「显示综合分」开关:切换后在梯队徽标旁显示/隐藏精确综合分
    var ssEl = document.getElementById("ovShowScore");
    if (ssEl) ssEl.addEventListener("change", function () {
      state.showScore = ssEl.checked;
      renderMatrix();
    });
    // 总览页「成本口径」切换:取低 / 按量 / 订阅(默认取低),切换后重算性价比与最佳性价比标记
    // 由原生 select 改为三段点击分组(避开系统蓝色下拉面板),切换后同步 is-active / aria-pressed
    var cmEl = document.getElementById("ovCostMode");
    if (cmEl) {
      var syncCostMode = function () {
        Array.prototype.forEach.call(cmEl.querySelectorAll("[data-cost-mode]"), function (b) {
          var on = b.getAttribute("data-cost-mode") === (state.costMode || "best");
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
      };
      syncCostMode();
      cmEl.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest("[data-cost-mode]") : null;
        if (!btn) return;
        var key = btn.getAttribute("data-cost-mode");
        if (key === state.costMode) return;
        state.costMode = key || "best";
        syncCostMode();
        renderMatrix();
      });
    }
    // 总览页「与参考差值」开关:基准列改为显示与参考模型的差值
    var rfEl = document.getElementById("ovRelativeFirst");
    if (rfEl) rfEl.addEventListener("change", function () {
      state.relativeFirst = rfEl.checked;
      renderMatrix();
    });
    // 总览页「只看第三方」开关:综合分只按 6 个第三方实测组(共 1/6 等权)计算,榜单基准 4 组不参与打分
    var tpEl = document.getElementById("ovThirdParty");
    if (tpEl) tpEl.addEventListener("change", function () {
      state.thirdPartyOnly = tpEl.checked;
      // 被隐藏的榜单基准列若正作为排序列,退回默认综合排序
      if (state.thirdPartyOnly && state.sortKey && /^(frontiercode|tbench|hlediamond)$/.test(state.sortKey)) state.sortKey = null;
      if (CMP && CMP.setThirdMode) CMP.setThirdMode(state.thirdPartyOnly);
      renderMatrix();
    });
    // 参考模型下拉:切换后把该模型作为差值基准,并在矩阵中高亮该行
    var refSelEl = document.getElementById("ovRefModel");
    if (refSelEl) refSelEl.addEventListener("change", function () {
      state.refModelId = refSelEl.value || null;
      renderMatrix();
    });
    // 总览页矩阵搜索:输入即筛(不套用默认视图截断),Esc 或清空按钮恢复当前视图;
    // 只重绘矩阵,避免连带重建新闻面板与基准卡片
    var searchEl = document.getElementById("ovSearch");
    var searchClearEl = document.getElementById("ovSearchClear");
    if (searchEl) {
      var syncSearchClear = function () { if (searchClearEl) searchClearEl.hidden = !searchEl.value; };
      var resetSearch = function (focus) {
        searchEl.value = "";
        state.searchQuery = "";
        syncSearchClear();
        renderMatrix();
        if (focus) searchEl.focus();
      };
      searchEl.addEventListener("input", function () {
        state.searchQuery = searchEl.value;
        syncSearchClear();
        renderMatrix();
      });
      searchEl.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && searchEl.value) { e.preventDefault(); resetSearch(false); }
      });
      if (searchClearEl) searchClearEl.addEventListener("click", function () { resetSearch(true); });
      syncSearchClear();
    }
    // 导航是真实链接(<a href>):当前页点击不刷新,直接回到页首;
    // 双击任意标签也回页首 —— 长页面滚到中段后,双击比滚轮快得多。
    // preventDefault 掐掉双击选词(否则标签文字会被选中)。
    var scrollPageTop = function () {
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    };
    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (b) {
      b.addEventListener("click", function (e) {
        if (b.dataset.tab === CURRENT_TAB) { e.preventDefault(); scrollPageTop(); }
      });
      b.addEventListener("dblclick", function (e) {
        e.preventDefault();
        scrollPageTop();
      });
    });
    // 权威基准页大纲:点击条目快速跳转(事件委托挂在稳定父级 nav 上)
    var outlineList = document.getElementById("authOutlineList");
    if (outlineList) outlineList.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a[data-target]") : null;
      if (!a) return;
      e.preventDefault();
      jumpToAuthSection(a.getAttribute("data-target"));
    });
    // AI 热点总结:点击概览目录跳到对应详情卡片(事件委托,面板为最近的可滚动祖先)
    var newsInner = document.getElementById("newsTickerInner");
    if (newsInner) newsInner.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest(".news-toc-link[data-rank]") : null;
      if (!a) return;
      e.preventDefault();
      var card = document.getElementById("news-card-" + a.getAttribute("data-rank"));
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    // 更新日志页:按工具 / 按月汇总 视图切换
    var clView = document.getElementById("clViewBtns");
    if (clView) clView.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-cl-view]") : null;
      if (!b) return;
      var v = b.getAttribute("data-cl-view");
      if (v === state.clView) return;
      state.clView = v;
      renderChangelog();
    });
    // 更新日志页:时间窗口切换(14/30/全部,仅工具视图)
    var clBtns = document.getElementById("clRangeBtns");
    if (clBtns) clBtns.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-cl-days]") : null;
      if (!b) return;
      state.changelogDays = parseInt(b.getAttribute("data-cl-days"), 10) || 0;
      renderChangelog();
    });
    // 更新日志页:超长正文的展开/收起 + 数据脚本加载失败后的原地重试(事件委托 —— 卡片随窗口切换重建)
    var clWrap = document.getElementById("clWrap");
    if (clWrap) clWrap.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-cl-retry]")) {
        // 换戳重注入:同一 URL 的失败结果可能被浏览器直接回吐,不带新戳等于重试无效
        clRetryStamp = "&retry=" + Date.now();
        clLoadState = "idle";
        renderChangelog();
        return;
      }
      if (e.target.closest && e.target.closest("[data-cl-monthly-retry]")) {
        clMonthlyRetryStamp = "&retry=" + Date.now();
        clMonthlyState = "idle";
        renderChangelog();
        return;
      }
      var moreBtn = e.target.closest ? e.target.closest("[data-cl-agent-more]") : null;
      if (moreBtn) {
        var grp = moreBtn.closest ? moreBtn.closest(".cl-agent") : null;
        if (grp) clToggleAgent(grp, moreBtn);
        return;
      }
      var b = e.target.closest ? e.target.closest("[data-cl-fold]") : null;
      if (!b) return;
      var body = b.parentNode && b.parentNode.querySelector(".cl-body");
      if (!body) return;
      var open = body.classList.toggle("is-clamped") === false;
      b.setAttribute("aria-expanded", open ? "true" : "false");
      b.textContent = open ? "收起" : "展开全文(" + (body.textContent || "").length + " 字)";
    });
    // 更新日志页:左侧工具目录跳到对应工具区块
    var clOutline = document.getElementById("clOutlineList");
    if (clOutline) clOutline.addEventListener("click", function (e) {
      var m = e.target.closest ? e.target.closest("a[data-cl-month]") : null;
      if (m) {
        e.preventDefault();
        var mon = document.getElementById("cl-month-" + m.getAttribute("data-cl-month"));
        if (mon) {
          if (mon.tagName === "DETAILS") mon.open = true;
          mon.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }
      var a = e.target.closest ? e.target.closest("a[data-cl-target]") : null;
      if (!a) return;
      e.preventDefault();
      var sec = document.getElementById(a.getAttribute("data-cl-target"));
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    // 滚动时高亮当前基准章节(以 rAF 节流,仅在权威基准页生效)
    window.addEventListener("scroll", function () {
      if (authSpyRaf) return;
      authSpyRaf = requestAnimationFrame(function () { authSpyRaf = 0; syncAuthNav(); });
    }, { passive: true });
    // 粘性标签栏的抬升阴影(任何页面都生效)
    window.addEventListener("scroll", onScrollStuck, { passive: true });
    syncTabsStuck();
    // 用户主动滚动/按键时立即解除跳转锁定,恢复实时高亮
    ["wheel", "touchstart", "keydown"].forEach(function (ev) {
      window.addEventListener(ev, function () { authPendingTarget = null; }, { passive: true });
    });
    // ===== 首屏数据分批注入(2026-11-25) =====
    // 脚本标签里只剩 models.js/models-auto.js:本页首屏需要的榜源在这里按 PAGE_EAGER/TAB_DATA 注入,
    // 到齐后双 rAF 出首帧(先让浏览器把加载指示器画出来),再在空闲时取第二批。
    var eagerKeys = (TAB_DATA[CURRENT_TAB] || []).concat(PAGE_EAGER[CURRENT_TAB] || []);
    markLoading();
    ensureData(eagerKeys, function () {
      state.llmMonth = D.llmMonths().slice(-1)[0] || state.llmMonth; // 默认最新月份
      fillLlmMonthSelect();
      // 刷新时间节点:取各源 refreshedAt 最新值;旧数据缺字段时不显示
      var refreshedAt = maxRefreshedAt();
      var ageH = refreshedAgeHours();
      document.getElementById("topMeta").textContent = "快照数据 · FrontierCode " + (D.src.frontiercode ? D.src.frontiercode.updated : "") + " / llm2014 " + (D.src.llm ? D.src.llm.updated : state.llmMonth)
        + (refreshedAt ? " · 刷新于 " + refreshedAt + "(北京时间)" : "")
        + (ageH != null ? " · 距今 " + ageLabel(ageH) : "");
      // 首屏仪表框第三格显示真实数据年龄;超过 24 小时标色提示(快照可能滞后,不是实时数据)
      var ageEl = document.getElementById("snapAge");
      if (ageEl) {
        ageEl.textContent = ageLabel(ageH);
        if (ageH != null && ageH >= 24) ageEl.classList.add("is-stale");
      }
      // 使用双 rAF:先让浏览器绘制 loading 指示器,再在下一帧执行渲染并移除指示器
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          renderPage();
          var loading = document.getElementById("appLoading");
          if (loading) loading.classList.add("is-done");
          setTimeout(function () { if (loading && loading.parentNode) loading.parentNode.removeChild(loading); }, 220);
          // 首屏已出:空闲时补第二批榜源(到齐后修正跨榜筛选)
          scheduleDeferredData();
          // ECharts 按需加载(约 1MB):首屏不需要图表库,故移到首屏渲染之后空闲时预热。
          if (window.requestIdleCallback) window.requestIdleCallback(function () { CH.warmup(); }, { timeout: 2000 });
          else setTimeout(function () { CH.warmup(); }, 1200);
        });
      });
    });
  }

  // 主题切换后图表里的颜色是构建时写进 option 的,需重建当前页;
  // 厂商色(vname 与色点)按主题取不同色值(vendorColors / vendorColorsLight),
  // 也是渲染时写进行内 style 的,故含厂商色的表格同样要重绘。
  window.addEventListener("llm-theme-change", function () {
    var page = document.querySelector(".page.active");
    if (!page) return;
    if (!page.querySelector(".chart") && !page.querySelector(".vname, .vdot")) return;
    renderPage();
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
