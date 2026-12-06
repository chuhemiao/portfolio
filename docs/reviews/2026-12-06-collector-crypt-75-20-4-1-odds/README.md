# 三语优化与一致性复核报告：Collector Crypt 的 75/20/4/1 — 赔率结构拆解

- **日期**：2026-12-06
- **分类**：`thoughts`（不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`collector-crypt-75-20-4-1-odds-structure`
- **成稿文件**：
  - `zh-CN`：[collector-crypt-75-20-4-1-odds-structure.mdx](../../../content/blog/2026/thoughts/collector-crypt-75-20-4-1-odds-structure.mdx)
  - `en`：[collector-crypt-75-20-4-1-odds-structure-en.mdx](../../../content/blog/2026/thoughts/collector-crypt-75-20-4-1-odds-structure-en.mdx)
  - `ja`：[collector-crypt-75-20-4-1-odds-structure-ja.mdx](../../../content/blog/2026/thoughts/collector-crypt-75-20-4-1-odds-structure-ja.mdx)
- **基线与留痕**：[baseline.zh-CN.md](./baseline.zh-CN.md)（SHA-256 `58ff2b0d5437802e4118750d010e7b1a30c7830c5ea80c4c5c71cb14006e55e7`）、[baseline.en.md](./baseline.en.md)、[baseline.ja.md](./baseline.ja.md)、[source-checks.json](./source-checks.json)、[tone-before.json](./tone-before.json)、[tone-after.json](./tone-after.json)、[semantic-before.json](./semantic-before.json)、[semantic-after.json](./semantic-after.json)、[comparison.zh-CN.diff](./comparison.zh-CN.diff)、[comparison.en.diff](./comparison.en.diff)、[comparison.ja.diff](./comparison.ja.diff)、[static-checks.json](./static-checks.json)

---

## 1. 实时 API 与算术核验（1 项窄校准）

全部 5 条去重外链（11 处链接）均返回 `HTTP 200`，并直接对照 `https://gacha.collectorcrypt.com/api/machines` 实时接口核实全部数据：总机器 `242` 台（`231` 台 `75/20/4/1`、`11` 台 `80/15/4/1`）、`fixedEv=True` `47` 台（中位 `1.0000x`）与 `Dynamic EV` `195` 台（中位 `0.9963x`）、`eospoke25`/`eospoke100`/`eospoke1000` 四档价值区间与 `lowThreshold: 50`、`pokemon_25`（实时 EV `\$27.72`，快照表 `\$27.68` 四档贡献求和完全自洽）及 `pokemon_1000`（实时 EV `\$1,018.31`）、`eospoke25` 产能折算（`7,028` / `18,300` / `21,250` / `41,300` 包）。

| 校准项 | 原稿表述 | 核实依据 | 三语统一窄修 |
|---|---|---|---|
| `4% rare` 分数口径 | “4% rare 提供‘1/20 的大命中’” | `4%` 本身为 `1/25`，而前句“每 20 包 1 包 rare+（5%）”系 `4% rare + 1% epic = 5%`（`1/20`） | 改为“4% rare 制造‘1/25 的大命中’（计入 epic 后 rare+ 为 1/20）” / `1-in-25 big hit (1-in-20 for rare+ once epic is counted)` / `25回に1回の大当たり（epicを含めたrare以上では20回に1回）` |

---

## 2. 中文语气检测对比（`lieflat-less-ai-tone`）

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化说明 |
|---|---:|---:|---|
| 顿号并列 ≥ 3（次/千字） | 4.175（6 处） | **0.0**（0 处） | 保留全部四档、倍数与库存数据，改用逗号或自然分组 |
| 「这意味着」复述（X） | 0.696（1 处） | **0.0**（0 处） | “这说明”改为自然衔接 |
| 空转句引列表（X） | 2.784（4 处） | **0.0**（0 处） | 全部改写为带信息量的自然引导句 |
| 分号密度（次/千字） | 13.918 | **5.856** | 拆开正文长分号串，大幅提升可读性 |
| 其余 10 项主检测指标 | 0.0 | **0.0** | 全部 13 项检测均归零 |

---

## 3. 独立三语复核与修订记录

独立 `research` 复核员（`CC 75/20/4/1 Odds Trilingual Auditor`）首轮发现 2 项日文阻断问题与 6 项润色建议，修复后复审确认 **`PASS`**（0 阻断、0 润色遗留）：

1. **日文门槛边界误译（阻断）**：`ja` L14/L38/L82 原写 `5倍超`（严格对应 `> 5x`，排除 `5x` 下限，与表 1 `5〜100倍` 及 `5x+` 矛盾），已全部改为 `5倍以上`。
2. **日文中文直译 `誤価格`（阻断）**：`ja` L62 `誤価格で売らず` → `誤った価格で売らず`。
3. **6 项润色全量落地**：`ja` 统一 `EV／価格の中央値`（3 处）、改写 `中間帯の確率を逆算するか対象カードの有効化を制御し`、`4パックにつき少なくとも1回はuncommon以上`、`標準的な結果`/`土台`；`zh-CN` L14 统一括号内逗号；`en` L62 补回 `mostly` 限定词并对齐 L69 `inlineCode` 数量（三语精确 `7/7/7`）。

---

## 4. 三语一致性与静态构建校验

- **结构与链接一致**：三语均为 6 个 `##` 小节、2 张数据表、11 处链接（5 条去重 URL 顺序一致）、`50/50/50` 粗体、`7/7/7` 行内代码、0 处 `<del>`、0 个 ASCII `~`。
- **工程与导出校验**：`pnpm content:check`（7,599 篇 MDX）、`tsc --noEmit`、`pnpm build`（8,481 页静态导出 + `check-i18n` 通过）、`pnpm test`（403/403 通过）。
- **静态产物核验**（[static-checks.json](./static-checks.json)）：三语 HTML、`canonical`、`hreflang`（含 `x-default`）、`thoughts` 分类、`sitemap`、分语种 RSS 与 `llms.txt` / `llms-full.txt` 均已确认收录。
