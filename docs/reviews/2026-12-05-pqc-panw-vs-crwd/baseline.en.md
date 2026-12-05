# PQC Migration: PANW vs. CRWD — Who Benefits More?

## TL;DR

**In one line: PANW is the more direct and cheaper PQC expression; CRWD is the better software business, but PQC is only a "feature pack" for it and its valuation is steeper.**

- **Revenue leverage: PANW is more direct.** PQC budgets concentrate on network encryption boundaries (TLS/IPsec/VPN), firmware/hardware roots of trust, and legacy device proxies. PANW's NGFW and Prisma Access sit squarely on those lines, and **Quantum-Safe Security reached GA on January 30, 2026**—about 10 months ahead of December's policy shock. CRWD's PQC capability is a "Certificate Inventory + Readiness" content pack inside Falcon for IT, strong at endpoint discovery rather than network re-encryption.
- **Financial profile: CRWD has higher gross margin; PANW generates stronger cash flow.** In the latest quarter, CRWD posted revenue of **$1.583B (+28.3%, organic)**, **75.9%** gross margin, and roughly **0%** GAAP operating margin. PANW posted revenue of **$3.445B (+39.3%, including CyberArk consolidation)**, **68.0%** gross margin, and **2.8%** operating margin, but delivered **$1.842B** in single-quarter FCF—far ahead of CRWD.
- **Valuation: PANW is actually cheaper.** On post-split share counts, PANW trades at roughly **31x TTM P/S** versus CRWD at roughly **47x**, with P/FCF at roughly **90x** versus **160–170x**. Claims that "CRWD trades at only 11x P/S" stem from using unadjusted share-count/price bases after its 4:1 stock split.
- **Verdict: Pick PANW for the PQC theme; pick CRWD for software compounding, though 47x P/S already prices its quality very richly.**

---

## 1. Where PQC Dollars Go: Network Is the Main Battlefield, Endpoint Is the Entry Point

PQC migration is not buying a cryptography library; it is a sweeping "cryptographic asset cleanup" spanning applications, networks, endpoints, certificates, and hardware. In its December 2 guidance, the NSA broke enterprise action into three steps: **inventory cryptographic dependencies, assess risk, and implement mitigations**. Those three steps draw from very different budget pools.

More critically, the NSA highlighted two hardware-level challenges: **firmware signing and hardware roots of trust are difficult to update over a device's lifecycle, so failing to build in quantum resistance at procurement can leave persistent vulnerabilities and trigger costly hardware replacement**. That directs PQC spend straight toward network appliances, firewalls, VPNs, firmware, and hardware refreshes—PANW's turf, rather than pure-software endpoints.

| Budget Line | Where Spend Actually Lands | PANW's Position | CRWD's Position |
|---|---|---|---|
| Cryptographic discovery / CBOM | Traffic probes, endpoint agents, CMDB alignment | **Strong**: NGFW + Prisma Access telemetry inspects algorithms across TLS/IPsec sessions | **Strong**: Falcon sensor covers certificates and crypto libraries across Windows/Linux/macOS |
| Network encryption upgrades | TLS 1.3 + ML-KEM, IPsec/VPN, SASE, load balancers | **Strongest**: PQC support across NGFW, Prisma Access, and PAN-OS 12.1 | Weak: does not terminate network encryption |
| Legacy / IoT devices | Unpatchable devices and apps requiring network-edge proxies | **Strong**: Cipher Translation Proxy translates legacy traffic to ML-KEM in real time | Weak: cannot cover agentless devices |
| Firmware / hardware roots of trust | Firmware signing and secure boot for firewalls, VPNs, routers | **Strong**: NGFWs are hardware appliances sitting naturally inside refresh budgets | Weak: software agents do not solve firmware/root-of-trust issues |
| Certificate / key lifecycle | PKI, HSM, CLM, code signing | Medium: certificate compliance guidance; not an HSM/PKI vendor | Medium: certificate inventory and expiration management |
| Application refactoring / data re-encryption | Application code, databases, backups | Weak: not an application security vendor | Weak: not an application security vendor |
| Compliance / assessment services | CNSA 2.0, NIST, DORA, NSM-10 | **Strong**: Quantum Readiness Assessment, Integrated Quantum Practices | Medium: supports OMB M-23-02 / NSM-10 reporting |

The core conclusion from this table is simple: **PQC budgets follow the data path, and the data path hits the network before the endpoint.** Encryption termination, protocol upgrades, and appliance refreshes at the network layer are the largest and most urgent outlays. Endpoint certificate inventory matters, yet it addresses discovery rather than re-encryption—explaining PANW's higher revenue leverage.

CRWD is not shut out. Endpoints are the most granular source of cryptographic assets: only an agent clearly sees local certificates, keystores, TLS services, and crypto library versions. Step one of the NSA framework ("inventory") plays right into Falcon for IT. Still, inventory is a small slice of security/IT operations budgets compared with network hardware refreshes and SASE upgrades. **CRWD sells the map; PANW builds the road.**

## 2. Products and Disclosures: PANW Has a Shelf Product, CRWD Has a Feature Pack

### PANW: Packaging PQC as a Complete Solution

Palo Alto Networks introduced **Quantum-Safe Security** in January 2026 and rolled it out to GA on January 30. It runs as a four-stage offering:

1. **Continuous discovery**: uses PAN-OS NGFWs and Prisma Access as sensors while ingesting third-party EDR, SIEM, and CMDB feeds to build a live CBOM.
2. **Risk assessment**: flags quantum-vulnerable algorithms, certificates, protocols, and hardware.
3. **Remediation**: provides hardware/software upgrade guidance; for legacy assets that cannot be upgraded, **Cipher Translation Proxy** re-encrypts traffic into ML-KEM at the network edge in real time without touching a line of code—described by the company as the industry's first real-time cipher translation.
4. **Governance**: CBOM drift detection, weak-cipher blocking, and NIST/FIPS 140-3/DORA compliance mapping.

PAN-OS 12.1 (Orion) also adds PQC capabilities and Quantum Readiness assessments, with documentation explicitly supporting ML-KEM/Kyber under PQC-Standard mode. Just as notably, **PANW's latest Form 10-Q already lists "Quantum-Safe Security" in Prisma Access's service lineup**, signaling a commercial product line rather than a lab demo. Even so, PQC revenue is not broken out separately, leaving exact contribution opaque.

### CRWD: Packaging PQC as a Falcon for IT Content Pack

CrowdStrike took a different route. Following the NSA's December 2 guidance, it published a blog post detailing the **Certificate Inventory + PQC Readiness** content pack for **Falcon for IT**:

- Uses the existing Falcon sensor to automatically discover certificates, keystores, TLS services, encryption algorithms, and key lengths across Windows, Linux, and macOS.
- Generates a CBOM highlighting quantum-vulnerable assets such as RSA, ECC, and DSA.
- Applies IT automation for bulk remediation and verification.
- Supports OMB M-23-02 and NSM-10 reporting requirements.

This is real functionality, yet it carries clear boundaries: **it depends on an agent** and misses agentless IoT/OT devices; **it does not terminate network encryption**, so it does not handle TLS/IPsec re-encryption; and **it is a content pack inside Falcon for IT**, not a standalone PQC platform. The clearest tell is in SEC filings: **CRWD's latest 10-Q never mentions the word "quantum,"** whereas PANW's 10-Q at least lists Quantum-Safe Security among its services. That does not mean CRWD ignores PQC, but it shows PQC is not yet part of its revenue narrative.

| Dimension | PANW | CRWD |
|---|---|---|
| Product form | Quantum-Safe Security, standalone solution | Certificate Inventory + PQC Readiness content pack in Falcon for IT |
| Footprint | Network encryption edge (NGFW, Prisma Access, VPN) | Certificates and crypto libraries on endpoints/servers |
| Legacy devices | Cipher Translation Proxy at the network edge | Requires agent; misses agentless devices |
| Firmware / hardware roots of trust | Can tie into NGFW hardware refreshes | Not covered |
| Compliance mapping | NIST, FIPS 140-3, DORA | OMB M-23-02, NSM-10 |
| Revenue disclosure | Listed under Prisma Access in 10-Q; not broken out | "Quantum" absent from 10-Q; not broken out |
| Timing | Jan 2026 GA, ~10 months before Dec policy shock | Dec 2026 blog post, fast follow |

**In short, PANW sells a "PQC migration project," while CRWD sells a "PQC inventory feature."** The former carries larger deal sizes, bigger budget lines, and stickier renewals.

## 3. Financial Leverage: PANW Captures Revenue, CRWD Captures Margin

Both companies' latest reported quarters ended October 31, 2026, though on different fiscal calendars—PANW FY2027 Q1 and CRWD FY2027 Q3—making the comparison clean.

| Metric | PANW FY27Q1 | CRWD FY27Q3 |
|---|---|---|
| Revenue | **$3.445B, +39.3%** | **$1.583B, +28.3%** |
| Growth quality | Includes CyberArk consolidation (closed 2026-02-11) | Organic growth, accelerating sequentially |
| Gross margin | 68.0% | **75.9%** |
| GAAP operating margin | **2.8%** | ~0% ($0.8M operating loss) |
| Quarterly FCF | **$1.842B** | ~$0.4–0.5B (TTM $1.61B) |
| RPO | **$21.0B** | $11.7B |
| U.S. revenue share | 62.4% | 64.7% |

Key takeaways:

- **PANW's 39.3% headline growth is not organic.** CyberArk closed on February 11, 2026, making Q1 FY2027 the first full quarter with CyberArk consolidated; both product revenue (+37%) and subscription revenue (+39.7%) got a consolidation boost. The 10-Q explicitly notes that product growth partially reflects CyberArk hardware and software licenses. Organic growth is not disclosed, yet it is certainly below 39%.
- **PANW's gross margin faces hardware and amortization drag.** Its 68.0% gross margin fell 6.2 percentage points year over year, with product margin pressured by supply-chain costs and CyberArk intangible amortization. If PQC drives NGFW hardware refreshes, revenue will grow while gross margin could stay under pressure—the trade-off for revenue leverage.
- **CRWD's 28.3% growth is entirely organic and accelerating sequentially** (up from +25.8% in Q2). Gross margin stands at 75.9%, and GAAP operating loss narrowed from −$62M a year ago to −$0.8M, right near breakeven. Its $24M net income comes mainly from interest income rather than operating profit, yet the trajectory is clearly improving.
- **PANW's cash generation is far stronger.** Single-quarter FCF reached $1.842B (53.5% FCF margin), whereas CRWD's TTM FCF sits around $1.61B (~30% FCF margin). PANW's subscription/support billing structure generates heavy deferred revenue, lifting cash flow far above GAAP operating income.
- **Both carry deep RPO backlogs.** PANW holds $21.0B ($9.4B recognizable over the next 12 months); CRWD holds $11.7B (46% over the next 12 months). Backlog is not a bottleneck for either.

Thus, **if you want incremental revenue from PQC, PANW offers greater leverage; if you want high-quality organic growth and margin expansion, CRWD has the cleaner financial profile.** Rather than declaring one strictly superior, the choice depends on what you want to own.

## 4. Valuation and Stock Action: The Market Has Voted, Yet PANW Remains Cheaper

First, clear up a critical data trap: **CRWD completed a 4:1 stock split on July 1, 2026**. Post-split shares outstanding stand at **1.0306B** (as of November 19, 2026) at $263.50 per share; calculating market cap with pre-split share counts understates size by 4x. Market chatter claiming "CRWD trades at only 11x P/S" comes straight from mixing pre-split share counts with post-split prices.

Using actual post-split share counts:

| Metric | PANW | CRWD |
|---|---|---|
| Share price (2026-12-05) | $465.94 | $263.50 |
| Shares outstanding | 821M | 1.0306B |
| Market cap | **~$383B** | **~$272B** |
| TTM revenue (ended 2026-10-31) | $12.45B | $5.75B |
| **P/S** | **~31x** | **~47x** |
| TTM FCF | $4.27B | $1.61B (through 2026-07) |
| **P/FCF** | **~90x** | **~160–170x** |

The result is counterintuitive: **PANW's P/S sits roughly one-third below CRWD's, and its P/FCF is far lower as well.** That is not because PANW grows more slowly—its headline growth is higher—but because its revenue base is 2.2x CRWD's while its market cap is only 1.4x larger. Markets pay a steep premium for CRWD's pure-software model, 75%+ gross margin, and GAAP inflection.

Recent share performance confirms that investors have already picked sides:

| Window | PANW | CRWD |
|---|---|---|
| 5 trading days | **+27.2%** | +23.1% |
| 21 trading days | **+34.1%** | +10.9% |
| 63 trading days | **+40.0%** | +25.4% |
| 1 year | **+141.0%** | +104.0% |

Across the PQC/NSA wave since November, PANW posted +34% over 21 trading days versus just +11% for CRWD. Markets are treating PANW as the network-layer PQC winner and CRWD as an endpoint follower. This is no longer an undiscovered trade—**the relative winner is already crowded**. Yet even after that run, PANW still trades below CRWD on P/S, showing its relative multiple has not detached completely.

On tokenized rails, PANW has Ondo's **PANWON** (Ethereum) and CRWD has Ondo's **CRWDON** (Ethereum) among wrapped products. They provide 24/7 exposure, yet on-chain depth is tiny next to Nasdaq spot liquidity; they are not primary price-discovery venues and do not alter the fundamentals above.

## 5. Scenarios and Risks: What Would It Take for CRWD to Overtake PANW?

### Scenario 1: PQC Budgets Accelerate in 2027, Starting at the Network Layer (Base Case, 60% Subjective Probability)

The NSA's December guidance and CNSA 2.0 new-acquisition rules taking effect in 2027 push enterprise spend into 2027. Network encryption upgrades, SASE, NGFW refreshes, and hardware roots of trust absorb the largest share, benefiting PANW directly. With Quantum-Safe Security already GA, PANW's sales force can pitch a live offering during 2027 budget cycles, while CRWD's PQC Readiness acts mainly as an attach/retention feature with limited revenue torque.

**Outcome: PANW keeps outperforming on revenue growth and RPO as PQC converts from narrative into FY2028 incremental revenue; CRWD still grows 25%+, though PQC is not its main engine.**

### Scenario 2: PQC Shifts from Network Appliances to Software/Endpoint Crypto-Agility (CRWD Overtakes, 25% Subjective Probability)

If enterprises prioritize locating cryptographic assets before replacing firewalls, CRWD's Falcon for IT gains room to run. Its advantages are clear: no new hardware, no new agent, coverage across endpoints and servers, and seamless bundling with the existing Falcon platform. If CRWD turns PQC Readiness into a standard Falcon for IT module and rolls it out across its massive Falcon installed base, it can trade lower ACV for broader reach.

Yet this path requires two conditions: **(1) PQC budgets shift from network hardware toward software and services, and (2) CRWD monetizes inventory as standalone value rather than bundling it for free**. Neither has supporting evidence yet; CRWD's 10-Q does not even mention quantum.

**Outcome: CRWD's direct PQC revenue stays small, but its valuation narrative expands from endpoint security to crypto-agility platform, helping multiples hold or expand.**

### Scenario 3: PQC Urgency Fades and the Theme Cools (15% Subjective Probability)

Despite urgent language, the NSA's December 2 statement still frames migration around NSS and CNSA 2.0 rather than an imminent Q-Day. Without fresh breakthroughs in 2027, budgets may slip and the theme cools. Both stocks would pull back, yet **CRWD's 47x P/S is far more fragile**. PANW at 31x P/S and 90x P/FCF is hardly cheap either, though its FCF and lower relative multiple offer a modest cushion.

**Outcome: PANW holds up better on a relative basis, while CRWD faces sharper multiple compression.**

### Key Risks

1. **Opaque PQC revenue.** Neither company discloses standalone PQC revenue; the beneficiary case above is inferred from product fit and budget pools rather than reported financial lines.
2. **Competition extends well beyond two names.** Network-layer rivals include Cisco, Fortinet, Check Point, Zscaler, Cloudflare, and F5; PKI/HSM players include Thales, Entrust, DigiCert, and Keyfactor. PANW does not own the field alone.
3. **PANW integration and hardware risks.** CyberArk integration, supply-chain costs, and hardware gross margin erosion could keep revenue growth from translating into profit growth.
4. **CRWD valuation risk.** At 47x P/S and 160x+ P/FCF, any growth deceleration or cooling of the PQC narrative could trigger steep multiple compression.
5. **The theme has already rallied hard.** PANW is +141% over one year and CRWD +104%, with 5-day moves of +27% and +23%. At these levels, position sizing matters more than stock selection.

## Conclusion

**If the question is which business benefits more from PQC migration, the answer is PANW.** It sits closest to network encryption boundaries, already has GA Quantum-Safe Security, offers Cipher Translation Proxy for legacy assets, and commands a larger network installed base. Core PQC budget items—NGFW/SASE refreshes, TLS/IPsec upgrades, firmware/hardware roots of trust, and compliance assessments—fall straight into its revenue pool.

**If the question is which stock to buy, the answer splits into two layers:**

- **For PQC thematic exposure: PANW.** It is more direct and, on post-split counts, trades at roughly **31x** P/S—cheaper than CRWD's **47x**. The market has already crowned it the relative winner (+34% vs. +11% over 21 days), yet its relative multiple is not stretched beyond reason.
- **For software compounding: CRWD.** With **75.9%** gross margin, **28.3%** organic growth, and roughly **0%** GAAP operating margin, its underlying software quality is genuinely superior, yet 47x P/S prices that quality to perfection. Unless you believe PQC spend migrates from network gear to endpoint crypto-agility budgets, CRWD is the secondary expression.

**Bottom line: PQC migration is a network-first multi-year cycle where PANW is the purer and cheaper expression; CRWD is the better company, but not the better PQC trade—at least at today's price.**

*The above is research analysis and does not constitute investment advice.*

**Primary sources:** [NSA Dec 2 PQC guidance](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/), [CNSA 2.0](https://www.nsa.gov/resources/cnsa-suite/), [PANW Quantum-Safe Security launch blog](https://www.paloaltonetworks.com/blog/2026/01/introducing-quantum-safe-security/), [PANW Quantum-Safe product page](https://www.paloaltonetworks.com/quantum-safe), [PANW latest Form 10-Q](https://www.sec.gov/Archives/edgar/data/1327567/000132756726000033/panw-20261031.htm), [CRWD PQC Readiness blog](https://www.crowdstrike.com/en-us/blog/preparing-for-post-quantum-cryptography/), [CRWD latest Form 10-Q](https://www.sec.gov/Archives/edgar/data/1535527/000153552726000038/crwd-20261031.htm), and [CyberArk closing release](https://investors.paloaltonetworks.com/news-releases/news-release-details/palo-alto-networks-completes-acquisition-cyberark-secure--ai-era).
