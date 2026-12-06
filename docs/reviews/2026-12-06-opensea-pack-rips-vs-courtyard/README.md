# 三语优化与一致性复核报告：OpenSea Pack Rips 与 Courtyard — 开包模式对比

- **日期**：2026-12-06
- **分类**：`thoughts`（不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`opensea-pack-rips-vs-courtyard-pack-models`
- **成稿文件**：
  - `zh-CN`：[opensea-pack-rips-vs-courtyard-pack-models.mdx](../../../content/blog/2026/thoughts/opensea-pack-rips-vs-courtyard-pack-models.mdx)
  - `en`：[opensea-pack-rips-vs-courtyard-pack-models-en.mdx](../../../content/blog/2026/thoughts/opensea-pack-rips-vs-courtyard-pack-models-en.mdx)
  - `ja`：[opensea-pack-rips-vs-courtyard-pack-models-ja.mdx](../../../content/blog/2026/thoughts/opensea-pack-rips-vs-courtyard-pack-models-ja.mdx)
- **基线与留痕**：[baseline.zh-CN.md](./baseline.zh-CN.md)（SHA-256 `c54d3991a109c29eb4b00386111da8aa1d92c4fd84583f1df529febe696afa64`）、[baseline.en.md](./baseline.en.md)、[baseline.ja.md](./baseline.ja.md)、[source-checks.json](./source-checks.json)、[tone-before.json](./tone-before.json)、[tone-after.json](./tone-after.json)、[semantic-before.json](./semantic-before.json)、[semantic-after.json](./semantic-after.json)、[comparison.zh-CN.diff](./comparison.zh-CN.diff)、[comparison.en.diff](./comparison.en.diff)、[comparison.ja.diff](./comparison.ja.diff)、[static-checks.json](./static-checks.json)

---

## 1. 事实与算术核验（2 项窄校准）

17 条外部来源（28 处链接）全部 live 返回 `HTTP 200`，并核对 Collector Crypt 公开机器 API（46 个 OpenSea 机器、统一 75/20/4/1、100% buyback、EV/价格 `0.9141–0.9274x`、中位 `0.9200x`、`eospoke100` 实时 EV `\$92.20` / `-7.8%`）、DeFiLlama Courtyard/CC 费用接口、PullValue 买回规则（84.6% FMV）及 Diamond/Platinum 样本页、OpenSea 费率页（二级 1% / 一级 10%）与 Courtyard 官方页（卖家 6%）。

| 校准项 | 原稿表述 | 核实依据 | 三语统一窄修 |
|---|---|---|---|
| DeFiLlama 字段区分 | 第一节称 Courtyard 协议收入“扣除 NFT 买回支出”，第四节又写 Courtyard `\$1.95M`（未扣买回） | DeFiLlama API 同时披露两个字段：`ProtocolRevenue`（扣买回）与 `30d Fees`（`\$1,951,181`，未扣买回）；CC `30d Fees` 为 `\$6,337,494`（已扣买回） | 第一节明确标出 `ProtocolRevenue`，第四节明确标出 `30d Fees` 与 Fees 口径/指标，避免读感矛盾 |
| 第四节笔误 | “Pack Rips 只是它用 CC 做的第一个自营开包产品” | 全文论证与 OpenSea FAQ / CC TOS 均确认 Pack Rips 为白牌分发而非自营库存 | 改为“由 CC 供货的第一个站内开包产品” / `its first native on-site pack-ripping product powered by CC` / `CC供給による初のサイト内パック開封プロダクト` |

---

## 2. 中文语气检测对比（`lieflat-less-ai-tone`）

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化说明 |
|---|---:|---:|---|
| 翻案腔（次/千字） | 0.854（2 处） | **0.0**（0 处） | 消除两处“不是…而是…”模板 |
| 顿号并列 ≥ 3（次/千字） | 9.394（22 处） | **0.0**（0 处） | 保留全部品类、平台与职责清单，改用自然两两分组 |
| 分号密度（次/千字） | 23.057 | **9.026** | 拆开正文长分号串，仅保留紧凑表格单元分号 |
| 「这意味着」复述（X） | 0.427（1 处） | **0.0**（0 处） | 改为直接因果推进 |
| 空转句引列表（X） | 0.427（1 处） | 0.376（1 处） | 保留公式引导句“计算关系如下：”（合理误报） |
| 词汇多样性 (`mtld粗估`) | 532 | **829** | 表达更自然，同时保持全部术语、数字与判断不变 |

语义候选项（改前 54 条 / 改后 52 条）已逐条标注 `label`/`confidence`/`reason`；原有 5 处冒号展开/结论提示壳已清理，仅保留口径脚注、公式列表引导与正常枚举冒号。

---

## 3. 独立三语复核与修订记录

独立 `research` 复核员（`OpenSea vs Courtyard Trilingual Auditor`）首轮审校给出 `FAIL`，定位 3 项阻断问题及 7 项润色建议，全部修复后复审确认 **`PASS`**（0 阻断、0 润色遗留）：

1. **英文金融方向反义（阻断）**：`en` L53 原写 `before an 85%–89% buyback haircut applies`（英语中 `haircut` 指扣减比例，意为扣掉 85%–89%），已修正为 `before buybacks pay out at 85%–89% of FMV`；同步将中文 L53 微调为“按 FMV 的 85%–89% 折算”。
2. **日文中文假友 `口径`（阻断）**：`ja` L22 `集計口径` → `集計基準`、L80 `Fees口径` → `Fees指標`。
3. **日文中文直译 `税費`（阻断）**：`ja` L32 `（送料・税費別途）` → `（送料・諸税別途）`。
4. **7 项润色全量落地**：`ja` 补回 `にとどまる`（L14）与 `目玉カード主導・`（L90），统一 `非履行`/`履行`（L26）、`3段階`（L4/L57/L61）、`プロトコル収益`（L22）、`コイン`（L76）、`単純比較`（L80）。

---

## 4. 三语一致性与静态构建校验

- **结构与链接一致**：三语均为 6 个 `##` 小节、1 张 8 行 3 列表格、28 处链接（17 个去重 URL 顺序完全一致）、0 处未解析 `**`、0 处 `<del>`、0 个 ASCII `~`。
- **工程与导出校验**：`pnpm content:check`（7,590 篇 MDX）、`tsc --noEmit`、`pnpm build`（8,472 页静态导出 + `check-i18n` 通过）、`pnpm test`（403/403 通过）。
- **静态产物核验**（[static-checks.json](./static-checks.json)）：三语 HTML 均已生成，具备正确 `canonical`、`hreflang`（含 `x-default`）、`thoughts` 分类索引、`sitemap`、分语种 RSS 与 `llms.txt` / `llms-full.txt` 收录。
