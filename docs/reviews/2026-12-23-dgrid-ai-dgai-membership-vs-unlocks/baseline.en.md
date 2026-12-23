# DGrid AI ($DGAI) Deep Dive: $20M+ in Membership Sales vs. 1.35x Circulating Supply Unlocking in 2027

## TL;DR

DGrid AI is a decentralized AI inference gateway on BSC that booked over **$20M** in sales in roughly six months through its **$1,580 Genesis Premium membership** (project figures, about 13,000 paying users). At **$0.743**, $DGAI carries a **$123M** market cap and **$741M** FDV—6.2x those sales on market cap and 6.0x FDV-to-float.

- **Supply**: 166M tokens circulate (16.6%), with 83.4% locked across four Gnosis Safes. Real supply pressure lands in 2027, when **Nodes emit 2.48M tokens per week** and total unlocks reach roughly **225M tokens, or 1.35x current circulating supply**.
- **Demand**: The sole mechanism channeling business revenue into token demand is the Nov 20 "Premium renewal revenue → buyback and burn" plan, which has **zero executions to date**. Even assuming 100% renewal at full price (neutral scenario, 50%–100% revenue buyback), annual buybacks absorb only **10.7%–21.4%** of Nodes' 129M annual emissions; even doubling membership with 100% revenue buybacks covers just 24.6% of total 2027 unlocks.
- **Near term**: Bithumb's KRW spot pair goes live at **2026-12-23 10:00 UTC**. Bybit perpetual funding sits at **−0.051%/4h** (−111% annualized), showing crowded short positioning.
- **Verdict**: The sales are real, yet they represent one-time prepaid credits while token supply is rigid. Until first renewal and buyback figures land, price reflects a narrative bet on "AI gateway + membership" rather than discounted cash flows.

---

## Product and Revenue

DGrid positions itself as a decentralized AI inference network: one unified API aggregates 200+ models, distributed GridNodes serve inference, Proof of Quality (PoQ) attests output quality, Bill Contract settles on-chain, and $DGAI handles staking, payments, incentives, and governance. The token is deployed on both BSC (`0x10D4183389e99233db3cc981c43443Ebd28Ebd5e`) and Arbitrum One (`0x12C2dE43878FB1A06C1Ead481f11E0C693a719c7`) ([DGrid Docs](https://docs.dgrid.ai/what-is-dgai)).

Cash flow comes from membership cards rather than pay-as-you-go inference calls. **Genesis Premium costs a one-time 1,580 USDT**, bundling $300 in monthly usage credits, 100 daily free calls on designated models, governance weight, and $DGAI / $IOTX rewards, which the team averages to roughly $131/month ([Official Blog](https://blog.dgrid.ai/posts/2026-01-21/)). The homepage cites **over $20M in Genesis revenue, 500K+ MAU, 200+ models, and 40+ countries**, while a third-party digest breaks that down as six months, 13,000+ paying users, and roughly $1,580 per user—13,000 × $1,580 = $20.54M, aligning with the official figure ([MEXC Digest](https://www.mexc.com/sq-AL/announcements/mexc-digest?page=2)).

All other engagement metrics are self-reported: AI Arena lists 3.5M+ votes, 800K+ judges, and 11,600+ agents, alongside 122,469 X followers. Disclosed funding consists of a single round: a **$5M seed round on 2025-10-31** backed by Zenith Capital, CatcherVC, Paramita VC, Waterdrip Capital, IoTeX, and 4EVER Research, with no lead investor named.

Two points often glossed over in the narrative:

- **$1,580 buys $3,600 worth of usage credits** ($300 × 12). In accounting terms, those receipts are prepaid credits rather than profit; gross margin depends on DGrid's spread when reselling model APIs, and the team has never disclosed gross margins.
- **It is a one-time sale, so repeat revenue relies entirely on renewals**. Because buyback-and-burn funding is restricted strictly to Premium renewal revenue, the entire bridge from revenue to token demand hinges on a single variable: whether members pay again.

## Market Structure

Price has retreated toward its post-listing midpoint. As of the 2026-12-23 08:04 UTC snapshot, $DGAI trades at **$0.743** (**+1.57%** over 24h; intraday range $0.714–$0.748), down **6.22%** over 7 days (vs. BTC +6.84%) and **25.49%** over 30 days (vs. BTC −23.11%). It sits **34.8%** below its Sep 21 all-time high of $1.14, yet still **104%** above its Aug 24 TGE-day low of $0.364.

Volume is contracting. Twenty-four-hour volume stands at **$14.1M** (11.5% of market cap) and the 30-day average is $21.1M, down from $49.9M in the first week after listing and a $64.1M peak on Sep 24. On-chain liquidity is tightly concentrated: Pancake V3's DGAI/USDT pool holds just **$2.76M** in liquidity (2.24% of market cap) yet processed **$11.25M in 24-hour volume—79.8% of total market turnover**—across 42,787 trades averaging **$263**. Thin pool depth paired with tiny ticket sizes indicates retail and bot churn rather than institutional depth.

| Venue | Type | Effective (UTC) | Notes |
|---|---|---|---|
| Kraken, Bitget | Spot | 2026-08-24 | TGE day |
| Gate | Perpetual | 2026-08-25 | |
| OKX | Perpetual | 2026-09-03 | OI $811K, funding +0.0027%/4h (5.85% ann.) |
| Bybit, Bitget | Perpetual | 2026-09-04 | Bybit OI $758K, funding −0.051%/4h (−111% ann.) |
| Binance Alpha | Spot (Alpha) | 2026-09-16 | Not Binance main-board spot |
| Bithumb | Spot DGAI/KRW | 2026-12-23 10:00 | Goes live today; announced 08:04 UTC |

Perpetual open interest is small, yet positioning is unmistakable. Combined OKX and Bybit OI totals **$1.57M, just 1.27% of market cap**. Bybit's −0.051%/4h rate means shorts are paying longs continuously, pointing to crowded short positioning—a source of short-squeeze risk in the near term that also mirrors spot-side supply expectations.

Key post-listing price and volume checkpoints for $DGAI:

| Date / Window (2026) | Price / Return | Volume Reference |
|---|---|---|
| 08-24 (TGE day) | Low $0.364 | First-week avg. $49.9M/day |
| 09-21 | All-time high $1.14 | — |
| 09-24 | — | Single-day peak $64.1M |
| Trailing 30d | 30d −25.49% | 30d avg. $21.1M/day |
| 12-23 08:04 UTC | $0.743 (−34.8% vs. ATH; +104% vs. TGE low) | 24h $14.1M |

## Tokenomics

Supply is the only deterministic variable in this setup. Total supply is fixed at 1B tokens: 50% Nodes, 15% Community, 10% Team Incentives, 10% Investors, 8% Airdrops, and 7% Initial Liquidity. At TGE (2026-08-24), only 150M tokens entered circulation (80M Airdrops + 70M Initial Liquidity) ([Token Distribution](https://docs.dgrid.ai/token-distribution)).

Current circulating supply of 166M equals 1B minus the 833.9M held across four allocation multisigs (48.39% + 15% + 10% + 10%, all Gnosis Safes), matching the four locked buckets one-for-one. Tokenomist's unlock tracker shows 192M tokens (19.22%) unlocked ([Tokenomist](https://tokenomist.ai/dgrid-ai/buyback)).

| Unlock Bucket | Vesting Schedule | 2027 Unlocks | % of Current Float |
|---|---|---|---|
| Nodes | 2.481M/week, halving to 1.241M from 2028-11 | 129.0M | 77.7% |
| Community | 6.25M/month for 24 months starting 2027-03-24 | 62.50M | 37.6% |
| Team Incentives | 4.167M/month for 24 months starting 2027-09-24 | 16.67M | 10.0% |
| Investors | Same as above | 16.67M | 10.0% |
| **Total** | | **224.9M** | **135.4%** |

By quarter, 2027 unlocks step up across Q1–Q4 at 38.51M, 51.01M, 59.34M, and 76.01M tokens, with the nearest event releasing **2.48M tokens on 2026-12-28** (roughly $1.81M at $0.726) ([Tokenomist](https://tokenomist.ai/dgrid-ai/buyback)). Neither deflationary measure offsets this wave. On Dec 1, **10.86M unclaimed airdrop tokens** (1.09% of total supply) were sent to a dead burn address ([OKX Orbit](https://www.okx.com/zh-hans-ar/orbit/insight/94342299734752)). The buyback-and-burn plan announced on Nov 20 begins only upon the **first Premium renewal**: 100% of Premium renewal profits go to buybacks, with a floor of at least 50% of renewal revenue each settlement cycle, all purchased tokens burned, and amounts plus transaction hashes disclosed each cycle—with zero executions so far ([Gate News](https://www.gate.com/zh-us/news/detail/dgrid-ai-launches-dgai-token-buyback-and-burn-plan-allocating-100-of-17934705)).

On-chain activity is overwhelmingly DEX-driven. Over 30 days (2026-11-23 to 2026-12-22), $DGAI logged **1,311,587 transfers** (43,720/day) across 16,075 senders and 18,257 receivers, moving **487M tokens—2.93x circulating supply**, with the Pancake V3 pool as the largest counterparty (618K inflows). On holder concentration, the top 10 addresses hold 97.18% of supply. Excluding the four allocation multisigs, one unlabeled Gnosis Safe holds 4.54% of total supply (45.44M tokens, or **27.4%** of float) and a TransparentUpgradeableProxy holds 3.99% (39.87M tokens, or **24.0%** of float), placing more than half of circulating supply in two unlabeled contract addresses.

## Valuation

Using $20M in membership sales as the denominator gives **6.2x market cap/sales and 37x FDV/sales**. Per paying member, a $123M market cap across 13,000 buyers values **each paid member at $9,468**—6.0x the $1,580 ticket price. Even that sales line represents prepaid credits, and true net profit cannot be verified from public disclosures.

| Project (2026-12-23 08:00 UTC) | Circulating Market Cap | FDV / Float MCap | 30d Change |
|---|---:|---:|---:|
| DGrid AI ($DGAI) | $123M | 6.0x | −25.5% |
| ChainOpera AI | $30.86M | 5.3x | −3.2% |
| Bittensor ($TAO) | $1.91B | 1.0x | −15.1% |

In the peer comparison (2026-12-23 08:00 UTC snapshot), $DGAI's 6.0x FDV/market-cap ratio is the highest of the three (vs. ChainOpera AI at 5.3x and Bittensor at 1.0x), leaving it far more exposed to future unlocks than current float. Both Bittensor ($1.91B market cap, −15.1% over 30d) and ChainOpera AI ($30.86M market cap, −3.2% over 30d) held up better than $DGAI's −25.5%.

Buyback math clarifies the gap (assuming a $0.743 average buyback price):

| Scenario | Renewal Assumption | Buyback at 50% / 100% Revenue | % of Float | % of 2027 Unlocks |
|---|---|---|---|---|
| Weak | 50% renewal rate, $10.27M revenue | 6.91M / 13.82M tokens | 4.2% / 8.3% | 3.1% / 6.1% |
| Neutral | 13,000 renewals at full price, $20.54M revenue | 13.82M / 27.64M tokens | 8.3% / 16.6% | 6.1% / 12.3% |
| Bull | 2x membership base, $41.08M revenue | 27.64M / 55.27M tokens | 16.6% / 33.3% | 12.3% / 24.6% |

Even in the bull scenario (doubled membership) spending 100% of revenue on buybacks, purchases cover just under a quarter (24.6%) of 2027 unlocks. Under the neutral scenario of 100% full-price renewals, the 50% revenue floor absorbs only roughly 10.7% of Nodes' 129M annual emissions. **This is a sentiment-support mechanism, not a tool capable of closing the supply overhang.**

## Risks and Watchlist

- **Dilution cadence**: 225M tokens unlocking in 2027 equal 1.35x current float, with 2.48M weekly Node emissions creating steady, mechanical sell pressure.
- **Revenue quality**: One-time prepaid sales with undisclosed renewal rates; each $1,580 sale carries up to $3,600 in service obligations and opaque gross margins.
- **Discretionary buybacks**: "Profit" is undefined, execution follows settlement cycles with no binding calendar, and execution/disclosure remain at zero.
- **Holder concentration**: Four multisigs hold 83.4%, the top 10 addresses hold 97.2%, and two unlabeled contracts hold 51.4% of circulating supply.
- **Thin liquidity**: The main DEX pool holds only $2.76M (2.24% of market cap) with a $263 average trade; Bithumb's listing may amplify two-way volatility.
- **Transparency**: The team is undisclosed, PoQ "verifiability" cannot be independently audited externally, and governance voting scales by staked balance.

Four concrete data points warrant tracking: pool and price reaction after the **2.48M-token unlock on 2026-12-28**, **Bithumb's first 24-hour trading volume**, **amounts and burn hashes from the first Premium renewal and buyback**, and **whether Bybit funding flips positive from −111% annualized**. Any one of them can shift the supply-demand balance.

## Conclusion

Put the three facts side by side. DGrid's $1,580 membership generated over $20M in six months—real revenue, yet one-time prepaid credits that overstate valuation multiples if treated as recurring annual cash flow. On the token side, 83.4% remains locked while 225M tokens—1.35x current float—unlock over the next 12 months, led by 2.48M weekly mechanical Node emissions. Buyback-and-burn is the sole conduit linking membership revenue to token demand, yet it has zero executions to date; even under the neutral 100% full-price renewal case (50%–100% revenue buybacks), it absorbs just 10.7%–21.4% of Nodes' annual emissions (and even doubling membership with 100% revenue buybacks covers only 24.6% of total 2027 unlocks). Until first renewal and buyback data arrive, $DGAI trades as a vote on the "AI gateway + membership" narrative rather than a discount of cash flows.

**Bottom line.** The next three months are a window of scheduled supply meeting unverified demand. **The Dec 28 unlock, Bithumb launch volume, and first renewal/buyback disclosures** are three verifiable checkpoints; until those numbers print, $DGAI belongs on a watchlist rather than in a valuation model.
