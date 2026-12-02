// 数据源:BenchLeader 基准目录(304 项基准 / 52 家发布方,源站每小时重建)
// 站点:https://www.benchleader.com/zh/benchmarks
// 目录 JSON:https://www.benchleader.com/data/benchmarks.json(as_of 字段即数据日期)
// 用途:「权威基准测试」页在章节标题旁标注榜单状态(活跃 / 接近饱和 / 已饱和 / 已退役),
//       按 id 对齐站内已有榜单;状态仅作提示,不参与任何打分。
// 边界:本文件不含任何分数。目录里的 leader / leader_score 是各发布方公布的数字,
//       站内分数一律以发布方(或已按渠道优先级合并的主渠道)为准,不从本目录取。
// 授权:BenchLeader 明确其基准目录不受 CC BY 4.0 覆盖(该许可只适用于它自己算出的
//       Index / 排名 / 分类分),目录文本不可转载;故这里只取 id / 状态 / 覆盖配置数 /
//       最近结果日期,不落盘 measures / caveat / leader 等目录文案,页面脚注署名来源与日期。
// 性质:第三方聚合目录(T3)的元数据;toStandard() 返回空数组 —— 不进入跨源一致性 /
//       完整性校验,不计入总览综合分与命中数。
// 注:输出数组命名为 benchmarks 而非 models,否则会被 lib/model-auto.js 当成模型名扫描。
// 输出:data/bench_catalog.js(window.BENCH_CATALOG)
"use strict";
const BaseSource = require("../lib/BaseSource");
const registry = require("../lib/registry");
const writers = require("../lib/writers");
const CONFIG = require("../lib/config");

class BenchCatalog extends BaseSource {
  constructor() {
    const c = CONFIG.sources.bench_catalog;
    super({
      id: "bench_catalog",
      name: "BenchLeader 基准目录",
      type: "json",
      url: c.url,
      host: c.host,
      outFile: "bench_catalog.js",
      windowVar: "BENCH_CATALOG"
    });
  }

  parse(raw) {
    let data;
    try { data = JSON.parse(raw); }
    catch (e) { throw new Error("目录 JSON 解析失败:" + e.message); }
    if (!data || !Array.isArray(data.benchmarks) || !data.benchmarks.length) {
      throw new Error("目录结构变化:benchmarks 缺失或为空");
    }
    return data;
  }

  // 目录条目不是模型分数记录:返回空数组,避免进入跨源一致性/完整性校验与综合分
  toStandard() { return []; }

  writeContent(parsed) {
    const T = CONFIG.TODAY, R = CONFIG.REFRESHED_AT;
    const c = CONFIG.sources.bench_catalog;
    const items = parsed.benchmarks.map(function (b) {
      const rec = {
        id: b.id,
        name: b.name,
        publisher: b.publisher,
        status: b.status || null,
        // configs = 该榜上有结果的「模型×推理档位」配置数,不是模型数
        configs: b.models != null ? b.models : null,
        lastResult: b.last_result || null,
        url: b.url || null
      };
      if (Array.isArray(b.aliases) && b.aliases.length) rec.aliases = b.aliases;
      if (b.in_index) rec.inIndex = true;
      if (b.index_weight != null) rec.weight = b.index_weight;
      return rec;
    });

    const header =
      "// 数据源:BenchLeader 基准目录(榜单状态元数据,更新于 " + T + ")\n" +
      "// 来源:" + c.url + " · 目录页:" + c.boardUrl + " · 目录数据日期 " + (parsed.as_of || "—") + "\n" +
      "// 用途:权威基准页章节标题旁标注榜单状态(Active/Near-saturated/Saturated/Retired),\n" +
      "//   按 id 对齐站内榜单;仅作提示,不参与综合分与命中数。\n" +
      "// 边界:本文件不含分数。leader/leader_score 属各发布方,站内不从目录取分。\n" +
      "// 授权:目录不受 CC BY 4.0 覆盖、文本不可转载;故只存 id/状态/覆盖配置数/最近结果日期,\n" +
      "//   不存 measures/caveat/leader 等目录文案;页面脚注署名来源与数据日期。\n" +
      "// 字段:benchmarks[]=id/name/publisher/status/configs(覆盖配置数)/lastResult/url\n" +
      "//   /aliases(源站别名)/inIndex+weight(是否计入其 Index 及权重)\n";

    return writers.windowVarTemplate("BENCH_CATALOG", header, {
      source: "BenchLeader 基准目录",
      url: c.boardUrl,
      dataUrl: c.url,
      asOf: parsed.as_of || null,
      updated: T,
      refreshedAt: R,
      total: items.length,
      benchmarks: items
    });
  }
}

module.exports = registry.register(BenchCatalog);
