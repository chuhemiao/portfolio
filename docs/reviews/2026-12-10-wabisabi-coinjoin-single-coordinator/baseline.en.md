# WabiSabi CoinJoin Deep Dive: Arbitrary-Amount Mixing, a Single Coordinator, and the 2026 Laundering Shock

## TL;DR

WabiSabi is the coordinated CoinJoin protocol powering Wasabi Wallet 2.x. Using keyed-verification anonymous credentials (KVAC) and homomorphic value commitments, it moves CoinJoin from fixed denominations to arbitrary amounts, cryptographically severing the coordinator's direct mapping from inputs to outputs. It is currently the only CoinJoin implementation still operating at scale, yet its 2026 market structure is severely skewed:

- **Single-coordinator dominance**: Kruw processed **1,573.84 BTC across 87 rounds** in the past 24 hours, roughly **99.9%** of tracked coordinator volume; the other three combined cleared under **1.3 BTC**.
- **Large nominal scale, small effective privacy**: Kruw rounds average **205.5 inputs**, yet median standard-output anonymity set is only **8.6**; **95%** of Kruw rounds are blame rounds (retries after a failed round).
- **Volume driven by remixes and illicit inflows**: In the December sample, **73.4%** of input volume is remixing; cumulative round inputs since November 1 reached **84,393 BTC**, peaking at **5,292.9 BTC** on November 23—overlapping tightly with the laundering window for stolen Binance funds.
- **Concentrated enforcement risk**: Elliptic traced **$389M / 6,330 BTC** laundered through CoinJoin, Arkham reports **13,892 BTC** still mixing across Wasabi and Samourai, and ZachXBT alleges Lazarus is Kruw's largest user.
- **Regulatory paradox**: FinCEN withdrew its proposed mixer rule on 2026-10-05, yet the DOJ's **5-year and 4-year** sentences for Samourai's founders remain a live legal precedent hanging over coordinators.

---

## Protocol Design: WabiSabi Solves Denominations, Not Traceability

WabiSabi's core breakthrough is **removing Chaumian CoinJoin's fixed-denomination constraint** while improving both privacy and blockspace efficiency, rather than rendering chain analysis obsolete. Earlier Chaumian CoinJoin designs required all participants to agree on a single denomination upfront, creating three issues: change-output leakage, blockspace bloat, and the coordinator learning which multiple inputs belonged to the same user. WabiSabi replaces equal-value tickets with amount credentials, allowing inputs and outputs of arbitrary sizes to recombine within a single round. [WabiSabi paper](https://eprint.iacr.org/2021/206)

The mechanism breaks into three layers:

1. **Amount credentials**: The coordinator issues anonymous credentials for a user's input value (net of mining fees), with the amount hidden inside a homomorphic commitment. The coordinator can verify that it issued the credential without seeing the amount.
2. **Credential reissuance**: Users submit two old credentials to obtain two new ones alongside a zero-knowledge proof that total value is conserved. The coordinator cannot link new credentials back to old ones, letting users freely split or merge values into desired outputs.
3. **Ownership proofs and identity isolation**: Each input registers under an isolated **Alice** Tor identity, and each output registers under an isolated **Bob** Tor identity. Bob presents unblinded credentials and a fresh address; the coordinator verifies credential validity without being able to match Alice to Bob. [Wasabi docs](https://docs.wasabiwallet.io/using-wasabi/CoinJoin.html)

A full round progresses through input registration → connection confirmation → output registration → signing → blame round (optional) → broadcast. The critical pivot is the blame round: if someone drops out during signing, well-behaved Alices move into a retry round while the disrupter is banned. That makes DoS attacks costly, yet it also means **a failed round leaves multiple overlapping input sets and timestamps**.

Fee economics shifted fundamentally after v2.2.0. Coordinators **no longer charge coordination fees**; users pay only mining fees at a coordinator-set fee rate, while up to **10,000 sats/round** in leftover change goes to the coordinator. Default bounds sit at 50 sat/vB and a minimum of 21 inputs, though coordinators can tighten parameters—Kruw raised its range to **100** minimum and **392** maximum inputs. [Wasabi docs](https://docs.wasabiwallet.io/using-wasabi/CoinJoin.html)

| Phase | Client Action | Visible to Coordinator | Residual Leakage |
|---|---|---|---|
| Input registration | One Alice per input, submitting ownership proof | Cleartext input amount, script type, timestamp | Input set and amounts |
| Connection confirmation | Alice checks in | Online status, timeouts | Dropout patterns |
| Output registration | One Bob per output, submitting unblinded credentials + fresh address | Credential validity, output amount, address type | Output set and amounts |
| Signing | Alice verifies and signs | Signature payload, latency | Who signed and when |
| Blame round | Retry after failed round | Offenders, retried input set | Multi-round timing correlation |
| Broadcast | Coordinator relays to a random node over Tor | Complete transaction | Public on-chain visibility |

The boundary of this design is clear: **cryptography breaks the Alice-to-Bob mapping at registration, not on-chain amount and timing correlations**. The coordinator still sees every input amount, every output amount, and when each identity appears, and chain observers still see the complete input and output sets. Privacy stems from ambiguity in value combinations rather than invisible fund flows—the root cause of the 8.6 anonymity set below.

## Market Structure: From zkSNACKs to Kruw's Unipolar World

2024 was the watershed. zkSNACKs blocked U.S. users in April and shut down its coordinator on June 1 citing regulatory pressure. Wasabi Wallet stayed alive, forcing CoinJoin liquidity onto community coordinators. [zkSNACKs shutdown coverage](https://www.nobsbitcoin.com/zksnacks-to-suspend-its-coinjoin-coordination-service-on-june-1st/) Two years later, instead of multi-coordinator competition, the market collapsed into a zero-fee monopoly:

| Coordinator | Fee Structure | 24h Volume (BTC) | 24h Rounds | Share |
|---|---|---:|---:|---:|
| **Kruw** | 0% + free remix | **1,573.84** | **87** | **99.92%** |
| OpenCoordinator | 0% + free remix | 0.81 | 28 | 0.05% |
| GingerWallet | 0.3% + free remix + free <0.03 BTC | 0.44 | 2 | 0.03% |
| Noderunners | 0% + free remix | 0.00 | 0 | 0% |

Data as of 2026-12-10 09:07 UTC, reconstructed live from coordinator rounds by [Wabisator](https://wabisator.com/). Kruw's parameters require at least **100** inputs and cap rounds at **392** inputs, with a **0.25 sat/vB** mining fee rate and up to 40 minutes for input registration. [Kruw](https://kruw.io/)

In total volume, Wabisator tracks roughly **318,563.95 BTC** cumulatively, averaging **870.39 BTC/day**. Since November 1, 4,223 rounds have processed **84,393 BTC** in inputs—equivalent to **2,143 BTC/day**, or **2.5x** the long-term average—setting a single-day record of **5,292.9 BTC** on November 23. Across December 5–9, daily volume hit a local peak on December 8 before easing while remaining above pre-November levels:

| Window / Date | Daily Volume (BTC) | Context |
|---|---:|---|
| Historical daily average | **870.39** | Cumulative approx. 318,563.95 BTC |
| Daily average since Nov 1 | **2,143** | 4,223 rounds / 84,393 BTC (2.5x long-term avg) |
| 2026-11-23 | **5,292.9** | Single-day record |
| 2026-12-05 | **954** | Start of December sample |
| 2026-12-06 | **917** | Short-term trough |
| 2026-12-07 | **1,254** | Rebound |
| 2026-12-08 | **2,247** | Local December peak |
| 2026-12-09 | **1,919** | Eased off high, still above pre-Nov avg |

Breaking down 500 rounds from December 5–10 reveals a round health profile far more informative than headline volume:

| Metric | Reading | Implication |
|---|---:|---|
| Average inputs / outputs | 146.4 / 197.7 | Large rounds with more outputs than inputs |
| Median virtual size | 17,683 vB | Roughly 0.01% of daily blockspace per round |
| Average round input | 15.45 BTC (median 11.82) | Skewed toward large tickets |
| Standard-output anonset (median / p10 / p90) | 8.58 / 4.2 / 14.4 | Effective privacy far smaller than participant count |
| Blame-round share | 70.4% (Kruw 95%) | Retries are the norm, not the exception |
| Remix share | 73.4% | Most "volume" is the same coins cycling |
| 5-day mining fees / coordinator leftover | 0.1294 / 0.0627 BTC | Miners collect twice what coordinators keep |

Sample covers 500 rounds from 2026-12-05 06:43 to 2026-12-10 08:58 UTC via Wabisator's rounds API; values reflect round inputs including remixes.

The crucial readings in this table are three ratios—**a 95% retry rate, 73% remixing, and an 8.6 anonymity set**—far more telling than the 84,393 BTC headline total. Together they show WabiSabi's "volume" comes mainly from the same large UTXOs cycling repeatedly across a tiny coordinator footprint to grind out marginal privacy, rather than 84,393 BTC of fresh capital seeking privacy.

One distinction matters: a blame round is a **successful retry** after a failure, not a failed round itself. A 95% rate means someone almost always drops out on the first attempt, not that 95% of funds failed to mix. The more inputs required, the lower the probability everyone stays online—setting a 100-input floor effectively builds retries into Kruw's workflow.

## Economics: 0% Fees Turn the Coordinator into a Public Good

Kruw's 0% fee is the market's equilibrium price, not a temporary promotion. Over the past 5 days, Kruw coordinated **7,722.8 BTC** of round inputs while keeping just **0.0627 BTC** in leftovers (about **$3,000** at $47,531/BTC)—an effective take rate of about **0.08 bps**. Mining fees over the same window totaled **0.1294 BTC** (about **$6,150**). Coordinator revenue is half of miner fees before even counting servers, bandwidth, Tor exits, and legal exposure.

This produces three structural consequences:

**First, coordinators have no business model—only an operator's risk appetite.** Charging 0% plus free remixes means higher usage deepens losses; continued operation relies on ideology, subsidies from a pseudonymous operator, or undisclosed motives rather than revenue. GingerWallet is the sole coordinator charging 0.3%, yet it cleared only **2 rounds / 0.44 BTC** in 24 hours. Users will not pay for coordination while Kruw is free and privacy demands concentrated liquidity.

**Second, free remixing creates self-cycling volume.** Users can feed the same coins into round after round until their anonscore hits target; every remix counts toward headline volume without adding fresh funds. The December sample's **73.4%** remix share implies true net new inflows of only about **403 BTC/day** (about **$19M/day**), with the rest coming from repeated mixing of existing UTXOs. Treating 84,393 BTC as organic adoption overstates demand by roughly 4x.

**Third, the product surface is shrinking rather than expanding.** Wasabi v2.8.5 removed PayJoin to reduce attack surface, and "payments in CoinJoin" only landed in v2.8.0. [Release notes](https://github.com/WalletWasabi/WalletWasabi/releases/tag/v2.8.5) That shows the team concentrating resources on the core CoinJoin path rather than broadening its privacy toolkit. Wasabi now bundles a standalone coordinator (`wcoordinator`) that can run on a Raspberry Pi 5 and advertise over Nostr—a technical hedge against single-coordinator risk, yet it leaves liquidity unsolved. Self-hosted coordinators can serve small circles, but they cannot match Kruw's anonymity set.

## Privacy Boundaries: 146 Inputs, 8.6 Anonymity Set

The easiest misreading of WabiSabi is equating participant count with anonymity set. Kruw rounds average **205.5 inputs**, yet Wabisator's standard-output anonymity set sits at a median of just **8.58**, with p10 at **4.2**. The reason is straightforward: on-chain amounts remain public, outputs decompose into 79 standard denominations (from 5,000 sats up to 1,374.38953472 BTC), and the count of equal outputs within each denomination is what actually looks indistinguishable; in large rounds, matching large denominations may occur only in single digits. [Wasabi docs](https://docs.wasabiwallet.io/FAQ/FAQ-UseWasabi.html)

Wasabi's counterargument is that anonscore is an "extremely conservative" floor, while real privacy comes from sub-transaction combinations: in a 100-user, 300-input CoinJoin, even if the naive average anonset is 5, the number of valid input groupings grows exponentially, making brute-force enumeration computationally infeasible. [nopara73](https://nopara73.medium.com/privacy-guarantees-of-wasabi-wallet-bedfce31b74c) That holds cryptographically under two assumptions: the adversary lacks auxiliary timing, amount, and address data, and does not rely on heuristic approximations. In practice, blockchain analytics firms make their living on precisely those two vectors.

Elliptic claims to have traced **$389M / 6,330 BTC** of stolen Binance funds through CoinJoin, noting an **800 BTC** single-day peak on November 24. Arkham displays Wasabi deposit addresses, withdrawal addresses, and labeled entities side by side, reporting **9,041.54 BTC** still mixing on Wasabi across **225,248 unspent UTXOs**. [Arkham](https://x.com/arkham/status/2126251055025709391) Yet Arkham's materials publish no precision or error rate for deposit-to-withdrawal matching, which means "we can trace it" remains a **vendor claim** rather than a reproducible public result. Conversely, Wasabi's combinatorial-explosion defense has not been independently benchmarked across round sizes either. Both sides argue from their own metric.

Five leakage surfaces can be verified directly:

- **Retry rounds**: 95% of Kruw rounds are blame rounds. Every failure re-registers the same inputs and produces multiple timestamp sets—usable correlation clues for analysts.
- **Remix loops**: With 73% of volume cycling the same coins, longer time horizons reveal stable clusters of UTXOs that repeatedly co-occur.
- **Value subset sums**: Whenever a round contains an input amount and output amount (net of fees) that uniquely match, statistical pairing succeeds even without a cryptographic link.
- **Coordinator logs**: The coordinator observes cleartext inputs, cleartext outputs, and Tor identity arrival times. WabiSabi guarantees the coordinator cannot bind Alice to Bob inside the protocol, but cannot prevent it from logging or inferring.
- **On/off-ramps**: Exchange KYC, fiat rails, and post-mix spending habits routinely deanonymize users faster than on-chain heuristics.

More accurately, **WabiSabi turns direct linking into probabilistic inference that requires auxiliary data**. For ordinary users, that is enough to break standard heuristics; against adversaries like Lazarus running full laundering pipelines and repeated remixes, CoinJoin acts as a speed bump rather than an invisibility cloak.

## Regulation and Illicit Flows: Retreat and Concentration at Once

2026 brought an unusual regulatory split: **rules are retreating while enforcement is concentrating**. On October 5, FinCEN withdrew two proposed rules—one imposing recordkeeping and reporting on unhosted wallets, and another designating convertible virtual currency mixing as a "primary money laundering concern" subject to special measures. [FinCEN](https://www.fincen.gov/news/news-releases/fincen-announces-withdrawals-proposed-digital-asset-related-rules) That means federal regulators are no longer pursuing blanket rules for mixers, yet in the same period the DOJ's sentences for Samourai's two founders (**5 years / 4 years**) established the precedent that operators of non-custodial mixing tools can be prosecuted for unlicensed money transmission and money-laundering conspiracy. [DOJ](https://www.justice.gov/usao-sdny/pr/founders-samourai-wallet-cryptocurrency-mixing-service-sentenced-five-and-four-years)

For Kruw, those two forces pull in opposite directions: compliance overhead fell, yet **targeted enforcement risk rose**. It has no corporate entity, charges no fees, and does not formally onboard U.S. users, yet it is the sole coordinator operating at scale and the easiest single choke point for law enforcement to target.

| Date | Event | Impact on WabiSabi |
|---|---|---|
| 2024-04 | zkSNACKs blocks U.S. users; Samourai founders arrested | Coordinators exit U.S. jurisdiction |
| 2024-06-01 | zkSNACKs shuts down coordination service | Liquidity vacuum; community coordinators step in |
| 2025-06 | U.S. Secret Service alert links Kruw.io to Lazarus and Bybit funds | Kruw enters law-enforcement spotlight |
| 2025-11 | Samourai founders sentenced to 5 years / 4 years | Precedent for developer / operator liability |
| 2026-10-05 | FinCEN withdraws mixer and unhosted-wallet rule proposals | Regulatory headwind eases on paper |
| 2026-10-29 | Binance hacked for 18,270 BTC ($6.4B total across assets) | Laundering demand surges |
| 2026-11 | Elliptic: $389M / 6,330 BTC through CoinJoin, peaking at 800 BTC/day | Kruw becomes primary funnel |
| 2026-11-17 | ZachXBT names Lazarus as Kruw's top user; Kruw cites 1.6% of blockspace | Reputational clash goes public |
| 2026-11-27 | Arkham launches Wasabi/Whirlpool tracking pages (13,892 BTC) | On-chain visibility turns into enforcement tooling |

This timeline explains why WabiSabi's 2026 narrative flipped from privacy technology to laundering infrastructure. According to Elliptic, the 18,270 BTC stolen directly from Binance was only the start; most BTC entering CoinJoin came from cross-chain swaps out of ETH, XRP, and SOL (roughly 50% / one-third / 11%, largely via THORChain). The 6,330 BTC routed through CoinJoin represents about **7.5%** of the 84,393 BTC in round inputs over the period, yet once the 73% remix share is stripped out, its share of **new inputs** may be **approaching 30%**. That is a rough estimate, but the direction is unmistakable: illicit flows are no footnote in WabiSabi's fresh demand.

Arkham casts an even wider net. Combined mixing balances across Wasabi and Samourai Whirlpool still total **13,892.04 BTC** (9,041.54 BTC on Wasabi plus 4,850.5 BTC on Whirlpool), worth roughly **$660M** at $47,531/BTC. Over the past 30 days, Wasabi logged **12,345 BTC** in inflows and **11,810 BTC** in outflows, reaching **108,867 cumulative rounds** and **225,248 UTXOs**. [Arkham](https://x.com/arkham/status/2126251055025709391) Whirlpool recorded **0 rounds** in 30 days, confirming Samourai's network is defunct and leaving Wasabi as the last scaled CoinJoin network standing.

Caveats matter here. Kruw's "1.6% of blockspace" figure is an operator self-report with no disclosed measurement window or methodology. ZachXBT's claim that Lazarus is Kruw's largest user is an investigator's allegation that Kruw has not confirmed, and Arkham's figures do not attribute all CoinJoin traffic solely to Kruw. These numbers should be treated as **strong signals pending verification**, not established facts—yet analytically they are already sufficient to price in Kruw's single-point failure risk.

## Conclusion

WabiSabi represents a genuine step forward in CoinJoin design. Using anonymous credentials and homomorphic commitments, it eliminated the structural flaws of fixed denominations, enabled large 100–400 input rounds near zero fees, and narrowed coordinator misbehavior to "cannot steal, cannot directly pair." Without it, CoinJoin in 2026 might already have vanished alongside Whirlpool.

Yet 2026 WabiSabi also exposes a core paradox of privacy infrastructure: **privacy demands a deep liquidity pool, a deep pool concentrates into a single coordinator, and a single coordinator creates a single point of failure and enforcement**. Kruw absorbs 99.9% of liquidity at a 0% fee, trading a 95% retry rate and 73% remix ratio for an 8.6 anonymity set. Its largest "customer" is alleged to be Lazarus while its revenue amounts to a few hundred dollars a day in leftover sats. It functions less as a sustainable business than as a public good propped up by a pseudonymous operator, ideology, and illicit cash flows.

| Scenario | Trigger | Impact on WabiSabi |
|---|---|---|
| Base case | No enforcement against Kruw; BTC stays weak | Daily volume 1,000–2,500 BTC, Kruw share >95%, remix ratio holds at 70%+ |
| Enforcement shock | Kruw seized, indicted, or shuts down voluntarily | 99.9% of coordination vanishes overnight; volume drops 70% to 90%; self-hosted coordinators fill gaps with sharply lower anonset |
| Regulatory re-escalation | New rules return or exchanges tighten CoinJoin deposit screening | Privacy premium rises; on-chain activity migrates to rails outside CoinJoin |

For researchers, four ratios matter far more than headline volume: **Kruw's share, blame rate, remix ratio, and new-input share**. For policymakers, FinCEN's retreat did not remove risk—it shifted risk from blanket rule compliance to targeted case enforcement; the next move will likely target Kruw or its underlying infrastructure (domains, hosting, Tor exits, and exchange on-ramps) rather than new rulemaking. For privacy users, WabiSabi remains useful, yet it is a tool for reducing traceability rather than a guarantee of erasing it; the marginal privacy gained from a Kruw round depends on how those coins are spent afterward.

**WabiSabi's cryptography is a genuine asset, yet in 2026 it looks more like a public good carried by a single pseudonymous coordinator and dominated by Lazarus cash flows; the real risk sits with that operator and that money trail, not the protocol itself.**
