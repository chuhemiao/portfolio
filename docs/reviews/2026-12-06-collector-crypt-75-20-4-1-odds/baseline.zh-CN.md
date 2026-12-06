# Collector Crypt 的 75/20/4/1 - 赔率结构拆解

## TL;DR

**75/20/4/1 是 Collector Crypt 的默认概率曲线，并非唯一一套。** 在 242 台公开机器中，**231 台**使用 75/20/4/1，**11 台**使用 80/15/4/1。它的设计顺序是：先确定命中节奏（每 4 包至少 1 包 uncommon+、每 20 包 1 包 rare+、每 100 包 1 包 epic），再确定价值阶梯（common 为 0.5-1x 包价、uncommon 为 1-2x、rare 为 2-5x、epic 为 5x+），然后用 EV 公式和库存平均卡值反推中间档概率或决定激活哪些卡，最后用库存阈值保证赔率可兑现。

**真正的 edge 不在赔率，而在 tier ranges 和 target EV。** 同样采用 75/20/4/1 时，CC 自营机器的中位 EV/price 约为 **1.0x**，OpenSea 的 46 个 partner 包则被压到 **0.915-0.927x**。在 $25 包里，1% epic 只贡献 **6.6%** 的 EV；common+uncommon 的 95% 概率质量贡献 **83.3%**。jackpot 是体验锚点，不是价值主体。

---

## 75/20/4/1 是默认曲线，不是唯一曲线

**这套赔率首先是一套“命中节奏”设计，其次才是概率表。** 75/20/4/1 可以读成三层节奏：**每 4 包至少 1 包 uncommon+（25%）**、**每 20 包 1 包 rare+（5%）**、**每 100 包 1 包 epic（1%）**。75% common 提供稳定、可预期的基础盘；20% uncommon 提供“1/5 的小命中”；4% rare 提供“1/20 的大命中”；1% epic 提供“1/100 的 jackpot”。这是一条典型的 gacha 留存曲线：大多数包是基础结果，少数包制造兴奋，极少数包制造梦想。[Collector Crypt 机器数据](https://gacha.collectorcrypt.com/api/machines)

**242 台机器里，231 台用 75/20/4/1，11 台用 80/15/4/1。** 80/15/4/1 主要是 $50/$100 档，把 5 个百分点从 uncommon 移到 common：命中率从 25% 降到 20%，但基础盘更厚、方差更低。这批机器的中位 EV/price 约为 **1.10x**，高于 75/20/4/1 的约 **1.0x**；这说明 80/15/4/1 是另一种 EV/库存组合，并非“更差”的曲线。[Collector Crypt 机器数据](https://gacha.collectorcrypt.com/api/machines)

**OpenSea 的 46 个包全部沿用 75/20/4/1，原因在于它是 CC 的默认 partner 模板，并非因为它是唯一曲线。** 统一赔率让产品容易解释、容易审计，也保留了 1% epic 这个营销锚点；真正的差异被放在 tier ranges 和 EV 目标里。这就是为什么 46 个包的赔率一模一样，EV 却能稳定压在 0.92x。[OpenSea Pack 页面](https://opensea.io/trading-cards/packs/eospoke25)

## 四层价值阶梯

**75/20/4/1 只决定“抽到哪一档”，tier ranges 决定“这一档值多少钱”。** 以 OpenSea 的 46 个包为例，四个档位的价值范围是随包价缩放的倍数阶梯：

| 包价 | Common | Uncommon | Rare | Epic |
|---|---|---|---|---|
| $25 | $12.5-$25（0.5-1x） | $25-$50（1-2x） | $50-$125（2-5x） | $125-$2,501（5-100x） |
| $100 | $50-$100（0.5-1x） | $100-$200（1-2x） | $200-$500（2-5x） | $500-$10,001（5-100x） |
| $1,000 | $500-$1,000（0.5-1x） | $1,000-$2,000（1-2x） | $2,000-$5,000（2-5x） | $5,000-$100,001（5-100x） |

**这套阶梯的核心是“形状不变、赌注缩放”。** 无论 $25 还是 $1,000，common 都从 0.5x 包价起步，uncommon 是 1-2x，rare 是 2-5x，epic 是 5x 以上。赔率不变，倍数不变，变的只是绝对值。这让 CC 可以用同一套产品模板覆盖不同价格带：低价包卖的是高频参与，高价包卖的是更大的 jackpot。

**但“上限”不等于“期望值”。** OpenSea 的 $25 包 epic 上限到 $2,501（100x），CC 自营的 $25 包 epic 上限只有 $500（20x）；OpenSea 的 headline jackpot 更大，EV 反而更低（0.92x vs 1.10x）。原因在 common 档：OpenSea 的 $25 common 上限被压到 $25，而 CC 自营是 $30；75% 的概率质量集中在 common，common 的平均卡值才是 EV 的最大杠杆。[Collector Crypt 机器数据](https://gacha.collectorcrypt.com/api/machines) [OpenSea Pack 页面](https://opensea.io/trading-cards/packs/eospoke25)

## EV 才是控制杆

**赔率是权重，EV 是加权平均。** 机器 EV 的定义是：

`EV = Σ(每档概率 × 该档平均 insured value)`

以 CC 自营的 $25 包（pokemon_25）为例，卡池可完整读取，四档的平均卡值和 EV 贡献如下：

| 档位 | 概率 | $25 包平均卡值 | EV 贡献 | 占 EV |
|---|---|---|---|---|
| Common | 75% | $21.76 | $16.32 | **58.9%** |
| Uncommon | 20% | $33.78 | $6.76 | **24.4%** |
| Rare | 4% | $69.45 | $2.78 | **10.0%** |
| Epic | 1% | $182.84 | $1.83 | **6.6%** |
| 合计 | 100% | — | **$27.68** | 100% |

**这张表揭示了 75/20/4/1 的真正结构：1% 的 epic 只贡献 6.6% 的 EV。** 83.3% 的 EV 来自 common+uncommon 的 95% 概率质量。也就是说，jackpot 负责制造梦想，common/uncommon 负责支撑期望值。$1,000 包（pokemon_1000）也是同样的结构：common 仍贡献 **54.0%**，uncommon 21.4%，rare 10.5%，epic 14.1%；总 EV $1,018.49。高价档的 epic 份额上升，但 common 仍是最大单项。[Collector Crypt 卡池数据](https://gacha.collectorcrypt.com/api/getNfts?code=pokemon_25&rarity=common&limit=100)

**EV 的控制方式有两种，这决定了 75/20/4/1 是“固定赔率”还是“固定 EV”。**

- **Fixed EV（固定 EV）**：每包重解 uncommon/rare 的概率，把 EV 精确压到 `targetEv`；**common 75% 和 epic 1% 的公布概率不动**。如果当前卡池达不到目标 EV，机器直接拒卖，而不是付出错误价值。这种模式多用于 47 台 Builder Fee/partner 基础机器，EV 基本等于包价（1.0x）。[Collector Crypt API 文档](https://docs.collectorcrypt.com/gacha/api)
- **Dynamic EV（动态 EV）**：公布赔率固定，后台通过激活/停用卡片把 EV 控制在区间内；地板主要由 common 档决定，因为 75% 的概率质量在那里。195 台机器用这个模式，中位 EV/price 约 **0.995x**。[Collector Crypt API 文档](https://docs.collectorcrypt.com/gacha/api)

**OpenSea 的 46 个包全部是 Dynamic EV：赔率固定 75/20/4/1，EV 被库存管理压在 0.915-0.927x。** 这就是为什么赔率完全一样，玩家返还却比 CC 自营低：CC 自营的 EV 目标约 1.0x，OpenSea 的 partner 机器被设到约 0.92x。差额与 8% 的 per-pack partner fee 一致；partner fee 上限是包价的 10%，从 EV 里扣，所以玩家看到的是“1.0x - fee”。具体 OpenSea 费率未披露，但结构清楚：**edge 在 EV 目标，不在赔率。** [Collector Crypt Partner API](https://docs.collectorcrypt.com/gacha/api#adopting-a-machine)

## 库存与容量约束

**75/20/4/1 不只是数学，它还是库存承诺。** 机器必须保证 75% 的抽取来自 common 档、20% 来自 uncommon、4% 来自 rare、1% 来自 epic；如果库存撑不住，机器会停售，而不是破坏赔率。CC 的规则是：common 库存低于阈值（默认 **50**）时，非 turbo 包拒卖；uncommon/rare/epic 任一低于 **5** 时，所有包拒卖；turbo 包在 common 为 0 时拒卖。[Collector Crypt API 文档](https://docs.collectorcrypt.com/gacha/api)

**common 是产能瓶颈。** 以 OpenSea 的 $25 包为例，库存为 common **5,271**、uncommon **4,250**、rare **1,652**、epic **183**；按赔率折算可支撑的包数：

- common：5,271 ÷ 75% ≈ **7,028 包**
- epic：183 ÷ 1% = **18,300 包**
- uncommon：4,250 ÷ 20% = **21,250 包**
- rare：1,652 ÷ 4% = **41,300 包**

**common 先耗尽，epic 次之。** 这就是为什么 common 档的库存最深、lowThreshold 设在 common：75% 的概率质量必须有足够的 common 卡来兑现。赔率越偏向 common，机器对 common 库存的依赖越重；反过来，common 的平均卡值也是 EV 最容易调节的杠杆。[Collector Crypt 机器数据](https://gacha.collectorcrypt.com/api/machines)

## 结论

**75/20/4/1 是一套“体验优先、EV 控制、库存兜底”的模板，不是一张拍脑袋的概率表。** 它先用 1/4、1/20、1/100 的节奏确定玩家体验，再用 0.5-1x、1-2x、2-5x、5x+ 的倍数阶梯确定价值感，最后用 EV 公式和库存平均值把期望值压到目标区间。75% common 是基础盘和产能瓶颈，20%/4% 是中间调节档，1% epic 是固定的 jackpot 锚点。

**同一套赔率可以做出完全不同的返还。** CC 自营机器用 75/20/4/1 做到约 1.0x EV；OpenSea 的 partner 机器用同一套赔率，把 EV 压到 0.92x，差额就是 partner fee 的空间。所以看 CC 的包，不能只看“1% epic”或“75% common”；要看 common 档的平均卡值、tier ranges 的倍数、target EV 设在哪，以及库存能不能撑住 75% 的 common 抽取。

**Bottom line：75/20/4/1 是 CC 的“体验默认值”，不是“赔率全部”。真正决定玩家返还的，是 tier ranges 和 target EV；赔率只决定你抽到哪一档，不决定这一档值多少钱。**
