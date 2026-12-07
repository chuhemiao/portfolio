# On-Chain Gacha Cards: A Deep Dive into Product, Unit Economics, and Distribution

## TL;DR

At its core, this business turns physical trading cards into an instant-settlement liquidity product rather than simply "selling cards." In May 2026, monthly gacha volume across the top seven platforms reached **$230M**—up roughly **7x** year over year—with Solana capturing **64%**. Collector Crypt's monthly net revenue peaked at **$18.8M** in October, fell alongside crypto to **$6.9M** in November, and sits at **$6.5M** over the trailing 30 days through December 7. Revenue is heavily concentrated: CC and Courtyard together account for roughly **90%** of disclosed top-tier revenue.

The real issue is revenue quality: roughly **92%** of CC's sales recycle straight back to users via instant buybacks, while genuine secondary turnover totals under **$5M** against $635M in cumulative volume. Economically, it is a **6%–10% hold-rate** fee business where larger scale and higher pack prices compress hold rates (8.7% in October → 5.9% in November). Competition has shifted from "who holds the best cards" to "who owns distribution": Pump.fun, Jupiter, Solflare, Trust Wallet, OpenSea, and Rarible are integrating CC's packs, while mainstream and gaming apps such as Underdog and OG.com are building rips as native features.

**Judgment:** Pure-play gacha storefronts are being squeezed into a supply and white-label layer. The four layers likely to endure are custody and grading supply chains, pricing and risk controls, distribution gateways, and compliant operations. The next 6–12 months are a consolidation phase, not a category expansion.

---

## Market Map: Four Models, Blurring Boundaries

Start with @marki_exo's **trailing 7-day X mentions × views** quadrant map, which plots four distinct models onto a single coordinate system: physical-custody gacha, pure digital pulls, wallet/marketplace distribution layers, and card rips inside mainstream gaming or DFS apps. That overlap reflects the sector's defining structural fact: **gacha is turning from a standalone category into a feature inside someone else's app.**

| Quadrant | Profile | Representative Projects | Product Reading |
|---|---|---|---|
| Top-Left: High Views, Low Mentions | Strong brand reach, light discussion | Trust Wallet, Binance Wallet, MNSTR, Rarible, MoonShot | Channel and brand driven; users see it rather than debate it |
| Top-Right: High Views, High Mentions | Strong reach and active chatter | Underdog Rips, Courtyard, Renaiss, OG.com Rips, Rip Cars | Real narrative momentum; mainstream brands entering |
| Bottom-Right: High Mentions, Low Views | Heavy chatter, narrow reach | Collector Crypt, Deadstock, BlockRips, Tilt Rips, Slabz | Community, quests, and points driven; low reach per mention |
| Bottom-Left: Low Views, Low Mentions | Long tail | Packly, Rip Station, GEMINT, YourGrails, Rafux | Oversupplied, high acquisition friction |

Three numbers stand out when reading the data: **Underdog Rips leads in views (approaching 1 million), not any crypto-native gacha site**; **Courtyard leads in mentions (roughly 1.3K)**; and top earner Collector Crypt logs only roughly 60K views and 950 mentions. Attention, revenue, and retention do not align—and every conclusion below starts from that disconnect.

On scale, May 2026 marked a clear volume peak: **$230M** across the top 7 platforms (roughly **7x** YoY), **64%** on Solana, with Collector Crypt crossing **$1B** in cumulative volume by late May. [Solana Compass via Decrypt](https://solanacompass.com/news/tokenized-trading-card-market-hits-230m-in-may-as-solana-claims-64-of-gacha-volume) For context, Whatnot generated over **$8B** in 2025 livestream GMV (roughly **$670M/month**), putting peak monthly on-chain gacha volume at about one-third of Whatnot's pace. [Whatnot 2026 Report](https://www.valueaddedresource.net/whatnot-2026-live-selling-report/)

Rapid deleveraging followed the peak. On DefiLlama's protocol net-revenue basis (net of buybacks), Collector Crypt fell from **$18.84M** in October to **$6.86M** in November (-64%), while Courtyard slid from **$6.73M** in May to **$1.90M** in November (-72%). Over the trailing 90 days, BTC, ETH, and SOL dropped **38.8%, 39.4%, and 39.3%** respectively, with BTC at **$48,101** (2026-12-07). [DefiLlama](https://defillama.com/protocol/collector-crypt)

| Month | Collector Crypt Monthly Net Revenue | Courtyard Monthly Net Revenue |
|---|---:|---:|
| 2026-05 | $9.42M | **$6.73M** (Peak) |
| 2026-06 | $16.12M | $4.36M |
| 2026-07 | $11.47M | $2.50M |
| 2026-08 | $10.75M | $2.96M |
| 2026-09 | $12.53M | $2.17M |
| 2026-10 | **$18.84M** (Peak) | $2.35M |
| 2026-11 | $6.86M (-64% from peak) | $1.90M (-72% from peak) |

*Source: DefiLlama monthly `dailyRevenue` sums (net of buybacks), snapshot 2026-12-07.*

The point of these monthly series is not simply that both declined, but that **they declined on completely different rhythms**: Courtyard peaked in May and stepped down month by month, whereas CC peaked in October and dropped off a cliff in one month. The former resembles mean reversion in collectibles; the latter behaves like high-beta crypto risk appetite.

That creates a counterintuitive contrast: **on-chain gacha is shrinking while physical trading cards are booming.** By end-March 2026, The Pokémon Company had produced over **85 billion** cards cumulatively, including roughly **10 billion** in the prior fiscal year; PSA graded over **19 million** cards in 2025 (up from 2 million in 2020); a PSA 10 Pikachu Illustrator auctioned for **$16.49M** in February 2026; and nearly **70** cards traded above **$1M** in 2026. [Solana](https://solana.com/news/tokenized-cards-and-physical-collectibles) [Courtyard](https://courtyard.io/blog/post/courtyard-unwrapped-2026)

Demand in this sector is therefore not "card demand," but "crypto liquidity demand wrapped in cards." Cards are the underlying asset; crypto is the beta.

## Product Loop: Turbo Mode and 92% Buybacks

Strip any gacha product down and it runs the same five-step loop: **pick pack → rip → reveal → dispose (hold / buyback / redeem) → rip again**. The real product divergence sits between steps three and four.

Collector Crypt is the clearest archetype: across all 33 machine configurations (per 4 Pillars' June 2026 report), `turboMode` is switched on by default, automatically buying pulled cards back at **85%–93%** of "insured value" with USDC settled in seconds. On a $1,000 Grail pack, the page advertises **$1,015** (+1.5%) in card EV, yet turbo settlement at 93% returns **$944** (-5.6%) in cash. Card EV exceeds pack price, while pack price exceeds cash payout—users focus on the first comparison, and the platform earns the second. [4 Pillars](https://research.4pillars.io/en/research/collector-crypt-has-no-collectors)

That design decouples gross volume from true demand:

| Quarter | Pack Sales | Buyback Outflows | Buyback / Sales | Protocol Net Revenue | Net Hold |
|---|---:|---:|---:|---:|---:|
| 2025 Q3 | $73.1M | $64.8M | 88.6% | $11.46M | — |
| 2025 Q4 | $115.6M | $106.7M | 92.3% | $9.44M | approx. 8.2% |
| 2026 Q1 | $146.2M | $133.8M | 91.5% | $12.68M | approx. 8.7% |
| 2026 Q2 | $400.8M | $368.4M | 91.9% | $32.75M | approx. 8.2% |
| 2026 Q3 | $433.2M | $398.8M | 92.0% | $34.75M | approx. 8.0% |
| 2026 Q4 (through 10/18) | $105.1M | $94.7M | 90.1% | $10.43M | approx. 9.9% |

Source: DefiLlama quarterly P&L, cited via [kkdemian](https://www.kkdemian.com/en/blog/physical-tcg-collector-crypt-courtyard-revenue-token-value-capture-en).

**92% of sales flow back to user wallets within seconds and immediately get recycled into the next rip.** That is the same capital spinning inside the loop, not a 92% repeat-purchase rate. Genuine secondary activity tells the real story: out of $635M in cumulative CC volume through June 2026, on-platform P2P trades totaled just **$823K**, cumulative eBay sales of CC-vaulted cards reached **$3.4M**, eBay's share of gacha volume slid from **1.23%** in 2025 Q1 to **0.10%** in 2026 Q2, and only **2.9%** of card value was physically redeemed. [4 Pillars](https://research.4pillars.io/en/research/collector-crypt-has-no-collectors)

Three product consequences follow:

1. **Defaults select the user base.** With turbo enabled by default, users never browse, price-check, or build sets; the platform optimizes rips per minute rather than collecting depth.
2. **GMV is not a demand metric.** The same cards and dollars spinning around can inflate GMV while net hold stays at 6%–10%. The real KPIs are net revenue per pack, redemption rate, and organic secondary turnover.
3. **Inventory risk hides inside "revenue."** DefiLlama's revenue deducts buybacks, yet **does not deduct card sourcing, grading, or vaulting costs**. A 5.8%–10% hold is net retention, not net profit—whenever users keep cards, the platform must spend real cash to restock. Phygitals posting **-$67K** in trailing 30-day fees is a live example of buybacks exceeding pack sales (DefiLlama, 2026-12-07).

Courtyard took a different path: no default turbo mode, focusing instead on **custody + marketplace + multi-category packs**. Between January 1 and November 23, 2026, users ripped **12 million packs** on Courtyard as it expanded into watches (March), coins (June), and sneakers (September), layering in platform-wide "bounty chases" (pre-announcing grails seeded in high-tier packs) and an annual Unwrapped recap to nurture a collector loop. [Courtyard](https://courtyard.io/blog/post/courtyard-unwrapped-2026)

Yet the numbers are unforgiving: Courtyard's monthly net revenue slid from **$6.73M** in May to **$1.90M** in November even as 30-day volume held **$40.2M**. **A healthier collector loop monetizes far more weakly**—the classic mismatch between collector PMF and wallet depth in this sector. That also explains unit economics per pack: Courtyard generated roughly **$43M** in 2026 net revenue across 12 million packs (roughly **$3.6** net hold per pack), whereas CC's $250 and $1,000 packs drive roughly **80%** of volume at an order-of-magnitude higher net hold per rip—mass-market lottery tickets versus a high-stakes casino.

## Competitive Landscape: Scale Sits at CC, Attention Sits at Distribution

Ranked by trailing 30-day net revenue, the sector forms a "one giant, one strong #2, razor-thin long tail" hierarchy:

| Platform | Chain | Model | 30d Net Revenue | Funding / Token | Distribution |
|---|---|---|---:|---|---|
| Collector Crypt | Solana / Base / Robinhood / Arbitrum | Gacha + instant buyback + marketplace | **$6.48M** | $1.9M presale; $CARDS | Pump.fun, Jupiter, Solflare, Trust, OpenSea, Rarible |
| Courtyard | Polygon | Custody + marketplace + multi-category packs | **$1.92M** | $37M ($7M Seed + $30M Series A) | Own App / Web, marketplace |
| Gemint | — | Gacha | $0.41M | — | — |
| Gacha TCG | — | Gacha (approx. 23% retention) | $0.37M | — | — |
| Beezie | Flow / Solana | Custody + Claw pulls | $0.25M | — | Brink's custody |
| Phygitals | Solana | Custody + gacha + Fanatics storefront | **-$0.07M** | Bootstrapped, no VC | Fanatics Collect, creator packs |

Source: DefiLlama, 2026-12-07; net revenue is after buybacks and before card procurement costs.

CC and Courtyard together capture roughly **90%** of disclosed top-tier revenue; starting at #3 Gemint, monthly net revenue falls below **$500K**. Rather than a thriving pluralistic field, this is **severe supply glut paired with extreme demand concentration**.

CC's moat is **scale plus distribution**: 130,000 tokenized cards, **$1.6B** cumulative volume, 4.5M packs ripped, and 22,000 cumulative users—yet May 2026 DAU averaged only roughly **420**, with the top 5 wallets driving **50.4%** of pulls. [Solana](https://solana.com/news/tokenized-cards-and-physical-collectibles) [4 Pillars](https://research.4pillars.io/en/research/collector-crypt-has-no-collectors) That is a small core of high-frequency players alongside one-off visitors, not a collector community.

Courtyard's moat is **collector assets, multi-category breadth, and no token**: 12M packs, watches/coins/sneakers, $37M raised, and its Polygon marketplace. Its challenge is shrinking demand—monthly revenue stepping down after May shows a marketplace-led model lacks the "one more rip" compulsion loop during a crypto bear market.

Phygitals is another instructive case: **$250M** cumulative volume, **100K+** cards, and **520K** items sold, reaching traditional collectors via a Fanatics Collect shop-in-shop without VC backing—yet negative 30-day fees on DefiLlama prove **inventory and buyback risk control** is make-or-break. [FinanceFeeds](https://financefeeds.com/how-phygitals-is-bringing-real-world-collectibles/)

Every remaining project in the map—Packly, Rip Station, GEMINT, YourGrails, Rafux, Cardz, Godpack, Clutch Packs—sits under **$500K** in 30-day revenue, mostly locked into one niche or community, and does not yet move the competitive needle. The bottom-right cluster of high mentions and low views (Deadstock, BlockRips, Tilt Rips, Slabz) is likely quest, points, or airdrop driven—chatter does not equal demand.

## The Distribution War: Wallets, Marketplaces, and Gaming Apps Are Absorbing the Category

The defining shift of H2 2026 was not new gacha launches, but **distributors plugging gacha directly into their own surfaces**:

- **June**: Solflare Packs went live with CC supply, tapping what Solflare claims is 4 million MAU.
- **October**: Pump.fun integrated CC, driving roughly **$1.4M** in single-day revenue for CC. [KuCoin](https://www.kucoin.com/news/flash/collector-crypt-achieves-1-4-million-in-daily-revenue-driven-by-pump-fun-integration)
- **November 25**: Trust Wallet launched CC collectible packs; the same day, Binance Wallet rolled out Gacha blind boxes via Renaiss with on-chain ownership of physical cards, initially without physical redemption and gated by region/account rollout. [ChainCatcher](https://www.chaincatcher.com/en/article/2307870)
- **December 4**: OpenSea launched Pack Rips powered by CC; the same day, Rarible relaunched on Solana headlined by CC's Pokémon Gacha. [Genfinity](https://genfinity.io/2026/12/04/rarible-tokenized-collectibles-impossible-solana-gacha-varible/)

The implication is unmistakable: **CC is becoming "packs-as-a-service."** Wallets and marketplaces bring users, payments, and trust; CC brings inventory, pricing, and fulfillment. For CC, this is the fastest road to scale; for the category, it means structural take-rate compression—hold fell from 8.7% in October to **5.9%** in November.

From the opposite flank, mainstream and gaming apps are entering directly:

- **Underdog Rips**: Card rips inside DFS brand Underdog, US-app only (available in every state except Nevada; unavailable in Canada), with live odds disclosure and automatic FMV buyback if untouched after 24 hours. On November 24, it launched 2.0 "Rips Games" (Pack Pinball, Putt-Putt), gamifying the reveal step. [Underdog](https://help.underdogsports.com/en/articles/16597428-what-is-underdog-rips)
- **OG.com Rips**: Card rips inside online gaming platform OG for 18+ eligible US users; no KYC to open packs, KYC required for withdrawal or shipping, complete with odds display, buyback windows, and social sharing. [OG.com](https://og.com/learn/og-rips-how-to-get-started)
- **Tilt Rips**: Mobile-first on iOS and Android, acquiring directly under the "TCG Pack Opening" app category.

That explains why **Underdog Rips approaches 1 million views**: it plugs into an existing machine with payments, compliance, and sports audiences rather than starting as a standalone crypto app. **The real rivals are wallets, marketplaces, and gaming apps—not another gacha website.**

For PMs, the lesson is blunt: buying X traffic, running points campaigns, and building another long-tail storefront is the worst strategy. Either become supply (API, white-label, inventory), own a distribution gateway (wallet, marketplace, vertical app), or build what distributors cannot (custody, grading, insurance, pricing indices).

## Risks and Scenarios

**Regulatory risk ranks first, not fourth.** Paid randomized packs plus real-world value plus instant cash buybacks brush right against gambling and sweepstakes statutes across most jurisdictions. OG.com and Underdog already run on an "18+, state-by-state availability, odds disclosure, KYC withdrawal" stack; meanwhile, several crypto-native sites advertise "no-KYC withdrawals" right on their homepage (BlockRips), making themselves obvious enforcement targets in mainstream markets. One state attorney general action or App Store removal can zero out a platform's traffic overnight.

**Token risk ranks second.** $CARDS currently trades at **$0.139** ($124.7M market cap, $274.1M FDV), down **63.7%** from its late-October ATH of **$0.3825** and **39.1%** over 30 days. Late November brought an unlock equal to roughly **6.7%** of circulating supply; as of June, roughly **72%** of supply remained vested, with unlocks continuing through November 2027. [ODaily](https://www.odaily.news/en/post/5214168) Value capture is the sharper flaw: in the October snapshot, trailing 30-day $CARDS buybacks totaled roughly **$106K** against roughly **$16.7M** in monthly unlocks—a gap exceeding **150x**. [kkdemian](https://www.kkdemian.com/en/blog/physical-tcg-collector-crypt-courtyard-revenue-token-value-capture-en) The token prices revenue-growth expectations rather than cash-flow ownership; once revenue turns down, multiples and earnings compress together.

**Demand-quality risk ranks third.** 420 DAU, top 5 wallets driving half of pulls, 92% buybacks, 2.9% value redemption, and 0.10% eBay share all point to a high-frequency player loop rather than a collector market—capable of flashy bull-market GMV, yet quick to evaporate in drawdowns.

**Inventory and custody risk ranks fourth.** A 28,000-square-foot Montana vault, Brink's, and PSA/Alt/Fanatics custody form heavy-asset operational moats, yet a single theft, grading dispute, or insurance denial is existential. CC's own CEO noted that among ~30 copycat platforms, "probably half keep their inventory in a closet"—simultaneously a barrier to entry and a sector-wide tail risk.

| Scenario | Trigger | Sector Outcome | Winners |
|---|---|---|---|
| Bull Return | BTC back above $70K+; distributor volumes scale | Top monthly volume rebounds above $250M+, take rates compress to 4%–6% | Distributors + supply chain |
| Base Case (Highest Probability) | Sideways crypto; mainstream apps scale gradually | Sector 30d net revenue $7M–$10M; continued consolidation | CC, Courtyard, 3–5 vertical players |
| Regulatory / Custody Shock | State enforcement, App Store pull, or vault incident | Revenue halves, long tail clears out, valuations drop 50%+ | Compliant operators, licensed platforms |

## Conclusion

Between 2024 and 2026, this category went from 0 to 1—proving physical cards can trade 24/7, settle via instant buybacks, and embed inside wallets and marketplaces. It has not yet gone from 1 to 10: **demand is speculative, supply is asset-heavy, revenue is cyclical, and token value capture is weak.**

The next phase turns on four fundamentals rather than flashier pack-opening animations:

1. **Net hold, not GMV.** Break out net revenue, buyback rates, and redemption rates by pack tier; volume recycled at 92% buyback carries no valuation signal.
2. **Organic secondary markets.** Without real P2P turnover and redemptions, platforms stay fee-extraction machines rather than collectible exchanges.
3. **Distribution architecture.** Gateway value inside wallets, marketplaces, and gaming apps outweighs standalone site traffic; CC's packs-as-a-service is the right strategic move, even as it permanently compresses take rates.
4. **Compliance and inventory risk controls.** Odds disclosure, limits, KYC, geo-fencing, insurance, and vault custody are the admission ticket to mainstream distribution—and exactly what long-tail sites lack.

**Bottom line:** Watch three signals over the next 6–12 months—whether CC's 30-day net revenue defends **$5M** and reclaims **$8M+**, whether OpenSea, Trust Wallet, and Binance disclose verifiable gacha volumes, and whether Underdog and OG expand rips to more states and categories. If all three materialize, the sector evolves from a casino into distribution infrastructure plus a real collector layer; if only the first holds, it converges into a small, concentrated niche.
