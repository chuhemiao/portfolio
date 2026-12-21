# Morfi Markets — Solana 观点市场的机制、融资与早期数据

## TL;DR

Morfi Markets 是 Solana 上的「观点市场」平台：它不预测「会发生什么」，而由真实资金决定「哪一边的拥护者更多」，没有预言机、没有管理员，市场按资金共识自动结算。项目于 **2026-12-17** 正式上线，并披露 **$2.5M** 融资（Solana Labs、Pharsalus Capital、Yellow.vc）。

- **规模仍处早期**：截至 2026-12-21 09:00 UTC，主网公开 API 可复算 **136 个市场**（121 已结算 + 15 交易中）、**189 个待启动提案**、**9 个毕业后代币**；累计成交约 **$227K**，交易中市场合计储备仅 **$166**，单个市场 **17–27 名**交易者。
- **注意力先到**：X 粉丝 **8,776**；上线推文 72,440 次浏览、Solana 官推 64,740 次浏览；12-17 单日项目 X 浏览量 **201,181**，为此前日浏览量中位数 2,675 的约 75 倍。
- **判断**：机制差异化和 Solana 生态分发是真的，但这仍是一个高风险的早期实验——流动性薄、可操纵性未经验证，且带有明显的赌博监管属性；适合跟踪，不宜按成熟预测市场来定价。

---

## 产品机制

Morfi 的核心不是给事实定价，而是给「哪一边更被资金支持」定价。任何人都能提出一个辩论——文化、体育、迷因、政治——并为某个结果背书；每个结果在独立的 bonding curve 上交易，买的人越多价格越高，官方明确说「价格不是概率，也没有上限」。当某个结果的资金份额领先并保持足够久，市场自动「同意」结果：没有预言机、没有裁判、没有管理员可以拍板，结算完全由链上资金状态触发（[Morfi 文档](https://docs.morfi.markets/concepts/resolution/index.md)）。

防操纵靠两条：**资金份额按时间平滑、逐步生效**，单笔大单无法把某个结果直接送到终点；**越接近结算，费用越高**。以当前 15 个交易中市场的共用配置为例：结算阈值为 **75%** 的资金份额，共鸣值每秒衰减约 0.02%（约 1 小时半衰期），平台买卖费各 **3%**、领取费 3%，奖池费买入最高 **6%**、卖出最高 **97%**——后者是对尾盘抛售落后方的直接惩罚（[Morfi 配置接口](https://docs.morfi.markets/api/market-configs)）。

盈亏结构上，每笔交易费用与失败方本金汇成奖池，获胜方按持有量瓜分；赢家拿回本金并分得奖池（[Prize pool & claims](https://docs.morfi.markets/concepts/claims/index.md)）。市场结算后，获胜结果「毕业」为独立代币：**95% 供应进入新的 AMM 池**、5% 锁定 60 天归国库；原市场最活跃的 10 名参与者分走该池一半创作者费（[Graduation](https://docs.morfi.markets/concepts/graduation/index.md)）。Launchpad 让早期背书者锁定未来交易费分成，推荐计划同时给积分与 USDC 分成（[FAQ](https://docs.morfi.markets/faq/index.md)）。

需要校正一个说法：官网的「no house edge」指没有庄家对赌，**不是没有费用**——当前配置买卖各 3% 的平台费、3% 的领取费和动态奖池费都照收。开发者侧，主网只开放 gas 赞助的 co-signer 交易，自付 gas 的 Trading API 目前仅在演示环境可用（[API Quickstart](https://docs.morfi.markets/api/index.md)）。

## 融资与团队

$2.5M 的融资公告与上线同日发布，投资方名单把 Morfi 放进了 Solana 的官方生态叙事。官方推文称「$2.5m raised, backed by top VCs and @solanalabs」（[X](https://x.com/morfimarkets/status/2133630712179810793)）；Dealroom 将本轮描述为种子轮，投资方为 **Solana Labs、Pharsalus Capital 与 Yellow.vc**，其中 Solana Labs 通过 Solana 孵化器支持团队（[Dealroom](https://dealroom.co/news/183006-solana-incubated-morfi-markets-launches-with-2-5m-in-funding/)）。Surf 项目数据记录了两名机构出资方与 2026 年 9 月的 Solana Incubator 孵化轮，但**未披露领投方、估值和资金用途**。

| 时间（UTC） | 事件 | 数据点 |
|---|---|---:|
| 2026-09 | Solana Incubator 孵化 | 早于融资披露约 3 个月 |
| 2026-12-06 | 主网最早市场创建 | 公开 API 记录 |
| 2026-12-14 | 宣布真实 USDC 交易 | X 推文 41,986 次浏览 |
| 2026-12-17 | 正式上线 + $2.5M 融资 | 上线推文 72,440 次浏览 |
| 2026-12-21 | 本报告数据快照 | 09:00 UTC |

团队共 **8 人**，集中在消费级 Solana 产品与移动端。创始人兼 CEO Cam M. 曾任高增长 Solana 消费应用的支付副总裁、Quizgecko 创始工程师（官网称其把产品带到 200 万用户），剑桥经济学与 UCL 机器学习背景；联合创始人 Lennart B.（CPO）有 10 年+ 移动端设计工程经验，Bohdan S.（CTO）曾做高吞吐 Solana 消费产品后端；CMO Adam 有 12 年营销机构经验（客户包含 Revolut），增长负责人 Luca 及工程团队补足其余职能（[Morfi 团队](https://morfi.markets/about)）。App Store 的开发者主体为 MYPROTOCOL LTD，应用评级 **18+**、内容标签「Frequent Simulated Gambling」，目前只有 3 条评分（5.0）（[App Store](https://apps.apple.com/us/app/morfi-opinion-markets/id6767833271)）。

## 主网活跃度

注意力已经到位，流动性还没有到位。主网公开 API 的逐市场汇总显示了极小的真实资金体量（截至 2026-12-21 09:00 UTC）：

| 指标 | 数值 | 口径 |
|---|---:|---|
| 已结算 / 交易中市场 | 121 / 15 个 | 合计 136 个 |
| 待启动提案 | 189 个 | 平均 3.5 个结果 |
| 毕业后代币 | 9 个 | Winners 列表 |
| 市场成交额（未含毕业代币） | $197,249.80 | 已结算 $157,240.90 + 交易中 $40,008.90 |
| 毕业后代币成交额 | $29,944.33 | 9 个代币合计 |
| 三项合计 | **$227,194.13** | 不含 demo / 测试网 |
| 交易中市场储备 / 奖池 | $166.04 / $763.37 | 15 个市场合计 |
| 单个交易中市场交易者 | **17–27 人** | 均值 23 人 |

交易者数为各市场申报的去重交易者数加总、未跨市场去重。平均而言，一个已结算市场只有 **$1,299.51** 成交额，一个交易中市场 **$2,667.26**；交易最活跃的「Aaron Rodgers: retire or play on?」也只有 **$8,255.08**、19 名交易者。15 个交易中市场的总储备只有 **$166**，摊到每个市场约 **$11**——这解释了为什么「资金共识」目前还没有多少真实资金可以凝聚（[Morfi 公开市场 API](https://api.morfi.markets/v1/markets?limit=100)）。

从品类看，成交额最高的是 memes（**$32,199.64**）、culture（$29,601.87）和 lifestyle（$29,131.10），最低的是 crypto（$12,505.93）；而 189 个待启动提案中文化类 48 个、政治类 39 个、加密类 23 个——供给端比成交端更「政治化」。

<chart item_id="morfi_category_volume"></chart>

社交热度则明显由上线事件驱动：项目 X 日浏览量在 11-20 至 12-12 的中位数为 2,675，12-17 上线日冲至 **201,181**，随后为 12-18 的 39,462、12-19 的 54,182、12-20 的 96,044（该序列共 28 个数据点，11-21、11-22、12-13 缺数据）。另需说明：官网首页显示一个 **$996K** 的站方统计，但页面未标注口径，且与主网 API 可复算的 $227K 不一致，本报告不采用该数。

<chart item_id="morfi_mindshare"></chart>

## 竞争格局

2026 年的预测市场已经是加密行业最热的赛道之一，Morfi 选择从「无法用事实裁决」的问题切入，绕开与巨头的正面竞争。Q3 2026 预测市场名义成交额达 **$194.1B**，环比增长 **75%**，美国受监管交易所占 89%；10 月单月成交额 **$123B**、环比 **+57.5%**，其中 Kalshi 约占 80%（[ChainCatcher](https://www.chaincatcher.com/en/article/2303257)；[ChainCatcher](https://www.chaincatcher.com/en/article/2300977)；[Phemex](https://phemex.com/news/article/prediction-market-volume-hits-record-123-billion-in-october-up-575-102618)）。资本层面，Kalshi 10 月以 **$40B** 估值融资 **$1B**，Polymarket 约 **$1B** 的融资因监管审查而延迟（[Dealroom](https://dealroom.co/news/183006-solana-incubated-morfi-markets-launches-with-2-5m-in-funding/)）。截至 12 月 19–20 日，Polymarket 未平仓合约约 **$1.63B**、Kalshi 约 **$125M**（Surf 预测市场数据）。

Solana 本地的竞争同样在升温：Jupiter Predict 在 11 月上线多结果组合「Combos」（[TradingView](https://www.tradingview.com/news/chainwire:d0e42c333094b:0-jupiter-launches-combos-for-jupiter-predict-bringing-multi-outcome-trading-onchain-amid-record-market-growth/)），Proto 在 12 月融资 **$5M**、提供最高 10 倍杠杆（[PANews](https://www.panewslab.com/en/articles/01a256db-0aa1-75fd-b71c-99faae11e31f)），Melee 10 月启动 beta（[Odaily](https://www.odaily.news/en/post/5213647)），Phantom 也在推进预测市场基础设施（[Solana Compass](https://solanacompass.com/news/morfi-markets-launches-solana-opinion-markets-app-with-25m-raise-backed-by-solana-labs)）。

| 维度 | Morfi Markets | Polymarket / Kalshi |
|---|---|---|
| 结算依据 | 资金共识，无预言机 | 现实事件结果 |
| 市场范围 | 主观观点：文化、迷因、体育、政治 | 可验证的事实型事件 |
| 规模参照 | 累计成交 $227K（上线约 4 天） | OI 约 $1.63B / $125M（12-19/20） |

Morfi 的差异是真实的：它把「没有标准答案」的话题做成了可交易市场，这是 Polymarket、Kalshi 结构上做不到的。代价也同样明显——它产生的不是「信息价格」，而是一个带杠杆感的情绪民意市场，其「真相」由资金决定（[Morfi 文档](https://docs.morfi.markets/concepts/opinion-markets/index.md)）。

## 风险与观察

Morfi 最大的风险不在技术，而在「谁来决定赢家」和「这算不算赌博」。第三方的安全页也仍把项目描述为测试网公测，并称独立安全审查是真实资金主网上线的前提，而 API 文档已描述主网交易——文档层面的不一致，使外部无从确认该前提是否已经满足（[Defiprime](https://defiprime.com/morfi-funding)）。

| 风险 | 依据 | 影响 |
|---|---|---|
| 资金操纵 | 风险披露书自述：资金充足的参与者或协同团体可累积某一结果的支配份额、触发结算，且结算后不可挑战（[风险披露](https://morfi.markets/risk)） | 低流动性下操纵成本低；当前交易中市场总储备仅 $166 |
| 结算与现实脱钩 | 无预言机，官方承认「结算可能事实上是错的」 | 长期可信度与争议风险 |
| 博彩监管 | App Store 标注 18+、Frequent Simulated Gambling；官方 FAQ 称「就按赌博来对待」（[FAQ](https://docs.morfi.markets/faq/index.md)） | 可能被要求地区限制、下架或披露义务；美国已有 Kalshi 在犹他被叫停（[Crypto.news](https://crypto.news/kalshi-suspends-trading-utah-federal-court-loss/)）、内布拉斯加州对 OG.com 和 Underdog 的诉讼（[ChainCatcher](https://www.chaincatcher.com/en/article/2313642)） |
| 合约、托管与准入 | Cantina 平台审计 + 内部审计，仍「持续开发」；管理员可改费用/阈值、升级程序、扫走逾期未领取奖金；内嵌钱包私钥由 Turnkey 托管（[风险披露](https://morfi.markets/risk)） | 智能合约、运营与中心化风险 |
| 代币经济尚虚 | 9 个毕业后代币合计市值 **$9,789.95**、每个持有人仅 1–3 人 | 毕业代币的流动性与「opinion rewards」尚无实际意义 |

**观察信号**（本报告设定的跟踪框架，不是预测）：① 周度成交额与单市场交易者能否从当前的十几二十几人跨过 50 人；② 189 个待启动提案的转化率；③ 是否出现大额资金在薄市场推动结算的案例；④ 监管、应用商店审核或地域限制的变化；⑤ 审计报告与任何代币/积分计划的正式披露。

## 结论

Morfi 用「资金共识」绕开了预测市场的预言机难题：不问现实真相，只问钱站在哪边。这让文化、迷因、体育等没有标准答案的话题第一次可以被系统化地交易，也解释了它为什么能获得 Solana Labs 的背书和 Solana 官推的转发。

但 2026-12-21 的数据仍然是一张机制演示：136 个市场累计成交 **$227K**、单市场十几到二十几名交易者、$166 的总储备——真实流动性尚未形成。在 75% 阈值、时间平滑与动态费用的设计被证明能挡住资金操纵、且「观点市场」找到监管可接受的存在形式之前，它更像一张早期期权，而不是一门可估值的生意。

**底线判断：** 把 Morfi 放进观察清单，盯住真实成交、单市场交易者数与监管定性这三个先行指标；在流动性出现数量级提升之前，不宜按成熟预测市场给它的机制溢价定价。
