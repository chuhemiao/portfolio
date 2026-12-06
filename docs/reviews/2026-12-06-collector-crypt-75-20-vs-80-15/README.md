# 三语优化与一致性复核报告：75/20/4/1 vs 80/15/4/1 — 哪个玩家返还更高？

- **日期**：2026-12-06
- **分类**：`thoughts`（不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`collector-crypt-75-20-vs-80-15-player-payout`
- **成稿文件**：
  - `zh-CN`：[collector-crypt-75-20-vs-80-15-player-payout.mdx](../../../content/blog/2026/thoughts/collector-crypt-75-20-vs-80-15-player-payout.mdx)
  - `en`：[collector-crypt-75-20-vs-80-15-player-payout-en.mdx](../../../content/blog/2026/thoughts/collector-crypt-75-20-vs-80-15-player-payout-en.mdx)
  - `ja`：[collector-crypt-75-20-vs-80-15-player-payout-ja.mdx](../../../content/blog/2026/thoughts/collector-crypt-75-20-vs-80-15-player-payout-ja.mdx)
- **基线与留痕**：[baseline.zh-CN.md](./baseline.zh-CN.md)（SHA-256 `2ab740d82f20a98ccbe0d5d9803079db37902ff3f36e0af9c7c23b776172fe8b`）、[baseline.en.md](./baseline.en.md)、[baseline.ja.md](./baseline.ja.md)、[source-checks.json](./source-checks.json)、[tone-before.json](./tone-before.json)、[tone-after.json](./tone-after.json)、[semantic-before.json](./semantic-before.json)、[semantic-after.json](./semantic-after.json)、[comparison.zh-CN.diff](./comparison.zh-CN.diff)、[comparison.en.diff](./comparison.en.diff)、[comparison.ja.diff](./comparison.ja.diff)、[static-checks.json](./static-checks.json)

---

## 1. 实时 API 与算术核验（零事实偏差）

全部 4 条去重外链（9 处链接）均返回 `HTTP 200`，并直接通过 `https://gacha.collectorcrypt.com/api/machines` 实测复核全部 238 台含 EV 与买回率的公开机器：

- `75/20/4/1`（`227` 台）：买回率分布 `100% 91 / 90% 81 / 93% 35 / 85% 12 / 94% 8` 精确到单台；中位 EV/价格 `1.0000x`（`1.00x`），中位现金返还 `0.9199x`（`0.920x`），均值 `0.9188x`（`0.919x`）。
- `80/15/4/1`（`11` 台）：买回率分布 `85% 8 / 90% 3` 精确匹配；中位 EV/价格 `1.0966x`（`1.10x`），中位现金返还 `0.9350x`（`0.935x`），均值 `0.9235x`（`0.923x`）；未四舍五入均值差 `0.9235 - 0.9188 = 0.0047`（约 `0.5` 个百分点）。
- 单机与控制变量复算：`pokemon_50` 差额 `0.05 × ($67.75 - $40.21) = $1.377`（`+$1.38` / `+2.75%`，85% 买回 `+$1.17` / `+2.3pp`）；`basketball_50` 差额 `0.05 × ($71.95 - $40.03) = $1.596`（`+$1.60` / `+3.19%`，85% 买回 `+$1.36` / `+2.7pp`）；`lorcana_50` `0.9690x`、`dragonball_50` `0.9778x`、`comic_50` `1.0318x`、`pokewatch_50_jup1` `0.9963x`、`eospoke50` `0.9145x` 均与原稿完全一致。
- 所有含下划线机器代码（`pokemon_50`、`basketball_50`、`pokewatch_50_jup1`、`lorcana_50`、`dragonball_50`、`comic_50`、`eospoke50`）均使用行内代码反引号，杜绝 Markdown 斜体误解析。

---

## 2. 中文语气检测对比（`lieflat-less-ai-tone`）

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化说明 |
|---|---:|---:|---|
| 提示语冒号（次/千字） | 0.903（1 处） | **0.0**（0 处） | 改写“换句话说：” |
| 顿号并列 ≥ 3（次/千字） | 1.807（2 处） | **0.0**（0 处） | 表格与正文改用自然逗号与分组 |
| 空转句引列表（X） | 2.710（3 处） | **0.0**（0 处） | 全部改写为带信息量的自然引导句 |
| 分号密度（次/千字） | 9.937 | **5.146** | 精简正文分号 |
| 其余 10 项主检测指标 | 0.0 | **0.0** | 全部 13 项检测均归零 |

---

## 3. 独立三语复核结果

独立 `research` 复核员（`CC 75/20 vs 80/15 Trilingual Auditor`）首轮直接给出 **`PASS`**（0 阻断）：

- 全量复核 `12/12` 机器数、`18/18` 倍数、`26/26` 美元金额、`17/17` 百分比与百分点、`14/14` 机器代码反引号、`9/9` 外链顺序、`0` 涨跌符号冗余、`0` 日文 `口径`/`税費` 误译。
- 复核员提出 6 项非阻断润色建议并已全部落地：`zh-CN`/`ja` TL;DR 明确补注 `占包价`/`パック価格比` 分母、`zh-CN` L51 `正好是` → `约为`（对应精确积 `\$1.377`/`\$1.596`）、`en`/`ja` L36 明确指向 `cash-out median`/`現金還元で80/15中央値`、`en` L53 `sole trade-off` → `sole upside`、`ja` L14 统一 `現金還元`、L36 `単一マシンの値動き` → `個別マシンの数値`、L51 统一半角 `=`。

---

## 4. 三语一致性与静态构建校验

- **结构与链接一致**：三语均为 5 个 `##` 小节、2 张数据表、9 处链接（4 条去重 URL 顺序一致）、`34/34/34` 粗体、`17/17/17` 行内代码、0 处 `<del>`、0 个 ASCII `~`。
- **工程与导出校验**：`pnpm content:check`（7,599 篇 MDX）、`tsc --noEmit`、`pnpm build`（8,481 页静态导出 + `check-i18n` 通过）、`pnpm test`（403/403 通过）。
- **静态产物核验**（[static-checks.json](./static-checks.json)）：三语 HTML、`canonical`、`hreflang`（含 `x-default`）、`thoughts` 分类、`sitemap`、分语种 RSS 与 `llms.txt` / `llms-full.txt` 均已确认收录。
