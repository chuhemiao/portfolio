# 三语优化与一致性复核报告：TCG 卡牌与交易所：流动性寒冬里的增长入口

- **发布日期**：`2026-12-21`
- **分类**：`thoughts`（思考类，不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`tcg-cards-exchanges-growth-entry-liquidity-winter`
- **三语文件**：
  - `zh-CN`：[tcg-cards-exchanges-growth-entry-liquidity-winter.mdx](../../../content/blog/2026/thoughts/tcg-cards-exchanges-growth-entry-liquidity-winter.mdx)
  - `en`：[tcg-cards-exchanges-growth-entry-liquidity-winter-en.mdx](../../../content/blog/2026/thoughts/tcg-cards-exchanges-growth-entry-liquidity-winter-en.mdx)
  - `ja`：[tcg-cards-exchanges-growth-entry-liquidity-winter-ja.mdx](../../../content/blog/2026/thoughts/tcg-cards-exchanges-growth-entry-liquidity-winter-ja.mdx)
- **留存基线与对比产物**：
  - 原稿/初稿基线：[baseline.zh-CN.md](baseline.zh-CN.md) · [baseline.en.md](baseline.en.md) · [baseline.ja.md](baseline.ja.md)
  - 逐行差异：[comparison.zh-CN.diff](comparison.zh-CN.diff) · [comparison.en.diff](comparison.en.diff) · [comparison.ja.diff](comparison.ja.diff)
  - 语气与语义检测：[tone-before.json](tone-before.json) → [tone-after.json](tone-after.json) · [semantic-before.json](semantic-before.json) → [semantic-after.json](semantic-after.json)
  - 来源与产物核验：[source-checks.json](source-checks.json) · [static-checks.json](static-checks.json)

---

## 1. 事实、链接、算术与占位替换核验

- **本地查重**：通过。既有思考涉及 Collector Crypt 赔率与代币经济、OpenSea Pack Rips 与 Courtyard 对比、Renaiss 与链上 gacha 单位经济，尚无覆盖 2026 年 11–12 月多交易所密集入场潮（Coinbase Collect、Gate × CatchBack、Crypto.com Rips、Binance Wallet Gacha）与流动性寒冬动因的文章。
- **外部链接实测（17 条去重外链 / 32 处引用）**：
  - **16/17 直连 HTTP 200**：TechFlow（×3）、PANews（×3）、Crypto.com、ODaily（×2）、Bitkraft、TradingView（×4）、Surgence、Bloomingbit 均直接核验通过；核实 Coinbase Collect 截至 12 月 15 日 `14.5%` 份额（Dune）、Collector Crypt 累计收入 `$25.31M → >$130M`、Q2 `90.5%` 回购率（Blockworks）、Coinbase 自托管与「流量入口与产品集成」披露、NY AG `2026-02-25` 起诉 Valve、EU Digital Fairness Act `2026 Q4`、UK ASA `5 月 26 日`，以及 Bloomingbit 原文正文明确给出 Umbreon ex 三个月 `as much as 28.3%` 跌幅与韩国 Charizard ex 挂牌价 `-42.3%`。
  - **1/17 HTTP 403（BeInCrypto）**：`https://beincrypto.com/blastoise-pokemon-card-630000-record-sale/` 返回 Cloudflare 反爬拦截；照留原链并通过外部检索独立佐证（1998 Commissioned Presentation Galaxy Holo Blastoise CGC 8.5 于 2026 年 11 月在 Fanatics Collect 以 `$630,000` 成交）。
- **算术与精度校正**：
  - 验算全部 12 组算术（6.9 倍、5.1 倍、7 月环比 `-17.5%`、CC 包销售 `-36.6%`、CC 费用 `-65.5%`、BTC 365 天 `-48.1%`、7 月留存 `$34.9M / 12.3%`、CC 占前五 `55.2%`、Solana 占比 `51.3%`、Card Ladder 同比 `2.16x`、CARDS 市值/FDV 一致性、Umbreon ex 原文口径），全部通过（详见 [source-checks.json](source-checks.json)）。
  - **时间窗口窄修**：原稿结论第一段将 `07-13` 上线的 `Jupiter` 并入「六周内密集下场」（`11-09` 至 `12-18` 实为 39 天，约六周）。三语同步窄修为区分六周内入场的 6 家平台（`Crypto.com`、`Binance Wallet`、`Trust Wallet`、`OpenSea`、`Coinbase`、`Gate`），并在括号内注明此前 7 月率先入局的 `Jupiter`，消除与表 2 时间轴的自相矛盾。
- **不可渲染标签替换**：原稿 `<chart item_id="cc_monthly_fees"></chart>` 在 MDX 中无法渲染。因 DefiLlama 公开 API 与原稿引用的 Surf 日度费用口径存在适配器差异，未跨口径混用数据，而是严格基于原稿已给出的 4 个 Surf 月度加总节点（6 月 `$16.33M`、10 月 `$18.31M`、11 月 `$6.31M` / 环比 `-65.5%`、12 月 1–19 日 `$3.16M`）替换为 4 行标准 Markdown 汇总表，零杜撰且保留 Surf 归属。

---

## 2. 中文去 AI 味前后对比（`lieflat-less-ai-tone` v2）

采用最小改动、信息守恒、结构保留原则，保留全部原始数据、来源链接、直角引号 `「」`、三张表格与 X 级已否决项（3 处表格引导句）。

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化与说明 |
|---|---:|---:|---|
| `顿号并列≥3` | `6.363`（18 处） | `1.326`（4 处） | 下降 **79.2%**；仅保留 4 处 4–6 家平台/品类专名自然枚举（L14、L47、L52、L115） |
| 其余 8 项活跃规则 | `0.0` | `0.0` | 翻案腔 / 提示语冒号 / 起手式 / 当…时 / 前置话题壳 / 句首连接词 / 过长前置定语 / 拟人化喻体均保持 `0.0` |
| `空转句引列表(已否决)` | `0.707`（2 处） | `0.994`（3 处） | X 级已否决项（表 1、表 2、新增表 3 的表格引导句），按规范保留 |
| `破折号`（每千字） | `3.888`（11 处） | `0.0` | 全部清零，转为逗号、句号或括号 |
| `分号`（每千字） | `14.139`（40 处） | `2.983`（9 处） | 下降 **78.9%**；正文分号完全清零，剩余 9 处均位于表 2 紧凑单元格 |
| `引号`（弯引号每千字） | `4.949` | `0.0` | 必要引语统一改直角引号 `「」`，去除冗余引号 |
| 语义层结论提示冒号 (`n_colon`) | `11` | `0` | 全部清零 |
| `三句同构` (`n_iso3`) / `mtld粗估` | `0` / `991` | `0` / `1080` | 保持零三句同构，词汇多样性小幅提升 |

---

## 3. 独立三语复核与修订记录

独立只读研究代理（`TCG Exchanges Trilingual Auditor`）对照 `baseline.zh-CN.md`、`source-checks.json` 及三语 MDX 全文开展两轮审查：

- **首轮审校结论**：`NEEDS_FIX`（检出 **5 项阻断问题**：英文 1 项两处、日文 4 项；外加三语润色建议；全部数字换算、时间窗窄修、表 3 替换与 32 处外链首轮即对齐）：
  - **B1（英文 L79、L108）**：`South Korean Charizard ex listings fell/dropped 42.3%` 易被读作挂牌数量而非挂牌价 → 改为 `South Korean Charizard ex listing prices fell/dropped 42.3%`，与中/日文严格一致。
  - **B2（日文 L33）**：`それぞれ **−59%** と **−53%** へ落ち込んだ` 存在负号与下跌动词冗余及助词 `へ` 语法错误 → 改为 `それぞれ **59%** と **53%** 落ち込んだ`。
  - **B3（日文 L85、L87、L89、L115）**：消除中文直译腔 `既製の需要` / `既製のサプライチェーン` → 统一改为 `既存の実物需要とサプライチェーン`、`**確立された需要。**`、`**既存のサプライチェーン。**`、`既存の鑑定・保管サプライチェーン`。
  - **B4（日文 L117）**：修正搭配冲突 `偏りをより広い買い手層へ広げられるか` → `上位20ウォレットが91.9%を占める構造を、より広い買い手層へ分散できるか`。
  - **B5（日文 L119）**：修正门槛漂移（`>` vs `≥`：`2.5億ドル超` → `2.5億ドル以上`）与动宾混用（`線引きを下す` → `線引きを行う`），与 L111 及中/英文完全对齐。
  - **同步落地三语润色**：中文调整 L35 分组、L46 统一为 `200 万美元`、顺滑 L108 并列并拆分 L115 超长首句；英文摘要改 `Nov–Dec 2026`、L51 顺滑回购表达、L81 补 `all-time low`、L103 改 `Peaked volume`、L111/L119 统一 `to $250M or above` 保持严格 `≥` 边界；日文消除 L17 负号冗余、统一 L23 `取引収入`、修正 L45 语序与 L48 半角 `+`、改写 L58 `自社で担わず`、去除 L62 多余空格、补齐 L81 谓语 `となっている。` 并润色 L87/L101 财经表达；同步对齐 `source-checks.json` 引文措辞。
- **二轮终审结论**：**`PASS`**（5 项阻断与全部润色均已验证，零回退；`remark-parse` 编译检查确认三语均为 `56/56/56` `<strong>` 与 `0/0/0` 残留 `**`）。

---

## 4. 三语结构与产物校验汇总

| 检查项 | `zh-CN` | `en` | `ja` | 结论 |
|---|---:|---:|---:|---|
| 文件行数 / H2 小标题 | `119` / `7` | `119` / `7` | `119` / `7` | 完全一致 |
| 表格数 / 表格总行数（含表头） | `3` / `18` | `3` / `18` | `3` / `18` | 完全一致 |
| 外部链接数（去重） | `32`（`17`） | `32`（`17`） | `32`（`17`） | 完全一致 |
| 解压 HTML `<strong>` / `<em>` / `<del>` / 残留 `**` | `56` / `0` / `0` / `0` | `56` / `0` / `0` / `0` | `56` / `0` / `0` / `0` | 零异常（零 `<chart>`） |
| Zstd 打包块解压校验（Block 485） | `20,009 B` | `20,784 B` | `24,481 B` | 语言分组、TOC 与 HTML 完整 |
| `blog-0001.xml` sitemap & `hreflang` | 含 `zh-CN`/`en`/`ja`/`x-default` | 同左 | 同左 | 通过 |
| RSS（主源 + 分语种源）& `llms*.txt` | `rss.xml` + `rss-zh-CN.xml` + `llms*.txt` | `rss.xml` + `rss-en.xml` + `llms*.txt` | `rss.xml` + `rss-ja.xml` + `llms*.txt` | 语种隔离准确 |

### 仓库命令校验结果

- `pnpm content:check`：`PASS`（扫描 `7,629` 篇 MDX）
- `pnpm typecheck`：`PASS`（`tsc --noEmit` 零错误）
- `pnpm build`：`PASS`（增量编译 3 篇 `0.49s`，882 静态页 + `7,629` 篇 Zstd 打包与 `check-i18n.mjs` 通过）
- `pnpm test`：`PASS`（`412/412` 通过，`0` 失败）
- 未启动开发/预览服务器，未打开浏览器，未自动提交。
