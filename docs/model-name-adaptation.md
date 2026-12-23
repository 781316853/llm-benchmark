# 模型名适配通用规则

> 适用范围：新模型 / 新版本首次出现在任一榜单，或接入新数据源时。
> 目标：同一模型在所有榜单只占一行、不误并不同模型；别名、价格、官方自测分、发布时钟都命中同一个 canonical。
> 本文来自 2026-12-23 Claude Opus 5.6 / Sonnet 5.6 适配复盘，供以后所有新模型沿用。

## 1. 总体原则

1. **官方名定 canonical**：以厂商公告 / API 文档的官方展示名为准；版本号保留点号，写成「Claude Opus 5.6」，不要写成「Claude Opus 5 6」。
2. **变体由代码自动归一（2026-12-23 起）**：新模型首次自动建档（`scripts/lib/model-auto.js`）时，点/空格/连字符、裸名（去 Claude/Anthropic 前缀）、effort 括注/后缀、灰度（gray）后缀会按同一套候选键合并为一条 canonical，并优先选带点号、完整品牌前缀的官方风格写法；抓取端 `scripts/lib/model-map.js` 与前端 `js/data.js` 的 `canon()` 使用同口径，运行时兜底也归并。**手工 `data/models.js` 仍然优先**，用于自动规则覆盖不了的跨系列/代号别名（如 Gemini Helium ↔ Gemini 4 Helium）、官方命名修正、指定 vendor/color 或冲突裁决；常规新版本不先手工登记也能正确匹配。
3. **变体收全**：同一 canonical 的 `aliases` 要覆盖各源实际出现过的写法；拿不准时直接看 `data/*.js` 的原始字段，不要凭想象补。
4. **宁缺勿滥**：不同版本 / 构建号、真实能力变体（Thinking / Preview 等）必须另建档；灰度名仅确认是同一模型同一版本时才并入。
5. 归一的「前端 + 抓取端」两处实现（`js/data.js` 与 `scripts/lib/model-map.js` 的 `norm` / `stripParen` / `stripTailEffort` / `keyCandidates` / `canon`）必须保持一致，不要在单边私自改规则。

## 2. 必查的别名类型（本次实测清单）

| 类型 | 本次真实写法 | 说明 |
| --- | --- | --- |
| 官方展示名 | `Claude Opus 5.6` / `Claude Sonnet 5.6` | canonical 取这个完整名 |
| 官方 API ID / slug | `claude-opus-5-6` / `claude-sonnet-5-6` | 来自官方公告的开发者模型 ID |
| 点号 / 连字符互写 | `claude-opus-5.6`、`claude-sonnet-5.6`、`claude-sonnet-5-6` | 各聚合源常见 |
| 点转空格 | `Claude Opus 5 6` / `Claude Sonnet 5 6` | Vals 系列榜的写法 |
| 去厂商前缀的裸名 | `Opus 5.6` / `Sonnet 5.6` | CursorBench、Octathlon 等 |
| 带厂商前缀 slug | `anthropic/claude-opus-5-6` | `norm` 后由 `tailKeys` 自动去掉 `anthropic-` / `claude-`，命中同一模型 |
| 括号 effort 后缀 | `Claude Opus 5.6 (max)`、`Opus 5.6 (max)` | `stripParen` / `stripTailEffort` 自动处理，无需手写 |
| 灰度 / 放量后缀 | `Claude Sonnet 5.6（灰度）`、`claude-sonnet-5.6-gray` | 并入同一模型 `Claude Sonnet 5.6`（先例：GPT-6.2 Sol 的「（灰度）」写法） |

> 提示：以上变体现在均由代码自动归并（2026-12-23 起，回归测试见 `scripts/test_model_matching.js`）。显式 `aliases` 仅用于代码规则无法判断的别名关系（跨系列代号、官方更名等）。

## 3. 操作步骤

1. **先扫源**：用模型关键词在 `data/*.js` 搜原始写法。版本号同时搜 `5\.6`、`5-6`、`5 6`，系列名搜 `Opus|Sonnet`；逐条查看 `model`、`modelId`、`displayName`、`name`、`modelName`、`id` 等字段，列全后再动别名表。
2. **（可选）登记 `data/models.js`**（唯一手工别名表，auto 永远不覆盖手工条目；常规新模型由 auto 自动建档即可，只有需要官方命名盖章/跨系列别名时才手工登记）：
   ```js
   { id: "Claude Opus 5.6", vendor: "Anthropic", color: "#D4693F",
     aliases: ["Claude Opus 5.6", "Claude Opus 5 6", "Opus 5.6", "Opus 5 6",
       "claude-opus-5.6", "claude-opus-5-6", "opus-5.6", "opus-5-6",
       "Claude Opus 5.6 (max)", "Opus 5.6 (max)"] }
   ```
   - canonical 先查重：同模型已有条目就补 alias，不重复建档；`color` 避免与本表已有色值重复。
   - 注释写清官方公告链接与每个变体的来源，便于以后追溯。
3. **同轮补齐配套数据**（代码会按 canon 归到当前 canonical，但建议仍与 canonical 完全一致以便溯源）：
   - `scripts/lib/pricing.js` 的 `OFFICIAL_PRICE_SEEDS`：`id` = canonical id，`slug` = 官方 API ID；价格取官方公告，缓存价可取自 models.dev 官方 provider；不要写死 `costPerM`，刷新时由 workload 公式现算。
   - `scripts/lib/official-seeds.js`：`name` = canonical 名（或无歧义的官方写法），`src` = `anthropic-official` 等厂商标签，带 `note` / `sourceUrl` / `date`，放进对应榜单与版本 key（如 `tbench_v41`、`tbscience`、`automationbench`）。
4. **刷新并验收**（见第 5 节）。

## 3.5 代码实现位置（2026-12-23）

- `scripts/lib/model-map.js`（抓取端）与 `js/data.js`（前端）：`stripGraySuffix` 剥灰度后缀；`tailKeys` 把 `claude-*` / `anthropic-claude-*` 映射为裸名尾键；`keyCandidates` 返回全名键 + 灰度剥离键 + 裸名尾键；`canon` 按「手工全名 > 手工裸名 > auto 全名 > auto 裸名 > 运行时兜底」查找，两处实现同口径。
- `scripts/lib/model-auto.js`：`collectRecordsFrom` 扫描 `models[]` / `months[*].rows` / `tasks[*].rows` / `boards[*].rows`（BenchCAD 2.1 形态）；按 `keyCandidates` 分组；`displayForm` / `displayScore` / `canonicalDisplay` 选 canonical 显示名（点号版本优先、完整 Claude/Anthropic 品牌前缀优先、灰度/裸名降权，只有裸名时自动补 `Claude `）。
- `scripts/lib/pricing.js`：官方价种子挂载前先用 `modelMap.canon(seed.id)` 归到当前 canonical，自动 id 与官方写法仅差分隔符时也能命中；`official-seeds.js` 的 `canonKey` 本就折叠 Claude/Anthropic 前缀与点/空格数字。
- 回归测试：`npm run test:models`（等价 `node scripts/test_model_matching.js`），含合成新模型 5.7 的全变体归并、Preview 独立、boards 扫描、前后端同口径与真实 5.6 回归。

## 4. 官方自测分的口径纪律

- **T1 官方实测榜 > T2 厂商自测 > T3 聚合**。官方榜已收录时，T2 种子会自动跳过、不得覆盖（本次 TB 4.1：tbench.ai 官方 70.3 / 69.4（Claude Code·max）优先于 Anthropic 自测 73.0 / 67.9）。
- T2 官方发布可以替换 T3 聚合（本次 TB-Science：Anthropic 官方 79.3 / 74.9 替换 AI Release Tracker 聚合值）。
- 只收「站内同名榜 + 同版本 + 同口径」；站内无同名榜的（AA Index、Harvey LAB、HealthBench、RoboDojo Sim、CVE Rediscovery、材料内部基准等）不录；版本或工具口径不清的（如 BenchCAD 2.1 with tools）不录，不臆造。
- 官方未标注 effort / harness 就写「未标注」，不要编；种子条目 `rank` 留空、不占官方名次，前端显示「厂商发布」徽标。

## 5. 验收清单

- [ ] `data/models-auto.js`：该模型家族的写法只出现 1 条 auto canonical（若已手工登记则不再出现 auto 条目），无「Opus 5 6」拆行行；`npm run test:models` 通过。
- [ ] 用 `D.unified()`（前端 console 或 Node `vm` 加载数据 + `js/data.js`）确认：只出现 1 个 canonical key，没有「Opus 5 6」这类拆行行；`benchCount` 与各榜代表分正确。
- [ ] `data/pricing.js`：该 canonical 有价、`priceSource` 合理、`costPerM` 由公式算得。
- [ ] 权威页对应榜有该模型行；官方榜已有成绩不被种子覆盖（T1 行仍是 exact 官方值）。
- [ ] `data/releases.js` 的厂商发布时钟优先使用新 canonical 与发布日期。
- [ ] `node scripts/build_pages.js --check`、`node scripts/test_changelog_parsers.js` 通过；改动过的 JS 逐个 `node --check` 通过。
- [ ] Headless Edge/Chrome 打开 `index.html`、`authority.html`（滚动触发懒加载）确认模型行存在且无 JS 报错。
- [ ] 数据/前端有变更时：`js/app.js` 的 `DATA_SRC`、`scripts/build_pages.js` 的 `DATA_VER`、`pages/shell.html` 里的 `models*.js` 与 `js/app.js?v=` 同步升到当天版本，再跑 `node scripts/build_pages.js`。
- [ ] 按仓库提交规范提交（中文前缀 `feat/fix/data/docs/chore`）；push 与线上发布另行确认。
