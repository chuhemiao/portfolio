# ApeCoin 跨链背书事件三语复核

2026-12-03

这篇文章归入「思考」。三版都保留原稿对损失承担者及 APE 核心资产地位的判断。技术段落采用公开事件复盘的口径，保留记账异常、抵押缺口和处置影响。中文基线保留原稿数据和判断，操作过程改为机制摘要，附件原文以 SHA-256 留存核对依据。英文和日文基线为事实校对后的完整初译。

| 语言 | 成稿 | 基线 | 逐行对照 |
| --- | --- | --- | --- |
| 简体中文 | [MDX](../../../content/blog/2026/thoughts/apecoin-apechain-inflation-dilution-and-backing.mdx) | [中文基线](baseline.zh-CN.md) | [改前改后](comparison.zh-CN.diff) |
| English | [MDX](../../../content/blog/2026/thoughts/apecoin-apechain-inflation-dilution-and-backing-en.mdx) | [初译](baseline.en.md) | [改前改后](comparison.en.diff) |
| 日本語 | [MDX](../../../content/blog/2026/thoughts/apecoin-apechain-inflation-dilution-and-backing-ja.mdx) | [編集前の訳稿](baseline.ja.md) | [変更前後](comparison.ja.diff) |

## 数据与事实校对

- **账面量和供应。** 早期公告确认停链，技术归因来自 Quit 的独立说明。Figge 的对账更新采用 **12 月 2 日 23:40 UTC** 左右的时点。**2.68 亿枚**为 ApeChain 的异常账面余额，团队报告约 **1.30 亿枚**已冻结，约 **1.38 亿枚**在以太坊侧释放。Figge 披露的约 **12.6 亿枚**是临时跨链账面量，以 **10 亿枚**加约 **2.68 亿枚**得到的算术估计为 **12.68 亿枚**。以太坊 ERC-20 供应仍为 **10 亿枚**。移除和补足以承诺写入，两项完成后才可按目标恢复背书。 [ApeCoin 停链公告](https://x.com/apecoin/status/2128238314461577236) · [Quit 说明摘要](https://www.techflowpost.com/en-US/newsletter/147937/yuga-labs-quit-apechain-native-yield-exploit-update) · [Figge 更新](https://x.com/mfigge/status/2128275785756901426)
- **损失承担。** **1.38 亿枚 × 0.0715 美元**约为 **987 万美元**的事发时名义价值。约 **4,432 ETH**、当时约 **730 万美元**是已追踪的卖出所得。按 **1.5 亿枚**初始公司配额复算 **92%**，保留单列的 **8,000 万枚**创始人配额和 **4.7 亿枚**生态 Treasury 与资源配额。若以生态金库补偿公司，社区会承担资源成本，固定供应下持有比例的分母仍为 **10 亿枚**。 [PeckShield 资金追踪](https://x.com/PeckShieldAlert/status/2128306403995713939) · [官方供应和分配](https://apecoin.com/)
- **价格窗口。** 统一采用 Binance 的 UTC 日收盘与 **12 月 3 日未收盘**快照。以 **0.0713**、**0.0574**、**0.0528 USDT**复核 12 月 1 日、2 日与 3 日盘中读数，盘中低点改为 **0.0513 USDT**。原稿的约 26% 降幅对应 **12 月 1 日收盘至 12 月 3 日盘中约 25.9%**，两端约相差 **1,850 万美元**估算市值。对齐 7 天、30 天、13 周前的 UTC 日收盘，跌幅分别为 **26.9%、52.3%、62.8%**。用同批 ETH 数据保留大盘因素。**26.70 美元**的历史高点单列 CoinGecko 口径。 [Binance APE 日线](https://data-api.binance.vision/api/v3/klines?symbol=APEUSDT&interval=1d&startTime=1788393600000&limit=93) · [Binance ETH 日线](https://data-api.binance.vision/api/v3/klines?symbol=ETHUSDT&interval=1d&startTime=1796083200000&limit=3) · [CoinGecko](https://www.coingecko.com/en/coins/apecoin)
- **链上经营。** DefiLlama 截至 12 月 1 日的 30 个日值合计 **9,676 美元**链手续费。对齐同日 TVL **约 162 万美元**、稳定币规模 **约 28.2 万美元**。以 **5,280 万美元**市值口径，TVL 与简单年化费用的比值分别约 **32.6 倍**和 **449 倍**。保留事故发生前经济规模偏小、价格长期承压的判断。 [TVL 序列](https://api.llama.fi/v2/historicalChainTvl/ApeChain) · [稳定币序列](https://stablecoins.llama.fi/stablecoincharts/ApeChain) · [链手续费序列](https://api.llama.fi/summary/fees/apechain?dataType=dailyFees)
- **限制范围与治理。** 分列排序器、受影响的跨链路径和各交易所公告。Bithumb 暂停充提，现货保持交易。Otherside 的一次发布延期，**12 月 4 日 18:00 UTC**为资产返还提议的截止时点。APE 仍是原生 gas 资产，原 DAO 的持币投票已随 AIP-596 结束。对 ApeChain 采用链名，原稿的 L2 称呼由 Arbitrum 的 L3 资料校正。 [Figge 更新](https://x.com/mfigge/status/2128275785756901426) · [Bithumb](https://feed.bithumb.com/notice/1656013) · [AIP-596](https://snapshot.box/#/s:apecoin.eth/proposal/0x8c9d5d3c920498a36d780b1f219333b667fc48e453ad5a80d429c84c35933d71) · [Arbitrum](https://blog.arbitrum.io/arbitrum-chain-use-cases-a-summary-for-builders/)

[来源与复算记录](source-checks.json)留有市场观察点、30 日手续费明细、报价换算和事件分项。冻结额与转出额采用披露的约数。两个待兑现动作及返还提议均保留当时状态。

## 表达复测

中文以 `lieflat-less-ai-tone` 对发布基线和成稿复测。两版均识别为 18 个段落和 7 个标题（含主标题）。逐条复核改前 **36** 条、改后 **23** 条语义候选。

| 项目 | 改前 | 改后 | 处理 |
| --- | ---: | ---: | --- |
| 翻案句式 | 3 | 0 | 直接归属链级记账及原生代币供应，保留官方短引语 |
| 提示语冒号 | 2 | 0 | 将提示句换成具体判断，标题冒号属于版式 |
| 正文结论型冒号 | 1／7 | 0／0 | 原稿余下冒号用作时间、比例、标签或引出问题和清单 |
| 出现同义换称的候选段 | 7／15 | 0／12 | 统一异常余额、抵押缺口、补足和估值折价，改前共识别 9 次换称 |
| 前置话题壳、过长定语 | 各 1 | 各 0 | 直接写跨链 APE 能否兑现的条件 |
| 顿号并列候选 | 7 | 0 | 将部分服务限制和关键条件写成完整句子，保留对应事实 |
| 最长可判定的承接链 | 4 | 1 | 后稿有 10 个接口的段尾被来源标签遮挡 |
| 句长变异系数 | 0.638 | 0.490 | 粗筛双句同构从 11.11 到 16.67／百段，两版均无三句同构候选 |

原稿「这意味着」一项按技能标为已否决，所在段落随责任归属及时间窗的复核改写。 [改前检测](tone-before.json) · [改后检测](tone-after.json) · [改前语义](semantic-before.json) · [改后语义](semantic-after.json)

## 三语一致性

英文统一处理异常余额、抵押补足与持仓估值。日文核对「担保の裏付け」「補填」「評価損」等词义和万、亿单位。独立复核确认三版的 6 节、2 张四行表和 33 处引用逐一对应。复核后将停链公告统一归于 ApeCoin 官方账号，确认使用限制适用于 ApeChain 与受影响的路径，并在结论标出更新的 UTC 时点。三份差异均从基线重放并逐字核对成稿。

## 内容与构建检查

- `pnpm content:check` 通过，校验 7,554 篇 MDX。
- `pnpm build` 通过，生成 8,436 个静态页面。导出检查涵盖 717 个本地化页面、文章、旧链接和三语 RSS。
- 静态检查核对了每语的 52 个重点文本值、分类、博客索引、canonical、hreflang、顶部语言下拉菜单、旧链接和 RSS。 [静态核验](static-checks.json)
