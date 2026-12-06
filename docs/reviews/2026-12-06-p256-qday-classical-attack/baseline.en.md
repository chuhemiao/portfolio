# P-256 and Q-Day: How an Undisclosed Classical Attack Is Repricing All of Crypto

## TL;DR

**P-256 is not fine, nor has it been broken—it has been placed under watch.** On December 2, the NSA's checklist used exclusion to flag **all 256-bit elliptic curves** (P-256, X25519/Ed25519, and implicitly secp256k1 and pairing-friendly curves) while leaving RSA off the list; that remains the hardest piece of public evidence. Officials also acknowledged that the trigger is an **AI-lab-submitted, government-verified, still-undisclosed advance in classical cryptanalysis**, rather than a quantum computer.

**Q-Day is no longer the only clock.** Quantum hardware still sits roughly **100,000x** short of practical attacks (8 demonstrated error-corrected logical qubits versus roughly 1,400 needed for RSA-2048), whereas classical AI attacks could become practical by 2027. Markets are repricing around that compressed timeline: $BTC is down **42.6%** over 30 days with sentiment at **7 (Extreme Fear)**, while small-cap quantum-narrative tokens rallied **31%–97%** over the same window.

---

## What Actually Happened

**This was a five-step crisis escalation in a single week, not an isolated technical disclosure.** Putting the verifiable facts in chronological order shows official actions speaking louder than any press release.

- **Nov 28–30**: A lattice-cryptography paper co-authored with Anthropic sparked panic that "AI broke encryption"; when released on November 30, it turned out to be a **purely asymptotic attack** on MLWE (the mathematical basis of ML-KEM/ML-DSA) requiring dimension 10^31,131, posing zero practical threat. [Ars Technica](https://arstechnica.com/security/2026/12/forget-the-hyperbole-heres-what-anthropics-encryption-paper-really-means/)
- **Nov 30**: According to The Information, OpenAI Chief Research Officer Mark Chen instructed researchers to stop using company models to work on **integer factorization, discrete logarithms, lattice problems, and Boolean satisfiability**—precisely the four areas capable of breaking the internet's cryptographic foundations.
- **Dec 2**: The NSA published *Immediate Actions to Push Toward Post-Quantum* and issued a joint statement with ONCD and CISA stating that "frontier AI companies have approached the government regarding recent discoveries affecting deployed cryptographic systems." The same day, eight major tech firms co-signed support for PQC migration. [NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
- **Dec 3**: The UK's NCSC confirmed a **"new and valid"** independent discovery "not in the same league" as Anthropic's lattice paper; Mozilla called it a **"material advance in classical cryptanalysis targeting widely deployed public-key systems"**; NIST pledged to "soon publish a more aggressive deprecation timeline." [The Record](https://therecord.media/uk-cryptography-cyber-encryption), [Mozilla](https://blog.mozilla.org/en/mozilla/post-quantum-transition/), [NIST](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)
- **Dec 4**: The Chrome Root Program announced that starting **March 15, 2027**, Chrome will stop trusting any CA key using ECDSA P-256, affecting roughly **330 intermediate certificates, 3 root certificates, and around one quarter of TLS certificates**; Edge followed. [Chrome Root Program](https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o)

In one sentence: **governments say there is "no immediate and widespread threat," yet within days browser vendors set a hard cutoff roughly 100 days away (March 15, 2027).** That combination—soothing words alongside pulling up the bridge—is the single most informative signal of the episode.

## The Technical Reality

**There is still no public paper and no publicly broken curve, yet the details leaked by exclusion already outline the shape of the attack.** According to QuReady's December 5 fact check, RSA-2048 has not been factored (the public record remains RSA-896 factored on GPUs in September 2026), no elliptic curve has been practically broken, and Anthropic's lattice result remains "far from standard parameters." [QuReady](https://quready.com/has-ai-broken-rsa/)

The real technical clue sits inside the NSA's **inventory exclusion list**: elliptic curves other than P-384/P-521, EdDSA, legacy DH groups, and pairing-based cryptography. Cryptographer Filippo Valsorda's reading is that **the checklist targets the shared property of a "256-bit prime-order subgroup," not a single specific curve**. [Filippo Valsorda](https://words.filippo.io/nsa-advisory/)

| Curve | Group Order Magnitude | Generic Attack Cost | Status |
|---|---|---|---|
| P-256 (NIST) | approx. 2^256 | approx. 2^128 | Deprecated at browser/CA level, 2027-03-15 |
| secp256k1 (BTC/ETH) | approx. 2^256 | approx. 2^128 | Not named by governments, explicitly named by OKX |
| Curve25519 / Ed25519 | approx. 2^255 | approx. 2^128 | Implicitly covered under EdDSA |
| P-384 / P-521 | approx. 2^384 / 2^521 | approx. 2^192 / 2^260 | Accepted by NSA as interim options |
| RSA-3072 | Factorization | approx. 2^128 | Omitted from immediate risk list |

Two inferences are worth writing down because they govern every judgment that follows:

**First, the attack is specific to ECDLP rather than "60 bits off every public-key algorithm."** Kicking elliptic curves off the bus while keeping RSA-3072 on board indicates that integer factorization was not weakened in tandem. **Second, the security reduction likely falls in the 40–64 bit range.** Because P-384 remains accepted, if 256-bit curves drop from 2^128 to 2^64–2^85, then 384-bit curves drop from 2^192 to 2^128–2^149 and stay safe—explaining why P-384 appears unaffected.

Translating that range into engineering reality (assuming dedicated hardware running 10^16 group operations per second—my own arithmetic, not a paper's claim): **2^64 takes roughly 31 minutes (approx. 0.5 hours), 2^85 takes roughly 123 years, and 2^128 takes roughly 10^15 years.** In other words, only 20 bits separate an "academic breakthrough" from an "existential crisis."

There is already precedent for what AI can do: the NIST post-quantum signature candidate **HAWK-256 was cut by an AI-discovered classical attack from roughly 2^64 down to 2^38**, prompting its authors to withdraw it. 2^38 is laptop territory. That precedent warrants more caution than any rumor—**AI does not need to invent new mathematics; it only needs to shave 26 bits off an existing structure.**

## Two Clocks Behind Q-Day

**"Q-Day" is no longer enough on its own, because two clocks are running now and the faster one is not quantum.** Separating those two clocks explains why the market is experiencing panic selling and narrative speculation at the same time.

**The quantum clock is still distant, yet closing faster.** In 2025, Gidney cut the resource estimate for breaking RSA-2048 to under 1 million physical qubits within a week; in February 2026, Iceberg Quantum pushed the on-paper figure below 100,000, and Alice & Bob's cat-qubit architecture put it near 23,000. On live hardware, however, the best result measured by Sandia with Quantinuum and NVIDIA in September 2026 is **8 error-corrected logical qubits**, still **over 100,000x** short in compute terms of the roughly 1,400 logical qubits required. For 256-bit ECC, Google Quantum AI estimated in March 2026 under 500,000 physical qubits and roughly 1,200 logical qubits. [Q-Day Timeline](https://qdayiscoming.com/articles/q-day-timeline), [Google Resource Estimate](https://postquantum.com/security-pqc/google-quantum-bitcoin-ecdlp/)

Expert forecasts still cluster around 2029–2035: Gartner puts it at 2029, CSA at April 14, 2030, and Metaculus's median sits at September 2033; 26 experts surveyed by the Global Risk Institute estimate "28%–49% within 10 years and 51%–70% within 15 years."

**The policy clock is already counting down and was just pulled forward.** Executive Order 14412 from June 2026 set high-value system PQC deadlines at **2030-12-31** for key exchange and **2031-12-31** for signatures; CNSA 2.0 mandates compliant new procurement from **2027-01-01**; Google set its own 2029 target; Cloudflare targets full post-quantum deployment in 2027. NIST's December 3 pledge of a "more aggressive deprecation schedule" means that timeline will move closer still.

**The gap between those two clocks is the risk itself.** Migrating a large organization's cryptography takes 5–7 years, so if a CRQC arrives in 2031, migration **must start in 2026**—which is why the NSA issued its advisory without waiting for a public paper. [Ars Technica's Q&A](https://arstechnica.com/security/2026/12/nsa-advises-immediate-transition-to-quantum-safe-crypto-what-you-should-know/) lays out that logic most clearly. December's disclosure pulls the trigger one notch closer: **if classical attacks hit the 2^70 range by 2028, any strategy of "wait for the quantum era" is immediately obsolete.**

## Market Repricing

**Over the past 30 days, the market has been running two trades at once: discounting "signature-layer risk" and paying up for "protocol agility."** Before December 2, $BTC was already falling—quantum acted as an accelerant, not the original cause.

![Asset Dispersion Under the Quantum Narrative: 30-Day Relative Performance of BTC, ETH, and an Equal-Weight Post-Quantum Basket](/thoughts/p256-qday-pq-dispersion.jpg)

*Chart: 30-day relative performance of BTC, ETH, and an equal-weight post-quantum basket (QRL, QANX, CELL, STRK, CKB, ALGO), indexed to 2026-11-06 = 100; source: Surf.*

Across the 30-day window (2026-11-06 to 12-06 02:00 UTC), $BTC dropped from **$76,101 to $43,567 (-42.6%)**, down **65.4%** from its October 2025 ATH of $126,080; $ETH fell from $2,240 to $1,359 (-39.3%). Split into two legs, Nov 6 to Dec 2 accounted for **-21.6%** (driven by macro conditions and ETF outflows), while Dec 2 to the Dec 5 low of $41,334 accounted for **-30.7%** (driven by quantum panic). Total crypto market cap stands near **$1.61 trillion**, and the Fear & Greed Index slid from 35 on November 1 to **7**.

Leverage metrics underscore the mechanics: single-day liquidations hit **$3.55B** on December 5, including $667M in BTC with nearly **80% longs**; on December 3, US spot BTC ETFs saw **$715.6M** in net outflows, with BlackRock's IBIT alone shedding $420.4M. According to Tiger Research, **58.1% of circulating Bitcoin sits underwater**. [Liquidation & ETF Data](https://crypto.news/bitcoin-winklevoss-quantum-rebound/)

December 3's relative performance stands out: **ETH fell just 1.9% on the day and outperformed BTC by 9.2%**, even though both run signatures on the exact same secp256k1 curve. Bitfinex's read is that the market is pricing "who can reach upgrade consensus faster," rather than pricing the math. That signal carries more information than price alone: **this is a rediscovery of governance premium, not a pure cryptographic repricing.**

Post-quantum narratives lit up across the board. Based on Surf's 30-day data:

| Asset | 30-Day Move | Market Cap | Positioning |
|---|---|---|---|
| $QANX | **+97.4%** | $31.6M | Post-quantum L1 narrative |
| $CKB | **+61.8%** | $88.2M | PoW + narrative driven |
| $CELL | **+57.6%** | $3.5M | Micro-cap |
| $STRK | **+52.7%** | $491.7M | Announced standalone PQ L1 for 2027Q1 on Dec 4 |
| $QRL | **+52.3%** | $126.9M | Only chain with production XMSS/SPHINCS+ history |
| $ALGO | **+31.2%** | $1,112.3M | Sector sympathy rally |

Over the same period, $BTC fell -42.6%, $XRP -39.0%, and $SOL -34.5%. On December 6 alone, $STRK jumped +82.2%, $CKB +88%, and $QANX +37.8% (Gate/HTX pricing, differing slightly from the Surf snapshot).

Prediction markets barely priced the event: Polymarket's "Bitcoin activates a quantum-resistant upgrade in 2026/2027" markets had **zero trading volume**; Kalshi's "first useful quantum computer" ladder quoted **1% by end-2026, 35% by end-2029, 60% by end-2034, and 65% by end-2039**, with only $4,000–$5,000 in open interest—**too illiquid to treat as market consensus, useful only as a directional reference**.

## Exposure Surface and the Migration Race

**What actually gets priced is never abstract mathematics, but how many coins sit in addresses whose public keys are already exposed.** That figure hits holders far more directly than any curve parameter.

According to ChainQuery at block 978,029 (2026-11-29), **7,223,596 BTC sit in addresses with exposed public keys, or roughly 35.9% of total supply**; Project Eleven estimates roughly 6.9M BTC; Google's narrower scope counts only P2PK at roughly 1.7M BTC, rising to 2.3M when long-dormant vulnerable addresses are included. Estimates span 8%–35% because "exposure" is defined differently—P2PK, Taproot (`bc1p`), and reused addresses all expose keys, whereas standard P2PKH does not reveal a public key prior to spending. [ChainQuery Data](https://shattered.io/bitcoin-quantum-risk-bip-360-2026/), [Yahoo Finance](https://finance.yahoo.com/markets/crypto/articles/7-2-million-bitcoin-could-153716668.html)

Ecosystem responses break into three tiers, and the differences in speed are themselves the investment takeaway:

**Bitcoin acknowledges the risk, yet pushes the timetable into 2027.** On December 4, nine developers including Pieter Wuille, Matt Corallo, and Antoine Poinsot released a joint statement designating post-quantum signatures a "top priority" and committing to deliver a proposal package—covering a new signature scheme, Script integration, and at least one new output type—by the **end of January 2027**. Two drafts already exist: **BIP-360** (Pay-to-Merkle-Root, preventing public-key exposure at receipt) and **BIP-361** (phased sunset of legacy vulnerable addresses, with the final stage set 5 years after activation). [Proposal Details](https://incrypted.com/en/bitcoin-core-developers-made-post-quantum-signatures-priority-and-prepare-proposals-by-january-2027/), [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)

**Interim workarounds already run on mainnet, though outside the consensus layer.** Researchers from Yale and NYU (Espresso Systems) broadcast a quantum-resistant transaction on Bitcoin mainnet using **PQSB**, taking **roughly 17–20 seconds on a laptop and roughly 2 seconds on a single RTX GPU, with no soft fork required**. The significance is moving "quantum resistance" from "wait for a fork" to "usable today," at the cost of extra trust assumptions. [Cryptobriefing](https://cryptobriefing.com/yale-nyu-quantum-safe-bitcoin-transaction/)

**Other chains move faster because their governance is lighter.** The XRP Ledger pulled its post-quantum target forward from 2028 to **2027**, with key rotation live and PQC signatures in testing; Monero published a three-phase roadmap on December 6 (FRI zk-STARKs, SPHINCS+, X448, MIKE); the Zcash community is holding an emergency vote ahead of December 8; Starknet announced a standalone post-quantum L1 for 2027Q1. On the exchange side, OKX founder Star Xu warned that **RSA-2048, ECC, P-256, secp256k1, X25519, and Ed25519** are all at risk, pledged at least **$10M** toward migration, and laid out five recommendations including custody upgrades.

**The most underappreciated variable is Satoshi's roughly 1 million BTC.** Cameron Winklevoss outlined three options: leave them exposed, migrate via a qBTC hard fork, or repurpose them as future miner incentives; CZ responded that "community consensus can decide." That is exactly what BIP-361's "5 years post-activation" clause must confront—**the code can be written in six months, yet social consensus may not settle in six years.**

## Conclusion: Three Judgments

**Judgment 1: P-256 is "suspect and high-risk," not "broken."** There is no paper, no reproduction, and no named algorithm. Yet governments, browser vendors, and NIST acted in lockstep within a single week using the razor-specific cut of "excluding 256-bit curves while keeping 384-bit and RSA"—indicating internal assessments see ECDLP cost falling by 40–64 bits rather than dropping to zero. For any system built on 256-bit elliptic curves, that is ample reason to move now; for claims that funds will be stolen tomorrow, it falls far short.

**Judgment 2: The real paradigm shift is that the threat vector moved from "quantum" to "AI + quantum."** The quantum clock remains 100,000x short on compute, while the AI clock already demonstrated 2^64 to 2^38 on HAWK-256. **"Q-Day" as a single point in time is breaking down, replaced by a continuously falling cost curve.** That compresses the migration window from a decade into one to two years of mandatory crypto-agility upgrades.

**Judgment 3: Market direction is right, but most chosen vehicles are wrong.** Discounting $BTC and paying a premium for faster-governing chains is rational, yet piling into $3.5M–$1.1B small-cap post-quantum tokens buys a thematic trade with a real catalyst and no fundamental anchor—most of those networks have not actually switched signatures to post-quantum, and $STRK's rally largely came from adding an advisor and announcing an L1 roadmap. **The real hedge is not buying small-cap tokens; it is moving coins out of legacy public-key-exposed addresses and away from custodians that cannot articulate a migration plan.**

| Scenario | Trigger | Rough Probability (Judgment) | Market Implication |
|---|---|---|---|
| Paper debunked / scope narrowed | Disclosure affects only narrow parameters or requires 2^100+ | 20–25% | Narrative unwinds; PQ small caps give back gains; $BTC recovers above $50k |
| Small-b breakthrough disclosed (base case) | 2^64–2^85 reproducible; secp256k1 affected | 55–60% | Exposed supply stays discounted; BIP-360/361 accelerates; ETH/L2 outperform |
| Big-B breakthrough | General ECDLP feasible in minutes | ≤5% | Custodians, bridges, and stablecoin issuers reprice across the board; $BTC narrative damaged |
| Prolonged ambiguity | No government disclosure or reproduction | 15–20% | Risk premium fades slowly, while migration spend stays structurally higher |

**Over the next 90 days, only four things need watching**: whether the paper goes public, how NIST revises its "more aggressive timeline," whether Bitcoin's late-January 2027 proposal package ships, and whether Chrome pulls its March 15, 2027 P-256 cutoff forward. Any single item moving earlier shifts the table above one column to the right.

**Bottom line: the curves have not been broken, yet the "ten-year buffer" has.** For traders, this is a thematic rally with a genuine catalyst and no valuation anchor, where chasing PQ small caps carries far worse risk-reward than owning "governance agility"; for holders, real exposure sits in address formats and custody, not in the curve's name.
