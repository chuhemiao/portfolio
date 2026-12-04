# Traded.gg 链上卡牌聚合层三语复核

2026-12-04

以《Traded.gg — 链上卡牌聚合层深度研究》为基线，将全文收录到博客「思考」（Thoughts），不新增 Research Map 或 registry 项目卡片。三语保留原稿的七个二级标题、全部业务与估值判断（含「按卡牌数据基础设施跟踪而非按交易所估值」、积分无空投预期、三种情景路径及产品力 A- / 商业化 C+ 评级），并将原稿不可渲染的 `<chart item_id="venue_mix"></chart>` 替换为 30 天渠道占比对照表。英文与日文基线为按原稿信息核对后形成的完整初译。

| 语言 | 成稿 | 基线 | 逐行对照 |
| --- | --- | --- | --- |
| 简体中文 | [MDX](../../../content/blog/2026/thoughts/traded-gg-onchain-card-aggregation-layer.mdx) | [原稿基线](baseline.zh-CN.md) | [改前改后](comparison.zh-CN.diff) |
| English | [MDX](../../../content/blog/2026/thoughts/traded-gg-onchain-card-aggregation-layer-en.mdx) | [初译](baseline.en.md) | [改前改后](comparison.en.diff) |
| 日本語 | [MDX](../../../content/blog/2026/thoughts/traded-gg-onchain-card-aggregation-layer-ja.mdx) | [初訳](baseline.ja.md) | [変更前後](comparison.ja.diff) |

## 数据与口径校对

- **Web2 占比与渠道表替换。** 原稿在 TL;DR 写「二级市场约 88% 仍留在 Web2」，在市场段给出英文宝可梦 2026 年 11 月 30 天成交 **$181.8M** 下各平台占比：eBay **54.7%**、Fanatics **20.0%**、Alt **13.2%**、TCGplayer **7.5%**、Goldin **2.9%**，链上平台合计 **1.6%**。复算前三家 Web2 平台合计 **87.9%**（约 **88%**），五个 Web2 平台合计 **98.3%**，全表因四舍五入合计 **99.9%**。三语 TL;DR 保留约 **88%** 这一主数，同时明确其对应 eBay、Fanatics 和 Alt 三家，并括注五个 Web2 平台合计 **98.3%**。原稿的 `<chart item_id="venue_mix"></chart>` 在博客 MDX 管线中无法渲染，三语统一替换为六行渠道占比表及口径说明。
- **开包单位经济与条款边界。** 以 **$50** 的 Trainer Pack 复算：平均开出价值 **$54.75 × 85%** 回购比例 = **$46.5375**（约 **$46.5**），理论毛差 **$50 − $46.5375 = $3.4625**（约 **$3.5/包**），占售价 **6.925%**（约 **6.9%**）。保留尚未扣除卡牌采购、物流、保险和坏账支出，以及服务条款中积分「不可转让、无现金价值」的完整边界。 [服务条款](https://www.traded.gg/terms)
- **链上发行与二级市场外部核实。** CryptoSlam 2026 年 11 月数据核实 Courtyard 销售总额约 **$27.59M**（约 **$27.6M**）、铸造 **1,185,117** 次（约 **118 万次**）、独立买家 **86,276** 人（约 **8.6 万**），与 Traded 约 **$2.3M** 的 Courtyard 二级成交口径存在显著差额。The Defiant 核实 Collector Crypt 截至 11 月 26 日的 30 天开包成交由 **$218.29M** 降至 **$118.52M**，复算降幅 **−45.71%**（按取整数复算为 **−45.72%**，报 **−45.7%**）；三语在风险第 3 条也将 **−45.7%** 明确归属至 Collector Crypt 开包成交。CoinMarketCap 核实 2026 年 7 月赛道成交 **$290.3M**，6 月 **$354.8M** 与 2025 年 1 月 **$11.7M** 沿用原稿。CoinDesk 经 CoinNess 核实实体卡牌规模上限 **$15B** 与 eBay 2025 年成交 **$2.62B**（**$26.2 亿**）。 [CryptoSlam](https://www.cryptoslam.io/courtyard/sales/summary) · [The Defiant](https://thedefiant.io/news/nfts-and-web3/collector-crypt-pack-volume-drops-46-after-october-peak) · [CoinMarketCap](https://coinmarketcap.com/academy/article/tokenization-pokemon-cards-nfts-rwas) · [CoinNess](https://coinness.com/en/news/1165278)
- **竞品、渠道与资本。** Solana Compass 核实 Jupiter Gacha 于 2026 年 7 月上线，22 小时 **$3.3M**、5 天 **$9M**、9 月 21 日突破 **$50M** 并扩至 5 个品类。Collector Crypt 的 CARDS 代币在 12 月 4 日快照价 **$0.149**，对照 10 月 21 日约 **$0.3805** 高点复算回撤 **−60.84%**（报 **−61%**）；**$1.34 亿**市值与 **$2.94 亿** FDV 与 CoinGecko/Bybit 约 8.9–9.0 亿枚流通口径及销毁后约 19.74 亿枚总供应相符（CoinMarketCap 流通口径偏小，单列于来源核对记录）。竞争表中 Courtyard 的「融资 $30M」统一细化为「A 轮融资 $30M」，与风险第 6 条一致。Colosseum 第 5 期加速器核实 2026 年 6 月 29 日公布，2,857 个团队入选 21 家（复算 **0.735%**，约 **0.7%**），团队位于印尼，标准投资为 **$250,000**（SAFE + 代币认股权证）。Traded.gg 的目录覆盖、30 天行情、MCP 工具及社群规模保留原稿快照。 [Traded 数据覆盖](https://www.traded.gg/docs/datasets/coverage-freshness) · [Solana Compass](https://solanacompass.com/news/jupiter-gacha-crosses-50m-in-total-trading-volume-on-solana) · [Colosseum 第 5 期](https://blog.colosseum.com/announcing-colosseums-accelerator-cohort-5/) · [Colosseum 条款](https://www.colosseum.com/accelerator)

[来源核对与复算记录](source-checks.json)留存基线 SHA-256 哈希、算术输入输出与全部 9 条外部来源核查结论。

## 中文表达复测

中文按 `lieflat-less-ai-tone` 执行改前与改后脚本扫描及逐条语义判读（改前 45 条候选，改后 43 条候选）。基线和成稿分别识别为约 0.25 万与 0.28 万汉字、25 段、8 个标题（含主标题）。技能引用的对照语料仅作编辑参照，单篇读数不作统计显著性推断，也不反推生成模型。

| 项目 | 改前 | 改后 | 处理 |
| --- | ---: | ---: | --- |
| 翻案腔 | 2（0.809／千字） | 0（0.0） | 直接写多窗口中位数与证据成交 ID，正面界定 TAM 与成交额口径差异 |
| 提示语冒号（正则） | 2（0.809／千字） | 0（0.0） | 删除 TL;DR「结论：」与文末「一句话结论：」，保留判断和 A- / C+ 评级 |
| 结论提示冒号（语义） | 9／14 | 0／2 | 商业化、颗粒度、卡价、标准结构、劣势、社群规模与结论段均改为直接陈述；保留 2 处正常列举导语（X 级） |
| 过长前置定语 | 1（0.404／千字） | 0（0.0） | 将 Jupiter 段长定语拆为主语与条件分句 |
| 顿号并列 ≥3 | 27（10.918／千字） | 9（3.26／千字） | 拆散抽象并列、数据串与短板排比；保留的 9 处均为平台专名、MCP 工具清单、条款引语、三词定位引号或表格单元格 |
| 破折号（指纹） | 8（3.235／千字） | 0（0.0） | 改前高于 2／千字优先处理线，全部 8 处停顿式破折号改为逗号或句号 |
| 分号（指纹） | 8.492／千字 | 5.433／千字 | 拆开目录覆盖与三种情景的长分号句，保留少量并列对照 |
| 同义换称（语义） | 5 组／16 段 | 1 组／21 段 | 统一「卡价指数」「平均开出价值」「85% 即时回购」与 Collector Crypt 主语；保留原稿「基础设施／卡牌界的 Bloomberg 加比价入口」两层定位 |
| 最长明确承接链 | 2 | 2 | 未触及 ≥6 连环门槛；改后有 5 处段尾被来源链接遮蔽，标为无法判断 |
| 高度同构三连 | 0 | 0 | 改前改后均无候选 |
| 已否决项（X 级） | 「这意味着」1、引列表 2 | 「这意味着」1、引列表 2 | 遵守 X 级规则，保留原句与列表导语 |
| 全篇结构（C 级） | 句长 CV 0.538，双句同构 4.0／百段 | 句长 CV 0.976，双句同构 8.0／百段 | 如实记录拆句与表注带来的分布变化，不追求目标值 |

[中文改前检测](tone-before.json) · [中文改后检测](tone-after.json) · [中文改前语义](semantic-before.json) · [中文改后语义](semantic-after.json)

## 三语一致性与独立复核

英文和日文按各自语法和财经/技术表达独立优化，未套用中文正则、每千汉字密度阈值或 AI 评分。中文中的 `median_3`、`median_30d`、`median_90d` 加上反引号，避免下划线触发斜体误渲染。

独立复核对比原稿基线、`source-checks.json` 与三语 MDX 并运行仓库 `scripts/lib/content/markdown.mjs` 编译验证：

- 拦截并修复了日文初版成稿中 **11 处** CommonMark 粗体边界与标点（`%`、`）`、`「`、`−`）紧贴导致 `**` 裸露和 `<strong>` 反转的问题；修复后三语 HTML 编译均含 **0 处**裸露 `*` 或 `**`，中文 **103** 处、英文与日文各 **102** 处 `<strong>` 全部准确落位。
- 同步修正日文四处表述：要点段「オンチェーンの実際の資金の流れは」、Trainer Pack 扣费前句法「差し引く前の水準だ」、风险第 3 条「市場サイクルに連動する」、强気情景「年商が1,000万ドル台へ進む」。
- 英文 TL;DR 补齐 TCGplayer 与 Goldin 名称，三语风险第 3 条均明确 **−45.7%** 对应 Collector Crypt 开包成交。复检结论为 **PASS**。

## 内容与构建验收

- `pnpm content:check` 通过，扫描 **7,569** 篇 MDX。
- `pnpm content:prepare` 与 `next build` 通过，生成 **8,451** 个静态页面，完成 TypeScript 检查；`prune-segment-cache`、`emit-legacy-blog-redirects` 与 `check-i18n` 通过（717 个本地化页面、7,569 篇文章及旧链接、三语 RSS）。
- 只读核验 `out/` 下三语成页：均有 **7** 个二级标题、**3** 张表（数据行 `[6, 6, 4]`）、**4** 条收入线、**6** 条风险、**9** 个去重外部来源链接、**51** 项关键数据标记全命中、**0** 处裸粗体符号、正文内 **0** 个语言切换器（全站仅保留顶部响应式语言下拉框）；`canonical`、`hreflang`、分类索引、博客索引、旧链接重定向与三语 RSS 均通过。未启动预览服务器或浏览器，未自动提交。 [静态核验记录](static-checks.json)
