# OpenHype 三语复核

2026 年 11 月 30 日 · 项目研究 · RWA

| 语言 | 基线 | 前后差异 | 成稿 |
| --- | --- | --- | --- |
| 简体中文 | [上传原稿](baseline.zh-CN.md) | [简中差异](comparison.zh-CN.diff) | [简中 MDX](../../../content/blog/2026/research/openhype-x-layer-tcg-gacha-custody-research.mdx) |
| English | [英文初稿](baseline.en.md) | [英文差异](comparison.en.diff) | [英文 MDX](../../../content/blog/2026/research/openhype-x-layer-tcg-gacha-custody-research-en.mdx) |
| 日本語 | [日文初稿](baseline.ja.md) | [日文差异](comparison.ja.diff) | [日文 MDX](../../../content/blog/2026/research/openhype-x-layer-tcg-gacha-custody-research-ja.mdx) |

## 数字与证据

| 核对项 | 处理结果 |
| --- | --- |
| 公测、支付及实物交付 | 保留 11 月底公测、自称 X Layer 首个原生 TCG、Cardfantasy Limited 在 BVI 注册、Privy、Stripe 配置、CGC、2–4 人对战、升级、实物配送和 Vault Cards。7 月 1 日为可核实的条款日期，五个月是日期间隔。送评和发货为公开功能，实际收款和履约规模待订单证明。按 FAQ 补充寄存卡不能回购、升级或交换。 |
| 12 个卡包 | 读取全部详情页。Pokemon Basic 详情及首页为 102%，原稿为 103%。Pokemon Great 详情最高估值为 $1,250，首页和原稿为 $1,150。正文以详情页为表格依据并保留两组来源值。$1 包和 $10 Basketball Elite 的保底均为 20%，其余 $5 及以上为 60%–70%。 |
| 回购与条件期望 | 102%–104% × 90% 得 91.8%–93.6%，毛差额为 6.4%–8.2%，实际收款还取决于是否有报价与结算币种。Pack Credits 无法提现，稳定币结算以具体报价为准。Basketball Starter 的 1% 是 $10–$50 档位。只在该档都按 $50 模拟时，未中该档的条件期望为 $0.52 ÷ 99% ≈ $0.5253，九折为 $0.4727。 |
| 核验范围 | HMAC-SHA512 的 1–100,000 抽取数及档位可复算。无限包的单卡选择规则及单卡概率缺独立重演依据。$1,000 Master 的 RARE 档 95%、$600–$1,000 保留。限量包的 Merkle 承诺及售罄后可重演单卡另列。 |
| 行业收入与估值 | 保留 Q3 $113M、Q2 $108M、上年 Q3 $37.6M，三家数值 $65.9M／$35.3M／$10.4M 合计 $111.6M，按估计总额复算约 98.8%。Pine 的 $433.5M 是卡包及相关费用毛额，$408.1M 含回购与实物赎回，毛利 $25.4M、约 5.9%。原稿 $635M／90.6%／6.7% 标为累计估计。CARDS 保留作者的行情快照，按 $0.1601 和 $0.3825 算得约 58.1% 回撤。 |
| 链和社群读数 | 保留原稿 X Layer 快照，另列同日 DefiLlama 滚动读数。原稿 3.3 万活跃地址与另读的 9,719 分别标注。Discord、X 首帖、浏览、赞和 12 月 2 日 08:00 香港时间活动按原稿快照保留。100 U 体验仅作一例，12 月 4 日限部分市场的周年商品排期。 |
| 团队、权利与结论 | 官网自报 300 万次鉴定和 250 万以上用户，修正原稿的 300 万注册。OpenHype 任职时间及应用评分保留为原稿履历和店面观察。条款 3.2、7.4、7.5、8.2–8.4 及 BVI 仲裁分别落到付款、替换、证据和争议条件。保留五项风险、三项监控信号和「先看销量及金库」的投资判断。 |

三语均区分平台自述、原稿观测、计算情景和可复核的公开证据。保留原始市场快照，公式以及 12 个详情页的具体采样值可直接查阅。 [计算与来源](source-checks.json) · [OpenHype FAQ](https://openhype.com/faq) · [服务条款](https://openhype.com/terms) · [CryptoRank](https://cryptorank.io/insights/analytics/on-chain-trading-card-games-revenue-hits-113m-in-q3-2026) · [Pine Analytics](https://pineanalytics.substack.com/p/collector-crypt-quarterly-report-fbe) · [LegitApp](https://legitapp.com/about)

## 表达复测

简中直接写清报价、库存、期间和可核验范围。保留卡包和竞品表、原有章节与观察条件。英文调整升级和回收的说法，日文统一「評価額」「買い取り」「出金」的用法。三语均按本语言语法处理。

| 指标 | 改前 | 改后 |
| --- | ---: | ---: |
| 翻案腔（脚本） | 0 | 0 |
| 句首连接词（脚本） | 1 | 0 |
| 过长前置定语（脚本） | 1 | 0 |
| 顿号并列（脚本） | 16 | 8 |
| 结论提示冒号（语义） | 6 | 0 |
| 同义重命名（次数／候选段） | 4／23 | 0／20 |
| 最长明确承接（候选接口） | 4 | 4 |
| 高度同构三连（语义） | 0 | 0 |
| 句长变异系数 | 0.525 | 0.665 |

62 条改前和 39 条改后候选均留档。保留价格和地域清单、功能名称以及原稿必要的限制用语。跨表或只剩来源名的衔接候选标为无法判断。统计用于版本对照。 [改前检测](tone-before.json) · [改后检测](tone-after.json) · [改前语义](semantic-before.json) · [改后语义](semantic-after.json)

## 研究地图与验收

- 新增一张 RWA 项目卡及官方品牌图标、三语描述、一个源语 registry 条目。沿用目前的项目数据模块。旧卡片同步脚本还在读取已迁移的组件数组，本次按现行数据路径同步。保留原有 2,873 条项目及候选清单。
- 独立复核了三语 7 节、两张表、5 项风险和 3 项监测信号。采纳两处统计口径澄清，明确 Q3 同比主语和 $635M 的累计毛额口径。
- `pnpm content:check` 通过 7,533 篇，`pnpm build` 生成 8,415 个静态页面。Turbopack 报告 5 条既有文件匹配范围警告。`pnpm typecheck` 通过。研究 logo 检查通过 2,824 个项目。
- 审计刷新最近 100 篇。本研究三语按完整深度模板仍为 `needs-upgrade`。每语均有 32 个独立的外部 URL 和两张表，篇幅、表格行数与标准章节数量尚未达到完整模板门槛。
- 核对三个研究入口对应实际同语文章、博客分类、RSS、canonical、每页单个可见语言下拉、每页三个语言对应链接和图标字节。 [静态核对](static-checks.json)
