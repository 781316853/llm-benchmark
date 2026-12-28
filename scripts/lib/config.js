// 集中配置:数据源 URL / 传输参数 / 校验阈值
// 所有硬编码常量收口于此,便于维护与调参。
"use strict";
const fs = require("fs");
const path = require("path");

// 项目根目录 = 本文件所在位置推导(scripts/lib/config.js 上溯两级)。
// ⚠ 不可改回 process.cwd():根目录是「代码放在哪」的属性,不是「从哪启动」的属性。
// 用启动目录推导时,只要从项目根之外运行任何脚本,DATA_DIR/SOURCES_DIR 就整体错位,而且失败是静默的:
//   ① 别名表找不到 -> 所有模型退化成 vendor=「其他」的自动建档条目(交叉验证拿幽灵条目互比,不报错)
//   ② 源目录找不到 -> 管线注册到 0 个源,却照样打印「完成 0/0 源成功」并写出空的质量报告
//   ③ 写文件时跑到当前目录下新建的 data/(fetch_all.js 还会 mkdirSync 出来)
const ROOT = path.resolve(__dirname, "..", "..");
const DATA_DIR = path.join(ROOT, "data");
const SOURCES_DIR = path.join(ROOT, "scripts", "sources");

// 根目录自检:标志物缺失说明上溯推导错了,立刻报错,不要带着错位路径继续跑。
// 只取管线自身必需的 data/ 与 scripts/(不把 index.html 算进来,避免精简检出时误报)
const ROOT_MARKERS = ["data", "scripts"];
const missingMarkers = ROOT_MARKERS.filter(function (m) { return !fs.existsSync(path.join(ROOT, m)); });
if (missingMarkers.length) {
  throw new Error("项目根目录推导失败:" + ROOT + " 缺少 " + missingMarkers.join(" / ") +
    "(config.js 应位于 <项目根>/scripts/lib/)");
};

// 今日日期(UTC,与原脚本一致)
const TODAY = new Date().toISOString().slice(0, 10);

// 本次抓取时间戳(北京时间 UTC+8,精确到分),写入 data/*.js 的 refreshedAt
const REFRESHED_AT = new Date(Date.now() + 8 * 3600 * 1000)
  .toISOString().slice(0, 16).replace("T", " ");

module.exports = {
  ROOT: ROOT,
  DATA_DIR: DATA_DIR,
  SOURCES_DIR: SOURCES_DIR,
  TODAY: TODAY,
  REFRESHED_AT: REFRESHED_AT,

  // ===== 传输层参数 =====
  transport: {
    userAgent: "Mozilla/5.0 (compatible; llm-benchmark-refresh/1.0)",
    timeoutMs: 30000,        // 单次请求超时(与原脚本一致)
    retries: 3,              // 失败重试次数(指数退避)
    concurrency: 5,          // 全局并发上限
    rateLimitMs: 1500        // 同 host 最小请求间隔
  },

  // ===== 编排模式 =====
  // 'host-parallel' 默认:同 host 串行(限流生效),不同 host 并行
  // 'serial' 全串行 / 'parallel' 全并行(忽略 host,仅受 concurrency 限制)
  pipelineMode: "host-parallel",

  // ===== 渠道优先级(数值越小越权威;合并时高层级分数不被低层级覆盖) =====
  // T1 = 基准官方实测榜 / 站主实测;T2 = 厂商官方发布(论文 / 发布页,经转录);T3 = 第三方聚合站与镜像;
  // T4 = 无出处的转录行(datalearner 详情页部分成绩的 evidence 缺 sourceUrl,无法回溯口径):
  //      按最低层级处理 —— 只补缺失模型,绝不覆盖任何有出处的数据(2026-10-17 取证,见 sources/automationbench.js)。
  // 每个 src 标签对应一个层级;各源合并时按标签查此表定级(见 scripts/lib/mergeByTier.js)。
  srcTiers: {
    official: 1,     // 基准官方榜(tbench.ai / datacurve.ai / benchcad GitHub leaderboard.json)
    selftest: 1,     // 站主实测(llm2014)与官方竞技场/数据集(arena_webdev / arenaofbias / arena_agent)
    paper: 2,        // 基准作者论文评测表(arxiv)
    datalearner: 2,  // 厂商官方发布成绩转录(datalearner 详情页内嵌 results JSON,evidence 带出处)
    "qwen-official": 2, // Qwen 官方博客/模型卡/技术报告人工转录(种子层,仅补缺,见 scripts/lib/official-seeds.js)
    "deepseek-official": 2, // DeepSeek 官方更新页自测分人工转录(种子层,仅补缺,见 https://api-docs.deepseek.com/zh-cn/updates)
    "moonshot-official": 2, // Kimi 官方发布博客自测分人工转录(种子层,仅补缺,见 https://www.kimi.com/en/blog/kimi-k3-1-pro)
    "tencent-official": 2, // 腾讯混元官方发布页自测分人工转录(种子层,仅补缺,见 https://hy.tencent.com/research/hy4)
    "anthropic-official": 2, // Anthropic 官方发布页自测分人工转录(种子层,仅补缺,见 https://www.anthropic.com/claude-fable-and-mythos-5-2)
    "minimax-official": 2, // MiniMax 官方发布页自测分人工转录(种子层,仅补缺,见 https://www.minimax.io/blog/m4)
    "official-auto": 2, // 官方发布页 HTML 表格自动解析的 HLE / GPQA 成绩(scripts/lib/official-scores.js;仅补缺,人工转录优先)
    "llm-stats": 3,  // 第三方聚合站 llm-stats.com
    benchlm: 3,      // 第三方镜像 benchlm.ai
    aa: 3,           // Artificial Analysis 复测口径(benchlm 静态镜像页,分数为 AA 自测、系统性异于官方口径)
    mirror: 3,       // 第三方镜像(snorkel.ai / explainx.ai / steel.dev / aitntnews 等)
    aggregate: 3,    // 其余第三方聚合
    aireleasetracker: 3, // AI Release Tracker 聚合榜(源站只转录公开报告、不复测;仅补缺失模型)
    "datalearner-unsourced": 4 // datalearner 转录但无出处(evidence 缺 sourceUrl):仅补缺,不覆盖有出处数据
  },
  // 合并时同模型跨层级分差超过此值(百分制)在控制台记录,便于人工核对口径差异
  tierConflictDelta: 5,
  // 渠道优先级说明:写入各 data/*.js 的 channelPolicy 字段,供前端脚注引用
  channelPolicy: "渠道优先级:基准官方实测榜 > 厂商官方发布(论文/发布页)> 第三方聚合与镜像;低层级仅补缺失模型与字段,不覆盖高层级分数",

  // ===== 数据源定义 =====
  // 每源的 URL、host 分组(限流用)、传输参数覆盖
  sources: {
    deepswe_v11: {
      url: "https://deepswe.datacurve.ai/artifacts/v1.1/leaderboard-live.json",
      version: "v1.1", host: "deepswe.datacurve.ai", src: "official"
    },
    deepswe_v10: {
      url: "https://deepswe.datacurve.ai/artifacts/v1/leaderboard-live.json",
      version: "v1.0", host: "deepswe.datacurve.ai", src: "official"
    },
    datalearner: {
      // DeepSWE v1.1 补充源(T2 厂商官方发布):只补缺、不覆盖官方榜条目。
      url: "https://www.datalearner.com/benchmarks/deepswe",
      host: "www.datalearner.com", src: "datalearner"
    },
    llm_stats_deepswe: {
      // DeepSWE v1.1 第三方聚合补充(T3):llm-stats 按 0-1 归一化转录,共有模型与官方分差 ≤2 分;
      // 只补官方 / datalearner / 厂商种子 / AI Release Tracker 均未收录的模型。
      url: "https://llm-stats.com/benchmarks/deepswe",
      host: "llm-stats.com", src: "llm-stats"
    },
    llm2014: {
      // llm2014:站主私有题库实测(T1 同级口径),无外部渠道。
      baseCdn: "https://cdn.jsdelivr.net/gh/llm2014/llm_benchmark@main/docs/",
      baseRaw: "https://raw.githubusercontent.com/llm2014/llm_benchmark/main/docs/",
      metaPath: "data/datasets.json",
      host: "cdn.jsdelivr.net", src: "selftest"
    },
    arena_webdev: {
      // Code Arena | WebDev(LMArena):前端 Web 开发权威竞技场,Elo 评分。
      // 官方站 https://arena.ai/leaderboard/code 有 Cloudflare 防护,直接抓取返 403。
      // 主抓源(2026-12-24 起):LMArena 官方排行榜数据集 webdev 子集(latest parquet,category=overall),
      //   ModelScope / Hugging Face / hf-mirror 三源并行,按 leaderboard_publish_date 选最新批次。
      //   ⚠ 2026-11-26~12-24 用的 llmbenchmark.ai 只统计自家 catalog(自述「catalog 中 126 个模型有
      //   LMArena WebDev 成绩」),官方 overall 子集实为 177 行 / 155 个 canonical(2026-12-23),
      //   导致 Claude Opus 5.6、Kimi K3.2 Flash、Seed 2.1 Pro 等 11 个站内已有模型缺 WebDev 列。
      // 回退源:llmbenchmark.ai HTML 每日快照(覆盖不全),再退旧镜像 m.aitntnews.com/arena/code/
      //   (快照长期停在 2026-11-14);仅在官方数据集三镜像全部失败时兜底,不与官方数据混排。
      // 字段:model_name/organization/rating/rating_lower/rating_upper/vote_count/rank/category/
      //   leaderboard_publish_date;rating 为 Elo,rating_lower/upper 为 95% 区间两端。
      url: "https://modelscope.cn/api/v1/datasets/lmarena-ai/leaderboard-dataset/resolve/master/webdev/latest-00000-of-00001.parquet",
      fallbackUrl: "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/resolve/main/webdev/latest-00000-of-00001.parquet",
      mirrorUrl: "https://hf-mirror.com/datasets/lmarena-ai/leaderboard-dataset/resolve/main/webdev/latest-00000-of-00001.parquet",
      datasetUrl: "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset",
      htmlUrl: "https://llmbenchmark.ai/benchmarks/lmarena-webdev",
      legacyUrl: "https://m.aitntnews.com/arena/code/",
      officialUrl: "https://arena.ai/leaderboard/code",
      host: "modelscope.cn", src: "selftest"
    },
    arenaofbias: {
      // 亿模亿样 · 模型效果对比(gallery.arenaofbias.icu):前端作品社区盲评 Elo 竞技场。
      // 站点为客户端渲染的静态站,本源直接抓其页面运行时调用的公开 API。
      // by=config 为「按配置」榜(每行 = 模型 × 推理强度一档),由本源按模型取最高分档汇总。
      // 渠道:源站即该竞技场唯一官方榜(T1 口径,社区盲评无厂商发布渠道)。
      url: "https://api.arenaofbias.icu/api/leaderboard?by=config",
      boardUrl: "https://gallery.arenaofbias.icu/#/leaderboard",
      host: "api.arenaofbias.icu", src: "selftest"
    },
    arena_agent: {
      // Agent Arena(LMArena,arena.ai/leaderboard/agent):真实智能体会话的净提升榜。
      // 官方站有 Cloudflare 防护(直抓 403);官方发布排行榜数据集 lmarena-ai/leaderboard-dataset,
      // agent 子集为 parquet(IPS 净提升、CI、会话数、观测数)。
      // 镜像:ModelScope / Hugging Face / hf-mirror 三源并行抓取,按 leaderboard_publish_date
      //   选最新批次 —— ModelScope 镜像可能滞后(2026-11-17 实测仍停 11-11,HF 已到 11-15),
      //   不能只把它当主源、失败才切备源。⚠ 不用 m.aitntnews.com 的 HTML 快照:它丢失负分符号。
      // 渠道:数据集由榜单主办方 LM Arena 自己发布(T1 口径,无厂商发布渠道)。
      url: "https://modelscope.cn/api/v1/datasets/lmarena-ai/leaderboard-dataset/resolve/master/agent/latest-00000-of-00001.parquet",
      fallbackUrl: "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/resolve/main/agent/latest-00000-of-00001.parquet",
      mirrorUrl: "https://hf-mirror.com/datasets/lmarena-ai/leaderboard-dataset/resolve/main/agent/latest-00000-of-00001.parquet",
      datasetUrl: "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset",
      officialUrl: "https://arena.ai/leaderboard/agent",
      host: "modelscope.cn", src: "selftest"
    },
    // ===== 权威基准测试(「权威基准测试」标签页)=====
    // Terminal-Bench(主榜/3.0/2.1)与 NL2Repo 计入总览/综合分/命中数,其余仅在权威页展示。
    tbench: {
      // Terminal-Bench(斯坦福/Laude):终端命令行 Agent 评测,66 任务。
      // 服务端渲染 HTML 表格(rank/model+effort/agent/解决率±CI/日期/tokens/成本)。
      // ⚠ 2026-12 起站点改版:旧版本路由 /leaderboard/terminal-bench/<ver> 全部 308 跳回首页,
      //   版本号只能从首页标题自动探测(见 scripts/sources/tbench.js 的 detectVersion)。
      //   故 url 固定取首页,version 仅作探测失败时的兜底默认值,不再需要人工随版本改。
      url: "https://www.tbench.ai/",
      version: "4.1", host: "www.tbench.ai", src: "official"
    },
    tbscience: {
      // Terminal-Bench-Science 0.1:科研工作流 70 任务(每任务 3 次试验,共 210 次运行)。
      // 主源:Harbor Hub 官方榜(数据集 terminal-bench-science 的 v0-1-eval 榜单,由 Stanford / Harbor /
      //   Laude 托管)。页面为 Next.js 客户端渲染,行数据需调用 Server Action「fetchLeaderboardWithRows」;
      //   action id 随构建变化,运行时从页面脚本块自发现,榜单 id 从页面 RSC 数据中提取。
      // 回退:explainx 博客镜像表(T3,仅 9 条旧模型,与官方公告 0.1 数值一致)。
      // 补充:厂商官方发布自测分走种子层(T2,如 anthropic-official),AI Release Tracker 聚合(T3)最后补缺,
      //   两者都只补官方榜未收录的模型。
      url: "https://hub.harborframework.com/datasets/terminal-bench-science/terminal-bench-science/latest?tab=leaderboard&leaderboard=v0-1-eval",
      version: "0.1", host: "hub.harborframework.com", src: "official",
      leaderboard: "v0-1-eval",
      datasetUrl: "https://hub.harborframework.com/datasets/terminal-bench-science/terminal-bench-science/latest",
      officialUrl: "https://www.terminal-bench-science.ai/",
      announcementUrl: "https://www.terminal-bench-science.ai/announcement",
      explainxUrl: "https://www.explainx.ai/blog/terminal-bench-science-ai-scientific-research-benchmark-august-2026"
    },
    osworld: {
      // OSWorld 2.0(xlang-ai):长时程桌面计算机使用 108 任务。
      // 主源 datalearner 详情页(T2 厂商官方发布,partial score 口径);
      // 官方站 os-world-v2.xlang.ai 会跳转论文,以 leaderboard.steel.dev 镜像(T3)为补充,
      // 镜像条目为「系统级(模型+工具策略)」粒度,单独追加、不与主源同键合并。
      url: "https://leaderboard.steel.dev/leaderboards/osworld-2/",
      host: "leaderboard.steel.dev", src: "mirror",
      officialUrl: "https://osworld-v2.xlang.ai/"
    },
    datalearner_osworld: {
      // OSWorld 2.0 主源:datalearner 详情页(内嵌 results JSON,厂商官方发布成绩,partial 口径)。
      url: "https://www.datalearner.com/benchmarks/osworld-2",
      host: "www.datalearner.com", src: "datalearner"
    },
    lastexam: {
      // Agents' Last Exam(UC Berkeley RDI)v1.1:122 个公开任务,55 细分行业 / 13 行业组。
      // 官方榜单为 Next.js 客户端渲染,数据走同域 API(T1);llm-stats 聚合表(T3)仅补缺。
      url: "https://llm-stats.com/benchmarks/agents-last-exam",
      apiUrl: "https://agents-last-exam.org/api/demo/leaderboard/v1.1",
      host: "agents-last-exam.org", src: "llm-stats",
      version: "v1.1",
      officialUrl: "https://agents-last-exam.org/leaderboard"
    },
    datalearner_lastexam_v11: {
      // ALE v1.1 补充源(T2):datalearner 的 v1.1 独立页,厂商官方发布成绩转录。
      // 与 v1.0 页(152 题)分属不同任务集,不可混算。
      url: "https://www.datalearner.com/benchmarks/agents-last-exam-v1-1",
      host: "www.datalearner.com", src: "datalearner"
    },
    datalearner_lastexam: {
      // ALE v1.0 历史榜(152 题):仅供版本切换保留,不与 v1.1 比较。
      url: "https://www.datalearner.com/benchmarks/agents-last-exam",
      host: "www.datalearner.com", src: "datalearner"
    },
    automationbench: {
      // AutomationBench(Zapier):跨应用业务工作流智能体基准,600 个公开任务 / 47 个模拟 SaaS 工具 /
      //   6 个业务域(销售/营销/运营/客服/财务/HR),按最终环境状态的确定性断言计分(非 LLM-as-judge)。
      // 官方 zapier.com/benchmarks 原始 HTML 只服务端渲染 Top 10(其余行由前端「See 85 more」展开),
      //   且官方主榜另用未公开的 held-out 私有任务集,单请求取不到全表 → 官方页仅作来源链接。
      // 故按渠道层级合并:datalearner 详情页(T2 厂商官方发布成绩转录)为主源,
      //   llm-stats 聚合表(T3)与 benchlm.ai 镜像(T3)为补充源。
      url: "https://llm-stats.com/benchmarks/automationbench",
      host: "llm-stats.com", src: "llm-stats",
      officialUrl: "https://zapier.com/benchmarks",
      repoUrl: "https://github.com/zapier/AutomationBench"
    },
    datalearner_automationbench: {
      // AutomationBench 主源:datalearner 详情页(内嵌 results JSON,厂商官方发布成绩转录)。
      url: "https://www.datalearner.com/benchmarks/automation-bench",
      host: "www.datalearner.com", src: "datalearner"
    },
    automationbench_benchlm: {
      // AutomationBench 补充源(T3):benchlm.ai 镜像(内嵌 __NEXT_DATA__ JSON)。
      url: "https://benchlm.ai/benchmarks/automationbench",
      host: "benchlm.ai", src: "benchlm"
    },
    arcagi3: {
      // ARC-AGI-3(ARC Prize):交互式智能体推理,135 环境,RHAE 评分。
      // 官网 arcprize.org/leaderboard 默认表缺 2026-07 后新成绩;
      // 主源 datalearner 详情页(T2 厂商官方发布,Standard harness 口径),llm-stats 聚合表(T3)为补充。
      url: "https://llm-stats.com/benchmarks/arc-agi-3",
      host: "llm-stats.com", src: "llm-stats",
      officialUrl: "https://arcprize.org/leaderboard"
    },
    datalearner_arcagi3: {
      // ARC-AGI-3 主源:datalearner 详情页(内嵌 results JSON,厂商官方发布成绩,Standard harness 口径)。
      url: "https://www.datalearner.com/benchmarks/arc-agi-3",
      host: "www.datalearner.com", src: "datalearner"
    },
    benchcad: {
      // BenchCAD:程序化 CAD 生成基准(17,900 个 CadQuery 程序 / 106 类工业零件 / 47 项工程标准)。
      // 结构化 JSON:leaderboard.json,三任务 vision2code/visionqa/codeqa,主指标 Vision2Code total(0-1)。
      // 渠道:官方 GitHub 榜 = T1,无更高优先级渠道。
      url: "https://raw.githubusercontent.com/BenchCAD/BenchCAD-main/main/leaderboard.json",
      repoUrl: "https://github.com/BenchCAD/BenchCAD-main",
      boardUrl: "https://benchcad.com/",
      host: "raw.githubusercontent.com", src: "official"
    },
    benchcad21: {
      // BenchCAD 2.1 Core(2026-11-05 发布的 2.1 协议):100 道 held-out 题 / 6 个 CAD·PCB 任务,
      // 分数 0-1;官方榜单页内嵌两张表:标准 2.1 harness(60 轮 / 50 万输出 token / 推理跨轮保留)
      // 与自定义 harness(Claude Code / Codex 等,跨 harness 不可比)。
      // ⚠ 官方明确 2.1 与 2.0/1.0 分数不可比,故独立源/独立章节,不改写旧 BenchCAD(1.0)数据。
      // 渠道:benchcad.com 官方榜 = T1;GitHub 仅有参考结果与发布说明,不含完整 2.1 榜单。
      url: "https://benchcad.com/leaderboard",
      boardUrl: "https://benchcad.com/leaderboard",
      blogUrl: "https://benchcad.com/blog/benchcad-2-1",
      repoUrl: "https://github.com/BenchCAD-org/benchcad-2-main",
      host: "benchcad.com", src: "official"
    },
    apex: {
      // APEX-1(AI Productivity Index,Mercor):官方榜为 Next.js 页面,
      // 榜单数据在 __NEXT_DATA__.props.pageProps.leaderboardData(见 scripts/sources/apex.js)。
      // 隐藏 held-out 集 400 题(投行/咨询/律所/全科医生各 100),每题每模型 8 次,
      // 专家 rubric + LM judge 评分;Mean Score 为主排序指标,Pass@1 为单次尝试满分率。
      // 仅「权威基准测试」页展示,不计入综合分与命中数。
      url: "https://www.mercor.com/apex/apex-v1-leaderboard/",
      host: "www.mercor.com", src: "official",
      officialUrl: "https://www.mercor.com/apex/apex-v1-leaderboard/"
    },
    hle: {
      // Humanity's Last Exam(前沿知识广度,2500 题):官方 lastexam.ai(CAIS/Scale AI)。
      // 统一无工具(闭卷)口径:主源 datalearner 只取「无工具」行(T2 厂商官方发布),
      // AA 无工具复测镜像为补充源(T3,仅补缺);由 scripts/sources/hle.js 按渠道层级合并。
      // ⚠ 页面首屏只内嵌前 30 条(其余滚动加载),故抓取走 apiUrl 分页取全量;
      //   url 仅作溯源展示,不要改回用页面 HTML 解析。
      url: "https://www.datalearner.com/benchmarks/hle",
      apiUrl: "https://www.datalearner.com/api/get-benchmark-detail/hle",
      host: "www.datalearner.com", src: "datalearner",
      officialUrl: "https://lastexam.ai/"
    },
    hle_diamond: {
      // HLE-Diamond:Humanity's Last Exam 的 1,000 题精炼子集(500 推理 + 500 知识),
      // ⚠ 与原 HLE(2500 题全量)/ HLE-Rolling / HLE-Verified 是**不同题集**,分数不可直接比较。
      // 主源:benchlm.ai 镜像页(内嵌 __NEXT_DATA__,含全量无工具 high reasoning 成绩);
      // 原源 lastexam.ai/blog/hle-diamond 只有博客图,无结构化接口,故以 benchlm 为主源而非补充源。
      // 站点 2026-11-26 起以本榜取代原 HLE 计分位置(原全量 HLE 文件保留、不再加载)。
      url: "https://benchlm.ai/benchmarks/hle-diamond",
      host: "benchlm.ai", src: "benchlm",
      officialUrl: "https://lastexam.ai/blog/hle-diamond",
      version: "1.0", tasks: 1000,
      // 补充源(2026-12-02 起):主源 benchlm 只覆盖 25 个模型,下列两源按
      // createTierMerger 的 fillOnly 只补主源缺失的模型 —— 已收录模型一律不动(不覆盖分数、不回填字段)。
      supp: {
        // datalearner HLE-Diamond 详情 API:同题集、全档位(max/xhigh/high/medium/low/thinking),
        // 带 evidence 与发布日期;转录自发布方成绩(T2)。
        datalearnerUrl: "https://www.datalearner.com/api/get-benchmark-detail/hle-diamond",
        // BenchLeader 的 AA 复测榜页:页面表格只渲染前 60 行,但 RSC payload 里嵌着全量
        // 201 个配置(119 个模型);「Show 100 more」是前端 visibleCount 展开,不是请求。
        // 本源解析 RSC 取全量、每模型取最高档,并只保留已登记 canon 的模型(甲案)。
        aaUrl: "https://www.benchleader.com/benchmarks/aa_hle_diamond"
      }
    },
    gpqa_diamond: {
      // GPQA Diamond:研究生级科学问答(物理/化学/生物),无工具口径。
      // 主源:benchlm.ai 镜像页(__NEXT_DATA__ 内嵌全量表:score 为原始正确率,%);
      // 与 HLE-Diamond 同源同渠道,供总览矩阵与「权威基准测试」页展示。
      url: "https://benchlm.ai/benchmarks/gpqa-diamond",
      apiUrl: "https://www.datalearner.com/api/get-benchmark-detail/gpqa-diamond",
      host: "www.datalearner.com", src: "datalearner",
      officialUrl: "https://github.com/idavidrein/gpqa",
      version: "diamond"
    },
    // ===== 2026-11-27 新增:推理与知识组三个权威榜 =====
    // 三者同为 benchlm.ai 榜单页(__NEXT_DATA__ 内嵌全量榜)单源,故共用
    // scripts/lib/benchlmBoardSource.js 工厂;仅「权威基准测试」页展示,不计入综合分与命中数。
    arc_agi_2: {
      // ARC-AGI-2(ARC Prize · 抽象与推理语料 v2):半私有集 120 题网格变换谜题,
      // 每题需从示例网格推断规则再套用到新网格,官方按推理档位分别报分(同模型多档)。
      // 与 ARC-AGI-1(同榜另一列)/ ARC-AGI-3(交互式,站内已收录)是不同测试,分数不可互比。
      url: "https://benchlm.ai/benchmarks/arc-agi-2",
      host: "benchlm.ai", src: "benchlm",
      officialUrl: "https://arcprize.org/arc-agi/2",
      version: "ARC-AGI-2", tasks: 120
    },
    frontiermath_v2: {
      // FrontierMath v2 Tiers 1-3(Epoch AI):285 道私有高难数学题,允许用 Python 迭代求解,
      // 主指标为私有集通过率(%)。与 Tier 4(41 题极限难度)是同一基准的不同难度档,
      // 站内只收 Tiers 1-3 主榜(Tier 4 头部已饱和到 100 分,区分度不足)。
      url: "https://benchlm.ai/benchmarks/frontiermathv2tiers13",
      host: "benchlm.ai", src: "benchlm",
      officialUrl: "https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2",
      version: "v2 (Tiers 1-3)", tasks: 285
    },
    critpt: {
      // CritPt(Critical Physics Tasks):研究级物理推理,主指标为正确率(%)。
      // ⚠ 该指标由 Artificial Analysis 自建自测并经 benchlm 转录,AA 官网在本机网络下不可达,
      //   故 officialUrl 留空、只挂 benchlm 榜页,避免填一个未核实过的地址。
      url: "https://benchlm.ai/benchmarks/critpt",
      host: "benchlm.ai", src: "benchlm",
      version: "2026"
    },
    hle_aa: {
      // HLE 补充源(T3):Artificial Analysis 无工具复测口径的 benchlm 镜像页(内嵌 JSON,240+ 模型)。
      // AA 为自家 harness 复测,分数系统性低于厂商官方口径约 5 分;仅用于补官方渠道未收录的模型
      // (GPT-5.6 Terra/Luna、Grok 4.6、Gemini 3.8/3.7 Flash、Muse Spark 1.3 等),
      // src=aa 徽标区分;重叠模型由 T2 厂商分覆盖。
      url: "https://benchlm.ai/benchmarks/aahle",
      host: "benchlm.ai", src: "aa"
    },
    nl2repo: {
      // NL2Repo-Bench(长程仓库生成·编码 Agent,103 任务):官方 multimodal-art-projection/NL2RepoBench。
      // 渠道优先级(T2 厂商官方发布 > T3 第三方聚合):主源为官方论文评测表
      //   (arxiv 2512.12730v2 Table 2,基准作者官方 OpenHands 协议)与 datalearner 详情页
      //   (厂商官方发布成绩,如 DeepSeek-V4-Flash 54.2);
      // llm-stats 聚合表与 benchlm.ai 镜像(收录 Ornith 系列 / Claude Opus 4.5 / Qwen3.6 Max preview 等)
      //   为补充源,由 scripts/sources/nl2repo.js 按渠道层级合并。
      url: "https://llm-stats.com/benchmarks/nl2repo",
      host: "llm-stats.com", src: "llm-stats",
      officialUrl: "https://github.com/multimodal-art-projection/NL2RepoBench"
    },
    nl2repo_paper: {
      // NL2Repo 官方论文评测表(T2;arxiv HTML 版 Table 2,Overall Pass@1 %)。
      url: "https://arxiv.org/html/2512.12730v2",
      host: "arxiv.org", src: "paper"
    },
    datalearner_nl2repo: {
      // datalearner NL2Repo-Bench 详情页(T2 厂商官方发布成绩;当前与 llm-stats 条目重复,作前向补充)。
      url: "https://www.datalearner.com/benchmarks/nl2repo-bench",
      host: "www.datalearner.com", src: "datalearner"
    },
    nl2repo_benchlm: {
      // NL2Repo 补充源(T3):benchlm.ai 镜像(内嵌 __NEXT_DATA__ JSON,33 模型)。
      url: "https://www.benchlm.ai/benchmarks/nl2repo",
      host: "www.benchlm.ai", src: "benchlm"
    },
    programbench: {
      // ProgramBench(cleanroom 程序重建·编码 Agent,200 任务):官方 programbench.com 服务端渲染
      // HTML 表格(rank/model(+effort)/agent/Resolved%/Almost%/Cost/Samples);主指标只收 Almost,
      // Fully Resolved 与 Raw Pass Rate 不再入库(区分度低/口径混杂)。官方扩展页同榜兜底。
      url: "https://programbench.com/",
      extendedUrl: "https://programbench.com/extended/",
      host: "programbench.com",
      officialUrl: "https://programbench.com/"
    },
    programbench_datalearner: {
      // ProgramBench 补充源(T2):datalearner 详情接口的 Almost resolved 协议
      // (results[].evalResult 即 Almost %,含厂商官方发布成绩转录);只补官方榜缺失模型。
      url: "https://www.datalearner.com/api/get-benchmark-detail/programbench?protocolCode=programbench-almost-resolved",
      host: "www.datalearner.com", src: "datalearner"
    },
    vals_vibe_code: {
      // Vibe Code Bench(Vals AI):从零构建 Web 应用的真实编码 Agent 实测,每份规格配
      // 20-60 条自动化测试,隐藏测试判定;主指标准确率(%),另记每测试平均成本($)与平均耗时(s)。
      // 页面为 Astro 服务端渲染 props 内嵌 benchmarkView JSON(metadata.benchmark_id=vibe_code_bench),
      // 单请求即得全表。
      // ⚠ 源站 /vibe-code 会自动跳到当前版本:2026-12-03 起从 v1.1(134 模型、benchmark_id
      //   vibe_code_bench)切到 v1.1.1(53 模型、benchmark_id 带 _v1_1_1 后缀、metadata.family
      //   仍为 vibe_code_bench)。两版分数不可混比,故解析端按「id 或 family 以基准前缀开头」判定;
      //   旧版严格相等会导致源站一升级就永久沿用旧快照(2026-12-04 实测的故障点)。
      // 渠道:该榜即 Vals AI 自建自测的官方榜(T1),无更高优先级渠道可合并。
      // 用途:仅「权威基准测试」页展示,不计入综合分与命中数(VCB-1-100 已于 2026-11-09 整体下线)。
      url: "https://www.vals.ai/benchmarks/vibe-code",
      host: "www.vals.ai", src: "official",
      officialUrl: "https://www.vals.ai/benchmarks/vibe-code"
    },
    vals_index: {
      // Vals Index v2.2(Vals AI):金融 / 编码 / 法律 / 税务四类 Agent 任务按行业占美国 GDP 权重
      // 合成的单一经济影响分;页面同为 Astro 服务端渲染 benchmarkView(metadata.benchmark_id=vals_index)。
      // 渠道:Vals AI 自建自测的官方榜(T1)。用途:仅「权威基准测试」页展示,不计入综合分与命中数。
      url: "https://www.vals.ai/benchmarks/vals_index",
      host: "www.vals.ai", src: "official",
      officialUrl: "https://www.vals.ai/benchmarks/vals_index"
    },
    vals_finance_agent: {
      // Finance Agent v2.1(Vals AI):核心金融分析师任务(研究、建模、估值)的 Agent 实测;
      // 源站 benchmark_id=finance_agent_v2_1。渠道:Vals AI 官方榜(T1)。仅展示,不计入综合分与命中数。
      url: "https://www.vals.ai/benchmarks/fabv2-1",
      host: "www.vals.ai", src: "official",
      officialUrl: "https://www.vals.ai/benchmarks/fabv2-1"
    },
    vals_finance_index: {
      // Vals Finance Index(Vals AI):金融各子行业按美国 GDP 权重合成的 Agent 金融能力指数;
      // 源站 benchmark_id=finance_index。渠道:Vals AI 官方榜(T1)。仅展示,不计入综合分与命中数。
      url: "https://www.vals.ai/benchmarks/finance_index",
      host: "www.vals.ai", src: "official",
      officialUrl: "https://www.vals.ai/benchmarks/finance_index"
    },
    vals_emb: {
      // Excel Modeling Benchmark v1.1(Vals AI):基于 Excel 的财务建模任务 Agent 实测;
      // 源站 benchmark_id=emb_v1_1。渠道:Vals AI 官方榜(T1)。仅展示,不计入综合分与命中数。
      url: "https://www.vals.ai/benchmarks/emb-v1-1",
      host: "www.vals.ai", src: "official",
      officialUrl: "https://www.vals.ai/benchmarks/emb-v1-1"
    },
    vals_tax_agent: {
      // Tax Agent Bench(Vals AI):研究级美国企业税务问题的 Agent 实测;
      // 源站 benchmark_id=tax_agent_bench。渠道:Vals AI 官方榜(T1)。仅展示,不计入综合分与命中数。
      url: "https://www.vals.ai/benchmarks/tax_agent_bench",
      host: "www.vals.ai", src: "official",
      officialUrl: "https://www.vals.ai/benchmarks/tax_agent_bench"
    },
    posttrainbench: {
      // Posttrain Bench v1.2(posttrainbench.com):CLI agent 对开源基座做后训练的评测;
      // 成绩发布为 scores-v1.2.js 的 window.SCORES_DATA_V12(纯 JSON 赋值),
      // 按 6 个 benchmark 官方权重加权 → 4 个基座平均 = Avg。渠道:官方榜(T1)。
      // 用途:仅「权威基准测试」页展示,不计入综合分与命中数。
      url: "https://posttrainbench.com/scores-v1.2.js",
      host: "posttrainbench.com", src: "official",
      officialUrl: "https://posttrainbench.com/"
    },
    frontiercs: {
      // FrontierCS 2(frontier-cs.org):CS 研究型任务——论文关键贡献从官方仓库删除,agent 写回,
      // 隐藏 workload 全指标超过人类参考才算 pass。数据以 JS 对象字面量放在 fcs2-data.js
      // (MODELS / ECI=FCI / PASS=pass rate),按字面量求值提取。渠道:官方榜(T1)。
      // 用途:仅「权威基准测试」页展示,不计入综合分与命中数。
      url: "https://frontier-cs.org/assets/js/fcs2-data.js",
      host: "frontier-cs.org", src: "official",
      officialUrl: "https://frontier-cs.org/"
    },
    designarena: {
      // DesignArena(designarena.ai):设计作品人工投票竞技场,Bradley-Terry Elo;
      // Next.js 服务端渲染的 flight payload 内嵌 seed.boards JSON(转义片段)。
      // 渠道:官方榜(T1)。用途:仅「权威基准测试」页展示,不计入综合分与命中数。
      url: "https://www.designarena.ai/leaderboard?board=code&section=overall",
      host: "www.designarena.ai", src: "official",
      officialUrl: "https://www.designarena.ai/leaderboard"
    },
    frontierrsi: {
      // FrontierRSI v1.1(frontier-rsi.org):27 个 RSI 任务(预训练/后训练/推理/内核),
      // agent 实际改进后按 reward 0-1 打分;数据在 data.js 的 window.FRSI。
      // 渠道:官方榜(T1)。用途:仅「权威基准测试」页展示,不计入综合分与命中数。
      url: "https://frontier-rsi.org/data.js",
      host: "frontier-rsi.org", src: "official",
      officialUrl: "https://frontier-rsi.org/"
    },
    vals_codemigration: {
      // Code Migration(Vals AI):40 个仓库(30 CLI + 10 COBOL)跨语言重写,隐藏测试判定;
      // 主指标准确率(%),另记每测试平均成本($)与平均耗时(s);源站未公开 harness 字段。
      // 页面同为 Astro 服务端渲染 props 内嵌 benchmarkView JSON,单请求即得全表。
      // 渠道:该榜即 Vals AI 自建自测的官方榜(T1);仅「权威基准测试」页展示,不计入综合分与命中数。
      url: "https://www.vals.ai/benchmarks/code-migration",
      host: "www.vals.ai", src: "official",
      officialUrl: "https://www.vals.ai/benchmarks/code-migration"
    },
    cursorbench: {
      // CursorBench(Cursor 官方):在 Cursor 自家 agent harness 上评测「来自真实 Cursor 会话的
      // 模糊、跨文件任务」,约 52 条 model×推理档位配置。
      // 官方页服务端渲染 HTML 表格(Model | Score% | Cost/task | Tokens/task | Steps/task),
      // 单请求即得全表;页面散点图为模型级视图(每模型取最优档),与表格是同一批数据的两种视图。
      // 渠道:唯一官方榜(T1),无更高优先级渠道可合并。仅展示,不计入综合分与命中数
      // (口径绑定 Cursor 自家 harness,与站内其他基准的 harness/协议不可比)。
      // ⚠ 任务集版本随上游迭代(4.0 -> 4.1 为 2026-11-18 改指令跟随题并放宽 agent 时限),
      //   版本号由页面正文标题/meta 自动探测(见 scripts/sources/cursorbench.js 的 detectVersion),
      //   此处的 version 仅作探测失败时的兜底默认值。
      url: "https://cursor.com/cursorbench",
      host: "cursor.com",
      version: "4.1",
      officialUrl: "https://cursor.com/cursorbench"
    },
    frontiercode: {
      // FrontierCode 2.0(Cognition 官方):生产级代码质量评测,任务由 20+ 资深开发者制作
      // (每任务投入 40+ 小时),评估端到端代码质量(correctness/test quality/scope discipline/
      // style/codebase standards 的 mergeability)。
      // 榜单页为客户端渲染(原始 HTML 仅 ld+json 吐 Top10),真实数据在同域静态 JSON:
      // 2.0 端点单请求即得全部模型 × 各 effort × main(132 题)子集扁平结构,
      // 每条含 new_score/correct/cost/tokens/flagged_rate 等。主榜口径沿用 1.1 的逐条反推校验:
      //   score = main 子集下各 effort 的 new_score 取最大(对官方 Top10 精确命中)。
      // 旧端点 frontiercode-leaderboard/data.json 仍为 v1/v1.1,解析器保留回退兼容。
      // 渠道:唯一官方榜(T1)。仅展示,不计入综合分与命中数(harness 绑定各厂商自家 CLI,口径不可比)。
      url: "https://cognition.com/data/frontier-code-2.0/data.json",
      host: "cognition.com",
      version: "2.0",
      officialUrl: "https://cognition.com/frontiercode",
      boardUrl: "https://cognition.com/frontiercode"
    },
    frontiercode_v11: {
      // FrontierCode 1.1 历史榜(main 100 题),用于权威页版本切换保留。
      // 旧端点同时含 v1 / v1_1 两版,解析器取 v1_1。
      url: "https://cognition.com/data/frontiercode-leaderboard/data.json",
      host: "cognition.com",
      version: "1.1",
      officialUrl: "https://cognition.com/frontiercode",
      boardUrl: "https://cognition.com/frontiercode"
    },
    frontiercode_aa: {
      // FrontierCode-AA 2.0(Artificial Analysis 按自有协议复测 Cognition FrontierCode 2.0):
      // 132 道真实开源仓库任务,按维护者是否愿意合并改动评分,用于 AA Intelligence Index v5。
      // 与 Cognition 官方 FrontierCode 2.0 的 harness / 尝试次数 / 口径不同,分数不可直接比较,
      // 故独立源、独立章节展示。
      // 官方页 artificialanalysis.ai 在当前网络不可达(同 critpt 的情况),主源为 BenchLeader 镜像页
      // (benchleader.com/zh/benchmarks/aa_frontiercode_20,每小时重读 AA 公布结果);
      // 页面为 Next.js App Router,RSC 流中 RankedBoard 的 props.rows[] 含全部 model×effort 配置。
      // 渠道:AA 为独立第三方评测机构,但数据经 BenchLeader(T3)转录,按聚合镜像入库。
      // 用途:仅「权威基准测试」页展示,不计入综合分与命中数。
      url: "https://www.benchleader.com/zh/benchmarks/aa_frontiercode_20",
      host: "www.benchleader.com",
      version: "2.0",
      tasks: 132,
      src: "aggregate",
      officialUrl: "https://artificialanalysis.ai/evaluations/frontiercode-2-0",
      boardUrl: "https://www.benchleader.com/zh/benchmarks/aa_frontiercode_20"
    },
    frontierswe: {
      // FrontierSWE v2(Epoch AI / The Proximal Team):34 个真实技术领域的超长周期软件工程任务
      // (实现 / 性能优化 / 科学计算 / 视觉推理 / AI 研究),每任务 5 次试验、单次最长 20 小时,
      // 所有模型在基准自带的极简 agent harness「proximus」内以最高推理强度运行。
      // 官方站为 Next.js:榜单表只服务端渲染「每厂商最佳」10 行,全部模型的
      // mean@5 / best@5 / worst@5 / 平均成本 / 墙钟耗时在 RSC 流
      // (self.__next_f.push 文本块)内,本源拼接后按 "best"/"mean"/"worst":[{"model": 锚点提取。
      // 渠道:该榜即 Epoch AI 自建自测的官方榜(T1),无更高优先级渠道可合并。
      // 用途:仅「权威基准测试」页展示,不计入综合分与命中数(超长周期任务集,量纲与其他基准不可比)。
      url: "https://www.frontierswe.com/",
      host: "www.frontierswe.com",
      version: "v2",
      src: "official",
      officialUrl: "https://www.frontierswe.com/",
      blogUrl: "https://www.frontierswe.com/blog/v2",
      epochUrl: "https://epoch.ai/benchmarks/frontierswe"
    },
    tbench_v3: {
      // Terminal-Bench 3.0(斯坦福/Laude,74 任务):线上 tbench.ai 3.0 路由已并入 4.0,
      // 以 snorkel.ai 全量 12 条 agent×model 榜单为主(服务端渲染 HTML 表格)。
      // 渠道:官方 3.0 榜已下线,snorkel.ai 为唯一可用 T3 镜像(无厂商发布渠道)。
      url: "https://snorkel.ai/leaderboard/terminal-bench-3-0/",
      host: "snorkel.ai", src: "mirror",
      version: "3.0"
    },
    tbench_v21: {
      // Terminal-Bench 2.1(斯坦福/Laude,89 任务):主源为 datalearner 详情页(T2 厂商官方发布,
      // 内嵌 results JSON,含模式/发布时间/参数量);llm-stats 聚合表(T3,0-1 自报分)为补充,
      // 由 scripts/sources/tbench_v21.js 按渠道层级合并。
      url: "https://llm-stats.com/benchmarks/terminal-bench-2.1",
      host: "llm-stats.com", src: "llm-stats",
      officialUrl: "https://www.tbench.ai/news/terminal-bench-2-1"
    },
    datalearner_tbench40: {
      // datalearner TB 4.0 详情页(T2):作为 tbench.ai 官方榜(T1)的补充源,只补缺、不覆盖官方条目。
      url: "https://www.datalearner.com/benchmarks/terminal-bench-4-0",
      host: "www.datalearner.com", src: "datalearner"
    },
    datalearner_tbench21: {
      // datalearner TB 2.1 详情页(T2 厂商官方发布):tbench_v21 主源(llm-stats 为 T3 补充)。
      url: "https://www.datalearner.com/benchmarks/terminal-bench-2-1",
      host: "www.datalearner.com", src: "datalearner"
    },
    // ===== ModelDial 雷达(独立标签页;计入总览综合分(计分组之一)与命中数)=====
    modeldial: {
      // ModelDial 雷达(modeldial.com):第三方独立实测的编码智能体能力榜,config 粒度(model×推理强度)。
      // 雷达页主榜使用 overview.json 的 snapshot.entries(五轴快照,CC BY 4.0),单请求即得全榜 config
      // 与综合分(条数随源站扩榜而变,不在注释与文案里写死);
      // 综合分 = 后端与测试 25% + 前端与交互 20% + 自主交付 25% + 视觉审美 15% + 可维护性 15%
      //   (v3,score_policy b25-f20-mc25-a15-m15,2026-11-30 起;第三轴由「知识与推理」换成
      //   「自主交付」mainline_closure_score,权重同步调整。旧 v2 为 b20-f25-k35-a10-m10。)
      // ⚠ 轴名与权重都从 score_policy 现算(见 scripts/sources/modeldial.js 的 policyWeights),
      //   源站再换版本时只改解析,不要再把数字写死到前端文案里。
      // ⚠ overview.json 的 model_id 可能是内部代号(实测 MiniMax-M78 => MiniMax M4),
      //   归一键取 displayNames[model_id],modelId 仅留作溯源。
      // 旧版 latest.json(overallRankings,3 轴 40/30/30)已不足以表达页面主榜:新模型(Gemini 4 Carbon)
      // 的 three_axis 分为空,外部产品(Gemini 4 Argon)也只在 overview 快照里。
      // 渠道:该站自建 harness 自测,无更高优先级渠道可合并,按 T3 第三方评测处理(src=aggregate)。
      // 注:成本/耗时取 metrics[candidateId].overall(五轴汇总口径);外部产品为自报耗时、费用常缺。
      url: "https://modeldial.com/data/overview.json",
      host: "modeldial.com", src: "aggregate",
      radarUrl: "https://modeldial.com/radar",
      methodUrl: "https://modeldial.com/method"
    },
    // ===== AI 十项全能·定时挑战赛(octathlon.wendystars.com;独立第三方限时 Agent 实测)=====
    octathlon: {
      // 主办方 wendystars(个人站),不是被评厂商之一;测的是「模型 + 各自 agent harness」
      // (Claude Code / Codex / Qwen Code / Kimi Code / ZCode / OpenCode 等),推理强度默认 xhigh。
      // 13 题 / 10 类:7 道标准评判题由程序校验,6 道主动设计题由 Claude Opus 5.5 与 GPT 6.1 Sol
      // 各评一次取平均;每题折算 0-100,类别权重各 10%(类内平分),总分 0-100。
      // 站点为 Vite 静态站,页面运行时从 /decathlon/data/ 读取 models/tasks/scores 三份公开 JSON,
      // 本源直接抓这三份接口;榜单条数随源站扩榜而变,不在注释与文案里写死。
      // 渠道:该站自建自测,无更高优先级渠道可合并,按 T3 第三方评测处理(src=aggregate)。
      url: "https://octathlon.wendystars.com/decathlon/data/scores.json",
      modelsUrl: "https://octathlon.wendystars.com/decathlon/data/models.json",
      tasksUrl: "https://octathlon.wendystars.com/decathlon/data/tasks.json",
      boardUrl: "https://octathlon.wendystars.com/decathlon/leaderboard/",
      aboutUrl: "https://octathlon.wendystars.com/decathlon/about/",
      repoUrl: "https://github.com/Wendystar0628/AI-All-Round-Bench",
      host: "octathlon.wendystars.com", src: "aggregate",
      maxPoints: 100
    },
    // ===== AA Coding Agent Index v2.0(「权威基准测试」页展示;仅展示,不计入综合分与命中数)=====
    aa_coding_agents: {
      // Artificial Analysis Coding Agent Index v2.0(artificialanalysis.ai/agents/coding-agents)。
      // 榜单粒度为 agent × model × 推理档位配置,Index = FrontierCode v1.1(100 题)+
      // Terminal-Bench 4.0(66 题)+ SWE-Atlas-QnA-AA(124 题)三项等权平均,每项取每题三次尝试的均值。
      // 页面为 Next.js App Router:榜单行在 RSC 流(self.__next_f.push)里,服务端只直出前 8 行、
      // 其余行以 rows:N 引用挂同一流中,故抓取端拼接全部 RSC 文本块后按 id 去重取全量(见 sources/aa_coding_agents.js)。
      // 渠道:AA 为独立第三方评测机构(非被评厂商),无更高优先级渠道可合并,按 T3 第三方评测处理(src=aggregate)。
      // 用途:按用户口径仅收录到「权威基准测试」页展示,不计入总览综合分与命中数
      //     (Index 是站内已独立收录的 FrontierCode 与 Terminal-Bench 4.0 的再合成,计入会造成结构重复计量)。
      url: "https://artificialanalysis.ai/agents/coding-agents",
      host: "artificialanalysis.ai",
      version: "v2.0",
      src: "aggregate",
      officialUrl: "https://artificialanalysis.ai/agents/coding-agents",
      methodUrl: "https://artificialanalysis.ai/methodology/coding-agents-benchmarking"
    },
    // ===== AI Release Tracker 聚合补充源(T3,只补缺)=====
    // aireleasetracker.com 按基准汇总各实验室公开报告与基准来源的分数,站方明确「不复测」。
    // 作为站内各基准的 T3 补充渠道:只追加站内主渠道尚未收录的模型,不覆盖任何既有分数。
    // slugs 把站内源 id 映射到源站 /benchmark/<slug>;未列入的基准不参与本渠道。
    aireleasetracker: {
      baseUrl: "https://aireleasetracker.com",
      pagePath: "/benchmark/",
      host: "aireleasetracker.com",
      // Vercel 会按 TLS 指纹做机器人挑战(Node 原生请求 429、curl 放行),该 UA 供 curl 请求头使用
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
      slugs: {
        deepswe_v11: "deepswe-1.1",
        deepswe_v10: "deepswe-1.0",
        tbench: "terminal-bench-4.0",
        tbench_v21: "terminal-bench-2.1",
        tbench_v3: "terminal-bench-3.0",
        tbscience: "terminal-bench-science-0.1",
        automationbench: "automationbench",
        hle: "hle-no-tools"
      }
    },
    // ===== 第三方基准目录(BenchLeader,T3 元数据)=====
    // 只取「榜单状态」(活跃/接近饱和/已饱和/已退役)、覆盖配置数与最近结果日期,用于权威页
    // 章节标题旁的标注;目录不含分数,站内分数仍以各基准发布方(或已合并的主渠道)为准。
    // 授权提醒:BenchLeader 的基准目录不受其 CC BY 4.0 覆盖(该许可只适用于它自己算出的
    //   Index/排名/分类分),目录文案不可转载 —— 本源只存元数据,页面脚注署名来源与数据日期。
    bench_catalog: {
      url: "https://www.benchleader.com/data/benchmarks.json",
      boardUrl: "https://www.benchleader.com/zh/benchmarks",
      host: "www.benchleader.com", src: "aggregate"
    },
    // ===== BenchLeader 全站补充源(T3,只补缺失模型,不覆盖主渠道)=====
    // 抓取站内已收录基准在 BenchLeader 的对应榜单页(RSC 全量 rows),按「模型级最优档位」落盘到
    // data/benchleader_supp.js;前端在渲染前按 canonical 只补主渠道没有的模型,已有模型分数一律不动。
    // 覆盖:DeepSWE / FrontierCode 1.1+2.0 / CursorBench / FrontierSWE / FrontierCS / DesignArena /
    //   Vals 系 7 榜 / Posttrain Bench / ProgramBench / HLE-Diamond(Scale) / GPQA Diamond /
    //   ARC-AGI-2 / FrontierMath v2 / CritPt / ARC-AGI-3 / Agents' Last Exam / AutomationBench /
    //   Terminal-Bench 4.1 / Terminal-Bench-Science / Arena WebDev / Arena Agent。
    // 口径:BenchLeader 是第三方聚合/镜像(T3),补充条目逐行标 src=benchleader;与主渠道不同
    //   harness/版本的条目只用于补缺,不参与主渠道排名口径的改写。
    benchleader_supp: {
      url: "https://www.benchleader.com/zh/benchmarks",
      host: "www.benchleader.com", src: "aggregate"
    },
    // ===== 3D 建模与 CAD(2026-12-07 新增)=====
    // 与 BenchCAD 同属「3D 建模与 CAD」分组,仅「权威基准测试」页展示,
    // 不计入综合分与命中数:0-1 的几何+可编辑性综合分,混进编码类主基准会污染综合分。
    // ⚠ 不在 BenchLeader 基准目录里(BenchCAD 也不在),故章节标题旁不显示榜单状态胶囊
    //   —— 与 app.js「AUTH_BL_MAP」的既有规则一致:未登记就不标,不拿别的榜顶上。
    // 注:同一轮调研还找到了 3DCodeBench 与 P3D-Bench,但因模型过旧未收录 ——
    //   3DCodeBench 源站最新只到 2026-06(竞技场投票量小,新模型没人投就不上榜);
    //   P3D-Bench 是 AAAI'27 论文快照(2026-07-28 生成),连 GPT-6 系都没有。
    //   两者相对站内日更主榜的新模型覆盖率都是 0%,故只保留 CAD Arena(38%)。
    cad_arena: {
      // CAD Arena(Normal AI):给工程图纸,在原生 CAD 平台里重建真实机械零件,
      // 验证器评几何正确性与可编辑性。5 个平台(SolidWorks / NX Open / Fusion /
      // Build123d / FeatureScript)× 18 个零件,每个模型每个平台都跑一遍。
      // 页面为服务端渲染 HTML 表格:总分单元格 = 0-1 分,同行 aria-label 里带
      // geometry / editability 两个子分与 95% bootstrap 区间,故用正则逐行取。
      // ⚠ 该页是 React 服务端渲染,数字与文字间会插 <!-- --> 注释,解析前需先剥离。
      // 渠道:Normal AI 自建自测的官方榜(T1),无更高优先级渠道可合并。
      url: "https://normal.ai/leaderboard/cad-arena",
      host: "normal.ai", src: "official",
      officialUrl: "https://normal.ai/leaderboard/cad-arena",
      reportUrl: "https://normal.ai/research/cadarena"
    }
  },

  // ===== 交叉验证阈值 =====
  validation: {
    consistency: {
      // 跨源同模型 score 标准差阈值(百分制)
      okMaxStddev: 5,
      warnMaxStddev: 10,
      // > warnMaxStddev -> alert
      // 不参与跨源一致性比对的源:arena_webdev 与 arenaofbias(亿模亿样)均为 Elo 分(0–2000 区间),
      // 与其余源的百分制分数不同量纲,混算会产生数百级假标准差告警。
      // 权威基准各源(tbench/tbench_v3/tbench_v21/tbscience/osworld/lastexam/arcagi3/benchcad/apex/hle/nl2repo/programbench/frontierswe)同样排除:
      //   tbench/tbench_v3/tbench_v21/tbscience 解决率整体偏低(顶级 ~58%/42%/88%自报/30%),与 DeepSWE/Vibe 混算产生假告警;
      //   osworld/lastexam/arcagi3 为代理级/参考展示口径;benchcad 为 0-1 量纲且仅展示;
      //   apex 为专业工作产出评分(Mean Score),与编码基准原生生量纲不可比;hle 为知识类口径
      //     (统一无工具闭卷),2026-11-15 起已计入综合分与命中数,但仍与编码基准原生量纲不可比;
      //   nl2repo 自 2026-09-19 起不再计入综合分与命中数(改为「权威基准测试」页仅展示),
      //     但独立量纲且整体偏低(0-75),仍保持排除;
      //   programbench 仅展示,主指标 Almost(≥95%)整体 0-70 分,与主基准混算会产生假告警;
      //   cursorbench/frontiercode 同样仅展示:前者口径绑定 Cursor 自家 agent harness
      //     (模型级头名约 58 分、配置级 52 条),后者分数为 mergeability 端到端质量分(0-100 但整体偏低),
      //     均与主基准的原生量纲不可比;
      //   frontierswe 仅展示:34 个超长周期任务(每任务 5 次、单次最长 20 小时)的 mean@5
      //     整体偏低(头名约 70 分、中位数约 30 分),与主基准混算会产生假告警;
      //   modeldial 为「五轴 20/25/35/10/10」加权合成分(0-100),与主基准的原生量纲不可比
      //     (如 DeepSWE 为 Pass@1 约 20-75),混算会产生假告警,故排除;
      //   automationbench 仅展示(严格全通过率口径),主指标整体 0-60 分且头部仅 60.5%,
      //     与主基准的原生量纲不可比,同样排除;
      //   arena_agent 为相对 Arena 基线的净提升 %(可为负,约 -20~+21),与百分制通过率不同量纲,
      //     混算会产生假告警,同样排除(仍计入综合分,由榜内稳健标准分定标);
      //   aa_coding_agents(AA Coding Agent Index v2.0)为 agent×model 配置级的 0-100 合成分,
      //     且 Index 自身就是 FrontierCode v1.1 + Terminal-Bench 4.0 + SWE-Atlas-QnA 的再合成,
      //     与站内各原生基准逐条对比会产生结构性假告警,故排除;
      //   2026-11-27 新增三榜同样排除:arc_agi_2 为半私有集准确率但整体区间与主基准不同
      //     (中位数仅 13.6 分、尾部大量 0 分),frontiermath_v2 为私有集通过率(头部 95、中位 64),
      //     critpt 为研究级物理正确率(榜首仅 35 分、222 条多数接近 0)—— 三者都与编码类主基准量纲不可比。
      //   2026-12-07 新增 CAD Arena 同样排除:cad_arena 为 0-1 的几何+可编辑性综合分,
      //     量纲与百分制通过率不同,且属「3D/CAD 专项能力的另一类评测」,
      //     与编码类主基准混算会产生假告警(与 benchcad 排除理由同类)。
      excludedSources: ["arena_webdev", "arenaofbias", "arena_agent", "tbench", "tbench_v3", "tbench_v21", "tbscience", "osworld", "lastexam", "arcagi3", "benchcad", "benchcad21", "apex", "hle", "nl2repo", "programbench", "cursorbench", "frontiercode", "frontiercode_aa", "frontierswe", "modeldial", "automationbench", "octathlon", "aa_coding_agents", "vals_vibe_code", "vals_codemigration", "arc_agi_2", "frontiermath_v2", "critpt", "cad_arena", "benchleader_supp"]
    },
    completeness: {
      // 每条记录必填字段
      requiredFields: ["name", "score"],
      // 源完整率(必填字段齐全的记录占比)低于此值告警
      minFieldRate: 0.8,
      // 源模型数为 0 视为异常
      minModels: 1
    },
    timeliness: {
      // 默认按每日刷新源:数据 updated 与今天的天数差阈值
      warnAgeDays: 3,
      alertAgeDays: 7,
      // 按源放宽阈值:周更源 7 天不更新属正常,不能套日更阈值。
      // Vals AI 两个榜(Vibe Code / Code Migration)按新模型批次更新(非每日),
      // 留更宽缓冲:超过 14 天 warn、超过 30 天 alert。
      // Agent Arena 官方数据集按批次发布(历史快照间隔 1~8 天),超过 7 天 warn、超过 14 天 alert。
      perSource: {
        arena_agent: { warnAgeDays: 7, alertAgeDays: 14 },
        // AI 十项全能为按批次举办的定时挑战赛,不是日更榜:超过 14 天 warn、超过 30 天 alert。
        octathlon: { warnAgeDays: 14, alertAgeDays: 30 },
        vals_vibe_code: { warnAgeDays: 14, alertAgeDays: 30 },
        vals_codemigration: { warnAgeDays: 14, alertAgeDays: 30 },
        // 2026-11-27 新增三榜都跑在 benchlm.ai 同一份镜像快照上(源站按批次更新,非每日),
        // 与模型发布节奏绑定:超过 14 天 warn、超过 30 天 alert。
        arc_agi_2: { warnAgeDays: 14, alertAgeDays: 30 },
        frontiermath_v2: { warnAgeDays: 14, alertAgeDays: 30 },
        critpt: { warnAgeDays: 14, alertAgeDays: 30 },
        // 2026-12-07 新增 CAD Arena:按评测批次发布(当前批次 2026-10-15),非日更,
        // 故放宽到 14 / 30 天 —— 用默认 3 / 7 天会让它天天告警,反而盖住真正需要看的告警。
        cad_arena: { warnAgeDays: 14, alertAgeDays: 30 }
      }
    }
  },

  // ===== 官方发布监听(scripts/lib/official-releases.js 使用,不进基准管线) =====
  // 目的:厂商在官方博客/研究页发布新模型后,自动发现模型名与相关基准提及,供 models-auto 建档;
  //       发布页的分数图表多为图片,分数仍按 official-seeds.js 人工转录(T2),此处不臆造分数。
  officialReleases: {
    outFile: "official_releases.js",
    windowVar: "OFFICIAL_RELEASES",
    maxReleases: 24,        // 最近 N 条发布(按日期倒序)
    lookbackDays: 120,      // 只保留最近 N 天的发布,避免首次接入时把历史模型全部灌入 models-auto
    maxImages: 8,           // 每条发布保留的图表图片数(供人工转录核对)
    sources: [
      {
        // Qwen 官方博客:文章列表 API(含全文 HTML;按 extra.date 排序,type=qwen_ai)
        id: "qwen-official", vendor: "Alibaba", type: "qwen-json",
        url: "https://qwen.ai/api/v2/article/retrieval?language=zh-CN&type=qwen_ai&page=1&pageSize=50",
        site: "https://qwen.ai/blog?id=", host: "qwen.ai"
      },
      {
        // 腾讯混元官方博客:模型发布列表(renderType=2 仅模型发布;正文含图片 URL 与发布日期)
        id: "tencent-official", vendor: "Tencent", type: "hunyuan-json",
        url: "https://api.hunyuan.tencent.com/api/blog/publicList",
        site: "https://hy.tencent.com/research/", host: "api.hunyuan.tencent.com",
        body: { pageNum: 1, pageSize: 1000, renderType: 2 }
      },
      {
        // MiniMax 官方 Blog 列表(Next.js SSR):列表页的每张卡片是
        //   <a href="/blog/<slug>"><article>…<h2>标题</h2>…<time dateTime="YYYY-MM-DDThh:mm:ss.sssZ">
        // 用 itemPattern 切分整张卡片、再分别取 href / 标题 / 日期。
        // ⚠ 单篇正文里成绩是图片(m4-bench-merged-en-hd.png 等),无 <table>,故本源只产出
        //   「模型名 + 日期 + 基准提及 + 图表图片」,分数仍走 official-seeds.js 人工转录。
        // ⚠ 日期取卡片 <time>(文章发布时间),与厂商公告的「模型发布日期」可能差 1 天。
        //   发布时钟对同一厂商取「最晚日」,文章晚发会把发布日期整体后移;故用 dateOverrides
        //   按文章路径把发布日期钉回厂商公告口径(实测 M4:卡片 12-04、公告/ModelDial 12-03)。
        // 用国际站(.io):国内站 minimaxi.com 会 302 到 minimax.cn,两者卡片结构一致。
        id: "minimax-official", vendor: "MiniMax", type: "html-list",
        url: "https://www.minimax.io/blog",
        site: "https://www.minimax.io", host: "www.minimax.io",
        itemPattern: '<a[^>]+href="(/blog/[^"#?]+)"[^>]*>\\s*<article[\\s\\S]*?</article></a>',
        // 卡片里 <h2> 的标题;实体(&#x27; / &amp;)由 plainText 前的清洗处理
        titlePattern: '<h2[^>]*>([\\s\\S]*?)</h2>',
        // 链接直接取 itemPattern 捕获的 slug(见 fetchHtmlList 的 linkGroup);
        // 由于第 1 组已被 slug 占用,文章块改用整个匹配 m[0](blockGroup:0)。
        linkGroup: 1,
        blockGroup: 0,
        datePattern: '<time[^>]*dateTime="([^"]+)"',
        // 发布日期修正:键 = 文章 URL 路径,值 = 厂商公告的模型发布日期(YYYY-MM-DD)。
        // 只在「文章发布时间与该模型发布日期不一致」时补;未列出的文章一律用卡片 <time>。
        dateOverrides: {
          "/blog/m4": "2026-12-03"  // 卡片 <time> 记 12-04,厂商公告与 ModelDial 均为 12-03
        },
        maxItems: 30
      }
    ]
  },

  // ===== AI 热点新闻(scripts/lib/news.js 使用,不进基准管线) =====
  // 唯一数据源:「橘鸦AI早报」官方 RSS(https://daily.juya.uk/rss.xml,GitHub Pages 静态,无需 UA/Key)。
  // 该 RSS 每个 <item> = 一天一整篇早报(content:encoded 内嵌完整 HTML),news.js 的 parseJuyaDaily
  // 再把当天早报按 <h2>分类 / <h3><a>条目 / <p>摘要 拆成逐条新闻写入 data/news.js。
  // 原多源(TechCrunch/Verge/HN/极客公园/InfoQ)已整体下线:改由早报单一来源,内容已中文、已分类,无需关键词过滤与翻译。
  news: {
    retentionDays: 2,        // 保留最近 N 个自然日(含今天;每 2 小时刷新)
    maxPerDayPerSource: 12,  // 每源每天最多保留条数
    maxPerType: 5,           // 每个新闻类型最多保留条数
    maxTotal: 60,            // 总量上限(兜底;实际受每类型上限约束)
    outFile: "news.js",
    windowVar: "NEWS",
    // AI 相关性关键词(标题+摘要命中任一即保留;用于过滤 36kr/InfoQ/The Verge 等混合内容源)
    // 纯 ASCII 关键词在匹配时自动加词边界并兼容复数,避免 "ai" 误命中 email/said/available 等
    keywords: [
      "ai", "llm", "gpt", "claude", "gemini", "deepseek", "qwen", "kimi",
      "anthropic", "openai", "chatgpt", "sora", "llama", "mistral", "glm",
      "minimax", "agent", "model", "robot", "具身智能", "人形机器人",
      "人工智能", "大模型", "智谱", "豆包", "算力", "机器学习", "深度学习"
    ],
    // 新闻类型:早报正文自带分类(<h2>要闻/开发生态/模型发布/技术与洞察/行业动态),由 parseJuyaDaily 直接写入 item.type,
    // 不再走关键词分类(classifyType 仅对无 type 的条目兜底)。types 留空即可。
    types: [],
    fallbackType: "行业动态",  // 未命中任何类型时的兜底
    typeDisplayOrder: ["要闻", "开发生态", "模型发布", "技术与洞察", "前瞻与传闻", "产品应用", "行业动态", "其他"], // 前端展示优先顺序(早报分类;实际以数据里出现的类型为准)
    // 各源定义:type = rss(RSS 2.0)/ atom(Atom)/ hn(Hacker News Algolia JSON)/ juya(每日早报,拆分为逐条)
    sources: [
      { id: "juya", name: "橘鸦AI早报", type: "juya", host: "daily.juya.uk",
        url: "https://daily.juya.uk/rss.xml" }
    ],

    // 英文新闻翻译为中文:早报源内容本就是中文,翻译整体关闭(留配置便于将来接英文源时复用)。
    // MyMemory 官方限额:匿名 5000 字符/天;提供有效可达的 de 联系邮箱可提升至 50000 字符/天。
    translate: {
      enabled: false,
      // 单轮翻译的字符预算(熔断值,不是节流阀):正常负载约 2600 字符/轮,远达不到;
      // 只在条目暴涨(如某天 60 条)时挡住"一轮打光整档额度",剩余条目留给下一轮重试
      // (每日 2 轮 × 保留 2 天 = 每条最多 4 次机会)。设为 0 表示不限制。
      maxCharsPerRun: 8000,
      // 只翻标题、不请求摘要译文(2026-09-19 起关掉)。
      // 理由:额度按字符计费,摘要译文让单轮消耗直接翻倍(标题 ≈120 + 摘要 ≈140 字符/条);
      // 而新闻区渲染是单行 nowrap + text-overflow: ellipsis,标题稍长摘要就被裁掉、多数情况看不见。
      // 关掉后条目的 brief 直接置为标题译文,前端 (brief !== title) 判定会自动不渲染重复摘要,
      // 因此不会出现"中文标题 + 英文摘要"的混合态。设为 true 可恢复摘要翻译。
      translateBrief: false,
      // 单端点连续失败多少次后判定本轮不可用(通常是接口宕了或被限流),避免对着死端点耗光预算
      maxFailStreak: 3,
      endpoints: [
        { name: "MyMemory", url: "https://api.mymemory.translated.net/get?langpair=en%7Czh-CN&de=781316853%40qq.com&q=" }
      ]
    }
  },

  // ===== Coding Plan 套餐快速对比(scripts/lib/codingplan.js 使用,不进基准管线) =====
  // 数据源 codingplan.fyi(开源数据,MIT)「额度/价格对比」视图:
  //   plans.json(套餐:月价/币种/billingMode + 内嵌 planModels:套餐×模型综合单价 unitPriceCnyPerM、
  //   实测月用量 monthlyTokenInM、timeTier 谷/峰)+ models.json(slug→显示名)+ platforms.json(平台名);
  //   config.json 提供美元汇率 usdToCnyRate。
  // 2026-11 上游改版:plan-models.json 与 model-comparison-presets.json 已 404,planModels 并入
  //   plans.json;原 presets 的两组精选模型改为下方 presetGroups 硬编码(按 models.json 的 slug 核对)。
  // 仿 news 模式:在 fetch_all.js 旁路调用,不进 registry/校验器,仅「套餐对比」页展示。
  codingplan: {
    host: "www.codingplan.fyi",
    officialUrl: "https://www.codingplan.fyi/?view=usage",
    configUrl: "https://www.codingplan.fyi/config.json",
    plansUrl: "https://www.codingplan.fyi/plans.json",
    platformsUrl: "https://www.codingplan.fyi/platforms.json",
    modelsUrl: "https://www.codingplan.fyi/models.json",
    presetGroups: [
      {
        id: "high-volume-models",
        title: "甜品级模型",
        kind: "multi",
        modelSlugs: [
          "deepseek-v4-1-flash", "deepseek-v4-flash-0731", "glm-5-3-flash",
          "gpt-6-luna", "kimi-k2-8-preview", "minimax-m3-1-flash-preview"
        ]
      },
      {
        id: "sota-models",
        title: "头部级模型",
        kind: "multi",
        modelSlugs: ["gpt-6-astra", "gpt-6-1-sol", "claude-opus-5-5", "glm-5-3", "kimi-k3"]
      }
    ],
    // 模型品牌归类(按显示名前缀匹配,顺序敏感):用于「选模型」品牌筛选。
    // 未命中时回退补充源的模型厂商,再回退名称首词。
    brandRules: [
      ["claude", "Claude"], ["chatgpt", "ChatGPT"], ["gpt", "ChatGPT"],
      ["gemini", "Gemini"], ["gemma", "Gemma"], ["glm", "智谱 GLM"],
      ["deepseek", "DeepSeek"], ["kimi", "Kimi"], ["minimax", "MiniMax"],
      ["qwen", "通义千问"], ["doubao", "豆包"], ["mimo", "小米 MiMo"],
      ["muse", "Muse"], ["step", "阶跃星辰"], ["mistral", "Mistral AI"],
      ["longcat", "LongCat"], ["ling", "inclusionAI"], ["nemotron", "NVIDIA"],
      ["grok", "Grok"], ["composer", "Cursor"], ["spark", "讯飞星火"],
      ["sensenova", "商汤"], ["mai-", "Microsoft"], ["hy", "腾讯混元"],
      ["beam", "Beam"], ["crouton", "Crouton"], ["fugu", "Fugu"],
      ["glyph", "Glyph"], ["iceman", "Iceman"], ["inkling", "Inkling"],
      ["laguna", "Laguna"], ["ornith", "Ornith"]
    ],
    outFile: "codingplan.js",
    windowVar: "CODINGPLAN"
  },

  // ===== 套餐额度补充源 realapipricing.com(scripts/lib/realapi.js 使用,不进基准管线) =====
  // 开源项目(MIT,github.com/Fei2411/real-api-pricing):实测/官方口径的「套餐月费 ÷ 实际可用 token」,
  // 覆盖 ChatGPT / Gemini / Grok / Devin / Droid 等 codingplan 未收录的套餐,并为重叠套餐补充额度。
  // 只取月额度与三段价;其榜单分数、综合分等派生字段一律不采。
  // planAliases:realapipricing 的 plan 名 → codingplan plan slug;只有确认同款(月价差 ≤ tolerance)才合并,
  //   未列入的作为独立套餐追加,同厂商同价但名称不一致的不自动合并(避免错配)。
  realapi: {
    host: "realapipricing.com",
    pointsUrl: "https://realapipricing.com/data/points.json",
    homepage: "https://realapipricing.com/",
    repoUrl: "https://github.com/Fei2411/real-api-pricing",
    license: "MIT",
    priceTolerance: 0.10,
    // 补充源套餐的「国内可直接购买」判定(平台名),名称含 Global / Alibaba Cloud 的按海外计
    domesticPlatforms: ["智谱AI", "Kimi", "MiniMax", "阿里·百炼", "阶跃星辰", "小米 MiMo", "腾讯混元", "豆包"],
    // realapi 的 vendor 是「实际服务模型」的厂商,不等于套餐平台(如 Cursor 套餐的模型来自
    // SpaceXAI/Anthropic)。按套餐名前缀归类平台,未命中再用 vendor 兜底。
    planPlatformRules: [
      ["ChatGPT", "ChatGPT"],
      ["Claude", "Claude"],
      ["Devin", "Devin"],
      ["Droid", "Factory Droid"],
      ["Google AI", "Google"],
      ["SuperGrok", "xAI Grok"],
      ["Cursor", "Cursor"],
      ["Kimi", "Kimi"],
      ["GLM", "智谱AI"],
      ["MiniMax", "MiniMax"],
      ["阿里云百炼", "阿里·百炼"],
      ["Alibaba Cloud", "阿里·百炼"],
      ["Step Plan", "阶跃星辰"],
      ["MiMo", "小米 MiMo"],
      ["Ollama", "Ollama"],
      ["OpenCode", "OpenCode"],
      ["Command Code", "Command Code"]
    ],
    planAliases: {
      "Claude Pro": "claude-pro",
      "Claude Max 5x (9/14+)": "claude-max5",
      "Claude Max 20x (9/14+)": "claude-max20",
      "Kimi Plus 99": "kimi-plus-2026",
      "Kimi Pro 199": "kimi-pro-2026",
      "Kimi Max 699": "kimi-max-2026",
      "Kimi Ultra 1399": "kimi-ultra-2026",
      "GLM Coding Lite (新客 ¥118) 中间值": "zhipu-token-lite",
      "GLM Coding Pro (新客 ¥538) 中间值": "zhipu-token-pro",
      "GLM Coding Max (新客 ¥1078) 中间值": "zhipu-token-max",
      "MiniMax M Plan Go (CN)": "minimax-mplan-go",
      "MiniMax M Plan Explore (CN)": "minimax-mplan-explore",
      "MiniMax M Plan Build (CN)": "minimax-mplan-build",
      "Ollama Pro": "ollama-coding-plan-pro",
      "Ollama Max": "ollama-coding-plan-max",
      "OpenCode Go": "opencode-go",
      "Command Code GOAT": "commandcode-goat",
      "Cursor Ultra (Standard)": "cursor-x-ultra"
    }
  },

  // ===== ModelDial 订阅额度(modeldial.com/subscriptions,scripts/lib/modeldial-subs.js 使用) =====
  // 第三方实测目录:首批厂商套餐(OpenAI/Claude/Grok/GLM/Kimi/MiMo/MiniMax)+
  // Cursor/Copilot/Factory/Devin/Kiro/Antigravity/WorkBuddy/百炼/火山/OpenCode 等第三方订阅平台。
  // 页面无独立 JSON 接口,数据内嵌在 Next.js chunk;抓取逻辑见 scripts/lib/modeldial-subs.js。
  // 仅用于「套餐比价」页的实测目录与性价比排序,不参与总览综合分。
  modeldialSubs: {
    host: "modeldial.com",
    pageUrl: "https://modeldial.com/subscriptions?period=week&view=catalog",
    homepage: "https://modeldial.com/subscriptions",
    license: "见源站",
    usdToCnyRate: 6.8,
    outFile: "modeldial-subs.js",
    windowVar: "MODELDIAL_SUBS"
  },

  // ===== 模型 API 标价(scripts/lib/pricing.js 使用,不进基准管线) =====
  // 与 codingplan 同站、不同视图:那里是「订阅套餐月价」比价,这里是 plans.json 内每个
  // plan×model 的 pricing 字段(输入 / 缓存输入 / 输出三档单价,均 $/百万 token)。
  // 供总览矩阵「性价比」列使用:按 1M token 实际编程比例(95% 缓存输入 + 4.5% 未缓存输入
  // + 0.5% 输出)折算「每百万 token 综合成本」,再与综合分相除得性价比指数。
  // 主源 codingplan.fyi 未收录的新模型,由 models.dev 只补「排名模型(命中≥4榜)」的空缺,
  //   不覆盖主源已有价格;每条价格带 priceSource,前端悬浮提示按来源显示。
  // 仿 news/codingplan 模式:在 fetch_all.js 旁路调用,不进 registry/校验器。
  pricing: {
    host: "www.codingplan.fyi",
    officialUrl: "https://www.codingplan.fyi/?view=usage",
    configUrl: "https://www.codingplan.fyi/config.json",
    // 2026-11 起 plan-models.json 已 404,packages 行内嵌在 plans.json 的 plans[].planModels
    plansUrl: "https://www.codingplan.fyi/plans.json",
    // 缺价补齐源:models.dev 公开目录(USD/百万 token,input/output/cache_read)。
    // 只用于主源没有的排名模型;抓取失败时 fail-soft,仍写出主源结果。
    modelsDevUrl: "https://models.dev/api.json",
    // provider 优先级(数值越靠前越优先):官方 provider 优先,openrouter 汇总价兜底。
    // 官方 provider 的 model key 与 canonical 名通常可精确归一匹配;openrouter 的
    // "vendor/model" 键在匹配时取末段。
    modelsDevProviderPriority: [
      "google", "google-vertex", "deepseek", "openai", "anthropic", "xai",
      "alibaba", "alibaba-cn", "moonshotai", "moonshotai-cn", "zhipuai",
      "minimax", "meta", "mistral", "openrouter"
    ],
    outFile: "pricing.js",
    windowVar: "PRICING",
    // config.json 取不到汇率时的兜底(与 codingplan.js 一致)
    fallbackUsdToCny: 6.8,
    // 源站 workload 取不到时的兜底折算系数(正常情况以 plan-models.json 的 workload 为准)
    fallbackCacheHitRate: 0.95,
    fallbackOutputRatio: 0.005,
    // 「每百万 token 综合成本」合理性哨兵(¥/M):超过即认为积分/额度类档位漏过滤,打印告警
    costPerMSanityLimit: 5000
  },

  // ===== AI Agent 工具更新日志(scripts/lib/changelog.js 使用,不进基准管线) =====
  // 汇总 10 个 Agent 工具的官方 changelog,仿 news/codingplan 模式在 fetch_all.js 旁路调用,
  // 不进 registry/校验器,仅「Agent工具更新日志」页展示。
  // 口径(2026-09-24 与需求方确认):
  //   ① 只收正式版 —— prerelease/draft 与 tag 尾缀 -alpha/-beta/-rc 一律不入库。
  //      实测依据(2026-09-24,来自当时收录的 openai/codex):最新 10 个 release 只跨 1.5 天且
  //      多为 rust-v0.158.0-alpha.8,全收会让一个工具淹没整个标签页。
  //      例外:DeepSeek Harness 自开源起只发预发布(见该工具条目注释),按全局口径整卡为空,
  //      故用 tool.includePrerelease 单工具放开,其余工具仍只收正式版。
  //   ② 全量入库、前端每个工具只渲染「最近 2 条更新」—— 本文件仍存各源可得的全部条目,
  //      uiWindowDays 只是「更新算不算新」的门槛(前端可切 14/30/全部),不是条目条数的裁剪;
  //      早于窗口的条目仍会展示,前端标「超出窗口」。
  changelog: {
    outFile: "changelog.js",
    windowVar: "CHANGELOG",
    uiWindowDays: 14,          // 「更新算不算新」的门槛(天):早于它的条目标「超出窗口」但仍展示;前端可切 30 天/全部
    includePrerelease: false,  // 是否收录预发布版(见上文口径 ①)
    // 每工具条目上限:防 codex/opencode 这类高频发版工具把文件撑爆(全量入库下的护栏)
    maxEntriesPerTool: 500,
    // GitHub Releases API:未鉴权 60 次/小时且 Actions runner 共享 IP 易耗尽,
    // 故在 refresh.yml 注入 GH_TOKEN(secrets.GITHUB_TOKEN,5000 次/小时)。
    ghTokenEnvs: ["GH_TOKEN", "GITHUB_TOKEN"],
    ghApiBase: "https://api.github.com",
    ghPerPage: 100,
    ghMaxPages: 5,             // 每仓库最多翻 5 页 = 500 个 release
    // 单工具墙钟硬超时(ms),两路分开计时(见 changelog.js fetchGithubReleases):
    // API 一路最多 150s、Atom 一路最多 60s,合计 210s 是 GitHub 完全不可达时的最坏耗时;
    // 外层 toolDeadlineMs 300s 只是总闸。国内页面源 45s 足够。超时按该源失败处理(标 stale)。
    ghApiTimeoutMs: 150000,
    ghAtomTimeoutMs: 60000,
    ghTimeoutMs: 300000,
    pageTimeoutMs: 45000,
    // 工具定义。kind:
    //   github   —— GitHub Releases REST API 分页(5 家;Atom feed 只回 10 条,跨不过两周,不可用)
    //   qoder    —— docs.qoder.cn 更新日志页服务端渲染(Qoder CN)
    //   trae     —— docs.trae.cn 各产品线独立日志页(备源 trae.ai/api/changelog 飞书 block 树);
    //               备源是多产品线混排,由 tools[].products 按标签挑出本卡要收的那条线
    //   zcode    —— zcode.z.ai/changelog 服务端渲染(日期为中文「2026年9月22日」)
    //   codebuddy—— codebuddy.cn/docs 文档页服务端渲染(WorkBuddy 使用)
    //   kimi     —— kimi.com/code/docs 文档站(VitePress)更新日志页服务端渲染,
    //               版本标题自带 id 锚点,复用标题区块解析器
    // 各家源站可用性均于 2026-09-24 实测确认。Kimi 旧文档站是客户端渲染(HTML 内 0 个日期),
    // 当时改用 GitHub Releases;2026-11-18 起新版文档站已服务端渲染,改回官方文档站。
    tools: [
      { id: "codex", name: "Codex", vendor: "OpenAI", kind: "github",
        repo: "openai/codex",
        changelogUrl: "https://github.com/openai/codex/releases" },
      { id: "claude-code", name: "Claude Code", vendor: "Anthropic", kind: "github",
        repo: "anthropics/claude-code",
        changelogUrl: "https://github.com/anthropics/claude-code/releases" },
      { id: "opencode", name: "OpenCode", vendor: "Anomaly (原 SST)", kind: "github",
        // sst/opencode 已 301 改名为 anomalyco/opencode
        repo: "anomalyco/opencode",
        changelogUrl: "https://github.com/anomalyco/opencode/releases" },
      { id: "kimi-code", name: "Kimi Code", vendor: "Moonshot AI", kind: "kimi",
        url: "https://www.kimi.com/code/docs/kimi-code-cli/changelog.html",
        changelogUrl: "https://www.kimi.com/code/docs/kimi-code-cli/changelog.html" },
      // DeepSeek Harness(dsh)是开发者预览版:2026-08-13 开源至 2026-10-17 共 31 个 release,
      // 全部带 -alpha/-rc 尾缀且 API 均标 prerelease,npm 的 latest 也是 0.2.0-rc.2,
      // 按全局「仅正式版」口径会一条都收不到、整卡为空 —— 单工具放开预发布。
      // tag 形如 dsh-v0.2.1-rc.2,cleanVersion 会剥掉 dsh- 前缀。
      { id: "deepseek-harness", name: "DeepSeek Harness", vendor: "DeepSeek", kind: "github",
        repo: "deepseek-ai/deepseek-harness",
        changelogUrl: "https://github.com/deepseek-ai/deepseek-harness/releases",
        includePrerelease: true,
        // Release 说明是 HTML 标题 + Markdown 列表混排(且中英双语各一份),
        // 前端按纯文本转义渲染,须先转纯文本,否则 <h3 id="..."> 会原样显示
        bodyHtml: true },
      // Qoder CN 桌面端(0.4.x):docs.qoder.cn 更新日志页服务端渲染的 update-* 标记。
      { id: "qoder-cn", name: "Qoder CN", vendor: "阿里巴巴", kind: "qoder",
        url: "https://docs.qoder.cn/product-overview/qoder-update-log",
        changelogUrl: "https://docs.qoder.cn/product-overview/qoder-update-log" },
      // Trae 按产品线各一张卡,主源是官方文档站的独立日志页(2026-09-24 按需求方指定改用):
      // 一次发布一个日期标题、版本号在正文首段、带稳定 id 锚点可深链。
      // 备源 trae.ai 是国际站的混排文档(含 TraeCode / TraeWork / TRAE APP 三种产品线标签),
      // 故仍按 products 挑出本卡的产品线,未列出者(含 TRAE APP)丢弃。
      { id: "traecode", name: "TraeCode", vendor: "字节跳动", kind: "trae",
        url: "https://docs.trae.cn/ide_changelog",
        changelogUrl: "https://docs.trae.cn/ide_changelog",
        fallbackUrl: "https://www.trae.ai/api/changelog",
        products: ["TraeCode"] },
      // 2026-11-18:TraeWork 已并入全新 TRAE,旧日志页冻结在 2026-08-21,故移除 traework,
      // 改为抓合并后的新 TRAE 日志。主源 trae.cn/changelog 是 React SSR,按 section 解析;
      // 国内站在 Actions 海外出口可能不可达,备源用 trae.ai/api/changelog 的 TRAE 产品线
      // (飞书 block 树,海外可达;版本线可能滞后,但不会让卡片整轮判死)。
      { id: "trae", name: "TRAE", vendor: "字节跳动", kind: "traecn",
        url: "https://www.trae.cn/changelog",
        changelogUrl: "https://www.trae.cn/changelog",
        fallbackUrl: "https://www.trae.ai/api/changelog",
        products: ["TRAE"] },
      { id: "zcode", name: "ZCode", vendor: "智谱", kind: "zcode",
        url: "https://zcode.z.ai/changelog",
        changelogUrl: "https://zcode.z.ai/changelog" },
      { id: "workbuddy", name: "WorkBuddy", vendor: "腾讯云", kind: "codebuddy",
        url: "https://www.codebuddy.cn/docs/workbuddy/Changelog",
        changelogUrl: "https://www.codebuddy.cn/docs/workbuddy/Changelog" }
    ],

    // ===== 中文翻译(英文条目译成中文;复用 news.translate 的端点与熔断实现) =====
    // 只译各工具「当前显示的那两条」(页面每工具渲染最近 2 条,最多 22 条) ——
    // 给不再显示的旧条目花额度没有收益。端点/失败转移沿用 news.translate(单一出处),
    // 此处只覆盖本模块需要的旋钮。
    translate: {
      enabled: true,
      maxCharsPerRun: 25000,   // 单轮字符预算:MyMemory 配了联系邮箱为 5 万字符/天,每日 2 轮各 2.5 万
      chunkMaxChars: 450,      // 单次请求字符上限(MyMemory 匿名接口约 500 字符/请求,长文须按行分块)
      logTag: "changelog"      // 端点熔断日志前缀
    }
  },

  // ===== Agent 工具更新日志的「月度新增功能」派生文件 =====
  // 由 scripts/lib/changelog-digest.js 在 changelog.js 写盘后生成:
  // 只抽取「新增功能」类条目,按首次出现的月份归组,同工具跨版本去重、同月跨工具合并。
  // 前端「按月汇总」视图懒加载,不影响按工具视图。
  changelogDigest: {
    outFile: "changelog-monthly.js",
    windowVar: "CHANGELOG_MONTHLY",
    translate: {
      enabled: true,
      batchItems: 40,          // 单次模型请求最多翻译条数
      batchChars: 8000,        // 单次模型请求的源文本字符上限
      maxItemsPerRun: 4000,    // 单轮最多翻译条数(初始全量约 3.1k 条,增量通常只有几十条)
      deadlineMs: 480000,      // 单轮翻译墙钟预算(8 分钟):到点停止并保留部分结果,下轮续传
      requestTimeoutMs: 60000, // 单次模型请求超时
      baseUrl: "https://models.github.ai/inference", // 可被 TRANSLATE_BASE_URL 覆盖
      model: "openai/gpt-4.1-mini",                  // 可被 TRANSLATE_MODEL 覆盖
      // 模型通道的密钥来源(按顺序取第一个非空);CI 注入 GH_TOKEN,
      // 并在 refresh.yml 申请 permissions.models=read 后即可调用 GitHub Models。
      tokenEnvs: ["TRANSLATE_API_KEY", "GH_TOKEN", "GITHUB_TOKEN"],
      // 模型不可用时的免费接口兜底:与卡片翻译的 25000 字符合计 40000,低于 MyMemory 每日 5 万额度
      mymemoryMaxCharsPerRun: 15000
    }
  }
};
