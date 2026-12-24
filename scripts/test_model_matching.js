// 模型名适配通用规则的回归测试(纯本地,不联网):
//   - 点/空格/连字符、裸名(去 Claude/Anthropic 前缀)、effort 括注、灰度后缀 → 同一 canonical;
//   - Preview 等真实变体不误并;各不同版本不误并;
//   - model-auto 首次自动建档时即合并上述写法,canonical id 取官方风格(带点号、完整品牌前缀);
//   - 抓取端 scripts/lib/model-map.js 与前端 js/data.js 同口径;
//   - 当前真实数据:Claude Opus/Sonnet 5.6 的单行归没有回归。
// 运行:node scripts/test_model_matching.js(或 npm run test:models)
"use strict";
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const CONFIG = require("./lib/config");
const modelMap = require("./lib/model-map");
const modelAuto = require("./lib/model-auto");
const ROOT = CONFIG.ROOT;

let passed = 0;
function check(name, fn) {
  try { fn(); passed++; console.log("  ok  " + name); }
  catch (e) { console.error("  FAIL " + name + ": " + (e && e.message || e)); process.exitCode = 1; }
}

// ---------------------------------------------------------------------------
// 1) 抓取端(后端)运行时 canon:全新模型(5.7 不在任何现有数据里)的变体归并
// ---------------------------------------------------------------------------
console.log("[1] 抓取端 canon:未来新模型的变体归并");
const variants = [
  "Claude Opus 5.7", "Opus 5.7", "Claude Opus 5 7", "claude-opus-5.7", "claude-opus-5-7",
  "Claude-Opus-5.7", "Claude Opus 5.7 (max)", "Opus 5.7 (max)", "Claude Opus 5.7 (xhigh)",
  "Claude Opus 5.7（灰度）", "claude-opus-5.7-gray"
];
check("全名/裸名/分隔符/effort/灰度变体全部命中同一 canonical", function () {
  const first = modelMap.canon(variants[0]);
  assert.strictEqual(first.id, "Claude Opus 5.7");
  variants.forEach(function (v) {
    assert.strictEqual(modelMap.canon(v), first, v + " 应命中同一 canonical 对象");
  });
});
check("Preview 等真实变体不被裸名/灰度规则误并", function () {
  const base = modelMap.canon("Claude Opus 5.7");
  const preview = modelMap.canon("Claude Opus 5.7 Preview");
  assert.notStrictEqual(preview, base);
  assert.notStrictEqual(preview.id, base.id);
  const previewBare = modelMap.canon("Opus 5.7 Preview");
  assert.strictEqual(previewBare, preview, "裸名 Preview 应与全名 Preview 归并");
  assert.notStrictEqual(modelMap.canon("Claude Opus 5.7").id, modelMap.canon("Claude Opus 5.8").id, "相邻版本不可误并");
  assert.notStrictEqual(modelMap.canon("Claude Sonnet 5.7").id, modelMap.canon("Claude Opus 5.7").id, "Opus 与 Sonnet 不可误并");
});
check("keyCandidates 全名键在前、尾部裸名键在后", function () {
  const keys = modelMap.keyCandidates("Claude Opus 5.7");
  assert.strictEqual(keys[0], "claude-opus-5-7");
  assert(keys.indexOf("opus-5-7") > 0);
  assert.deepStrictEqual(modelMap.keyCandidates("Opus 5.7"), ["opus-5-7"]);
  // 灰度 slug 原键也保留(可命中已建档的灰度别名),但必须同时包含剥灰度后的全名/裸名键
  assert.deepStrictEqual(modelMap.keyCandidates("claude-opus-5.7-gray"), ["claude-opus-5-7-gray", "claude-opus-5-7", "opus-5-7-gray", "opus-5-7"]);
  assert.deepStrictEqual(modelMap.keyCandidates("Opus 5.7 Preview"), ["opus-5-7-preview"]);
});
check("灰度后缀只剥尾部,不误伤模型名本身", function () {
  assert.strictEqual(modelMap.stripGraySuffix("Claude Sonnet 5.7（灰度）"), "Claude Sonnet 5.7");
  assert.strictEqual(modelMap.stripGraySuffix("claude-sonnet-5.7-gray"), "claude-sonnet-5.7");
  assert.strictEqual(modelMap.stripGraySuffix("Claude Sonnet 5.7"), "Claude Sonnet 5.7");
  assert.strictEqual(modelMap.stripGraySuffix("Gray Matter 2"), "Gray Matter 2");
});

// ---------------------------------------------------------------------------
// 2) model-auto:临时数据目录里放"首次抓取到的"新模型记录,验证自动建档即合并
// ---------------------------------------------------------------------------
console.log("[2] model-auto:首次自动建档时直接适配(合成数据)");
function withSyntheticDir(files, fn) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "llm-model-auto-"));
  const orig = CONFIG.DATA_DIR;
  try {
    Object.keys(files).forEach(function (name) {
      fs.writeFileSync(path.join(tmp, name), files[name], "utf8");
    });
    CONFIG.DATA_DIR = tmp;
    return fn();
  } finally {
    CONFIG.DATA_DIR = orig;
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
  }
}

const synthetic = {
  "zz_synthetic.js": [
    "window.SYNTHETIC = { models: [",
    "  { model: 'Claude Opus 6.1', org: 'Anthropic' },",
    "  { model: 'Opus 6.1', org: 'Anthropic' },",
    "  { model: 'claude-opus-6.1', org: 'Anthropic' },",
    "  { model: 'Claude Opus 6 1', org: 'Anthropic' },",
    "  { model: 'Claude Opus 6.1（灰度）', org: 'Anthropic' },",
    "  { model: 'claude-opus-6.1-gray', org: 'Anthropic' },",
    "  { model: 'Opus 6.1 (max)', org: 'Anthropic' },",
    "  { model: 'Claude Opus 6.1 Preview', org: 'Anthropic' },",
    "  { model: 'Opus 6.2', org: 'Anthropic' },",
    "  { model: 'opus-6.2', org: 'Anthropic' }",
    "] };"
  ].join("\n")
};
const builtSynthetic = withSyntheticDir(synthetic, function () { return modelAuto.buildAutoMap(); });
const synList = builtSynthetic.map.canonical;
check("全名/裸名/slug/灰度/effort 写法合并为一条 auto canonical", function () {
  const hits = synList.filter(function (c) {
    return c.aliases.indexOf("Claude Opus 6 1") >= 0 || c.aliases.indexOf("Opus 6.1 (max)") >= 0;
  });
  assert.strictEqual(hits.length, 1);
  const c = hits[0];
  assert.strictEqual(c.id, "Claude Opus 6.1");
  assert.strictEqual(c.vendor, "Anthropic");
  ["Claude Opus 6.1", "Opus 6.1", "claude-opus-6.1", "Claude Opus 6 1", "Claude Opus 6.1（灰度）", "claude-opus-6.1-gray", "Opus 6.1 (max)"].forEach(function (n) {
    assert(c.aliases.indexOf(n) >= 0, "aliases 缺少 " + n);
  });
});
check("Preview 独立建档,不被合并", function () {
  const preview = synList.filter(function (c) { return c.id === "Claude Opus 6.1 Preview"; });
  assert.strictEqual(preview.length, 1);
  assert.notStrictEqual(preview[0].id, "Claude Opus 6.1");
});
check("只出现裸名时 canonical 仍补全官方 Claude 前缀", function () {
  const bare = synList.filter(function (c) { return c.aliases.indexOf("Opus 6.2") >= 0; });
  assert.strictEqual(bare.length, 1);
  assert.strictEqual(bare[0].id, "Claude Opus 6.2");
  assert.strictEqual(bare[0].vendor, "Anthropic");
});
check("displayScore 优先点号版本与完整品牌前缀,灰度/裸名降权", function () {
  assert(modelAuto.displayScore("Claude Opus 6.1") > modelAuto.displayScore("Claude Opus 6 1"));
  assert(modelAuto.displayScore("Claude Opus 6.1") > modelAuto.displayScore("Opus 6.1"));
  assert(modelAuto.displayScore("Claude Opus 6.1") > modelAuto.displayScore("claude-opus-6.1"));
  assert(modelAuto.displayScore("Claude Opus 6.1") > modelAuto.displayScore("Claude Opus 6.1（灰度）"));
});
check("collectRecordsFrom 支持 boards[*].rows(BenchCAD 2.1 形态)", function () {
  const recs = modelAuto.collectRecordsFrom({
    boards: {
      harness: { rows: [{ model: "Opus 6.3", org: "Anthropic" }] },
      own: { rows: [{ model: "Opus 6.3", org: "Anthropic", harness: "Claude Code" }] }
    }
  });
  assert.strictEqual(recs.length, 2);
  assert.strictEqual(recs[0].model, "Opus 6.3");
});
check("boards 形态的记录也进入自动建档", function () {
  const built = withSyntheticDir({
    "zz_boards.js": "window.SYNTHETIC_BOARDS = { boards: { harness: { rows: [{ model: 'Opus 6.3', org: 'Anthropic' }] }, own: { rows: [{ model: 'Opus 6.3', org: 'Anthropic', harness: 'Claude Code' }] } } };"
  }, function () { return modelAuto.buildAutoMap(); });
  const hit = built.map.canonical.filter(function (c) { return c.id === "Claude Opus 6.3"; });
  assert.strictEqual(hit.length, 1);
  assert.strictEqual(hit[0].vendor, "Anthropic");
});

// ---------------------------------------------------------------------------
// 3) 前端 js/data.js 与抓取端同口径
// ---------------------------------------------------------------------------
console.log("[3] 前端 js/data.js 与抓取端 model-map 同口径");
const fe = { console: console };
fe.window = fe;
vm.createContext(fe);
["data/models.js", "data/models-auto.js", "js/data.js"].forEach(function (rel) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), fe, { filename: rel });
});
check("未来新模型的前端运行时兜底同样归并全名/裸名/灰度/effort", function () {
  const ids = variants.map(function (v) { return fe.D.canon(v).id; });
  assert.strictEqual(new Set(ids).size, 1, "前端对 5.7 变体给出了多个 id: " + Array.from(new Set(ids)).join(" / "));
  assert.strictEqual(ids[0], "Claude Opus 5.7");
  assert.notStrictEqual(fe.D.canon("Claude Opus 5.7 Preview").id, ids[0]);
});
check("前端与抓取端对同一批名称给出完全一致的 canonical id", function () {
  const samples = variants.concat([
    "Claude Opus 5.7 Preview", "Opus 5.7 Preview", "Claude Opus 5.6", "Opus 5.6",
    "Claude Sonnet 5.6", "Sonnet 5.6", "Claude Sonnet 5.6（灰度）", "claude-sonnet-5.6-gray",
    "Claude Opus 4.1", "Opus 4.1", "GPT-6.2 Sol", "gpt-6-2-sol"
  ]);
  samples.forEach(function (n) {
    assert.strictEqual(fe.D.canon(n).id, modelMap.canon(n).id, "前后端不一致:" + n);
  });
});
check("真实数据:Claude Opus/Sonnet 5.6 各种写法命中手工 canonical", function () {
  const cases = {
    "Claude Opus 5.6": "Claude Opus 5.6", "Claude Opus 5 6": "Claude Opus 5.6",
    "Opus 5.6": "Claude Opus 5.6", "claude-opus-5.6": "Claude Opus 5.6",
    "Opus 5.6 (max)": "Claude Opus 5.6", "Claude Sonnet 5.6": "Claude Sonnet 5.6",
    "Sonnet 5.6": "Claude Sonnet 5.6", "Claude Sonnet 5 6": "Claude Sonnet 5.6",
    "Claude Sonnet 5.6（灰度）": "Claude Sonnet 5.6", "claude-sonnet-5.6-gray": "Claude Sonnet 5.6"
  };
  Object.keys(cases).forEach(function (raw) {
    assert.strictEqual(fe.D.canon(raw).id, cases[raw], "前端:" + raw);
    assert.strictEqual(modelMap.canon(raw).id, cases[raw], "抓取端:" + raw);
    assert(fe.D.canon(raw).vendor === "Anthropic");
  });
});
check("当前真实数据的自动建档里不再拆出 Claude 5.6 或孤儿裸名", function () {
  const built = modelAuto.buildAutoMap();
  const bad = built.map.canonical.filter(function (c) {
    return /^(?:Claude (?:Opus|Sonnet) 5[ .-]?6|Opus 5[ .-]?6|Sonnet 5[ .-]?6)$/i.test(c.id);
  });
  assert.deepStrictEqual(bad.map(function (c) { return c.id; }), []);
});
check("真实数据:Ergo 各源写法(Ergo / Amazon Ergo / Ergo 1.0 / 带快照日期)统一归到 Ergo 1.0", function () {
  const ergoVariants = ["Ergo", "ergo", "Amazon Ergo", "amazon-ergo", "Ergo 1.0", "Amazon Ergo 1.0",
    "Ergo 1.0 2026 12 11", "ergo-1.0-2026-12-11"];
  ergoVariants.forEach(function (raw) {
    assert.strictEqual(fe.D.canon(raw).id, "Ergo 1.0", "前端:" + raw);
    assert.strictEqual(modelMap.canon(raw).id, "Ergo 1.0", "抓取端:" + raw);
  });
  const built = modelAuto.buildAutoMap();
  const ghosts = built.map.canonical.filter(function (c) { return /^ergo\b|^ergo\s|amazon ergo/i.test(c.id); });
  assert.deepStrictEqual(ghosts.map(function (c) { return c.id; }), []);
});
check("真实数据:DeepSeek 0423 旧镜像写法归到 0731 / 0813,不再生成幽灵条目", function () {
  const cases = {
    "DeepSeek V4 Flash 0423": "DeepSeek V4 Flash 0731",
    "DeepSeek-V4-Flash-0423": "DeepSeek V4 Flash 0731",
    "DeepSeek V4 Flash 0731": "DeepSeek V4 Flash 0731",
    "DeepSeek-V4-Flash (High)": "DeepSeek V4 Flash 0731",
    "DeepSeek V4 Pro 0423": "DeepSeek V4 Pro 0813",
    "DeepSeek-V4-Pro-0423": "DeepSeek V4 Pro 0813",
    "DeepSeek V4 Pro 0813": "DeepSeek V4 Pro 0813",
    "DeepSeek-V4-Pro (High, 20260813)": "DeepSeek V4 Pro 0813"
  };
  Object.keys(cases).forEach(function (raw) {
    assert.strictEqual(fe.D.canon(raw).id, cases[raw], "前端:" + raw);
    assert.strictEqual(modelMap.canon(raw).id, cases[raw], "抓取端:" + raw);
  });
  const built = modelAuto.buildAutoMap();
  const ghosts = built.map.canonical.filter(function (c) { return /0423/.test(c.id); });
  assert.deepStrictEqual(ghosts.map(function (c) { return c.id; }), []);
});

if (!process.exitCode) console.log("全绿: " + passed + " 项模型名匹配测试通过");
