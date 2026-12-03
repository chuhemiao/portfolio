# Renaiss vs Courtyard：收藏品 RWA 的两种生意

## TL;DR

两者都把评级卡 1:1 代币化，但商业模式几乎相反：**Courtyard 是“卡包零售 + 单一信任金库 + 即时回购”的消费级市场，Renaiss 是“Gacha + 分布式金库 + 收益、杠杆、指数”的收藏品金融层**。

规模上 Courtyard 领先约一个量级：累计 DEX 成交 **$708M**、累计费用 **$67.6M**、30 天费用 **$1.89M**；Renaiss 累计平台收入 **$30M**（2026-08，毛口径）、注册用户 **26 万+**，但第三方可核实的累计成交仅 **$10M+**（2026-04）。

核心差异在于**谁承担价格风险**：Courtyard 让买家承担，平台只做短周期、可调整的回购报价；Renaiss 通过 Earn 给卖家一个 **90% FMV 保底 + 最高 48% APY** 的 60 天退出，平台或资金池承担卡价下跌的库存风险。Renaiss 的上限更高，资产负债表风险也更大。

---

## 模式拆解：电商 vs 金融基础设施

Courtyard 卖的是“卡”，Renaiss 卖的是“卡的流动性”；前者是收藏品电商，后者更接近收藏品的做市商与结构化产品平台。

Courtyard 的闭环是：用户把卡寄到 Brink's 金库 → 铸造成 NFT → 在 Vending Machine 抽包或二级市场买卖 → 想要实物就销毁 NFT 赎回。它的收入来自卡包销售、市场费率、回购价差和赎回处理费。([Courtyard 官网](https://courtyard.io/about)、[赎回文档](https://docs.courtyard.io/courtyard/logistics-and-legal/asset-redemption-and-shipping))

Renaiss 的闭环是：独立金库和卡店成为验证节点 → 卡牌 1:1 上链 → Gacha 抽卡或二级市场交易 → 卖家可以通过 Earn 质押卡牌、挂售生息 → 平台再往上叠加杠杆和指数产品。它的收入来自 Gacha 流水、市场费率、Earn 价差和结构化管理费。([Renaiss 融资稿](https://www.globenewswire.com/news-release/2026/06/18/3314360/0/en/renaiss-secures-1-5m-in-first-round-led-by-yzi-labs-to-build-trustless-infrastructure-for-real-world-collectibles.html))

| 维度 | Courtyard | Renaiss |
|---|---|---|
| 模式原型 | 消费级卡包零售 + 二级市场 + 金库 | 收藏品金融网络：Gacha + 流动性/收益 + 指数 |
| 链 | Polygon PoS | BNB Chain |
| 托管 | Brink's 特拉华金库，保险，免费入库 | RenaissOS：独立金库/卡店为验证节点，多签共管 |
| 代币化单位 | 单卡 NFT，1:1 实物，赎回即销毁 | 单卡 NFT + 金库/指数结构化产品 |
| 一级需求 | Vending Machine，100+ 卡包，十余品类 | Gacha 盲盒，Pokémon 为主，Binance Wallet 分发 |
| 流动性工具 | 二级市场 + 按 FMV 的即时回购报价 | 二级市场 + Earn（60 天锁仓，最高 48% APY，90% FMV 保底）+ 杠杆引擎 |
| 变现 | 卡包销售、市场费率、回购价差、赎回处理费 | Gacha 流水、市场费率、Earn 价差、指数/结构化管理费 |
| 地理/客群 | 美国/全球，信用卡+加密支付，主流收藏者 | 亚洲为主（韩台日东南亚），加密原生用户 |

## 托管与流动性：谁承担价格风险

Courtyard 的信任来自“单点”，Renaiss 的信任来自“网络”，这决定了两个平台完全不同的风险曲线。

Courtyard 把卡集中在 Brink's 的特拉华金库，保险覆盖，入库免费，赎回时销毁 NFT 并支付运费和税费；据 DefiLlama，Brink's 本身也是 Courtyard 的种子轮投资方。这种结构的优点是信任简单、标准化程度高，缺点是托管高度集中，且美国销售税、跨境物流都压在平台身上。([DefiLlama](https://defillama.com/protocol/courtyard))

Renaiss 则把独立金库和卡店变成链上验证节点，通过多签共管让托管状态可被第三方核验。这更像“加盟网络”：扩张更快、资产更轻，但托管质量取决于每个节点的执行，标准化难度更高。

真正体现模式差异的是流动性工具：

- **Courtyard 的回购是“买方流动性”**：抽包后系统按当前 FMV 给出即时现金报价，用户可以选择接受或拒绝；报价基于专有定价算法，平台可以随市场调整。([回购说明](https://help.courtyard.io/en/articles/11955231-understanding-buyback-offers))
- **Renaiss 的 Earn 是“卖方流动性”**：卖家把卡锁 60 天，卡片进入 Gacha 机器挂售，最高拿 48% 年化；如果卖出，卖家拿质押日 FMV 的 **90%** 加已赚收益，平台保留 10% 和售价高于 FMV 的部分。([Renaiss Earn](https://www.renaiss.xyz/earn))

后者的本质不是简单“存卡生息”，而是一个**60 天、按质押日 FMV 90% 的保底退出**：卖家让渡 10% 下行和全部上行，换取收益与流动性；平台或资金池则承担卡价下跌时“高买低卖”的库存风险。Courtyard 的回购是逐笔、短周期、可调价的，风险敞口小得多；Renaiss 的保底是固定期限、固定价格，在下跌周期里会更像“卖 put”。

## 需求与分发：美国卡包零售 vs 亚洲加密流量

Courtyard 的需求引擎是“抽包娱乐”，Renaiss 的需求引擎是“加密原生抽卡 + Binance 分发”，两者的用户画像和增长逻辑并不相同。

Courtyard 从 2021 年做到现在，已经横向扩到十余个品类：Pokémon、体育卡、Magic: The Gathering、One Piece、手表、球鞋、漫画、硬币等，提供 100 多个数字卡包，信用卡和加密支付都能用。它更像一个“带金库的卡牌电商”，核心客群是主流收藏者。([Courtyard 五周年](https://courtyard.io/blog/post/courtyard-turns-5-biggest-pulls))

Renaiss 以 Pokémon 为切入点，靠 Gacha 起量，2026-11-25 原生接入 Binance Wallet，四台抽卡机定价 **$28 / $48 / $88 / $128**；用户集中在韩国、台湾、日本和东南亚。它还推出了 “Proof of Fair”，把卡池组成、封存和抽卡结果做成可公开验证的记录，这是相对 Courtyard 的一个透明性差异。([Renaiss 华语公告](https://x.com/Renaiss_CN/status/2125475200737382566)、[Proof of Fair](https://www.kucoin.com/news/flash/renaiss-platform-revenue-surpasses-30m-launches-first-fairness-verification-standard-for-blind-box-draws))

Courtyard 的周销售额一度达到 **$8.18M**，占全网 NFT 销售额的 **25.5%**、Polygon NFT 成交的 **91.4%**（2026-11-07 当周），说明它在 Polygon 生态里几乎是“一家独大”；Renaiss 在 BNB Chain 上做到 RWA 第一，但体量仍小一个层级。([crypto.news](https://crypto.news/nft-sales-fall-20-percent-to-32-05m-courtyard-leads/))

## 规模与单位经济：一个已证明，一个在证明

Courtyard 已经跑出稳定的费用曲线，Renaiss 的增长更快，但披露口径更粗，两者不能直接比利润率。

| 指标 | Courtyard | Renaiss |
|---|---|---|
| 累计成交/收入 | 累计 DEX 成交 **$708.1M**；累计费用 **$67.6M** | 累计平台收入 **$30M**（2026-08-31，毛口径） |
| 近 30 天 | 费用/收入 **$1.89M**；DEX 成交 **$41.8M** | 未披露 |
| 24 小时 | 销售额 **$967K**；**21,117** 笔；买家 **5,774** | 未披露 |
| 用户/持有人 | 链上持有人 **13,997**；平均持有 **4.8 天** | 注册用户 **26 万+**（2026-06） |
| 融资 | **$37M**（A 轮 $30M，Forerunner 领投） | **$1.5M**（YZi Labs 领投） |
| 成立/上线 | 2021 年，约 5 年 | 2025-11 beta，约 1 年 |

数据来源：[DefiLlama](https://defillama.com/protocol/courtyard)、[CryptoSlam](https://www.cryptoslam.io/courtyard)、[GlobeNewswire](https://www.globenewswire.com/news-release/2026/06/18/3314360/0/en/renaiss-secures-1-5m-in-first-round-led-by-yzi-labs-to-build-trustless-infrastructure-for-real-world-collectibles.html)、[KuCoin](https://www.kucoin.com/news/flash/renaiss-platform-revenue-surpasses-30m-launches-first-fairness-verification-standard-for-blind-box-draws)。

Courtyard 的 30 天费用/收入 **$1.89M**，按当前速度年化约 **$22.7M**；累计费用 **$67.6M** 对应 **$708M** 累计成交，历史综合费率约 **9.5%**（费用口径可能包含卡包销售，不能简单视为二级市场抽成）。Renaiss 的 **$30M** 是累计“平台收入/总营收”，未扣卡牌成本，不能与 Courtyard 的费用直接比利润率。

用户口径也不同：Courtyard 的 **1.4 万**是链上持有人，Renaiss 的 **26 万**是注册用户；前者是资产口径，后者是漏斗口径，不能直接比大小。

## 风险对照：两种不同的爆雷点

两家公司最大的风险并不相同：Courtyard 怕“库存和单点托管”，Renaiss 怕“保底承诺和金融工程”。

**Courtyard 的主要风险：**

- **单点托管集中**：Brink's 是核心信任锚，一旦出现运营、保险或合规问题，影响是全局性的。
- **回购库存风险**：平台按 FMV 报价买入，若卡价继续下跌，回购的卡会形成存货损失；且 FMV 算法是专有的，存在报价争议。
- **卡包需求周期**：24 小时 2.1 万笔交易、平均持有 4.8 天，说明用户更像“抽包/倒手”而非长期收藏，需求对市场情绪敏感。
- **Polygon NFT 萎缩**：Courtyard 占 Polygon NFT 成交的九成以上，生态萎缩会直接传导到它的流量。
- **监管**：美国销售税、盲盒/博彩属性、跨境赎回的合规成本都不低。

**Renaiss 的主要风险：**

- **金库节点质量参差**：分布式网络扩张快，但每个节点的鉴定、保险、保管标准是否一致，需要持续审计。
- **Earn 的保底承诺**：60 天、90% FMV 保底 + 最高 48% APY，在卡价下跌、Gacha 卖不动时，平台或池子仍要兑付，这是典型的“卖 put”风险，且期限错配。
- **杠杆与关联方**：Trustless Leverage Engine 会放大周期波动；指数产品里 Renaiss 同时是指数方、组合管理人、Gacha 运营方和数据提供方，NAV 独立性需要第三方鉴证。
- **收入集中**：目前主要靠 Gacha 流水，Earn 和指数产品尚未证明能独立贡献利润。
- **资本金较薄**：$1.5M 融资对比 Courtyard 的 $37M，抗周期和试错空间更小。

共同风险则是收藏品 beta 本身：评级与真伪、卡价流动性、盲盒监管，以及“抽卡”这门生意的舆论与合规压力。

## 结论

Courtyard 是已经被验证的“收藏品电商 + 金库”模型，护城河是信任、流动性和 5 年运营数据；Renaiss 是更高 beta 的“收藏品金融基础设施”，护城河是 Binance 生态分发、可验证公平性和结构化产品能力。

两者不是替代关系：想抽卡、交易、赎回实物，Courtyard 更深、更稳；想押注收藏品金融化、亚洲分发和指数产品，Renaiss 更有期权价值。Renaiss 与 Asseto 的宝可梦 Top 50 指数产品，正是这条金融化路线的延伸；Courtyard 目前没有对标产品，它更可能继续横向扩品类。

**结论：Courtyard 胜在“已验证”，Renaiss 胜在“可扩展”。** 短期看，Courtyard 的规模和信任壁垒更难被追赶；中长期看，Renaiss 能否把 Earn 的保底承诺、金库网络和指数产品做成可持续的生意，才是它与 Courtyard 拉开差异的关键。