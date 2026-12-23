// 厂商官方发布成绩「种子层」(T2 渠道,src 由每条种子自带,如 "qwen-official"/"deepseek-official")
// 用途:补齐官方实测榜(T1)未收录、但厂商在官方博客/模型卡/技术报告里公布的模型。
// 为何人工转录而非在线抓取:厂商发布页多为 SPA(curl 仅得壳)、HuggingFace 在本网络被墙、
//   GitHub/arXiv 官方源常无该编码表;故以唯一机器可读的官方文档为准,人工转录并内联出处。
// ⚠ 加种子前先核对「口径可比」:同榜不同 harness/子集的分数差几十分钟(见下方 DeepSeek 取舍),
//   不可比的宁可不录,否则总览参考列与跨源一致性校验会产出假差距/假告警。
// 合并语义:仅「补缺失模型」——官方/高层级已收录该模型则跳过,绝不覆盖其分数。
"use strict";

// 模型名归一(与 scripts/sources/deepswe.js 的 normName 同规则):小写并移除非字母数字。
// 使 "Qwen3.8-Flash" 与 "Qwen3.8 Flash" / "qwen3.8-flash" 折叠到同一键,用于「已存在则跳过」判定。
function normName(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }

// 每条种子的来源渠道标签(缺省沿用历史值,兼容既有 Qwen 种子写法)。
function srcOf(seed) { return (seed && seed.src) || "qwen-official"; }

const SOURCE_URL = "https://developer.aliyun.com/article/1763215";
const PUBLISH_ORIGIN = "https://qwen.ai/blog?id=qwen3.8-flash-next";
const CAVEAT = "Qwen 官方发布(Flash-Next 权重,与生产版 Flash 同源);temp=1.0/top_p=0.95/256K,effort 未标注,协议与官方实测榜不可比,仅供参考";

// DeepSeek 官方更新日志(站内 DeepSeek 厂商官方发布的唯一转录出处,以后新增版本都来这页找):
//   https://api-docs.deepseek.com/zh-cn/updates  (2026-10-17 条目:V4.1 Flash 升级至 V4.1-Flash-1017)
const DS_UPDATES_URL = "https://api-docs.deepseek.com/zh-cn/updates";
const DS_CAVEAT = "DeepSeek 官方发布自测成绩(V4.1-Flash-1017,2026-10-17);官方标注 Terminal-Bench 用 Claude Code 框架、DeepSWE 用 Mini-SWE-V2 框架,协议与基准官方实测榜不保证可比";

// Google DeepMind 官方发布页(Gemini 4 Helium,2026-12-18):
//   https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
// 官方表:AA Index v5.1 55 / SWE-sweep 9.1(mini-SWE)与 18.9(Antigravity CLI) / Terminal-Bench 4.1
//   60.0(cheating-adjusted) / Agents' Last Exam v1.1 74.3(ALE Claw) / AutomationBench v1.5 52.0(Pass^5) /
//   Terminal-Bench Science 0.1 61.0(native harness) / HLE-Diamond 64.7。
// 站内 TB 4.1 已由 tbench.ai 官方榜收录(60.6)、HLE-Diamond 已由 datalearner 收录(64.7),不重复转录;
// 只对 Agents' Last Exam / AutomationBench / TB-Science 三个尚无站内来源的榜补种子。
// AutomationBench 站内主源为 Zapier 600 公开题严格全通过率,与官方 Pass^5 v1.5 同口径;
// TB-Science 官方跑 native harness,与站内 Harbor Hub 主榜跨 harness 不可横比,标注后仅供参考。
const GOOGLE_HELIUM_URL = "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/";
const GOOGLE_HELIUM_CAVEAT = "Google DeepMind 官方发布页自测(Gemini 4 Helium,xhigh,2026-12-18);官方未标注温度,部分榜为厂商自有 harness,与基准官方实测榜不保证可比,仅补缺失模型,仅供参考";
const GOOGLE_TBSCIENCE_CAVEAT = "Google 官方 Terminal-Bench Science 0.1 自测(Gemini 4 Helium,xhigh,native harness,2026-12-18);与站内 Harbor Hub 主榜跨 harness 不可横比,仅补缺失模型,仅供参考";
// 官方同页还给了 HLE(w/o tools)42.6、ProgramBench 29.1,以及与站内无榜的 5 项
// (Automation-Bench v1.0.6 60.5 / Apex Bench v1.1 72.1 / Chartography 83.0 / BabyVision 92.5 /
//  ZeroBench-main Pass@5 51.0)。HLE 自 2026-10-19 起统一为无工具口径,该 42.6 已作为种子转录;
//  ProgramBench 来自 vals 镜像是 0.5,与官方 29.1 差 58 倍,属口径不可比,仍不转录。

// Kimi 官方发布页(模型发布博客,TB 4.0 自测分的唯一转录出处):
//   https://www.kimi.com/en/blog/kimi-k3-1-pro  (2026-10-24 条目:Kimi K3.1 Pro)
const MS_BLOG_URL = "https://www.kimi.com/en/blog/kimi-k3-1-pro";
const MS_CAVEAT = "Kimi 官方博客自测(K3.1 Pro,2026-10-24);官方标注 reasoning effort=max、temperature=1.0、top-p=0.95,TB 4.0 用 Claude Code 框架,与基准官方实测榜不保证可比";
// 同页 BenchCAD(1,000-file subset,带工具/不带工具 Voxel IoU 92.7/72.8)与站内 BenchCAD
// Vision2Code(全量 17,900 程序,64³ 体素 IoU×exec% 的 total)口径不同,不转录;
// ProgramBench 只给了 Almost 口径(binary ≥95%)31.5;站点主指标已统一为 Almost,收录于下方 programbench 种子;
// Agents' Last Exam 是官方 v1.1 的 122 题子集(站内为 1500+ 题版本)、OSWorld 是 V2.1 且用 Kimi Agent
// harness(站内为 2.0/steel.dev)、APEX-Agents 与站内 APEX-1、Automation Bench-AA 与站内 Zapier
// AutomationBench 均非同一榜单,口径不可比;Kimi Code Bench、Internal Finance、Hallu Bench、
// xdev-bench-hard、OfficeQA Pro、Frontier Finance、SWE-Marathon、PostTrainBench 等站内无对应榜。

// Kimi K3.2 Flash 官方发布(2026-12-22):https://www.kimi.com/en/blog/kimi-k3-2-flash
// 正文只有一张成绩图(人工转录 T2),图注(Evaluation settings):
//   ① 全部结果用 max reasoning effort;② K3.2 Flash 温度 1.0 / top-p 0.95;
//   ③ All coding benchmarks for Kimi K3.2 Flash use the Claude Code harness。
// 取舍:只收站内同名同版本且图注能交代口径的两榜 ——
//   Terminal-Bench 4.1 60.6 / Terminal-Bench-Science 0.1 47.1(均在 Coding 段、Claude Code + max)。
// 不转录(口径不同或站内无同名榜):
//   FrontierSWE v2 46.2(站内官方榜固定 proximus harness,与 Claude Code 不可横比)、
//   ProgramBench 54.5(未标注 Almost/≥95%,按站内纪律不录)、
//   BenchCAD 2.1 42.3(未说明是否 Vision2Code 全量 17,900 程序、也未标工具/子集口径)、
//   HLE-Diamond 39.0(未标无工具口径)、GPQA-Diamond 93.2(未标无工具口径)、
//   Agents' Last Exam 42.1(先例已判非站内 v1.1 同口径)、AutomationBench-AA 76.0(Zapier 主榜不同榜)、
//   OSWorld v2.1 82.1(站内为 2.0)、SWE-sweep / SWE-Marathon / APEX-Agents / APEX-Agents Pro /
//   AA-Briefcase / BioMystery / GDPpdf / OfficeQA Pro v2 / OWE Bench / Chartography / ZeroBench_main /
//   MMMU-Pro / PerceptionBench 等及 Kimi *-Index / Expert / Finance Bench 内部榜:站内无同名榜。
const MS_K32_URL = "https://www.kimi.com/en/blog/kimi-k3-2-flash";
const MS_K32_CAVEAT = "Kimi 官方博客自测(K3.2 Flash,2026-12-22);官方图注标注 reasoning effort=max、temperature=1.0、top-p=0.95,编码基准用 Claude Code harness,与基准官方实测榜不保证可比";

// Anthropic 官方发布页(Claude Fable 5.2 / Mythos 5.2,2026-11-10):
//   https://www.anthropic.com/claude-fable-and-mythos-5-2
// 同页另有 FrontierCode 2.0 / FrontierSWE v2 / AutomationBench 等;前三项站内已由官方源或
// datalearner 收录,仅 TB-Science 0.1 尚缺 Fable 5.2。官方表只标 highest-available effort、
// 未标注 harness,与基准官方实测榜不保证可比,故走种子层补缺。
const ANTHROPIC_RELEASE_URL = "https://www.anthropic.com/claude-fable-and-mythos-5-2";
const ANTHROPIC_CAVEAT = "Anthropic 官方发布自测(2026-11-10);表内标注 highest-available effort,未标注 harness/温度,与基准官方实测榜不保证可比";

// Anthropic 官方发布页(Claude Opus 5.6 / Sonnet 5.6,2026-12-21):
//   https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
// 官方表(除特别说明外取各模型最高可用 effort;FrontierCode 2.0 Main 标 Xhigh;未标注 harness/温度):
//   FrontierCode 2.0 Main:Opus 57.6 / Sonnet 52.1(站内官方源已收录,不重复转录);
//   Terminal-Bench 4.1:73.0 / 67.9(2026-12-23 实测 tbench.ai 官方榜已自行收录 Opus 5.6 70.3 /
//     Sonnet 5.6 69.4,同为 Claude Code + max 档;同键种子会被跳过,仅保留作前向兜底,不覆盖 T1);
//   Terminal-Bench-Science 0.1:79.3 / 74.9、AutomationBench 1.5:63.0 / 50.0 ——
//     这两榜站内此前仅有 T3 聚合或无 5.6 条目,由种子补入。
// 不转录:BenchCAD 2.1 (with tools) 91.4 / 82.0(与站内 Vision2Code 全量程序口径不一致,未说明子集)、
//   AA Intelligence Index v5.1 65 / 59、Harvey LAB 2.0 Elo、HealthBench Professional、RoboDojo Sim、
//   CVE Rediscovery、Computational materials science 等站内无同名榜,不臆造。
const ANTHROPIC_56_URL = "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6";
const ANTHROPIC_56_CAVEAT = "Anthropic 官方发布自测(2026-12-21);表内除特别说明外为各模型最高可用 effort(FrontierCode 2.0 Main 标 Xhigh),未逐项标注 harness/温度,与基准官方实测榜不保证可比";

// 腾讯混元官方发布页(Hy4 正式版,2026-11-04):
//   https://hy.tencent.com/research/hy4  (SPA,正文与自测表需浏览器/接口取,表格为图片)
// 官方只给出与站内同口径的 DeepSWE v1.1 / TB 4.0 / TB-Science 0.1(及仅 Almost 的 ProgramBench);
// HLE 仅带工具口径、FrontierCode 2.0 / OSWorld 2.1 与站内版本不同、Agents' Last Exam 为 122 题子集、
// AutomationBench 为公开 600 题(站内主源为私有 held-out),均不转录。
const HY4_URL = "https://hy.tencent.com/research/hy4";
const HY4_CAVEAT = "腾讯混元 Hy4 正式版官方发布自测(2026-11-04);DeepSWE 用 mini-SWE-agent,TB 4.0 / TB-Science 用 Claude Code 框架,ProgramBench 仅公布 Almost,协议与基准官方实测榜不保证可比";

// Qwen4-Max 官方发布(2026-11-16):https://qwen.ai/blog?id=qwen4-max
// 官方综合图表给出 DeepSWE v1.1 75.7 / Terminal-Bench 4.0 48.5(Xhigh)/ ProgramBench 31.5 /
// Agents' Last Exam v1.1 46.7 / CodeArena Elo 1750 / AgentArena 净提升 7.5 / HLE 51.7 /
// AutomationBench-AA 72.5 / APEX-Agents 72.1。HLE 未标无工具口径、AutomationBench-AA 与站内
// Zapier 主榜不同、APEX-Agents 与站内 APEX-1 非同一榜,均不转录;CodeArena / AgentArena 走
// 对应源的 ANNOUNCED 人工转录种子(仅补缺)。官方图未标 harness/温度,与基准官方实测榜不保证可比。
const QWEN4MAX_URL = "https://qwen.ai/blog?id=qwen4-max";
const QWEN4MAX_CAVEAT = "Qwen 官方发布自测(2026-11-16);官方仅给汇总图表,Terminal-Bench 4.0 为 Xhigh 档、未标 harness/温度,ProgramBench/ALE 同图,与基准官方实测榜不保证可比";

// Hy4 flash 官方发布(2026-11-16):https://hy.tencent.com/research/hy4-flash
// 官方 Open Benchmarks 表给出 DeepSWE v1.1 64.6(mini-SWE-agent)/ ProgramBench Almost 16.0 /
// Terminal-Bench 4.0 19.2(Claude Code)/ AutomationBench v1.0.6 52.2(公开 600 题)/
// HLE-Full 55.2(带工具)/ OSWorld 2.1 68.1 / APEX-Agents 63.1。HLE 带工具、OSWorld 为 2.1
// (站内为 2.0)、APEX-Agents 与站内 APEX-1 非同一榜,均不转录;ProgramBench 仅 Almost,主指标留空。
const HY4FLASH_URL = "https://hy.tencent.com/research/hy4-flash";
const HY4FLASH_CAVEAT = "腾讯混元 Hy4 flash 官方发布自测(2026-11-16);DeepSWE 用 mini-SWE-agent,TB 4.0 用 Claude Code 框架,ProgramBench 仅公布 Almost,AutomationBench 为公开 600 题,协议与基准官方实测榜不保证可比";

// MiniMax M4 官方发布(2026-12-03):https://www.minimax.io/blog/m4
// 官方合并图(png)给出 30 项成绩,但「正文无 HTML 表格、只有图片」,故分数仍需人工按图转录(T2)。
// 图与图注要点(转录前必读,决定「能收哪几行」):
//   ① thinking effort 全表均为 Max;
//   ② Terminal Bench 4.1 = 56.6,来源 Artificial Analysis(官方明示「成绩来自 AA」);
//   ③ Vibe Code 76.4「由 vals.ai 进行测评」、DesignArena / Code Arena 为人工投票榜的 AutoEval 成绩;
//   ④ Posttrain 38.2 为「按官方 v1.2 配置内部自测」;
//   ⑤ HLE / GPQA 官方图里没有这两行 —— 故本模型不设 HLE / GPQA 种子(绝不臆造)。
// 口径判定:只收「站内同名榜 + 同版本 + 同测量口径」的项;口径不可比的宁可不录(见下方各榜取舍)。
const MINIMAX_M4_URL = "https://www.minimax.io/blog/m4";
const MINIMAX_M4_CAVEAT = "MiniMax M4 官方发布自测(2026-12-03,thinking effort 全表 Max);官方发布页成绩为整图(PNG),本表按图人工转录;官方未逐行标注 harness/温度,与基准官方实测榜不保证可比";

// GPT-6.1 Terra 发布(2026-10-27):
//   Terminal-Bench 4.0 最高推理档解决率 50.3%;官方发布页未标注 harness/温度,与官方实测榜不保证可比。
//   OpenAI 未公布该模型的 DeepSWE v1.1,故不设 DeepSWE 种子(不臆造分数)。
const OPENAI_TERRA_CAVEAT = "OpenAI 官方发布自测(GPT-6.1 Terra,2026-10-27);Terminal-Bench 4.0 最高推理档 50.3%,官方未标注 harness/温度,与基准官方实测榜不保证可比";

// Meta Muse Wonder 模型卡(2026-10-12):
//   表中标为 Terminal-Bench 4.0-AA(Muse Wonder 52.0 / Full 57.1),竞品为 best-effort,
//   与 tbench.ai 官方实测榜的 agent×model 口径不保证一致。
const META_WONDER_CAVEAT = "Meta 官方模型卡自测(Muse Wonder,2026-10-12);Terminal-Bench 4.0-AA 52.0,官方标注竞品为 best-effort,与 tbench.ai 官方榜不保证可比";

// 按榜单键组织。score 为统一百分制数值;各源按自身字段映射(deepswe 用 pass1,merger 源用 model/score)。
const SEEDS = {
  // DeepSWE v1.1 官方实测榜无 Qwen3.8-Flash,补之。
  deepswe_v11: [
    { name: "Qwen3.8-Flash", score: 58.7, effort: "—", src: "qwen-official", note: CAVEAT, sourceUrl: SOURCE_URL, publishOrigin: PUBLISH_ORIGIN },
    // DeepSeek 官方 2026-10-17 更新页自测(Mini-SWE-V2 框架);站内该模型的 datalearner 条目属上一版(0910)。
    { name: "DeepSeek-V4.1-Flash-1017", score: 77.0, effort: "—", src: "deepseek-official", note: DS_CAVEAT, sourceUrl: DS_UPDATES_URL },
    // Kimi 发布博客:75.5(Claude Code 框架);官方 datalearner/官方榜均尚无 K3.1 Pro。
    { name: "Kimi K3.1 Pro", score: 75.5, effort: "max", src: "moonshot-official", note: MS_CAVEAT, sourceUrl: MS_BLOG_URL },
    // 腾讯混元 Hy4 正式版官方自测 74.9(mini-SWE-agent,官方表主值)。
    { name: "Hy4", score: 74.9, effort: "—", src: "tencent-official", note: HY4_CAVEAT, sourceUrl: HY4_URL, publishOrigin: HY4_URL },
    // Qwen4-Max 官方 75.7(datalearner 已收录同值,此条为前向兜底,已存在则跳过)。
    { name: "Qwen4-Max", score: 75.7, effort: "—", src: "qwen-official", note: QWEN4MAX_CAVEAT, sourceUrl: QWEN4MAX_URL, publishOrigin: QWEN4MAX_URL },
    // 腾讯混元 Hy4 flash 官方 64.6(mini-SWE-agent)。
    { name: "Hy4 flash", score: 64.6, effort: "—", src: "tencent-official", note: HY4FLASH_CAVEAT, sourceUrl: HY4FLASH_URL, publishOrigin: HY4FLASH_URL }
  ],
  // Terminal-Bench 4.0:官方榜(tbench.ai RSC 流)与 datalearner 补充均无 DeepSeek 条目,由种子补入。
  // 官方标注使用 Claude Code 框架,故带 agent 字段(见 tbench 源的种子钩子)。
  tbench_v40: [
    { name: "DeepSeek-V4.1-Flash-1017", score: 42.3, agent: "Claude Code", date: "2026-10-17", src: "deepseek-official", note: DS_CAVEAT, sourceUrl: DS_UPDATES_URL },
    // Kimi 官方博客 65.7%(Claude Code 框架);tbench.ai 官方榜与 datalearner 均尚无 K3.1 Pro。
    { name: "Kimi K3.1 Pro", score: 65.7, agent: "Claude Code", effort: "max", date: "2026-10-24", src: "moonshot-official", note: MS_CAVEAT, sourceUrl: MS_BLOG_URL },
    // 腾讯混元 Hy4 正式版官方自测 44.4(Claude Code 框架)。
    { name: "Hy4", score: 44.4, agent: "Claude Code", date: "2026-11-04", src: "tencent-official", note: HY4_CAVEAT, sourceUrl: HY4_URL },
    // OpenAI 官方发布:最高推理档 50.3%;官方榜与 datalearner 均尚未收录。
    { name: "GPT-6.1 Terra", score: 50.3, effort: "max", date: "2026-10-27", src: "openai-official", note: OPENAI_TERRA_CAVEAT },
    // Meta 模型卡:Terminal-Bench 4.0-AA 52.0(Full 为 57.1,站内已由 datalearner 收录 58.08,不覆盖)。
    { name: "Muse Wonder", score: 52.0, effort: "max", date: "2026-10-12", src: "meta-official", note: META_WONDER_CAVEAT },
    // Qwen4-Max 官方 48.5(Xhigh;官方未标 harness)。
    { name: "Qwen4-Max", score: 48.5, effort: "xhigh", date: "2026-11-16", src: "qwen-official", note: QWEN4MAX_CAVEAT, sourceUrl: QWEN4MAX_URL },
    // 腾讯混元 Hy4 flash 官方 19.2(Claude Code 框架)。
    { name: "Hy4 flash", score: 19.2, agent: "Claude Code", date: "2026-11-16", src: "tencent-official", note: HY4FLASH_CAVEAT, sourceUrl: HY4FLASH_URL }
  ],
  // Terminal-Bench-Science 0.1:站内主源为 Harbor Hub 官方榜(17 条),explainx 镜像仅作回退;补 Kimi 官方自测。
  // Terminal-Bench 4.1:2026-12-22 实测 tbench.ai 官方榜(119 条)与 datalearner 补充均尚无 K3.2 Flash,
  // 由 Kimi 官方博客自测补入。官方榜本就按 agent×model 计分(同模型可挂不同 agent),故带 agent 字段入表;
  // 种子条目不占官方名次(rank 留 null),前端按 ver=4.1 与官方条目同列并标「厂商发布」。
  tbench_v41: [
    { name: "Kimi K3.2 Flash", score: 60.6, agent: "Claude Code", effort: "max", date: "2026-12-22", src: "moonshot-official", note: MS_K32_CAVEAT, sourceUrl: MS_K32_URL },
    // Anthropic 官方发布表 Terminal-Bench 4.1:Opus 5.6 73.0 / Sonnet 5.6 67.9(未标注 harness,最高可用 effort)。
    // 官方榜(tbench.ai,Claude Code + max)已收录 Opus 5.6 70.3 / Sonnet 5.6 69.4 时,isKnown 同键跳过,以 T1 为准。
    { name: "Claude Opus 5.6", score: 73.0, date: "2026-12-21", src: "anthropic-official", note: ANTHROPIC_56_CAVEAT, sourceUrl: ANTHROPIC_56_URL },
    { name: "Claude Sonnet 5.6", score: 67.9, date: "2026-12-21", src: "anthropic-official", note: ANTHROPIC_56_CAVEAT, sourceUrl: ANTHROPIC_56_URL }
  ],
  // Terminal-Bench-Science 0.1:站内主源为 Harbor Hub 官方榜(17 条),explainx 镜像仅作回退;补 Kimi 官方自测。
  tbscience: [
    { name: "Kimi K3.1 Pro", score: 38.1, agent: "Claude Code", effort: "max", date: "2026-10-24", src: "moonshot-official", note: MS_CAVEAT, sourceUrl: MS_BLOG_URL },
    // Kimi K3.2 Flash 官方图 47.1(Claude Code + max;图注:编码基准用 Claude Code harness)。
    // 2026-12-22 实测 Harbor Hub 官方榜尚无该模型;AI Release Tracker(T3)已聚合同值 47.1,本 T2 种子优先。
    { name: "Kimi K3.2 Flash", score: 47.1, agent: "Claude Code", effort: "max", date: "2026-12-22", src: "moonshot-official", note: MS_K32_CAVEAT, sourceUrl: MS_K32_URL },
    // MiniMax M4 官方合并图 42.9(图注「Terminal Bench Science:采用厂商或官方榜单成绩」)。
    // 2026-12-04 实测 Harbor Hub 官方榜尚无 M4,故按 T2 厂商自测入种子层补缺。
    { name: "MiniMax M4", score: 42.9, effort: "max", date: "2026-12-03", src: "minimax-official", note: MINIMAX_M4_CAVEAT, sourceUrl: MINIMAX_M4_URL },
    // 腾讯混元 Hy4 正式版官方自测 19.8(Claude Code 框架,同榜同版本 0.1)。
    { name: "Hy4", score: 19.8, agent: "Claude Code", date: "2026-11-04", src: "tencent-official", note: HY4_CAVEAT, sourceUrl: HY4_URL },
    // Anthropic 官方发布自测 74.6(highest-available effort;harness 未标注,与官方实测榜不保证可比)。
    { name: "Claude Fable 5.2", score: 74.6, date: "2026-11-10", src: "anthropic-official", note: ANTHROPIC_CAVEAT, sourceUrl: ANTHROPIC_RELEASE_URL },
    // Anthropic 官方发布表 Terminal-Bench-Science 0.1:Opus 5.6 79.3 / Sonnet 5.6 74.9。
    // 站内此前仅有 AI Release Tracker(T3)聚合值,官方种子(T2)优先,ART 自动跳过。
    { name: "Claude Opus 5.6", score: 79.3, date: "2026-12-21", src: "anthropic-official", note: ANTHROPIC_56_CAVEAT, sourceUrl: ANTHROPIC_56_URL },
    { name: "Claude Sonnet 5.6", score: 74.9, date: "2026-12-21", src: "anthropic-official", note: ANTHROPIC_56_CAVEAT, sourceUrl: ANTHROPIC_56_URL },
    // Gemini 4 Helium 官方 61.0(native harness,与 Harbor Hub 主榜跨 harness 不可横比)。
    { name: "Gemini 4 Helium", score: 61.0, effort: "xhigh", agent: "native harness", date: "2026-12-18", src: "google-official", note: GOOGLE_TBSCIENCE_CAVEAT, sourceUrl: GOOGLE_HELIUM_URL }
  ],
  // ProgramBench:主指标已统一为 Almost resolved(≥95%),这里只收录厂商官方明确标注 Almost 的发布值,
  // 只补官方榜/ datalearner 缺失的模型;未标注 Almost 的图表数字一律不转录(避免与主口径混排)。
  programbench: [
    { name: "Kimi K3.1 Pro", almost: 31.5, agent: "Claude Code", effort: "max", src: "moonshot-official",
      note: "Kimi 官方博客 ProgramBench binary score(Almost,≥95%)31.5", sourceUrl: MS_BLOG_URL },
    // 腾讯混元 Hy4 正式版官方只报 Almost(binary ≥95%)30.0。
    { name: "Hy4", almost: 30.0, src: "tencent-official",
      note: "腾讯混元 Hy4 官方发布 ProgramBench Almost(≥95%)30.0", sourceUrl: HY4_URL },
    // 腾讯混元 Hy4 flash 官方只报 Almost(almost solved)16.0。
    { name: "Hy4 flash", almost: 16.0, src: "tencent-official",
      note: "腾讯混元 Hy4 flash 官方发布 ProgramBench Almost 16.0", sourceUrl: HY4FLASH_URL }
  ],
  // NL2Repo-Bench:官方 datalearner/llm-stats 已收录 Flash,通常命中「已存在跳过」;此条为前向兜底。
  nl2repo: [
    { name: "Qwen3.8-Flash", score: 48.1, org: "Alibaba Cloud / Qwen Team", src: "qwen-official", note: CAVEAT, sourceUrl: SOURCE_URL, publishOrigin: PUBLISH_ORIGIN },
    { name: "DeepSeek-V4.1-Flash-1017", score: 68.2, org: "DeepSeek-AI", src: "deepseek-official", note: DS_CAVEAT, sourceUrl: DS_UPDATES_URL }
  ],
  // Agents' Last Exam:datalearner 已收录(Pass@1 24.3);此条为前向兜底。
  lastexam: [
    { name: "Qwen3.8-Flash", score: 24.3, org: "Alibaba Cloud / Qwen Team", effort: "未标注", src: "qwen-official", note: CAVEAT, sourceUrl: SOURCE_URL, publishOrigin: PUBLISH_ORIGIN },
    { name: "DeepSeek-V4.1-Flash-1017", score: 35.4, org: "DeepSeek-AI", effort: "未标注", date: "2026-10-17", src: "deepseek-official", note: DS_CAVEAT, sourceUrl: DS_UPDATES_URL },
    // Qwen4-Max 官方 Agents' Last Exam v1.1 46.7。
    { name: "Qwen4-Max", score: 46.7, org: "Alibaba Cloud / Qwen Team", effort: "未标注", date: "2026-11-16", src: "qwen-official", note: QWEN4MAX_CAVEAT, sourceUrl: QWEN4MAX_URL },
    // Gemini 4 Helium 官方 Agents' Last Exam v1.1 74.3(ALE Claw 官方 harness,平均分)。
    { name: "Gemini 4 Helium", score: 74.3, org: "Google DeepMind", effort: "xhigh", agent: "ALE Claw", date: "2026-12-18", src: "google-official", note: GOOGLE_HELIUM_CAVEAT, sourceUrl: GOOGLE_HELIUM_URL }
  ],
  // AutomationBench:站内为 Zapier 600 公开题严格全通过率;官方 Hy4 flash 表同版本 52.2。
  automationbench: [
    { name: "Hy4 flash", score: 52.2, org: "Tencent Hunyuan", effort: "未标注", date: "2026-11-16", src: "tencent-official",
      note: "腾讯混元 Hy4 flash 官方发布 AutomationBench v1.0.6 52.2(公开 600 题),2026-11-16", sourceUrl: HY4FLASH_URL },
    // Gemini 4 Helium 官方 AutomationBench v1.5 52.0(Pass^5,公开 600 题;与站内严格全通过率同口径)。
    { name: "Gemini 4 Helium", score: 52.0, org: "Google DeepMind", effort: "xhigh", date: "2026-12-18", src: "google-official", note: GOOGLE_HELIUM_CAVEAT, sourceUrl: GOOGLE_HELIUM_URL },
    // Anthropic 官方发布表 AutomationBench 1.5:Opus 5.6 63.0 / Sonnet 5.6 50.0(最高可用 effort,未标注 harness)。
    { name: "Claude Opus 5.6", score: 63.0, org: "Anthropic", effort: "未标注", date: "2026-12-21", src: "anthropic-official", note: ANTHROPIC_56_CAVEAT, sourceUrl: ANTHROPIC_56_URL },
    { name: "Claude Sonnet 5.6", score: 50.0, org: "Anthropic", effort: "未标注", date: "2026-12-21", src: "anthropic-official", note: ANTHROPIC_56_CAVEAT, sourceUrl: ANTHROPIC_56_URL }
  ],
  // HLE:官方更新页明确标注 w/o tools(42.6);HLE 源统一无工具口径后以 T2 入表,
  // 覆盖 AA 复测同模型的 39.2,避免官方分被第三方无工具分顶掉。
  hle: [
    { name: "DeepSeek-V4.1-Flash-1017", score: 42.6, org: "DeepSeek-AI", src: "deepseek-official",
      note: "DeepSeek 官方更新页 HLE (w/o tools) 42.6(纯文本 44.0),2026-10-17", sourceUrl: DS_UPDATES_URL },
    // HLE-Full 无工具 51.1(全量 2500 题,未标 * 即非纯文本子集);同页带工具 70.0 按站内口径不收录。
    { name: "Kimi K3.1 Pro", score: 51.1, org: "Moonshot AI", src: "moonshot-official",
      note: "Kimi 官方博客 HLE-Full (w/o tools) 51.1,2026-10-24;带工具 70.0 未采用", sourceUrl: MS_BLOG_URL }
  ]
};

function forBenchmark(benchKey) { return SEEDS[benchKey] || []; }

// ===== 官方发布页自动抽取的成绩(scripts/lib/official-scores.js -> official_releases.js) =====
// 与上面人工转录的 SEEDS 同形状、同语义,区别只是来源是自动解析而非手抄。
// 合并策略:
//   1) 启动时把 data/official_releases.js 的 scores 并入 SEEDS(自动条目排在人工条目之后,
//      appendMissingSeed 按「已存在则跳过」处理,故人工转录的分数优先级更高,不会被自动值顶掉);
//   2) 只并入 hle / gpqa 两榜 —— 这两榜的官方表格口径与站内一致(实测同型号分数相同),
//      其它榜单的官方表 harness 差异大,仍走人工核对。
const AUTO_BENCHES = ["hle", "gpqa"];
function loadAutoScores() {
  let data = null;
  try {
    const fs = require("fs");
    const path = require("path");
    const vm = require("vm");
    const CONFIG = require("./config");
    const p = path.join(CONFIG.DATA_DIR, "official_releases.js");
    if (!fs.existsSync(p)) return null;
    const sb = { window: {} };
    vm.createContext(sb);
    vm.runInContext(fs.readFileSync(p, "utf8"), sb, { filename: p });
    data = sb.window.OFFICIAL_RELEASES || null;
  } catch (e) {
    console.log("  [official-scores] 读取官方发布成绩失败,跳过自动并入: " + e.message);
    return null;
  }
  if (!data || !data.scores) return null;
  return data.scores;
}

let autoMerged = false;
function mergeAutoScores() {
  if (autoMerged) return 0;
  autoMerged = true;
  const scores = loadAutoScores();
  if (!scores) return 0;
  let added = 0, replaced = 0;
  AUTO_BENCHES.forEach(function (bench) {
    const list = scores[bench] || [];
    if (!list.length) return;
    if (!SEEDS[bench]) SEEDS[bench] = [];

    // 已存在条目的索引:canonKey -> SEEDS 里的那条(用于层级比较与替换)
    const byKey = {};
    SEEDS[bench].forEach(function (s) {
      const k = canonKey(s.name);
      if (k && !byKey[k]) byKey[k] = s;
    });

    // 自动条目自身也按 canonKey 去重:官方不同发布页对同一模型有不同写法
    // (「Claude-Opus-4.6」与「Opus-4.6 Max」),不去重会把同一条分数补两次。
    list.forEach(function (r) {
      const k = canonKey(r.model);
      if (!k) return;
      const autoSrc = r.src || "official-auto";
      const cur = byKey[k];
      if (cur) {
        // 已存在同模型:按渠道层级决定是否用官方分替换。
        // 人工转录(T2)与自动解析(T2)同级 -> 保留人工(人工经过口径核对);
        // 表内是 T3 第三方(benchlm / aa / 聚合)而官方是 T2 -> 官方更权威,替换。
        const curTier = tierOf(cur.src);
        const newTier = tierOf(autoSrc);
        if (newTier < curTier) {
          console.log("  [official-scores] 官方分替换低层级来源: " + r.model +
            "  " + cur.score + "(" + (cur.src || "?") + " T" + curTier + ")" +
            " -> " + r.score + "(" + autoSrc + " T" + newTier + ")");
          cur.score = r.score;
          cur.src = autoSrc;
          cur.note = "官方发布页表格自动解析" + (r.title ? "(" + r.title + ")" : "") +
            (r.date ? "," + r.date : "") + ";HLE 仅取无工具行;替换原 T" + curTier + " 第三方分";
          cur.sourceUrl = r.url || "";
          cur.auto = true;
          replaced++;
        }
        return;
      }
      const rec = {
        name: r.model,
        score: r.score,
        src: autoSrc,
        note: "官方发布页表格自动解析" + (r.title ? "(" + r.title + ")" : "") +
          (r.date ? "," + r.date : "") + ";HLE 仅取无工具行",
        sourceUrl: r.url || "",
        auto: true
      };
      SEEDS[bench].push(rec);
      byKey[k] = rec;
      added++;
    });
  });
  if (added) console.log("  [official-scores] 自动并入 HLE/GPQA 种子 " + added + " 条");
  if (replaced) console.log("  [official-scores] 官方分替换低层级来源 " + replaced + " 条");
  return added;
}

// 渠道层级(数字越小越可信):取自 config.srcTiers;未登记的按最不可信处理。
// 用途:官方发布页(T2)遇到表内已有 T3 第三方分时,应以官方分为准 ——
// 第三方聚合常有子集/复测口径差异(实测 Qwen3-Max-Thinking 官方 37.6 vs aa 11.9)。
var _tiers;
function tierOf(src) {
  if (_tiers === undefined) {
    try { _tiers = require("./config").srcTiers || {}; } catch (e) { _tiers = {}; }
  }
  const t = _tiers[src];
  return t != null ? t : 9;
}
// 立即执行:各榜单源在 require 本模块后马上调用 forBenchmark,必须在此之前并好。
// 注意:调用必须放在本文件最末尾 —— canonKey 依赖下方定义的 ABBR,
// 若在此之前执行会读到 undefined(函数声明会提升,但 var 赋值不会)。

// 判重键:官方表头的写法常与站内不同(「Claude 4.5 Opus」vs「Claude Opus 4.5」、
// 「DS-V4-Pro Max」vs「DeepSeek-V4-Pro Max」),单一策略都会漏判。
// 采用「宽松键」为主:先折叠厂商缩写,再拆成字母段与数字段各自排序后拼接 ——
//   "Claude 4.5 Opus" / "Claude Opus 4.5"  → w:claudeopus|4-5
//   "DS-V4-Pro Max"   / "DeepSeek-V4-Pro Max" → w:deepseekvpromax|4
// 这比 canon() 更适合做「判重」:canon 对未登记写法会退化成自动建档(vendor=其他),
// 反而把同一模型判成两个。canon 只在宽松键为空时兜底。
// 合并与补缺两处必须用同一口径,否则会补进重复条目。
var _canon;
// 厂商名缩写:官方表格受列宽限制常用缩写,展开后再比较。
// ⚠ openai 不能无条件替换成 gpt:「OpenAI o4 - mini」与「GPT-4o mini」是不同模型,
//   替换后两者会撞键被误判为同一模型。只在「openai + 数字」这种写法下才折叠。
var ABBR = [
  [/deepseek/g, "deepseek"], [/^ds(?=[0-9\- ]|v[0-9])/g, "deepseek"],
  [/kimi/g, "kimi"], [/^k(?=[0-9])/g, "kimi"],
  [/claude/g, "claude"], [/anthropic/g, "claude"],
  [/gemini/g, "gemini"], [/^g(?=[0-9])/g, "gemini"],
  [/qwen/g, "qwen"], [/glm/g, "glm"], [/zhipu/g, "glm"],
  [/gemma/g, "gemma"]
];
function canonKey(name) {
  let s = String(name || "").toLowerCase();
  ABBR.forEach(function (p) { s = s.replace(p[0], p[1]); });
  let words = (s.match(/[a-z]+/g) || []);
  // 去掉「纯档位/规格」词:官方表格里同一个模型常带档位标注
  // (「Opus-4.6 Max」与「Claude-Opus-4.6」是同一模型),这些词不参与判重。
  // ⚠ Thinking / Preview / Instruct 是真变体(分数可能不同,如 Claude Opus 4.5 30.8
  //   与 Claude Opus 4.5 Thinking 30.1),绝不能当作档位词去掉,否则会误合并两个模型。
  const EFFORT = {
    max: 1, high: 1, medium: 1, low: 1, xhigh: 1,
    base: 1, full: 1, claude: 1, anthropic: 1
  };
  words = words.filter(function (w) { return !EFFORT[w]; });
  const w = words.sort().join("");
  const nums = (s.match(/\d+(?:\.\d+)?/g) || [])
    .map(function (n) { return n.split(".").join("-"); })
    .sort().join("");
  if (w) return "w:" + w + "|" + nums;
  // 纯数字/符号名:退回 canon 或 normName
  if (_canon === undefined) {
    try { _canon = require("./model-map").canon || false; } catch (e) { _canon = false; }
  }
  if (_canon) {
    try { const c = _canon(name); if (c && c.id) return "c:" + String(c.id).toLowerCase(); } catch (e) {}
  }
  return "n:" + normName(name);
}

// 为走 createTierMerger 的源做「后处理补缺」:仅追加 seed 中尚未出现的模型,
// 不改动既有条目的分数/来源;追加后按 score 降序重排并重编 rank(从 1 起)。
// nameOf: 从已合并记录取模型名的函数(merger 源记录用 .model)。返回新增条数。
function appendMissingSeed(models, benchKey, nameOf) {
  const seeds = forBenchmark(benchKey);
  if (!seeds.length) return 0;
  const have = {};
  (models || []).forEach(function (m) { have[canonKey(nameOf ? nameOf(m) : m.model)] = true; });
  let added = 0;
  seeds.forEach(function (s) {
    const k = canonKey(s.name);
    if (have[k]) { console.log("  [" + srcOf(s) + "] 已收录,跳过: " + s.name); return; }
    have[k] = true;
    const rec = { model: s.name, score: s.score, src: srcOf(s) };
    ["org", "effort", "agent", "date", "size", "context", "cost", "license"].forEach(function (k2) { if (s[k2] != null) rec[k2] = s[k2]; });
    models.push(rec);
    added++;
    console.log("  [" + srcOf(s) + "] 补缺: " + s.name + " (" + s.score + ")");
  });
  if (added) {
    models.sort(function (a, b) { return b.score - a.score; });
    models.forEach(function (m, i) { m.rank = i + 1; });
  }
  return added;
}

// 模块加载即并入官方自动成绩(必须放在文件末尾:canonKey 依赖上方定义的 ABBR)
mergeAutoScores();

module.exports = { SEEDS: SEEDS, forBenchmark: forBenchmark, normName: normName, srcOf: srcOf, appendMissingSeed: appendMissingSeed, canonKey: canonKey };
