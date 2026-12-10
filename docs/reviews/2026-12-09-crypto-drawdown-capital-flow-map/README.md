# 三语优化与一致性复核报告：本轮加密下跌的资金地图——谁在离场，谁在接盘

- **日期**：2026-12-09
- **分类**：`thoughts`（不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`crypto-drawdown-capital-flow-map`
- **目标文件**：
  - `zh-CN`：[crypto-drawdown-capital-flow-map.mdx](../../../content/blog/2026/thoughts/crypto-drawdown-capital-flow-map.mdx)
  - `en`：[crypto-drawdown-capital-flow-map-en.mdx](../../../content/blog/2026/thoughts/crypto-drawdown-capital-flow-map-en.mdx)
  - `ja`：[crypto-drawdown-capital-flow-map-ja.mdx](../../../content/blog/2026/thoughts/crypto-drawdown-capital-flow-map-ja.mdx)
- **留档基线与对比**：
  - 原稿/初稿基线：[baseline.zh-CN.md](./baseline.zh-CN.md) · [baseline.en.md](./baseline.en.md) · [baseline.ja.md](./baseline.ja.md)
  - 三语改前/改后对比：[comparison.zh-CN.diff](./comparison.zh-CN.diff) · [comparison.en.diff](./comparison.en.diff) · [comparison.ja.diff](./comparison.ja.diff)
  - 检测与核查记录：[tone-before.json](./tone-before.json) · [tone-after.json](./tone-after.json) · [semantic-before.json](./semantic-before.json) · [semantic-after.json](./semantic-after.json) · [source-checks.json](./source-checks.json) · [static-checks.json](./static-checks.json)

---

## 1. 事实来源、算术核验与两处口径校准

经 DefiLlama 实时稳定币 API、Glassnode 周报（*A Crisis of Faith*）、River 企业持仓统计、SoSoValue 上市公司周报、Delphi Digital 13F 数据、GameStop 财报披露及 ETF 资金流交叉核验，全文 50+ 组核心数字与算术关系均核对完毕（详见 [source-checks.json](./source-checks.json)），并在三语中同步落地 **2 处关键勘误与口径澄清**：

1. **稳定币收缩规模 10 倍换算勘误（`-1,600 亿 → -160 亿`、`USDT 800 亿 → 80 亿`）**：
   - DefiLlama 实时数据与市场报道确认，全球稳定币总供应历史峰值约为 `\$312.3B–\$314.5B`（2026 年 5 月），从未达到 `\$458.5B`；本轮收缩规模为约 **\$16B（160 亿美元）**，USDT 单窗口缩水约为 **\$8B（80 亿美元）**。原稿中 `-1,600 亿` 与 `800 亿` 属英文 `billion` 换算中文「亿」时的 10 倍笔误。
   - 处置：三语表一与表二同步修正为 `-160 亿` / `-\$16B` / `-160億ドル` 及 `USDT 减少约 80 亿` / `USDT down about \$8B` / `USDTは約80億ドル減少`，同时完整保留原稿 `约 2,985 亿美元` 的快照基准。
2. **Strategy `51.4%` 持仓占比分母澄清**：
   - 上段给出「全球上市公司合计持有 124 万 BTC」，紧接下段称 Strategy（853,000 BTC）占企业持仓 `51.4%`。按上市公司口径计算为 `85.3 / 124 ≈ 68.8%`，而 River 口径的 `51.4%` 分母为**全部企业持仓（含未上市企业，合计约 165.9 万 BTC）**。
   - 处置：在不改动任何原始数值的前提下，三语同步补充限定 `全部企业持仓（含未上市企业）` / `all corporate Bitcoin holdings (public and private)` / `企業保有全体（非上場企業を含む）`，消除表面算术矛盾。
3. **外链与算术复算**：
   - 唯一外链 `https://www.techflowpost.com/en-US/article/36051/glassnode-glassnode-164` 已被搜索引擎收录且文中 Glassnode 数据均已交叉佐证；直接 `curl` 触发 Cloudflare 人机验证（HTTP 403），按规范原样保留链接。
   - 核心算术全数通过：BTC 高点回撤 `(48,406 - 124,740)/124,740 = -61.2%`（`-61%`）；合约未平仓 `(367 - 527)/527 = -30.4%`（`约 30%`）；Strategy 浮亏 `(75,409 - 48,406) × 853,000 ≈ \$23.03B`（`约 230 亿美元`）；5 年以上老币 `40.1 万 - 34.5 万 = 5.6 万`、`4.1 / 40.1 = 10.2%`（`十分之一`）；12 月 7–8 日 ETF 净流入 `2.14 + 4.18 = 6.32 亿美元`；GameStop `\$328.7M / 3,858 BTC ≈ \$85,200`（`3.29 亿`）。

---

## 2. 中文表达优化与复测结果

依据 `lieflat-less-ai-tone` v2 最小改动、信息守恒、结构保留与 X 级永不改原则，消除 1 处翻案腔、全部 8 处语义层「结论提示」冒号、全部 10 处高频破折号与正文 11 处过密顿号枚举，压缩正文长句分号，同时严格保留 X 级项与表格清单。

| 指标 | 改前 (`tone-before.json`) | 改后 (`tone-after.json`) | 说明 |
|---|---:|---:|---|
| 翻案腔（次/千字） | 1（0.381） | **0（0.0）** | 正面落点并保留「并非机构全面撤离」边界 |
| 其余 7 项核心检测指标 | 0.0 | **0.0** | 提示语冒号、起手式、翻译腔等全零 |
| 顿号并列≥3（次/千字） | 14（5.331） | **3（1.125）** | 正文散文清零；仅保留 3 处表格清单枚举（表二 L37、表三 L68） |
| 破折号（次/千字） | 3.808 | **0.0** | 原 >2.0 优先处理线，全部改用逗号/句号/括号 |
| 分号（次/千字） | 11.424 | **6.749** | 降幅 41%；正文散文长分号全部拆清，仅留表格单元格内分号 |
| 语义层结论提示冒号 | 8（9 候选中 1 处为 `09:00 UTC`） | **0（仅留 `09:00 UTC`）** | 消除全部 8 处结论提示冒号 |
| X 级已否决项 | `这说明` 1 处 + 空转引列表 2 处 | **原样保留** | 严格遵守配对复测推翻项不误改原则 |
| 句长 CV / 段数 / 小标题数 | 0.544 / 20 / 8 | **0.478 / 20 / 8** | 结构纹丝不动，未制造机械参差 |

---

## 3. 独立三语复核与修订闭环

独立 `research` 子代理逐行对照 `baseline.zh-CN.md`、`source-checks.json` 与三语 MDX，全量核查 50+ 组数值与单位换算、12 个主体归因、日文密码学术语（`暗号アルゴリズム` / `楕円曲線鍵` / `公開鍵`，0 处 `暗号資産` 假友误译）与 CommonMark 粗体解析：

- **首轮检出并修复的 3 项阻断问题（均位于英文稿）**：
  1. **涨跌动词与负号双重冗余（`en` L79）**：`dropped **-61.6%** week over week` 修正为 `was **-61.6%** week over week`。
  2. **比较边界与量级偏移（`en` L54 & L77）**：`over 5 years`（严格 `>`）修正为 `5+ years`（对齐 `5 年以上` / `5年以上`）；`$10M+ in ETH` 修正为 `$10M-scale ETH`（去除未主张的严格下限 `+`，对齐 `千万美元 ETH` / `1,000万ドル規模のETH`）。
  3. **ASCII `~` 删除线风险及语义精度（`en` 16 处）**：全量替换为 `about`，并将 L70 `slowed to ~8K` 改为 `slowed to the 8K range`（准确对应 `8 千级` / `8千枚台`），实现三语 `asciiTilde = 0`。
- **同步落地的 6 项细节润色**：
  1. `zh-CN` L14：恢复原稿转折词 `但买盘正在减速`（对齐 `en` `however` 与 `ja` `ただし`）。
  2. `en` L79：`guarantees marginal buying` → `means marginal buying`（避免强于中文「决定了」）。
  3. `en` L105 & `ja` L105：将中文交易术语直译 `right-side confirmation` / `右側の確認` 改为地道表达 `trend-reversal confirmation` / `反転確認（底打ち後の上昇確認）`。
  4. `ja` L34：`年末最大の不確実性視され` → `年末最大の不確実性要因と見なされており`。
  5. `ja` L76：`キムチプレミアムは **5%** 近辺` → `**5%** 近く`（对齐「近 5%」自下方逼近方向）。
  6. `ja` L79：`一部にとどまった` → `ごく一部にとどまった`（对齐「只拿一小部分」）。
- **二轮复核终审结果**：**`PASS`**（零阻断问题、零回退）。

### 三语 AST 一致性校验（`scripts/lib/content/markdown.mjs`）

| 语种 | 二级标题 | 表格（行列） | 段落数 | 有序列表项 | 外链 | `<strong>` | `<em>` | `<del>` | 未解析 `**` | ASCII `~` |
|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `zh-CN` | 7 | 3（`8×3`, `10×4`, `13×4`） | 19 | 5 | 1 | 81 | 0 | 0 | 0 | 0 |
| `en` | 7 | 3（`8×3`, `10×4`, `13×4`） | 19 | 5 | 1 | 81 | 0 | 0 | 0 | 0 |
| `ja` | 7 | 3（`8×3`, `10×4`, `13×4`） | 19 | 5 | 1 | 81 | 0 | 0 | 0 | 0 |

---

## 4. 构建、测试与只读产物校验

- `pnpm content:check`：通过，扫描 **7,608** 篇 MDX（含本次新增 3 篇）。
- `pnpm typecheck`（`tsc --noEmit`）：通过，0 错误。
- `pnpm build`（含 `content:prepare`、`next build`、`check-i18n`）：通过。本次增量编译仅编译新增 **3** 篇（复用 `476` 块、仅压缩 `1` 新尾块，耗时 `0.49s`），`2,230/3,142` 组三语文章分组、`882` 静态页及 `7,608` 篇 Zstd 打包与 308 映射校验全通。
- `pnpm test`：**407 / 407** 单元测试全部通过。
- 只读产物校验（[static-checks.json](./static-checks.json)）：
  - `.generated/content-pack.zst`（块 `476`）成功解压三语正文（`zh-CN` 14.7 KB / `en` 15.9 KB / `ja` 19.4 KB），均含 3 张 `<table>`、81 个 `<strong>`、7 个 TOC 项、0 个 `<del>` 与 0 处未解析 `**`。
  - `.generated/legacy-redirects.json.gz` 正确映射三语旧链；`public/data/blog-list.json`（7,608 条）、`public/sitemaps/blog-0001.xml`、`public/rss.xml` / `rss-zh-CN.xml` / `rss-en.xml` / `rss-ja.xml`、`public/llms.txt` 与 `public/llms-full.txt` 均已收录三语新篇。
  - 遵守内容交付规范：未启动开发/预览服务器，未打开浏览器，未自动执行 `git commit`。
