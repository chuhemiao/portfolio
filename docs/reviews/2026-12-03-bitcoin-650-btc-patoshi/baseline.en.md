# 650 Bitcoin and Patoshi: Comparing One Batch of Transfers With an Estimated Million-Bitcoin Holding

## TL;DR

On December 3, 2026, 13 confirmed transactions spent **650 BTC** in early block rewards. At the common reference price of **$53,600 per BTC** used in the original analysis, those rewards were worth about **$34.84 million**. At the same price, the **1,023,352 BTC** unspent balance reported by Bitquery through September 1 was worth about **$54.9 billion**, roughly **1,570 times** as much. The first amount measures actual on-chain spends. The second comes from a statistical classification of a historical miner’s output.

Of the rewards, **6 were from 2009 and 7 were from 2010**, and the transactions were confirmed within about four hours. The unusual feature was the frequency, compared with **0 and 8**, respectively, in Bitcoin.com’s count through December 15, 2025. None of the 13 blocks appeared on the public Patoshi comparison list, and Bitquery gave only 3 of them low-confidence labels. The evidence does not establish Patoshi’s involvement. The batch is useful for observing how the market reads a cluster of early coin spends.

---

## A Difference of About 1,570 Times

| Dimension | Verified December 3 sample | Estimated Patoshi holdings |
|---|---|---|
| Size | 650 BTC in original block rewards | 1,023,352 BTC unspent since the classified outputs were created, verified through 2026-09-01 |
| Value at the same price | About $34.84 million | About $54.9 billion |
| Share of issuance | About 0.0032% | About 5.1% |
| Block sample | 13 coinbase reward outputs | 21,953 blocks in the public comparison list and 23,466 in Bitquery’s frozen set |
| Sample period | 2009-12-16 to 2010-01-10 | Bitquery examined the first 54,316 blocks, spanning about 16 months |
| Evidence | Confirmed spends of P2PK rewards | Classification from a miner’s statistical fingerprint, followed by a spend audit |
| Spending record | 13 first-wave spends from 04:27 to 08:18 UTC | 31 rewards spent on the public comparison list through September 1, 2026, with the last observed spend in December 2017 |

Both valuations use **$53,600 per BTC**, and both shares are based on the same December 3 estimate of about **20.12 million BTC** in cumulative block subsidies. Bitquery’s on-chain balance cutoff was block **965,051**. The 650 BTC amount was **0.064%** of the balance, or about 640 BTC per million. The price conversion shows the relative scale.

Bitquery reported **99.2%** agreement between its highest-confidence tier and the public reconstruction. That measures overlap between two classifications in that tier. About **22,000** and **23,500** are the counts for the public comparison list and Bitquery’s frozen set, respectively. After varying its classification thresholds, Bitquery estimated about **890,000 to 1.17 million BTC** mined, corresponding to the original draft’s range of roughly **900,000 to 1.17 million BTC**. Estimated production and the September 1 unspent balance measure different things. [Bitquery investigation and data](https://bitquery.io/investigations/satoshi-nakamoto-net-worth) · [Cumulative block subsidy calculation](https://github.com/bitcoin/bitcoin/blob/v30.0/src/validation.cpp)

In February 2025, Arkham announced about **22,000 newly labeled addresses** and estimated holdings of **1,096,354 BTC**. That month, Coinbase researcher Conor Grogan used Arkham’s figures to estimate about **$108 billion**. Arkham subsequently estimated the 2025 peak at about **$137 billion**. The figures reflect BTC prices on different dates and a set of holdings separate from Bitquery’s reconstruction. At this article’s common reference price, Arkham’s balance was worth about **$58.8 billion**. [Arkham labeling announcement](https://arkm.com/announcements/update-100-billion-in-satoshi-nakamotos-holdings-now-on-arkham) · [Reporting on the February valuation](https://cointelegraph.com/news/satoshi-nakamoto-bitcoin-holdings-wealth-surpasses-bill-gates) · [Arkham’s annual valuation](https://arkm.com/research/satoshi-nakamoto-net-worth-2025)

## Spend Records and Miner Attribution

In the 13 transactions, the P2PK input signatures checked against the respective public keys in the original reward outputs. The public keys were in the old outputs. The inputs supplied only signatures. The confirmations establish that the signature conditions were met at the time of spending. The records do not reveal who controlled the assets, whether the same operator signed the spends, or how the keys were held over time. [Transaction-by-transaction review of the 650 BTC](/en/blog/bitcoin-early-miner-650-btc-dormant-transfer-en)

Patoshi is the name Sergio Demián Lerner gave to a mining pattern when studying early blocks in 2013. The block header’s `nonce` and the coinbase’s `extraNonce` left statistical features that can be compared. The pattern may point to a dominant early miner. Attributing it to Satoshi would require other evidence. In Bitquery’s public comparison list, **31 rewards totaling 1,550 BTC** had been spent. In Bitquery’s review through September 1, the most recent spend was in **December 2017**. [Lerner’s original analysis](https://bitslog.com/2013/04/17/the-well-deserved-fortune-of-satoshi-nakamoto/) · [Bitquery’s spend audit](https://bitquery.io/investigations/satoshi-nakamoto-net-worth)

I compared the 13 block heights in this batch with Bitquery’s data and the public reconstruction. **There were 0 matches in the public list. Bitquery labeled 3 samples as low-confidence and left the other 10 unclassified.** Another easily misread calculation is **13 ÷ 3,947 ≈ 0.33%**. The numerator counts only rewards spent in this batch. The denominator counts every block from height **29,989 to 33,935**. That is the sample share, which cannot establish anyone’s share of hash rate. Even if one miner produced around six-tenths of all blocks in that interval, the resulting estimate of about **2,300 blocks** would not tell us whether these 13 spends belong to that miner. [Bitquery data and confidence grades](https://bitquery.io/investigations/satoshi-nakamoto-net-worth)

## The Frequency Stands Out More Than the Amount

Bitcoin.com counted **8 first spends of 2010 coinbase rewards (400 BTC)** through **December 15, 2025**, and **0** from 2009. The figures are year-to-date as of December 15. The full-year review published the next January also found no first spend from 2009 addresses in its dormant-address sample, but address-level and coinbase-output counts use different denominators. A small net outflow on December 29 from a 2010 address was shown by its original inputs to be unrelated to block rewards. [December 15 tally](https://news.bitcoin.com/early-bitcoin-moves-slow-significantly-in-2025-as-2010-block-rewards-rarely-budge/) · [Full-year address-level review](https://news.bitcoin.com/some-of-bitcoins-oldest-wallets-drove-dormant-spending-patterns-in-2025/) · [Btcparser’s December archive](https://btcparser.com/1/?d=202512)

The **6 spends from 2009 and 7 from 2010** in this batch were confirmed from **04:27 to 08:18 UTC** on December 3. Seven is already close to the eight recorded in the earlier comparison window. Another 3 rewards were confirmed spent at **09:03:53 UTC**, including 2 from 2009 and 1 from 2010. Through the **10:27 UTC** check, **8 rewards from each year** were confirmed spent. On a consistent market basis, the close of the five-minute candle labeled **09:30 UTC** that day put Bitcoin down **7.6%** from 24 hours earlier and **28.1%** from the same time 30 days earlier. In a market like this, a cluster of early coin spends can suggest to traders that more holdings may follow. Actual sales and price effects still require separate evidence. [Binance BTC/USDT spot intraday data](https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=5m&startTime=1796290200000&limit=1)

## If a Large Portion of the Estimated Holdings Came to Market

If an amount at the scale of **1,023,352 BTC** became available to trade, it would be about **5.1%** of issuance. That would be worth roughly **$54.9 billion** at the reference price here, and selling it directly on spot markets over a short time would face considerable liquidity constraints. Large OTC trades, structured trades, and staged execution over a longer period are possible routes. Market impact would depend on net sales, their pace, and buyers’ ability to absorb them.

An OTC trade in July 2025 provides an actual reference point. Galaxy said it had sold **more than 80,000 BTC** for an early investor, with an announced valuation of **more than $9 billion**, and described the sale as part of estate planning. Using **80,000 BTC** as a baseline, the balance in Bitquery’s estimate is roughly **12.8 times** larger. Galaxy’s statement did not link the client to Patoshi. Quoted value, execution method, and market conditions cannot be directly extrapolated from that trade. [Galaxy transaction announcement](https://investor.galaxy.com/news-releases/news-release-details/galaxy-executes-one-largest-notional-bitcoin-transactions-ever)

The observable activity on December 3 was a move in batches. Each transaction had a single output with no separate change, fees ranged from **1.19 to 3.27 sat/vB**, and the funds went to **13 different P2WSH output scripts**. In a hypothetical comparison based only on transaction count, spending roughly **22,000 rewards** one at a time would be about **1,700 times** this batch of 13 transactions. The scenario only measures on-chain scale. The sample has no evidence of a completed sale, and P2WSH does not establish whether the scripts require multiple signatures or who holds the funds. [P2WSH rules](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki) · [Transaction-by-transaction review of the 650 BTC](/en/blog/bitcoin-early-miner-650-btc-dormant-transfer-en)

## Conclusion

The movement of 650 BTC amounted to **0.064%** of the estimated holdings. Its research value comes mainly from how many early rewards were spent in so little time. There is too little evidence to attribute this sample to Patoshi or to use 13 spends to infer a wider willingness to sell among early miners. If first spends of 2009 rewards continue for days after the **6 in the first wave**, there will be new data against which to test expectations of supply.

1. **Changes in attribution.** Cross-check new spends of historical rewards against public Patoshi labels and model confidence grades. A match can only update the assessment of movements in holdings carrying that label.
2. **Frequency.** Keep a daily count of the first spends of early P2PK rewards, with separate counts for 2009 and 2010 and a fixed observation window.
3. **Where the funds go.** Track movements into new scripts, subsequent spends, and verifiable exchange deposits or OTC sales separately. Even if several outputs are later combined, any conclusion that they were sold needs more evidence.
