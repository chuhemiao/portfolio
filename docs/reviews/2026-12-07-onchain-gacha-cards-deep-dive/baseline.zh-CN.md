# 链上 Gacha 卡牌赛道——产品、单位经济与分发深度研究

## TL;DR

这生意实质上是把实物卡牌变成可即时结算的流动性产品，而不是单纯“卖卡”。2026 年 5 月，头部七个平台的 gacha 月流水达到 **$230M**，同比增长约 **7 倍**，Solana 占 **64%**；Collector Crypt 10 月单月净收入 **$18.8M** 见顶，11 月随加密市场一起跌到 **$6.9M**，截至 12 月 7 日的过去 30 天只剩 **$6.5M**。收入高度集中：CC 与 Courtyard 合计占已披露头部收入的约 **九成**。

真正的问题在收入质量：CC 约 **92%** 的销售额通过即时回购返还给用户，真实二级市场累计换手不到 **$500 万**（对 $635M 累计流水），本质上是 **6–10% 留存率（hold rate）** 的手续费模式；规模越大、单包价格越贵，hold 越低（10 月 8.7% → 11 月 5.9%）。竞争焦点已从“谁有好卡”转向“谁有分发”：Pump.fun、Jupiter、Solflare、Trust Wallet、OpenSea、Rarible 都在接入 CC 的 packs，Underdog、OG.com 这类主流或博彩 App 则把 rips 做成自有功能。

**判断：** 纯 gacha 站点会被压缩成供应和白标层；能留下的是托管与评级供应链、定价与风控、分发入口、合规运营四层。未来 6–12 个月是整合期，不是品类扩张期。

---

## 市场地图：四种模式，边界正在消失

先看这张图本身。它的口径是**过去 7 天 X 提及量 × 浏览量**（@marki_exo），但把四类不同的东西画在了同一张坐标上：实物托管型抽卡、纯数字抽卡、钱包和市场上的分发层，以及主流博彩或 DFS 的卡牌 rips。这恰恰是赛道最重要的结构性事实——**gacha 正在从独立品类变成别人的功能**。

| 图上位置 | 特征 | 代表项目 | 产品解读 |
|---|---|---|---|
| 左上：高浏览、低提及 | 品牌曝光强，讨论少 | Trust Wallet、Binance Wallet、MNSTR、Rarible、MoonShot | 渠道和品牌驱动，用户“看到”而非“讨论” |
| 右上：双高 | 浏览与提及都高 | Underdog Rips、Courtyard、Renaiss、OG.com Rips、Rip Cars | 真实叙事与传播，主流品牌进场 |
| 右下：高提及、低浏览 | 讨论多，触达低 | Collector Crypt、Deadstock、BlockRips、Tilt Rips、Slabz | 社区、任务、积分驱动，单次提及的传播效率低 |
| 左下：双低 | 长尾 | Packly、Rip Station、GEMINT、YourGrails、Rafux | 供给过剩，获客困难 |

按图读数，最值得注意的三个点：**浏览量最高的是 Underdog Rips（接近 100 万），不是任何一家加密原生 gacha**；**提及量最高的是 Courtyard（约 1.3K）**；而收入最高的 Collector Crypt，浏览只有约 6 万、提及约 950 次。注意力、收入、留存三者并不重合，这是后面所有判断的起点。

规模上，2026 年 5 月是明确的峰值：Top 7 平台 gacha 流水 **$230M**，同比约 **7x**，Solana 占 **64%**，Collector Crypt 在 5 月底累计成交突破 **$10 亿**。[Solana Compass 引 Decrypt](https://solanacompass.com/news/tokenized-trading-card-market-hits-230m-in-may-as-solana-claims-64-of-gacha-volume) 作为参照，Whatnot 2025 年直播 GMV 超过 **$80 亿**、月均约 **$6.7 亿**，链上 gacha 峰值月流水约为其三分之一。[Whatnot 2026 报告](https://www.valueaddedresource.net/whatnot-2026-live-selling-report/)

但峰值之后是快速去杠杆。按 DefiLlama 的协议口径（净额，已扣回购），Collector Crypt 月度净收入从 10 月的 **$18.84M** 掉到 11 月的 **$6.86M**（-64%），Courtyard 从 5 月的 **$6.73M** 一路降到 11 月的 **$1.90M**（-72%）。同期 BTC/ETH/SOL 90 天分别下跌 **38.8%/39.4%/39.3%**，BTC 现价 **$48,101**（2026-12-07）。[DefiLlama](https://defillama.com/protocol/collector-crypt)

<chart item_id="gacha_monthly_revenue"></chart>

这张图的信息不是“两家都在跌”，而是**两家跌的节奏不同**：Courtyard 在 5 月就见顶，之后逐月下台阶；CC 在 10 月才见顶，然后一次性崩塌。前者更像收藏品市场的均值回归，后者更像加密风险偏好的高 Beta 资产。

一个反直觉的对照：**链上 gacha 在跌，实物卡牌市场却在涨**。Pokémon 公司在 2026 年 3 月底前累计生产超过 **850 亿张**卡牌，过去一个财年约 **100 亿张**；PSA 2025 年评级超过 **1,900 万张**（2020 年只有 200 万张）；一张 PSA 10 Pikachu Illustrator 在 2026 年 2 月拍出 **$1,649 万**；2026 年有近 **70 张**卡牌成交价超过 **$100 万**。[Solana](https://solana.com/news/tokenized-cards-and-physical-collectibles) [Courtyard](https://courtyard.io/blog/post/courtyard-unwrapped-2026)

所以这个赛道的需求不是“卡牌需求”，而是“用卡牌承载的加密流动性需求”。卡牌是标的，crypto 才是 beta。

## 产品循环：Turbo 模式与 92% 回购

把任何一个 gacha 产品拆开，都是同一个五步循环：**选包 → 开包 → 揭示 → 处置（持有/回购/赎回）→ 再开**。真正的产品差异在第三步和第四步之间。

Collector Crypt 的设计最典型：所有 33 个机器配置都默认开启 `turboMode`，用户抽到卡后系统按“保险估值”的 **85–93%** 自动回购，USDC 几秒内到账。一个 $1,000 的 Grail 包，页面显示卡片期望价值 **$1,015**（+1.5%），但 turbo 按 93% 结算，用户实际拿回 **$944**（-5.6%）。卡片 EV 高于包价、包价高于现金回报——用户看到的是第一个比较，平台赚的是第二个。[4 Pillars](https://research.4pillars.io/en/research/collector-crypt-has-no-collectors)

这套设计的直接结果，是“流水”和“需求”脱钩：

| 季度 | 开包销售额 | 回购支出 | 回购/销售 | 协议净收入 | 净留存 |
|---|---:|---:|---:|---:|---:|
| 2025 Q3 | $73.1M | $64.8M | 88.6% | $11.46M | — |
| 2025 Q4 | $115.6M | $106.7M | 92.3% | $9.44M | ~8.2% |
| 2026 Q1 | $146.2M | $133.8M | 91.5% | $12.68M | ~8.7% |
| 2026 Q2 | $400.8M | $368.4M | 91.9% | $32.75M | ~8.2% |
| 2026 Q3 | $433.2M | $398.8M | 92.0% | $34.75M | ~8.0% |
| 2026 Q4（至 10/18） | $105.1M | $94.7M | 90.1% | $10.43M | ~9.9% |

数据：DefiLlama 季度损益，转引自 [kkdemian](https://www.kkdemian.com/en/blog/physical-tcg-collector-crypt-courtyard-revenue-token-value-capture-en)。

**92% 的销售额在几秒内回到用户钱包，再被拿去开下一包。** 这是同一笔钱在系统里循环，而非 92% 的“复购率”。真实二级市场呢？截至 2026 年 6 月，CC 累计 $635M 流水里，平台内 P2P 交易只有 **$82.3 万**，eBay 上 CC 托管卡的累计成交 **$340 万**；eBay 占 gacha 流水的比例从 2025 Q1 的 **1.23%** 降到 2026 Q2 的 **0.10%**；按价值计，只有 **2.9%** 的卡值被真正赎回到线下。[4 Pillars](https://research.4pillars.io/en/research/collector-crypt-has-no-collectors)

这带来三个产品后果：

1. **默认选项决定用户类型。** Turbo 默认开启，用户就不会去浏览、比价、凑套；平台优化的是“单位时间开包次数”，不是“收藏深度”。
2. **GMV 不是需求指标。** 同一批卡、同一批钱在循环，GMV 可以很大，但净留存只有 6–10%。真正该看的是净收入/包、赎回率、真实二级换手。
3. **库存风险被藏在“收入”里。** DefiLlama 的 revenue 已扣回购，但**未扣卡片采购、评级、仓储成本**。5.8–10% 的 hold 是“净留存”，不是净利；用户留下的卡，平台要用真金白银补库存。Phygitals 过去 30 日费用为 **-$6.7 万**，就是回购支出超过开包收入的直接案例（DefiLlama，2026-12-07）。

Courtyard 走的是另一条路：不做 turbo 默认，做**托管 + marketplace + 多品类**。2026 年 1 月 1 日到 11 月 23 日，Courtyard 被开掉 **1,200 万包**，并新增手表（3 月）、硬币（6 月）、球鞋（9 月）三个品类；它还做平台级 “bounty chase”（提前公布藏在高价包里的稀有卡）和年度 Unwrapped 回顾，明显是在补“收藏者循环”。[Courtyard](https://courtyard.io/blog/post/courtyard-unwrapped-2026)

但数据也很残酷：Courtyard 的净收入从 5 月 **$6.73M** 降到 11 月 **$1.90M**，同期 30 日成交量还有 **$40.2M**。**收藏者循环更健康，但 monetization 更弱**——这是赛道里最典型的产品市场契合（PMF）与钱包体量之间的错配。它也解释了单包结构差异：Courtyard 用 1,200 万包做出约 **$43M** 的 2026 年净收入，单包净留存约 **$3.6**；CC 的 $250/$1,000 高价包占约 **80%** 的量，单次开包净留存高一个数量级——前者是“大众化彩票”，后者是“高客单赌场”。

## 竞争格局：规模在 CC，注意力在分发层

按当前 30 日净收入排，赛道是一个“一超一强、长尾极薄”的结构：

| 平台 | 链 | 模式 | 30d 净收入 | 融资/代币 | 分发 |
|---|---|---|---:|---|---|
| Collector Crypt | Solana/Base/Robinhood/Arbitrum | gacha + 即时回购 + marketplace | **$6.48M** | $1.9M 预售；$CARDS | Pump.fun、Jupiter、Solflare、Trust、OpenSea、Rarible |
| Courtyard | Polygon | 托管 + marketplace + 多品类 packs | **$1.92M** | $37M（$7M 种子 + $30M A 轮） | 自有 App/Web、 marketplace |
| Gemint | — | gacha | $0.41M | — | — |
| Gacha TCG | — | gacha（约 23% 留存） | $0.37M | — | — |
| Beezie | Flow/Solana | 托管 + Claw 抽卡 | $0.25M | — | Brink's 托管 |
| Phygitals | Solana | 托管 + gacha + Fanatics 店 | **-$0.07M** | 无 VC，自筹 | Fanatics Collect、创作者包 |

数据：DefiLlama，2026-12-07；净收入已扣回购，未扣卡牌采购成本。

<chart item_id="gacha_30d_revenue"></chart>

CC 与 Courtyard 合计占已披露头部收入的约 **90%**；从第三名 Gemint 起，单月收入都不到 **$50 万**。这不是“百花齐放”，而是**供给严重过剩、需求高度集中**。

CC 的护城河是**规模 + 分发**：130,000 张已代币化卡牌、累计 **$16 亿**成交、4.5M 次开包、2.2 万累计用户；但 2026 年 5 月的日活只有约 **420**，前 5 个钱包贡献了 **50.4%** 的开包。[Solana](https://solana.com/news/tokenized-cards-and-physical-collectibles) [4 Pillars](https://research.4pillars.io/en/research/collector-crypt-has-no-collectors) 这是一个“少数高频玩家 + 大量一次性用户”的结构，不是收藏者社区。

Courtyard 的护城河是**收藏者资产 + 多品类 + 无币**：12M 包、手表/硬币/球鞋、$37M 融资、Polygon 上的 marketplace。它的问题不是产品，而是**需求端在缩**：5 月之后月收入下台阶，说明纯 marketplace 模式在 crypto 熊市里缺少“再来一包”的成瘾回路。

Phygitals 是另一个值得关注的样本：累计 **$2.5 亿**成交、**10 万+** 张卡、**52 万**件售出，靠 Fanatics Collect 的店中店触达传统收藏者，不靠 VC；但 DefiLlama 上 30 日费用为负，说明**库存/回购风控**才是这个生意的生死线。[FinanceFeeds](https://financefeeds.com/how-phygitals-is-bringing-real-world-collectibles/)

图中其余项目——Packly、Rip Station、GEMINT、YourGrails、Rafux、Cardz、Godpack、Clutch Packs 等——30 日收入均低于 **$50 万**，且多为单一品类或单一社区，暂不构成竞争变量。右下角那一簇高提及、低浏览的项目（Deadstock、BlockRips、Tilt Rips、Slabz），大概率是任务、积分或空投驱动——讨论不等于需求。

## 分发战：钱包、市场与博彩 App 正在吞掉品类

2026 年下半年最重要的事，不是又多了几家 gacha，而是**分发方开始直接接入 gacha**：

- **6 月**：Solflare Packs 上线，CC 供包，Solflare 称有 400 万月活。
- **10 月**：Pump.fun 接入 CC，单日给 CC 带来约 **$140 万**收入。[KuCoin](https://www.kucoin.com/news/flash/collector-crypt-achieves-1-4-million-in-daily-revenue-driven-by-pump-fun-integration)
- **11 月 25 日**：Trust Wallet 上线 CC 的收藏包；同一天，Binance Wallet 通过 Renaiss 上线 Gacha 盲盒，支持实物卡链上确权，但初期不支持赎回、且按地区/账户灰度。[ChainCatcher](https://www.chaincatcher.com/en/article/2307870)
- **12 月 4 日**：OpenSea 上线 Pack Rips，由 CC 供包；同一天 Rarible 在 Solana 重启，用 CC 的 Pokémon Gacha 做首发。[Genfinity](https://genfinity.io/2026/12/04/rarible-tokenized-collectibles-impossible-solana-gacha-varible/)

这条时间线的含义很清楚：**CC 正在变成“packs-as-a-service”**。钱包和市场负责用户、支付、信任，CC 负责库存、定价、履约。对 CC 来说，这是规模化的最短路径；对赛道来说，这是 take rate 的长期压缩——10 月 8.7% 的 hold，11 月已经降到 **5.9%**。

与此同时，主流/博彩 App 从另一侧切入：

- **Underdog Rips**：DFS 品牌 Underdog 的卡牌 rips，只在美国 App 内提供，除 Nevada 外全州可用、加拿大不可用；赔率实时披露，开包后 24 小时不操作就按 FMV 自动卖回。11 月 24 日上线 2.0 “Rips Games”（Pack Pinball、Putt-Putt），把揭示环节游戏化。[Underdog](https://help.underdogsports.com/en/articles/16597428-what-is-underdog-rips)
- **OG.com Rips**：在线博彩平台 OG 的 rips，18+、美国合规用户；开包不需要 KYC，但提现/发货需要 KYC；赔率展示、回购窗口、社交分享一应俱全。[OG.com](https://og.com/learn/og-rips-how-to-get-started)
- **Tilt Rips**：以 iOS/Android App 为主，直接以 “TCG Pack Opening” 品类获客。

这解释了图上为什么 **Underdog Rips 的浏览量接近 100 万**：它属于一个已经拥有支付、合规、运动受众的分发机器，而非单纯的 crypto 产品。**真正的竞争对手是钱包、市场和博彩 App，并非另一家 gacha 网站。**

对 PM 的启示：如果你在做 gacha 创业，继续买 X 流量、做积分、堆长尾，是最差的策略；要么成为别人的 supply（API/白标/库存），要么占据一个分发入口（钱包、市场、垂类 App），要么做分发方做不了的事（托管、评级、保险、定价指数）。

## 风险与情景

**监管风险是第一位，不是第四位。** 付费随机包 + 实物价值 + 即时现金回购，在大多数司法辖区都接近赌博或抽奖的法律定义。OG.com 和 Underdog 已经在用“18+、州级可用性、赔率披露、KYC 提现”这套合规框架运营；反观一些 crypto 原生站点，公开宣传“无 KYC 提现”（BlockRips 首页），这在主流市场是明显的监管靶子。一次州检察长行动、一次 App Store 下架，就足以让某个平台的流量归零。

**代币风险是第二位。** $CARDS 当前 **$0.139**、市值 **$1.247 亿**、FDV **$2.741 亿**，较 10 月下旬 ATH **$0.3825** 回撤 **63.7%**，30 日跌 **39.1%**。11 月底有一次约占流通盘 **6.7%** 的解锁；截至 6 月，约 **72%** 的供应仍在归属期内，解锁持续到 2027 年 11 月。[ODaily](https://www.odaily.news/en/post/5214168) 更关键的是价值捕获：10 月快照中，过去 30 天用于回购 $CARDS 的金额约 **$10.6 万**，而同期解锁价值约 **$1,670 万**，差距超过 **150 倍**。[kkdemian](https://www.kkdemian.com/en/blog/physical-tcg-collector-crypt-courtyard-revenue-token-value-capture-en) 这意味着代币价格跟的是“收入增速的预期”，不是“现金流的所有权”；收入一旦转跌，估值会被双重压缩（即“戴维斯双杀”）。

**需求质量风险是第三位。** 420 日活、前 5 钱包占一半开包、92% 回购、2.9% 价值赎回、eBay 占比 0.10%——这些数字共同说明：这是一个由少数高频玩家驱动的循环，不是收藏者市场。它可以在牛市里做出漂亮的 GMV，但在熊市里会以更快的速度消失。

**库存与托管风险是第四位。** 28,000 平方英尺的 Montana 金库、Brink's、PSA/Alt/Fanatics 托管，这些是重资产、重运营的护城河；但一次失窃、一次评级争议、一次保险拒赔，都是生存级事件。CC 的 CEO 自己说过，跟风的 30 家平台里“可能有一半把库存放在衣柜里”——这句话既是竞争壁垒，也是行业风险。

| 情景 | 触发条件 | 赛道表现 | 赢家 |
|---|---|---|---|
| 牛市回归 | BTC 重回 $70K+，分发方放量 | 头部月流水回到 $250M+，但 take rate 压到 4–6% | 分发方 + 供应链 |
| 基准（概率最高） | crypto 震荡，主流 App 缓慢放量 | 全赛道 30 日净收入 $7–10M，继续整合 | CC、Courtyard、3–5 家垂类 |
| 监管/托管冲击 | 州级执法、App 下架、金库事故 | 收入腰斩，长尾出清，估值下杀 50%+ | 合规运营商、持牌平台 |

## 结论

这个赛道在 2024–2026 年完成了“从 0 到 1”：证明了实物卡牌可以 24/7 交易、可以即时回购、可以嵌进钱包和 marketplaces。但它还没有完成“从 1 到 10”：**需求是赌性的，供给是重资产的，收入是周期性的，代币是弱价值捕获的**。

下一阶段的胜负手，在于以下四件事，而非“谁的开包动画更炫”：

1. **净留存，而非 GMV。** 按包 tier 拆解净收入、回购率、赎回率；92% 回购的流水没有估值意义。
2. **真实二级市场。** 如果 P2P 换手和赎回率起不来，平台就永远是一个“费率抽成器”，而非“收藏品交易所”。
3. **分发结构。** 钱包/市场/博彩 App 的入口价值 > 自有站流量；CC 的 packs-as-a-service 是正确方向，但会持续压缩 take rate。
4. **合规与库存风控。** 赔率披露、限额、KYC、地域限制、保险与托管，是主流渠道的入场券，也是长尾平台最缺的能力。

**Bottom line：** 未来 6–12 个月看三个信号——CC 的 30 日净收入能否守住 **$5M** 并回到 **$8M** 以上；OpenSea/Trust/Binance 的 gacha 入口是否披露可验证的量；Underdog/OG 是否把 rips 扩到更多州和品类。如果这三件事同时发生，赛道会从“赌场”进化成“分发基础设施 + 收藏者层”；如果只发生第一件，行业会收敛成一个小而集中的利基市场。
