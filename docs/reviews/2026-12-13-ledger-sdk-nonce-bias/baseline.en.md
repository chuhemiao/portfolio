# The Ledger SDK Randomness Bias Incident, Signing Risk, and Hardware Wallet Trust Boundaries

## TL;DR

Older versions of Ledger's Bitcoin device app introduced bias when generating the one-time secret value (nonce) used in Schnorr signatures. **Anyone who used a version earlier than 2.6.0 to spend from a Taproot (`bc1p`) address should treat the entire Taproot account as potentially at risk.** Bitcoin consensus, Taproot validation rules, and recovery phrase generation were unaffected by this flaw. Taproot accounts that only received funds, as well as native SegWit, nested SegWit, and Legacy accounts, are outside the migration scope of this Bitcoin advisory. Ledger later confirmed that the same SDK issue affected **7 additional device apps**. [Ledger security advisory](https://support.ledger.com/article/Ledger-security-update-Bitcoin-Taproot) · [Ledger investigation update](https://x.com/Ledger/status/2131432810787283039)

The release record for Bitcoin app 2.6.0 dates to **November 12**. Ledger publicly advised users who had signed with older versions to migrate on **December 11**. The update protects future signatures. Accounts that already signed still need to be handled according to the advisory. The quality of disclosure also affects user safety. An advisory should identify the affected software and actions, explain any remaining risk after updating, and tell users how to move their funds.

Five commercial reports estimate the **2026 global hardware wallet market at roughly $431 million to $826 million**. Ledger said in its November 30 comment letter to the SEC that it had sold more than **9 million devices**. Trezor says on its website that it serves more than **2 million users**. The 2026 Coldcard, CryptoBilis, and Ledger SDK incidents exposed weaknesses in seed generation, device distribution, and signing, respectively. When choosing a device, check whether all three steps and the recovery process can be verified. [Ledger's SEC comment letter](https://www.sec.gov/comments/S7-2026-35/s7202635-1168739-4152087.pdf) · [Trezor company information](https://trezor.io/)

---

## The Bias Affected Signing

At around **22:32 UTC on December 10**, Satflow co-founder Robert Clarke reported unusual spends from several Ledger users' Taproot addresses. He said other addresses derived from the same recovery phrase showed no similar signs. Ledger first publicly confirmed the issue at **09:40 UTC on December 11**, about **11 hours** later. At **16:55 UTC** that day, Ledger announced that its investigation was complete and fixes were available. It was then **00:55 on December 12** in Beijing. The update listed Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi, and Solar as the seven additional apps. The five models covered by Ledger's OS updates were Stax, Flex, Nano Gen5, Nano X, and Nano S Plus. The original Nano S can install fixes for these seven apps on Ledger OS 2.1.0. [Researcher's warning](https://x.com/robertjfclarke/status/2131155113192329631) · [Ledger's first announcement](https://x.com/Ledger/status/2131323321278943706) · [Investigation update and versions by model](https://exchange.news/news/ledger-security-update-investigation-complete-ledger-os-fixes-kaspa-qtum-acre-babylon-core-hashi-solar-apps/)

Ledger traced the root cause to **the device SDK's random-number conversion interface**. The secure element's true random number generator (TRNG) supplied the randomness. Bias was introduced as the SDK mapped it to the range required for signing. After repeated use of the same key, affected signatures may put the private key at risk. Ledger confirmed that the hardware TRNG itself and the randomness used to generate recovery phrases were unaffected. That finding applies to this specific flaw.

On **October 19**, the Bitcoin app merged a change to improve BIP-340 conformance by adopting the standard's recommended synthetic nonce. The 2.6.0 tag dated **November 12** included the change, and the release notes did not list the signing fix separately. Ledger told the press it had treated the change as general security hardening at the time. The public record shows the time between the patch and the advisory. It leaves open when Ledger realized that signatures generated earlier might be exploitable. [2.6.0 release record](https://github.com/LedgerHQ/app-bitcoin/releases/tag/2.6.0) · [Ledger's response](https://cointelegraph.com/news/ledger-bitcoin-taproot-flaw-patched-november)

**A patch cannot change previously generated signatures.** Ledger advises affected users to update the Bitcoin app to 2.6.0 or a later supported version and then move their funds to a wallet created from a new recovery phrase. As a minimum step, the advisory lists moving to another unaffected account you own or to a native SegWit (`bc1q`) account you own. Switching only to the next receiving address in the same Taproot account falls short of the migration guidance. The original Nano S cannot install Bitcoin app 2.6.0. Its separate guidance calls for moving the Taproot balance to a `bc1q` account you own and then retiring the previous Taproot account. [Ledger migration guidance](https://support.ledger.com/article/Ledger-security-update-Bitcoin-Taproot) · [How to check the account and device app version](https://support.ledger.com/article/Do-I-have-a-Taproot-account-How-to-check)

**Potential exposure, suspected theft, and precautionary migrations are measured separately.** Using an analysis covering several hardware and software signers, Galaxy Research estimated potential exposure of **up to 1,211 BTC across 51,855 addresses**. On-chain data cannot determine from that total how much was definitively signed by Ledger devices. Galaxy subsequently identified **25 transfers totaling 5.67 BTC** that fit suspicious patterns. Ledger's initial figure of roughly **1 BTC** referred to transactions consistent with potential exploitation. For **December 1–10**, Bitquery identified **22 addresses and 1.19 BTC**. It recorded another **422 addresses and 2.03 BTC** after the warning, with **310 addresses** under a stricter count. The samples may overlap, and on-chain outflows may include owners moving their funds. [Reporting on Galaxy's estimate](https://crypto.news/ledger-bitcoin-wallet-flaw-could-expose-over-1200-btc-galaxy-warns/) · [Follow-up figures](https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html) · [Bitquery figures](https://www.bitquery.io/investigations/ledger-taproot-bitcoin-theft)

At **19:08 UTC on December 12**, Clarke relayed community tracking that showed about **11.5 BTC** in native bitcoin had been moved. The Ordinals and Runes suspected of being stolen were worth about **22 BTC** at floor prices. Similar assets that users moved as a precaution were valued at **25 BTC** or more. Floor prices provide an estimate, and precautionary moves show owners taking protective action. These three figures and the researchers' figures cannot be added up as confirmed losses. [Clarke's update](https://x.com/robertjfclarke/status/2131828558565638322)

**Market prices over the same period provide context only.** On Binance's BTC/USDT spot market, the five-minute candles labeled **06:00 UTC on December 6** and **04:00 UTC on December 13** closed at **43,947.56 USDT** and **47,948.18 USDT**, respectively, a difference of about **9.1%**. With roughly 20.12 million BTC issued as the denominator, 1,211 BTC amounted to approximately **0.006%**. This supports treating the incident as a localized custody risk. Two prices on either side of the announcement cannot establish whether there was a sell-off during the period or isolate the announcement's effect on the price. [Starting candle](https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=5m&startTime=1796536800000&limit=1) · [Ending candle](https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=5m&startTime=1797134400000&limit=1)

---

## Four Layers of Responsibility for the Signing Flaw

A public explanation should show readers exactly where signing went wrong. Each of these four layers has its own maintainers and a separate path to resolution.

| Layer | Component in this case | Impact |
|---|---|---|
| Consensus and protocol | Taproot transaction and script validation rules (BIP-341, BIP-342) | Unaffected |
| Signature specification | BIP-340 requirements for Schnorr signatures and secure nonce generation | Unaffected |
| Client and device implementation | Ledger SDK random-number interface used in Bitcoin device app versions earlier than 2.6.0 | Signing was affected |
| Distribution and use | Purchase channels, device provenance, and repeated signing with the same key | Separate operational risks or factors that increase risk |

BIP-340 recommends synthetic nonces by default. The usual security properties of signing with this design do not depend on the quality of the random source at signing time. Additional randomness can strengthen protection against side-channel and fault attacks. The specification also permits alternative implementations that meet its security requirements. Older Ledger apps relied on the device interface for all signing randomness, and the mapping bias carried through to signing. The change was made at the device implementation layer. [BIP-340](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki) · [BIP-341](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki) · [BIP-342](https://github.com/bitcoin/bips/blob/master/bip-0342.mediawiki)

Recovery phrase generation remained intact even though older signatures could put the corresponding accounts at risk. Ledger's first announcement used Bitcoin Taproot in its title, and later coverage adopted the same shorthand. A headline that calls it a “Taproot flaw” and omits “older Ledger Bitcoin app” can easily lead readers to assign responsibility to the protocol. [Ledger announcement](https://x.com/Ledger/status/2131323321278943706) · [News coverage](https://bitcoinmagazine.com/news/ledger-confirms-flaw-in-older-bitcoin)

Check that the advisory makes four points clear.

1. **Version.** 2.6.0 refers to the Bitcoin app on the device. The Ledger OS version number depends on the device model. Ledger Wallet is the management software.
2. **Component.** Taproot defines output and spending rules. Schnorr is the signature standard used here, and the Ledger app handles the implementation on the device.
3. **Scope.** Consult the guidance if you spent from a relevant `bc1p` address using an older version, including sales or swaps made through that account. Treat the account as potentially affected if you cannot identify the app version used to sign.
4. **Consequence.** Update first, then migrate. Follow the advisory for signing keys used before the update. The safety of recovery phrase generation does not establish the safety of the balance.

The advisory headline can name the product and version directly.

> Versions of the Ledger Bitcoin device app earlier than 2.6.0 have a bias in their signing nonces. Users who spent from Taproot addresses with older versions should follow the official migration guidance. Bitcoin consensus and Taproot validation rules are unaffected.

---

## How the Community Can Publish Verifiable Clarifications

The Bitcoin community has no single spokesperson. People who know the protocol can explain the standards and validation rules. The vendor can publish which products are affected and how they were fixed, and on-chain researchers can independently state the scope of their estimates.

**Use consistent naming.** State the vendor, product version, component, cause, and affected user action. A possible headline here is “Ledger Bitcoin app versions earlier than 2.6.0 have biased signing nonces. Accounts used to spend from Taproot addresses with older versions should migrate.” An English headline can follow the same order, as in “Nonce Bias in Ledger Bitcoin App Before 2.6.0 Affects Taproot Accounts Used to Send Funds.”

**Publish a fact sheet within 24 hours.** Use six columns to cover affected product versions, affected actions, affected account types, what falls outside the scope, what users should do now, and any residual risks after updating. Ledger responded about 11 hours after the researcher's public warning. Naming the device app version and the `bc1p` accounts that had spent funds in the initial headline could reduce the need for corrections later.

**Have different groups verify independently.** BIP authors and Bitcoin Core contributors can explain the signature and consensus layers. Galaxy, Bitquery, SlowMist, TRM, and others can review on-chain figures, and competing wallet vendors can provide technical verification. Keep conclusions within the evidence available to each party and avoid turning a clarification into a vendor endorsement.

**Classify security patches correctly.** Fixes involving possible private key exposure warrant a user-facing security advisory that explains whether previously generated signatures are at risk. The original draft proposed **an initial report within 24 hours, a preliminary review within 72 hours, a technical report within 7 days, and a migration progress update within 30 days**. These are suggested milestones for assessing the pace of this disclosure.

**Publish an auditable signing baseline.** Organizations can jointly fund audits of signing and entropy sources. Vendors should provide BIP-340 conformance tests and independent audit findings, explaining what they verified about random-number mapping and fault protection. Reproducible builds, signed firmware, a software bill of materials (SBOM), and supply chain attestations also belong in the assessment.

**Measure how well corrections work.** Track the proportion of mainstream headlines that misattribute the problem to the protocol, the time from a misleading headline to its correction, and the proportion of affected users who migrate. Mark the third measure as pending if there is no adequate denominator. Use these three measures to track corrections in practice and keep victims out of disputes between brands.

Keep four points in mind when publishing an advisory.

- Explain what was verified about recovery phrase generation and provide migration instructions for accounts that used older signing software.
- Disclose what testing and auditing the open-source components actually received.
- Explain which physical protections the secure element provides and where they end.
- Explain separately that the protocol continues to operate according to its rules and what responsibility the vendor has for disclosure.

---

## Hardware Wallet Market Size and Product Differences

Five commercial firms estimate the global hardware wallet market in 2026 at **$431 million to $826 million**, with a median of **$720 million**. Their long-term forecasts end between **2031 and 2035**, with projected market sizes of **$1.91 billion to $4.767 billion** and reported compound annual growth rates of approximately **18.2% to 25.6%**. The estimates below use each firm's own market definition and forecast period.

| Firm | 2026 estimate | Forecast at end of period | Reported CAGR |
|---|---:|---:|---:|
| Mordor Intelligence | $720 million | $2.250 billion in 2031 | 25.59% |
| IMARC | $696.3 million | $2.6483 billion in 2034 | 18.17% |
| Research Nester | $826.2 million | $4.7672 billion in 2035 | 21.00% |
| Coherent Market Insights | $431 million | $1.910 billion in 2033 | 23.70% |
| Straits Research | $760 million | $4.330 billion in 2034 | 24.33% |

[Mordor Intelligence](https://www.mordorintelligence.com/industry-reports/hardware-wallet-market) · [IMARC](https://www.imarcgroup.com/hardware-wallet-market) · [Research Nester](https://www.researchnester.com/reports/cryptocurrency-hardware-wallet-market/8037) · [Coherent Market Insights](https://www.coherentmarketinsights.com/market-insight/hardware-wallet-market-5101) · [Straits Research](https://straitsresearch.com/report/hardware-wallet-market)

**Ledger and Trezor report their scale in different units.** Ledger's website lists sales of **8 million devices or more** and says it “secures more than 30% of crypto assets.” In a **November 30, 2026** comment letter to the SEC, Ledger reported sales of **more than 9 million devices** and claimed to secure **more than 20%** of global crypto asset value. The disclosures do not establish a common denominator. Trezor reports **more than 2 million users** and says it has always been self-funded. Lifetime device sales and user counts cannot be used to calculate market shares or rank vendors by sales. [Ledger website](https://www.ledger.com/) · [Ledger's SEC comment letter](https://www.sec.gov/comments/S7-2026-35/s7202635-1168739-4152087.pdf) · [Trezor company information](https://trezor.io/)

Ledger raised **$380 million in a Series C round** in 2021 at a valuation above **$1.5 billion**. In January 2026, media reports said it was considering a New York listing at a valuation of about **$4 billion**. In May, reports said it had put its U.S. listing plans on hold. The $4 billion figure was the reported target valuation. [Series C announcement](https://www.cite-gestion.com/users_uploads/news_news_document/60c3222ee6f6c.pdf) · [January listing coverage](https://www.coindesk.com/business/2026/01/23/ledger-said-to-seek-usd4-billion-ipo-in-new-york-tripling-2023-valuation-ft) · [May update](https://www.coindesk.com/business/2026/05/13/crypto-wallet-provider-ledger-puts-u-s-ipo-plans-on-hold-due-to-market-conditions)

| Vendor | Representative products | Public reference prices | Architecture and positioning |
|---|---|---:|---|
| Ledger | Stax, Flex, Nano Gen5 | $179–$399. Atom Founder's Edition preorder at $849, with delivery expected in mid-2027 | Device apps and the SDK can be reviewed. Some underlying components are proprietary. The devices use secure elements and support multiple chains |
| Trezor | Safe 7, Safe 5, Safe 3 | $59–$249 at standard U.S. prices | Open-source firmware. Secure elements vary by Safe model |
| Coinkite | Coldcard Mk5, Q | The Q lists at $369, with an advertised sale price of $319 | Bitcoin-only, dual secure elements, support for PSBT and multisig, publicly viewable source code |
| BitBox | BitBox02 Nova | Varies by region and edition | Open-source firmware and a secure element. Available in Bitcoin-only or multi-asset editions |
| Keystone | Keystone 3 Pro | Varies by region and sales channel | Offline QR signing, multiple chains, touchscreen |
| Foundation | Passport Prime | $349 | Open-source hardware and KeyOS, assembled in the U.S., Bitcoin-first |
| Blockstream | Jade Plus | From $149 | Open source, designed for Bitcoin and Liquid |
| Tangem | Tangem Wallet | Varies by bundle and region | NFC cards without screens, used primarily on mobile |

Retail prices vary by region, taxes, and promotions. For Ledger Atom, **$849** is the Founder's Edition preorder price and **$899** is the planned standard price reported in the media. Both have a different basis from the listed prices of devices available for delivery today. [Ledger price comparison](https://www.ledger.com/academy/topics/crypto/which-ledger-signer-should-i-buy) · [Ledger Atom](https://shop.ledger.com/pages/ledger-atom) · [Reporting on Atom's standard price](https://www.theblock.co/news/business/2026-10-15-ledger-atom-solana-mobile-418644) · [Trezor products](https://trezor.io/store) · [Coinkite products](https://store.coinkite.com/store/coldcard) · [BitBox02 Nova](https://bitbox.swiss/bitbox02/nova/) · [Keystone](https://keyst.one/) · [Passport Prime](https://foundation.xyz/products/passport-prime) · [Jade Plus](https://blockstream.com/Jade) · [Tangem](https://tangem.com/en/)

### Three Key Lifecycle Stress Tests in 2026

The first three incidents involved seed generation, device distribution and setup, and transaction signing, respectively. The data breach at Bitkey's logistics partner is included for comparison because exposed customer data can also increase phishing risk.

| Date | Incident | Failure point | Reported scale | Operational lesson |
|---|---|---|---|---|
| July 2026 | Coldcard seed-generation flaw | Key generation | TRM cited about 1,816 BTC, $116 million, and more than 5,200 addresses | Fixed firmware cannot repair weak seeds already generated |
| October 2026 | Device tampering in the CryptoBilis distribution channel | Distribution and setup | Bitquery estimated roughly $102 million across 335 wallets on 6 chains | Verify the sales channel and the device. Check device integrity even when buying from an authorized reseller |
| December 2026 | Ledger SDK randomness bias | Signing | Galaxy estimated about 1,211 BTC in potential exposure and 5.67 BTC in suspicious outflows. The Bitcoin app and 7 additional apps were affected | Address the risks from earlier signatures after updating |
| December 2026 | Data breach at AfterShip, Bitkey's logistics partner | Customer data | 8,708 email addresses, some with customer identifiers or shipping information | Recovery phrases and keys were unaffected. Customers could still receive phishing messages |

According to Coinkite's postmortem, the earliest known Coldcard theft took place on **July 29**, the flaw was identified the next day, and fixes were released for five supported branches on **July 31**. TRM cited figures from several waves of outflows starting July 30. The affected firmware version, 4.0.1, dates back to 2021. The weakness in seed-generation randomness may have gone undiscovered for years. Previously generated seeds still need to be replaced according to the vendor's guidance once the device's generation process has been fixed. [Coinkite postmortem](https://blog.coinkite.com/coldcard-postmortem-published/) · [TRM figures](https://www.trmlabs.com/resources/blog/the-largest-hardware-wallet-exploit-of-2026-inside-the-usd-116-million-coldcard-hack)

In the CryptoBilis incident, Bitquery's **$102 million** figure represents the initial outflows. Roughly **$10 million in USDT** was frozen. A freeze is distinct from a recovery. Ledger said it was investigating third-party distribution channels. As of **November 12**, Trezor had confirmed that three Safe 5 devices bought through the reseller involved were affected. It had received no reports of funds lost from those three devices at the time and tightened its reseller authorization. [Bitquery investigation](https://www.bitquery.io/investigations/ledger-cryptobilis-hack) · [Ledger investigation](https://support.ledger.com/article/Update-on-the-Hardware-Implant-Incident-Investigation) · [Trezor investigation](https://trezor.io/blog/news/our-cryptobilis-investigation-what-we-found-and-what-weve-changed) · [Bitkey data incident advisory](https://bitkey.world/blog/aftership-update)

Ledger's incident highlights the signing stage. Sound seed generation cannot protect against flaws in subsequent signing. Open-source firmware helps with review, and chips can reduce some physical attack risks. Generation, distribution, signing, and recovery each need their own controls. Devices from different vendors and with different designs, paired with independently generated keys, can reduce the risk of a common-cause failure in a multisig policy. Multisig still requires someone to maintain the policy and backups.

---

## Choosing a Wallet Across the Key Lifecycle

Start with the assets you hold, the device failures you can tolerate, and the conditions under which you would need to recover. Most people who self-custody can start by checking seed generation, distribution channels, the signing implementation, and recovery procedures.

| Threat | Key controls | How to verify |
|---|---|---|
| Key exposure through signing | Correct nonce generation, device app updates, and less address reuse | Check conformance tests and security advisories. If you used an at-risk signer, update and migrate according to the vendor's guidance |
| Insufficient seed entropy | Auditable seed generation and a hardware random source | Check independent audits and reproducible builds. Test recovery before putting the device into use |
| Distribution chain tampering | Trusted purchase channels, device authenticity checks, and signed firmware | Buy from an official store or a verified channel. Check the packaging and the information on the device's screen |
| Device loss, physical theft, or coercion | Secure element, passphrase, or 2-of-3 multisig | Set up devices and backups based on your threat model. Keep them in separate locations and verify the threshold |
| Inheritance or recovery failure | Backups, supported Shamir secret sharing, or a multisig recovery process | Rehearse recovery and record the information required for the account or multisig policy to reduce the risk of losing a single backup |

1. **Check entropy sources.** Review randomness sources, test vectors, and the scope of audits. Rehearse recovery with a new device before using it for the first time, then commit larger amounts.
2. **Check signing.** See whether the vendor provides verification results for BIP-340 conformance and fault protection. Limit address reuse and follow security advisories covering the app versions you use.
3. **Check distribution.** Buy directly or use a verifiable authorized channel. Use official tools to verify the device and firmware. Confirm receiving addresses on the device screen. If the device is already activated or comes with a preset recovery phrase, stop using it and contact the vendor.
4. **Check recovery.** Based on how much you custody, assess 2-of-3 multisig, supported Shamir backups, or keeping backups in separate locations. Rehearse scenarios involving device loss, damage, and inheritance.

**Test recovery for combined setups.** People familiar with multisig operations can build a 2-of-3 setup with independently designed devices from at least two vendors. Store devices and backups separately and test the recovery path if a single location is lost. For Bitcoin-only devices, compare Coldcard, Passport, Jade, and BitBox. For multichain support, look at Ledger, Trezor, and Keystone. For offline QR signing, look at Keystone or NGRAVE. For mobile NFC use, consider Tangem. For inheritance, assess Bitkey or multisig. Suitability depends on the assets supported, device compatibility, and who will perform recovery.

**Institutional buyers should check what they can verify.** Contracts can specify an SBOM, signed firmware, reproducible builds, disclosure deadlines, past incident records, and the scope of insurance coverage. Assess the secure element's rating separately from the SDK code, distribution channels, and disclosure speed.

For this incident, follow the steps that apply to your device, apps, and assets.

- **Bitcoin devices that support the update.** Use the official Ledger Wallet to update the Bitcoin app to 2.6.0 or a newer supported version. Update Ledger OS first if the device requires it. Then migrate according to the advisory. For Taproot accounts that have only received funds, update before making the first spend.
- **Migration destination.** Prefer a wallet with a new recovery phrase generated on an updated device. If you cannot use a new seed yet, follow the advisory and move funds to another unaffected account you own or to a `bc1q` account you own. Follow the official `bc1q` process for the original Nano S and retire the old Taproot account after migrating. Users of the other seven affected apps should update Ledger OS for their model and reinstall the apps. Those whose advisories call for migration should move funds to a new account created after the update.
- **Ordinals and Runes.** Use a compatible wallet to move these assets to an address created from a new recovery phrase before handling ordinary BTC. This helps avoid accidentally transferring or losing inscriptions and runes.
- **Verify sources.** Get updates from the official Ledger Wallet and support pages. Verify the destination address on the hardware screen. Use your recovery phrase only in a trusted device's recovery process and never submit it in response to a direct message, a website, or someone claiming to be support.
- **Verify after migration.** Check the receiving address, amount, and on-chain confirmations. Keep transaction records and follow Ledger's technical report and updates to the on-chain researchers' figures.

[Ledger security advisory](https://support.ledger.com/article/Ledger-security-update-Bitcoin-Taproot) · [Ledger update on other apps](https://x.com/Ledger/status/2131432810787283039) · [Ordinals migration background](https://cryptoslate.com/a-ledger-user-says-they-lost-150-bitcoin-ordinals-from-a-single-wallet/)

---

## Conclusion

**Responsibility for this incident lies with Ledger's device signing implementation.** The Taproot validation rules and the BIP-340 signature specification were unchanged. For affected users, nearly a month passed between the fix becoming available in November and the risk advisory in December. If the patch notes omit the risk from older signatures, users who only update may miss the migration step.

Use consistent wording for attribution, publish a fact sheet early, and have different groups verify it. Then disclose how the patch was classified, what was audited, and how migration is progressing. This makes product responsibility clear and lets users check when they need to act.

Coldcard, CryptoBilis, and the Ledger SDK each show why the stages of the key lifecycle need separate verification. Seeds, device provenance, signing, and recovery all help protect users' assets. When choosing a device, make each step something you can verify and rehearse so you know whether you can tolerate the failure of a single device or vendor.
