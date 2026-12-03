# World Liberty Financial 与 USD1 三语复核

2026-12-03

这篇文章收录于「思考」。三语保留原稿对短期去杠杆和长期分发成本的判断。WLF 处理了迫近的清算风险，代价是国库失去易变现的 ETH。USD1 的高成本分发和池内流动性问题仍在。中文基线为附件原文，英文、日文基线为核对事实后的完整初译。

| 语言 | 成稿 | 基线 | 逐行对照 |
| --- | --- | --- | --- |
| 简体中文 | [MDX](../../../content/blog/2026/thoughts/world-liberty-financial-eth-sale-usd1-net-spread.mdx) | [附件原稿](baseline.zh-CN.md) | [改前改后](comparison.zh-CN.diff) |
| English | [MDX](../../../content/blog/2026/thoughts/world-liberty-financial-eth-sale-usd1-net-spread-en.mdx) | [初译](baseline.en.md) | [改前改后](comparison.en.diff) |
| 日本語 | [MDX](../../../content/blog/2026/thoughts/world-liberty-financial-eth-sale-usd1-net-spread-ja.mdx) | [編集前の訳稿](baseline.ja.md) | [変更前後](comparison.ja.diff) |

## 数据与判断校对

- **出售规模和损益。** 首批 **12,121 ETH 等值**包含约 10,600 ETH 与 1,378 mETH。全段约 **19,308 ETH 等值**包含 17,787 ETH 与同一批 mETH。用估算成本 3,244 美元、均价 1,652 美元复算亏损 **3,074 万美元（约 49%）**。原稿把 **3,320 万美元**写作合计亏损，来源对应的是计入 SOL 的出售总所得。 [Bitquery 链上记录](https://bitquery.io/investigations/usd1-dolomite-pool-stuck-lenders) · [Lookonchain](https://x.com/lookonchain/status/2127939957155324409) · [CryptoSlate](https://cryptoslate.com/world-liberty-sacrificed-30-million-in-ethereum-value-to-unwind-its-risky-wlfi-borrowing-strategy/)
- **偿债与抵押物释放。** 11 月 28 日 WLF 公布估算清算线已由 **0.02 美元以上**降至约 **0.0063 美元**。12 月 1 日约 **252 万 USD1** 对应两笔还款的合计估计。随后独立移转约 **820 万 USD1** 债务至以 USDC 作抵押的账户，才释放 **49.9 亿枚 WLFI**。按各自截点保留 **743 万**和 **375 万 USD1** 的其余借款读数。**0.0064 美元**按出售所得除以释放数量复算，定义为规模比较基准。钱包净值取自原稿估值快照，1,167 万美元为 LP 和借贷净头寸的估值。 [WLF 债务披露](https://x.com/worldlibertyfi/status/2127788658308546775) · [Bitquery](https://bitquery.io/investigations/usd1-dolomite-pool-stuck-lenders) · [OwlChart](https://owlchart.com/journal/02-12-2026-usd1-got-its-stolen-money-back-and-a-london-data-centre-just-signed-up)
- **供应、价格与年化。** 附件只有图表占位符。正文改用 **11/27–12/1** 同日收盘对照表，供应按次日 00:00 UTC 取值，价格采用 Binance 现货日线。用同口径复算 10 月 6 日阶段高点 **44.69 亿枚**至 12 月 2 日末 **24.08 亿枚**，降幅 **46.1%**，11 月 28 日流通量净减约 **2.58 亿枚**。按美元锚定代币面值流通供给统一排名，USD1 位列第八。10 月 31 天估算收入合计 **1,208.89 万美元**，当月平均流通量约 **41.63 亿枚**，隐含简单年化 **3.48%**。按 3.5% 计，当前月毛收入约 **702 万美元**，ETH 亏损约等于 **4.4 个月**，与 10 月平均流通量相比相差约 **6,141 万美元／年**。 [DefiLlama 供给序列](https://stablecoins.llama.fi/stablecoin/262) · [DefiLlama 收入序列](https://api.llama.fi/summary/fees/world-liberty-financial?dataType=dailyRevenue) · [Binance 日线](https://data-api.binance.vision/api/v3/klines?symbol=WLFIUSDT&interval=1d&startTime=1795737600000&limit=5)
- **利差、储备和监管。** 4 月存贷款利率用于压力测算，复算 **−6.93** 与 **−26.5 个百分点**，整体净利润率仍缺乏足够披露。10 月 31 日 BitGo 简单覆盖率约 **100.74%**，计入当时暂受限代币后报告盈余 **454,379 美元**。11 月 28 日的市场折价及 Dolomite 提现受限各自列证，并保留后续储备鉴证的观察项。OCC 的有条件批准日期为 **2026-08-14**，与银行获准开业分列。《GENIUS Act》及 OCC 最终规则按公告于 **2027-01-18** 生效。 [Dolomite 利率说明](https://docs.dolomite.io/guide/stats) · [BitGo 10 月鉴证](https://landing.bitgo.com/rs/552-OGK-141/images/USD1_Reserve_Attestation_Report_October_2026.pdf) · [OCC 初步批准](https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2026/cd1385.pdf) · [OCC 规则公告](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html)

[来源及复算记录](source-checks.json)包含各 UTC 日数值、输入、公式结果和附件哈希。三档情景仍沿用原稿的条件和基准年收入 **7,000 万–8,500 万美元**区间。该区间是作者情景估算。若把 **20 亿–25 亿枚**两个端点都按 3.5% 直接外推，对应 **7,000 万–8,750 万美元**的毛储备收入。

## 表达复测

中文使用 `lieflat-less-ai-tone`。统计口径从约 2,800 到 3,300 汉字，脚本识别的段落从 29 到 27，均为 8 个标题（含主标题）。新增文字主要用于明确交易和数据来源。逐条判读了改前 **45** 条和改后 **36** 条语义候选。

| 项目 | 改前 | 改后 | 处理 |
| --- | ---: | ---: | --- |
| 翻案句式 | 4 | 0 | 将「不是一次主动的资产配置」改成对出售时点与目的的直接叙述 |
| 提示语冒号 | 3 | 0 | 删除「结论」和「答案是」式提示，保留后续判断和证据 |
| 正文结论型冒号 | 7／10 | 0／0 | 将交易效果、成本和供给变化写入句子。其余三处是版式或普通导语 |
| 同义换称候选中的有效命中 | 6／17 | 0／18 | 统一用流通量、国库持仓、减债和抵押物等术语 |
| 句首连接词、过长前置定语 | 各 1 | 各 0 | 直接交代 11 月回购，拆开规模与渠道成本的关系 |
| 顿号枚举候选 | 1 | 3 | 改后保留交易合计的币种列、四类渠道成本和四项业务关系 |
| 清单导语 | 1 | 1 | 保留「接下来盯六个指标」及完整清单 |
| 最长可判定的承接链 | 4 | 2 | 改后有 9 组源链接遮挡段尾，标记为无法判断 |
| 句长变异系数 | 0.806 | 0.610 | 粗筛双句相似度 6.90→18.52／百段，无三句同构候选 |

检测还记录了一项「反映／说明」粗筛，排名段改为直接列事实。完整命中及标签存档。 [改前检测](tone-before.json) · [改后检测](tone-after.json) · [改前语义](semantic-before.json) · [改后语义](semantic-after.json)

## 三语一致性

英文调整抵押品处置、资金利用率与年化的表述。日文统一「ETH 相当」「推定清算価格」「準備資産の総収入」等口径。独立复核逐段核对日期、单位、因果与比较关系，修正末批偿债笔数、贷款集中度的严格不等式及钱包估值来源。三篇的 7 节、6 张表、3 档情景、6 个观察指标和 39 处来源引用相互对应。三份逐行对照均可从各自基线复原成稿。

## 内容与构建检查

- `pnpm content:check` 通过，校验 7,551 篇 MDX。
- `pnpm build` 通过，生成 8,433 个静态页面。导出检查覆盖 717 个本地化页面、文章及旧链接和三语 RSS。
- 三语文章通过分类、canonical、hreflang、顶部语言下拉菜单、博客索引、旧链接和 RSS 的静态检查。收盘对照表的五组数值均按源数据验算。 [静态核验结果](static-checks.json)
