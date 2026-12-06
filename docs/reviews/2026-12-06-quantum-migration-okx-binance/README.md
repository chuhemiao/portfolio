# 三语优化与一致性复核报告：量子迁移叙事 — OKX 与 Binance 的信任竞赛，以及加密 alpha 的迁移层

- **日期**：2026-12-06
- **分类**：`thoughts`（不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`quantum-migration-okx-binance-alpha-layer`
- **成稿文件**：
  - `zh-CN`：[quantum-migration-okx-binance-alpha-layer.mdx](../../../content/blog/2026/thoughts/quantum-migration-okx-binance-alpha-layer.mdx)
  - `en`：[quantum-migration-okx-binance-alpha-layer-en.mdx](../../../content/blog/2026/thoughts/quantum-migration-okx-binance-alpha-layer-en.mdx)
  - `ja`：[quantum-migration-okx-binance-alpha-layer-ja.mdx](../../../content/blog/2026/thoughts/quantum-migration-okx-binance-alpha-layer-ja.mdx)
- **基线与留痕**：[baseline.zh-CN.md](./baseline.zh-CN.md)（SHA-256 `756725e81568dc5ff0b4bfa0a9daf9df7ea94ca845aef3cb35dd0f366f616fa8`）、[baseline.en.md](./baseline.en.md)、[baseline.ja.md](./baseline.ja.md)、[source-checks.json](./source-checks.json)、[tone-before.json](./tone-before.json)、[tone-after.json](./tone-after.json)、[semantic-before.json](./semantic-before.json)、[semantic-after.json](./semantic-after.json)、[comparison.zh-CN.diff](./comparison.zh-CN.diff)、[comparison.en.diff](./comparison.en.diff)、[comparison.ja.diff](./comparison.ja.diff)、[static-checks.json](./static-checks.json)

---

## 1. 事实、链接与算术核验

- **外部来源（18 条去重 URL / 25 处链接）**：17 条直接返回 `HTTP 200`；仅 `techflowpost.com/en-US/article/35948/...` 返回 `HTTP 404`（原链照留，不擅自替换未经验证 URL，其引用的 Presidio Bitcoin `650 万 BTC` 暴露 / `450 万` 地址复用结论已通过独立检索佐证）。
- **关键事实与算术复算全部成立**：
  - 插针价差与时差：第一针 OKX `\$41,541` vs Binance `\$41,690`（`-0.3574%` ≈ `-0.36%`）；最深针 OKX `\$40,762` vs Binance `\$40,797`（`-0.0858%` ≈ `-0.09%`）；OKX 抢发窗口 `00:55 → 07:12 UTC` 为 `6 小时 17 分`，Binance 晚约 `1 小时 1 分`；OKB vs BNB 周差 `-13.7%` vs `-21.1%`（`+7.4` 个百分点 ≈ `7` 个百分点）。
  - 承诺占比与情景权重：`\$10M` 占 OKB 市值 `0.67%`（隐含约 `\$1.49B`）、占 BNB `0.017%`（隐含约 `\$58.8B`），两家合计 `\$20M` 占 BTC `0.0023%`（隐含约 `\$870B`）；三种情景概率 `60% + 25% + 15% = 100%`。
  - 链上与宏观细节：PANews / NextGen 原文直接证实“跌破 200 周均线 `0.61` 倍”与 Google Quantum AI / IonQ `1,150–1,460` 稳定逻辑量子比特；12 月 FOMC 确为 `2026-12-08/09`（12 月 9 日决议）；以太坊 `pq-devnet-2`（12/8、`leanXMSS`）、`EIP-8141`、Aptos `AIP-137`、NEAR `ML-DSA-65`、Solana `18,500 TPS` / `2027-03-31`、Sui `2027 Q1`、BNB Chain `BEP-713`、BCH `SPHINCS+` 主网测试与 YZi Labs `60+` 团队均经核实。
- **结构替换与标注说明**：
  - 将不可渲染的 `<tokentable item_id="quantum_basket"></tokentable>` 替换为 6 行标准 Markdown 摘要表（`CKB`、`STRK`、`QANX`、`QRL`、`ALGO` 及大盘参照 `ZEC`），严格只使用原稿明确给出的指标（未披露字段标为 `—`，零编造），并明确说明约 `+93%` 系完整篮子快照中位数（5 个具名标的自身中位数为 `+108%`，`78%` 与 `108%` 均值恰为 `93%`）。
  - 将三处无链接的 `[Surf ...]` 方括号来源规范化为自然括号来源标注，保留作者归属且不调用 Surf API。

---

## 2. 中文语气检测对比（`lieflat-less-ai-tone`）

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化说明 |
|---|---:|---:|---|
| 翻案腔（次/千字） | 1.304（4 处） | **0.0**（0 处） | 消除四处“不是…而是…”模板，保留原有对比立场 |
| 提示语冒号（次/千字） | 0.326（1 处） | **0.0**（0 处） | 改写“发布五点建议：”为自然展开句 |
| 顿号并列 ≥ 3（次/千字） | 7.499（23 处） | **0.0**（0 处） | 保留全部机构、公链与工具清单，改用两两分组与自然连接 |
| 破折号密度（次/千字） | 3.913（12 处） | **0.884**（3 处） | 仅保留 3 处高强调破折号，其余转为逗号/句号 |
| 分号密度（次/千字） | 21.519 | **13.553** | 拆开正文长分号串，保留表格与日历紧凑分号 |
| 空转句引列表（X） | 1.304（4 处） | **0.0**（0 处） | 全部改写为带信息量的自然引导句 |
| 词汇多样性 (`mtld粗估`) | 1,250 | **1,678** | 节奏更自然，事实、数字与情景判断全量守恒 |

语义候选项（改前 49 条 / 改后 49 条）已逐条标注；保留时间节点、来源、维度、情景及底线判断标签等功能冒号。

---

## 3. 独立三语复核结果

独立 `research` 复核员（`OKX vs Binance Quantum Trilingual Auditor`）首轮审校直接给出 **`PASS`**（0 阻断）：

- 全量复核 `71/71` 项时间戳、价格、价差、美元与日文万/億换算、百分比、情景权重及协议/提案名，三语零差错、零涨跌动词与正负号冗余。
- 日文术语零 `暗号資産` 假友误译（密码学全部使用 `暗号技術` / `暗号インベントリ` / `暗号解析研究`），零 `口径` / `税費` / `组合公司` 中文直译痕迹。
- 复核员提出 6 项非阻断润色建议并已全部落地：日文 L31 `未使用アドレス` → 更精准的 `公開鍵未露出アドレス`、L14 修正 `直後` 并对齐加粗强调、L118 对齐三语底线判断加粗范围、L43/L61 补全表格术语、中文 L94 统一 `CryptoSlate` 大小写、三语表 3 中 QRL 特征中性化为 `低流动性抗量子链` / `Thin-liquidity PQ chain` / `流動性の薄い耐量子チェーン`。修订后三语 `strong` 节点精确一致（`109/109/109`，0 处裸露 `*`，0 处 `<del>`）。

---

## 4. 三语一致性与静态构建校验

- **结构与链接一致**：三语均为 6 个 `##` 小节、3 张数据表、25 处链接（18 条去重 URL 顺序完全一致）、0 处 `<tokentable>` 残留、0 处 `<del>`、0 个 ASCII `~`，文末免责声明完整保留。
- **工程与导出校验**：`pnpm content:check`（7,593 篇 MDX）、`tsc --noEmit`、`pnpm build`（8,475 页静态导出 + `check-i18n` 通过）、`pnpm test`（403/403 通过）。
- **静态产物核验**（[static-checks.json](./static-checks.json)）：三语 HTML 均已生成，具备正确 `canonical`、`hreflang`（含 `x-default`）、`thoughts` 分类索引、`sitemap`、分语种 RSS 与 `llms.txt` / `llms-full.txt` 收录。
