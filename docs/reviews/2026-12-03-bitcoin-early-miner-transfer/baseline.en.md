# 650 BTC Moved After 17 Years — An On-Chain Look at Satoshi-Era Mining Rewards

## TL;DR

On December 3, 2026, between **12:27 and 16:18 Beijing time**, the original **50 BTC** reward from each of 13 blocks mined between **2009-12-16 and 2010-01-10** was spent. Both block data sources show that the 13 transactions went to different **P2WSH outputs**. At the original analysis’s reference price of **$53,600 per BTC**, 650 BTC was worth about **$34.84 million**, equivalent to **0.0032%** of the estimated cumulative block subsidy that day.

As of **10:26:48 UTC**, none of the 13 direct outputs had an observed spend. The transactions had similar structures, low fees, and two confirmation windows. I lean toward interpreting this as a planned custody reorganization. The chain confirms that the original rewards were spent. The reason for the moves and any separate OTC arrangements remain unverified.

---

## What the Chain Shows

Each transaction spent a **50 BTC P2PK coinbase reward output**, plus **2–5** small inputs. Each created a single P2WSH output with no separate change. The table uses block header times. The confirmation column gives the time of the block that included the spend, shown to the minute.

| Original block height | Mining time (UTC) | Original reference label | Spend confirmation (December 3, UTC) | Fee (sats) | sat/vB |
|---|---|---|---|---:|---:|
| 29,989 | 2009-12-16 22:23 | 1NyqwxY…PqzHD | 07:58 | 1,132 | 2.16 |
| 30,102 | 2009-12-17 15:17 | 1GX4jPG…hWSpU | 04:50 | 1,634 | 3.10 |
| 30,477 | 2009-12-19 09:52 | 164KSnP…HfDJq | 07:59 | 1,058 | 2.01 |
| 30,629 | 2009-12-20 05:06 | 1zo1ifk…BbXUd | 05:59 | 1,719 | 3.27 |
| 30,692 | 2009-12-20 14:34 | 1MgMKpb…6v6F | 04:27 | 1,677 | 1.90 |
| 32,454 | 2009-12-31 16:16 | 1LL9Zxu…81moeK | 07:58 | 2,214 | 2.50 |
| 32,512 | 2010-01-01 03:28 | 18sxpzU…9xRo4 | 05:50 | 1,244 | 1.76 |
| 32,552 | 2010-01-01 11:35 | 1FXcjyx…f89pc | 05:28 | 654 | 1.24 |
| 33,029 | 2010-01-04 12:36 | 1EpU3v1…SREi8 | 07:59 | 1,119 | 2.13 |
| 33,278 | 2010-01-05 18:16 | 1YCpMqy…KiwB4 | 07:59 | 1,625 | 1.53 |
| 33,576 | 2010-01-07 16:24 | 18uXxfV…NqmUQ | 08:18 | 1,076 | 1.53 |
| 33,888 | 2010-01-09 17:31 | 1LBmJDq…7qboN | 06:18 | 1,052 | 1.19 |
| 33,935 | 2010-01-10 00:16 | 1LsZpod…VLPB9 | 07:59 | 1,744 | 1.97 |

- **The public keys had long been visible.** Each of the 13 original outputs held a 65-byte uncompressed public key starting with `04`. The truncated reference labels in the table follow the original analysis. A P2PK output uses the public key directly on-chain. Block header times also confirm the UTC basis for the old records. Block 30,692, for example, dates to **2009-12-20 14:34 UTC**, or 22:34 Beijing time that day.
- **Fees totaled 17,948 sats.** At the same reference price, that was about **$9.62**, or **0.00003%** of 650 BTC. Observed fee rates ranged from **1.19 to 3.27 sat/vB**, close to the original analysis’s estimated economy rate of about 2 sat/vB. The quoted fastest rate of 6 sat/vB lacks a contemporaneous archive. The fee rates alone cannot establish how much of a hurry the operator was in. The 13 direct outputs totaled **650.00003385 BTC** after deducting fees from the small inputs.
- **Confirmations came in two windows.** There were 6 from 04:27 to 06:18 and 7 from 07:58 to 08:18, with no sample confirmations for about 100 minutes in between. The sample spans 9 confirmation blocks in total. Those records cannot reconstruct broadcast order or distinguish automated scheduling from manual operation.

[mempool.space first confirmation](https://mempool.space/block/978573) · [Final confirmation](https://mempool.space/block/978594) · [Blockstream cross-check interface](https://github.com/Blockstream/esplora/blob/master/API.md)

## Who Moved the Coins?

When a P2PK reward is spent, the input supplies a signature that is verified against the public key in the original output. The 13 original outputs had different public keys. The record establishes that each spend met the relevant signature condition at the time. It does not show that one person continuously held every private key or rule out custody changing hands. Similar transaction structures, closely timed confirmations, and the same type of output support the possibility that these transactions were related.

The rewards span about **24 days**. Bitcoin’s first mining difficulty increase occurred at block **32,256** on **2009-12-30 at 06:11 UTC**, from 1 to about 1.1829. Each of the 13 original blocks contained only its coinbase transaction. Such blocks are consistent with early CPU mining, but the blocks themselves cannot establish the hardware, the number of miners, or who they were. [Block 32,256](https://www.blockchain.com/explorer/blocks/btc/32256) · [Research on early Bitcoin mining fingerprints](https://bitslog.com/2013/04/17/the-well-deserved-fortune-of-satoshi-nakamoto/)

The 13 rewards came from block heights **29,989–33,935**, or **0.33% of the 3,947 blocks** in that interval. This share only describes the rewards selected by the spends. None of the 13 blocks matched the public Patoshi reconstruction. Bitquery’s separate model labeled **3 as low-confidence** and left the other **10 unclassified**. The evidence is more consistent with a coordinated reorganization of early mining rewards. It falls short of attributing the rewards to Satoshi or establishing that they account for a single miner’s entire holdings. [Bitquery investigation and data](https://bitquery.io/investigations/satoshi-nakamoto-net-worth) · [Patoshi comparison](/en/blog/bitcoin-650-btc-vs-patoshi-en)

## What the Small Inputs Reveal

The 13 transactions also consumed **39 small inputs** of **546–548 sats** each, totaling **21,333 sats**, from **32** earlier funding transactions. By parent transaction confirmation time, **8** inputs were from **August–November 2020**, **5** from **January–February 2021**, and **13 each** from **late July 2025 and May 2026**. An amount of about 547 sats is roughly **$0.29** at the reference price used here. It does not represent the dollar value of those inputs when they were originally sent. The original analysis treated the small payments as dust. The chain can establish their amounts and timing, but not the senders’ intent.

Spending the small outputs in the same transactions made the links between the old rewards and their corresponding new outputs visible. If some small outputs also share a source, they provide an additional correlation. A single sender distributing small payments can also reach many unrelated recipients. Treating all 13 transactions as one operation is an analytical judgment.

The script for the first new output received three subsequent payments of **333 sats** each at **05:03:28, 05:10:52, and 05:28:32 UTC**. The first came **35 minutes and 53 seconds** after the original spend confirmed. The subsequent payments show the script appearing on-chain again. They do not establish that a bot sent them or that the original 50 BTC output was spent.

## Why That Timing Stood Out

On December 2, three US government agencies and **Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle** separately urged faster migration to post-quantum cryptography standards. The NSA said AI companies had disclosed findings concerning some cryptographic systems in use. Cloudflare CEO Matthew Prince’s public comments drew further attention. Public material had yet to verify a practical break of the standard secp256k1 parameters Bitcoin uses. [Joint statement from three US agencies](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [NSA migration announcement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) · [Joint statement from eight companies](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) · [Coverage of the Cloudflare CEO’s remarks](https://www.chaincatcher.com/en/article/2309871)

The Binance five-minute candle labeled **09:30 UTC** on December 3 closed at **55,288.26 USDT**, down **7.6%** in 24 hours and **28.1%** in 30 days. ETH and SOL closed at **1,561.54 USDT** and **66.32 USDT** in the same window. BTC later traded as low as **52,200 USDT** within the five-minute candle labeled **09:50 UTC**. Dollar amounts use the original analysis’s reference price of $53,600 per BTC. The post-quantum statements and expectations of a Federal Reserve rate increase were both part of the market backdrop. Overlapping times do not isolate their respective effects on prices. [Binance BTC/USDT spot data](https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=5m&startTime=1796290200000&limit=5) · [Market context and the quantum narrative](/en/blog/bitcoin-quantum-risk-market-selloff-q-day-en)

- **P2PK makes the public key visible in advance.** The public keys of these early rewards were on-chain even while the outputs remained unspent. Moving into an output that publishes only the script hash keeps the new witness script from being exposed immediately.
- **P2WSH offers limited concealment.** Spending it reveals the witness script, along with any conventional elliptic-curve public keys it uses. The output alone cannot show whether it uses multisignature or who holds it in custody. BIP-360 remains a P2MR draft and aims in part to reduce long-lived key exposure. Adopting post-quantum signatures in Bitcoin is a separate step. [BIP-141](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki) · [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)

The low fees, confirmations in batches, and single P2WSH outputs are collectively consistent with a planned reorganization. The new scripts can expose less information before spending. The on-chain record cannot establish whether quantum concerns prompted the move.

## Market Impact

Whale Alert reported a separate dormant transfer of about **799 BTC** the same day after about **10.7 years** of inactivity. It confirmed at **05:59 UTC** and had an original input of nearly 800 BTC. By the **10:27 UTC** check of alerts and transaction records, I confirmed **3** additional early reward spends of 50 BTC each outside this sample. The verified early reward subtotal rose to **16 transactions and 800 BTC**, including this article’s 13. Using Whale Alert’s whole-BTC figure for the separate transfer, the combined total was about **1,599 BTC**, worth about **$85.71 million** at the same reference price. [Original 799 BTC alert](https://t.me/whale_alert_io/105509) · [One of the three later transactions](https://t.me/whale_alert_io/105523)

The 650 BTC amounts to about **0.0032%** of estimated issuance that day. That fraction does not measure how much sell pressure order books could absorb at a given time. The available records do not show the 13 direct outputs entering a confirmed sale process or support attributing the sharp price decline to the transfers.

- **July 2025.** Early holdings moved in batches. Media coverage marked them at about **$8.6 billion** at intraday prices. Galaxy then said it had completed a block sale of **more than 80,000 BTC** for an early investor as part of estate planning. The announcement valued the coins at **more than $9 billion** at prevailing market prices. The initial movements and the disclosed sale were separate events. [Transfer coverage](https://www.coindesk.com/markets/2025/07/05/eight-bitcoin-wallets-move-80000-btc-in-largest-ever-satoshi-era-transfers) · [Galaxy execution announcement](https://investor.galaxy.com/news-releases/news-release-details/galaxy-executes-one-largest-notional-bitcoin-transactions-ever)
- **December 2025.** Bitcoin.com’s annual review of Btcparser records documented two physical Casascius coins redeemed for a total of **2,000 BTC**. The redemptions establish that the underlying funds moved. They cannot establish whether the funds were later consolidated or sold. [Annual tally](https://news.bitcoin.com/some-of-bitcoins-oldest-wallets-drove-dormant-spending-patterns-in-2025/)

Assessing market supply requires tracing subsequent transfers to reliably labeled trading venues and looking for evidence of an executed trade or OTC disposition. Output consolidation, transfers into custody, and sales are separate events.

## Conclusion

This batch of rewards moved into P2WSH in **13** similar, low-fee transactions. It also spent the old small outputs. It looks like a planned wallet reorganization, and the added on-chain correlations weaken the privacy benefit of keeping the addresses separate. **As of 10:26:48 UTC, about 2 hours and 8 minutes after the last confirmation, none of the 13 direct outputs had an observed spend.** For now, the impact is closer to a change in expectations about supply. Actual selling pressure still needs evidence from the funds’ destinations and transaction records.

1. **First spend.** Observe whether any outputs in the group are subsequently spent or consolidated for the first time, and record the start and end of the observation window.
2. **Where funds reach the market.** If later records show exchange deposits, or reliable reports from OTC firms such as Galaxy, FalconX, or Cumberland, check whether a sale followed.
3. **Additional reward spends.** Distinguish individual and batched activity in rewards from the same period, then check public attribution evidence.
4. **Scripts and privacy.** Watch whether small payments continue and whether discussions about quantum migration produce more concrete BIPs or signature proposals.
