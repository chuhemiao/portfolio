# 三语优化与一致性复核报告：WabiSabi CoinJoin 深度研究——任意金额混币、单一协调者与 2026 年洗钱冲击

- **日期**：2026-12-10
- **分类**：`thoughts`（不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`wabisabi-coinjoin-single-coordinator-2026-laundering-shock`
- **目标文件**：
  - `zh-CN`：[wabisabi-coinjoin-single-coordinator-2026-laundering-shock.mdx](../../../content/blog/2026/thoughts/wabisabi-coinjoin-single-coordinator-2026-laundering-shock.mdx)
  - `en`：[wabisabi-coinjoin-single-coordinator-2026-laundering-shock-en.mdx](../../../content/blog/2026/thoughts/wabisabi-coinjoin-single-coordinator-2026-laundering-shock-en.mdx)
  - `ja`：[wabisabi-coinjoin-single-coordinator-2026-laundering-shock-ja.mdx](../../../content/blog/2026/thoughts/wabisabi-coinjoin-single-coordinator-2026-laundering-shock-ja.mdx)
- **留档基线与对比**：
  - 原稿/初稿基线：[baseline.zh-CN.md](./baseline.zh-CN.md) · [baseline.en.md](./baseline.en.md) · [baseline.ja.md](./baseline.ja.md)
  - 三语改前/改后对比：[comparison.zh-CN.diff](./comparison.zh-CN.diff) · [comparison.en.diff](./comparison.en.diff) · [comparison.ja.diff](./comparison.ja.diff)
  - 检测与核查记录：[tone-before.json](./tone-before.json) · [tone-after.json](./tone-after.json) · [semantic-before.json](./semantic-before.json) · [semantic-after.json](./semantic-after.json) · [source-checks.json](./source-checks.json) · [static-checks.json](./static-checks.json)

---

## 1. 外部链接、事实核验与两处版式校准

全部 **11 条去重外链**（正文 13 处引用）均已实测核查（详见 [source-checks.json](./source-checks.json)）：**10 条直接返回 HTTP 200**（IACR WabiSabi 论文、Wasabi CoinJoin 与 FAQ 文档、NoBSBitcoin、Wabisator、Kruw、WalletWasabi v2.8.5 GitHub Release、Arkham X 帖、FinCEN 2026-10-05 公告、DOJ SDNY Samourai 宣判稿），仅 `nopara73.medium.com` 触发 Medium 非浏览器反爬 403，原链真实有效予以保留。

核心事件与算术全部交叉佐证通过：
- **事件核验**：FinCEN 2026-10-05 撤销两项拟议规则（2020-12 无托管钱包与 2023-10 Section 311 CVC 混币规则）；DOJ SDNY 2025 年 11 月判处 Samourai 创始人 Keonne Rodriguez 5 年、William Lonergan Hill 4 年；2025 年 6 月美国特勤局警报将 Kruw.io 与 Lazarus / Bybit 资金关联；2026-10-29 Binance 约 `\$6.4B` 被盗（含 `18,270 BTC` 及多链资产经 THORChain 跨链兑换）；WalletWasabi v2.8.5 移除 BIP78 PayJoin。
- **算术全数通过**：Kruw 24h 份额 `1,573.84 / 1,575.09 = 99.92%`、其余三家合计 `1.25 BTC`（`< 1.3 BTC`）；11 月 1 日以来 `84,393 / 39.38d = 2,143 BTC/日`（长期均值 `870.39` 的 `2.46× ≈ 2.5 倍`）；中位虚拟大小 `17,683 / 144,000,000 = 0.0123%`（`约 0.01%` 日区块空间）；5 日协调者剩余 `0.0627 BTC × \$47,531 ≈ \$2,980`（`约 \$3,000`）、抽成 `0.081 bp`；矿工费 `0.1294 BTC ≈ \$6,151`（协调者 2.06 倍）；剔除 `73.4%` remix 后新增输入 `(7,722.8 / 5.094) × 26.6% = 403.3 BTC/日`（`约 \$19.2M/日`）；`6,330 / 84,393 = 7.50%`、占新增输入 `6,330 / 22,448.5 = 28.2%`（`接近三成`）；Arkham `9,041.54 + 4,850.5 = 13,892.04 BTC`（`约 \$660M`）。

三语同步落地的 **2 处结构与版式校准**（不引入任何未经材料支持的新数据）：
1. **替换不可渲染 `<chart item_id="wabisabi_daily_volume"></chart>`**：以 8 行 Markdown 摘要表替代，仅使用前段已给出的 Wabisator 实测数字（历史日均 `870.39`、11 月 1 日以来日均 `2,143`、11 月 23 日纪录 `5,292.9` 及 12 月 5–9 日逐日成交量 `954 / 917 / 1,254 / 2,247 / 1,919 BTC`）。
2. **校正时间表倒序（表 5）**：原稿将 `2025 年底`（Samourai 宣判）排在 `2025-06`（美国特勤局 Kruw.io 警报）之前；按时间正序重排为 `2025-06` 在前、`2025-11`（DOJ 宣判月份）在后。

---

## 2. 中文表达优化与复测结果

依据 `lieflat-less-ai-tone` v2 最小改动、信息守恒、结构保留与 X 级永不改原则，清除全部 8 处翻案腔、3 处脚本提示语冒号、11 处语义层结论提示冒号与 4 处破折号，压缩正文长句分号并打散正文过密顿号，同时保留 2 处表格短语枚举、1 处币种专名枚举及全部 X 级已否决项。

| 指标 | 改前 (`tone-before.json`) | 改后 (`tone-after.json`) | 说明 |
|---|---:|---:|---|
| 翻案腔（次/千字） | 8（1.990） | **0（0.0）** | 全部改为先正面落点再给限定边界 |
| 提示语冒号（次/千字） | 3（0.746） | **0（0.0）** | 消除「问题：」「具体：」 |
| 其余 6 项核心检测指标 | 0.0 | **0.0** | 过长前置定语、翻译腔、起手式等全零 |
| 顿号并列≥3（次/千字） | 10（2.487） | **3（0.728）** | 仅留 2 处表格单元清单 + `ETH、XRP、SOL` 专名 |
| 破折号（次/千字） | 0.995 | **0.0** | 全部安全转为逗号或句号 |
| 分号（次/千字） | 8.456 | **2.425** | 降幅 71%，长句拆清 |
| 语义层结论提示冒号 | 11（12 候选中 1 处为 `06:43`） | **0（仅留 `06:43`）** | 全部结论提示冒号归零 |
| X 级已否决项 | `这说明`/`这意味着` 3 处 + 引列表 6 处 | **原样保留** | 严格不误改 X 级规则项 |
| 句长 CV / 段数 / 小标题数 | 0.630 / 34 / 8 | **0.608 / 33 / 8** | 结构保持一致（减少 1 段为空 `<chart>` 行） |

---

## 3. 独立三语复核与修订闭环

独立 `research` 子代理逐行对照 `baseline.zh-CN.md`、`source-checks.json` 与三语 MDX，核查全部 100+ 项数值/边界、13 处外链、日文密码学/比特币/法律术语（`暗号学` / `暗号技術` / `KVAC匿名認証情報` / `準同型金額コミットメント` / `標準アウトプット匿名セット` / `金額の部分集合和` / `無登録送金業`，0 处 `暗号資産` 假友误译）与 CommonMark 渲染：

- **首轮检出并修复的 2 项阻断问题（均在英文稿）**：
  1. **资金流向反转（`en` L159）**：`exchange on-ramps` 在英文加密语境专指法币入金，与原稿 `交易所入金`（混币后 BTC 充币至交易所）方向相反；修正为 `exchange deposit rails`。
  2. **费率上限方向缺失（`en` L36）**：`Default bounds sit at 50 sat/vB and a minimum of 21 inputs` 未指明 `50 sat/vB` 为上限；修正为 `Defaults cap fees at 50 sat/vB with a minimum of 21 inputs`。
- **同步落地的 11 项三语细节润色**：
  1. `en` L51：修正 `, forcing` 因果挂靠为转折句 `but CoinJoin liquidity was forced onto community coordinators`。
  2. `en` L135 / L145 / L151：去掉 `on paper` 额外评论色彩（改为 `Rule-level compliance headwind turns to tailwind`）、还原 `single-point risk` 与 `It cannot stand as a sustainable business; it operates as a public good...`。
  3. `zh-CN` L26：`而不会让链上分析失效` → `而非让链上分析失效`，更贴合原稿与英/日文对比。
  4. 三语表 3 L73：将 `11 月前均值 / pre-Nov avg / 11月前平均超` 统一校准为 `11 月前水平 / pre-Nov levels / 11月以前の水準超`，严格对齐正文 L62。
  5. `ja` L19 / L151：将对 ZachXBT 指控的 `指摘した` / `指摘される` 改为中性的 `主張した` / `名指しされている`，并强化 L151 否定判断 `持続可能なビジネスにはならず`。
  6. `ja` L149 / L95 / L143 / L161：`可能性が高い` → `かもしれない`（对齐 `可能` / `might`），统一 `1 BTC=$47,531換算`，并在 L161 `支え、` 补顿号。
  7. `source-checks.json` L25：将描述中的 `7-row` 修正为 `8-row`。
- **二轮复核终审结果**：**`PASS`**（零阻断问题、零回退）。

### 三语 AST 一致性校验（`scripts/lib/content/markdown.mjs`）

| 语种 | 二级标题 | 表格（行列） | 段落数 | 列表项 | 外链（去重） | `<strong>` | `<em>` | `<del>` | 未解析 `**` | ASCII `~` |
|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `zh-CN` | 7 | 6（`7×4`, `5×5`, `9×3`, `8×3`, `10×3`, `4×3`） | 32 | 13 | 13（11） | 96 | 0 | 0 | 0 | 0 |
| `en` | 7 | 6（`7×4`, `5×5`, `9×3`, `8×3`, `10×3`, `4×3`） | 32 | 13 | 13（11） | 96 | 0 | 0 | 0 | 0 |
| `ja` | 7 | 6（`7×4`, `5×5`, `9×3`, `8×3`, `10×3`, `4×3`） | 32 | 13 | 13（11） | 96 | 0 | 0 | 0 | 0 |

---

## 4. 构建、测试与只读产物校验

- `pnpm content:check`：通过，扫描 **7,611** 篇 MDX（含本次新增 3 篇）。
- `pnpm typecheck`（`tsc --noEmit`）：通过，0 错误。
- `pnpm build`（含 `content:prepare`、`next build`、`check-i18n`）：通过。本次增量编译仅编译新增 **3** 篇（复用 `477` 块、压缩 `1` 新块，耗时 **`0.54s`**），三语文章分组 `2,231/3,143`、`882` 静态页及 `7,611` 篇 Zstd 打包与 308 映射全通。
- `pnpm test`：**407 / 407** 单元测试全部通过。
- 只读产物校验（[static-checks.json](./static-checks.json)）：
  - `.generated/content-pack.zst`（块 `477`）成功解压三语正文（`zh-CN` 23.3 KB / `en` 25.7 KB / `ja` 30.7 KB），均含 6 张 `<table>`、96 个 `<strong>`、7 个 TOC 项、0 个 `<del>` 与 0 处未解析 `**`。
  - `.generated/legacy-redirects.json.gz` 正确映射三语旧链；`public/data/blog-list.json`（7,611 条）、`public/sitemaps/blog-0001.xml`、`public/rss.xml` / `rss-zh-CN.xml` / `rss-en.xml` / `rss-ja.xml`、`public/llms.txt` 与 `public/llms-full.txt` 均已收录三语新篇。
  - 遵守内容交付规范：未启动开发/预览服务器，未打开浏览器，未自动执行 `git commit`。
