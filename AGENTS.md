# AGENTS.md

本仓库是「大模型编码基准整合门户」（llm-benchmark），静态站点 + Node 抓取管线。

## 模型名适配（新模型 / 新版本必读）

适配任何新模型、新版本或新数据源前，先阅读并遵循 `docs/model-name-adaptation.md` 的《模型名适配通用规则》，核心红线：

- 常规变体（点 / 空格 / 连字符、去 Claude/Anthropic 前缀裸名、effort 括注/后缀、灰度后缀）已由代码自动归并：`scripts/lib/model-map.js` 与 `js/data.js` 同口径，`scripts/lib/model-auto.js` 首次自动建档时即合并并选官方风格 canonical。手工 `data/models.js` 仍然优先，仅用于跨系列/代号别名、官方命名修正、vendor/color 或冲突裁决。
- 不同版本 / 构建号 / Thinking / Preview 等真实变体另建档；仅同一模型同一版本的灰度 / 渠道写法可并入（先例 GPT-6.2 Sol、Claude Sonnet 5.6）。
- 配套数据名字必须与 canonical 完全一致：`scripts/lib/pricing.js` 的 `OFFICIAL_PRICE_SEEDS[].id`、`scripts/lib/official-seeds.js` 的 seed `name`。官方分只收同名同版本同口径，T1 官方榜 > T2 厂商自测 > T3 聚合，不臆造。
- 刷新后验收：`data/models-auto.js` 无该模型拆行、`D.unified()` 同一模型只有一行、价格与官方分随之生效；跑 `npm run test:models`、`node scripts/build_pages.js --check`、`node scripts/test_changelog_parsers.js`，改动 JS 逐个 `node --check`，并用无头浏览器确认总览/权威页无 JS 报错。数据/前端有变更时同步升缓存版本号（`js/app.js` 的 `DATA_SRC`、`scripts/build_pages.js` 的 `DATA_VER`、`pages/shell.html` 的 `models*.js` / `js/data.js?v=` / `js/app.js?v=`）。

完整清单与本次 Claude Opus 5.6 / Sonnet 5.6 的真实例子见 `docs/model-name-adaptation.md`。

## 其他仓库约定

- 提交信息用中文 + 前缀（`feat` / `fix` / `data` / `docs` / `chore` 等）；一个改动一个提交，只提交本会话相关文件；push / 线上发布前征得用户同意。
- 站点无框架、ES5 风格；`data/*.js` 以 `window.*` 全局注入，手工别名表是 `data/models.js`，auto 只补空缺。
- 详情见 `README.md` 与 `.workbuddy/memory/MEMORY.md`（后者为本地记忆，不入库）。
