# Q-Day, Superintelligence, and the Cryptographic Transition

December 3, 2026. This industry report examines quantum computing, AI-driven cryptanalysis, post-quantum cryptography, national security, financial infrastructure, blockchains, and the businesses that could emerge from the transition.

## 01. Executive summary

On December 2, 2026, the U.S. Office of the National Cyber Director (ONCD), the National Security Agency (NSA), and the Cybersecurity and Infrastructure Security Agency (CISA) issued a joint statement. Eight technology companies, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle, subsequently backed faster migration to post-quantum cryptography (PQC).

The statements arrive at a potential turning point for cryptography. Two lines of research are moving at once, and both affect how long today's systems can remain in use.

- Progress in quantum computing is lowering the estimated physical cost of running cryptanalytic algorithms.
- AI is making it easier to explore new mathematical results, cryptanalytic algorithms, and optimizations for quantum computing.
- Together, these changes could make traditional estimates of a cryptosystem's useful life less reliable.
- Post-quantum algorithms also depend on mathematical hardness assumptions. Those assumptions remain subject to research.
- The internet, financial systems, blockchains, digital identity, government communications, and software supply chains face a migration that could take years.

As of December 3, 2026, public evidence does not establish a practical break of RSA-2048. The U.S. agencies said recent advances in AI had yet to pose an immediate, widespread threat to the cryptographic systems at issue. Migration needs to be underway well before those systems fail. [Joint statement from ONCD, NSA, and CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

## 02. The December 2026 cryptography disclosures

### 2.1 Timeline

| Date | Event | Evidence |
| --- | --- | --- |
| August 2024 | NIST publishes its first three post-quantum cryptography standards | Formal standards |
| May 2025 | Google research substantially lowers the quantum resource estimate for factoring RSA-2048 | Theoretical research |
| March 2026 | Google and collaborators release new resource estimates for elliptic-curve cryptanalysis | Theoretical research |
| November 16, 2026 | Anthropic privately shares results with selected outside cryptography experts | Advance security disclosure |
| Late November 2026 | A rumor circulates on social media that an AI lab broke RSA | Unverified |
| November 30, 2026 | Anthropic releases four lattice-cryptography papers | Theoretical research |
| December 1, 2026 | Cloudflare assesses deployed post-quantum cryptography as still secure against the newly published methods | Technical assessment |
| December 2, 2026 | ONCD, NSA, and CISA issue a joint statement | National-security policy |
| December 2–3, 2026 | Eight technology companies call for faster PQC migration | Industry coordination |

The timeline draws on U.S. government releases, Google Research, the Anthropic disclosures, Cloudflare, and Reuters.

### 2.2 Has RSA been broken?

| Claim | Assessment |
| --- | --- |
| AI can contribute to new mathematical and cryptanalytic discoveries | Supported by public research |
| A general-purpose classical computer has broken RSA-2048 in practice | No public evidence |
| A sufficiently large fault-tolerant quantum computer could break RSA | Supported by known mathematical results |
| NIST's post-quantum cryptography standards have failed | No supporting evidence |

Anthropic's recent papers examine structured lattices, including mathematical problems relevant to ML-KEM and ML-DSA. RSA relies on the difficulty of a different problem, integer factorization.

The new algorithm has an asymptotic advantage at very large parameter sizes. At the sizes used in deployed standards, its estimated cost remains far higher than that of preexisting methods. The results warrant monitoring the pace of cryptanalysis. They do not establish a practical break of RSA or standardized PQC. [CIRG's independent assessment](https://cirg.org/statements/1/)

## 03. What is Q-Day?

Q-Day, or Quantum Day, usually means the point when a quantum computer can break a widely used public-key cryptosystem within practical limits on time and resources. Such a machine is called a cryptographically relevant quantum computer, or CRQC.

National-security and financial infrastructure teams may need to plan for several stages of capability. A single date obscures the time between theoretical progress, a working system, and public confirmation.

### Five stages of Q-Day

| Stage | Description |
| --- | --- |
| Q0 — Theoretical breakthrough | An algorithm substantially reduces the complexity of cryptanalysis. Running it at the relevant scale remains out of reach. Theoretical advances of this kind have already occurred. |
| Q1 — Engineering feasibility | The resource needs of a large fault-tolerant quantum computer enter a range that engineers can plausibly meet. |
| Q2 — Undisclosed cryptanalytic capability | A government agency or a small number of laboratories acquire practical capabilities against high-value keys. The capability may remain private. |
| Q3 — Publicly verified Q-Day | An actual break of a mainstream cryptosystem is confirmed by independent researchers. |
| Q4 — Cryptanalysis at scale | Falling costs give more organizations access to the capability. Infrastructure still using vulnerable algorithms faces systemic risk. |

The stages form a proposed framework. They can overlap, and some capabilities may escape public observation. Q2 may be the most dangerous stage. An organization that gains the capability first could keep it secret to retain an intelligence advantage. Governments, financial institutions, and large cloud providers therefore need to plan for migration ahead of any public demonstration.

## 04. How quantum computing threatens modern cryptography

### 4.1 The mathematical foundations

Internet security depends on several types of cryptographic primitives. Each serves a particular purpose and relies on different assumptions.

| Algorithm | Foundation | Typical use |
| --- | --- | --- |
| RSA | Hardness of factoring large integers | Digital signatures and legacy key establishment |
| ECC / ECDSA | Elliptic-curve discrete logarithms | Blockchains and digital signatures |
| ECDH | Elliptic-curve discrete logarithms | TLS key agreement |
| Ed25519 | Elliptic-curve discrete logarithms | Solana and SSH |
| BLS | Hard problems on pairing-friendly curves | Ethereum consensus signatures |
| AES | Symmetric-cipher security | Data encryption |
| SHA-256 | Cryptographic hash security | Bitcoin and data integrity |
| KZG | Elliptic curves and bilinear pairings | Ethereum data availability |
| ML-KEM | Module-lattice problems | Post-quantum key encapsulation |
| ML-DSA | Module-lattice problems | Post-quantum digital signatures |

Conventional public-key cryptography depends on operations whose forward direction is easy to compute and whose reverse direction is infeasible at the intended security level. In the RSA example, **N = p × q**. Multiplying two large primes is straightforward. Finding them from the product alone can be prohibitively expensive. A new algorithm or a different model of computation can change that cost.

### 4.2 Shor's algorithm and the public-key threat

In 1994 Peter Shor described a quantum algorithm for integer factorization and discrete logarithms that runs in polynomial time in an idealized quantum computing model. A sufficiently powerful fault-tolerant quantum computer could therefore threaten:

- RSA, Diffie–Hellman, and ECDH.
- ECDSA, Ed25519, and Schnorr signatures.
- BLS signatures and other systems relying on the corresponding discrete-logarithm problem.
- KZG commitments and several zero-knowledge proof systems built on elliptic curves.

### Classical and quantum complexity

Shor's result changes how computational cost grows as the problem size increases. The best known general-purpose classical algorithms for RSA factorization have subexponential complexity. The comparison concerns complexity growth, not measured running times. Increasing key sizes can raise the cost of an attack on RSA or ECC, but the underlying mathematical exposure remains.

### 4.3 Grover's algorithm and the effect on symmetric cryptography

Grover's algorithm gives a quadratic speedup for unstructured search in an ideal quantum query model. The cost changes from **O(N)** to **O(√N)**.

| Search problem | Classical exhaustive search | Ideal quantum queries |
| --- | ---: | ---: |
| AES-128 key search | 2¹²⁸ | 2⁶⁴ |
| AES-256 key search | 2²⁵⁶ | 2¹²⁸ |
| SHA-256 preimage search | 2²⁵⁶ | 2¹²⁸ |
| SHA-512 preimage search | 2⁵¹² | 2²⁵⁶ |

The table counts idealized queries. Real running times depend on circuit design, error correction, and parallelism. Hash collisions are a separate problem. RSA and ECC face a challenge to their mathematical foundations, while AES-256 and SHA-256 retain substantial margins under these models. For Bitcoin, securing signatures that authorize spending is more urgent than changing SHA-256.

## 05. How far away is Q-Day?

### 5.1 Falling quantum resource estimates for RSA-2048

In 2025 Craig Gidney of Google Research published “How to factor 2048 bit RSA integers with less than a million noisy qubits.” The study estimated that an architecture with fewer than one million physical qubits could factor a 2,048-bit RSA integer in under a week. The earlier estimate was about 20 million physical qubits. [Gidney's 2025 paper](https://arxiv.org/abs/2505.15917)

### Changes in the RSA-2048 resource estimates

| Study | Physical qubits | Estimated runtime |
| --- | ---: | --- |
| 2019 study | About 20,000,000 | About 8 hours |
| 2025 study | About 900,000 in the original chart, below 1,000,000 in the paper's headline estimate | Under one week |

On those illustrative figures, estimated physical qubit requirements fell by about **95%**, a reduction by a factor of **more than 20**. The runtime assumptions differ, so the estimates cannot be read as a like-for-like change in cost or speed. Both model hardware capabilities. Improvements in approximate residue arithmetic, error-correcting codes, magic-state preparation, and circuit resource allocation contributed to the lower qubit count. Advances in algorithms and error correction can bring forward the engineering threshold even if hardware develops at its expected pace.

### 5.2 A potentially lower resource threshold for ECC

On March 30, 2026, Google Quantum AI and collaborators published “Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities: Resource Estimates and Mitigations.” Under specified superconducting architectures and error-rate assumptions, the researchers estimated that the 256-bit elliptic-curve discrete-logarithm problem could be solved in minutes on a system with fewer than 500,000 physical qubits. [Google Quantum AI and collaborators](https://arxiv.org/abs/2603.28846)

| Problem | Study | Estimated physical qubits | Estimated runtime |
| --- | --- | ---: | --- |
| RSA-2048 | 2025 | Fewer than 1 million | Under one week |
| 256-bit ECC | 2026 | Fewer than 500,000 | Minutes |

These are models of different circuits under different engineering assumptions. A simple ratio would conceal those differences. The results warrant attention from blockchains such as Bitcoin and Ethereum, whose elliptic-curve signatures also depend on problems that a sufficiently capable quantum computer could solve.

## 06. What quantum hardware can demonstrate

Physical qubit count alone says little about useful fault-tolerant capacity. A device with many noisy qubits may still be unable to sustain the computation needed for billions of logical operations.

### From physical qubits to cryptanalytic capability

Look for growth in logical qubits and reductions in logical error rates. Other indicators include two-qubit gate fidelity, throughput for fault-tolerant non-Clifford gates, achievable circuit depth, error-correction cycle time, system connectivity, and production cost at scale.

### 6.1 Six hardware approaches

| Approach | Representative organizations | Strengths | Constraints |
| --- | --- | --- | --- |
| Superconducting | Google, IBM, Rigetti | Fast gates and an established engineering ecosystem | Cryogenics, wiring, scaling, and error correction |
| Trapped ions | IonQ, Quantinuum | High fidelity and flexible connectivity | Gate speed and scaling across modules |
| Neutral atoms | QuEra, Atom Computing, Pasqal | Large arrays and reconfigurable connections | Gate fidelity and atom loss |
| Photonics | PsiQuantum, Xanadu | Potential for photonic networking and manufacturing at scale | Photon loss and error-correction overhead |
| Silicon spin | Diraq, Intel | Potential compatibility with semiconductor manufacturing | Device uniformity and system control |
| Topological | Microsoft | Potential protection at the hardware level | Validation of the underlying physics and engineering |

### 6.2 Companies to track

**Google Quantum AI.** Willow, announced in 2024, has 105 physical qubits and demonstrated quantum error correction below the surface-code threshold. Google's research teams have also continued to reduce theoretical quantum resource estimates for RSA and ECC.

**IBM Quantum.** IBM reiterated its Starling roadmap in November 2026. Its target for 2029 is a fault-tolerant system capable of 100 million quantum operations on 200 logical qubits. These are engineering goals. [IBM's Starling roadmap](https://www.ibm.com/quantum/blog/path-to-ibm-quantum-starling)

**Quantinuum and IonQ.** The trapped-ion companies are worth tracking for high-fidelity operation, logical encoding, and interconnects between quantum systems, as well as qubit counts.

**QuEra and Atom Computing.** Neutral-atom approaches could scale to large arrays. Research has demonstrated circuits with dozens of logical qubits, while the scale of fault-tolerant computing relevant to cryptanalysis is still considerably greater.

**PsiQuantum and Microsoft.** The two companies explore photonic and topological approaches, respectively. Both are participants in DARPA's quantum benchmarking efforts.

In October 2026 DARPA advanced its Quantum Benchmarking Initiative (QBI), designed to assess whether competing approaches can reach economically useful industrial-scale quantum computing by 2033. Atom Computing, Diraq, IBM, and IonQ advanced to final-stage assessment. A system demonstrating utility for an industrial workload would need further evidence of cryptographic relevance. [DARPA's Quantum Benchmarking Initiative](https://www.darpa.mil/research/programs/quantum-benchmarking-initiative)

## 07. Why AI and quantum research converged in 2026

Cryptographic lifetime estimates have usually depended on two relatively independent variables, growth in classical computing power and engineering progress in quantum computing. The capacity of machine intelligence to discover new algorithms is becoming a third variable.

### 7.1 AI as a contributor to mathematics and cryptography

| Date | Organization | Reported result |
| --- | --- | --- |
| July 2026 | Anthropic | New cryptanalysis of HAWK signatures and reduced-round AES |
| August 2026 | OpenAI | Ten reported advances in mathematics and theoretical computer science |
| October 2026 | OpenAI | A reported refutation of the Exponential Time Hypothesis (ETH) and Lean formal verification |
| November 2026 | Anthropic | New quantum algorithms and mathematical proofs for structured-lattice problems |

Anthropic reported that the HAWK and reduced-round AES research each cost about **$100,000** in model API usage. The results did not invalidate mainstream production algorithms. They show that compute budgets and automated experiments can already support some cryptanalytic research. [Anthropic formal mathematics repository](https://github.com/anthropics/formal-math) · [OpenAI mathematical research](https://github.com/openai/math)

A research cycle could bring together mathematical discovery, formal verification, algorithm optimization, and experimental feedback. If models become more capable at each stage, finding the next result could become less expensive. Tasks that once kept several researchers occupied for years may be shared by humans and large systems of AI agents. These examples give no basis for concluding that models have achieved recursive self-improvement (RSI) or can solve arbitrary hardness problems.

### 7.2 What Anthropic's lattice results show

CIRG's November 30, 2026 independent assessment discusses results on some Module-LWE and Ring-LWE problems. For a particular problem family with fixed module rank and growing ring dimension, the new algorithm has quasi-polynomial asymptotic complexity, `T(n) = n^{O(log n)}`, equivalently `T(n) = 2^{O((log n)^2)}`. The result shows that the added algebraic structure of these lattices can be useful to a quantum algorithm.

- At the NIST parameter sizes used in practice, the new method costs far more than previously known attacks.
- CIRG notes that even 2¹⁰⁰⁰ quantum operations would be far below the estimated cost of the method against the smallest standardized parameters.
- Other results strengthen parts of the theoretical case for unstructured lattices.
- CIRG recommends continuing to deploy NIST's ML-KEM and ML-DSA.
- Deployments should support algorithm diversity and timely replacement.

The results refine understanding of the long-term security assumptions. Current deployments of the standardized schemes retain their assessed security against this method. [CIRG's independent assessment](https://cirg.org/statements/1/)

### 7.3 Three paths to a cryptographic crisis

| Path | Mechanism | Does it require quantum computing? |
| --- | --- | --- |
| Q-Day | Quantum algorithms such as Shor's become feasible to run at the necessary scale | Yes |
| AI Cryptanalysis Day | AI discovers a practical classical cryptanalytic algorithm | Not necessarily |
| AI–Quantum Day | AI improves quantum algorithms, error correction, or hardware design | Fully or in part |

An efficient classical method for factorization, discrete logarithms, or another central hardness problem could force a transition before anyone builds a large fault-tolerant quantum computer. There is currently no public evidence that this has happened. The possibility gives security teams a reason to follow mathematical and algorithmic discoveries as well as advances in quantum hardware.

## 08. Q-Day scenarios for 2027–2040

The *Quantum Threat Timeline Report 2025*, published in 2026 by the Global Risk Institute and evolutionQ, surveyed 26 quantum computing experts.

### Expert assessment of a CRQC emerging

| Horizon | Range of expert estimates |
| --- | ---: |
| Within 10 years | 28%–49% |
| Within 15 years | 51%–70% |

The ranges summarize expert judgment. They lack calibration against a historical frequency of CRQC emergence. [Quantum Threat Timeline Report 2025](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/)

Hardware progress, resource estimates for cryptanalysis, engineering roadmaps, and AI's research capabilities suggest several scenarios.

| Window | Scenario | What would drive it |
| --- | --- | --- |
| 2027–2029 | Extreme acceleration | A breakthrough in AI-assisted algorithms, error correction, or quantum hardware |
| 2030–2035 | Priority observation window | Sustained scaling of fault-tolerant quantum computing |
| 2036–2040 | Longer engineering horizon | Large systems gradually reach the scale needed for cryptanalysis |
| After 2040 | Delayed development | Persistent constraints in manufacturing, error correction, interconnects, or economic cost |

These are research scenarios without statistical confidence bounds. The year 2029 merits attention because several institutions have set engineering or migration milestones around it.

### Global quantum-security milestones

| Institution or scope | Milestone |
| --- | --- |
| U.S. national security systems | Relevant newly deployed commercial systems should support specified quantum-resistant capabilities. |
| U.K. National Cyber Security Centre | Complete cryptographic asset discovery, risk assessments, and initial migration planning. |
| Google, Cloudflare, Ethereum, and IBM | The first three have announced post-quantum migration milestones. IBM plans to deliver its Starling fault-tolerant quantum system. |
| High-value U.S. federal systems | Target for migration to post-quantum key establishment. |
| United States and United Kingdom | Targets for post-quantum signatures on relevant high-value U.S. systems and migration of priority U.K. assets. |
| DARPA | Target year for assessing the feasibility of utility-scale quantum computing. |
| United States and United Kingdom | Targets for broad completion of post-quantum migration. |

The milestones cover policy deadlines, engineering assessments, and company targets. Their scopes differ from one another and from the scenario dates for Q-Day.

## 09. Why migration needs to begin now

Mosca's inequality compares the lifetime of sensitive data and the time needed to migrate with the time remaining before a cryptosystem could be broken.

| Variable | Meaning |
| --- | --- |
| X | How long the data must remain confidential |
| Y | Time needed to migrate the cryptography |
| Z | Estimated time before the current cryptography could be broken |

When **X + Y > Z**, the combined confidentiality and migration horizon exceeds the remaining security horizon. On that assumption, an organization already has quantum risk to manage.

### Q-Day planning example

| Input or result | Value |
| --- | ---: |
| Baseline year | 2026 |
| Required confidentiality period, X | 10 years |
| Migration lead time, Y | 5 years |
| Assumed time until Q-Day, Z | 9 years |
| Risk gap, X + Y − Z | 6 years |
| Latest theoretical start year, 2026 + Z − X − Y | 2020 |

An assumed Q-Day in 2035 gives a theoretical migration start in 2020 under these inputs. The planning window has already opened in this scenario. The arithmetic answers a deterministic planning question. A different assumption about Q-Day yields a different result.

### 9.1 Harvest now, decrypt later

Sensitive ciphertext can be collected before quantum computers attain useful cryptanalytic capabilities. An adversary could retain encrypted military communications, medical records, corporate research, or financial transaction data from 2026 and attempt to read it with new capabilities in 2035.

Historical communications that used a public-key exchange later found vulnerable could remain at risk. Completing a migration in 2030 would protect future communications, but could not retroactively protect earlier material already retained by an adversary. Organizations responsible for data that must remain confidential for years need to account for that exposure now.

## 10. Post-quantum cryptography

Post-quantum algorithms are designed to run on ordinary processors, including servers, phones, and embedded devices, and to resist known classical and quantum attacks.

### 10.1 Major post-quantum algorithms

| Algorithm | Original name | Foundation | Use | Standardization |
| --- | --- | --- | --- | --- |
| ML-KEM | Kyber | Module lattices | Key encapsulation | FIPS 203 |
| ML-DSA | Dilithium | Module lattices | Digital signatures | FIPS 204 |
| SLH-DSA | SPHINCS+ | Hash functions | Digital signatures | FIPS 205 |
| FN-DSA | Falcon | NTRU lattices | Compact digital signatures | Standardization in progress |
| HQC | HQC | Error-correcting codes | Key encapsulation | Standardization in progress |
| LMS / XMSS | — | Hash functions | Stateful digital signatures | Existing standards |

The standardized parameter choices are intended to withstand known efficient classical and quantum attacks. Future algorithms can change that assessment. [NIST's PQC project](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography)

### 10.2 The size of keys and signatures

### Traditional and post-quantum signature sizes

| Algorithm | Signature size |
| --- | ---: |
| Ed25519 | 64 B |
| RSA-2048 | 256 B |
| ML-DSA-65 | 3,309 B |
| SLH-DSA-128s | 7,856 B |
| SLH-DSA-128f | 17,088 B |

The algorithms serve different purposes and vary in security level and performance. An ML-DSA-65 signature is approximately **51.7 times** the size of an Ed25519 signature. For a typical server the extra bytes add networking, computation, and storage costs. On a high-throughput blockchain, they also affect throughput, block size, gas, propagation between nodes, and consensus efficiency. [IETF RFC 9958](https://www.rfc-editor.org/rfc/rfc9958.html) · [NIST PQC standards](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography)

Assume a blockchain sustains **10,000 transactions per second**, with one signature per transaction, over 365 days. Sizes below use decimal units.

| Measure | Ed25519 | ML-DSA-65 |
| --- | ---: | ---: |
| Single signature | 64 B | 3,309 B |
| Signature data per second | 0.64 MB | 33.09 MB |
| Signature data per day | 55.3 GB | 2.86 TB |
| Signature data per year | 20.2 TB | 1.04 PB |

The calculation counts raw signatures only. Instructions, account data, redundant network traffic, compression, archival policy, and signature aggregation would change total storage or network load. These costs help explain the interest in Falcon, hash-based signatures, recursive proof aggregation, and new approaches to account abstraction.

### 10.3 Cryptographic agility

Security architecture needs to allow further changes after the first transition, including after a move from legacy RSA key establishment to ML-KEM. A common cryptographic service layer can separate business logic from the choice of algorithm, so teams can migrate without rewriting every application.

An agile design inventories cryptographic assets and abstracts the algorithms in use. It tracks key versions and allows hybrid modes, algorithm retirement, automatic rotation, and emergency migration. For example, a TLS hybrid can combine X25519 and ML-KEM key establishment. With an appropriate combiner and the relevant protocol assumptions satisfied, compromise of just one component does not expose the combined secret.

The point of cryptographic agility is to make a safe, prompt replacement possible when an algorithm's security changes.

## 11. What Q-Day means for Bitcoin, Ethereum, Solana, and Web3

In conventional finance, central institutions can rotate keys, restore account access, freeze transactions, and upgrade systems. For blockchains, cryptography also defines who controls assets and how the network reaches consensus. If a signature scheme fails, the protocol may be unable to tell a forged but valid signature from one made by the owner.

### 11.1 Risks across major blockchain systems

| Ecosystem | Main cryptographic dependencies | Quantum exposure | Migration constraint |
| --- | --- | --- | --- |
| Bitcoin | ECDSA, Schnorr | Control of UTXOs | Dormant assets and protocol consensus |
| Ethereum | ECDSA, BLS, KZG | Accounts, validators, data commitments | Migration at multiple layers |
| Solana | Ed25519 | User accounts, transactions, validator signatures | Larger signatures at high throughput |
| BNB Chain | ECDSA and related primitives | EVM accounts and consensus | Ecosystem compatibility |
| Sui / Aptos | Ed25519, ECDSA, and related primitives | Account authentication and validator signatures | Transition across several authentication systems |
| ZK rollups | SNARKs, KZG, and related primitives | Soundness of proofs and assets held on bridges | Redesign of the proof system |
| Cross-chain bridges | MPC, BLS, ECDSA, and related primitives | Authorization of cross-chain assets | Coordinated upgrades across chains |
| Stablecoins | Underlying chain signatures and issuer keys | Issuance, redemption, and control of assets | Coordination between each issuer and the underlying chain |

The matrix maps dependencies and potential failure modes. It describes prospective risks assuming a capable quantum computer.

### 11.2 Bitcoin and dormant assets

Exposed elliptic-curve public keys are a more urgent concern for Bitcoin than SHA-256. Exposure varies by output type and spending history.

- P2PK includes the public key directly.
- P2PKH and P2WPKH usually reveal it at the first spend.
- P2TR exposes its output public key directly.
- Address reuse can leave unspent outputs associated with a public key that has already been revealed.

The Bitcoin community has proposed migration options. BIP-360, Pay-to-Merkle-Root (P2MR), aims to reduce dependence on a vulnerable public-key path. BIP-361, Post Quantum Migration and Legacy Signature Sunset, considers migration to post-quantum signatures and the phaseout of old signature types. Both remain proposals. [Bitcoin Improvement Proposals](https://github.com/bitcoin/bips)

A separate governance problem is how to treat millions of previously issued bitcoins if they remain unmigrated. Keeping legacy signatures available could leave such assets vulnerable. Freezing old outputs could undermine expectations of immutability and ownership. An asset recovery option would require a new way to establish a legitimate claim. The choice touches cryptography, economics, political philosophy, and decentralized governance.

### 11.3 Ethereum has four layers to consider

The Ethereum Foundation has formed a dedicated post-quantum research team. The roadmap targets quantum security for execution, consensus, and data availability by the end of 2029. Work on proof infrastructure supports the broader transition. [Post-Quantum Ethereum](https://pq.ethereum.org/)

### Ethereum's post-quantum migration architecture

| Layer | Change under study | Candidate approach |
| --- | --- | --- |
| Execution | ECDSA to replaceable post-quantum account signatures | Native account abstraction |
| Consensus | BLS to post-quantum validator signatures | leanXMSS and proof aggregation research |
| Data availability | KZG to post-quantum data commitments | Hash commitments and related research |
| Proof infrastructure | Quantum-vulnerable proof primitives to post-quantum proofs | STARKs, hash-based methods, and other proof systems |

Account abstraction can support gas payment, social recovery, and smart-wallet features. Its longer-term value may be the ability to change how the account authorizes a transfer without permanently tying ownership to one signature scheme. A future account could support ECDSA, ML-DSA, Falcon, hash-based signatures, multisignature policies, and schemes still to be designed. That would bring cryptographic agility to the account layer.

### 11.4 Solana's performance trade-offs

On April 27, 2026, the Solana Foundation reported progress on quantum readiness. Anza and Firedancer independently identified Falcon as a post-quantum signature scheme worth pursuing, and both teams developed initial implementations. [Solana quantum readiness](https://solana.com/news/quantum-readiness)

Solana's high throughput, low latency, and low transaction costs make signature size particularly important. A transition would need to address transaction formats, verification costs, account-address compatibility, GPU and SIMD acceleration, migration of historical accounts, and validator identity. Early implementations establish a basis for research. Network migration still requires coordinated changes to wallets, clients, runtimes, and consensus.

### 11.5 Could quantum computing destroy crypto?

Blockchains can continue to operate if they complete their migrations. Quantum computing could force deep changes in protocols and asset ownership, especially if practical cryptanalysis arrives before networks can upgrade and move legacy assets.

Quantum readiness may become a point of comparison alongside transactions per second, total value locked, decentralization, revenue, and developer activity.

| Criterion | What it asks |
| --- | --- |
| PQ signature support | Does the network support post-quantum signatures? |
| Signature agility | Can it replace signature algorithms? |
| Legacy migration | Can historical accounts and assets be migrated? |
| Consensus security | Do consensus signatures offer post-quantum security? |
| ZK security | Which proof systems depend on quantum-vulnerable primitives? |
| Bridge security | How are cross-chain communications and asset authorizations protected? |
| Emergency governance | Can governance respond to an emergency cryptographic transition? |

## 12. Quantum-security business opportunities for 2026–2035

Quantum computing and post-quantum security are related markets with different economics. Building a quantum computer requires substantial capital and long research cycles. Post-quantum security can use existing computing infrastructure. Government policy, financial-sector risk, and corporate compliance can create demand before a CRQC exists.

### Layers of the quantum economy

| Layer | Products and applications |
| --- | --- |
| L6 · Industry applications | Finance, pharmaceuticals, energy, materials, and defense |
| L5 · Quantum security | PQC, cryptographic migration, digital identity, and quantum-safe wallets |
| L4 · Quantum cloud and software | Cloud access, compilers, development frameworks, and algorithm platforms |
| L3 · Quantum intelligence | AI-assisted mathematics, algorithm discovery, and automated quantum compilation |
| L2 · Error correction and control | Error correction, decoders, cryogenic control, and interconnects |
| L1 · Quantum hardware | Superconducting, trapped-ion, photonic, neutral-atom, and silicon-spin systems |

### 12.1 Eight product opportunities

| Product | Likely customers | Business model | Technical barrier |
| --- | --- | --- | --- |
| Cryptographic asset discovery | Financial institutions, government, and large enterprises | SaaS and enterprise licenses | Medium-high |
| PQC migration platform | Banks and cloud providers | SaaS and migration services | High |
| Quantum security agent | Corporate R&D and security teams | Usage-based billing or subscriptions | Medium-high |
| Post-quantum KMS / HSM | Financial institutions and custodians | Infrastructure fees | High |
| Quantum-safe wallet SDK | Wallets, exchanges, and public chains | SDK, API, and licensing fees | Medium-high |
| Blockchain post-quantum security layer | L1s, L2s, and cross-chain protocols | Enterprise services and protocol fees | High |
| PQC audit and certification | Financial institutions, Web3, and security vendors | Audits and continuous monitoring | Medium-high |
| AI cryptography research platform | Laboratories, governments, and security organizations | Compute and research licenses | Very high |

For capital efficiency and confidence in demand, I would focus on enterprise cryptographic inventory and migration, post-quantum blockchain accounts and signatures, and AI-assisted security research and monitoring. Each can test customer demand before Q-Day.

### 12.2 A Quantum Security OS

An enterprise or Web3 platform could combine AI agents with tooling for cryptographic migration and manage the full lifecycle of its cryptographic assets.

### Quantum Security OS product architecture

The proposed **Quantum Security Dashboard** illustrates how a migration team might track its work.

| Dashboard metric | Illustrative value |
| --- | ---: |
| Cryptographic assets | 1,284 |
| Assets awaiting migration | 386 |
| Migration coverage | 69.9% |
| TLS / API gateway migration | 92% |
| KMS / HSM migration | 76% |
| Application signature migration | 58% |
| Blockchain account migration | 24% |

| Proposed agent | Role |
| --- | --- |
| Discovery Agent | Identify cryptographic dependencies and assets |
| Risk Agent | Assess risk and calculate lifecycle horizons |
| Migration Agent | Produce migration plans, code, and tests |
| Verification Agent | Check algorithms and compatibility |
| Compliance Agent | Produce policy and compliance reports |
| Research Agent | Track published cryptanalysis findings |

The figures are simulated for the product concept. In September 2026, Cloudflare described using its AI-assisted CryptoLabe tool to find cryptographic dependencies in code, understand their purpose, and plan post-quantum migration. Work of that kind points to an existing engineering need. Ongoing cryptographic lifecycle management could give a business more room to grow than one-time migration projects.

## 13. A framework for monitoring Q-Day

A Q-Day Intelligence Index could complement news coverage with indicators that teams can track over time.

| Research area | Suggested weight | What to track |
| --- | ---: | --- |
| Quantum hardware | 20% | Physical qubits, gate fidelity, and manufacturing at scale |
| Quantum error correction | 20% | Logical error rates, fault-tolerant gate counts, and error-correction efficiency |
| Cryptanalytic algorithms | 20% | Resource estimates for RSA and ECC and the complexity of new algorithms |
| AI mathematical capabilities | 20% | Original algorithms, formal proofs, and cryptanalytic research |
| Government and regulation | 10% | National migration deadlines, procurement standards, and advisories |
| Industry migration | 10% | Migration progress across cloud providers, financial institutions, and public chains |

The proposed weights have not been statistically calibrated. A doubling of physical qubit count alone gives little basis for changing a Q-Day estimate. More informative signals include:

- Sustained declines in full fault-tolerant resource estimates for RSA-2048 and ECC.
- Stable, universal fault-tolerant computation at a substantial logical-qubit scale.
- Engineering progress toward billions of logical operations.
- AI-assisted discovery of cryptanalytic results relevant to deployed parameters.
- Several governments shortening their post-quantum migration deadlines.
- Cloud providers, certificate authorities, financial institutions, and major public chains accelerating their migrations.

The indicators need to corroborate each other. Marketing announcements, precautions in policy, and demonstrated cryptanalytic capability provide different kinds of evidence.

## 14. How digital trust could change in 2030–2040

Progress in AI learning, automated mathematics, and quantum computing could change how software establishes trust. For roughly three decades digital trust has relied on relatively stable hardness assumptions. Systems may increasingly depend on repeated checks, several independent assumptions, the ability to replace algorithms, and governance that can respond quickly.

| Established approach | Possible direction in the AI and post-quantum era |
| --- | --- |
| Fixed cryptographic algorithms | Replaceable cryptographic algorithms |
| Long reliance on one mathematical assumption | Several independent mathematical assumptions |
| Cryptographic research done by people | Research shared between people and AI |
| Periodic security audits | Continuous automated evaluation |
| Static key management | Active management of the key lifecycle |
| Fixed account signature methods | Programmable account authentication |
| Reactive vulnerability response | Proactive monitoring of cryptographic risk |

Security would require maintaining systems that can absorb new findings over time. That could increase the strategic value of frontier AI developers such as OpenAI, Anthropic, and Google. Their research could contribute to mathematical discovery, quantum algorithm optimization, automated science, and critical security technology alongside their existing token and service revenue.

The current results offer limited evidence about reproducible solutions to arbitrary difficult mathematical problems. Long-term value will depend on research reliability, independent verification, actual computing cost, and how reliably discoveries become useful tools.

## 15. Research sources and tracking

| Institution or project | Reference |
| --- | --- |
| NIST post-quantum standards | [Post-Quantum Cryptography](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography) |
| NSA December 2026 joint statement | [Joint statement from ONCD, NSA, and CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/) |
| CIRG independent review | [Initial Assessment of Anthropic's Findings](https://cirg.org/statements/1/) |
| Anthropic mathematics research | [Formal Mathematics](https://github.com/anthropics/formal-math) |
| OpenAI mathematics research | [OpenAI Math](https://github.com/openai/math) |
| Google RSA-2048 resource estimates | [arXiv:2505.15917](https://arxiv.org/abs/2505.15917) |
| Google ECC quantum-security research | [arXiv:2603.28846](https://arxiv.org/abs/2603.28846) |
| IBM fault-tolerant roadmap | [Path to Starling](https://www.ibm.com/quantum/blog/path-to-ibm-quantum-starling) |
| DARPA benchmarking program | [Quantum Benchmarking Initiative](https://www.darpa.mil/research/programs/quantum-benchmarking-initiative) |
| Global Risk Institute | [Quantum Threat Timeline Report](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/) |
| Cloudflare post-quantum roadmap | [Post-Quantum Roadmap](https://blog.cloudflare.com/post-quantum-roadmap) |
| Ethereum post-quantum research | [Post-Quantum Ethereum](https://pq.ethereum.org/) |
| Bitcoin migration proposals | [Bitcoin BIPs](https://github.com/bitcoin/bips) |
| Solana quantum-security research | [Solana Quantum Readiness](https://solana.com/news/quantum-readiness) |

This report uses public research, government statements, and company roadmaps available through December 3, 2026. Media reports corroborated the eight-company statement. Full versions hosted by OpenAI and Anthropic were unavailable to the author. Public sources also provide limited insight into undisclosed state-level cryptanalytic capability. The time windows and business opportunities are scenarios.

## 16. Conclusion

The December 2026 disclosures may mark the beginning of a period of AI-driven competition in cryptography. The immediate concern is how quickly accepted security assumptions could change. Public evidence still leaves an actual break of RSA-2048 unestablished.

From 2026 to 2035, I would track three developments.

1. The ability to build and operate useful fault-tolerant quantum computers.
2. The rate at which AI accelerates mathematical and algorithmic discovery.
3. The pace of post-quantum migration across digital infrastructure.

If quantum computing and AI advance faster than migration, vulnerable systems could face systemic risks. Early preparation, diverse cryptography, and the ability to change algorithms could make Q-Day part of an orderly infrastructure upgrade.

Post-quantum security could be one of the more durable sources of demand in security over the next decade. Whether quantum computers mature by 2030 remains uncertain. Governments and businesses have already begun to migrate. The opportunity may be to build cryptographic infrastructure that can keep changing while supporting billions of digital identities, trillions of dollars in assets, and the global internet.

*Weekly tracking of quantum computing, Q-Day, AI cryptanalysis, and post-quantum migration across Web3.*
