# 75/20/4/1 vs. 80/15/4/1: Which Curve Pays Players More?

## TL;DR

**On the live shelf today, 80/15/4/1 edges ahead; on the odds structure itself, 75/20/4/1 pays more.** Across live machines, median gross EV/price sits at **1.10x** for 80/15 versus **1.00x** for 75/20; once converted to cash-out via buyback rates, 80/15 drops to **0.935x** and 75/20 sits at **0.920x**, narrowing a roughly 10-percentage-point gross gap down to 1.5 percentage points.

The reason is composition: only 11 machines run 80/15, concentrated in $50/$100 self-operated packs with wider tier ranges and richer inventory, whereas the 75/20 bucket mixes in large batches of OpenSea and iGame partner machines (EV 0.90–0.92x) that pull the median down. Holding everything else constant—same machine, same inventory, same tier ranges, changing only the odds from 80/15 to 75/20—pushes EV higher: `pokemon_50` rises from roughly $55.1 to $56.5 (+$1.4/pack, +2.8%) and `basketball_50` rises from roughly $55.0 to $56.6 (+$1.6/pack, +3.2%).

**The answer therefore has two layers: 80/15 sits slightly higher on today's shelf, while 75/20 is structurally more generous.** Players should compare `EV/price × buyback`, not the odds label.

---

## Live Shelf: 80/15 Leads Slightly, but the Gap Shrinks After Buyback

Based on the 2026-12-06 public machines snapshot covering every machine that publishes both EV and a buyback rate:

| Metric | 75/20/4/1 | 80/15/4/1 |
|---|---|---|
| Machine Count | 227 | 11 |
| Median EV / Pack Price | **1.00x** | **1.10x** |
| Median Cash-Out (EV × Buyback) | **0.920x** | **0.935x** |
| Mean Cash-Out | 0.919x | 0.923x |
| Buyback Distribution | 100%: 91, 90%: 81, 93%: 35, 85%: 12, 94%: 8 | 85%: 8, 90%: 3 |

**A roughly 10-percentage-point gap in gross EV shrinks to 1.5 percentage points in cash-out.** Most 80/15 machines pay only **85% buyback**, whereas the 75/20 group contains large blocks of **90%–100% buyback** machines. Buyback discounts erase most of the gross EV advantage; on a mean basis, the two buckets sit only roughly **0.5 percentage points** apart with heavy overlap. [Collector Crypt Machines API](https://gacha.collectorcrypt.com/api/machines)

**The 80/15 sample is tiny and should not be read as a general law.** Seven of those 11 machines sit at $50 and one at $100, so individual machines swing the median easily—`comic_50` at 1.032x and `pokewatch_50_jup1` at 0.995x already pull the group down. Conversely, the 75/20 group includes machines like `lorcana_50` (1.042 × 93% = **0.969x**) and `dragonball_50` (1.051 × 93% = **0.978x**) whose cash-out ratios beat the 80/15 median comfortably. [Collector Crypt Machines API](https://gacha.collectorcrypt.com/api/machines)

## Holding Inventory Constant: 75/20 Wins Structurally

**As pure odds math, 75/20 is unambiguously more generous than 80/15.** Shifting 5 percentage points from common into uncommon moves probability mass into a strictly higher-value tier (tier ranges set uncommon's floor at common's ceiling). The EV change is simply:

`ΔEV = 0.05 × (uncommon average card value − common average card value)`

Testing two $50 machines whose full card pools can be read directly—changing only the odds while keeping inventory and tier ranges identical:

| Machine ($50, Identical Pool) | 80/15 EV | 75/20 EV | Difference | % of Pack Price |
|---|---|---|---|---|
| `pokemon_50` | $55.09 | $56.46 | **+$1.38** | **+2.75%** |
| `basketball_50` | $55.03 | $56.63 | **+$1.60** | **+3.19%** |

On `pokemon_50`, common averages $40.21 and uncommon averages $67.75—a $27.54 spread, where 5% × $27.54 equals **$1.38**. On `basketball_50`, common averages $40.03 and uncommon averages $71.95—a $31.92 spread, where 5% × $31.92 equals **$1.60**. At an 85% buyback rate, cash-out climbs by roughly **$1.17/pack (+2.3 percentage points)** and **$1.36/pack (+2.7 percentage points)** respectively. [`pokemon_50` Pool](https://gacha.collectorcrypt.com/api/getNfts?code=pokemon_50&rarity=common&limit=100) [`basketball_50` Pool](https://gacha.collectorcrypt.com/api/getNfts?code=basketball_50&rarity=common&limit=100)

**Put simply, if two machines are identical apart from odds, pick 75/20.** Moving 5 percentage points from uncommon down to common mathematically reduces EV every time. The sole trade-off is lower variance: a thicker common tier clusters outcomes more tightly, at the cost of lower expected value.

## Why 80/15 Looks Better on the Shelf

**80/15's live lead comes from tier ranges and inventory, not from its odds.** Compare two $50 machines: `pokemon_50` (80/15) runs common at $30–$60 and uncommon at $60–$110, whereas `eospoke50` (75/20) runs common at $25–$50 and uncommon at $50–$100. Every tier on the 80/15 machine holds higher-value cards, and that lift more than offsets the 5-point probability transfer, pushing final EV higher. [Collector Crypt Machines API](https://gacha.collectorcrypt.com/api/machines) [OpenSea $50 Pack](https://opensea.io/trading-cards/packs/eospoke50)

**Partner machines drag down the 75/20 bucket.** The 75/20 group includes 46 OpenSea packs (EV 0.915–0.927x) and iGame's 0.90x packs, which naturally carry lower EV targets than CC's 1.0x self-operated packs. Taking medians across the full groups ends up comparing lower-EV partner packs against higher-EV self-operated packs—making 80/15 look better purely through sample mix. [OpenSea Pack Page](https://opensea.io/trading-cards/packs/eospoke50) [Collector Crypt Machines API](https://gacha.collectorcrypt.com/api/machines)

**Buyback rates apply a second filter.** 80/15 packs post higher gross EV (1.10x) yet typically offer only 85% buyback, leaving cash-out at 0.935x; 75/20 packs post lower gross EV (1.00x) yet include 90%–100% buyback tiers, yielding 0.920x cash-out—just 1.5 percentage points apart. A 75/20 machine offering 1.05x EV and 93% buyback pays **0.977x** in cash, well ahead of the 80/15 median. [Collector Crypt Machines API](https://gacha.collectorcrypt.com/api/machines)

## Conclusion

**Asked which curve pays more on today's shelf, 80/15/4/1 edges ahead.** Median gross EV is 1.10x vs. 1.00x and median cash-out is 0.935x vs. 0.920x, yet the lead is just 1.5 percentage points across an 11-machine sample and cannot be treated as a structural rule.

**Asked which odds structure itself is more generous, 75/20/4/1 wins.** With identical inventory and tier ranges, 75/20 places more weight on the pricier uncommon tier and raises EV by roughly 2.8%–3.2% of pack price. Shifting 5 percentage points into common under 80/15 always cuts EV mathematically; it only looks higher live because CC pairs it with wider tier ranges and richer stock.

**Practical rule for players: stop choosing packs by the 75/20 or 80/15 label and choose by `EV/price × buyback`.** A self-operated 75/20 pack at 1.05x EV and 93% buyback returns 0.977x in cash, easily beating the 80/15 median of 0.935x. Odds only tell you which tier you hit; tier ranges and buyback rates decide what that pull is actually worth.
