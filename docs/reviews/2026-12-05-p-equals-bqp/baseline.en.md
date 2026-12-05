# P=BQP Deep Dive — A Misread Cryptographic Signal

## TL;DR

**Conclusion: P=BQP has not been proved, and it is very likely not what this episode is actually about.** The verifiable facts are: AI labs disclosed a finding to the U.S. government that weakens some deployed public-key cryptography, triggering the NSA's December 2 directive to accelerate post-quantum migration; OpenAI scientist Dan Roberts has publicly denied that the company achieved a P=BQP result; and there is no paper, named author, or reproducible experiment. Markets sold off on macro, leverage, and narrative, not as a rational repricing of "already broken."

- Official actions point specifically to **256-bit ECC** (P-256, X25519, and Ed25519), not RSA; that is a different thing from the "full-model collapse" implied by P=BQP.
- A "galactic algorithm" and a "practical P-256 break" are mutually exclusive; published ECDLP papers explicitly state they do not apply to P-256 or Ed25519.
- BTC is down **−15.4% over 24h and −44.3% over 30d**, with market cap slipping below **$1 trillion**; however, the implied probability of a December Fed rate hike is 95% and the 10Y yield is 5.08%, making the crypto story a catalyst rather than the root cause.
- Quantum-resistant small caps are sentiment proxies: QRL reversed down over 24h after gaining **+82%** over 7d, with only **$360K** in daily volume; do not treat them as fundamental hedges.

---

## Dissecting the Claim: How Strong P=BQP Is, and How Fragile

P is the class of problems solvable by a classical computer in polynomial time; BQP is the class solvable by a quantum computer in polynomial time with bounded error. The known inclusion chain is **P ⊆ BPP ⊆ BQP ⊆ PP ⊆ PSPACE**, and none of those inclusions is known to be strict. Shor placed integer factorization and discrete logarithms in BQP in 1994, and Proos and Zalka extended that to elliptic curves in 2003. Thus, if P=BQP holds, RSA, Diffie-Hellman, and ECDSA would all be breakable in polynomial time in theory.

Yet "in theory" faces three gates: **whether a proof exists, whether the algorithm is explicit, and how large the polynomial degree is**. An `n^50` algorithm is a mathematical milestone, not an attack tool. That is precisely what "galactic" means: asymptotically valid, yet with constants or degrees far too large to run on real-world inputs. Anthropic's lattice attack was estimated by CIRG to require more than **2^1000 quantum operations** just to reach minimal parameter sets; Zhejiang University's ECDLP paper explicitly places its effective threshold at networks of size **2^(2^17)**. Both are "victories in a paper, failures in a data center."

P=BQP is much stronger than "factoring is in P." Rather than merely pulling a few number-theoretic problems into P, it claims that the entire quantum polynomial-time model can be simulated classically, removing super-polynomial quantum advantage for decision problems. That also explains why it is so hard to accept: Raz and Tal constructed an oracle in 2018 placing BQP outside the polynomial hierarchy PH, so any proof would have to use non-relativizing techniques. Moreover, proving P≠BQP would simultaneously prove P≠PSPACE, itself an open problem. It is also separate from P=NP—**P=BQP together with P≠NP is logically consistent**. Even if P=BQP held, "sampling advantages" such as BosonSampling and random circuit sampling could still survive, because those are not decision problems. [VibeMathLab technical overview](https://vibemathlab.com/guide/has-anyone-proved-p-equals-bqp)

## The Evidence Chain: What Is Fact and What Is Secondhand

Laying out the timeline makes the line between fact and secondhand reporting clear.

| Date | Event | Status |
|---|---|---|
| 11/26 | Rumors on X claim a closed-door MIT session proved P=BQP; attendee Tarun Kathuria denies it | Unconfirmed |
| 11/28 | Zhejiang University team posts deterministic subexponential DLP paper based on OpenAI's October result, Lean-verified | Public, conditional |
| 11/30 | Anthropic publishes 4 lattice papers; OpenAI restricts internal cryptography-related research | Public / media reports |
| 12/2 | NSA issues directive to accelerate PQC; ONCD/NSA/CISA joint statement; eight tech companies co-sign | Official |
| 12/3 | Schneier says a reliable source told him P-256 is broken; Chrome announces distrust of P-256 CA keys starting 2027-03-15; Mozilla shifts toward P-384 | Public, no attack details |
| 12/3 | 650 BTC dormant for roughly 17 years moves (1,449 BTC total) | Visible on-chain |
| 12/4 | Shkreli posts three headlines including "OpenAI discloses P=BQP" | Single source, unconfirmed |
| 12/4–5 | OpenAI scientist Dan Roberts issues denial; BTC hits intraday low of $42,615 | Denial / market action |

Only three categories of hard facts are confirmed: **AI labs did make disclosures to the U.S. government** ([Financial Times](https://www.ft.com/content/a44619d4-8c3f-4443-8c36-592be4814df3)); **the NSA and three agencies issued directives on December 2 to accelerate PQC**, co-signed by eight technology companies ([NSA](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF), [CISA](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), and [OpenAI](https://openai.com/index/joint-statement-post-quantum-cryptography/)); and **Chrome and Mozilla tightened trust policies for 256-bit curves on the same day, December 3** ([Google Security Blog](https://blog.google/security/keeping-https-connections-safe-in-chrome/), [Mozilla](https://blog.mozilla.org/en/mozilla/post-quantum-transition/)). Beyond that, there is no public technical documentation specifying which algorithm is involved, what was broken, or at what parameter sizes.

Shkreli's headlines are the weakest link in the chain: single unnamed source, financial and personal ties to OpenAI (he describes himself as an OpenAI shareholder whose partner has worked at OpenAI for seven years), and Godel Terminal's incentive to turn "exclusive flashes" into product. OpenAI scientist Dan Roberts replied directly on December 4: "**Can confirm we do not have this result**"; former OpenAI researcher Will Depue also said insiders called the claim false. [TechFlow](https://www.techflowpost.com/en-US/newsletter/148378/openai-scientist-denies-p-bqp-result) Scott Aaronson's "virtually certain" referred only to labs holding a "cryptographic bombshell," not P=BQP, and he explicitly declined to comment on ECDSA. [Shtetl-Optimized](https://scottaaronson.blog/?p=10430) Treating that remark as an endorsement of P=BQP is a classic secondhand distortion.

## Consistency Check: Three Self-Contradictions

Putting Shkreli's three headlines side by side fails basic logic.

**Contradiction 1: A galactic algorithm cannot simultaneously be a practical break.** "Presently galactic" means the polynomial degree or constants are too huge to execute on realistic inputs; "a practical break of the P-256 curve" means private keys can be recovered on production parameters right now. At most one can be true. The published Zhejiang University paper reaches `2^(O(b/√log log b))` complexity, yet is explicitly conditional on OpenAI's Boolean tensor contraction construction and yields savings only on networks of scale **2^(2^17)**. Galbraith's verdict is blunt: "It has no impact on real-world curves like P-256 or Ed25519." [IACR ePrint 2026/3020](https://eprint.iacr.org/2026/3020) · [Steven Galbraith](https://ellipticnews.wordpress.com/2026/10/29/subexponential-time-elliptic-curve-discrete-logarithms/)

**Contradiction 2: Under P=BQP, RSA would not act as a "safety cushion."** If P=BQP holds, integer factoring is in P as well, leaving RSA theoretically broken too. Yet the NSA directive lists RSA 3072 and P-384 as transitional root certificate baselines, and the FT explicitly reports that the findings "leave RSA intact." A genuine P=BQP result would not produce that list—unless the polynomial degree for RSA were unusably large while the degree for ECC were small enough to run, in which case the story would not be a P=BQP headline, but an **ECC-specific** result.

**Contradiction 3: P=BQP would actually leave post-quantum cryptography standing.** Coinbase's CTO and multiple cryptographers have pointed out that P=BQP only turns quantum threats into classical threats and does not weaken ML-KEM/ML-DSA/SLH-DSA, whose security does not rely on problems known to sit in BQP. Claims that "most cryptography will not survive" therefore contradict P=BQP. The analysis reposted by Elon Musk reaches the same conclusion: **P=BQP does not mean post-quantum cryptography fails**.

The real picture looks more like a "path" than a "break": AI nudged the asymptotic frontier of subexponential attacks downward, intelligence agencies moved early for the worst case, and browser vendors downgraded 256-bit curves from "safe by default" to "scheduled for phase-out." All three facts are real, yet together they do not equal P=BQP, nor do they mean anyone can forge Bitcoin signatures today. Seth Ginns of Franklin Crypto stated it best: the labs demonstrated a **path**, not an active break; finishing that path still requires far more compute or new forms of computation, but the path exists.

## Policy and Markets: How Precaution Was Read as Confirmation

The NSA text does not name a specific algorithm, but its exclusions point clearly: CNSA 2.0 permits only P-384/P-521 while disallowing EdDSA, pairing-based cryptography, and curves outside P-384/P-521. Filippo Valsorda read that as "**get off 256-bit ECC**," covering X25519 and Ed25519 as well, while keeping RSA as a bridge. [Filippo Valsorda](https://words.filippo.io/nsa-advisory/) Chrome gave CAs until **2027-03-15**; Mozilla moved Firefox to prioritize P-384; in Bitsight's scan of 100M certificates, **P-256 accounts for 43.05%, while P-384 is just 7.48%**. [Bitsight](https://www.bitsight.com/blog/is-nist-p-256-elliptic-curve-broken) That footprint is why a single "curve downgrade" becomes a systemic migration.

This is not evidence of a confirmed break, but evidence of worst-case preparedness. Confusing the two is the root of this week's market mispricing.

BTC fell from $52k on December 3 to around $44,800 at 01:00 UTC on December 5: **24h −15.4%, 7d −25.1%, 30d −44.3%**, a **64%** drawdown from its 2025-10-06 ATH of $126,080; market cap dropped to **$902B**, below $1 trillion, with an intraday low of **$42,615**.

| Timestamp | BTC Price / Market Cap | Move / Drawdown & Context |
|---|---|---|
| 2025-10-06 (ATH) | $126,080 | All-time high benchmark |
| 2026-12-03 (Thu) | $52,177 (~$52k) | Down 12% on the day, >2-year low, ~40% YTD decline |
| 2026-12-04–05 (Intraday low) | $42,615 | Over $2B in crypto liquidations alongside 650 BTC dormant movement & headlines |
| 2026-12-05 01:00 UTC | ~$44,800 / $902B mcap | 24h −15.4%, 7d −25.1%, 30d −44.3%, −64% from ATH (below $1T mcap) |

Attributing the entire drop to P=BQP is wrong. Reuters laid out the setup plainly: BTC had already dropped 12% on Thursday to $52,177, a more than two-year low and down roughly 40% year to date, while implied odds of a 25 bps Fed rate hike on December 9 stood at **95%**, the 10Y yield sat at **5.08%**, and ETF outflows were elevated. As one trader put it, "**buyers went on strike; the crypto story is just the excuse.**" Friday's Shkreli headlines, the 650 BTC dormant wallet movement, and more than **$2B** in liquidations were accelerants, not the origin.

Polymarket's odds of "quantum breaking Bitcoin before the end of 2026" stand at just **0.9%**, with March 2027 at **4%** and end-2027 at **15.5%**. [CryptoBriefing](https://cryptobriefing.com/shkreli-claims-openai-revealed-pbqp-algorithm-potential-crypto-security-threat/) Prediction markets price an active break near zero; the spot crash reflects leverage and macro, not a rational repricing of quantum risk.

The quantum-resistant narrative was the sole contrarian trade of the week, yet it has already completed a "buy the rumor, sell the news" cycle. QRL gained **+82%** over 7d and **+38%** over 30d, hitting $1.825 on December 3 before pulling back to $1.56, flipping −5.4% over 24h on just **$360K** in daily volume against a $121M market cap. QANX was +43% over 7d and −18% over 24h; CELL was +84% over 7d and −28% over 24h. ZEC was the only name with a real institutional narrative: it announced a PQC acceleration plan on December 3, posting **+20.6%** over 7d, though still **−31.6%** over 30d at a $15.2B market cap.

| Token | 24h | 7d | 30d | Market Cap | Volume / Notes |
|---|---|---|---|---|---|
| QRL | −5.4% | +82% | +38% | $121M | $360K daily volume; peaked at $1.825 on Dec 3, pulled back to $1.56 |
| QANX | −18% | +43% | — | — | Small-cap quantum narrative name; sharp 24h reversal after rally |
| CELL | −28% | +84% | — | — | Small-cap quantum narrative name; sharp 24h reversal after rally |
| ZEC | — | +20.6% | −31.6% | $15.2B | Announced PQC acceleration plan on Dec 3; institutional narrative |

Excluding $15.2B ZEC, these small-cap quantum-resistant tokens span $2.5M to $121M in market cap with typical daily volumes of $0.5M to $1.2M (QRL itself at just $360K on the day), so any six-figure buy order can send prices flying. They are **narrative thermometers, not cryptographic hedges**.

## Scenarios and Watchlist Signals

Separating confirmed facts from unknown technical details makes the scenarios straightforward. The probabilities below are my subjective estimates, not market quotes.

| Scenario | Description | Subjective Probability |
|---|---|---|
| A. Narrow real progress | ECC parameter-specific or asymptotic weakening, not a practical break; policy migrates on worst-case basis | 55% |
| B. Precautionary overreaction | No new practical attack, only compressed timelines; Schneier's "broken" refers to security margin | 22% |
| C. Practical P-256 break | Public key recovery on production parameters within 12 months | 16% |
| D. P=BQP proved | Including galactic constructions; does not alter near-term security | 5% |
| E. Systemic collapse | RSA, ECC, and PQC fail simultaneously | 2% |

Watchlist signals ranked by priority:

1. **Papers and verification**: named authors, Lean/Coq formalization, CIRG assessments, and new arXiv or IACR ePrint submissions. CIRG's preliminary assessment of Anthropic's lattice work already sets the template: check practicality first, then impact on NIST standards. [CIRG](https://cirg.org/statements/1/)
2. **Browsers and CAs**: the 2027-03-15 Chrome deadline, CA/Browser Forum actions, and Mozilla's P-384 roadmap.
3. **Bitcoin upgrades**: adoption of BIP 360, Fireblocks Post-Quantum Bitcoin, and MARA Slipstream, plus whether any PQC signature proposal enters consensus review.
4. **On-chain**: forged signatures, abnormal spending from public-key-exposed addresses, and migration progress across **7.12M BTC (35.4%)** (another methodology puts the exposed set at 6.04M BTC).
5. **Markets**: BTC's $42,615 low, funding rates, ETF flows, liquidations, and relative strength in QRL/QANX.
6. **Official stance**: whether OpenAI, Anthropic, or the NSA name specific primitives, and CIRG's next statement.

Signals that would change my view: a verifiable **BQP ⊆ P** proof, a public key recovery on production P-256 or secp256k1 parameters, forged signatures on-chain, or OpenAI and Anthropic shifting from "migrate" to "broken."

## Conclusion

P=BQP is a label, not a discovery. It compresses three distinct layers—asymptotic mathematical progress, precautionary policy action, and a leveraged market hungry for a narrative—into one headline. The real story is plainer and more serious: AI is pushing the asymptotic frontier of cryptanalysis downward, the security margin of 256-bit ECC is being repriced, and post-quantum migration has shifted from a "ten-year plan" to a "three-year sprint."

**Bottom line: trade the volatility, not the headline.** Until papers, CIRG evaluations, and browser/CA schedules deliver the next hard signal, treat P=BQP as an unconfirmed rumor, and treat quantum-resistant small caps as sentiment gauges rather than hedges.
