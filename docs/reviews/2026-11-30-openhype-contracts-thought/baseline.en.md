# OpenHype’s contracts, inventory turnover and trust model

## Executive summary

OpenHype runs physical trading card gacha and instant buybacks on X Layer. The platform is the counterparty on both sides. The OHC token records who holds a card onchain, and holders cannot transfer it on their own. At 08:37 UTC on November 30, 2026, the day of the public launch announcement, the contracts had recorded **368 stablecoin purchases (18,311 USD₮0)** and **422 buybacks (17,144.64 USD₮0)**. There were 50 participating addresses. The five largest buyers accounted for **96.8%** of cumulative purchase value.

1. **Two contracts.** `OpenHypeCollectible` (OHC) is a locked ERC-721 using ERC-5192. `OpenHypeExchange` settles transfers between holders and the inventory. Both use UUPS proxies. Holders cannot list or move OHC independently, and the exchange has no onchain peer-to-peer trading.
2. **The spread on immediate buybacks.** The advertised 102%–104% return to player (RTP) uses the platform’s card values. At a buyback rate of 90% of those values, immediate resale yields 91.8%–93.6% of the pack price in the model. For 546 matched cards, buyback proceeds were **93.33%** of the apportioned purchase price. The model implies a gross spread of 6.4%–8.2% per cycle. Cards bought back can be put into new packs.
3. **Limited proof of consent.** All 22 sampled buybacks lacked an onchain seller signature. Upgrade settlement also lacks a separate holder signature. An operations hot wallet has minting and transfer privileges, and a 2-of-3 Safe can upgrade both contracts without a timelock. The repository states that the contracts have yet to be audited.
4. **Organic demand is still uncertain.** The original study attributed most early activity through November 25 to internal testing. On November 30, stablecoin purchases reached 15,993 USD₮0 by 08:37 UTC. Activity remained concentrated in the cumulative sample, which leaves open how much came from genuine spend, testing or repeat openings.

The original report rated confidence high for contract mechanics and onchain observations, medium for unit economics, and low for growth. This article recalculates ratios from the report’s aggregate and sample data and compares its product descriptions with public documentation. Individual receipts and the full export were unavailable. The [companion OpenHype research](/en/blog/openhype-x-layer-tcg-gacha-custody-research-en) covers the product, pricing and custody disclosures. This article looks more closely at contract privileges and activity.

## Scope and sources

The snapshot is at approximately X Layer block 77,258,800 (2026-11-30 08:37 UTC). The table shows what the original study collected and how.

| Evidence | Coverage | Collection method |
| --- | --- | --- |
| Contract source | `OpenHypeCollectible.sol` (405 lines), `OpenHypeExchange.sol` (585 lines), deployments, upgrade history, mainnet guard and tests | The author read the [GitHub repository](https://github.com/OpenHype/openhype-contracts) |
| Onchain state | Roles, pause status, implementation addresses, Safe threshold and inventory and payment balances | X Layer public RPC `eth_call` |
| Onchain transactions | Methods and times for all 1,034 Exchange transactions. Full receipts for 1,028 business transactions, including Trade, Paid, Upgraded, Delivered, USD₮0 and OHC Transfer events | [OKLink](https://www.oklink.com/x-layer/address/0x8784607C6253EF77f16a361688f8767b3cDf9568) list and RPC receipt decoding |
| Metadata sample | 99 token IDs drawn at regular intervals from 693 traded IDs. The author read `tokenURI` metadata and checked `cardRecordHash` for 25 IDs | `api-prod.openhype.com` and RPC |
| Platform disclosures | Homepage, FAQ, terms, Provably Fair and launch coverage | [openhype.com](https://openhype.com), [Terms](https://openhype.com/terms), [FAQ](https://openhype.com/faq), [ChainCatcher](https://www.chaincatcher.com/en/article/2308903) |

- Pack Credits are paid offchain. The cards may appear in `deliver` events, which can also cover other deliveries without onchain payment. The 18,311 USD₮0 covers observed stablecoin purchases. Total platform GMV is unknown.
- The original study did not scan all Collectible events outside the Exchange, including some battles, shipments and inventory mints. Its public RPC limited each `eth_getLogs` request to 100 blocks.
- The author read the test cases to assess coverage. This edit did not run the contract suite.
- The Privy wallet normally gives an account an embedded address. A count of addresses cannot establish the number of people or exclude internal test accounts.

## Project overview

Cardfantasy Limited, a British Virgin Islands (BVI) company, operates OpenHype. The original report dates its public launch announcement to 2026-11-30. A beta and onchain activity preceded it. OpenHype describes itself as the first native RWA trading card platform on X Layer.

| Item | Details |
| --- | --- |
| Operator | Cardfantasy Limited (BVI). The terms specify BVI law and arbitration. The relevant sections do not list an office address or team members. [Terms](https://openhype.com/terms) §§1, 20 and 22 |
| Security contact | The contract comments and SECURITY.md use the Binatir domain. The developer’s identity remains unconfirmed |
| Network and payment | X Layer (chainId 196). Sampled settlements used USD₮0 (`0x779D…2736`, 6 decimals). Checkout lists Pack Credits, supported stablecoins including USDC/USDT, and card payment options |
| Sign-in and wallet | Privy embedded wallet. The platform relayer pays gas so users can transact without funding gas themselves |
| Partners | X Layer for records and settlement. LegitApp authenticates cards on intake. OpenHype says it is an official CGC dealer and can help submit cards for grading |
| Cards | Of 99 metadata records, 84 were Pokémon, 8 basketball and 7 One Piece. There were 90 Japanese and 9 English cards. 26 listed a PSA or CGC grade |
| Restricted locations | The terms list Afghanistan, Belarus, Cuba, India, Iran, Russia, Ukraine and Nevada, among others. Using a VPN to evade restrictions is prohibited |
| Token | The website, FAQ and terms reviewed in the original report disclosed no tradable token, points program or airdrop. Pack Credits are a payment instrument |

The dates come from the original deployment and onchain records. The launch promotion has its own time zone.

| Date | Event |
| --- | --- |
| 2026-11-30 | Public launch announcement. The Launch Party offered 1 free pack per eligible registration, through December 2 at 08:00 Beijing time (00:00 UTC). The snapshot contained 243 purchases from launch day through 08:37 UTC |
| 2026-11-26 | First cluster of activity in the report, with 75 purchases and 69 buybacks across 11 addresses |
| 2026-11-09 | Administration moved to a 2-of-3 Safe. A Collectible upgrade added the inventory constraint on operator moves. Exchange was upgraded too |
| 2026-10-08 | First Exchange upgrade |
| 2026-10-05 | Initial mainnet tests of purchases, buybacks, upgrades and deliveries |
| 2026-10-04 | Exchange deployed to mainnet and received the Collectible MINTER and OPERATOR roles |
| 2026-09-30 | Collectible deployed to mainnet. `owner()` was added for marketplace display on the same day |
| 2026-09-23 | Testnet added EIP-712 holder authorization for transfers. The token was renamed OpenHype Collectibles (OHC) the following day |

## Product mechanics

Pack purchases provide the main revenue. Buybacks and upgrades put cards back in stock and give users a reason to open another pack. The product has six parts.

| Feature | Rules in the website, FAQ and terms | Onchain activity |
| --- | --- | --- |
| Pack opening | View the cards and odds before buying. Each pack yields 1 card. Infinite packs draw from published probability tiers. Limited packs use a fixed pool. Under §7.4, an unavailable card is replaced with one of equal or greater value | Stablecoin payment via `buyWithAuthorization`; delivery without an onchain payment via `deliver` |
| Provably Fair | Commit before drawing and reveal the seed afterward. Limited packs commit to a Merkle tree and reveal seeds after sellout. Battles use multiple players’ client seeds. Infinite pack users can replay the tier draw, while individual card allocation within a tier remains with the platform | Commitments and seeds are offchain and can be checked on the [verification page](https://openhype.com/provably-fair) |
| Pack battles | 2–4 players open the same type of pack. Highest total card value wins; 2v2 is available. Fees are unquantified and prizes depend on room rules | The study inferred prizes may use `deliver`; it found no dedicated event |
| Card upgrade | Commit one eligible card for a chance at a higher-value target. The success chance is shown first and the committed card is consumed on failure. The probability formula is undisclosed | `settleUpgrade` returns the committed card to inventory and delivers the target on success |
| Buyback | Accept an active offer on an eligible card. The homepage advertises 90%. Offers show an amount, currency and expiry, and can pay Credits or supported stablecoins | `fillAsk` returns cards to inventory. Observed settlements used USD₮0 |
| Vault and shipping | LegitApp authenticates incoming cards. Users can request shipment and pay shipping and duties. Users can also send in their own graded cards, which are ineligible for buybacks, upgrades or exchanges | Shipment burns the OHC irreversibly under that token ID |

The prices below are the homepage figures captured in the original report, in US dollars. The homepage listed Pokémon Great’s top value as $1,150. The companion research recorded $1,250 on the pack detail page.

| Pack | Price | Advertised RTP | Top prize |
| --- | --- | --- | --- |
| Pokémon Master | 1,000 | 102% | 20,000 |
| Pokémon Beast | 500 | 102% | 12,500 |
| Pokémon Ultra | 100 | 104% | 2,500 |
| Pokémon Great | 50 | 103% | 1,150 |
| Pokémon Starter | 25 | 104% | 650 |
| Pokémon Love | 10 | 102% | 250 |
| Basketball Elite | 10 | 103% | 600 |
| One Piece Rookie | 10 | 104% | 250 |
| Pokémon Friend | 5 | 104% | 125 |
| Pokémon Basic | 1 | 102% | 50 |
| Basketball Starter | 1 | 102% | 50 |
| One Piece Novice | 1 | 103% | 50 |

Two disclosures differ from the sample.

- **Buyback payment.** [Terms](https://openhype.com/terms) §8.1 describes exchanging card entitlements for Pack Credits. The [FAQ](https://openhype.com/faq) also allows offers in supported stablecoins. All 422 observed contract buybacks settled in USD₮0. The stablecoin route matters when reading the §3.2 statement excluding cash prizes. Legal classification depends on the jurisdiction and payment design.
- **Authentication and grading.** The [repository](https://github.com/OpenHype/openhype-contracts) describes the cards as graded. The FAQ says users can have raw cards graded. Of 99 sampled records, 73 lacked a grader or certificate field. Missing metadata leaves the cards’ actual grading status unknown.

## Contract architecture

Both contracts use Solidity 0.8.30, OpenZeppelin 5.4.0 and UUPS proxies administered by the same 2-of-3 Safe. Collectible records ownership. Exchange handles settlement and has minting and transfer roles in Collectible. The table uses the original snapshot.

| Contract | Proxy | Implementation | Mainnet upgrades |
| --- | --- | --- | --- |
| [OpenHypeCollectible](https://www.oklink.com/x-layer/address/0xe0FBefbc7c2A5A793b15D51E552Ad142493c7294) | `0xe0FB…7294` | `0x0B06…60Ea` | 3 |
| [OpenHypeExchange](https://www.oklink.com/x-layer/address/0x8784607C6253EF77f16a361688f8767b3cDf9568) | `0x8784…9568` | `0xf6e7…a5Aa` | 2 |

### OpenHypeCollectible (OHC)

- **One token per card.** A token ID represents one stay in the vault. A burned ID is never minted again. The same card receives a new ID if deposited again. The traded IDs range from approximately 3.4×10^15 to 1.8×10^19. They are sparse and the contract has no `totalSupply`.
- **ERC-5192 lock.** `approve`, `setApprovalForAll` and `transferFrom` revert. Holders cannot transfer OHC themselves or list it on a third-party NFT marketplace such as OKX.
- **Platform moves.** The November 9, 2026 upgrade constrained platform moves to the inventory and holder relationship.
- **Holder authorization.** `transferWithAuthorization` uses an EIP-712 signature in the style of EIP-3009. The platform relays the signature. Verification checks ECDSA first, then ERC-1271, to support contract wallets and EIP-7702 delegated EOAs. Holders can revoke through `cancelAuthorization`.
- **Card records.** `recordCards` writes a hash of the card name, grader, certificate number and grade once per token ID. `CardRecorded` contains the plaintext. Administrative corrections leave an event history. **None of the 25 traded IDs checked** had a card record. Their identification still relies on mutable offchain metadata.
- **Metadata.** `tokenURI` joins the base URI and token ID to point to `api-prod.openhype.com`. Images are hosted on Alibaba Cloud OSS. The collection uses ERC-7572 `contractURI`, ERC-4906 refresh events and EIP-5313 `owner()` for display, with no permissions attached to that getter.

### OpenHypeExchange

Four operations share an order ID namespace, tracked with `orderIdUsed`. Each transaction can move up to 50 tokens. All four use `nonReentrant` and `whenNotPaused`, with ERC-7201 namespaced storage.

| Function | Caller role | Payment | Card movement | User signature |
| --- | --- | --- | --- | --- |
| `buyWithAuthorization` | OPERATOR (relayer) | Buyer → Exchange → proceedsRecipient | Inventory → buyer, or mint if absent | Required EIP-3009 payment authorization |
| `fillAsk` | TAKER (buyback hot wallet) | Taker → seller | Seller → inventory | Optional under the recorded mainnet configuration |
| `settleUpgrade` | OPERATOR | None | Committed card → inventory; target → holder on success | None |
| `deliver` | OPERATOR | None | Inventory → holder, or mint if absent | None |

- **Atomic settlement.** Only the receiving contract can redeem the EIP-3009 payment authorization. It checks the exact balance change to reject underpayment from fee-on-transfer tokens. Payment, card delivery and routing the proceeds complete within one transaction. The Exchange carries no balance between settlements.
- **Card allocation happens offchain.** The buyer signs the payment amount and order. The backend picks the card according to the product rules. The payment signature cannot verify the draw.
- **Prepayment and later delivery.** A `Paid` event records any excess of the order amount over the sum of card prices. The original mainnet sample contained 0 such transactions.
- **Contract payment limits.** Buybacks are capped at 1,000 USD₮0 per fill and 3,000 USD₮0 per 3,600 seconds in the rolling window. With adequate funding, the theoretical limit for an interval of t seconds is 3,000 × (1 + t / 3600), about 75,000 USD₮0 over a full 24 hours. This covers only payments subject to those contract limits.
- **Pause controls.** PAUSER can pause. Only an administrator can resume operations. The same Safe holds PAUSER on mainnet.

### Engineering quality

- The author read about 70 tests covering roles, token locks, signature windows, ERC-1271/7702, rolling limits, rollback on failure and preservation of state during upgrades. CI runs the tests on pushes.
- The `mainnet_guard.cjs` deployment guard requires a Safe as admin, a threshold of at least 2, separation of Safe signers from operational roles, no testnet addresses in mainnet roles, and a production HTTPS metadata domain.
- The payment token check verifies EIP-3009 behavior, using the explorer’s ABI as a reference.
- The [README and security notes](https://github.com/OpenHype/openhype-contracts) say the contracts are unaudited. The original study found no public bug bounty.

## How cards and money move

Cards pass through the platform inventory. Stablecoin pack proceeds go from the buyer to a receiving wallet. That wallet also pays sellers. The backend decides which card is allocated, sets buyback quotes and determines upgrade results. The contracts record the resulting movements.

Opening a pack and immediately selling the card back produces two transactions. One records a payment and a card leaving inventory. The other records the card’s return and the buyback payment. Across the matched sample, payments on the second leg totaled about 0.9333 times the apportioned pack price. Individual quotes can differ. Pack Credits are paid offchain and the card may leave inventory through `deliver`. OHC is burned when the platform ships the physical card.

## Permissions, trust and security

The contracts constrain the handling of proceeds and buyback payments. Users still rely on the platform to record their approval of buybacks and upgrades. The roles and balances below are from the report’s 2026-11-30 08:37 UTC snapshot.

| Account | Type | Collectible role | Exchange role | Snapshot |
| --- | --- | --- | --- | --- |
| Safe | 2-of-3 multisig | ADMIN, PAUSER | ADMIN, PAUSER | Has held admin roles since 2026-11-09 and has executed upgrades |
| Relayer | Hot-wallet EOA | MINTER, OPERATOR | OPERATOR | 0.388 OKB |
| Taker | Hot-wallet EOA that also receives sales proceeds | — | TAKER | 11,868.79 USD₮0 |
| Exchange | Contract | MINTER, OPERATOR | — | 0 USD₮0 |
| Inventory | Holds cards | — | — | 8,832 OHC |

The highest ratings cover situations where a small set of operations privileges can change card holdings without an independently verifiable record of holder consent.

| # | Severity | Finding | Evidence or impact | Mitigation |
| --- | --- | --- | --- | --- |
| 1 | High | Onchain seller consent is missing from buybacks | All 22 sampled buybacks lacked a seller signature. The ledger cannot independently show acceptance of each offer | Require and verify the seller’s EIP-712 signature |
| 2 | High | Onchain holder consent is missing from upgrades | Upgrade settlement changes card holdings without checking the holder’s instructions for the card they commit | Bind consent to the committed card and upgrade terms |
| 3 | High | The inventory constraint still relies on operator privileges | It applies to each movement. Ownership changes across operations still depend on platform authorization and reconciliation | Verify holder authorization for moves into and out of custody and reduce hot-wallet privileges |
| 4 | Medium | No onchain requirement for 1:1 backing | Minting does not require a card record. 25/25 sampled IDs had no record | Bind minting to `recordCards` and publish regular vault reconciliations |
| 5 | Medium | Unaudited upgrades with no timelock | The 2-of-3 Safe can change implementations immediately. There had been 5 mainnet upgrades, the latest on 2026-11-09 | Add a `TimelockController` and commission an independent audit |
| 6 | Medium | Draw fairness is checked offchain | The payment signature does not bind the card ID. Provably Fair commitments and Merkle roots are offchain | Publish seed commitments and Limited pack Merkle roots in onchain events |
| 7 | Low | Proceeds and buybacks share a hot wallet | Sale proceeds and the buyback reserve sit together. Contract payment limits cover the settlement route only | Route proceeds to cold storage or a Safe and fund buybacks as needed |
| 8 | Low | Large buybacks face a per-fill cap | The single-fill cap is 1,000 USD₮0. The advertised top values for Beast and Master are $12,500 and $20,000 | Disclose how large quotes would be paid in the product |

Administration has moved to the Safe, and the deployer relinquished its privileges. Atomic payments address front-running of the authorization, fee-on-transfer underpayment and reentrancy. The contract limits payments on the buyback route and keeps an append-only history for card record changes. The README also spells out the need to trust the platform. The ledger records changes in holdings. It supplies limited independent evidence of consent for those changes.

## Business model and unit economics

When a user sells a newly opened card back, the platform keeps the difference between the pack price and the buyback payment. The card returns to inventory and can generate that spread again. The economics are closer to a chance-based product backed by physical goods, with little contribution from outside secondary trading.

### Revenue sources

| Source | Mechanism | Observability |
| --- | --- | --- |
| Pack spread | At the platform valuation V, advertised E[V] is 102%–104% of pack price. The immediate resale model assumes the advertised 90% buyback rate | Stablecoin settlement is visible |
| Procurement discount | A shipping or retention outcome draws down stock at its acquisition cost C. The lower C/V, the larger the spread, all else equal. The Japanese Pokémon mix is a clue to possible sourcing from Japan | Acquisition cost undisclosed |
| Upgrade | A user stakes a lower-value card for a chance at a higher-value card, losing it on failure. The formula is undisclosed. 21 of 58 attempts succeeded (36.2%) | Counts visible, value unknown |
| Battles | Several users open packs at once. The pack spread is still the source of revenue. Fees are undisclosed | Offchain |
| Credit balances | Credits generally cannot be refunded or transferred and expire 180 days after issuance under §6.8. Prepayment and expiry may provide float or revenue | Offchain, amount undisclosed |
| Service fees | Shipping, collection of duties, CGC submission and customer-card deposits. Charges and margins remain unknown | Offchain |

### Deriving the spread

Let P be the pack price, RTP the advertised return and b the buyback rate as a share of the platform’s valuation. For immediate resale at the quoted rate, the gross spread g as a share of the pack price is as follows.

```latex
g = 1 - b \cdot \mathrm{RTP}
```

With b = 0.90 and RTP = 1.02–1.04, g is 6.4%–8.2%. The cash amount depends on P. The table distinguishes matched cards from total stablecoin flows.

| Basis | Purchases (USD₮0) | Buybacks (USD₮0) | Buybacks / purchases | Implied g |
| --- | --- | --- | --- | --- |
| Matched stablecoin purchases and buybacks for 546 cards | 13,251.00 | 12,366.90 | 93.33% | 6.67% |
| All stablecoin flows, with buybacks potentially including cards delivered for Credits | 18,311.00 | 17,144.64 | 93.63% | N/A |

The **93.33%** matched ratio lies inside the **91.8%–93.6%** model range, leaving about **6.67%** in gross spread for that sample. It cannot independently verify RTP, the 90% buyback rate or the expected loss across all users. The 93.63% aggregate compares payments for different sets of cards and cannot be used as realized profit.

### Inventory turnover and sensitivity

Suppose a card the platform values at V is drawn and sold back k times a month. Its theoretical monthly gross spread is g × k × V / RTP. At g = 6.7%, k = 4 and RTP = 1.02–1.04, that gives about 26% of V (25.77%–26.27%) before funding, acquisition and operating costs. OpenHype has not disclosed k. Faster turnover could increase the spread earned on the same inventory capital. [ChainCatcher’s Courtyard coverage](https://www.chaincatcher.com/zh-tw/article/2204069) cited about 8 trades per card per month, a figure that may use a different definition.

### Costs and capital employed

- **Inventory capital.** The ledger shows 8,832 pre-minted OHC. A balance alone cannot confirm the physical cards behind it. Using low-value pulls from the $1 pack and the $20,000 advertised maximum, the original study hypothesized inventory capital in the hundreds of thousands of dollars. Inventory value and purchase costs are undisclosed.
- **Buyback reserve.** The taker held 11,868.79 USD₮0 at the cutoff. Pack proceeds go to the same wallet and can finance later buybacks.
- **Onchain costs.** The relayer covers gas. The original OKLink sample showed about 0.000002–0.000006 OKB in fees per transaction.
- **Offchain costs.** LegitApp authentication, vault storage and insurance, customer service, payment processing and fraud prevention.

### The RWA claim

Locked OHC limits outside trading. OpenHype was the sole onchain counterparty in the sample, giving it control over pricing and spreads and reducing some of the work of operating an NFT marketplace, including trading, royalties and compliance. The trade-off is limited outside liquidity and price discovery of the kind found on Courtyard or Collector Crypt.

## Operating data

The report counts 1,034 Exchange transactions, including 6 deployments, upgrades or role management transactions and 1,028 successfully executed business transactions. A failed roll in the 58 upgrades still produced a successful settlement.

The original chart covered 2026-11-22 through 11-30 (UTC). Earlier activity from 10-04 through 11-20 included 162 USD₮0 in pack purchases and 23.94 USD₮0 in buybacks. On 11-26 there were 75 purchases and 69 buybacks. By the 11-30 cutoff, purchases that day reached 243 and 15,993 USD₮0.

| Metric | Stablecoin purchases | Buybacks | Upgrades | Deliveries |
| --- | --- | --- | --- | --- |
| Transactions | 368 | 422 | 58 (21 successes, 37 misses) | 180 |
| Amount (USD₮0) | 18,311.00 | 17,144.64 | No payment | No payment |
| Card movements | 663 out | 744 in | 58 committed, 21 out | 1,239 out |
| Unique addresses | 36 | 35 | 21 | 19 |
| Median / P90 / maximum per transaction | 10 / 100 / 500 | 9.81 / 112.50 / 720 | — | — |
| Top 1 / top 5 addresses by amount | 43.4% / 96.8% | 42.6% / 96.5% | — | — |

- **Holders and participants.** The transactions involved 50 unique addresses. At the cutoff, 19 addresses held 90 OHC outside the 8,832 held in inventory. All observed releases came from pre-minted inventory, with 0 mints at settlement. The 19 holders may differ from the 19 addresses in the delivery column.
- **Concentrated activity.** Cumulative buy and sell concentration were similar. Establishing that the largest buyers immediately sold their cards back would require address and time matching. Stress tests, attempts at top prizes and genuine repeat purchases are all plausible.
- **Deliveries cover more cards.** `deliver` released 1,239 cards, about 1.87 times the 663 stablecoin pack releases. Deliveries can cover Credits purchases and other events without an onchain payment. The ratio cannot establish Credits sales or their share of GMV.
- **Purchase sizes clustered at both ends.** There were 104 transactions at $1, 100 at $100, 40 at $10, 29 at $5 and 27 at $50.
- **The 36.2% upgrade hit rate** comes from just 58 attempts. The platform’s probability settings cannot be inferred from that sample.

## Competition

[TechFlow](https://www.techflowpost.com/article/detail_28164.html) cited Dune data showing about $31 million in weekly pack sales across the four leading TCG platforms around September 2025. Packs and buybacks already have precedents. OpenHype’s differentiation comes from X Layer and its potential distribution.

| Platform | Network | Freely tradable NFT | Token | Comparison |
| --- | --- | --- | --- | --- |
| OpenHype | X Layer | No (ERC-5192 locked) | Undisclosed | Advertised 90% buyback. Matched proceeds equaled about 93.3% of pack prices |
| [Collector Crypt](https://www.coingecko.com/learn/what-is-collector-crypt-cards) | Solana | Yes (Magic Eden) | CARDS | Gacha generates most revenue. The marketplace seller fee is 2% |
| Courtyard | Polygon | Yes | None | Pack cards can be sold back for 85%–90% of their value, according to [ChainCatcher](https://www.chaincatcher.com/zh-tw/article/2204069) |
| [Phygitals](https://www.techflowpost.com/article/detail_28164.html) | Solana | Yes | Unissued | Reportedly launched in 2024 without outside funding |
| [CardBox](https://www.odaily.news/en/post/5211585) | BNB Chain | Unverified | Unverified | Reported over 20,000 sign-ups in a month of beta. Packs and instant buybacks |

- **Distribution.** X Layer is part of the OKX ecosystem. Placement in the OKX wallet or exchange could lower acquisition costs relative to Solana peers. The original report found no public evidence of such placement at the cutoff.
- **Sourcing.** Japanese cards predominate in the sample. Alibaba Cloud OSS identifies a hosting choice. If some Japanese cards cost less to acquire at the same platform valuation, retaining or shipping them could improve margins. Price data is still needed.
- **Tradability.** Locked OHC cannot be listed directly or used as a conventional transferable NFT for DeFi collateral. The usual exit is an active buyback offer or paid shipping. The advertised 90% cannot guarantee a quote.
- **Growth.** There was no disclosed token, rewards program or airdrop during the window. Growth would rely more on content and distribution than it does for peers with such incentives.

## 90-day scenarios through 2027-02-28

The base case is modest volume, concentrated demand and a stable spread. The four probabilities, including two tails, are subjective priors used to rank scenarios. The distinguishing variables are unique paying addresses, buyer concentration and buyback ratios.

| Scenario | Prior | Conditions | Observable outcomes |
| --- | --- | --- | --- |
| Base, modest steady activity | About 55% | Launch Party brings registrations with limited paid conversion. No token or major OKX placement | Daily stablecoin purchases 2,000–20,000 USD₮0, 100–500 paying addresses, top five > 50%, buybacks / purchases at 92%–94% |
| Risk, demand fades | About 35% | Early large buyers leave after testing, regulators or payment providers restrict stablecoin buybacks, or a vault or shipping incident occurs | Daily purchases < 2,000 USD₮0 for 4 weeks. Buybacks become Credits-only or the rate falls |
| Upside tail, distribution drives growth | About 7% | Placement in the OKX wallet or exchange, or token or points incentives launch | Paying addresses > 5,000, daily purchases > 100,000 USD₮0, inventory and buyback reserves grow |
| Downside tail, trust incident | About 3% | Operations key compromise, malicious upgrade or mismatch between physical and ledger inventory | Unusual buyback or upgrade records increase, settlement pauses, or shipment requests pile up |

- **Buyback rate (high sensitivity).** Holding RTP fixed, a cut of 5 percentage points in b raises g by 5.1–5.2 percentage points. A worse offer could reduce repeat purchases. The magnitude has yet to be measured.
- **Concentration (high sensitivity).** Five addresses made up 96.8% of cumulative purchase value. If some are affiliated, the original report estimates that organic demand could be under half the observed amount. The affiliations are unverified.
- **Regulatory treatment (medium sensitivity).** The terms describe Credits buybacks. If stablecoin payments become routine, the classification of a cash-convertible product may vary by jurisdiction and actual payment design.

## Time horizons

### Short term (weeks to months)

- **Launch conversion.** The Launch Party ends on 2026-12-02. The original study expected free packs to appear as Credits or deliveries without onchain payment. Check for new stablecoin buyers beginning in the second week of December.
- **Large buyers and sellers.** The largest buying and selling addresses in the cumulative sample accounted for 43.4% and 42.6%, respectively. The addresses still need to be matched to assess whether buyers sold back immediately and whether this reflects testing, volume inflation or consumption.
- **Market sentiment.** The report expects interest in trading-card RWAs to move with tokens such as Collector Crypt’s. When risk appetite wanes, chance-based spending may fall sooner than other categories.

### Medium term (quarters to years)

- **Onchain evidence.** Seller signatures, card records and onchain Provably Fair commitments affect what holders can check independently. They cover consent, identification and the draw commitment, respectively.
- **Inventory mix.** Japanese cards predominate in the sample and most records lack grading data. More English or graded cards could increase per-card value, inventory capital and sourcing requirements.
- **Ecosystem distribution.** X Layer and OKX Wallet could help OpenHype reach consumers. USD₮0 settlement and gas subsidies are already in place. Distribution at scale remains unproven.
- **Regulatory classification.** Stablecoin-convertible packs may fall under different chance-based consumption and gambling rules. The terms name restricted jurisdictions and Nevada, among others. The list is non-exhaustive and does not verify geofencing in practice.

### Long-term constraints

- **Physical evidence.** Existence, authenticity, insurance and delivery require independent stocktaking, authentication, insurance and shipping records. A contract can verify changes to the ledger.
- **IP and supply.** The Pokémon Company controls the release cadence of Pokémon cards. OpenHype describes itself as an independent reseller and discloses no IP license from the brands.
- **Spread compression.** If competition pushes buybacks above 90% and RTP above 100%, the model spread generally compresses into single digits. The author expects sourcing costs and inventory turnover to determine long-run gross margins.

## Risks, falsification and monitoring

### Main risks

1. **Counterparty risk.** Cards, Credits and buybacks depend on Cardfantasy Limited. Under §19, in the event of closure, insolvency or bankruptcy, users can request physical cards within 3 months and pay shipping and taxes. The procedure offers physical return only.
2. **Key risk.** Operations hot wallets concentrate minting and transfer privileges. Buybacks and upgrades lack independent onchain holder authorization. Contract payment limits apply to the covered payment route. Card movements and other wallet funds are outside that protection.
3. **Contract risk.** The contracts are unaudited and the admin can make immediate upgrades.
4. **Regulatory risk.** Credits terms and stablecoin settlements cover different payment routes. Applicable rules on redeemable packs differ by jurisdiction.
5. **Disclosure risk.** RWA backing and grading claims go beyond what the sample verifies. High concentration can inflate the apparent scale of launch-day activity.

### What would change the assessment

| Judgment | Condition to revise it |
| --- | --- |
| Purchases are concentrated and organic demand is unproven | Over 500 stablecoin paying addresses in 30 days and top-five amount share < 50% |
| Immediate buyback model implies about 6%–8% gross spread | Matched buybacks / purchases below 90% or above 96% for 2 consecutive weeks |
| The ledger cannot prove user consent independently | Required seller signature verification for buybacks and holder signatures on upgrades and returns from holders to inventory |
| 1:1 physical backing remains unverified | Most circulating token IDs have `CardRecorded`, and a third party publishes a vault inventory report |
| Modest volume is the base case | Daily stablecoin pack purchases average > 100,000 USD₮0 within the first 90 days and sustain that level for 2 weeks |

### Monitoring variables

| Variable | Source | Snapshot (2026-11-30) | Threshold |
| --- | --- | --- | --- |
| Stablecoin purchases and value | Exchange `Trade` events with inventory as seller | 368 / 18,311 USD₮0 cumulative | Daily average < 2,000 or > 100,000 |
| Unique paying addresses | Stablecoin pack buyers | 36 | > 500 in 30 days |
| Top-five buyer amount share | Same buyers | 96.8% | < 50% |
| Buybacks / pack purchases | Matched sales and buybacks by token ID | 93.33% | < 90% or > 96% |
| Upgrade hit rate | Whether `Upgraded` records show a target card delivered | 36.2% (58 attempts) | Stable range after > 500 observations |
| Buyback wallet balance (USD₮0) | Onchain balance | 11,868.79 | Below one day of buybacks |
| OHC in inventory | Onchain inventory balance | 8,832 | Large decline without replenishment |
| Buybacks lacking onchain signatures | Holder signature in the buyback record | 22/22 sampled without a signature | First observed signatures |
| Card record coverage | `cardRecordHash` | 0/25 sampled | > 80% |
| Contract upgrades and role changes | `Upgraded` and `RoleGranted` events | 5 upgrades, latest on 2026-11-09 | Any new event |
| Stablecoin purchases and deliveries without payment | `buyWithAuthorization` and `deliver` | 368 vs 180 transactions | Material change in their mix. Paid shares require separate data |

## Checks and conclusions

### Checks

| Check | Result |
| --- | --- |
| Causal chain | RTP and the buyback rate imply the immediate resale ratio. The 93.33% match is within the theoretical range and cannot isolate each input. Turnover k remains a formula input and a scenario |
| Evidence | Roles, balances and amounts come from the original code and state review and receipt summary. Inventory value and sourcing discounts are unverified |
| Cutoff | The snapshot stops at 2026-11-30 08:37 UTC. Launch-day figures are partial and can change quickly |
| Relation to prior research | The companion research covers the project. This article adds contracts, inventory turnover and sample limits |
| Testability | The falsification table provides an observable threshold for each core judgment |
| Unknowns | Who controls the largest addresses and the true scale of Credits purchases remain unknown |

### Conclusions

1. **Product.** OpenHype runs centralized physical-card gacha and publishes inventory movements and stablecoin settlement on X Layer. The contracts constrain payment, while card movements and physical verification still rely on the platform.
2. **Economics.** The immediate buyback model implies roughly 6%–8% gross spread, with about 6.67% in the matched sample. Turnover can amplify it. Upgrades, credit float and sourcing may contribute. Actual costs and retention are undisclosed.
3. **Activity.** The partial day on November 30 exceeded early activity. The cumulative sample still covers only 50 addresses. Organic demand requires evidence from more independent buyers and retention across several weeks.
4. **Three changes to track.** Check for seller authorization at settlement, card records and independently verifiable draw commitments. Each gives holders a way to check consent, card identity or prior commitments. Physical cards still need vault and delivery verification.

## Sources

- Contracts, README, SECURITY.md and deployment history. [OpenHype/openhype-contracts](https://github.com/OpenHype/openhype-contracts)
- [OpenHype website](https://openhype.com), [Terms of Service](https://openhype.com/terms), [FAQ](https://openhype.com/faq), [Provably Fair](https://openhype.com/provably-fair)
- Contract and token explorers. [Exchange](https://www.oklink.com/x-layer/address/0x8784607C6253EF77f16a361688f8767b3cDf9568) · [OHC](https://www.oklink.com/x-layer/token/0xe0FBefbc7c2A5A793b15D51E552Ad142493c7294)
- The original study used the X Layer public RPCs `rpc.xlayer.tech` and `xlayerrpc.okx.com` for roles, balances and receipts. [Infinite Packs documentation](https://openhype.com/provably-fair/docs/infinite-packs)
- [ChainCatcher on the OpenHype launch on X Layer](https://www.chaincatcher.com/en/article/2308903)
- [ChainCatcher on Collector Crypt and Courtyard buybacks](https://www.chaincatcher.com/zh-tw/article/2204069)
- [TechFlow on Phygitals and TCG pack sales](https://www.techflowpost.com/article/detail_28164.html)
- [CoinGecko on Collector Crypt](https://www.coingecko.com/learn/what-is-collector-crypt-cards)
- [Odaily on CardBox](https://www.odaily.news/en/post/5211585)
