# 三语优化与一致性复核报告：链上 Gacha 卡牌赛道——产品、单位经济与分发深度研究

- **日期**：2026-12-07
- **分类**：`thoughts`（不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`onchain-gacha-cards-product-unit-economics-distribution`
- **目标文件**：
  - `zh-CN`：[onchain-gacha-cards-product-unit-economics-distribution.mdx](../../../content/blog/2026/thoughts/onchain-gacha-cards-product-unit-economics-distribution.mdx)
  - `en`：[onchain-gacha-cards-product-unit-economics-distribution-en.mdx](../../../content/blog/2026/thoughts/onchain-gacha-cards-product-unit-economics-distribution-en.mdx)
  - `ja`：[onchain-gacha-cards-product-unit-economics-distribution-ja.mdx](../../../content/blog/2026/thoughts/onchain-gacha-cards-product-unit-economics-distribution-ja.mdx)
- **留档基线与对比**：
  - 原稿/初稿基线：[baseline.zh-CN.md](./baseline.zh-CN.md) · [baseline.en.md](./baseline.en.md) · [baseline.ja.md](./baseline.ja.md)
  - 三语改前/改后对比：[comparison.zh-CN.diff](./comparison.zh-CN.diff) · [comparison.en.diff](./comparison.en.diff) · [comparison.ja.diff](./comparison.ja.diff)
  - 检测与核查记录：[tone-before.json](./tone-before.json) · [tone-after.json](./tone-after.json) · [semantic-before.json](./semantic-before.json) · [semantic-after.json](./semantic-after.json) · [source-checks.json](./source-checks.json) · [static-checks.json](./static-checks.json)

---

## 1. 外部来源核实与 4 项结构校准

全部 14 条去重外链（正文 19 处引用）与 DefiLlama 实时协议收入接口已完成核验，详见 [source-checks.json](./source-checks.json)：

- **DefiLlama 实时接口复核**（`api.llama.fi/summary/fees/{collector-crypt,courtyard,phygitals,gemint,beezie,gacha-tcg}?dataType=dailyRevenue`，2026-12-07 快照）：
  - **Collector Crypt**：30 日净收入 `$6,476,940`（`$6.48M`）；2026 年 5–11 月月度净收入 `$9.42M → $16.12M → $11.47M → $10.75M → $12.53M → $18.84M（峰值）→ $6.86M（较峰值 -63.59% ≈ -64%）`。
  - **Courtyard**：30 日净收入 `$1,924,413`（`$1.92M`），2026 年累计 `$43.29M`（约 `$43M`）；2026 年 5–11 月月度净收入 `$6.73M（峰值）→ $4.36M → $2.50M → $2.96M → $2.17M → $2.35M → $1.90M（较峰值 -71.77% ≈ -72%）`。
  - **其余四家 30 日净收入**：Gemint `$0.41M`、Gacha TCG `$373,811`（`$0.37M`）、Beezie `$0.25M`、Phygitals `-$66,981`（`-$6.7 万` / 表格 `-$0.07M`）。
- **本地文章与检索佐证**：仓库内 [physical-tcg-collector-crypt-courtyard-revenue-token-value-capture.mdx](../../../content/blog/2026/thoughts/physical-tcg-collector-crypt-courtyard-revenue-token-value-capture.mdx) 完整印证季度损益表（2025 Q3–2026 Q4 至 10/18）及 `$10.6 万` 回购 vs `$1,670 万` 解锁（`157.5x > 150x`）快照；4 Pillars（2026 年 6 月报告，33 台机器默认 `turboMode: true`、420 DAU、前 5 钱包 50.4%、2.9% 赎回）、Underdog Rips 2.0（Pack Pinball、Putt-Putt）与 Binance Wallet × Renaiss 均已通过独立网页检索佐证。原链中 5 个存在 WAF/限流或已下线的 URL（`solana.com` 429、`research.4pillars.io` 429、`chaincatcher.com` 410、`genfinity.io` 403、`help.underdogsports.com` 403）按原样保留，其余 9 条均返回 HTTP 200。
- **全部算术复算通过**：`$8.40M / $9.43M = 89.1%`（约九成）；`$8B / 12 = $667M` 且 `$230M / $667M = 34.5%`（约三分之一）；`$1,015 × 93% = $943.95 ≈ $944`（`-5.6%`）；`$823K + $3.4M = $4.223M < $5M`；`$43M / 12M = $3.58 ≈ $3.6/包`；`$0.139 / $0.3825 - 1 = -63.66%`（`-63.7%`）。

**四项结构与口径校准（三语同步落地）**：

1. **替换不可渲染 `<chart>` 占位**：将 `<chart item_id="gacha_monthly_revenue"></chart>` 替换为 DefiLlama 实时核验的 2026-05 至 2026-11 七个月 CC vs Courtyard 月度净收入表；移除与上方六行 30d 表完全重复的 `<chart item_id="gacha_30d_revenue"></chart>`。
2. **修复缺失散点图的悬空指向**：原稿未附原散点图，将「先看这张图本身」「按图读数」「图上」顺滑改写为直接指代 `@marki_exo` 统计的过去 7 天 X 提及量 × 浏览量四象限分布，保留全部 20+ 个代表及长尾项目名与读数。
3. **补全 33 台机器的时间口径**：为「全部 33 个机器配置」补充「4 Pillars 2026 年 6 月统计」时间限定，避免与 12 月 6 日文章中的 242 台线上机器口径冲突。
4. **消除 GFM 删除线风险**：将季度表与英文正文中的 ASCII `~` 全部改为 `约 ` / `approx. ` / `around ` / `約`，三语 `<del>` 标签归零。

---

## 2. 中文表达优化与复测结果

使用 `lieflat-less-ai-tone` 脚本检测并逐条语义复核，在完整保留数据、来源、判断边界的前提下，消除翻案腔、空转引出句、句首连接词、前置话题壳、「这意味着」复述及过多破折号/分号，同时遵循「保留正常实体清单，不强行清零所有正则命中」原则，恢复表格与正文专名列表中的标准中文顿号。

| 指标 | 改前 (`tone-before.json`) | 改后 (`tone-after.json`) | 说明 |
|---|---:|---:|---|
| 翻案腔（次/千字） | 5（1.479） | **0（0.0）** | 全部改写为直接判断 |
| 句首连接词（次/千字） | 1（0.296） | **0（0.0）** | 已清除 |
| 过长前置定语（次/千字） | 1（0.296） | **0（0.0）** | 已拆分顺畅 |
| 「这意味着」复述（次/千字） | 1（0.296） | **0（0.0）** | 已改写 |
| 空转句引列表（次/千字） | 6（1.775） | **0（0.0）** | 改为直接承载信息 |
| 其余 7 项检测指标 | 0.0 | **0.0** | 全部保持零命中 |
| 近义词重叠 (`syn_hits`) | 0 | **0** | 中间轮次「核心/重要」已消除 |
| 顿号并列≥3（次/千字） | 38（11.243） | **17（4.631）** | 消除 AI 动词三连；保留 17 处表格与专名/合规要件正当枚举（误报） |
| 破折号（次/千字） | 3.550 | **0.817** | 降幅 77% |
| 分号（次/千字） | 10.651 | **6.265** | 降幅 41% |
| 两句同构/百段 | 17.65 | **7.69** | 节奏更自然 |
| 语义复核真阳性 (`semantic`) | 8（cohesion 2 / colon 6） | **0（73/73 均为误报或正当用法）** | 悬空图引与冗余冒号已清除 |

---

## 3. 独立三语复核与修订闭环

由独立 `research` 子代理对照 `baseline.zh-CN.md`、`source-checks.json` 与三语最终 MDX 逐行核查 60/60 项数值/单位换算（含日文万・億转换）、19/19 条外链归属、边界比较符与语言地道性：

- **首轮发现并修复的 3 项阻断问题**：
  1. **日文假友误译（`ja` L127）**：将 `買戻し窓口`（日文指接待窗口）校正为 `買戻し期間`（对应「回购窗口」/`buyback windows`）。
  2. **英文边界与符号冗余（`en` L146、L161）**：将 `above $70K+` / `above $250M+` 改为 `to $70K+` / `to $250M+`；将 `climbs back above **$8M**` 改为 `climbs back to **$8M** or above`，与中文 `重回 **$8M** 以上`、日文 `**800万ドル以上**` 的包含边界（`≥`）完全一致。
  3. **中文表格顿号回退（`zh-CN` 表格 L28–31、94–95、99、147–148）**：将此前为规避顿号正则而改用的全角逗号 `，` 恢复为标准中文专名顿号 `、`，并在报告中单列说明正当清单误报。
- **同步落地的 3 组润色项**：
  1. **中文正文专名列举恢复自然顿号**（L16、24、111、132、136、142、159），并将 L136「竟在首页公开标榜」柔化为更贴合原稿中性口吻的「在首页公开宣传」。
  2. **日文语义与术语精修**：L86 补回让步对比 `落ち込んだ一方、`；统一用 `ベッティング／ゲーミング系アプリ` / `ベッティング系App` 区分博彩应用与普通手游（L16、24、113、124、127、130、158）；L119 `オンチェーン権利確認 → オンチェーン所有権証明`；L132 `ロングテール在庫を積む → ロングテール型サイトを積み上げる`；L152 `24時間 → 24時間365日`（完整对应 `24/7`）；此前初审已同步修正 `A輪 → シリーズA`、`Claw抽カード → Clawガチャ`。
  3. **表 2 数据注记样式统一**：三语 L49 均统一为非斜体常规注记，与表 3（L74）和表 4（L101）一致。
- **二轮复核终审结果**：**`PASS`**（零阻断问题、零回退）。

### 三语 AST 一致性校验（`unified` + `remark-parse` + `remark-gfm`）

| 语种 | 二级标题 | 表格（行数） | 外链（去重） | `<strong>` | `<em>` | `<del>` | 未解析 `**` | ASCII `~` | `<chart>` |
|---|---:|---|---:|---:|---:|---:|---:|---:|---:|
| `zh-CN` | 7 | 5（`[5, 8, 7, 7, 4]`） | 19（14） | 114 | 0 | 0 | 0 | 0 | 0 |
| `en` | 7 | 5（`[5, 8, 7, 7, 4]`） | 19（14） | 114 | 0 | 0 | 0 | 0 | 0 |
| `ja` | 7 | 5（`[5, 8, 7, 7, 4]`） | 19（14） | 114 | 0 | 0 | 0 | 0 | 0 |

---

## 4. 构建、测试与静态产物校验

- `pnpm content:check`：通过，扫描 **7,602** 篇 MDX（含本次新增 3 篇）。
- `pnpm typecheck`（`tsc --noEmit`）：通过，0 错误。
- `pnpm build`（含 `content:prepare`、`next build`、`check-i18n`）：通过，生成 **8,484 / 8,484** 个静态页面，`2,228/3,140` 组三语文章分组无异常。
- `pnpm test`：**403 / 403** 单元测试全部通过。
- 只读静态产物检查（[static-checks.json](./static-checks.json)）：
  - 三语静态 HTML 均已生成（`zh-CN` 124.9 KB / `en` 128.1 KB / `ja` 137.3 KB），均含 5 张 `<table>`、0 个 `<del>`、0 个 `<chart>`、0 处裸 `**`、正确 `canonical`、4 条 `hreflang`（含 `x-default`）及 JSON-LD `workTranslation`。
  - `public/data/blog-list.json`（7,602 条）、`public/sitemaps/blog-0001.xml`、`public/rss.xml` / `rss-en.xml` / `rss-ja.xml`、`public/llms.txt` 与 `public/llms-full.txt` 均已收录三语新篇。
  - 未启动本地开发/预览服务器，未自动执行 `git commit`。
