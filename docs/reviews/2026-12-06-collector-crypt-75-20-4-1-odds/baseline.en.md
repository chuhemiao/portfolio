# Collector Crypt's 75/20/4/1: Breaking Down the Odds Structure

## TL;DR

**75/20/4/1 is Collector Crypt's default probability curve, not its only one.** Across 242 public machines, **231** use 75/20/4/1 and **11** use 80/15/4/1. The design runs in four steps: lock in hit cadence (at least 1 uncommon+ every 4 packs, 1 rare+ every 20 packs, 1 epic every 100 packs), set value tiers (common at 0.5–1x pack price, uncommon at 1–2x, rare at 2–5x, epic at 5x+), back-solve middle-tier weights or curate active inventory from the EV formula and average card values, and enforce stock thresholds so advertised odds stay deliverable.

**The real edge sits in tier ranges and target EV, not the headline odds.** Under the exact same 75/20/4/1 curve, CC's self-operated machines carry a median EV/price near **1.0x**, while OpenSea's 46 partner packs sit compressed at **0.915–0.927x**. Inside a $25 pack, the 1% epic contributes just **6.6%** of EV, whereas the 95% probability mass in common plus uncommon accounts for **83.3%**. The jackpot is an experience anchor, not the core of expected value.

---

## 75/20/4/1 Is the Default Curve, Not the Only Curve

**This curve is a hit-cadence design first and a probability table second.** 75/20/4/1 reads as three tiers of cadence: **at least 1 uncommon+ every 4 packs (25%)**, **1 rare+ every 20 packs (5%)**, and **1 epic every 100 packs (1%)**. 75% common sets a predictable floor; 20% uncommon creates a "1-in-5 small hit"; 4% rare creates a "1-in-25 big hit" (or 1-in-20 for rare+ once epic is included); 1% epic supplies the "1-in-100 jackpot." It is a textbook gacha retention curve: most pulls return the baseline, a minority spark excitement, and a tiny sliver sells the dream. [Collector Crypt Machines API](https://gacha.collectorcrypt.com/api/machines)

**Out of 242 machines, 231 run 75/20/4/1 and 11 run 80/15/4/1.** 80/15/4/1 appears mainly in the $50/$100 tiers, shifting 5 percentage points from uncommon into common: the hit rate drops from 25% to 20%, thickening the floor and lowering variance. Those machines carry a median EV/price of roughly **1.10x**, higher than 75/20/4/1's roughly **1.0x**—showing that 80/15/4/1 is a different EV-and-inventory pairing rather than a worse curve. [Collector Crypt Machines API](https://gacha.collectorcrypt.com/api/machines)

**All 46 OpenSea packs adopt 75/20/4/1 because it is CC's default partner template, not because no alternative exists.** Uniform odds make the product easy to explain and audit while preserving the 1% epic marketing hook; actual differentiation moves into tier ranges and EV targets. That is how 46 packs with identical odds hold EV steadily near 0.92x. [OpenSea Pack Page](https://opensea.io/trading-cards/packs/eospoke25)

## Four-Tier Value Ladder

**75/20/4/1 only decides which tier you pull; tier ranges decide what that tier is worth.** Across OpenSea's 46 packs, the four tiers form a multiple ladder that scales proportionally with pack price:

| Pack Price | Common | Uncommon | Rare | Epic |
|---|---|---|---|---|
| $25 | $12.5–$25 (0.5–1x) | $25–$50 (1–2x) | $50–$125 (2–5x) | $125–$2,501 (5–100x) |
| $100 | $50–$100 (0.5–1x) | $100–$200 (1–2x) | $200–$500 (2–5x) | $500–$10,001 (5–100x) |
| $1,000 | $500–$1,000 (0.5–1x) | $1,000–$2,000 (1–2x) | $2,000–$5,000 (2–5x) | $5,000–$100,001 (5–100x) |

**The core principle is "same shape, scaled stakes."** Whether at $25 or $1,000, common starts at 0.5x pack price, uncommon runs 1–2x, rare runs 2–5x, and epic runs 5x+. Odds and multiples stay constant while only absolute dollars scale, letting CC span multiple price bands with one template: low-priced packs sell high-frequency play, while high-priced packs sell bigger jackpots.

**Yet a higher ceiling does not equal higher expected value.** OpenSea's $25 pack caps epic at $2,501 (100x), whereas CC's self-operated $25 pack caps epic at just $500 (20x); OpenSea advertises the bigger headline jackpot yet delivers lower EV (0.92x vs. 1.10x). The reason sits in common: OpenSea caps $25 common at $25 versus $30 on CC's self-operated machine. Because 75% of probability weight lives in common, average common card value is the single biggest EV lever. [Collector Crypt Machines API](https://gacha.collectorcrypt.com/api/machines) [OpenSea Pack Page](https://opensea.io/trading-cards/packs/eospoke25)

## EV Is the Real Control Lever

**Odds are weights; EV is the weighted average.** Machine EV is defined as:

`EV = Σ(tier probability × tier average insured value)`

Taking CC's self-operated $25 pack (`pokemon_25`), where the full card pool can be read directly, average values and EV shares break down as follows:

| Tier | Probability | $25 Pack Avg Card Value | EV Contribution | Share of EV |
|---|---|---|---|---|
| Common | 75% | $21.76 | $16.32 | **58.9%** |
| Uncommon | 20% | $33.78 | $6.76 | **24.4%** |
| Rare | 4% | $69.45 | $2.78 | **10.0%** |
| Epic | 1% | $182.84 | $1.83 | **6.6%** |
| Total | 100% | — | **$27.68** | 100% |

**That table exposes the real mechanics of 75/20/4/1: the 1% epic generates only 6.6% of EV.** Meanwhile, 83.3% of EV comes from the 95% probability mass in common and uncommon—the jackpot sells the dream, while common and uncommon carry expected value. The $1,000 pack (`pokemon_1000`) shows the same structure: common still supplies **54.0%**, uncommon 21.4%, rare 10.5%, and epic 14.1% on a total EV of $1,018.49. Epic's share rises at higher price tiers, yet common remains the largest component. [Collector Crypt Pool Data](https://gacha.collectorcrypt.com/api/getNfts?code=pokemon_25&rarity=common&limit=100)

**EV is controlled in two ways, separating "fixed odds" from "fixed EV."**

- **Fixed EV**: Re-solves uncommon and rare probabilities on every pack to pin EV strictly to `targetEv`, while **keeping advertised 75% common and 1% epic probabilities unchanged**. If current inventory cannot hit target EV, the machine refuses to sell rather than misprice a pull. Used mainly across 47 Builder Fee / partner base machines, keeping EV essentially equal to pack price (1.0x). [Collector Crypt API Docs](https://docs.collectorcrypt.com/gacha/api)
- **Dynamic EV**: Keeps advertised odds fixed while backend activation and deactivation of cards steers EV within a band; the floor is governed primarily by common because 75% of probability weight sits there. 195 machines run this mode with a median EV/price near **0.995x**. [Collector Crypt API Docs](https://docs.collectorcrypt.com/gacha/api)

**All 46 OpenSea packs run Dynamic EV: odds stay locked at 75/20/4/1 while inventory management holds EV at 0.915–0.927x.** That explains why identical odds yield lower returns than CC self-operated packs: CC targets roughly 1.0x EV, whereas OpenSea's partner machines target roughly 0.92x. The gap aligns with an 8% per-pack partner fee—partner fees are capped at 10% of pack price and deducted from EV, leaving players with `1.0x - fee`. OpenSea's exact split is undisclosed, yet the structure is unmistakable: **the edge lives in the EV target, not the odds.** [Collector Crypt Partner API](https://docs.collectorcrypt.com/gacha/api#adopting-a-machine)

## Inventory and Capacity Constraints

**75/20/4/1 is not just math; it is an inventory commitment.** A machine must fulfill 75% of pulls from common, 20% from uncommon, 4% from rare, and 1% from epic—halting sales rather than distorting odds when stock falls short. CC enforces three rules: non-turbo packs halt when common drops below `lowThreshold` (default **50**); all packs halt if any of uncommon, rare, or epic drops below **5**; turbo packs halt when common reaches 0. [Collector Crypt API Docs](https://docs.collectorcrypt.com/gacha/api)

**Common is the throughput bottleneck.** Taking OpenSea's $25 pack snapshot—common **5,271**, uncommon **4,250**, rare **1,652**, epic **183**—implied pack capacity per tier works out to:

- Common: 5,271 ÷ 75% ≈ **7,028 packs**
- Epic: 183 ÷ 1% = **18,300 packs**
- Uncommon: 4,250 ÷ 20% = **21,250 packs**
- Rare: 1,652 ÷ 4% = **41,300 packs**

**Common runs dry first, followed by epic.** That is why common holds the deepest inventory and carries `lowThreshold`: 75% of draw volume requires deep common stock to sustain. The heavier a curve leans on common, the tighter its dependence on common inventory—and conversely, average common card value is the easiest lever for tuning EV. [Collector Crypt Machines API](https://gacha.collectorcrypt.com/api/machines)

## Conclusion

**75/20/4/1 is an "experience-first, EV-governed, inventory-backed" template, not an arbitrary probability table.** It sets player rhythm at 1/4, 1/20, and 1/100, builds perceived value through a 0.5–1x, 1–2x, 2–5x, and 5x+ multiple ladder, and pins expected value to a target band using the EV formula and pool averages. 75% common forms both the baseline and the capacity bottleneck, 20% and 4% act as middle tuning dials, and 1% epic anchors the jackpot fantasy.

**The exact same odds curve can produce very different payouts.** CC self-operated machines achieve roughly 1.0x EV on 75/20/4/1, while OpenSea partner machines compress EV to 0.92x on the same curve to leave room for partner fees. Evaluating a CC pack therefore means looking past "1% epic" or "75% common" to check average common card value, tier-range multiples, `targetEv`, and whether common inventory can sustain 75% draw share.

**Bottom line: 75/20/4/1 is CC's experience default, not the whole odds story. Tier ranges and target EV drive player returns; odds only tell you which tier you hit, not what that tier is worth.**
