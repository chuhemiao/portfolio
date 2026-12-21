# Web3 Gacha and Collectibles Deep Dive: Unit Economics After Portal Migration (Dec 2026)

## TL;DR

- **The market is cooling, not collapsing**: Under Blockworks' methodology, volume peaked at $344.4M in June before sliding to $198.3M in November (DefiLlama seven-platform total, −46% MoM) and falling another 13% from Dec 1 to Dec 19. Even so, cumulative on-chain TCG volume over the first 10 months of 2026 reached roughly **$2.32B** in a category that barely existed two years ago.
- **Supply remains heavily concentrated**: Collector Crypt accounted for **58.6%** of the November sample, generating $415.12M in Q4 pack sales yet retaining only **$32.72M** after buybacks (92.4% buyback rate). At the same GMV, differing buyback rates can produce a 5x spread in reported revenue.
- **What actually shifted is the trading portal**: Out of $4.59M in single-day GMV on Dec 16, Coinbase already captured **14.5%**, Binance Wallet 10.7%, Jupiter 9.3%, Pump.fun 6.0%, and Trust Wallet 2.6%. Among Collector Crypt's protocol fees, **34.6% comes from Base**, and on a 24-hour basis Base and Solana are nearly split down the middle.
- **Demand skews toward trading rather than collecting**: In Q3, 548 wallets drove **83%** of Collector Crypt's pack spend. Twelve-month retention sits at 9.8% (Collector Crypt), 2.0% (Courtyard), and 1.3% (Phygitals), with up to roughly 98% of cards sold back immediately.
- **Token cash flows trade at a steep discount**: CARDS carries a $133.5M market cap, about 1.24x annualized 30-day net fees ($107.5M). Yet token holders received only **$171K** over 30 days (roughly 1.5% annualized), and 59.26M tokens (3.01% of total supply) begin unlocking monthly starting Dec 29.

---

## Market Size: A June Peak, and a November Pullback Rather Than a Collapse

Three independent datasets land in the same ballpark, differing mainly in scope. Crypto.com Research tallied roughly **$2.0B** cumulatively in 2026 through Oct 24, Blockworks put monthly volume at a $344.4M June peak and $284.3M in July, and Biteye reported **$2.32B** in on-chain TCG volume across the first 10 months—all within the same order of magnitude ([Cryptic](https://crypticweb3.com/onchain-gacha-tokenized-collectibles-market-report/) · [Biteye](https://www.panewslab.com/en/articles/01a2970b-7521-76e1-aee1-f2461a0faa40)).

Daily series across seven DefiLlama platforms (Collector Crypt, Courtyard, Phygitals, Beezie, Gemint, Top.Market, and Monster) suggest November's slide looks more like a pullback from October's high. October was Collector Crypt's strongest month since tracking began in May; in November, Collector Crypt fell 46% MoM, Courtyard fell 58%, and Phygitals was roughly flat.

| Period | Seven-Platform Total | MoM Change |
| --- | --- | --- |
| 2026-08 | $332.8M | — |
| 2026-09 | $294.2M | −12% |
| 2026-10 | $370.1M | +26% |
| 2026-11 | $198.3M | −46% |
| 2026-12-01 to 12-19 | $112.1M | −13% (vs. same Nov window) |

Note: This series includes Courtyard's secondary marketplace volume and has no Monster data after Nov 1, placing its totals above pack-sales-only counts (higher than Blockworks and Crypto.com). Blockworks also noted that monthly activity swung by more than 25% in 6 of the 12 months through August 2026, so a single monthly print cannot define a trend.

## Supply Side: Four Suppliers, Four Different P&Ls

Translating gross volume into what remains after buybacks splits the four suppliers into two groups. Collector Crypt and Top.Market both keep net retention (post-buyback revenue as a share of pack sales) in the 7%–8% range, Courtyard achieves higher retention through secondary marketplace fees, and Phygitals saw pack fees turn negative in August and November as buyback payouts exceeded fee inflows.

| Platform | Settlement Chains | 30d Volume | Latest Quarter Net Revenue | Net Revenue Trajectory (Q2 → Q3 → Q4†) | Buyback Rate |
| --- | --- | --- | --- | --- | --- |
| Collector Crypt | Solana / Base / Robinhood / Arbitrum | $112.46M | $32.72M | 32.75 → 34.75 → 32.72 | 92.4% |
| Courtyard | Polygon | $30.2M | $5.33M | 17.76 → 7.63 → 5.33 | 75.6% (Jul) |
| Phygitals | Solana | $16.23M | −$0.07M | 5.16 → 0.90 → −0.07 | — |
| Top.Market | Base | $4.05M | $0.87M | — → 0.10 → 0.87 | 93.3% |

Note: Figures in $M; Q4† denotes quarter-to-date (labeled "Dec 2026 to date" on DefiLlama). Data from DefiLlama protocol pages for [Collector Crypt](https://defillama.com/protocol/collector-crypt), [Courtyard](https://defillama.com/protocol/courtyard), [Phygitals](https://defillama.com/protocol/phygitals), and [Top.Market](https://defillama.com/protocol/top-market).

A few details stand out:

**Collector Crypt's cash flows rely heavily on buyback-and-rerip turnover.** In Q3, $426.34M in pack sales minus $398.76M in buybacks left $27.58M net; adding $6.88M from fiat rails plus royalties brought gross revenue to $34.75M. Pine Analytics estimated Q3 gross profit at $25.4M—close to DefiLlama's range but from a different methodology. Cumulative fees since June 2025 total **$134.86M**.

**Courtyard runs a different business.** It monetizes platform fees rather than pack spreads. Q2 revenue of $17.76M led the entire category for a single quarter, but revenue fell to $7.63M in Q3 and $5.33M Q4-to-date—a 70% drop over six months. Secondary trading keeps it in the game, at the cost of revenue rising and falling directly with market activity. It has raised $37M ($7M seed in 2022; $30M Series A in July 2025).

**Top.Market is an underappreciated new entrant.** Launched in September, it logged $12.93M in Q4 pack sales and $12.07M in buybacks, lifting revenue from $99K in September to $244K in November and $254K in December to date—one of the few platforms growing against the tide. It operates entirely on Base, though it should not be confused with Coinbase's channel: the two share a chain, not an operator.

## Distribution: Entry Portals Shift from DApps to Exchanges and Wallets

The daily table for Dec 16 (the latest complete day on the dashboard) captures the structural shift clearly: **nine portals combined for $4.59M in GMV, and five of them are not the suppliers themselves.**

| Platform (2026-12-16 UTC) | GMV | Share | Paying Wallets | Avg. Pack Price | GMV / Wallet |
| --- | --- | --- | --- | --- | --- |
| Collector Crypt | $1,362,694 | 29.7% | 634 | $108.77 | $2,149 |
| Courtyard | $897,371 | 19.5% | 5,784 | $20.77 | $155 |
| Coinbase | $665,200 | 14.5% | 862 | $87.09 | $772 |
| Binance Wallet | $489,928 | 10.7% | 485 | $104.51 | $1,010 |
| Jupiter | $426,514 | 9.3% | 150 | $54.41 | $2,843 |
| Pump.fun | $277,080 | 6.0% | 440 | $47.02 | $630 |
| Renaiss | $227,632 | 5.0% | 120 | $77.37 | $1,897 |
| Phygitals | $127,222 | 2.8% | 332 | $43.05 | $383 |
| Trust Wallet | $119,250 | 2.6% | 167 | $55.75 | $714 |

Source: [TCG Gacha Competitive Dashboard](https://dune.com/tcg_gacha/tcg-gacha-competitive-dashboard); market share comes directly from dashboard fields, while totals and averages aggregate the daily table.

The dashboard's partner-attribution ratio underscores that suppliers are turning into wholesale and settlement layers rather than consumer-facing apps. Collector Crypt rose from 25.6% on Dec 14 to **62.2%** on Dec 16; Renaiss stood at **99.8%** on Dec 15 and 87.9% on Dec 16; Phygitals posted 61.2% and 69.7% across those two days. These figures show the composition of protocol GMV, not incremental GMV or channel fee splits.

The rollout timeline is equally clear. Solflare (Jun 11), Rarible (Jun 22), and Jupiter (Jul 13) integrated early, followed by Tria (Nov 4), Binance Wallet and Trust Wallet (Nov 25, with Trust Wallet publishing formal product details only on Dec 16), and OpenSea beta. Mid-December brought two headline launches: Coinbase Collect (Dec 16; USDC on Base, buyback at 94% of estimated value within 72 hours, inventory supplied by Collector Crypt, US only excluding New York) and Gate × CatchBack (Dec 17; five categories, on-platform USDT settlement, 100% buyback at "item reference value" within the first 24 hours, campaign running through Dec 27) ([PANews](https://www.panewslab.com/en/articles/01a2835d-266b-750a-ac1d-dbec6abf227b) · [Gate Announcement](https://www.gate.com/announcements/article/103372)).

Distribution alone does not guarantee retention. Blockworks found daily spend through Jupiter dropped 68% within three weeks of launch; on Dec 16, **150 wallets opened 7,839 packs—an average of 52.3 packs per wallet**, reflecting a small, high-frequency cohort. By contrast, Courtyard recorded 5,784 wallets averaging 7.5 packs at $20.77 per pack on the same day. Inside one vertical, one side resembles high-frequency exchange flow while the other operates like a collector marketplace.

## Unit Economics: 87.7% Buybacks, 9.8% Retention, and 548 Wallets

Across the top five platforms in July, $284.3M in pack spend met $249.4M in buybacks, meaning **87.7% flowed back to buyers**. The remaining $34.9M still had to cover card sourcing, grading, custody, logistics, and payment costs, and Blockworks explicitly noted that outsiders cannot tell whether any operator is profitable. Dispersion across platforms is wide: in July, Courtyard returned 75.6%, Collector Crypt and Beezie returned 92.9%, and Monster returned 97.9%.

Demand structure matters more than headline volume:

- **Wallet concentration**: In Q3, 548 wallets spending $100K or more accounted for **83%** of Collector Crypt's pack volume, while total buyers doubled from 10,978 in Q2 to 21,876 in Q3.
- **High whale churn**: Only 18 of September's top 100 wallets had also ranked in June's top 100.
- **Retention**: Twelve months after first play, active retention was 9.8% at Collector Crypt, 2.0% at Courtyard, and 1.3% at Phygitals.
- **Where the cards go**: Collector Crypt's CEO told Barron's that as many as 98% of cards are sold back immediately, and a six-month sample showed 178 digital packs opened for every physical card shipped. Industry-wide on-chain card resales reached just $7.9M in July—only 1.1% of the broader $702.6M resale market—showing growth is not driven by secondary card trading.

Pack GMV therefore measures how many times the same capital cycles between buybacks and re-rips rather than fresh consumer demand. Any channel partnership optimizing for GMV naturally amplifies turnover of existing capital without necessarily bringing in net new money—the exact mechanism by which buying a $100 pack, selling back at $92.9, and opening another rapidly inflates gross volume on a small bankroll.

## Token and Risks: CARDS's Cash-Flow Discount

$CARDS trades at $0.1489 for a **$133.48M** market cap and $293.51M FDV, with 896M circulating out of 1.971B total supply. It is down 2.85% over 24 hours, up 6.88% over 7 days, and up 1.45% over 30 days—a **61%** drawdown from its Oct 21, 2026 all-time high of $0.3825—on $1.79M in 24-hour volume.

Translating DefiLlama fees into valuation, 30-day protocol fees of $8.96M ($5.85M on Solana, **$3.10M on Base**) annualize to roughly $107.5M, placing market cap at **1.24x**. Three layers must be kept distinct, however. First, those fees represent post-buyback gross revenue before card sourcing, grading, and custody costs. Second, token holders captured only **$171K** over 30 days (roughly 1.5% annualized yield), and $1.37M in cumulative holder revenue equals just **1.0%** of $134.86M in cumulative fees. Third, monthly unlocks of 59.26M tokens (3.01% of total supply) start Dec 29, totaling 410M tokens through August 2027—**45.8%** of current circulating supply.

On the risk side, the most concrete developments stem from regulation and channel terms rather than security incidents:

| Risk | Current Evidence |
| --- | --- |
| Jurisdictional classification | The New York State Gaming Commission called digital rips "online gambling masquerading as harmless entertainment"—a comment rather than a ruling, with no court precedent as of mid-December; lawsuits so far target off-chain platforms such as Whatnot and Fanatics Live |
| Channel accessibility | Coinbase Collect is limited to the US excluding New York; Binance Wallet offerings face regional and compliance restrictions |
| Buyback terms | Buyback ratios, caps, and windows remain platform-adjustable parameters (Gate's 100% applies to "item reference value," not original pack price) |
| Single-IP reliance | Pokémon accounted for 80.8% of Collector Crypt's July pack spend |
| Custody and grading concentration | Multiple platforms rely on the same grading, vaulting, and payment providers, meaning a single failure could hit trust across operators simultaneously |
| Bargaining power | Coinbase and Gate run only the storefront while Collector Crypt and CatchBack supply inventory; revenue shares and listing terms remain undisclosed |

## Conclusion

Competition in this sector has moved from who builds the slickest pack-opening UI to whose inventory turnover, pricing, and buyback terms retain users—and the data shows that contest is far from settled. Collector Crypt still held 58.6% of November volume, yet 43.1% of Dec 16 GMV flowed through exchange, wallet, and external portals. Its fee base was reshaped within a single month as well, with Base contributing 34.6% of 30-day fees and nearly matching Solana on a 24-hour basis ($250,780 vs. $251,404).

**Next-step tracking framework (four verifiable indicators).** First, watch price and fee absorption after 59.26M CARDS tokens unlock on Dec 29. Second, monitor buyback fulfillment and retention once the Gate × CatchBack campaign ends on Dec 27, alongside whether Coinbase Collect users return for repeat rips (the Dune dashboard has not refreshed past Dec 16, leaving Dec 16 as the latest daily table). Third, track whether November's 46% MoM drop is confirmed in full Q4 quarterly totals. Fourth, watch whether platforms begin voluntarily disclosing post-buyback net retention—at an 87.7% industry buyback rate, only that metric reveals who is actually making money. Data boundaries are equally clear: DefiLlama does not track Renaiss, the Dune dashboard stops at Dec 16, and Collector Crypt's quarterly fee table and volume figures cannot be cross-reconciled. The judgments above should therefore be treated as testable research hypotheses rather than settled conclusions.
