# 三语优化与一致性复核报告：P-256 与 Q-Day — 一次未公开的经典攻击，如何重估整个加密世界

- **日期**：2026-12-06
- **分类**：`thoughts`（不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`p256-qday-undisclosed-classical-attack-crypto-repricing`
- **成稿文件**：
  - `zh-CN`：[p256-qday-undisclosed-classical-attack-crypto-repricing.mdx](../../../content/blog/2026/thoughts/p256-qday-undisclosed-classical-attack-crypto-repricing.mdx)
  - `en`：[p256-qday-undisclosed-classical-attack-crypto-repricing-en.mdx](../../../content/blog/2026/thoughts/p256-qday-undisclosed-classical-attack-crypto-repricing-en.mdx)
  - `ja`：[p256-qday-undisclosed-classical-attack-crypto-repricing-ja.mdx](../../../content/blog/2026/thoughts/p256-qday-undisclosed-classical-attack-crypto-repricing-ja.mdx)
- **配图资产**：[p256-qday-pq-dispersion.jpg](../../../public/thoughts/p256-qday-pq-dispersion.jpg)（替换原稿 `<chart item_id="pq_dispersion"></chart>` 占位，并已通过 `pnpm images:tone` 注册至 `src/data/article-image-tone.json` 浅色图列表，静态 HTML 输出 `data-tone="light"`）
- **基线与留痕**：[baseline.zh-CN.md](./baseline.zh-CN.md)（SHA-256 `27f999abfb6588da01f2d2202cecead624a0372be58c289b02ad2b46047b6a00`）、[baseline.en.md](./baseline.en.md)、[baseline.ja.md](./baseline.ja.md)、[source-checks.json](./source-checks.json)、[tone-before.json](./tone-before.json)、[tone-after.json](./tone-after.json)、[semantic-before.json](./semantic-before.json)、[semantic-after.json](./semantic-after.json)、[comparison.zh-CN.diff](./comparison.zh-CN.diff)、[comparison.en.diff](./comparison.en.diff)、[comparison.ja.diff](./comparison.ja.diff)、[static-checks.json](./static-checks.json)

---

## 1. 事实与算术核验（4 项窄校准）

17 条外部来源中 16 条直接返回 `HTTP 200`（NSA 4662430 受 Akamai WAF 返回 `403`，已通过搜索与同期公告复核）。核验并窄校准了 3 项事实/算术偏差及 1 项 GFM 语法隐患：

| 校准项 | 原稿表述 | 核实依据 | 三语统一窄修 |
|---|---|---|---|
| Chrome P-256 迁移窗口 | “浏览器厂商却在 100 天内给出一条 15 个月的硬截止日” | Chrome Root Program 于 2026 年 12 月初宣布 2027 年 3 月 15 日弃用 P-256 CA 密钥，实际迁移窗口仅约 **101 天（约三个半月）**，并非 15 个月 | 统一改为“在几天内给出一条仅剩约 100 天（2027 年 3 月 15 日）的硬截止日” |
| `2^64` 按 `10^16` 次/秒算术 | “2^64 约 5 小时，2^85 约 123 年，2^128 约 10^15 年” | `2^64 / 10^16 = 1,844.67 秒 ≈ 30.7 分钟（约 0.5 小时）`，原稿“5 小时”偏大 10 倍（`10^15`/秒口径），而 `2^85`（122.6 年）与 `2^128`（`1.08×10^15` 年）均按 `10^16`/秒计算 | 改为 `2^64 约 31 分钟（约 0.5 小时）`，保留作者关于个人估算的限定说明 |
| 抗量子小币市值下限 | 表 2 列出 `\$CELL` 市值 `\$3.5M` 至 `\$ALGO` `\$1,112.3M`，但判断三写成“3,500 万到 10 亿美元” | `\$3.5M` 为 **350 万美元**（非 3,500 万美元），上限 `\$1,112.3M` 约 **11 亿美元** | 统一对齐为“350 万到 11 亿美元” / `\$3.5M–\$1.1B` / `350万〜11億ドル` |
| 表 1 波浪号 GFM 删除线 | 表 1 同行成对出现 `~2^256`、`~2^128` | `remark-gfm` 会将同行成对 ASCII `~` 误解析为 `<del>` 删除线 | 全文清零 ASCII `~`，改为 `约 ` / `approx. ` / `約` |

其余核心事实均经复核保留原口径：Anthropic 格论文 `10^31,131` 维、Filippo Valsorda 对 256 位素子群阶的排除法解读、HAWK-256 `2^64→2^38`（削减 26 比特）、Sandia/Quantinuum/NVIDIA 8 个逻辑量子比特、ChainQuery 区块 `978,029` 的 `7,223,596 BTC`（35.9%）、Bitcoin Core 九位开发者 12 月 4 日联合声明与 BIP-360/361、Yale/NYU PQSB、XRP Ledger 2027 目标、OKX Star `\$1,000 万` 承诺，以及 4 种情景主观概率判断（`20–25%` / `55–60%` / `≤5%` / `15–20%`）。

---

## 2. 中文语气检测对比（`lieflat-less-ai-tone`）

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化说明 |
|---|---:|---:|---|
| 翻案腔（次/千字） | 0.306（1 处） | **0.0**（0 处） | 改写“不是数学，而是…”模板，保留对比语义 |
| 提示语冒号（次/千字） | 0.612（2 处） | **0.0**（0 处） | 改写“一句话概括：”与“## 结论：三个判断” |
| 顿号并列 ≥ 3（次/千字） | 5.506（18 处） | **0.0**（0 处） | 保留全部算法、人物、标的与日期项，拆分长顿号串 |
| 过长前置定语（次/千字） | 0.306（1 处） | **0.0**（0 处） | 将括号内长定语改为自然条件句 |
| 破折号密度（次/千字） | 3.977（13 处） | **0.571**（2 处） | 仅保留 2 处强转折强调，其余转为句号/逗号 |
| 分号密度（次/千字） | 6.730 | **1.999** | 精简正文分号 |
| 「这意味着」/ 空转句（X） | 0.612 / 0.918 | **0.0 / 0.0** | 全部转为自然推进 |
| 词汇多样性 (`mtld粗估`) | 2,146 | **2,375** | 行文更克制，信息与判断强度完全守恒 |

语义候选项（改前 69 条 / 改后 66 条）已逐条标注；保留时间线日期、图表说明、编号判断与 90 天清单引导冒号。

---

## 3. 独立三语复核与修订记录

独立 `research` 复核员（`P-256 Q-Day Trilingual Auditor`）首轮审校给出 `FAIL`，指出 3 项涨跌动词与正负号冗余阻断项及 4 项润色建议（同时确认 13 处日文万/億/兆换算零差错、日文密码学术语零 `暗号資産` 假友误译），全部修复后复审确认 **`PASS`**（0 阻断、0 润色遗留）：

1. **中文涨跌动词与符号冗余（阻断）**：`zh-CN` L74 `跌了 -21.6%` / `跌了 -30.7%` → `这段为 -21.6%` / `这段为 -30.7%`；L91 `跌 -` / `涨 +`（6 处）→ 中性动词（`为 -42.6%` / `录得 +82.2%`）。
2. **英文涨跌动词与符号冗余（阻断）**：`en` L91 `fell -42.6%` / `surged +82.2%` → `posted -42.6%` / `recorded +82.2%`；同步将 `ja` L91 统一为 `を記録している`。
3. **4 项润色全量落地**：`ja` L14 `ペアリング適格曲線` → 标准术语 `ペアリングフレンドリー曲線`；`ja` L107 Zcash 投票时态修正为进行时 `12月8日までの緊急投票を進めており、`；`en`/`ja` L126 将“往右移一格”改为面向情景概率分布的准确表述；`zh-CN` L97 补回明确数学对比，`en`/`ja` L113 对齐粗体强调。
4. **CommonMark 粗体边界预检修复**：初稿阶段 AST 检查捕捉到 `zh-CN` `这项**“新的、有效的”**独立发现` 无法解析为 `<strong>`，已修正为 `这项“**新的、有效的**”独立发现`，三语渲染 HTML 均实现 0 处裸露 `*`。

---

## 4. 三语一致性与静态构建校验

- **结构与链接一致**：三语均为 7 个 `##` 小节、3 张数据表、1 张内嵌图表（`/thoughts/p256-qday-pq-dispersion.jpg`）、17 条去重外链完全一致、0 处 `<del>`、0 处未解析 `**`、0 处 `<chart>` 残留。
- **工程与导出校验**：`pnpm images:tone`（39 张浅色背景图已登记）、`pnpm content:check`（7,590 篇 MDX）、`tsc --noEmit`、`pnpm build`（8,472 页静态导出 + `check-i18n` 通过）、`pnpm test`（403/403 通过）。
- **静态产物核验**（[static-checks.json](./static-checks.json)）：三语 HTML 均包含 `data-tone="light"` 浅色图属性、正确 `canonical`、`hreflang`（含 `x-default`）、`thoughts` 分类索引、`sitemap`、分语种 RSS 与 `llms.txt` / `llms-full.txt` 收录。
