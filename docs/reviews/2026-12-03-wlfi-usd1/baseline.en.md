# World Liberty Financial’s 12,121 ETH-Equivalent Sale and USD1’s Net Interest Spread

## TL;DR

- **The treasury has some relief from liquidation pressure.** On November 27–28, World Liberty Financial (WLF) sold assets equivalent to about **12,121 ETH**. WLFI traded below the old estimated liquidation threshold of **over $0.02** on November 28. WLF said it had lowered the threshold to about **$0.0063** after reducing its debt. On December 1, WLF closed the WLFI-backed position and recovered **4.99 billion WLFI**. It still had USD1 debt backed by USDC.
- **Deleveraging used up the treasury’s ETH.** WLF sold about **19,308 ETH equivalent** between November 27 and December 1, including mETH. At an average sale price of **$1,652** and an estimated cost basis of **$3,244**, the estimated loss was **$30.74 million (−49%)**. Including SOL, total sale proceeds were about **$33.20 million**. WLFI represents **94.8%** of the strategic reserve wallet’s marked value, and the ETH balance is zero.
- **Liquidity and distribution costs are the weak points for USD1.** Estimated annualized reserve yield was about **3.5%**. Dolomite’s USD1 supply rate was reported at **10.43%** at one point, and the borrow rate reached **30%**. The resulting spread estimates under those assumptions are **−6.9 and −26.5 percentage points**, respectively. USD1 circulating supply fell by about **258 million tokens** on November 28, and the token traded as low as **0.94 USDT** on Binance that day. Circulating supply was about **2.4 billion tokens** in early December, down roughly **46%** from its October high.
- **The ETH loss amounts to about 4.4 months of estimated reserve income.** At a 3.5% yield, current circulation would generate about **$61 million less in reserve income a year** than October’s daily average circulation. That difference is nearly twice the ETH loss. The debt reduction removed the liquidation risk of this collateral position. Profitability in expensive distribution channels remains unresolved.

---

## The Transactions

The sale took place while WLF’s WLFI-backed position was under pressure. WLF sold other assets to raise liquidity and reduce its loan exposure.

On November 27–28, the strategic reserve wallet `0x5be9…57dBB` sold about **10,600 ETH and 1,378 mETH** through CoW Swap over roughly 30 minutes. The sale was equivalent to about **12,121 ETH** and brought in **17.58 million USDC and 2.48 million USD1**. At a sale price of **$1,655** per ETH equivalent against an estimated 2025 cost basis of **$3,244**, the loss on this batch was about **$19.26 million**. The WLFI/USDT closing price on Binance fell from **0.0357** on November 27 to **0.0169** the next day, below the old liquidation threshold. [EmberCN](https://x.com/EmberCN/status/2126481214953738353) · [Bitquery on-chain analysis](https://bitquery.io/investigations/usd1-dolomite-pool-stuck-lenders) · [Binance daily candles](https://data-api.binance.vision/api/v3/klines?symbol=WLFIUSDT&interval=1d&startTime=1795737600000&limit=5)

On November 28, WLF said that reducing the debt had lowered the Dolomite position’s estimated liquidation price from **above $0.02** to about **$0.0063**, a reduction of roughly 70%. On December 1, the wallet sold another **1,461.7 ETH**. Two repayments totaled about **2.52 million USD1**. WLF then made a separate internal transfer to move the remaining debt of about **8.2 million USD1** to an account secured by USDC, releasing **4.99 billion WLFI**. The transfer itself added no net USD1 liquidity to the pool. [WLF’s November 28 update](https://x.com/worldlibertyfi/status/2126770483752325494) · [EmberCN](https://x.com/EmberCN/status/2127793582258143528) · [Bitquery on-chain analysis](https://bitquery.io/investigations/usd1-dolomite-pool-stuck-lenders) · [WLF’s December 1 disclosure](https://x.com/worldlibertyfi/status/2127788658308546775)

| Date | Transaction | Size and price | Result |
| --- | --- | --- | --- |
| Nov 27–28 | Sold ETH and mETH for USDC and USD1 | About 12,121 ETH equivalent, $20.06 million in proceeds, $1,655 average price | Estimated loss of $19.26 million. The estimated liquidation threshold fell to about $0.0063 after debt reduction |
| Dec 1 | Sold ETH to repay debt, then transferred the remaining debt | 1,461.7 ETH, with two repayments totaling about 2.52 million USD1 | 4.99 billion WLFI released and the position closed |
| Nov 27–Dec 1 | About 17,787 ETH, 1,378 mETH, and 18,392 SOL in total | ETH and mETH sales equivalent to about 19,308 ETH, with $31.90 million in proceeds and an average price of $1,652 | Estimated ETH-equivalent loss of $30.74 million (−49%). Total proceeds were about $33.20 million including SOL |

WLF’s WLFI collateral avoided forced liquidation. Dolomite said there was no bad debt and put the native WLFI market in reduce-only mode. USD1 withdrawal liquidity in the pool remained tight. ETH was the treasury asset WLF could sell in size without selling WLFI. WLF used the proceeds to address the debt, reducing liquidation risk on the position. [Dolomite announcement](https://x.com/Dolomite_io/status/2127925774841712965) · [Lookonchain](https://x.com/lookonchain/status/2127939957155324409) · [CryptoSlate](https://cryptoslate.com/world-liberty-sacrificed-30-million-in-ethereum-value-to-unwind-its-risky-wlfi-borrowing-strategy/)

Using the original draft’s **$1,578** as a retrospective reference, ETH was about **4.7%** below the **$1,655** sale price. Dividing ETH-equivalent sale proceeds by the amount of WLFI eventually released gives **$31.90 million ÷ 4.99 billion WLFI ≈ $0.0064 per token**, close to the estimated liquidation threshold after the debt reduction. At a WLFI reference price of **$0.0123**, the marked value of the released collateral was about **1.9 times** the sale proceeds. WLF already owned the collateral, so $0.0064 simply compares the two amounts on a per-token basis. Below that level, the marked value of the released collateral would be lower than the proceeds from the ETH-equivalent sales.

## The Treasury Today

Closing the loan removed the WLFI-backed position, leaving the treasury’s remaining assets more concentrated in WLFI.

In the original December 3, 2026 valuation snapshot, the strategic reserve wallet had about **$228.7 million** in marked net assets. Some **17.63 billion WLFI** were valued at about **$216.8 million (94.8%)**, and the ETH balance was zero. The Curve stablecoin LP position and the net Dolomite position were worth about **$11.67 million (5.1%)** combined. The amount of cash WLF could raise from them depended on exit and withdrawal conditions at the time. [OwlChart wallet snapshot](https://owlchart.com/journal/02-12-2026-usd1-got-its-stolen-money-back-and-a-london-data-centre-just-signed-up)

| Asset | Marked value | Share of net assets | Liquidity |
| --- | --- | --- | --- |
| 17.63 billion WLFI | $216.8 million | 94.8% | Very low. About 18.2% of total supply, so selling in size would move the price |
| Curve stablecoin LP | $10.07 million | 4.4% | Medium to high, depending on pool depth |
| Net Dolomite position | $1.60 million | 0.7% | Limited by available pool liquidity |
| Other tokens | About $190,000 | 0.1% | Low |
| Total | About $228.7 million | 100% | — |

On December 1, WLF disclosed **9.02 million USDC** collateral against **7.43 million USD1** debt. At **21:33 UTC** on December 2, OwlChart measured **5.34 million USDC** collateral and **3.75 million USD1** of debt. The buffer valued at about $11.67 million was larger than the later debt reading, but what WLF could access depended on whether it could withdraw the funds. Operations, buybacks, and USD1 incentives still competed for that buffer. Using the original draft’s total supply of **96.62 billion tokens**, the wallet held about **18.2%** of all WLFI. Selling in size would affect the price. [WLF debt disclosure](https://x.com/worldlibertyfi/status/2127788658308546775) · [OwlChart on-chain reading](https://owlchart.com/journal/02-12-2026-usd1-got-its-stolen-money-back-and-a-london-data-centre-just-signed-up)

WLF said it did not sell any WLFI while reducing the debt. Borrowing stablecoins against WLFI can still put spendable funds in the team’s hands, with liquidation risk attached. In April 2026, WLF deposited about **5 billion WLFI** and borrowed roughly **$75 million** in stablecoins. More than **$40 million** was then transferred to Coinbase Prime. [Crypto.news](https://crypto.news/world-liberty-addresses-risk-concerns-over-5b-wlfi-collateral-position-on-dolomite/)

WLF launched a WLFI buyback in November. Initial funding could include USD1 reserve-related income and other sources. Buybacks could support the token price. As circulating supply contracts, buybacks and balance-sheet repair draw on the same limited funds. [Phemex announcement coverage](https://phemex.com/news/article/trumpbacked-world-liberty-financial-announces-wlfi-token-buyback-program-funded-by-usd1-reserve-revenue-102591) · [DefiLlama buyback tracking](https://defillama.com/protocol/world-liberty-financial)

After the debt reduction, the main risks became WLFI’s price and market depth. If WLFI fell another **50%**, the position in the table would lose about **$108.4 million** at market prices, around **3.5 times** the ETH loss. ETH has a deeper external market. Realizing the quoted value on 17.63 billion WLFI would be difficult.

## The USD1 Ledger

Stablecoins earn gross reserve income from short-term US Treasuries and cash equivalents. What remains depends on distribution costs, including exchanges, DeFi incentives, market making, and airdrops. USD1 faces funding costs above its reserve yield in some channels.

DefiLlama’s end-of-day UTC series shows USD1 circulation falling from an October high of **4.469 billion tokens** on **October 6, 2026** to **2.424 billion (−45.8%)** on **December 1**. It fell to **2.408 billion (−46.1% from the high)** by the end of December 2. Net supply fell about **258 million USD1** on November 28, and the end-of-day balances from November 2 through December 2 show a decline of about **1.483 billion USD1**. DefiLlama estimated **$12.09 million** in October reserve income. Relative to an average circulating supply of about **4.163 billion USD1** during the month, that implies a simple annualized yield of about **3.5%**, close to the **3.5%** Circle disclosed for the third quarter. At the current circulating supply of about **2.4 billion USD1**, estimated gross reserve income at that yield comes to **$7 million per month, or $84 million per year**. [DefiLlama supply](https://defillama.com/stablecoin/world-liberty-financial-usd) · [DefiLlama income](https://defillama.com/protocol/world-liberty-financial) · [Circle quarterly filing](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm)

| UTC date | USD1 circulating supply at day-end | WLFI/USDT close |
| --- | ---: | ---: |
| Nov 27 | 2.851 billion | 0.0357 |
| Nov 28 | 2.592 billion | 0.0169 |
| Nov 29 | 2.519 billion | 0.0154 |
| Nov 30 | 2.443 billion | 0.0131 |
| Dec 1 | 2.424 billion | 0.0142 |

The table uses USD1 snapshots from 00:00 UTC on the following day and Binance spot daily closes for WLFI. Both measures weakened in the last week of November, consistent with liquidity and collateral values coming under pressure together. The table does not identify individual redemptions behind net supply changes on each chain. The two series alone cannot establish causation. [DefiLlama supply](https://defillama.com/stablecoin/world-liberty-financial-usd) · [Binance daily candles](https://data-api.binance.vision/api/v3/klines?symbol=WLFIUSDT&interval=1d&startTime=1795737600000&limit=5)

At the start of the run, Dolomite’s USD1 pool held about **$105 million**, and three groups of borrowers accounted for **over 99%** of the loans. WLF’s two accounts owed about **31.2 million USD1** combined, or roughly 30%. Two other exposures through Concrete were about **45.3 million** and **28.4 million USD1**. Two Gate-linked wallets supplied about **91.9 million USD1**, or about **87%**. In an April 2026 snapshot, the USD1 supply rate was **10.43%**, after reaching **34%** earlier. USDC and USDT were at **9.07%** and **7.74%**, respectively, in the same snapshot. The USD1 borrow rate reached **30%** at one point, when almost all the pool’s funds had been borrowed. [Bitquery on-chain analysis](https://bitquery.io/investigations/usd1-dolomite-pool-stuck-lenders) · [BlockBeats rate snapshot](https://en.theblockbeats.news/flash/340640) · [Phemex borrow rate](https://phemex.com/news/article/wlfi-borrows-5044m-on-dolomite-amid-30-loan-rate-71651)

| Measure | Value | Interpretation |
| --- | --- | --- |
| Reserve yield | About 3.5% | Estimated from reserve size and gross reserve income. Close to the yield disclosed by Circle |
| Dolomite USD1 supply rate | 10.43% at the snapshot, with an earlier peak of 34% | Depositor rate, which varies with utilization and incentives |
| Dolomite USD1 borrow rate | Reached around 30% | Estimated funding cost for borrowers at that point |
| Negative spread under the two assumptions | −6.9 and −26.5 percentage points | 3.5% less 10.43% and 30%, respectively |
| Per $1 billion in high-cost circulation | Negative spread of about $69.3 million a year | Assumes the entire balance is funded at 10.43% and earns 3.5% |
| Estimated ETH loss divided by current monthly gross reserve income | About 4.4 months | $30.74 million ÷ about $7 million |

Dolomite’s supply and borrow rates move with utilization. The spreads show the pressure WLF faces when paying for liquidity through high-cost channels or borrowing directly. Public data are insufficient to infer an overall USD1 net profit margin. Dolomite powers the lending interface for WLFI Markets. Its co-founder Corey Caplan also serves at WLF, which disclosed receiving integration and marketing fees from Dolomite. BitGo handles USD1 issuance and direct redemption. WLF affiliates own the brand, provide some services, and have an economic interest in reserve income. Supply and borrowing are both concentrated among a few accounts, so the pool data provide little evidence of independent, sustained demand. [Dolomite interest rate mechanics](https://docs.dolomite.io/guide/stats) · [Cointelegraph](https://cointelegraph.com/news/wlfi-crash-world-liberty-lending-dolomite) · [AI Financial filing](https://www.sec.gov/Archives/edgar/data/862861/000149315226054713/form10-qa.htm) · [WLF disclosure](https://worldlibertyfinancial.com/multichain)

BitGo’s October 31 attestation showed **$3.8751 billion** in assets available for redemption and **3.8468 billion USD1** then redeemable, for a simple coverage ratio of about **100.74%**. After including **27.824 million USD1** that were temporarily restricted, the reported surplus was about **$454,400**. The attestation covers end-of-October balances. Verification of reserves on November 28 depends on a subsequent attestation. Binance’s USD1/USDT traded as low as **0.94** that day and closed at around **0.9990**. When Dolomite’s funds have already been borrowed, depositors need liquidity to return before they can withdraw. Traders holding transferable USD1 can sell at a discount on secondary markets. Direct redemption through BitGo is available to accounts that meet its requirements. [BitGo’s October attestation](https://landing.bitgo.com/rs/552-OGK-141/images/USD1_Reserve_Attestation_Report_October_2026.pdf) · [Binance USD1 daily candles](https://data-api.binance.vision/api/v3/klines?symbol=USD1USDT&interval=1d&startTime=1795824000000&limit=2) · [Bitquery on-chain analysis](https://bitquery.io/investigations/usd1-dolomite-pool-stuck-lenders)

## Competitive Position

RLUSD and USDG have overtaken USD1 as its circulation has declined. The ranking uses DefiLlama’s December 3, 2026 snapshot of circulating supply for dollar-pegged tokens, valued at face value. [DefiLlama stablecoin data](https://stablecoins.llama.fi/stablecoins)

| Stablecoin | Circulating value | Position |
| --- | ---: | --- |
| USDT | $172.97 billion | First |
| USDC | $68.48 billion | Second |
| USDe | $4.794 billion | Yield-bearing |
| USDS | $3.808 billion | DeFi-native |
| DAI | $3.700 billion | DeFi-native |
| RLUSD | $2.851 billion | Has overtaken USD1 |
| USDG | $2.629 billion | Exchange consortium, ahead of USD1 |
| **USD1** | **About $2.40 billion** | **Eighth** |
| PYUSD | $2.299 billion | Just behind USD1 |

USD1 circulation peaked at about **4.469 billion tokens** in early October and stood at about **2.4 billion** in this snapshot, less than **1%** of USDT and USDC’s combined **$241.5 billion**. At a **3.5%** reserve yield, current circulation would generate about **$61 million less in gross reserve income per year** than October’s daily average circulation. Paying high rates to sustain that scale would leave less funding for operations.

Circle reported a **3.5%** reserve return for the third quarter, down **61 basis points** year over year. Larger issuers also face falling rates. USD1 must compete with this level of underlying yield. If expensive channels lack organic demand, circulation could contract further when incentives taper off. [Circle quarterly filing](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm) · [Circle earnings release](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000309/finalq3epr-110326.htm)

At a December 1 hearing, the head of the US Office of the Comptroller of the Currency (OCC) said the agency would look into the USD1 depeg and BitGo’s issuance arrangement. Senator Warren had already called for scrutiny of the arrangement. The OCC says the **GENIUS Act** and its final implementing rule will take effect on **January 18, 2027**. On **August 14, 2026**, the OCC issued preliminary conditional approval for World Liberty Trust Company. If the trust bank receives approval to open and takes on the USD1 reserve assets and liabilities from BitGo, WLF could retain more of the economics of issuance within the group. The hearing and the conditions of approval leave the timeline and ultimate costs uncertain. [Congressional hearing](https://financialservices.house.gov/calendar/eventsingle.aspx?EventID=411254) · [Decrypt hearing coverage](https://decrypt.co/384406/occ-to-look-into-world-libertys-usd1-depeg-comptroller-tells-congress) · [Warren’s letter to the OCC](https://www.banking.senate.gov/imo/media/doc/20250731_letter_to_gould_re_occ.pdf) · [OCC conditional approval](https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2026/cd1385.pdf) · [OCC final rule announcement](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html)

## Scenarios and What to Watch

The base case is continued operations at a smaller scale, with little prospect of a V-shaped recovery in the short term. These are the original draft’s scenario estimates for gross reserve income, before distribution and operating expenses.

| Scenario | Conditions | Implications for the treasury and USD1 |
| --- | --- | --- |
| Base | USD1 stabilizes at 2 billion–2.5 billion, Dolomite liquidity returns, and WLFI trades at $0.01–$0.015 | About $70 million–$85 million in annual gross reserve income. Interest supports operations, buybacks remain limited, and there are no forced WLFI sales |
| Upside | The OCC trust bank charter takes effect and the bank assumes issuance, organic Binance/MGX flows return, and USD1 exceeds 3 billion | Net interest spread could improve, WLFI could return to $0.02–$0.03, and the treasury buffer could grow |
| Downside | USD1 falls below 2 billion, Dolomite liquidity remains constrained, and WLFI falls below $0.006 | Annual gross reserve income falls below $70 million. WLF could be forced to sell WLFI or borrow again. Liquidity and price could come under further pressure from each other, and regulatory pressure increases |

Six indicators to watch follow.

1. **Daily USD1 circulation.** Whether it holds **2.4 billion USD1** determines the reserve income base.
2. **Dolomite’s USD1 pool.** Watch whether funds become available for withdrawal and whether the native WLFI market stays in reduce-only mode.
3. **BitGo’s November reserve attestation.** Once published, check whether reserve assets still exceed 100% of the token balances they are meant to cover after the depeg.
4. **WLFI buybacks and reserve income.** If circulation continues to shrink and buybacks continue, the treasury buffer will decline.
5. **The OCC and the GENIUS Act.** Watch the **January 18, 2027** effective date and the conditions for the trust bank to open.
6. **WLFI relative to $0.0064.** This threshold compares the marked value of the recovered collateral with the ETH sale proceeds.

## Conclusion

WLF reduced the estimated liquidation threshold from **above $0.02** to about **$0.0063**, then closed the WLFI-backed position. It recovered **4.99 billion WLFI**, and Dolomite reported no bad debt. The liquidation risk for that loan is gone.

The short-term cost to the treasury was the loss of readily saleable ETH, leaving most of its remaining value tied to WLFI. Funding in one of USD1’s key DeFi channels costs far more than its roughly **3.5%** reserve yield. Dolomite’s funds are concentrated among a few borrowers and depositors, and USD1 circulation is down about **46%** from the October high. Issuance, distribution, borrowing, and fee income still link the participants’ interests and risks.

**The immediate deleveraging succeeded. Expensive distribution remains a problem.** The next two numbers to watch are **2.4 billion USD1** in circulation and a **$0.0064** WLFI price. Circulation determines the scale of reserve income. The price benchmark shows whether the released collateral’s marked value covers what the ETH-equivalent sales brought in over the same period.
