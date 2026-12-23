# 三语优化与一致性复核报告：Zcash（$ZEC）：推文放大的定位重估，还是分发与披露的真实进展

- **发布日期**：`2026-12-23`
- **分类**：`thoughts`（思考类，不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`zcash-zec-tweet-rerating-vs-distribution-disclosure`
- **三语文件**：
  - `zh-CN`：[zcash-zec-tweet-rerating-vs-distribution-disclosure.mdx](../../../content/blog/2026/thoughts/zcash-zec-tweet-rerating-vs-distribution-disclosure.mdx)
  - `en`：[zcash-zec-tweet-rerating-vs-distribution-disclosure-en.mdx](../../../content/blog/2026/thoughts/zcash-zec-tweet-rerating-vs-distribution-disclosure-en.mdx)
  - `ja`：[zcash-zec-tweet-rerating-vs-distribution-disclosure-ja.mdx](../../../content/blog/2026/thoughts/zcash-zec-tweet-rerating-vs-distribution-disclosure-ja.mdx)
- **留存基线与对比产物**：
  - 原稿/初稿基线：[baseline.zh-CN.md](baseline.zh-CN.md) · [baseline.en.md](baseline.en.md) · [baseline.ja.md](baseline.ja.md)
  - 逐行差异：[comparison.zh-CN.diff](comparison.zh-CN.diff) · [comparison.en.diff](comparison.en.diff) · [comparison.ja.diff](comparison.ja.diff)
  - 语气与语义检测：[tone-before.json](tone-before.json) → [tone-after.json](tone-after.json) · [semantic-before.json](semantic-before.json) → [semantic-after.json](semantic-after.json)
  - 来源与产物核验：[source-checks.json](source-checks.json) · [static-checks.json](static-checks.json)

---

## 1. 查重、外链核验与精确窄修

- **本地查重**：通过。既有思考仅在多链抗量子对比中简短提及 Zcash，尚无文章覆盖 12 月 22 日 Anthropic 222 条 Claude 密码学笔记传播尖峰、NU8 Bonsai 抗量子透明地址、AtlasZEC / ZecStats 屏蔽池实测、ZCSH ETF、Cypherpunk 企业金库与选择性披露（ZIP 316 / 231 / 311）现状。
- **外部链接实测（10 条去重 / 10 处引用，100% HTTP 200）**：
  - 全部 10 条外链直连返回 HTTP 200：PANews、Surf Pulse、The Block（核实 `2.64 ZEC` 迁入抗量子透明地址与 2027 年 1 月 Ironwood 屏蔽升级目标）、AtlasZEC（实时节点确认 Ironwood `4.41M` / Sapling `245.4k` / Orchard `234.2k` / Sprout `12.2k` 与 24 小时净流出）、ZecStats（确认约 `11,241–11,259 tx/24h`、`3.3 tx/block`）、ChainCatcher、TechFlow、SEC EDGAR Cypherpunk Q3 公告（合规 `User-Agent` 直连核实 `341,858.75 ZEC (2.01%)`、`~13.1%` 算力与 `$104.33/ZEC` 现金挖矿成本）、ZecHub / Proof Street、Coinness。
- **全量 8 组算术核验、四处窄修与不可渲染标记替换**（详见 [source-checks.json](source-checks.json)）：
  - 验算浏览量 `1,029 / 153 = 6.73x (6.7x)`、空头爆仓占比 `2,872 / (1,555 + 2,872) = 64.9%`、OI/市值 `15.2% (约 15%)`、9 月高点回撤 `−56.96% (约 57%)`、Ironwood 占比 `89.91% (90.0%)`、ZCSH AUM 较高点回撤 `−50.2%`、SHRINCS 吞吐降幅 `−93.2% (−93%)` 及每块交易数 `3.29 (3.3)`，全部准确。
  - **窄修 1（11 月 1 日回撤口径与措辞）**：原稿写「距 11 月 1 日的 $1,244.7 本月仍跌 42.9%」与结论「净值在推文前已经下跌 43%」。实算 `(711.5 − 1244.7) / 1244.7 = −42.84%` 且 11 月 1 日非 12 月（「本月」）；三语统一窄修为 `较 11 月 1 日的 $1,244.7 仍跌 42.8%`，结论统一用 `价格` 替代 `净值` 并与当前收盘回撤时态对齐。
  - **窄修 2（ETF 规模 vs 日度流量消歧）**：原稿第二部分写「ZEC 现货 ETF 的规模仍处于百万美元级」，与第三部分 ZCSH 净资产 `$3.77 亿` 冲突、且结论第 3 条本就写「ETF 的百万美元级流量」；三语统一厘清为 `日度流量仍处于百万美元级`（`single-digit-million daily flows` / `数百万ドル規模の日次フロー`）。
  - **窄修 3（错字与缺损英文词校正）**：修正结论引导句 `对现 → 兑现` 与第 3 条混入的错词 `Amnesty 到 issuer 的通道 → 托管与发行人之间的合规通道`；表 2 第 3 行统一对齐为 `较高点 −50%` 并去除 `en`/`ja` 误窄化的 `spot`/`現物`。
  - **窄修 4（统一客观语态）**：数据范围与缺口段去除第一人称 `我`（`仅通过媒体转述和引文核对`）。
  - **不可渲染标记替换**：将原稿 `<chart item_id="zec_price_mindshare"></chart>` 替换为严格取自原稿实数的 5 行价格与 X 日浏览量对照表（11-01、11-10、12-17、推文前基准、12-22 至 12-23，零杜撰、零残留 `<chart>` 标签）。

---

## 2. 中文去 AI 味前后对比（`lieflat-less-ai-tone` v2）

采用最小改动、信息守恒、结构保留原则，保留全部原始数据、备案号 `FINCEN-2026-0101-0050`、全部 ZIP 编号、区块高度、直角引号 `「」` 与两张表格。

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化与说明 |
|---|---:|---:|---|
| `提示语冒号` | `0.600`（2 处） | `0.0` | 全部清零 |
| `过长前置定语` | `0.900`（3 处） | `0.0` | 全部清零 |
| `顿号并列≥3` | `3.300`（11 处） | `0.869`（3 处） | 下降 **73.7%**；仅保留 L3 四个高信心账号名、L59 链上视图键四项属性与 L69 12 月四项交付专名枚举 |
| 其余 6 项活跃规则 | `0.0` | `0.0` | 翻案腔 / 起手式 / 当…时 / 前置话题壳 / 句首连接词 / 拟人化喻体均保持 `0.0` |
| `破折号`（每千字） | `3.300`（11 处） | `0.0` | 全部清零（仅保留表格空值 `—`） |
| `分号`（每千字） | `6.301`（21 处） | `0.0` | 全部清零 |
| `引号`（弯引号每千字） | `9.601`（32 处） | `0.0` | 全部统一为直角引号 `「」` |
| 语义层结论提示冒号 (`n_colon`) | `14`（含 2 处时间戳与 1 处列表引导） | `3`（2 处 UTC 时间戳误报 + 1 处编号列表引导） | 正文结论/解释性冒号 `11 → 0` 全部清零 |
| `两句同构` / `三句同构` / `mtld粗估` | `0.0` / `0.0` / `2420` | `0.0` / `0.0` / `2503` | 零同构且词汇多样性提升 |

---

## 3. 独立三语复核与修订记录

独立只读研究代理（`Zcash Trilingual Auditor`）对照 `baseline.zh-CN.md`、`source-checks.json` 及三语 MDX 全文开展两轮审查：

- **首轮审校结论**：`NEEDS_FIX`（检出 **21 项阻断问题**：中文 2 项、英文 9 项、日文 10 项，含三语共享的表 2 L60；外加三语润色建议；88 组数值、10 条外链与 `86/86/86` `<strong>` 首轮即通过）：
  - **中文（2 项）**：L32 修复 `仍有 **约 57%**` 多余空格 → `仍有约 **57%**`；L60 表 2 第 3 行统一为 `较高点 −50%`。
  - **英文（9 项）**：L4 重写摘要消除 `weighing ... against` 逻辑倒置；L24 消除符号冗余 `surged **1,677%**`；L44/L86 修正方向预设与窄化（`flows into ... low millions → daily ZEC spot ETF flows remain in the single-digit millions`）；L52 修正主语错挂（`market cap processing → network processing`）；L60 去除未声明的 `spot` 窄化；L80 替换生造词 `"net outflowing" → "in net outflows"`；L82 修正重叠时间跨度 `between January and Q1 2027 → from January through Q1 2027`；L88 修正时态导致的回撤错位（`was already down → is still down`）；L90 消除悬垂动名词（`rather than direct inspection of each note`）。
  - **日文（10 项）**：L14 消除无据窄化 `公式関連の → ZEC関連の`；L16 消除中式直译 `検証窓 → 検証機会`；L24 修正 `転載した → リポストした` 与 `**1,677%** 急増し`；L37/L42 消除生物学术语直译 `生態系計画 → 規模のエコシステム計画`；L52/L84 统一数量单位 `−34.2k ZEC → −3.42万ZEC`；L60 去除 `現物` 窄化；L72 修正事实限定漂移 `認める反応はまだない → ツール活用に対する応答はまだない`；L74 修正范围窄化 `異常資金流出 → 異常な資金移動`；L88 修正时态错位 `下げていた → 下回ったままだ`；L90 补全复合句谓语 `用いており、`。
  - **同步落地三语润色**：三语对齐表 1 第 4 行标签（`推文前基准（12-22 前）` / `Pre-tweet baseline (before Dec 22)` / `投稿前の基準（12-22前）`）；中文润色 L80/L85；英文统一大写 `K` 并润色 L14/L22/L26/L44；日文润色 L22/L32/L52（`封鎖済み → 閉鎖済み`）/L54（`ハッシュレート`）/L72/L80（`トレジャリー積み増し`）。
- **二轮终审结论**：**`PASS`**（21 项阻断与全部润色均核验通过，零回退；生产编译器确认三语均为 `6/6/6` H2、`2/2/2` 表格、`86/86/86` `<strong>`、`1/1/1` `<code>`、`10/10/10` 外链与 `0/0/0` `<em>`/`<del>`/残留 `**`/`~`/`<chart>`）。

---

## 4. 三语结构与产物校验汇总

| 检查项 | `zh-CN` | `en` | `ja` | 结论 |
|---|---:|---:|---:|---|
| 文件行数 / H2 小标题 | `90` / `6` | `90` / `6` | `90` / `6` | 完全一致 |
| 表格数 / 表格总行数（含表头） | `2` / `12` | `2` / `12` | `2` / `12` | 完全一致 |
| 外部链接数（10 去重 / 10 引用） | `10` | `10` | `10` | 顺序与 URL 逐字节一致 |
| 解压 HTML `<strong>` / `<code>` / `<em>` / `<del>` / 残留 `**` | `86` / `1` / `0` / `0` / `0` | `86` / `1` / `0` / `0` / `0` | `86` / `1` / `0` / `0` / `0` | 零异常 |
| Zstd 打包块解压校验（Block 489） | `18,796 B`（HTML `17,803 B`） | `19,584 B`（HTML `18,545 B`） | `22,871 B`（HTML `21,702 B`） | 语言分组、TOC 与 HTML 完整 |
| `blog-0001.xml` sitemap & `hreflang` | 含 `zh-CN`/`en`/`ja`/`x-default` | 同左 | 同左 | 通过 |
| RSS（主源 + 分语种源）& `llms*.txt` | `rss.xml` + `rss-zh-CN.xml` + `llms*.txt` | `rss.xml` + `rss-en.xml` + `llms*.txt` | `rss.xml` + `rss-ja.xml` + `llms*.txt` | 语种隔离准确 |

### 仓库命令校验结果

- `pnpm content:check`：`PASS`（扫描 `7,644` 篇 MDX）
- `pnpm typecheck`：`PASS`（`tsc --noEmit` 零错误）
- `pnpm build`：`PASS`（增量编译本轮 6 篇 `0.52s`，887 静态页 + `7,644` 篇 Zstd 打包与 `check-i18n.mjs` 通过）
- `pnpm test`：`PASS`（`414/414` 通过，`0` 失败）
- 未启动开发/预览服务器，未打开浏览器，未自动提交。
