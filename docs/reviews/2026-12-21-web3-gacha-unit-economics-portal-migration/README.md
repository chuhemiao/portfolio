# 三语优化与一致性复核报告：Web3 抽卡与收藏品平台深研：交易入口迁移后的单位经济学（2026 年 12 月）

- **发布日期**：`2026-12-21`
- **分类**：`thoughts`（思考类，不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`web3-gacha-collectibles-unit-economics-portal-migration`
- **三语文件**：
  - `zh-CN`：[web3-gacha-collectibles-unit-economics-portal-migration.mdx](../../../content/blog/2026/thoughts/web3-gacha-collectibles-unit-economics-portal-migration.mdx)
  - `en`：[web3-gacha-collectibles-unit-economics-portal-migration-en.mdx](../../../content/blog/2026/thoughts/web3-gacha-collectibles-unit-economics-portal-migration-en.mdx)
  - `ja`：[web3-gacha-collectibles-unit-economics-portal-migration-ja.mdx](../../../content/blog/2026/thoughts/web3-gacha-collectibles-unit-economics-portal-migration-ja.mdx)
- **留存基线与对比产物**：
  - 原稿/初稿基线：[baseline.zh-CN.md](baseline.zh-CN.md) · [baseline.en.md](baseline.en.md) · [baseline.ja.md](baseline.ja.md)
  - 逐行差异：[comparison.zh-CN.diff](comparison.zh-CN.diff) · [comparison.en.diff](comparison.en.diff) · [comparison.ja.diff](comparison.ja.diff)
  - 语气与语义检测：[tone-before.json](tone-before.json) → [tone-after.json](tone-after.json) · [semantic-before.json](semantic-before.json) → [semantic-after.json](semantic-after.json)
  - 来源与产物核验：[source-checks.json](source-checks.json) · [static-checks.json](static-checks.json)

---

## 1. 事实、链接、算术与标记核验

- **本地查重**：通过。既有思考涉及 Collector Crypt 赔率与代币经济、OpenSea vs Courtyard、Renaiss、12 月 7 日链上 gacha 综述及 12 月 21 日早些时候的交易所流动性寒冬视角，尚无基于 DefiLlama 七平台 8–12 月序列、四家供应商账本（含 Phygitals 负净费与 Top.Market 逆势增长）、Dune 12 月 16 日 9 入口拆解与外部归因、12 个月留存（9.8%/2.0%/1.3%）、98% 即时卖回及 CARDS `1.24x` 估值与 `1.0%` 持币人分成拆解的深研文章。
- **外部链接实测（9 条去重外链 / 9 处引用）**：
  - **7/9 直连 HTTP 200**：Cryptic（2026-12-20 市场报告，直接核实 Crypto.com `$2.0B`、Blockworks 6/12 个月波动超 25%、7 月五平台回购率、Q3 548 钱包 / `83%`、12 个月留存、Barron's `98%` / `178` 包、转售 `$7.9M / $702.6M`、Jupiter `-68%`、Pokémon `80.8%` 与纽约州博彩委员会原话）、Biteye / PANews（核实 `$2.32B`）、PANews Exchanges TCG（核实 Coinbase Collect 规则）与 DefiLlama 四协议页面均直接连通。
  - **DefiLlama 实时公开 API 交叉核验**：`api.llama.fi/summary/fees/collector-crypt` 实测 `total24h $502,422`（Solana `$251,404`、Base `$250,780`、Robinhood Chain `$238`、Arbitrum `$0`）、`total30d $8,961,630`（`$8.96M`）、`totalAllTime $134,857,119`（`$134.86M`），`dailyHoldersRevenue` 实测 `total30d $171,015`（`$171K`）与 `totalAllTime $1,371,628`（`$1.37M`），与原稿逐元吻合；`phygitals` 实时接口核实近期净费为负（`total24h -$679`、`total30d -$49,089`）。
  - **2/9 HTTP 403（Dune 与 Gate）**：Cloudflare 反爬拦截；照留原链并通过检索与 PANews 报道独立佐证（Dune Coinbase `14.5%` 份额；Gate 官方公告 `103372` 确认五品类、USDT 站内结算与 24 小时 100% 参考价值回购）。
- **算术复核与两项窄修**：
  - 验算全部 11 组算术（表 1 环比、CC Q3 净额、Courtyard 半年 `-70.0%`、Top.Market `93.3%` 回购率、表 3 全 9 行合计 `$4,592,891` 与份额/人均 GMV、Jupiter `52.3` 包与 Courtyard `7.5` 包、7 月 `87.7%` 回购与 `$34.9M` 留存、`$7.9M/$702.6M = 1.12%`、CARDS 回撤 `61.1%` / `1.24x` / Base `34.6%` / 持币人 `1.54%` 与 `1.02%` / 解锁 `3.01%` 与 `45.8%`、24h Base 占比 `49.94%`），详见 [source-checks.json](source-checks.json)。
  - **窄修 1（表 1 注时间基准）**：原稿写「截至去年 8 月的 12 个月里」，核对 Cryptic 2026-12-20 原文为 `six of the twelve months before August`（指向 **2026 年 8 月**而非 2025 年 8 月）。三语统一修正为明确的 `截至 2026 年 8 月的 12 个月里` / `through August 2026` / `2026年8月までの12カ月間`。
  - **窄修 2（结论外部入口份额）**：表 3 九行合计 `$4,592,891`（份额之和 `100.1%`），5 家非供应商入口（Coinbase `14.5%` + Binance Wallet `10.7%` + Jupiter `9.3%` + Pump.fun `6.0%` + Trust Wallet `2.6%`）实为 `$1,977,972 / $4,592,891 = 43.07%`（**`43.1%`**），而非原稿结论所写的 `44%`，且除交易所与钱包外还包含 Jupiter 与 Pump.fun。三语同步窄修为 `43.1%` 并补明「交易所、钱包等外部入口」。
  - **Markdown 标记修复**：原稿表 2 使用 `Q4*` 且表注以 `*...*` 包裹，在 CommonMark 中会导致 `Q4*` 提前截断斜体并残留尾星号；表 2 改用 `Q4†`，三张表注均改为纯文本 `注：` / `来源：` 段落，零斜体误解析。

---

## 2. 中文去 AI 味前后对比（`lieflat-less-ai-tone` v2）

采用最小改动、信息守恒、结构保留原则，保留全部原始数据、来源链接、直角引号 `「」`、四张表格与 X 级已否决项（3 处列表/表格引导句）。

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化与说明 |
|---|---:|---:|---|
| `翻案腔` | `0.454`（1 处） | `0.0` | 清零（L94 改写为直接判断句） |
| `顿号并列≥3` | `5.906`（13 处） | `0.882`（2 处） | 下降 **85.1%**；仅保留 L26 单处 DefiLlama 七平台专名自然枚举 |
| 其余 7 项活跃规则 | `0.0` | `0.0` | 提示语冒号 / 起手式 / 当…时 / 前置话题壳 / 句首连接词 / 过长前置定语 / 拟人化喻体均保持 `0.0` |
| `「这意味着」复述(已否决)` | `0.454`（1 处） | `0.0` | 随 L94 重写一并清零 |
| `空转句引列表(已否决)` | `1.363`（3 处） | `1.323`（3 处） | X 级已否决项（L51、L87、L102 引导句），按规范保留 |
| `破折号`（每千字） | `2.272`（5 处） | `0.0` | 全部清零，转为逗号、句号或括号 |
| `分号`（每千字） | `11.358`（25 处） | `0.0` | 全部清零 |
| `引号`（弯引号每千字） | `5.906` | `0.0` | 必要引语统一改直角引号 `「」`，去除冗余引号 |
| 语义层结论提示冒号 (`n_colon`) | `11` | `0` | 全部清零 |
| `三句同构` (`n_iso3`) / `mtld粗估` | `0` / `1553` | `0` / `1615` | 保持零三句同构，词汇多样性提升 |

---

## 3. 独立三语复核与修订记录

独立只读研究代理（`Web3 Gacha Unit Economics Trilingual Auditor`）对照 `baseline.zh-CN.md`、`source-checks.json` 及三语 MDX 全文开展两轮审查：

- **首轮审校结论**：`NEEDS_FIX`（检出 **8 项阻断问题**：英文 2 项、日文 6 项，中文 0 项阻断；外加三语润色建议；全部数字、单位换算、两项窄修、`Q4†` 修复与 9 条外链首轮即对齐）：
  - **B1（英文 L17）& B4（日文 L17）**：消除叠加限定 `up to roughly 98%` / `最大約98%` → 统一为 `roughly 98%` / `約98%`（对齐 `zh-CN` L17 `约 98%`，同时在 L92 保留 Barron's 上限口径 `as many as 98%` / `最大98%`）。
  - **B2（英文 L100）**：修复悬垂分词 `Translating DefiLlama fees into valuation, 30-day protocol fees...` → `Based on DefiLlama's fee data, 30-day protocol fees...`。
  - **B3（日文 L4、L96）**：修正金融假友/价值判断偏移 `割安評価` / `キャッシュフロー割安評価` → `キャッシュフロー・ディスカウント`，还原「市场对现金流打折」的客观口径。
  - **B5（日文 L24）**：补回缺失的 2026 年初下界 `2026年10月24日までの累計` → `2026年初から10月24日までの累計`（并补 `同年最初の10カ月間`）。
  - **B6（日文 L53）**：修正会计存量/流量误用 `純残高` 与 `支出が−3億9,876万ドル` 重复负号 → `買い戻し支出が3億9,876万ドルで、差し引き2,758万ドルが残った`。
  - **B7（日文 L57）**：消除中文直译腔 `逆行成長` 与漏字 `混同しない注意` → `伸ばしており、市場全体の減速に反して成長する数少ないプラットフォームである` / `混同しないよう注意が必要である`。
  - **B8（日文 L61）**：消除直译腔 `直近完全日` → `丸1日分のデータが揃う直近の12月16日`。
  - **同步落地三语润色**：中文顺滑 L85 并拆分 L117 五分句长句（且不引入句首连接词）；英文优化摘要、L16 `Of`、L18 主语与去除 `begin ... starting`、L53 `re-rip`/`source`、L55 `earns`、L94 去除多余软化并统一 `$92.90`、L98 理顺 24h 成交额挂接、L115 `other external portals`；日文补 L55 空格、L75 注明 `金額は米ドル表記、` 且修正 `合算値→集計値`、润色 L79/L85/L92 并消除 L106 误转折 `が`。
- **二轮终审结论**：**`PASS`**（8 项阻断与全部润色均已验证，零回退；`remark-parse` 编译检查确认三语均为 `36/36/36` `<strong>` 与 `0/0/0` 残留 `**`/`<em>`/`<del>`）。

---

## 4. 三语结构与产物校验汇总

| 检查项 | `zh-CN` | `en` | `ja` | 结论 |
|---|---:|---:|---:|---|
| 文件行数 / H2 小标题 | `117` / `7` | `117` / `7` | `117` / `7` | 完全一致 |
| 表格数 / 表格总行数（含表头） | `4` / `28` | `4` / `28` | `4` / `28` | 完全一致 |
| 外部链接数（去重） | `9`（`9`） | `9`（`9`） | `9`（`9`） | 完全一致 |
| 解压 HTML `<strong>` / `<em>` / `<del>` / 残留 `**` | `36` / `0` / `0` / `0` | `36` / `0` / `0` / `0` | `36` / `0` / `0` / `0` | 零异常 |
| Zstd 打包块解压校验（Block 486） | `14,868 B` | `16,588 B` | `19,446 B` | 语言分组、TOC 与 HTML 完整 |
| `blog-0001.xml` sitemap & `hreflang` | 含 `zh-CN`/`en`/`ja`/`x-default` | 同左 | 同左 | 通过 |
| RSS（主源 + 分语种源）& `llms*.txt` | `rss.xml` + `rss-zh-CN.xml` + `llms*.txt` | `rss.xml` + `rss-en.xml` + `llms*.txt` | `rss.xml` + `rss-ja.xml` + `llms*.txt` | 语种隔离准确 |

### 仓库命令校验结果

- `pnpm content:check`：`PASS`（扫描 `7,632` 篇 MDX）
- `pnpm typecheck`：`PASS`（`tsc --noEmit` 零错误）
- `pnpm build`：`PASS`（增量编译 3 篇 `0.54s`，882 静态页 + `7,632` 篇 Zstd 打包与 `check-i18n.mjs` 通过）
- `pnpm test`：`PASS`（`412/412` 通过，`0` 失败）
- 未启动开发/预览服务器，未打开浏览器，未自动提交。
