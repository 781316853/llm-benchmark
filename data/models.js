// 规范化模型映射:把五个基准中同一模型的不同命名归一到 canonical 名,并附厂商与配色。
// 别名数组列出各数据文件中出现的"原始模型名"字面值;data.js 会再做兜底归一(去空格/小写/剥离 effort 后缀)。
window.MODEL_MAP = {
  canonical: [
    { id: "Claude Fable 5",   vendor: "Anthropic", color: "#D97757", aliases: ["claude-fable-5", "Claude Fable 5", "Fable-5 (high)", "Fable-5", "Claude 5 Fable"] },
    { id: "Claude Fable 5.1", vendor: "Anthropic", color: "#E0977B", aliases: ["claude-fable-5.1", "claude-fable-5-1", "Claude Fable 5.1", "Claude Fable 5.1 (high)", "Fable-5.1", "Fable-5.1 (high)", "Fable 5.1", "Claude 5.1 Fable"] },
    { id: "Claude Fable 5.2", vendor: "Anthropic", color: "#E88E70", aliases: ["claude-fable-5.2", "claude-fable-5-2", "Claude Fable 5.2", "Claude Fable 5.2 (high)", "Fable-5.2", "Fable 5.2"] },
    { id: "Claude Mythos Preview", vendor: "Anthropic", color: "#C66040", aliases: ["Claude Mythos Preview", "Claude Mythos 5"] },
    { id: "Claude Mythos 5.2", vendor: "Anthropic", color: "#B34A2C", aliases: ["Claude Mythos 5.2", "claude-mythos-5.2", "claude-mythos-5-2", "Mythos 5.2"] },
    { id: "Claude Opus 4.8",  vendor: "Anthropic", color: "#E29060", aliases: ["claude-opus-4.8", "Claude Opus 4.8", "Claude Opus 4.8 (high)", "claude-opus-4-8", "Opus 4.8", "Opus 4.8 (max)"] },
    { id: "Claude Sonnet 5",  vendor: "Anthropic", color: "#C58A6B", aliases: ["claude-sonnet-5", "Claude Sonnet 5", "Claude Sonnet 5 (high)", "Sonnet 5", "Sonnet 5 (high)", "sonnet-5", "sonnet-5-high"] },
    { id: "Claude Opus 4.7",  vendor: "Anthropic", color: "#B07B5C", aliases: ["Claude Opus 4.7", "claude-opus-4-7", "Opus 4.7"] },
    { id: "Claude Opus 4.6",  vendor: "Anthropic", color: "#A06E51", aliases: ["Claude Opus 4.6", "claude-opus-4-6 (thinking)", "claude-opus-4-6", "Opus 4.6"] },
    { id: "Claude Sonnet 4.6",vendor: "Anthropic", color: "#90614A", aliases: ["claude-sonnet-4.6", "Claude Sonnet 4.6", "Claude Sonnet 4.6 (high)", "Sonnet 4.6"] },
    { id: "Claude Sonnet 4.5",vendor: "Anthropic", color: "#A07050", aliases: ["claude-4-5-Sonnet", "Claude Sonnet 4.5", "claude-sonnet-4-5-20250929"] },
    { id: "Claude Haiku 4.5", vendor: "Anthropic", color: "#704936", aliases: ["claude-haiku-4-5", "claude-haiku-4.5", "Claude Haiku 4.5", "claude-4-5-haiku", "Claude Haiku 4 5 20251001 Thinking", "claude-haiku-4-5-20251001"] },
    { id: "Claude Opus 4.5",  vendor: "Anthropic", color: "#805443", aliases: ["Claude Opus 4.5", "Opus 4.5", "claude-opus-4-5-20251101"] },
    { id: "GPT-5.6 Sol",      vendor: "OpenAI",    color: "#0A8F6A", aliases: ["gpt-5-6-sol", "gpt-5.6-sol-0829", "GPT 5.6 Sol"] },
    { id: "GPT-5.6 Terra",    vendor: "OpenAI",    color: "#0FA37E", aliases: ["gpt-5-6-terra", "GPT 5.6 Terra"] },
    { id: "GPT-5.6 Luna",     vendor: "OpenAI",    color: "#15B893", aliases: ["gpt-5-6-luna", "GPT 5.6 Luna"] },
    { id: "GPT-5.5",          vendor: "OpenAI",    color: "#10A37F", aliases: ["gpt-5.5", "GPT 5.5", "GPT-5.5 (high)", "GPT-5.5(high)"] },
    { id: "GPT-5.4",          vendor: "OpenAI",    color: "#1FB892", aliases: ["gpt-5.4", "GPT 5.4", "GPT 5.4 (xhigh)", "GPT-5.4 (high)", "GPT-5.4(high)", "gpt-5.4 (xHigh)", "Gpt 5.4 2026 03 05", "Gpt 5.4 2026 03 05 High"] },
    { id: "GPT-5.4 Mini",     vendor: "OpenAI",    color: "#3FC9A6", aliases: ["gpt-5-4-mini", "GPT 5.4 Mini", "gpt-5.4-mini", "GPT-5.4 mini", "Gpt 5.4 Mini 2026 03 17"] },
    { id: "GPT-5.4 Nano",     vendor: "OpenAI",    color: "#4FD4B8", aliases: ["GPT-5.4 nano", "gpt-5.4-nano"] },
    { id: "GPT-5.3 Codex",    vendor: "OpenAI",    color: "#28BFA8", aliases: ["GPT-5.3 Codex", "gpt-5.3-codex-spark"] },
    { id: "GPT-5.2",          vendor: "OpenAI",    color: "#2EC9B0", aliases: ["gpt-5.2", "GPT 5.2"] },
    { id: "GPT-5.2 Codex",    vendor: "OpenAI",    color: "#28BFA8", aliases: ["gpt-5.2-codex", "GPT 5.2 Codex"] },
    { id: "GPT-5",            vendor: "OpenAI",    color: "#40D4BE", aliases: ["gpt-5-2025-08-07 (High)", "GPT 5"] },
    { id: "GLM-5.2",          vendor: "zAI",       color: "#5B6CFF", aliases: ["glm-5.2", "GLM 5.2", "GLM-5.2(max)"] },
    { id: "GLM-5.1",          vendor: "zAI",       color: "#7485FF", aliases: ["GLM-5.1", "GLM 5.1"] },
    { id: "GLM 4.6",          vendor: "zAI",       color: "#94A3FF", aliases: ["glm-4.6"] },
    { id: "Gemini 3.5 Flash", vendor: "Google",    color: "#4285F4", aliases: ["gemini-3.5-flash", "Gemini 3.5 Flash", "Gemini 3.5 Flash (high)"] },
    { id: "Gemini 3 Flash",   vendor: "Google",    color: "#6EA6F7", aliases: ["gemini-3-flash", "Gemini 3 Flash"] },
    { id: "Gemini 3 Flash Preview", vendor: "Google", color: "#62A2F0", aliases: ["gemini-3-flash-preview", "Gemini 3 Flash Preview"] },
    { id: "Gemini 3.1 Pro",   vendor: "Google",    color: "#5A95F5", aliases: ["gemini-3.1-pro", "gemini-3.1-pro (thinking)", "Gemini 3.1 Pro"] },
    { id: "Gemini 3.1 Pro Preview", vendor: "Google", color: "#4E8BF0", aliases: ["gemini-3-1-pro-preview", "Gemini 3.1 Pro Preview"] },
    { id: "Gemini 3 Pro",     vendor: "Google",    color: "#7AB0F8", aliases: ["Gemini 3 Pro"] },
    { id: "Gemini 3 Pro Preview", vendor: "Google", color: "#7BB5F5", aliases: ["gemini-3-pro-preview", "Gemini 3 Pro Preview"] },
    { id: "Kimi-K2.7-Code",   vendor: "Moonshot",  color: "#7C5CFF", aliases: ["kimi-k2.7-code", "Kimi-K2.7-Code"] },
    { id: "Kimi-K2.6",        vendor: "Moonshot",  color: "#8E6EFF", aliases: ["Kimi-K2.6 (Think)", "Kimi K2.6", "Kimi 2.6"] },
    { id: "Kimi K2.6 Code Preview", vendor: "Moonshot", color: "#9C82FF", aliases: ["K2.6-code-preview", "Kimi K2.6 Code Preview"] },
    { id: "Kimi K2.5",        vendor: "Moonshot",  color: "#A08FFF", aliases: ["Kimi K2.5", "kimi-k2-instruct", "Kimi K2 Instruct"] },
    { id: "Kimi K3",          vendor: "Moonshot",  color: "#6A4CFF", aliases: ["Kimi K3", "kimi-k3", "Kimi-K3", "Kimi-K3 (max)", "k3"] },
    // ModelDial 的 slug 写作 "k3.1-pro",补别名避免被自动建档成「其他」幽灵条目。
    { id: "Kimi K3.1 Pro",    vendor: "Moonshot",  color: "#5A3DF5", aliases: ["Kimi K3.1 Pro", "kimi-k3-1-pro", "Kimi-K3.1-Pro", "kimi-k3.1-pro", "kimi-3.1-pro", "Kimi-3.1-Pro", "kimi-3-1-pro", "Kimi K3.1", "kimi-k3.1", "k3.1-pro", "k3-1-pro", "k3.1 Pro", "K3.1 Pro", "k3.1"] },
    // Kimi K3.2 Flash(2026-12-22 官方博客发布):独立建档,别名兼容连字符/点号写法,防止被自动建档成「其他」。
    { id: "Kimi K3.2 Flash",  vendor: "Moonshot",  color: "#4B32E8", aliases: ["Kimi K3.2 Flash", "kimi-k3-2-flash", "Kimi-K3.2-Flash", "kimi-k3.2-flash", "kimi-3.2-flash", "Kimi-3.2-Flash", "Kimi K3.2", "kimi-k3.2", "k3.2-flash", "k3-2-flash", "K3.2 Flash", "k3.2"] },
    // Kimi K2 世代的历史变体:原先未建档,由 canon() 兜底自动建档(厂商被记为「其他」、颜色取默认灰),
    // 且 id 会随加载顺序漂移(如同一个「Kimi K2」可能被登记为 "Kimi K2" 或 "Kimi-k2")。
    // 四个变体按独立模型建档 —— 沿用 kimi-for-coding 的判断原则:未证实的同一性不合并。
    { id: "Kimi K2",          vendor: "Moonshot",  color: "#B3A6FF", aliases: ["Kimi K2", "kimi-k2", "Kimi-k2"] },
    { id: "Kimi K2-Thinking-0905", vendor: "Moonshot", color: "#BCB0FF", aliases: ["Kimi K2-Thinking-0905"] },
    { id: "Kimi-K2-Thinking-Turbo", vendor: "Moonshot", color: "#C5BAFF", aliases: ["kimi-k2-thinking-turbo", "Kimi-K2-Thinking-Turbo"] },
    { id: "Kimi-K2.5-Instant", vendor: "Moonshot", color: "#AFA0FF", aliases: ["kimi-k2.5-instant", "Kimi-K2.5-Instant"] },
    // DeepSeek V4 Pro 0423 / V4 Flash 0423:llmbenchmark.ai 旧镜像给官方 deepseek-v4-pro / deepseek-v4-flash-high
    //   行加的日期标签。官方数据集 full 历史(2026-12-24 核对)显示这两条 slug 分别始于 2026-07-02 / 2026-07-31
    //   (Flash 与 0731 代吻合;Pro 的 0813 构建 slug 自 2026-08-14 起),从未出现 0423 命名。
    //   这里显式登记为 0813 / 0731 的别名,避免抓取端把它们当成新模型另建档(幽灵条目)。
    { id: "DeepSeek V4 Pro 0813", vendor: "DeepSeek", color: "#5A74FE", aliases: ["DeepSeek V4 Pro", "DeepSeek V4 Pro (max)", "DeepSeek V4 Pro (high)", "DeepSeek-V4-Pro-Max", "deepseek-v4-pro", "deepseek-v4-pro-high-20260813", "DeepSeek V4 Pro preview", "DeepSeek V4 Pro preview(max)", "deepseek-v4-pro-high-preview", "DeepSeek V4 Pro 0813", "DeepSeek V4 Pro 0813 (max)", "DeepSeek-V4-Pro-0813", "DeepSeek-V4-Pro-0813-Max", "deepseek-v4-pro-0813", "DeepSeek V4 Pro 0423", "DeepSeek-V4-Pro-0423", "deepseek-v4-pro-0423"] },
    { id: "DeepSeek V4 Flash 0731", vendor: "DeepSeek", color: "#6286FE", aliases: ["DeepSeek V4 Flash", "DeepSeek V4 Flash (max)", "DeepSeek-V4-Flash-Max", "deepseek-v4-flash", "deepseek-v4-flash-high", "DeepSeek V4 Flash preview", "DeepSeek-V4-Flash-Preview", "deepseek-v4-flash-high-preview", "DeepSeek V4 Flash 0731", "DeepSeek V4 Flash (0731)", "DeepSeek-V4-Flash-0731", "DSV4F0731", "DeepSeek V4 Flash 0423", "DeepSeek-V4-Flash-0423", "deepseek-v4-flash-0423"] },
    { id: "DeepSeek V3.2",    vendor: "DeepSeek",  color: "#7A92FE", aliases: ["deepseek-v3p2"] },
    { id: "Qwen3.7-Max",      vendor: "Alibaba",   color: "#FF6A00", aliases: ["Qwen3.7-Max", "Qwen3.7 Max", "qwen3.7-max-20260517", "qwen-3-7-max"] },
    { id: "Qwen3.7-Plus",     vendor: "Alibaba",   color: "#FF7A14", aliases: ["Qwen3.7-Plus", "Qwen 3.7 Plus", "qwen-3.7-plus"] },
    { id: "Qwen3.6-Plus",     vendor: "Alibaba",   color: "#FF8533", aliases: ["Qwen3.6-Plus(Think)", "Qwen3.6-Plus", "Qwen3.6 Plus", "qwen-3-6-plus"] },
    { id: "Qwen3.6-27B",      vendor: "Alibaba",   color: "#FF9547", aliases: ["Qwen3.6-27B"] },
    { id: "Qwen3.6-35B-A3B",  vendor: "Alibaba",   color: "#FFA05A", aliases: ["Qwen3.6-35B-A3B"] },
    { id: "Qwen3-Coder 480B", vendor: "Alibaba",   color: "#FF9A4D", aliases: ["qwen3-coder-480b-a35b", "qwen3-coder-480b-a35b-instruct"] },
    { id: "Qwen3 235B",       vendor: "Alibaba",   color: "#FFAC66", aliases: ["qwen3-235b-a22b"] },
    { id: "Grok 4.5",         vendor: "xAI",       color: "#9AA3AF", aliases: ["Grok 4.5", "grok-4.5"] },
    { id: "Grok 4.1",         vendor: "xAI",       color: "#A3ABB6", aliases: ["Grok 4.1", "grok-4.1"] },
    { id: "Grok 4",           vendor: "xAI",       color: "#B0B7C0", aliases: ["Grok 4", "grok-4", "Grok-4"] },
    { id: "Grok 4.3",         vendor: "xAI",       color: "#AEB5BC", aliases: ["grok-4.3"] },
    { id: "Grok Build",       vendor: "xAI",       color: "#B8BFC6", aliases: ["grok-build-0-1", "grok-build-0.1", "Grok Build"] },
    { id: "Tencent Hy3",      vendor: "Tencent",   color: "#12B7F5", aliases: ["Tencent Hy3 (high)", "Hy3"] },
    { id: "Tencent Hy3 Preview", vendor: "Tencent", color: "#1FC4FF", aliases: ["Tencent Hy3 Preview", "hy3 preview"] },
    { id: "MiniMax-M3",       vendor: "MiniMax",   color: "#FF5C8A", aliases: ["MiniMax-M3", "minimax-m3", "MiniMax M3"] },
    // MiniMax M4(2026-12-03 发布;2.74T 总参 / 66B 激活 / 百万上下文;Vals 系列榜以 "MiniMax-M4" 建档)
    { id: "MiniMax M4",       vendor: "MiniMax",   color: "#FF6F9C", aliases: ["MiniMax M4", "MiniMax-M4", "minimax-m4", "minimax_MiniMax-M4"] },
    { id: "MiniMax M3.1 Flash Preview", vendor: "MiniMax", color: "#F2668E", aliases: ["MiniMax M3.1 Flash Preview", "MiniMax-M3.1-Flash-Preview", "minimax-m3.1-flash-preview", "MiniMax M3.1", "minimax-m3.1"] },
    // ModelDial 将正式版与 Preview 分列(75.7 vs 69.6),DeepSWE/TB 亦收正式版,故正式版单独建档
    { id: "MiniMax M3.1 Flash", vendor: "MiniMax", color: "#FF6F9C", aliases: ["MiniMax M3.1 Flash", "MiniMax-M3.1-Flash", "minimax-m3.1-flash"] },
    { id: "MiniMax-M2.7",     vendor: "MiniMax",   color: "#FF7DA3", aliases: ["minimax-m2-7", "MiniMax-M2.7", "MiniMax M2.7"] },
    { id: "MiniMax M2.5",     vendor: "MiniMax",   color: "#FF9EBB", aliases: ["MiniMax M2.5", "minimax-m2-5"] },
    { id: "MiniMax M2.1",     vendor: "MiniMax",   color: "#FFB0CC", aliases: ["minimax-2.1", "minimax-m2.1", "minimax-m2-1-preview"] },
    { id: "Seed 2.1 Pro",     vendor: "ByteDance", color: "#3C8CFF", aliases: ["Seed 2.1 Pro", "seed-2.1-pro-preview", "Seed-2.1-Pro-0915", "seed2.1 pro preview", "Doubao-Seed-2.1-Pro", "doubao-seed-2-1-pro-260915"] },
    { id: "Seed 2.1 Turbo",   vendor: "ByteDance", color: "#5A9DFF", aliases: ["Seed 2.1 Turbo"] },
    { id: "Doubao-Seed-2.0-Code", vendor: "ByteDance", color: "#3C8CFF", aliases: ["Doubao-Seed-2.0-Code (high)", "Seed-2.0-Code(high)"] },
    { id: "MiMo-V2.6-Pro",    vendor: "Xiaomi",    color: "#FF5C00", aliases: ["MiMo-V2.6-Pro", "mimo-v2.6-pro", "MiMo V2.6 Pro"] },
    { id: "MiMo-V2.6-Flash",  vendor: "Xiaomi",    color: "#FF6E14", aliases: ["MiMo-V2.6-Flash", "mimo-v2.6-flash", "mimo-v2-6-flash", "MiMo V2.6 Flash"] },
    { id: "MiMo-V2.5-Pro",    vendor: "Xiaomi",    color: "#FF6900", aliases: ["MiMo-V2.5-Pro"] },
    { id: "MiMo-V2.5",        vendor: "Xiaomi",    color: "#FF831A", aliases: ["MiMo-V2.5"] },
    // 2026-12-01 阶跃星辰发布 Step 5 正式版(官方模型 ID step-5),与 Preview(step-5-preview)是不同模型,
    // 单独建档。此前 Preview 时期 "Step 5" 是它的简称,故把该别名从 Preview 条目移除、
    // 归给正式版 —— 否则 ModelDial 的 step-5 / llm2014 的 "Step 5 (max)" 会被误并进 Preview。
    // 官方定价 step-5 与 step-5-preview 同价(输入 ¥7 / 缓存 ¥0.70 / 输出 ¥20)。
    { id: "Step 5",           vendor: "StepFun",   color: "#5B3BC4", aliases: ["Step 5", "step-5", "Step5", "StepFun-Step-5", "阶跃 Step 5", "Step 5 正式版"] },
    { id: "Step 5 Preview",   vendor: "StepFun",   color: "#7E5BEA", aliases: ["Step 5 Preview", "step-5-preview", "StepFun-Step-5-Preview"] },
    { id: "Meta Muse Spark 1.1",  vendor: "Meta",      color: "#0866FF", aliases: ["Muse Spark", "meta/muse_spark", "Muse Spark 1.1", "Meta Muse Spark", "Meta Muse Spark 1.1"] },
    { id: "MAI-Thinking-1",   vendor: "Microsoft", color: "#0078D4", aliases: ["MAI-Thinking-1"] },
    { id: "MAI-Code-1-Flash", vendor: "Microsoft", color: "#2A9DE8", aliases: ["MAI-Code-1-Flash"] },
    { id: "Gemma 3 27B",      vendor: "Google",    color: "#9AC4FA", aliases: ["gemma-3-27b-it"] },
    { id: "Gemma 4 31B",      vendor: "Google",    color: "#A8CEFB", aliases: ["Gemma 4 31B", "gemma-4-31b"] },
    { id: "Llama 3.1 405B",   vendor: "Meta",      color: "#4171E0", aliases: ["llama3-1-405b-instruct"] },
    { id: "Llama 4 Maverick", vendor: "Meta",      color: "#5B85E8", aliases: ["llama4-maverick-17b-instruct"] },
    { id: "Codestral",        vendor: "Mistral",   color: "#FF7043", aliases: ["codestral-2405"] },
    { id: "GPT-OSS 120B",     vendor: "OpenAI",    color: "#50D4C8", aliases: ["gpt-oss-120b"] },
    { id: "North Mini Code 1.0", vendor: "North",  color: "#8A8F98", aliases: ["North Mini Code 1.0"] },
    // ===== Code Arena · WebDev(LMArena)上榜补充的纯前端方向新模型(2026-08) =====
    { id: "Claude Opus 5",    vendor: "Anthropic", color: "#B3603F", aliases: ["Claude Opus 5", "claude-opus-5-max", "claude-opus-5-high", "claude-opus-5", "Opus 5", "Opus 5 (max)", "opus-5", "opus-5-max"] },
    { id: "Qwen3.8-Max",      vendor: "Alibaba",   color: "#FF6A00", aliases: ["Qwen3.8-Max", "qwen3.8-max", "Qwen3.8-Max-0902", "qwen3.8-max-0902", "Qwen3.8-Max (0902)", "Qwen3.8 Max 0902", "qwen-3-8-max", "qwen-3-8-max-0902"] },
    { id: "Qwen3.8-27B",      vendor: "Alibaba",   color: "#FF7A14", aliases: ["Qwen3.8-27B", "qwen3.8-27b", "qwen-3-8-27b"] },
    { id: "Grok 4.6",         vendor: "xAI",       color: "#9099A4", aliases: ["Grok 4.6", "grok-4.6-high", "grok-4.6"] },
    { id: "GLM-5.3",          vendor: "zAI",       color: "#5B6CFF", aliases: ["GLM-5.3", "glm-5.3-max", "GLM-5.3(max)", "GLM 5.3"] },
    { id: "Gemini 3.7 Flash", vendor: "Google",    color: "#4285F4", aliases: ["Gemini 3.7 Flash", "gemini-3.7-flash-high"] },
    { id: "Gemini 3.6 Flash", vendor: "Google",    color: "#5A95F5", aliases: ["Gemini 3.6 Flash", "gemini-3.6-flash-high"] },
    { id: "Meta Muse Spark 1.2", vendor: "Meta",   color: "#0870FF", aliases: ["Meta Muse Spark 1.2", "muse-spark-1.2", "muse-spark-1.2 (xhigh)", "muse-spark-1.2-contributor"] },
    { id: "Muse Spark 1.3",     vendor: "Meta",    color: "#0878FF", aliases: ["Muse Spark 1.3", "muse-spark-1-3", "muse-spark-1-3-xhigh", "Muse Spark 1.3 (max)", "Muse Spark 1.3 (xhigh)", "muse-spark-1.3-contributor"] },
    { id: "Qwen3.6-Max",      vendor: "Alibaba",   color: "#FF7A14", aliases: ["Qwen3.6-Max", "Qwen3.6-Max Preview", "qwen3.6-max-preview", "Qwen 3.6 Max", "Qwen 3.6 Max (preview)"] },
    // ===== 各源新上榜补充登记的模型(2026-08) =====
    { id: "Qwen3.8 2.4T A95B", vendor: "Alibaba",  color: "#FF8533", aliases: ["Qwen3.8 2.4T A95B", "qwen3-8-2-4t-a95b"] },
    { id: "GLM-5.3-Flash",    vendor: "zAI",       color: "#6C7DFF", aliases: ["GLM-5.3-Flash", "glm-5-3-flash", "GLM 5.3 Flash", "GLM5.3 Flash", "GLM5.3Flash"] },
    { id: "GLM-5.4",          vendor: "zAI",       color: "#5B6CFF", aliases: ["GLM-5.4", "glm-5.4", "GLM 5.4", "GLM-5.4 (high)", "glm-5.4-high"] },
    { id: "Motif 3",          vendor: "Motif Technologies", color: "#8A8F98", aliases: ["Motif 3", "motif-3"] },
    { id: "Inkling",          vendor: "Thinking Machines", color: "#9AA5B1", aliases: ["Inkling", "inkling"] },
    { id: "Nemotron 3 Ultra", vendor: "NVIDIA",    color: "#76B900", aliases: ["Nemotron 3 Ultra", "nvidia-nemotron-3-ultra-550b-a55b", "Nemotron 3 Ultra 550B", "Nemotron 3 Ultra 550b A55b", "Nemotron 3 Ultra (550B A55B)", "nemotron-3-ultra-550b-a55b:free"] },
    { id: "Gemini 3.5 Flash Lite", vendor: "Google", color: "#7AB0F8", aliases: ["Gemini 3.5 Flash-Lite", "gemini-3-5-flash-lite", "Gemini 3.5 Flash Lite"] },
    { id: "Solar Open2 250B", vendor: "Upstage",   color: "#8A8F98", aliases: ["Solar Open2 250B", "solar-open2-250b"] },
    { id: "Muse Glimmer",     vendor: "Meta",      color: "#2E90FF", aliases: ["Muse Glimmer", "muse-glimmer", "Muse Glimmer (high)", "Muse Glimmer-30B", "muse-glimmer-30b"] },
    { id: "A.X-K2",           vendor: "SK Telecom", color: "#8A8F98", aliases: ["A.X-K2", "a-x-k2", "A.X K2"] },
    { id: "K-EXAONE 2.0",     vendor: "LG AI Research", color: "#A14233", aliases: ["K-EXAONE 2.0", "k-exaone-2-0-0803", "K-EXAONE 2.0 (0803)"] },
    // 源站两种写法("Mistral Medium 3.5" / 倒装 "Mistral 3.5 Medium")合并为同一 canonical。
    { id: "Mistral Medium 3.5", vendor: "Mistral", color: "#FF8053", aliases: ["Mistral Medium 3.5", "mistral-medium-3-5", "Mistral 3.5 Medium", "mistral-3.5-medium", "Mistral-Medium-3.5"] },
    { id: "Nemotron 3.5 Lightning", vendor: "NVIDIA", color: "#86C40A", aliases: ["Nemotron 3.5 Lightning", "nemotron-3-5-lightning"] },
    { id: "Command A+",       vendor: "Cohere",    color: "#39594D", aliases: ["Command A+", "command-a-plus"] },
    // ===== AI 能力专项测试(atmeplz,2026-10-16 下线)方向榜补充的新模型(2026-09) =====
    { id: "Gemini 3.8 Flash", vendor: "Google",    color: "#4E8BF0", aliases: ["Gemini 3.8 Flash", "gemini-3.8-flash", "gemini-3.8-flash-high"] },
    { id: "Qwen3.8-Flash",    vendor: "Alibaba",   color: "#FF7A14", aliases: ["Qwen3.8-Flash", "qwen3.8-flash", "Qwen3.8 Flash", "Qwen 3.8 Flash", "Qwen3.8-Flash-Next", "qwen3.8-flash-next", "Qwen3.8 Flash Next", "qwen-3-8-flash-next"] },
    { id: "Tencent Hy4 Preview", vendor: "Tencent", color: "#2BD0FF", aliases: ["Tencent Hy4 Preview", "hy4-preview", "混元4 Preview", "混元 4 Preview"] },
    // 2026-11-04 腾讯混元发布 Hy4 正式版(hy.tencent.com/research/hy4),与 Preview 是不同模型,单独建档。
    { id: "Tencent Hy4", vendor: "Tencent", color: "#12B7F5", aliases: ["Tencent Hy4", "Hy4", "HY4", "hy4", "hy4-dev", "Hunyuan Hy4", "hunyuan-hy4", "Tencent-Hy4", "tencent/hy4", "Hy4 正式版", "混元 Hy4", "混元4", "混元 4"] },
    { id: "Ox-Alpha",         vendor: "STEALTH",   color: "#5B6CFF", aliases: ["Ox-Alpha", "ox-alpha"] },
    { id: "DOTS3-Note-Prev",  vendor: "Dots",      color: "#E0552A", aliases: ["DOTS3-Note-Prev", "dots3-note-prev", "dots3-note Preview", "dots3-note-preview", "Dots3-Note-Preview", "dots3-note"] },
    { id: "DeepSeek V4 Pro 0821 灰测", vendor: "DeepSeek", color: "#6B86FE", aliases: ["DeepSeek V4 Pro 0821 凌晨灰测", "deepseek-v4-pro-0821凌晨灰测"] },
    { id: "DSV4F-VE-ocgo",    vendor: "DeepSeek",  color: "#7A92FE", aliases: ["DSV4F-VE-ocgo"] },
    // ===== 权威基准测试(2026-09)补充登记的模型 =====
    { id: "GPT-6 Astra",      vendor: "OpenAI",    color: "#0A8F6A", aliases: ["GPT-6 Astra", "gpt-6-astra", "GPT-6 Astra (max)"] },
    { id: "GPT-5.3",          vendor: "OpenAI",    color: "#1FB892", aliases: ["GPT-5.3", "gpt-5.3"] },
    { id: "OpenAI o3",        vendor: "OpenAI",    color: "#3FC9A6", aliases: ["OpenAI o3", "o3", "OpenAI o3 (thinking)"] },
    { id: "GPT-4o",           vendor: "OpenAI",    color: "#5FD4C8", aliases: ["GPT-4o", "gpt-4o"] },
    { id: "Moonshot v1-128k", vendor: "Moonshot",  color: "#A08FFF", aliases: ["Moonshot v1-128k", "moonshot-v1-128k"] },
    { id: "Moonshot v1-8k",   vendor: "Moonshot",  color: "#B0A0FF", aliases: ["Moonshot v1-8k", "moonshot-v1-8k"] },
    { id: "Qwen3-VL-2B",      vendor: "Qwen",      color: "#FF8A3D", aliases: ["Qwen3-VL-2B", "Qwen3-VL-2B (baseline)", "qwen3-vl-2b"] },
    // ===== NL2Repo 与已下线的 AI 能力榜上此前未登记(被自动建档为「其他」厂商)的模型(2026-09) =====
    // 官网 2026-10-17 发布新构建 DeepSeek-V4.1-Flash-1017(旧 API 名继续指向它、按 Flash 计价)。
    // 日期构建号是**不同模型**、各自建档(用户确认,与 V4 Pro 0813 / V4 Flash 0731 同口径),
    // 所以 1017 的写法不能并进上面不带日期的 V4.1 Flash 行。
    // norm 会折叠分隔符,故一条 1017 别名即覆盖 "DeepSeek-V4.1-Flash-1017" /
    // "DeepSeek V4.1 Flash 1017" / "deepseek_v4_1_flash_1017" 等全部写法;
    // Arena 公告把新旧构建写作 20261017 / 20260910,一并登记,避免镜像改名后拆成幽灵条目。
    // 滚动 API 名 "deepseek-flash" 自 2026-10-17 起由 1017 提供(官方更新页),归入本行。
    // ⚠ ModelDial feed 同时单列旧构建(...expires-on-0910),滚动条目即当前 1017;
    //    下一构建发布时须把该滚动名重新指到新行,否则会把新模型算到 1017 头上。
    { id: "DeepSeek V4.1 Flash", vendor: "DeepSeek", color: "#5A74FE", aliases: ["DeepSeek V4.1 Flash", "DeepSeek V4.1 Flash (max)", "DeepSeek-V4.1-Flash", "deepseek-v4.1-flash", "deepseek-v4.1-flash-e0910", "deepseek-v4.1-flash-expires-on-0910", "DeepSeek-V4.1-Flash-20260910", "deepseek-v4.1-flash-20260910", "DeepSeek 0910", "DeepSeek-V4.1-Flash-0910", "V4.1-Flash-0910"] },
    { id: "DeepSeek V4.1 Flash 1017", vendor: "DeepSeek", color: "#82A6FE", aliases: ["DeepSeek V4.1 Flash 1017", "DeepSeek-V4.1-Flash-1017", "deepseek-v4.1-flash-1017", "DeepSeek-V4.1-Flash-20261017", "deepseek-v4.1-flash-20261017", "deepseek-deepseek-v4-1-flash-1017", "deepseek-deepseek-v4.1-flash-1017", "deepseek-flash", "DeepSeek 1017", "V4.1-Flash-1017"] },
    { id: "DeepSeek V4 Flash Vision Exp", vendor: "DeepSeek", color: "#6286FE", aliases: ["DeepSeek-V4-Flash-Vision-Exp", "DeepSeek V4 Flash Vision Exp", "deepseek-v4-flash-vision-exp"] },
    { id: "Gemini 3.1 Flash Lite", vendor: "Google", color: "#7AB0F8", aliases: ["Gemini 3.1 Flash Lite", "gemini-3.1-flash-lite", "Gemini 3.1 Flash Lite Preview", "gemini-3.1-flash-lite-preview"] },
    { id: "GPT-5.1",          vendor: "OpenAI",    color: "#28BFA8", aliases: ["GPT 5.1", "gpt-5.1"] },
    { id: "GPT-5.1 Codex",    vendor: "OpenAI",    color: "#2EC9B0", aliases: ["GPT 5.1 Codex", "gpt-5.1-codex"] },
    { id: "GPT-5 Mini",       vendor: "OpenAI",    color: "#4FD4B8", aliases: ["GPT 5 Mini", "GPT 5 mini", "gpt-5-mini"] },
    { id: "GPT-5.6 Cyber",    vendor: "OpenAI",    color: "#15B893", aliases: ["GPT-5.6 Cyber", "gpt-5.6-cyber"] },
    { id: "GLM 5",            vendor: "zAI",       color: "#7485FF", aliases: ["GLM 5", "glm-5"] },
    { id: "Kimi-K2.8-Preview", vendor: "Moonshot", color: "#7C5CFF", aliases: ["Kimi-K2.8-Preview", "kimi-k2.8-preview"] },
    { id: "Inkling Small",    vendor: "Thinking Machines", color: "#9AA5B1", aliases: ["Inkling Small", "Inkling small", "inkling-small"] },
    { id: "Inkling 2 Small",  vendor: "Thinking Machines", color: "#A3AEBA", aliases: ["Inkling 2 Small", "Inkling Small 2", "inkling-2-small", "inkling-small-2"] },
    { id: "omen-alpha",       vendor: "STEALTH",   color: "#6C7DFF", aliases: ["omen-alpha", "OMEN-ALPHA"] },
    { id: "union-alpha",      vendor: "STEALTH",   color: "#7C8CFF", aliases: ["union-alpha", "UNION-ALPHA"] },
    { id: "crouton-alpha",    vendor: "STEALTH",   color: "#8C9CFF", aliases: ["crouton-alpha", "CROUTON-ALPHA"] },
    { id: "Egg Alpha",        vendor: "STEALTH",   color: "#5B6CFF", aliases: ["Egg Alpha", "egg-alpha"] },
    // ModelDial 2026-11 新上榜;model_id 为 "qoder/lmodel",展示名 QoDuck。
    // Qoder 为阿里旗下 AI 编程产品,厂商并入 Alibaba(2026-11-19,用户指定)。
    { id: "QoDuck",           vendor: "Alibaba",   color: "#5B8CFF", aliases: ["QoDuck", "qoduck", "qoder/lmodel", "lmodel"] },
    // ModelDial 榜中的 "kimi-for-coding" 与该站的 "k3" 并列且分数不同(64.2 vs 72.5),
    // 是否同一底层模型未证实,故单独建档,不并入 Kimi K3。
    { id: "kimi-for-coding",  vendor: "Moonshot",  color: "#8B72FF", aliases: ["kimi-for-coding"] },
    // ===== CursorBench / FrontierCode 两榜补充登记的模型(2026-09) =====
    // CursorBench 页把推理档位并入模型名(如 "Opus 5.5 Max"),源解析端已剥离档位,
    // 故此处只需登记「不带档位」的基础名(以及各厂商可能出现的带厂商前缀写法)。
    { id: "Claude Opus 5.5",  vendor: "Anthropic", color: "#CE6D4A", aliases: ["Claude Opus 5.5", "Opus 5.5", "claude-opus-5-5", "claude-opus-5.5"] },
    // 亿模亿样榜与 ModelDial 榜同时收录(ModelDial 的 slug 写作 "anthropic/claude-sonnet-5.5",抓取端剥前缀)
    { id: "Claude Sonnet 5.5", vendor: "Anthropic", color: "#D2825A", aliases: ["Claude Sonnet 5.5", "Sonnet 5.5", "claude-sonnet-5-5", "claude-sonnet-5.5"] },
    // ===== Claude Opus 5.6 / Sonnet 5.6(2026-12-21 发布) =====
    // 官方公告:https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
    // API ID:claude-opus-5-6 / claude-sonnet-5-6;Vals 系列榜把点转成空格写作
    // "Claude Opus 5 6" / "Claude Sonnet 5 6",CursorBench 写作裸名 "Opus 5.6" / "Sonnet 5.6",
    // ModelDial 写作 claude-opus-5.6。亿模亿样灰度条目 "Claude Sonnet 5.6（灰度）"/
    // "claude-sonnet-5.6-gray" 按同一模型归并(先例 GPT-6.2 Sol)。
    { id: "Claude Opus 5.6", vendor: "Anthropic", color: "#D4693F", aliases: ["Claude Opus 5.6", "Claude Opus 5 6", "Opus 5.6", "Opus 5 6", "claude-opus-5.6", "claude-opus-5-6", "opus-5.6", "opus-5-6", "Claude Opus 5.6 (max)", "Opus 5.6 (max)"] },
    { id: "Claude Sonnet 5.6", vendor: "Anthropic", color: "#DA8A63", aliases: ["Claude Sonnet 5.6", "Claude Sonnet 5 6", "Sonnet 5.6", "Sonnet 5 6", "claude-sonnet-5.6", "claude-sonnet-5-6", "sonnet-5.6", "sonnet-5-6", "Claude Sonnet 5.6（灰度）", "claude-sonnet-5.6-gray", "Claude Sonnet 5.6 (max)", "Sonnet 5.6 (max)"] },
    { id: "Grok 4.7",         vendor: "xAI",       color: "#878F9A", aliases: ["Grok 4.7", "grok-4.7", "grok-4.7-high", "grok-4.7-xhigh"] },
    { id: "GPT-6 Sol",        vendor: "OpenAI",    color: "#0A8F6A", aliases: ["GPT-6 Sol", "gpt-6-sol"] },
    { id: "GPT-6.1 Sol",      vendor: "OpenAI",    color: "#0C8560", aliases: ["GPT-6.1 Sol", "gpt-6.1-sol", "gpt-6-1-sol"] },
    // 亿模亿样 slug 为 "gpt-6.2-sol"、展示名带「（灰度）」后缀,按同一模型归并。
    { id: "GPT-6.2 Sol",      vendor: "OpenAI",    color: "#09805E", aliases: ["GPT-6.2 Sol", "gpt-6.2-sol", "gpt-6-2-sol"] },
    // AA Coding Agent Index 2026-10-27 收录 GPT-6.1 Terra 的 max/xhigh/high/medium/low 五档配置
    { id: "GPT-6.1 Terra",    vendor: "OpenAI",    color: "#12A77C", aliases: ["GPT-6.1 Terra", "gpt-6.1-terra", "gpt-6-1-terra"] },
    { id: "GPT-6 Luna",       vendor: "OpenAI",    color: "#15B893", aliases: ["GPT-6 Luna", "gpt-6-luna"] },
    { id: "Composer 2.5",     vendor: "Cursor",    color: "#F44E00", aliases: ["Composer 2.5", "composer-2.5", "composer-2-5"] },
    // SWE-1.x/2 为 Cognition(Devin)自研编码模型,harness 分别为 chisel/devin
    { id: "SWE-2",            vendor: "Cognition", color: "#C4703C", aliases: ["SWE-2", "swe-2"] },
    { id: "SWE-2 Flash",      vendor: "Cognition", color: "#CE7A44", aliases: ["SWE-2 Flash", "swe-2-flash"] },
    { id: "SWE-1.7",          vendor: "Cognition", color: "#D07C46", aliases: ["SWE-1.7", "swe-1-7", "swe-1.7"] },
    { id: "SWE-1.6",          vendor: "Cognition", color: "#D98850", aliases: ["SWE-1.6", "swe-1-6", "swe-1.6"] },
    { id: "Kimi K2.7",        vendor: "Moonshot",  color: "#7C5CFF", aliases: ["Kimi K2.7", "kimi-k2.7", "Kimi-K2.7"] },
    // ===== 亿模亿样(gallery.arenaofbias.icu)前端盲评榜补充登记的模型(2026-10-16) =====
    // 源站模型标识为 slug(如 qwen3.8-27b),模型展示名为 modelName;两者都登记为别名,
    // 使该榜与其它榜的写法自动合流,避免被自动建档成「其他」而把同一模型拆成两条。
    { id: "Qwen Latest Series Invite 2609", vendor: "Alibaba", color: "#FF9A3D", aliases: ["Qwen Latest Series Invite 2609", "qwen-latest-series-invite-2609"] },
    { id: "GPT-6 Astra Pro",  vendor: "OpenAI",    color: "#12A77C", aliases: ["GPT-6 Astra Pro", "gpt-6-astra-pro", "astra-pro"] },
    { id: "Gemini 4 Argon",   vendor: "Google",    color: "#5C99F2", aliases: ["Gemini 4 Argon", "gemini-4-argon"] },
    { id: "Gemini 4 Carbon",  vendor: "Google",    color: "#74ABF3", aliases: ["Gemini 4 Carbon", "gemini-4-carbon", "gemini 4 carbon"] },
    { id: "Gemini 2.5 Pro",   vendor: "Google",    color: "#78AEF8", aliases: ["Gemini 2.5 Pro", "gemini-2.5-pro"] },
    { id: "Claude Haiku 5.5", vendor: "Anthropic", color: "#7C5240", aliases: ["Claude Haiku 5.5", "claude-haiku-5.5", "Haiku 5.5"] },
    { id: "DeepSeek R1",      vendor: "DeepSeek",  color: "#7B94FF", aliases: ["DeepSeek R1", "deepseek-r1"] },
    { id: "Space Bunny",      vendor: "MiniMax",   color: "#F585AC", aliases: ["Space Bunny", "Space-bunny", "space-bunny", "space-bunny-free"] },
    { id: "GLM 5.3 Flash X",  vendor: "zAI",       color: "#96A0EC", aliases: ["GLM 5.3 Flash X", "GLM-5.3-Flash-X", "glm-5.3-flash-x"] },
    { id: "Doubao Seed Evolving", vendor: "ByteDance", color: "#BC6FF5", aliases: ["Doubao Seed Evolving", "doubao-seed-evolving"] },
    { id: "Seed 2.1 Lite",    vendor: "ByteDance", color: "#6FAEFF", aliases: ["Seed 2.1 Lite", "seed-2.1-lite"] },
    { id: "Qwen3.5-Plus",     vendor: "Alibaba",   color: "#FF8A2B", aliases: ["Qwen3.5-Plus", "Qwen3.5 Plus", "qwen3.5-plus"] },
    { id: "Qwen3.5",          vendor: "Alibaba",   color: "#FF8A2B", aliases: ["Qwen3.5", "qwen3.5"] },
    { id: "LongCat 2.5",      vendor: "Meituan",   color: "#DFC24E", aliases: ["LongCat 2.5", "LongCat-2.5", "longcat-2.5"] },
    { id: "Solar Pro 4",      vendor: "Upstage",   color: "#7FCBBE", aliases: ["Solar Pro 4", "solar-pro-4"] },
    { id: "SenseNova 6.8 Flash Lite", vendor: "SenseTime", color: "#5CC7D6", aliases: ["SenseNova 6.8 Flash Lite", "sensenova-6.8-flash-lite"] },
    { id: "Atria Dawn Preview", vendor: "Shanghai AI Lab", color: "#5FC2A6", aliases: ["Atria Dawn Preview", "atria-dawn-preview"] },
    { id: "Xing4.0-29B-A4B",  vendor: "China Telecom", color: "#63A6F2", aliases: ["Xing4.0-29B-A4B", "xing4.0-29b-a4b"] },
    { id: "Ling-3.1-Flash",   vendor: "inclusionAI", color: "#8FD97A", aliases: ["Ling-3.1-Flash", "Ling 3.1 Flash", "ling-3.1-flash"] },
    { id: "Ling-3.2-flash",   vendor: "inclusionAI", color: "#A6E38A", aliases: ["Ling-3.2-flash", "Ling 3.2 Flash", "ling-3.2-flash"] },
    // ===== Muse Wonder / Muse Spark Open 系列(2026-10-17 补登记)=====
    // "Muse Wonder Full" 与 "Muse Wonder" 是两个模型(用户确认;源站亦并列给分:
    // DeepSWE 79 / 78.8、Terminal-Bench 57.1 / 52,ProgramBench 只收 Full),故分别建档。
    // 各源写法:muse-wonder(ModelDial slug)/ muse-wonder-max(Code Arena)/ Muse Wonder(其余榜);
    // 尾部 effort 由 normLight 剥离,故 Max/XHigh 档位写法自动并入基础名,不必逐个登记。
    { id: "Muse Wonder",      vendor: "Meta", color: "#1280FF", aliases: ["Muse Wonder", "Muse Wonder 1.0", "muse-wonder", "muse-wonder-max"] },
    { id: "Muse Wonder Full", vendor: "Meta", color: "#58A6FF", aliases: ["Muse Wonder Full", "muse-wonder-full"] },
    // HLE 把 "Muse Spark Open"(61) 与 "Muse Spark 1.1"(62.1)、"Muse Spark"(58.4) 三条并列出分,
    // 开放权重版是独立模型,不并入 Spark 1.1;各源写法仅 Muse Spark Open / muse-spark-open。
    { id: "Muse Spark Open",  vendor: "Meta", color: "#82B8FF", aliases: ["Muse Spark Open", "muse-spark-open", "meta/muse-spark-open"] },
    // ===== AI Coding Daily 榜引入时补登记(2026-10-19)=====
    // 原则:只补厂商与配色,不改动合并边界 —— 这些原始名此前都落 vendor=「其他」的自动建档幽灵条目,
    // 且各自的归一结果已决定「合并 / 分立」,登记为同名 canonical 即原样归位。
    // Mistral Large 4:各源写法 Mistral Large 4 / mistral-large-4 / mistral large 4;
    //   frontiercode 的 "Mistral Large 4 (Preview)" 走 stripParen 候选并入本条(与登记前行为一致)。
    { id: "Mistral Large 4",  vendor: "Mistral", color: "#FF9473", aliases: ["Mistral Large 4", "mistral-large-4"] },
    // Beam:Reflection AI 的模型(arena_webdev 写作 beam-1.0-501b-a23b、arenaofbias 写作 Beam/beam),
    //   站内同一模型的不同写法,合并到 "Beam"。
    { id: "Beam",             vendor: "Reflection AI", color: "#8E6BD8", aliases: ["Beam", "beam", "beam-1.0-501b-a23b", "Beam 1.0", "beam-1.0", "reflection/Beam-1.0"] },
    // LongCat 2.5 Preview:源站把 Preview 与正式版分别列名(aicodingdaily 只收 Preview,arenaofbias 收 2.5),
    //   按「不同发布阶段分别建档」分立,不并入 LongCat 2.5。
    { id: "LongCat 2.5 Preview", vendor: "Meituan", color: "#E6CE72", aliases: ["LongCat 2.5 Preview", "LongCat-2.5-Preview", "longcat-2.5-preview"] },
    // Nemotron 3.5 Super VL:NVIDIA Super 档,与已建档的 3 Ultra / 3.5 Lightning 是不同模型。
    //   HLE 的 "Nemotron 3.5 Super VL 120B A12B( NVFP4)" 带参数量与量化后缀,登记前即是独立幽灵条目,
    //   本次不改动其归属(hle 仅参考、不计命中)。
    { id: "Nemotron 3.5 Super VL", vendor: "NVIDIA", color: "#6B9400", aliases: ["Nemotron 3.5 Super VL", "nemotron-3-5-super-vl"] },
    // ===== Vibe Code Bench v1.1 引入时补登记(2026-10-24)=====
    // 同 2026-10-19 原则:只补厂商与配色,不改合并边界。以下原始名此前落 vendor=「其他」,
    // 其中 laguna / grok fast / Ember / Beam / Mercury 已随本榜成为命中 2 榜的「参考」行,
    // 不登记会在总览出现「其他」幽灵行。
    { id: "Laguna M.1",       vendor: "Poolside",   color: "#7E9BB3", aliases: ["Laguna M.1", "laguna-m.1", "laguna m.1", "poolside/laguna-m.1"] },
    { id: "Laguna XS.2",      vendor: "Poolside",   color: "#93B0C7", aliases: ["Laguna XS.2", "laguna-xs.2", "laguna xs.2", "poolside/laguna-xs.2"] },
    { id: "Ember 1",          vendor: "Fireworks",  color: "#F29A4C", aliases: ["Ember 1", "ember-1", "fireworks/ember-1"] },
    { id: "Mercury 2.5",      vendor: "Inception",  color: "#6FB3D9", aliases: ["Mercury 2.5", "mercury-2.5", "inception/mercury-2.5"] },
    { id: "Mercury 3",        vendor: "Inception",  color: "#8FC8E6", aliases: ["Mercury 3", "mercury-3", "inception/mercury-3"] },
    { id: "Grok 4.1 Fast",    vendor: "xAI",        color: "#A3ABB6", aliases: ["Grok 4.1 Fast", "grok-4.1-fast", "grok-4-1-fast-reasoning", "grok 4.1 fast (reasoning)", "grok/grok-4-1-fast-reasoning"] },
    { id: "Grok 4 Fast",      vendor: "xAI",        color: "#B0B7C0", aliases: ["Grok 4 Fast", "grok-4-fast", "grok-4-fast-reasoning", "grok 4 fast (reasoning)"] },
    { id: "Qwen3.8-Max Internal", vendor: "Alibaba", color: "#FF7A2B", aliases: ["Qwen3.8-Max Internal", "Qwen3.8 Max Internal", "qwen3.8-max-internal", "alibaba/qwen3.8-max-internal"] },
    { id: "Qwen3-Max",        vendor: "Alibaba",   color: "#FF8B3D", aliases: ["Qwen3-Max", "Qwen3 Max", "qwen3-max", "alibaba/qwen3-max"] },
    { id: "Ling-3.0-Flash",   vendor: "inclusionAI", color: "#A3E07F", aliases: ["Ling-3.0-Flash", "Ling 3.0 Flash", "ling-3.0-flash", "Ling 3.0 Flash 2607", "ling-3.0-flash-2607", "Ling 3.0 Flash Af Rc3", "ling-3.0-flash-af-rc3"] },
    { id: "Mistral Small 2603", vendor: "Mistral", color: "#FFA07A", aliases: ["Mistral Small 2603", "mistral-small-2603", "mistralai/mistral-small-2603"] },
    // ===== 2026-11-16 ModelDial / 亿模亿样 当轮新增模型登记 =====
    // ModelDial 的 model_id 是裸 slug(如 gemini-4-hydrogen),亿模亿样同模型写法可能带 4.0 或 :free 后缀;
    // 两者都登记为别名,避免刷新后被自动建档成「其他」而与其它榜拆成两条。
    { id: "Gemini 4 Hydrogen", vendor: "Google", color: "#86B6F6", aliases: ["Gemini 4 Hydrogen", "gemini-4-hydrogen", "Gemini-4-Hydrogen", "gemini 4 hydrogen"] },
    // Agents' Last Exam 官方榜的 qwen-4 slug 已确认即 Qwen4-Max:2026-11-16 批次 datalearner
    // 把它明确标注为 Qwen4-Max,且 122 题通过率 46.7 / 平均分 74.4 与官方 API 完全一致。
    // 故 qwen-4 并回 Qwen4-Max 别名,不再按独立模型建档;裸名 Qwen4 仅保留无分隔符写法。
    // 注意顺序:Qwen4-Max 的 normLight("Qwen4-Max") 也是 "qwen4",故 Qwen4 必须排在其后,
    // 否则 Qwen4 的宽松键会被 Qwen4-Max 覆盖("qwen4-max" 精确键不受影响)。
    { id: "Qwen4-Max",        vendor: "Alibaba",  color: "#FF8A2B", aliases: ["Qwen4-Max", "Qwen-4-Max", "Qwen4 Max", "qwen4-max", "Qwen-4", "qwen-4"] },
    { id: "Qwen4",            vendor: "Alibaba",  color: "#FF9D4D", aliases: ["Qwen4"] },
    { id: "Qwen4-Max-Preview", vendor: "Alibaba", color: "#FFA45C", aliases: ["Qwen4-Max-Preview", "Qwen-4-Max-Preview", "Qwen4 Max Preview", "qwen4-max-preview", "Qwen4.0-Max-Preview", "Qwen4.0 Max Preview", "qwen4.0-max-preview"] },
    { id: "Tencent Hy4 Flash", vendor: "Tencent", color: "#36D3F0", aliases: ["Tencent Hy4 Flash", "Tencent HY4-flash", "HY4-flash", "hy4-flash", "hy4-flash-dev", "Hy4 Flash", "Hunyuan Hy4 Flash", "hunyuan-hy4-flash", "混元4 Flash", "混元4-flash", "混元 4 Flash", "混元4"] },
    { id: "ERNIE 5.5 Flash Preview", vendor: "Baidu", color: "#5B6CF0", aliases: ["ERNIE 5.5 Flash Preview", "ERNIE-5.5-Flash-Preview", "ERNIE-5.5-Flash-Preview (high)", "ernie-5.5-flash-preview", "ernie-5.5-flash-preview:free"] },
    { id: "ERNIE 5.5 Flash",  vendor: "Baidu",     color: "#5B6CF0", aliases: ["ERNIE 5.5 Flash", "ERNIE-5.5-Flash", "ernie-5.5-flash", "ERNIE-5.5-Flash (high)"] },
    { id: "GPT-6.2 Astra",    vendor: "OpenAI",   color: "#0B8C67", aliases: ["GPT-6.2 Astra", "GPT-6.2-Astra", "gpt-6.2-astra", "gpt-6-2-astra"] },
    // ===== 2026-12-20 Gemini 4 Helium / DeepSeek V4.1 Flash 1214 适配 =====
    // DeepSeek 官方 2026-12-14 更新页(api-docs.deepseek.com/zh-cn/news/news261214):
    //   V4.1-Flash 新构建 1214,与 1017 同属 V4.1 Flash 但 Agent 能力重训,按站规与基名/1017 分列建档。
    //   别名覆盖官方写法(DeepSeek-V4.1-Flash-1214、正文 V4.1-Flash-1214)、slug、ModelDial 的
    //   「DeepSeek V4.1 Flash (1214)」括号写法与 Octathlon 的 deepseek-v4-1-flash-1214。
    { id: "DeepSeek V4.1 Flash 1214", vendor: "DeepSeek", color: "#A0B9FE", aliases: ["DeepSeek V4.1 Flash 1214", "DeepSeek-V4.1-Flash-1214", "deepseek-v4.1-flash-1214", "V4.1-Flash-1214", "DeepSeek-V4.1-Flash-20261214", "deepseek-v4.1-flash-20261214", "deepseek-deepseek-v4-1-flash-1214", "deepseek-deepseek-v4.1-flash-1214", "deepseek-v4-1-flash-1214", "DeepSeek V4.1 Flash (1214)", "DeepSeek-V4.1-Flash-20261214 (Max)", "DeepSeek-V4.1-Flash-20261214 (max)", "deepseek-v4.1-flash-20261214 (max)", "DeepSeek V4.1 Flash 12-14", "deepseek-v4.1-flash-12-14", "DeepSeek 1214"] },
    // Google DeepMind 2026-12-18 发布 Gemini 4 代号家族第三款 Helium(元素命名,与 Argon/Carbon/Hydrogen 同族)。
    //   官方页把产品名写作「Gemini Helium」,ModelDial 的裸 slug 是 google/gemini-helium,
    //   故 canonical 取「Gemini 4 Helium」并登记两种官方写法 + 裸 slug 两种连字符形式。
    { id: "Gemini 4 Helium",  vendor: "Google",    color: "#93BFF9", aliases: ["Gemini 4 Helium", "gemini-4-helium", "Gemini-4-Helium", "gemini 4 helium", "Gemini Helium", "gemini-helium", "google/gemini-helium", "Gemini Helium (xhigh)", "Gemini 4 Helium (xhigh)"] },
    // Amazon Ergo(2026-12-24):官方 WebDev / Agent Arena 写作「Ergo」,ModelDial 写作「Amazon Ergo」,
    //   HLE / Terminal-Bench / Vals 写作「Ergo 1.0」(Vals 另带快照日期「Ergo 1.0 2026 12 11」),ARC 写作「Amazon Ergo 1.0」。
    //   原先无手工条目,被自动建档拆成「Ergo」「Ergo 1.0」「Amazon Ergo 1.0」「Ergo 1.0 2026 12 11」多行,
    //   导致总览里 WebDev(挂在 Ergo 1.0)与 Agent Arena(挂在 Ergo)互相看不到对方的分数。统一归到本条。
    { id: "Ergo 1.0",        vendor: "Amazon",    color: "#9298A1", aliases: ["Ergo", "ergo", "Ergo 1.0", "ergo-1.0", "Amazon Ergo", "amazon-ergo", "Amazon Ergo 1.0", "amazon-ergo-1.0", "Ergo 1.0 2026 12 11", "ergo-1.0-2026-12-11", "Ergo 1.0 (2026-12-11)"] }
  ],
  // 厂商默认色(用于未登记模型的兜底着色)
  // 该色现在是「模型色点 + 厂商列文字」里未登记厂商(「其他」)所用的色,故按文字色标准取到常态 ≥4.5:1
  // (提亮自 #8A8F98:原值当文字在行状态底色上只有 4.31:1);同时保持"未登记 < North < xAI"的灰阶次序
  vendorDefaultColor: "#9298A1",
  // 厂商色:表格里的模型色点与「厂商」列文字共用同一色,使同一厂商的模型与厂商名颜色一致。
  // 与上面逐模型的 color 分工不同 —— color 是模型身份色(图表/雷达按模型区分曲线时仍用它),
  // vendorColors 是厂商身份色(只用于表格里的色点与厂商列)。新增厂商时在此补一行即可,漏补则落 vendorDefaultColor 灰。
  // 两条约束:
  // 1) 全部取值按文字色标准取对比度 —— 因为厂商色会用在小号文字上,不能沿用只当色点用的深色。
  //    实测(暗底下最小对比度):常态六种底(表格底 / 表头底 / 四种行状态底色)全部 ≥4.5:1;
  //    悬停行底色(alpha .26)会把任何彩色文字的上限压到约 4,故悬停态守 3:1(瞬时态 + 行首 3px 竖条定位)。
  //    改这些色值前先按同一口径核算,尤其是深色品牌色(如 Cohere #39594D 当文字只有 2.2:1,必须提亮);
  // 2) 26 家厂商无法两两色相独立(蓝系天然 7 家),同一色相带内按明度分档;
  //    色点始终紧贴厂商文字,近似色不影响识别,颜色承担的是扫视归类与跨列呼应。
  vendorColors: {
    "OpenAI": "#35C7A4",            // 品牌青绿提亮
    "Anthropic": "#E0855F",         // 品牌陶橙提亮
    "Google": "#6BA5F7",            // 品牌蓝提亮
    "Alibaba": "#FF9A3D",           // 品牌橙提亮
    "DeepSeek": "#6E8CFF",          // 品牌蓝提亮
    "Moonshot": "#B79CFF",          // 紫罗兰提亮
    "zAI": "#818DE7",               // 靛蓝:压深一档与 DeepSeek 浅蓝区分;再提亮至常态 ≥4.5:1
    "ByteDance": "#C77DFF",         // 品紫:自蓝系移出色相带,避开 7 家蓝系撞色
    "MiniMax": "#FF6F9E",           // 品牌粉
    "Tencent": "#23C6E6",           // 品牌青
    "Microsoft": "#3FA8F0",         // 品牌天蓝提亮
    "Meta": "#6791F2",              // 钴蓝:提亮至常态 ≥4.5:1
    "xAI": "#B4BCC8",               // 中性浅灰(与品牌调性一致,且亮于未登记厂商的兜底灰)
    "NVIDIA": "#9FD12C",            // 品牌黄绿提亮
    "Mistral": "#FF8A66",           // 暖橙红:与 Anthropic 错开明度
    "Xiaomi": "#FFB84D",            // 亮琥珀橙:与 Alibaba 同带错明度
    "Cohere": "#4FC08D",            // 品牌深绿提亮
    "LG AI Research": "#E67070",    // 砖红:提亮至常态 ≥4.5:1
    "Dots": "#EF7A5C",              // 珊瑚橙红
    "Qwen": "#FF9A3D",              // 与 Alibaba 同色:该 vendor 实为阿里模型(qwen3-vl-2b)单独建档所致
    "STEALTH": "#9AA0C8",           // 匿名实验室:中性板岩紫,不主张品牌识别
    "Thinking Machines": "#9FB4C4", // 板岩青灰
    "North": "#A8B0BC",             // 灰
    "Motif Technologies": "#C08FE0", // 淡紫
    "Upstage": "#6FBFB0",           // 灰绿
    "SK Telecom": "#EA6C81",        // 玫红:提亮至常态 ≥4.5:1
    "Cursor": "#FF7A45",            // 品牌橙红(Composer 系列):与 Anthropic/Mistral 错开明度
    "Cognition": "#D8915C",         // 陶土橙(Devin / SWE 系列):与 Anthropic 同带错明度
    "StepFun": "#6C4AB6",           // 靛紫(阶跃星辰)
    "SenseTime": "#5CC7D6",         // 品牌青蓝(商汤)
    "Shanghai AI Lab": "#5FC2A6",   // 薄荷绿(上海人工智能实验室)
    "China Telecom": "#63A6F2",     // 品牌蓝(中国电信)
    "Meituan": "#DFC24E",           // 芥末黄(美团):与 NVIDIA / Xiaomi 错开色相带
    "inclusionAI": "#8FD97A",       // 品牌绿(蚂蚁 inclusionAI / Ling 系列)
    "Reflection AI": "#8E6BD8",     // 深紫(Beam 系列):与 ByteDance/Moonshot 的浅紫按明度分档
    "Poolside": "#8FA8BE",          // 板岩蓝灰(Laguna 系列)
    "Fireworks": "#F0A35C",         // 暖琥珀(Fireworks 托管模型)
    "Inception": "#7FC3E0",         // 天青(Mercury 系列)
    "Baidu": "#5B6CF0"              // 品牌蓝(ERNIE 系列):与其它蓝系厂商按色相/明度错开
  },
  // 厂商色的「浅色主题」变体:vendorColors 那套是按深色底校准的(暗底最小对比度 ≥4.5),
  // 直接放到白底上只有 1.7~3.3:1,远低于 AA。这里同色相压暗到达标,
  // 校准基准取最不利的实际行底色 #f4f6ff(国产高亮行),比纯白更暗,可覆盖白底/斑马行/NEW 行。
  // 由 js/data.js 的 vendorColor() 按当前 data-theme 选择:浅色取本表、深色取 vendorColors。
  // 缺项的厂商回退到 vendorColors(如 StepFun 原本就达标)。改色值前按同一口径核算。
  vendorColorsLight: {
    "OpenAI": "#227f69",            // 品牌青绿压暗
    "Anthropic": "#a26045",         // 陶橙压暗
    "Google": "#4a72ab",            // 品牌蓝压暗
    "Alibaba": "#a26227",           // 品牌橙压暗
    "DeepSeek": "#546cc4",          // 品牌蓝压暗
    "Moonshot": "#7867a8",          // 紫罗兰压暗
    "zAI": "#636cb2",               // 靛蓝压暗
    "ByteDance": "#8f5ab7",         // 品紫压暗
    "MiniMax": "#b54f70",           // 品牌粉压暗
    "Tencent": "#167c90",           // 品牌青压暗
    "Microsoft": "#2d76aa",         // 天蓝压暗
    "Meta": "#4f6fba",              // 钴蓝压暗
    "xAI": "#6c7179",               // 中性灰压暗
    "NVIDIA": "#5e7b1a",            // 黄绿压暗
    "Mistral": "#aa5c44",           // 暖橙红压暗
    "Xiaomi": "#92692c",            // 琥珀橙压暗
    "Cohere": "#357e5d",            // 深绿压暗
    "LG AI Research": "#b05656",    // 砖红压暗
    "Dots": "#ae5943",              // 珊瑚橙红压暗
    "Qwen": "#a26227",              // 与 Alibaba 同色
    "STEALTH": "#6b708b",           // 板岩紫压暗
    "Thinking Machines": "#66737d", // 板岩青灰压暗
    "North": "#6c7179",             // 灰压暗
    "Motif Technologies": "#86649d",// 淡紫压暗
    "Upstage": "#477a71",           // 灰绿压暗
    "SK Telecom": "#b35262",        // 玫红压暗
    "Cursor": "#b45631",            // 橙红压暗
    "Cognition": "#986641",         // 陶土橙压暗
    "SenseTime": "#397a84",         // 青蓝压暗
    "Shanghai AI Lab": "#3d7c6a",   // 薄荷绿压暗
    "China Telecom": "#4574a9",     // 品牌蓝压暗
    "Meituan": "#81702d",           // 芥末黄压暗
    "inclusionAI": "#517c46",       // 品牌绿压暗
    "Reflection AI": "#7e60c0",     // 深紫压暗
    "Poolside": "#637383",          // 板岩蓝灰压暗
    "Fireworks": "#97673a",         // 暖琥珀压暗
    "Inception": "#4e7789",         // 天青压暗
    "Baidu": "#5465e0"              // 品牌蓝压暗
  },
  // 国产(中国大陆)厂商清单:用于总览页「高亮国产模型」开关判定
  domesticVendors: ["zAI", "Moonshot", "DeepSeek", "Alibaba", "Tencent", "MiniMax", "ByteDance", "Xiaomi", "StepFun", "SenseTime", "Shanghai AI Lab", "China Telecom", "Meituan", "inclusionAI", "Baidu"],
  // 总览页「厂商新模型发布倒计时」默认展示的主要厂商(顺序无关,其余厂商收进「展开更多」)。
  // 取国际头部 + 国产头部:与矩阵排名行的常驻厂商一致,避免默认视图被小众实验室占满。
  mainVendors: ["OpenAI", "Anthropic", "Google", "Meta", "xAI", "Microsoft",
    "Alibaba", "DeepSeek", "Moonshot", "zAI", "ByteDance", "Tencent", "MiniMax"],
  // 厂商中文别名:仅用于总览矩阵搜索(厂商列仍显示英文 canonical 名),照顾按中文厂商名检索的习惯。
  // 含模型家族名(通义/混元/豆包)是因为用户往往先想起家族名,而不是厂商英文名。
  vendorAliases: {
    "zAI": ["智谱"],
    "Moonshot": ["月之暗面"],
    "DeepSeek": ["深度求索"],
    "Alibaba": ["阿里", "阿里巴巴", "通义"],
    "Tencent": ["腾讯", "混元"],
    "MiniMax": ["稀宇"],
    "ByteDance": ["字节", "字节跳动", "豆包"],
    "Xiaomi": ["小米"],
    "StepFun": ["阶跃", "阶跃星辰"],
    "SenseTime": ["商汤"],
    "Shanghai AI Lab": ["上海人工智能实验室", "上海AI Lab"],
    "China Telecom": ["中国电信", "电信"],
    "Meituan": ["美团"],
    "inclusionAI": ["蚂蚁", "蚂蚁集团"]
  }
};
