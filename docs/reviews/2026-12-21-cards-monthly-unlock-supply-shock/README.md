# 三语优化与一致性复核报告：CARDS 月度解锁：每月 6.6% 流通量的固定供给冲击

- **发布日期**：`2026-12-21`
- **分类**：`thoughts`（思考类，不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`cards-monthly-unlock-fixed-supply-shock`
- **三语文件**：
  - `zh-CN`：[cards-monthly-unlock-fixed-supply-shock.mdx](../../../content/blog/2026/thoughts/cards-monthly-unlock-fixed-supply-shock.mdx)
  - `en`：[cards-monthly-unlock-fixed-supply-shock-en.mdx](../../../content/blog/2026/thoughts/cards-monthly-unlock-fixed-supply-shock-en.mdx)
  - `ja`：[cards-monthly-unlock-fixed-supply-shock-ja.mdx](../../../content/blog/2026/thoughts/cards-monthly-unlock-fixed-supply-shock-ja.mdx)
- **留存基线与对比产物**：
  - 原稿/初稿基线：[baseline.zh-CN.md](baseline.zh-CN.md) · [baseline.en.md](baseline.en.md) · [baseline.ja.md](baseline.ja.md)
  - 逐行差异：[comparison.zh-CN.diff](comparison.zh-CN.diff) · [comparison.en.diff](comparison.en.diff) · [comparison.ja.diff](comparison.ja.diff)
  - 语气与语义检测：[tone-before.json](tone-before.json) → [tone-after.json](tone-after.json) · [semantic-before.json](semantic-before.json) → [semantic-after.json](semantic-after.json)
  - 来源与产物核验：[source-checks.json](source-checks.json) · [static-checks.json](static-checks.json)

---

## 1. 查重、数据核验与四处窄修

- **本地查重**：通过。仓库 `2026-10-19` 既有思考（`collector-crypt-cards-tokenomics-buybacks-unlocks-value-capture.mdx`）侧重 20 亿代币初始分配、两笔集中销毁与 10.4 亿未流通存量，尚未覆盖 2026 年 9 月起月度解锁翻倍至 `5,926 万枚`（`6.61%` 流通量）、9 次历史解锁回测表、20 个 DEX 池 `$469 万` 流动性深度与 2026-12-29 至 2027-08-29 剩余 8 次 `4.70 亿枚` 的供给稀释分析。
- **外部链接与数据核验**：原稿未附外链，三语均保持 `0` 外链（不杜撰链接）。直调 DefiLlama `collector-crypt` `dailyHoldersRevenue` 公开接口实测 30 日持币人分成 `$171,015`（与原稿 `$17.1 万` 一致）；Q4 `$38.5 万` 按原稿标明的 DefiLlama「Token Buyback」口径完整保留。
- **全量算术核验与四处窄修**（详见 [source-checks.json](source-checks.json)）：
  - 验算解锁表创世 + 9 次 + 3 次累计 `6.495 亿 ≈ 6.49 亿`、剩余 8 次（扣除 `2027-06`）`7×5,926 万 + 5,491 万 = 4.697 亿 ≈ 4.70 亿`（占流通 `52.4%`、总供应 `23.8%`）、恒定市值月度稀释 `-6.20%` 与 8 次累计稀释 `-34.38%`、`1.87x` DEX 深度比、`2.2%` Q4 回购占比、43.5% 月换手及表 3 全部三列中位数（`-5.5%` / `-15.3%` / `+13.9%`），全部准确。
  - **窄修 1（表 3 跨解锁日下跌次数）**：原稿写「9 次里 7 次下跌 / 当日 7 跌」，实测表 3 `T−1→T+1` 一列 9 行中有 **8 行为负**（仅 `2026-08-29 +24.4%` 为正）。三语同步修正为 `8 次` / `8 跌`（注明仅 8 月上涨），消除表文自相矛盾。
  - **窄修 2（表 2 同行成交倍数）**：原稿单月解锁按现价 `$0.148` 计 `$878 万`、30 日均日成交 `$193 万`（当月 `$5,790 万` 的 `15.2%`）、24 小时成交 `$185 万`，实算 `$878 万 ÷ $193 万 = 4.55 天 ≈ 4.6 天`（且 `15.2% × 30 = 4.56 天`）、`$878 万 ÷ $185 万 = 4.75 倍 ≈ 4.7 倍`，窄修 `4.7 天 → 4.6 天` 与 `4.9 倍 → 4.7 倍` 使同行数据严格自洽。
  - **窄修 3（承接能力 `买方` 跨时间窗）**：原稿将 Q4 回购 `$38.5 万`（季度数）与 30 日持币人分成 `$17.1 万`（月度数）直接写为「两者相加仍不足一个月解锁的 3%」（实算 `$55.6 万 / $878 万 = 6.3%`，即使按月折算也约 `3.4%–4.1%`）。三语同步厘清为两者各自均不足对应解锁额的 `3%`（分别为 `2.2%` 与 `1.9%`），即便按月折算叠加也远不足以对冲单月 `$878 万` 新增供给，完整保留原数据与核心结论。
  - **窄修 4（结论末句措辞）**：原稿「至于代际问题——43% 的月换手…」与上下文不符，三语统一顺修为「回到筹码换手本身，43% 的月换手率意味着市场每天都在交易…」。
  - **表注标记**：表 1 脚注由 `*...*` 改为纯文本 `注：` 段落，保持零 `<em>`。

---

## 2. 中文去 AI 味前后对比（`lieflat-less-ai-tone` v2）

采用最小改动、信息守恒、结构保留原则，保留全部原始数据、直角引号 `「」`、三张表格与 X 级已否决项（2 处引导句）。

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化与说明 |
|---|---:|---:|---|
| `翻案腔` | `0.598`（1 处） | `0.0` | 清零（L90 改写为直接句式） |
| `过长前置定语` | `0.598`（1 处） | `0.0` | 清零（L82 拆开破折号长句） |
| `顿号并列≥3` | `2.992`（5 处） | `0.580`（1 处） | 下降 **80.6%**；表 1 紧凑构成改用逗号，仅保留 L33 四个月份日期枚举 |
| 其余 6 项活跃规则 | `0.0` | `0.0` | 提示语冒号 / 起手式 / 当…时 / 前置话题壳 / 句首连接词 / 拟人化喻体均保持 `0.0` |
| `空转句引列表(已否决)` | `1.197`（2 处） | `1.159`（2 处） | X 级已否决项（L69、L79 列表引导句），按规范保留 |
| `破折号`（每千字） | `4.189`（7 处） | `0.0` | 全部清零 |
| `分号`（每千字） | `5.386`（9 处） | `0.0` | 全部清零 |
| `引号`（弯引号每千字） | `4.189` | `0.0` | 必要引语统一改直角引号 `「」` |
| 语义层结论提示冒号 (`n_colon`) | `7` | `0` | 全部清零 |
| `两句同构` / `三句同构` / `mtld粗估` | `0.0` / `0.0` / `1085` | `0.0` / `0.0` / `1123` | 零同构且词汇多样性小幅提升 |

---

## 3. 独立三语复核与修订记录

独立只读研究代理（`CARDS Unlock Trilingual Auditor`）对照 `baseline.zh-CN.md`、`source-checks.json` 及三语 MDX 全文开展两轮审查：

- **首轮审校结论**：`NEEDS_FIX`（检出 **9 项阻断问题**：英文 5 项、日文 4 项，中文 0 项阻断；外加三语润色建议；四项窄修、全部数值与 `40/40/40` `<strong>` 首轮即对齐）：
  - **B1（英文 L4）**：修复摘要 `470M remaining unlocks`（易读成 4.7 亿次解锁）→ `470M tokens still set to unlock`，并将唯一残留的 ASCII `~$8.78M` 改为 `roughly $8.78M`。
  - **B2（英文 L49、L83）**：修复 `over the same quarter` / `the quarter's two unlocks` 与 12 月 29 日 Q4 第三次解锁的口径冲突 → `over the same period` / `the two Q4 unlocks to date`。
  - **B3（英文 L71）**：修正中式直译 `the most consistent cell` → `the most consistent column`。
  - **B4（英文 L81）**：消除负号与下跌名词冗余 `−45.8% 30-day slide` → `45.8% 30-day slide`。
  - **B5（英文 L90）**：修正 `eight consecutive months` 与跳过 `2027-06` 的矛盾 → `eight successive unlock cycles`。
  - **B6（日文 L18、L55、L71）**：消除交易假友 `窓` / `前後窓`（日语行情中指「跳空缺口」）→ `アンロック前後の期間` / `アンロック前後（T−1→T+1）`。
  - **B7（日文 L24、L28）**：消除直译腔 `創世アンロック` / `（創世）` → `ジェネシス・アンロック` / `（ジェネシス）`，并统一 `2.12億枚`。
  - **B8（日文 L45）**：修正股票/银行术语 `1営業日分`（加密 DEX 为 24/7 交易）→ `1日分`。
  - **B9（日文 L92）**：消除严重数量级歧义 `2桁引き上げない限り`（日语财经易读成 +10%–99%）→ `桁を2つ上げない限り`（明确表示 100 倍 / 两个数量级）。
  - **同步落地三语润色**：中文统一 L28 `Community`、去除 L35/L90 `**` 前多余空格、顺滑 L75 与 L92；英文精简标题并润色 L15/L16/L18/L43–46/L53/L92；日文补明 L4/L44 日均出来高、去除 L17/L90 `+` 号与上涨动词冗余、润色 L51/L73/L81/L84/L92。
- **二轮终审结论**：**`PASS`**（9 项阻断与全部润色均已验证，零回退；`remark-parse` 编译检查确认三语均为 `6/6/6` H2、`3/3/3` 表格、`40/40/40` `<strong>` 与 `0/0/0` 残留 `**`/`<em>`/`<del>`/`~`）。

---

## 4. 三语结构与产物校验汇总

| 检查项 | `zh-CN` | `en` | `ja` | 结论 |
|---|---:|---:|---:|---|
| 文件行数 / H2 小标题 | `92` / `6` | `92` / `6` | `92` / `6` | 完全一致 |
| 表格数 / 表格总行数（含表头） | `3` / `23` | `3` / `23` | `3` / `23` | 完全一致 |
| 外部链接数（原稿无外链） | `0` | `0` | `0` | 完全一致 |
| 解压 HTML `<strong>` / `<em>` / `<del>` / 残留 `**` | `40` / `0` / `0` / `0` | `40` / `0` / `0` / `0` | `40` / `0` / `0` / `0` | 零异常 |
| Zstd 打包块解压校验（Block 487） | `10,288 B` | `11,319 B` | `12,800 B` | 语言分组、TOC 与 HTML 完整 |
| `blog-0001.xml` sitemap & `hreflang` | 含 `zh-CN`/`en`/`ja`/`x-default` | 同左 | 同左 | 通过 |
| RSS（主源 + 分语种源）& `llms*.txt` | `rss.xml` + `rss-zh-CN.xml` + `llms*.txt` | `rss.xml` + `rss-en.xml` + `llms*.txt` | `rss.xml` + `rss-ja.xml` + `llms*.txt` | 语种隔离准确 |

### 仓库命令校验结果

- `pnpm content:check`：`PASS`（扫描 `7,635` 篇 MDX）
- `pnpm typecheck`：`PASS`（`tsc --noEmit` 零错误）
- `pnpm build`：`PASS`（增量编译 3 篇 `0.49s`，882 静态页 + `7,635` 篇 Zstd 打包与 `check-i18n.mjs` 通过）
- `pnpm test`：`PASS`（`412/412` 通过，`0` 失败）
- 未启动开发/预览服务器，未打开浏览器，未自动提交。
