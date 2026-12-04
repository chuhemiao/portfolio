# Traded.gg — On-Chain Trading Card Aggregation Layer Deep Dive

## TL;DR

Traded.gg aggregates catalogs, sales, listings, and spreads across **14 trading card platforms** including eBay, Fanatics, Alt, Courtyard, and Collector Crypt into a single interface, and opens that data to developers and AI agents via REST API and MCP. Its product execution leads peers, yet monetization is still being validated: in the English Pokémon secondary market it targets, eBay, Fanatics, and Alt alone account for roughly **88%** (and all five tracked Web2 venues total **98.3%**), the real on-chain capital flow is **pack openings rather than secondary trading**, and pack inventory and odds remain in Collector Crypt's hands. Track it as **trading card data infrastructure rather than valuing it as an exchange**. There is currently no token, and the points terms explicitly state points are "non-transferable and have no cash value", so no airdrop value should be priced in.

---

## Product: A Trading Card Terminal Spanning 14 Platforms

**Traded has built a rare full-coverage catalog in trading cards rather than another vertical marketplace.** According to its official coverage data, English Pokémon includes 282 sets and **21,612 card entries** with 100% verification and **99.7%** pricing coverage; Japanese Pokémon covers 645 sets and **27,709 entries** with 77.4% pricing coverage; One Piece English has 8,015 entries in preview (pricing coverage only 0.5%); and Simplified Chinese has 1,368 entries at report grade. [Traded Data Coverage](https://www.traded.gg/docs/datasets/coverage-freshness)

What really separates Traded from a price-comparison site is its three-layer structure: catalog (card identity and variants), market data (sales and liquidity), and execution (outbound redirects or wallet settlement).

| Module | Status | Key Metrics |
| --- | --- | --- |
| Search & Catalog | Live | EN Pokémon 21,612 entries; JP Pokémon 27,709 entries; One Piece EN 8,015 entries; Simplified Chinese 1,368 entries |
| Market Analytics | Live | 30-day EN Pokémon **$181.8M / 1.9M sales**; JP $53.6M / 360K sales; EN graded card total market cap $7.3B |
| Deals | Live | 78 live discounted listings, ranked by relative valuation |
| Packs | Live (white-label) | Pokémon 7 tiers ($25–$5,000); One Piece 3 tiers ($50–$1,000) |
| API / MCP | Invite-only | 13 datasets, 15 tools, OAuth or Bearer Key |
| Storefront / Mobile / Proprietary Gacha | Roadmap | Listed as the next phase |

Two details stand out. First, **data granularity is institutional-grade**: prices are not a single "market price" but `median_3`, `median_30d`, and `median_90d` paired with evidence sale IDs, alongside listing-to-auction ratios, days-to-sell inventory turnover, and grading population history. Second, **MCP is the real differentiation**: Claude, ChatGPT, and Cursor can directly call tools such as `find`, `listings`, `deals`, `auctions`, and `get_snapshot` to query card prices and liquidity. This puts card data into AI workflows rather than waiting for people to visit a website.

## Market: Secondary Trading Is on Web2, Money Is in Packs

**Traded faces a split market where trading stays on Web2 while pack openings happen on-chain.** Using November 2026 as the window, 30-day English Pokémon sales totaled **$181.8M**, with eBay at roughly **54.7%**, Fanatics at 20.0%, Alt at 13.2% (87.9%, or ~88%, combined for the top three Web2 venues), TCGplayer at 7.5%, and Goldin at 2.9%; under Traded's tracking scope, all on-chain venues combined accounted for only **1.6%**.

| Venue | Channel Type | 30-Day Sales Share |
| --- | --- | ---: |
| eBay | Web2 Marketplace | 54.7% |
| Fanatics | Web2 Marketplace | 20.0% |
| Alt | Web2 Marketplace | 13.2% |
| TCGplayer | Web2 Marketplace | 7.5% |
| Goldin | Web2 Marketplace | 2.9% |
| On-chain venues combined (Traded scope) | On-chain | 1.6% |

*November 2026 30-day window ($181.8M total English Pokémon volume). eBay, Fanatics, and Alt total 87.9% (~88%); all five Web2 venues total 98.3%; components sum to 99.9% due to rounding.*

That **1.6%** is a **lower bound rather than the true share**. Under an independent methodology, Courtyard recorded **$27.6M** in total November platform sales, 1.18M mints, and 86,000 unique buyers ([CryptoSlam](https://www.cryptoslam.io/courtyard/sales/summary)), whereas Traded's Courtyard secondary volume stood at only about **$2.3M**, indicating that its on-chain feed captures only partial listed trades and excludes packs and some matched sales. Even on an adjusted estimate, on-chain secondary trading remains in the **high single digits** of the English Pokémon market rather than dominating it.

The real volume sits in primary issuance. Collector Crypt processed **$118.5M** in pack volume over the 30 days through November 26, down **45.7%** from **$218.3M** in the prior 30 days ([The Defiant](https://thedefiant.io/news/nfts-and-web3/collector-crypt-pack-volume-drops-46-after-october-peak)). The broader gacha sector hit a record **$354.8M** in June and pulled back to **$290.3M** in July, compared with just **$11.7M** in January 2025 ([CoinMarketCap](https://coinmarketcap.com/academy/article/tokenization-pokemon-cards-nfts-rwas)). It is a curve that grew from near zero to a $3B annualized pace, yet is cooling rapidly.

Card prices cooled at the same time: English Pokémon price indices across three eras moved **−5.6% (Vintage)**, **−4.0% (Mid-era)**, and **−7.4% (Modern)** over 30 days, while volume changed **−28.2%**, **−26.1%**, and **−1.0%** on a year-over-year basis. Over a longer horizon, trading cards remain one of the best-performing alternative assets in 2026 (up roughly **+28%** year to date), though currently pulling back from highs rather than rising in a straight line.

For market-size context, the physical trading card market is roughly **$10B–$15B** and graded cards are roughly **$10.8B**; eBay alone generated **$2.62B** in trading card sales in 2025 ([CoinDesk via CoinNess](https://coinness.com/en/news/1165278)). Traded's TAM is not that gross transaction volume itself, but the information, traffic, and execution layers built around it.

## Business Model: Thin Take Rates and a Data Option

**Traded currently earns referral fees plus pack revenue shares, both of which are thin; the real option sits in data and execution.** Its revenue lines break into four streams:

- **Affiliate referrals**: Outbound links from Deals and Market carry tracking parameters (`/link/...?source=deals`), with transactions settling on eBay, Fanatics, Alt, or on-chain venues while Traded collects an undisclosed referral fee.
- **Pack revenue share**: Packs are powered by Collector Crypt (including VRF-verifiable draw proofs), with Traded acting as a distribution front end taking a volume share.
- **Data subscriptions**: API/MCP access is currently invite-only with no public pricing, so willingness to pay remains unverified.
- **Execution and custody**: Officially positioned as an "aggregation and execution layer", yet most trades still redirect to origin venues, and proprietary gacha and storefront have not launched.

Pack unit economics can be calculated clearly. Taking the **$50** Trainer Pack as an example, official disclosures put the average pull value at **$54.75** and the buyback ratio at **85%**, yielding an instant buyback payout of roughly **$46.5** ($46.54 exact) and a **theoretical gross spread of roughly $3.5 per pack (6.9%)** before card sourcing, shipping, insurance, and bad debt. A nominal value slightly above the pack price paired with an 85% instant cash-out is the standard structure for this product category: players feel they are not losing, while the platform earns on the buyback discount and breakage.

The points system should be discounted. The Terms of Service specify that Traded points are "promotional loyalty units", not currency, cryptocurrency, stored value, or property, and are non-transferable with no cash value ([Terms of Service](https://www.traded.gg/terms)). The top account on the leaderboard holds only **7,615 points**, while daily check-ins award 25 points and card purchases or pack openings award 10 points each. For now, this system is a retention tool rather than a token precursor.

The real asset is the **card identity graph**: mappings linking Traded IDs to venue item IDs, grading certificate numbers, and aliases, layered with evidence-backed price benchmarks and portfolio/wallet views covering Collector Crypt, Phygitals, and Beezie. Once embedded into third-party systems, this kind of data carries far higher switching costs than a price-comparison page.

## Competition: Squeezed from Three Sides

**Traded's differentiation is "cross-chain, cross-platform, programmable", rather than lower fees or exclusive inventory—which is both its opportunity and its vulnerability.**

| Camp | Examples | Scale & Metrics | Relationship to Traded |
| --- | --- | --- | --- |
| Web2 Marketplaces | eBay, Fanatics, Alt | Combined 88% of 30-day EN Pokémon volume; eBay 2025 card sales $2.62B | Data sources and outbound destinations |
| Web2 Data | CardLadder, Collectr | Pricing, portfolios, and indices with entrenched user habits | Most direct substitutes |
| On-Chain Issuance & Custody | Collector Crypt, Courtyard, Phygitals | CC cumulative $1.6B, 130K cards; Courtyard Nov $27.6M, $30M Series A; Phygitals 100K cards, $250M | Suppliers and potential competitors |
| Distribution Gateways | Jupiter Gacha, Solflare Packs, Rarible | Jupiter **$50M+** volume in 10 weeks; Solflare 10K pulls in week one | Strongest channel rivals |

The most direct threat comes from **Jupiter**. It launched Gacha with Collector Crypt on July 13, reaching **$3.3M** in 22 hours, **$9M / 60,000 packs** in 5 days, and crossing **$50M** in cumulative volume by September 21 while expanding from 2 to 5 categories ([Solana Compass](https://solanacompass.com/news/jupiter-gacha-crosses-50m-in-total-trading-volume-on-solana)). When a DEX with millions of wallet users distributes from the same supply pool, the front-end gateway itself becomes commoditized.

The supply side is equally strong. Collector Crypt has processed **$1.6B** in cumulative volume across **130,000** tokenized cards; as of December 4, its CARDS token trades at **$0.149** with a market cap of roughly **$134M** and FDV of **$294M**, down **61%** from its October 21 high. Because it serves as Traded's pack supplier while operating its own marketplace and aggregation front end, bargaining power does not sit with Traded.

Traded's relative advantages rest in three areas: **Japanese and Simplified Chinese coverage** (645 Japanese sets plus Mercari Japan, Yahoo Auctions, and SNKRDUNK feeds, addressing genuine cross-market arbitrage demand), a **unified cross-chain and off-chain price benchmark**, and an **MCP interface built for AI agents**. Its disadvantages are equally clear: no exclusive inventory, no distribution scale, and no public pricing.

## Team, Capital, and Risks

**This is an early-stage team inside the Colosseum ecosystem whose product is ahead of its funding.** Traded.gg won at the Solana Frontier Hackathon and was admitted to Colosseum Accelerator Cohort 5 (announced June 29, 2026; 21 companies selected from 2,857 teams, a **0.7%** acceptance rate), with the team based in Indonesia ([Colosseum Cohort 5](https://blog.colosseum.com/announcing-colosseums-accelerator-cohort-5/)). Colosseum's standard investment is **$250,000 per company** structured as a SAFE plus token warrant ([Terms](https://www.colosseum.com/accelerator))—meaning a token is an optional path, not a commitment. Public disclosures do not list the full founding team, leaving an information gap.

Community size remains in the triple digits: Discord has **178 members** (22 online), Telegram has **43 members**, the leaderboard top score is **7,615 points**, and Deals displays **78** live discounted listings. The X account was created in March 2026 and the product launched publicly in August, about three months ago.

Key risks, ordered by importance:

1. **Supply dependency**: Pack inventory, odds, and buyback policies are all controlled by Collector Crypt, while Traded only owns the front end.
2. **Venue data dependency**: Sales and listings from eBay, Fanatics, and Alt form the core data feed; changes in API terms or anti-scraping policies would directly affect product completeness.
3. **Sector cyclicality**: Gacha volume fell **45.7%** over 30 days, CARDS is down **61%** from its high, and card price indices dropped **4% to 7.4%**; both Traded's revenue and user attention are pro-cyclical.
4. **Unproven monetization**: API pricing is undisclosed, referral and revenue-share rates are undisclosed, and no GMV is reported, leaving valuation without an anchor.
5. **Regulation**: Randomized pack openings face gambling or consumer-protection rules in several jurisdictions; while terms state the service is not an investment product and users must comply with local law, cross-border compliance costs rise with scale.
6. **Capital gap**: A $250,000 accelerator check compared with Courtyard's $30M Series A leaves no advantage in a war of attrition.

## Conclusion

Traded.gg is the product in this tokenized trading card wave that looks most like **infrastructure**: its catalog is broad, its pricing methodology is granular, its API/MCP access opened early, and it covers Japanese and Simplified Chinese markets often ignored by English-first products. Yet it sits caught between two curves—secondary trading remains overwhelmingly Web2, while on-chain growth is concentrated in pack openings controlled by suppliers and wallets. In the short term it looks more like a "Bloomberg for trading cards plus price-comparison portal" than an exchange; medium-term value depends on whether its API/MCP becomes the default interface for third parties and AI agents; long-term value depends on moving from referrals to execution and custody so it can retain the **6.9%** gross pack spread and trading fees on its own books.

Three broad paths frame the outlook: the **base case** is becoming the trading card data layer with single-digit-million annual revenue and a tens-of-millions valuation; the **bull case** is launching proprietary gacha and mobile successfully, reaching $10M+ monthly GMV and $10M+ annual revenue; the **bear case** is seeing its features absorbed by Jupiter, Solflare, or CardLadder and shrinking into a data vendor. Without GMV, ARR, or a token, any precise valuation is narrative pricing.

**Overall verdict: Product A-, Commercialization C+. Worth keeping on a watchlist, but not worth pricing as "the next OpenSea".** Four signals matter next: whether API pricing goes public and wins third-party integrations; whether proprietary gacha launches and discloses volume; whether One Piece English pricing coverage improves from **0.5%** to usable levels; and whether a seed round brings in strategic investors that supply inventory or distribution.
