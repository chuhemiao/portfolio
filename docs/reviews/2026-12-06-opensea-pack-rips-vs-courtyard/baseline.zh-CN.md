# OpenSea Pack Rips 与 Courtyard - 开包模式对比

## TL;DR

两者并非同一种生意。OpenSea Pack Rips 是 Collector Crypt 的上游发行（Underlying Issuance）落地到前端的白牌分销：46 个包统一 **75/20/4/1** 赔率、**100% 买回**、机器期望价值（EV）稳定在包价的 **91.5%-92.7%**，库存、托管、履约、买回都在 CC 和第三方 LP 手里。Courtyard 是全自营的 Vending Machine（自动售卡机）：自己持卡、自己报价、自己履约，买回约 **84.6% FMV**、二级市场收 **6%**、可提货，资产重、库存风险自担。对玩家，OpenSea 的返还更均匀但上限低（最差 **0.915x**），Courtyard 方差更大（最好的包 **1.085x**，但头部 85 个包中位数仅 **0.866x**）。OpenSea 的护城河是流量和聚合，Courtyard 的护城河是金库、库存和履约。

---

## 两种生意：白牌分销 vs 自营金库

**OpenSea 的“自营”只到前端，不到库存。** Pack Rips 页面明确标注“Powered by Collector Crypt”；OpenSea 的 collectibles FAQ 也说明：分级、认证、保险、托管、提货都由发行平台负责，OpenSea 不存储、不运输实物卡。CC 的 TOS 进一步把买回对手方指向独立第三方 LP，CC 自身不是 counterparty/dealer/market maker。换句话说，OpenSea 卖的是一个由 CC 供货的最终产品，它承担渠道和品牌风险，而不是卡价和库存风险。[OpenSea Pack 页面](https://opensea.io/trading-cards/packs/eospoke25) [OpenSea Collectibles](https://opensea.io/trading-cards) [Collector Crypt TOS](https://collectorcrypt.com/terms-of-service)

**Courtyard 是反向结构：它自己就是发行方、金库、买回方和履约方。** Courtyard 的 Vending Machine 用自有库存出包，卡片存在自有金库、免费保险，玩家可以 instant buyback、在 Courtyard marketplace 转卖，或直接提货；官方把 vault、marketplace、vending machine 视为同一套垂直整合产品。DeFiLlama 对 Courtyard 的协议收入定义也是“扣除 NFT 买回支出后的净收入”，这正是一个自营方的口径。[Courtyard About](https://courtyard.io/about) [Courtyard Vending Machine](https://courtyard.io/vending-machine) [DeFiLlama Courtyard](https://api.llama.fi/summary/fees/courtyard)

| 维度 | OpenSea Pack Rips | Courtyard Vending Machine |
|---|---|---|
| 角色 | CC 的白牌前端；不持卡、不托管、不履约 | 自营发行方；自有金库、库存、买回、履约 |
| 上线/规模 | 2026-12-04；46 个包；7 个主品类；$25-$1,000 | 2021 年上线；2026 年 1-11 月 1,200 万包；253 个包被追踪；十余品类；$2-$10,000 |
| 链 | Solana（CC） | Polygon |
| 赔率/包型 | 46 个包统一 75/20/4/1；1 卡/包 | 逐包不同；第三方用开包样本估算 |
| 现金返还率 | 0.915-0.927x；中位 0.920x | 头部 85 包中位 0.866x；最高 1.085x |
| 买回 | 100% insured value；第三方 LP 对手方 | 约 84.6%-89% FMV；Courtyard 自己报价；3.8% 无报价（2026-09） |
| 二级/提货 | OpenSea 二级 1%；提货由 CC 履约 | Marketplace 6% 卖家费；自有金库提货，运费/税 |
| 资本/库存风险 | 低资本；CC/第三方 LP 承担 | 高资本；Courtyard 自身承担 |

*现金返还率口径：OpenSea 为机器 EV/价格 × 100% 买回；Courtyard 为第三方观测的现金买回 EV/价格，已含买回折扣。两者估值标记（insured value vs FMV）不同，比较是方向性的。*

**这个结构差异决定了两者后面的所有差异。** OpenSea 可以快速扩 SKU，因为库存是 CC 的；Courtyard 每加一个包，都要占用库存、保险和买回资本。OpenSea 是资产轻（asset-light）的分销商，Courtyard 是资产重（asset-heavy）的商户。

## 赔率与返还：统一 8% 边际 vs 逐包定价

**OpenSea 把开包做成了标准化 SKU。** 46 个 OpenSea 包全部是 1 卡/包、75% common / 20% uncommon / 4% rare / 1% epic、100% buyback；价格从 $25 到 $1,000，但赔率结构完全一致。按 Collector Crypt 公共机器数据的 2026-12-06 快照，46 个包的 EV/价格落在 **0.915-0.927x**，中位数 **0.920x**，也就是玩家侧嵌入的边际（Embedded Edge）约 **7.3%-8.5%**，中位 **8.0%**。[Collector Crypt 机器数据](https://gacha.collectorcrypt.com/api/machines) [OpenSea Pack 页面](https://opensea.io/trading-cards/packs/eospoke25)

**“100% buyback”不等于“100% 返还”。** OpenSea 的 100% 是对 CC 的 **insured value** 买回；但包内卡的期望 insured value 只有包价的 92%，所以玩家的期望现金返还仍是 **92%**。公式是：

`现金返还率 = (卡值 / 包价) × 买回率`

OpenSea 是 `0.92 × 100% = 0.92`。这个设计把边际放在包价/EV 里，而不是买回费里；好处是流动性体验极顺，坏处是玩家很容易把“100% buyback”误读成“公平定价”。$100 的 OpenSea 包，机器 EV $92.20，100% 买回，期望现金 $92.20，玩家侧 -7.8%。

**Courtyard 把开包做成了长尾货架。** PullValue 追踪 **253 个** Courtyard 包、**345,916 次**开包；其免费榜单默认按 EV 排序，按可解析的前 **85 个**包计算：现金返还率中位数 **0.866x**，最高 **1.085x**，只有 **6/85** 高于 1.0x。由于这是按 EV 排序的头部样本，Courtyard 全量包的中位数只会更低，不会更高。换句话说，OpenSea 最差的包（**0.915x**）仍高于 Courtyard 头部 85 个包的中位数（**0.866x**）。[PullValue 榜单](https://pullvalue.io/)

**但 Courtyard 的方差是产品力。** 它的包不是统一赔率，而是逐包库存/chase card 定价；2026 年有 $10,000 Cosmic Pack 开出 $60,000 Shining Mewtwo、$2,500 Legend Pack 开出 $87,000 Rolex Daytona 的案例。少数包在第三方样本里呈正期望，例如 Diamond (Spicy) **1.085x**、Wildcard Ultra **1.060x**，但样本只有 481/138 次，且被标注 CAUTION；这更像库存/营销造成的局部错误定价（mispricing），而不是稳定套利。[Courtyard Unwrapped 2026](https://courtyard.io/blog/post/courtyard-unwrapped-2026) [PullValue Diamond](https://pullvalue.io/packs/pokemon-diamond-spicy)

**关键在分母不同。** Courtyard 的买回率约 84.6% FMV，OpenSea 是 100% insured value；但 Courtyard 的包内 FMV EV 可以高于包价（Diamond $1,279/$999 = **1.28x**；Platinum $571/$500 = **1.14x**），买回再打 85%-89% 的折；OpenSea 的包内 insured value 直接就是 0.92x，买回不打折。一个在卡值上给得多、在流动性上收钱；另一个在卡值上先收钱、在流动性上免费。[Courtyard Buyback Help](https://help.courtyard.io/en/articles/11955231-understanding-buyback-offers) [PullValue Buyback](https://pullvalue.io/learn/courtyard-buyback-explained)

**透明度也相反。** OpenSea/CC 公开 live inventory、精确赔率和机器 EV；Courtyard 公开 pull feed/chase cards，但不公开完整库存，第三方只能用开包样本反推 EV。OpenSea 的包是实时可审计的，Courtyard 的包是事后可审计的。[PullValue Platinum](https://pullvalue.io/packs/pokemon-platinum-pack)

## 流动性与对手方：100% 买回 vs 三层退出

**OpenSea 的流动性是“一个按钮”。** 玩家开出卡后，可以 100% insured value 立即卖回，或在 OpenSea 二级市场挂单（1% 费率），或通过 CC 提货。买回对手方是第三方 LP，不是 CC/OpenSea；按 CC TOS，CC 不是 counterparty。这意味着 100% buyback 的可用性取决于 LP 资金，而不是平台承诺。[OpenSea Fee](https://support.opensea.io/en/articles/8867091-what-fees-do-i-pay-on-opensea) [Collector Crypt TOS](https://collectorcrypt.com/terms-of-service)

**Courtyard 的流动性是“三层出口”。** 第一层 instant buyback：Courtyard 自己报价，约 84.6% FMV，且可以拒绝报价（2026-09 约 3.8% 的 pull 没有 offer）。第二层 marketplace：6% 卖家费，若按 FMV 成交，净得约 94%，比买回好，但需要买家。第三层 physical redemption：保留完整卡值，付运费/税（美国约 $16，海外还有进口税）。Courtyard 是这三层的对手方/运营方，所以它承担买价风险（bid risk）和履约风险。[Courtyard Buyback Help](https://help.courtyard.io/en/articles/11955231-understanding-buyback-offers) [PullValue Buyback](https://pullvalue.io/learn/courtyard-buyback-explained) [Courtyard About](https://courtyard.io/about)

**“100% vs 84.6%”的正确读法：**

- OpenSea：`100% × 0.92 = 92%` cash-out。
- Courtyard：`FMV EV/price（逐包不同）× 84.6%` cash-out；头部 85 包中位 **0.866x**。

所以 OpenSea 的 100% 是“低 mark 上的全额流动性”，Courtyard 的 84.6% 是“高 mark 上的折价流动性”。对玩家，前者更可预测，后者上限更高但需要挑包、走对出口。

**费用结构也不同。** OpenSea 的标准费率表是 primary drop **10%**、二级 NFT 销售 **1%**；Courtyard 是 marketplace 卖家 **6%**、买家 **0**。Pack Rips 的实际分成未披露，不能把 10% 直接套到包上；但玩家侧 embedded edge 稳定在约 8%，说明 OpenSea/CC 把抽成放在包价/EV 里，而不是单独的买回费。Courtyard 则把抽成分散在包价差、6% 卖家费和买回折扣里。[OpenSea Fee](https://support.opensea.io/en/articles/8867091-what-fees-do-i-pay-on-opensea) [Courtyard About](https://courtyard.io/about)

**这也是两者最大的风险差异。** OpenSea 把买回外包给 LP，自己不做市；Courtyard 自己做市，买回报价和库存都在表内。牛市里 Courtyard 的买回是护城河，熊市里它就是库存和资本压力；OpenSea 的 100% buyback 在 LP 撤退时可能变成“有页面、没深度”。

## 规模与护城河：聚合器 vs 供应商

**Courtyard 的规模是真实的，但资本密集。** 2026-01-01 到 2026-11-23，Courtyard 开出 **1,200 万包**；PullValue 追踪 **253 个**包；品类从 Pokémon、One Piece、体育扩展到手表、球鞋、漫画、钱币、密封 booster 等十余类；价格从 **$2** 的 raw cards 到 **$10,000** 的 Cosmic Pack。这个规模来自 2021 年以来的金库、分级、保险和履约积累，不是短期能复制的。[Courtyard Unwrapped 2026](https://courtyard.io/blog/post/courtyard-unwrapped-2026) [Courtyard Vending Machine](https://courtyard.io/vending-machine)

**OpenSea 的规模是流量，不是库存。** Pack Rips 2026-12-04 才上线，目前 **46 个包**、7 个主品类、$25-$1,000，只有两天数据，还没有独立成交量/复购可看。但 OpenSea 的 collectibles 页面已经聚合了 Courtyard、Dyli、Beezie、CC、Phygitals 的挂牌；Pack Rips 只是它用 CC 做的第一个自营开包产品。OpenSea 的真正位置是**聚合器**，不是自营庄家。[OpenSea Collectibles](https://opensea.io/trading-cards) [FF News](https://ffnews.com/news/opensea-launches-trading-card-pack-ripping-2b2d0691)

**规模口径要注意。** DeFiLlama 2026-12-06 显示 Collector Crypt 30d fees **$6.34M**（已扣买回，含 OpenSea/Jupiter 等集成前端）、Courtyard **$1.95M**（未扣买回）；两者不可直接横比，但能看出 CC 生态更高客单、Courtyard 更高频。Courtyard 的 1,200 万包/年证明高频需求；OpenSea/CC 的 $25-$1,000 包和 8% 统一边际更像高客单批发。[DeFiLlama Collector Crypt](https://api.llama.fi/summary/fees/collector-crypt) [DeFiLlama Courtyard](https://api.llama.fi/summary/fees/courtyard)

**护城河因此不同。** OpenSea 的护城河是需求聚合、品牌、移动端和 1% 二级市场；它不拥有供给，CC 的 partner API 可以把同一套机器能力开放给其他前端，所以 OpenSea 不是独家。Courtyard 的护城河是金库、库存、分级、保险、履约和原生 marketplace；复制成本高，但资本占用和卡价风险也高。[Collector Crypt Partner API](https://docs.collectorcrypt.com/gacha/api#adopting-a-machine)

**两者还是合作竞争（co-opetition）。** OpenSea 聚合 Courtyard 的卡，Courtyard 又是 Pack Rips 的竞品。如果 OpenSea 把 Courtyard 的卡纳入 1% 二级市场，Courtyard 的 6% 卖家费会被比价；Courtyard 的护城河必须从费率转向金库、履约和原生流动性。反过来，如果 OpenSea 的 Pack Rips 一直只接 CC，它就只是一个白牌店面，护城河比它的 marketplace 窄得多。

## 结论

**OpenSea 的 Pack Rips 是分销产品，不是资产负债表产品。** 它用 CC 的库存和第三方 LP 的买回，把开包做成了 asset-light 的流量生意：46 个标准 SKU、统一 75/20/4/1、100% buyback、8% embedded edge。这个模式的优势是可扩展、可审计、不占库存；劣势是供给依赖 CC、产品差异化低、8% 的固定边际可能限制复购。对 OpenSea，最优位置是继续做聚合器，把 Pack Rips 当获客/留存工具，而不是自己去做庄家。

**Courtyard 是自营商户，护城河更深，但表内风险更大。** 它用自有金库、库存、买回和履约，把开包做成了高频、长尾、chase-card 驱动的货架：1,200 万包/年、253 个包、十余品类。它的优势是供给控制、提货体验和原生流动性；劣势是资本密集、买回买价风险（bid risk）、卡价按市值计价（mark-to-market），以及 6% marketplace 费率面临 OpenSea 1% 二级市场的比价压力。

**对玩家，选择取决于你要什么。** 要可预测的即时流动性，OpenSea 的 0.92x 更简单；要更高的上限、愿意挑包/走二级/提货，Courtyard 的方差更大，但典型包的现金返还率更低（头部 85 个包中位 0.866x）。关键不是看 100% vs 84.6% 的买回率，而是看 `卡值/包价 × 买回率` 的现金返还率。

**Bottom line：OpenSea 应该继续做聚合器，而不是自营庄家；Courtyard 应该把护城河从费率转向金库、履约和原生流动性。对玩家，OpenSea 的包买的是流动性，Courtyard 的包买的是选择权。**
