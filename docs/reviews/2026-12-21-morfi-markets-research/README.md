# 三语优化与一致性复核报告：Morfi Markets：Solana 观点市场的机制、融资与早期数据

- **发布日期**：`2026-12-21`
- **分类**：`research`（项目研究，已同步接入 `/research` 卡片、三语卡片简介、官方 SVG 图标与 Research Registry）
- **语言分组 (`translationKey` / `sourceSlug`)**：`morfi-markets-solana-opinion-markets-research`
- **三语文件**：
  - `zh-CN`：[morfi-markets-solana-opinion-markets-research.mdx](../../../content/blog/2026/research/morfi-markets-solana-opinion-markets-research.mdx)
  - `en`：[morfi-markets-solana-opinion-markets-research-en.mdx](../../../content/blog/2026/research/morfi-markets-solana-opinion-markets-research-en.mdx)
  - `ja`：[morfi-markets-solana-opinion-markets-research-ja.mdx](../../../content/blog/2026/research/morfi-markets-solana-opinion-markets-research-ja.mdx)
- **Research Map 同步文件**：
  - 项目卡片：[research-projects.ts](../../../src/data/research-projects.ts)（`type: "Prediction"`, `color: "#0000E8"`）
  - 三语卡片简介：[research-descriptions.json](../../../src/data/research-descriptions.json)
  - 官方本地图标：[morfi-markets-solana-opinion-markets-research.svg](../../../public/research-logos/morfi-markets-solana-opinion-markets-research.svg)
  - 索引与队列：`data/research-map/registry.json`（`2,876` 个项目，单一条目去重无重复）与 `data/research-map/depth-upgrade-queue.json`
- **留存基线与对比产物**：
  - 原稿/初稿基线：[baseline.zh-CN.md](baseline.zh-CN.md) · [baseline.en.md](baseline.en.md) · [baseline.ja.md](baseline.ja.md)
  - 逐行差异：[comparison.zh-CN.diff](comparison.zh-CN.diff) · [comparison.en.diff](comparison.en.diff) · [comparison.ja.diff](comparison.ja.diff)
  - 语气与语义检测：[tone-before.json](tone-before.json) → [tone-after.json](tone-after.json) · [semantic-before.json](semantic-before.json) → [semantic-after.json](semantic-after.json)
  - 来源与产物核验：[source-checks.json](source-checks.json) · [static-checks.json](static-checks.json)

---

## 1. 查重、链接、算术与占位替换核验

- **本地查重**：通过。执行 `pnpm sync:research:registry -- --check "Morfi Markets"` 在既有 `2,875` 个研究项目中无匹配记录，仓库内亦无同名 MDX 文件。
- **外部链接实测（23 条去重外链 / 26 处引用）**：**23/23 全部直连 HTTP 200**，覆盖 Morfi 官方文档 7 页、Morfi 团队与风险披露页、公开市场 API、App Store、X 公告、Dealroom、Defiprime、ChainCatcher（×3）、Phemex、TradingView、PANews、Odaily、Solana Compass 与 Crypto.news（详见 [source-checks.json](source-checks.json)）。
- **算术核验**：全量验算 8 组算术（`121+15=136`、`$157,240.90+$40,008.90=$197,249.80`、`+$29,944.33=$227,194.13`、已结算均值 `$1,299.51`、交易中均值 `$2,667.26`、单市场储备 `$166.04/15=$11.07`、上线日 X 浏览 `201,181/2,675=75.2x`、共鸣衰减半衰期 `ln(2)/0.0002=0.96h`），全部准确。
- **事实归属窄修**：原稿「第三方的安全页也仍把项目描述为测试网公测（Defiprime）」经核对 Defiprime 原文为 `That safety page still describes Morfi as a test-network public beta`，指向的是 **Morfi 项目自身的安全说明页**而非第三方安全页。三语统一窄修为「第三方报道指出，项目安全页仍将其描述为测试网公测」/ `Defiprime notes that Morfi's safety page...` / `Defiprimeの報道によれば、プロジェクトの安全性説明ページは...`。
- **不可渲染 `<chart>` 标签替换**：
  - `<chart item_id="morfi_category_volume"></chart>` → 替换为 5 行标准 Markdown 品类摘要表（`memes`、`culture`、`lifestyle`、`politics`、`crypto`），严格仅使用原稿已披露成交额与待启动提案数，未单列项以 `—` 标注，零杜撰。
  - `<chart item_id="morfi_mindshare"></chart>` → 替换为 5 行标准 Markdown 项目 X 日浏览量摘要表（`11-20 至 12-12` 中位数 `2,675`、`12-17` `201,181`、`12-18` `39,462`、`12-19` `54,182`、`12-20` `96,044`）。

---

## 2. 中文去 AI 味前后对比（`lieflat-less-ai-tone` v2）

采用最小改动、信息守恒、结构保留原则，保留全部原始数据、来源链接、直角引号 `「」`、六张表格与 X 级已否决项（1 处表格引导句）。

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化与说明 |
|---|---:|---:|---|
| `翻案腔` | `0.812`（2 处） | `0.0` | 全部清零（L24、L95 改为直接陈述） |
| `顿号并列≥3` | `4.060`（10 处） | `0.774`（2 处） | 下降 **80.9%**；仅保留 L24、L92 两处自然四品类枚举（文化、体育、迷因与政治） |
| 其余 7 项活跃规则 | `0.0` | `0.0` | 提示语冒号 / 起手式 / 当…时 / 前置话题壳 / 句首连接词 / 过长前置定语 / 拟人化喻体均保持 `0.0` |
| `空转句引列表(已否决)` | `0.406`（1 处） | `0.387`（1 处） | X 级已否决项（L48 表 2 引导句），按规范保留 |
| `破折号`（每千字） | `4.060`（10 处） | `0.0` | 全部清零 |
| `分号`（每千字） | `10.556`（26 处） | `1.548`（4 处） | 下降 **85.3%**；仅保留 L109 行内 `①–⑤` 观察清单 4 处自然分隔 |
| `引号`（弯引号每千字） | `0.0` | `0.0` | 全程统一使用直角引号 `「」` |
| 语义层结论提示冒号 (`n_colon`) | `8` | `2`（`0` 有效命中） | 剩余 2 处为 `09:00` 与 `①–⑤` 列表引导冒号误报，结论提示冒号全部清零 |
| `三句同构` (`n_iso3`) / `mtld粗估` | `0` / `1558` | `0` / `1620` | 零三句同构且词汇多样性提升 |

---

## 3. 独立三语复核与修订记录

独立只读研究代理（`Morfi Markets Trilingual Auditor`）对照 `baseline.zh-CN.md`、`source-checks.json` 及三语 MDX 全文开展两轮审查：

- **首轮审校结论**：`NEEDS_FIX`（检出 **8 项阻断问题**：中文 2 项、英文 4 项、日文 2 项；外加三语润色建议；全部数值、Defiprime 窄修、两张 `<chart>` 替换表与 26 处外链首轮即对齐）：
  - **B1（中文 L26、L34）**：去除 3 处中文字符与 `**` 之间多余空格（`一是**资金份额...**`、`二是**越接近结算...**`、`但**未披露...**`）。
  - **B2（中文 L24）**：恢复平列四品类自然表达（`围绕文化、体育、迷因与政治发起辩论`）并拆短五分句长句。
  - **B3（英文 L44）**：修复 `Co-founders Lennart B. (CPO) brings` 主谓错误，补全 `with clients including Revolut`，理顺 `rounded out` 修饰对象，并将 `MYPROTOCOL LTD` 与 App `18+` 评级拆清主语。
  - **B4（英文 L115）**：修正核心判断误译 `valuable business` → `business that can be meaningfully valued`（还原「可估值的生意」而非「有价值的生意」）。
  - **B5（英文 L95）**：补回定性限定 `a leveraged sentiment market` → `a sentiment market with a leverage-like feel`，避免与上文 Proto 10 倍杠杆混淆。
  - **B6（英文 L109）**：消除信号 `(1)` 搭配失衡（`weekly volume growth and whether per-market trader counts break past 50...`），并将 `(4)` `App Store reviews` 明确为 `App Store review decisions`。
  - **B7（日文 L104）**：修正假友误译 `事実上誤る可能性` → `事実と異なる可能性`。
  - **B8（日文 L61、L63、L107、L95）**：将正文（L61、L63）与表 6（L107）金额统一为 `ドル`（`$` 仅保留于 API 原始数值表 2–3 及英文原引 `"$2.5m"`），补明 `各銘柄の保有者は1〜3人のみ`，并修正 L95 主谓匹配与力度（`変換した領域はPolymarketやKalshiが構造上扱えない部分である`）。
  - **同步落地三语润色**：中文调整 L4 摘要（`披露 $2.5M 融资`、`交易中市场 $166 储备`）、L107 补明 `每个代币的持有人仅 1–3 人`、消除 L109 搭配失衡；英文优化标题与 `records`/`losing-side principal`/`self-paid-gas Trading API`/`notional`/`followed by` 等财经与开发表达；日文改 `プロジェクトX → 公式X`、`請求手数料 → 受取手数料`、`独立したセキュリティレビュー`、`「賭博として扱うよう」`、消除 L109 搭配失衡并补回 L113 `初めて生まれ`。
- **二轮终审结论**：**`PASS`**（8 项阻断与全部润色均已验证，零回退；`remark-parse` 编译确认三语均为 `7/7/7` H2、`6/6/6` 表格、`49/49/49` `<strong>`、`26/26/26` 外链与 `0/0/0` 残留 `**`/`<em>`/`<del>`/`~`/`<chart>`）。

---

## 4. 三语结构、Research Map 与产物校验汇总

| 检查项 | `zh-CN` | `en` | `ja` | 结论 |
|---|---:|---:|---:|---|
| 文件行数 / H2 小标题 | `117` / `7` | `117` / `7` | `117` / `7` | 完全一致 |
| 表格数 / 表格总行数（含表头） | `6` / `37` | `6` / `37` | `6` / `37` | 完全一致 |
| 外部链接数（去重） | `26`（`23`） | `26`（`23`） | `26`（`23`） | 23/23 HTTP 200 |
| 解压 HTML `<strong>` / `<em>` / `<del>` / 残留 `**` | `49` / `0` / `0` / `0` | `49` / `0` / `0` / `0` | `49` / `0` / `0` / `0` | 零异常（零 `<chart>`） |
| Zstd 打包块解压校验（Block 488） | `16,481 B` | `17,989 B` | `20,321 B` | 语言分组、TOC 与 HTML 完整 |
| `/research` 卡片、本地图标与 Registry | `Prediction` 分类 + 三语简介 | 同左 | 同左 | 图标校验通过，Registry `2,876` 单条目 |
| `blog-0001.xml` sitemap & `hreflang` | 含 `zh-CN`/`en`/`ja`/`x-default` | 同左 | 同左 | 通过 |
| RSS（主源 + 分语种源）& `llms*.txt` | `rss.xml` + `rss-zh-CN.xml` + `llms*.txt` | `rss.xml` + `rss-en.xml` + `llms*.txt` | `rss.xml` + `rss-ja.xml` + `llms*.txt` | 语种隔离准确 |

### 仓库命令校验结果

- `pnpm sync:research:registry`：`PASS`（`2,876` projects，单一条目无重复）
- `pnpm check:research:logos`：`PASS`（`2,826` projects，Morfi 官方 SVG 图标校验通过）
- `pnpm audit:research:depth -- --limit 100 --write`：已执行并刷新 `data/research-map/depth-upgrade-queue.json`（本文严格遵循用户提供材料与信息守恒原则，不扩写未经材料支持的条目）
- `pnpm content:check`：`PASS`（扫描 `7,638` 篇 MDX）
- `pnpm typecheck`：`PASS`（`tsc --noEmit` 零错误）
- `pnpm build`：`PASS`（增量编译 3 篇 `0.46s`，882 静态页 + `7,638` 篇 Zstd 打包与 `check-i18n.mjs` 通过）
- `pnpm test`：`PASS`（`412/412` 通过，`0` 失败）
- 未启动开发/预览服务器，未打开浏览器，未自动提交。
