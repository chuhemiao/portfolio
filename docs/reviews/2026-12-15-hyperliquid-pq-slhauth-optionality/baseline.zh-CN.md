# Hyperliquid 抗量子签名 - “可选性”能成为合规优势吗

## TL;DR

先把事实摆正：这不是 Hyperliquid 官方推文，而是 Hyperliquid 验证者 jan.hl（@janklimo）在 12 月 12 日拆解节点软件后发现的可选字段 `slhAuth`。官方 12 月 4 日的口径仍是“抗量子迁移是最高优先级，技术提案要到 2027 年 Q1”。

技术上它是真的：`slhAuth` 携带的签名 **7,856 字节**、公钥 **32 字节**，参数与 SLH-DSA-128s 完全吻合，体积约为普通 ECDSA 签名的 **120 倍**；按参考实现约 **0.2 秒/签名** 计算，即便每批 20 笔订单一签，单个签名器也只能覆盖约 **100 笔/秒**。这就是为什么它只能被限定在提现、转账、agent 授权这类低频高价值动作上。

但合规上它还不成立：没有账户级强制、没有官方文档与 SDK、没有审计、没有托管 HSM/MPC 支持、没有迁移方案。托管方今天托管 HYPE 并不需要它。

**结论：这是一张低成本的“技术期权”，不是一张已生效的“合规保单”。** 作为 RFP 叙事有加分，作为控制矩阵是零分；只有把“可选”升级为“高价值动作必须”，并接入托管密钥体系，它才会变成真正的合规优势。

---

## 事实边界：官方没“展示”，验证者先发现

先把时间线摆清楚，因为这决定了它到底是“产品发布”还是“代码预埋”。

| 时间（UTC） | 来源 | 关键信息 | 性质 |
|---|---|---|---|
| 12-04 07:45 | Hyperliquid 官方 X | 抗量子迁移列为最高优先级；技术提案 Q1 2027；之后 testnet/mainnet；未指定签名方案 | 官方路线图 |
| 12-08 | 协议数据 | 当周协议收入 3,280 万美元，创历史新高 | 基本面背景 |
| 12-12 18:58 | 验证者 @janklimo | 节点软件出现可选字段 `slhAuth`；s=7,856 B，p=32 B；匹配 SLH-DSA-128s | 第三方拆解 |
| 截至 12-15 | 官方文档与 SDK | Exchange API 文档、官方 Python SDK 签名模块均无 `slhAuth` | 尚未产品化 |

官方推文本身相当克制：没有说“已经抗量子”，没有点名签名方案，没有给 testnet/mainnet 日期，还附了防诈骗提醒。[Hyperliquid 官方](https://x.com/HyperliquidX/status/2128757622732197970) 真正把技术细节“展示”出来的是验证者。[@janklimo](https://x.com/janklimo/status/2131826157574295601) 这个区别很重要——官方在管理预期，社区在放大预期。所以“姿态性宣传”这个批评对官方不太成立，官方甚至有点过度克制；但“合规优势”这个说法同样不成立，因为代码预埋不等于控制项。

`slhAuth` 的结构也说明它更像预埋而非上线：一个可选字段、7,856 字节的签名 `s`、32 字节的 `p`（他判断为公钥），尺寸与 NIST FIPS 205 的 SLH-DSA-128s 完全对上。[Open Quantum Safe](https://openquantumsafe.org/liboqs/algorithms/sig/slh-dsa.html) 但 `p` 如何与账户绑定——是事先注册的公钥，还是每次动作随身携带——目前没有公开说明。这一点是后面判断“能不能强制”的分水岭。官方 Exchange API 文档与 Python SDK 的签名模块里都没有出现该字段，说明它尚未进入开发者接口层。[Hyperliquid Docs](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/exchange-endpoint) [Python SDK](https://github.com/hyperliquid-dex/hyperliquid-python-sdk/blob/master/hyperliquid/utils/signing.py)

## 字节成本：7,856 B 为什么进不了订单流

把成本算清楚，就能理解“按动作限定”不是产品经理的取舍，而是物理约束。

| 方案 | 类型 | 签名大小 | 公钥大小 | 签名耗时 | 当前定位 |
|---|---:|---:|---:|---:|---|
| secp256k1 ECDSA | 椭圆曲线 | 64–65 B | 33 B | 微秒级 | 所有订单、撤单 |
| SLH-DSA-128s | 哈希 | 7,856 B | 32 B | 约 0.2 秒（3.1 GHz CPU） | `slhAuth` |
| ML-DSA-65 | 格 | 3,309 B | 1,952 B | 亚毫秒 | Sui、NEAR 的选择 |

SLH-DSA 是 NIST 2024 年标准化的 FIPS 205（SPHINCS+）。其中 128s 是“小签名、慢签名”的参数集；更快的是 128f，但签名会膨胀到 17,088 字节。[Open Quantum Safe](https://openquantumsafe.org/liboqs/algorithms/sig/slh-dsa.html) 按 7,856 字节/笔折算，仅签名本身占用的带宽：

| 动作吞吐 | 仅 PQ 签名带宽 | 同等吞吐下 ECDSA（65 B） |
|---|---:|---:|
| 1,000 笔/秒 | 7.86 MB/s（约 63 Mbps） | 65 KB/s |
| 10,000 笔/秒 | 78.6 MB/s（约 628 Mbps） | 650 KB/s |
| 200,000 笔/秒（官网标称） | 1.57 GB/s | 13 MB/s |

Hyperliquid 官网称 HyperBFT 支持约 20 万笔/秒、0.07 秒出块。[Hyperliquid](https://hyperliquid.xyz/) 按这个标称能力折算，每块约 1.4 万笔，仅签名就 110 MB——这不是“优化一下”能解决的，是 120 倍的固定开销。签名侧更紧：SLH-DSA-128s 的 NIST 演示数据约 0.2 秒/签（644,740,090 cycles，3.1 GHz CPU），单线程只有 5 签/秒；即便每批 20–38 笔订单一签，也只有 100–190 笔/秒。[NIST 2025](https://csrc.nist.gov/csrc/media/presentations/2025/sphincs-smaller-parameter-sets/sphincs-dang_2.2.pdf) 签名时间还有缓存、多线程的优化空间，但 7,856 字节是参数集固定的，带宽开销不会消失。

对一家以 HFT 级吞吐为卖点的交易所，把 PQ 默认加到每笔订单上等于自毁产品。所以“只用于提现、转账、agent 授权”不是营销话术，而是吞吐约束下的唯一解：这些动作低频、高价值，0.2 秒和 7.8 KB 都无所谓；订单继续走 ECDSA，保住 0.2 秒级的端到端延迟。**“可选性”在这里首先是工程必然，其次才是产品策略。**

## 托管清单：机构买的不是“可选”，是“可强制”

托管机构不会因为一个可选字段改变托管决策。他们买的是一套可执行、可审计、可恢复的控制。

BitGo 已经为 HYPE 提供受监管冷存储、隔离账户、离线密钥管理、可配置审批流/白名单/限额，以及质押和审计报告——这套产品的公开说明里没有“PQ”两个字。[BitGo](https://www.bitgo.com/press/bitgo-launches-institutional-staking-and-expanded-custody-support-for-hyperliquid-hype/) Grayscale 的 HYPG 由 Anchorage 与 BitGo 托管，截至 12 月 14 日 **89.19%** 的 HYPE 已质押；[Grayscale](https://etfs.grayscale.com/hypg) [BitGo 托管安排](https://www.tradingview.com/news/newsbtc:fa4a2941d094b:0-grayscale-adds-bitgo-to-hyperliquid-staking-etf-custody-setup/) 机构托管 HYPE 的准入项今天已经满足，抗量子不在清单上。

更关键的是，托管方的 PQ 路线与 Hyperliquid 目前展示的选择并不对齐：

- **BitGo** 与 Silence Laboratories 完成了受监管托管方的首笔后量子 MPC 交易模拟，底层用的是 **ML-DSA**（FIPS 204），不是 SLH-DSA。[BitGo](https://investors.bitgo.com/news/news-details/2026/BitGo-and-Silence-Laboratories-Complete-First-Post-Quantum-MPC-Transaction-Simulation-by-a-Regulated-Custodian/default.aspx)
- **Anchorage** 的路线是 HSM 架构下的“密码敏捷性”：已在生产环境跑 PQ 算法，benchmark 全部四种 NIST 已标准化签名方案，并用哈希地址和“Post-Quantum Turnstile”解决迁移问题。[Anchorage Digital](https://www.anchorage.com/press-room/anchorage-digital-outlines-industry-leading-post-quantum-compute-preparedness-strategy) 它买的是“随时能换算法”，不是一个链上的可选字段。

用四个托管控制测试来看，Hyperliquid 目前的通过率是零：

| 控制测试 | 托管方要什么 | Hyperliquid 现状 | 判定 |
|---|---|---|---|
| 可执行 | 账户可设置“提现/转账/agent 授权必须 PQ”，链上拒绝仅 ECDSA 路径 | `slhAuth` 是可选字段，未见账户级策略 | 未通过 |
| 可审计 | 官方规范、第三方审计、事件日志 | 未进 Exchange API 文档与 Python SDK，无审计 | 未通过 |
| 可托管 | HSM/MPC 支持、密钥仪式、备份恢复 | SLH-DSA 与 BitGo 的 ML-DSA MPC 路线不一致，无集成公告 | 未通过 |
| 可迁移 | 旧账户轮换、保留地址、不暴露私钥 | 原生多签保留地址，但所有签名者仍为 ECDSA；无 PQ 轮换文档 | 未通过 |

最关键的是“可执行”。一个可选字段，如果攻击者拿到 ECDSA 私钥后可以直接省略它，那它就不是控制，只是钱包的自我约束。托管方的审计师会问：“你能证明这条路径不可绕过吗？”目前答案是不能。其次，“可托管”存在技术错配：SLH-DSA 是哈希型单密钥签名，做成阈值/MPC 的工程难度高于格基方案；BitGo 的 PQ-MPC 已经选了 ML-DSA，Anchorage 的 HSM 也很难为一个链的可选字段重建密钥栈。HyperCore 的原生多签虽然能保留地址，但所有签名者仍是 ECDSA，本身并不抗量子。[TechFlow / Helius](https://www.techflowpost.com/en-US/article/36197/helius-2027)

当然，可选性也有软价值：托管方的 RFP 里可以写“支持 SLH-DSA 抗量子签名”，这在销售叙事上是加分项。但 **RFP 加分项和控制矩阵是两回事**——前者帮你进短名单，后者帮你过审计。Hyperliquid 目前拿到的是前者，不是后者。

设计方向本身值得记一分：把 PQ 放在“资产出口”而不是“交易入口”，正中托管方的风险模型——热键可以交易，冷键才能提现。这比“全链 PQ”更现实，也比“给每笔订单加签名”更聪明。问题只在于，它必须由链上强制，而不是由客户端自觉。

## 竞争位置：可选 PQ 正在变成标配

把 Hyperliquid 放回同行里看，“可选”本身并不构成差异化——它正在变成行业默认。

| 网络 | 方案 | 阶段（2026-12-15） | 强制性 |
|---|---|---|---|
| Sui | ML-DSA-65 | 主网 v145，12 月 8 日激活 | 可选；钱包支持排到 2027 Q1 |
| Aptos | AIP-137 | 测试网 12 月 10 日激活；治理投票至 12 月 20 日 | opt-in |
| NEAR | ML-DSA-65 | 2026 年 7 月起支持；Fireblocks 10 月在真实账户完成 PQ 密钥轮换；验证者 checkpoint 2027 年 2 月、混合签名 3 月强制 | 渐进强制 |
| Hyperliquid | SLH-DSA-128s（`slhAuth`） | 节点软件字段，12 月 12 日被发现；官方提案要等 2027 Q1 | 可选、未文档化 |

Sui 已经在主网把 ML-DSA-65 做成可选签名，还计划在 Move 合约里用 SLH-DSA-128s 保护高价值金库——这和 Hyperliquid 的“动作级 PQ”是同一个思路，但 Sui 已经上线、有 release notes、有钱包时间表。[Crypto.news](https://crypto.news/sui-activates-quantum-resistant-signatures-on-mainnet-with-protocol-145/) NEAR 更远一步：ML-DSA-65 已支持，Fireblocks 在真实账户上演示了 PQ 密钥轮换，验证者 checkpoint 和强制混合签名也排进了 2027 年初。[TechFlow / Helius](https://www.techflowpost.com/en-US/article/36197/helius-2027) Aptos 在测试网、走治理。[Aptos 路线](https://www.tradingview.com/news/coinmarketcal:c32515410094b:0-aptos-plans-to-add-opt-in-post-quantum-signatures-q4-2026/) Hyperliquid 的代码预埋很快，但产品化进度在同行里只是中游。

Hyperliquid 的真正优势在架构：只有一套签名方案、没有 BLS 聚合、27 个验证者全量执行，迁移面比以太坊小。这个论证成立，也确实降低了迁移成本。但架构优势不等于合规优势：它降低的是“链自己换算法”的成本，不是“托管方采用”的成本。后者需要文档、审计、HSM/MPC、密钥轮换——这些都不是一个可选字段能替代的。

## 结论：一张期权，不是一张保单

回到问题本身。它既不是“合规优势”，也不是“纯姿态”，而是一张低成本的期权：

- **期权费已经付了**：代码预埋、NIST 标准、动作级设计、120 倍成本算得清楚。
- **行权条件一个都没满足**：强制、审计、托管集成、迁移。
- **对托管方**：未行权的期权不计入控制矩阵；今天托管 HYPE 不需要它。
- **对 Hyperliquid**：这张期权值钱，是因为量子时间表一旦突然收紧，它可以快速把“资产出口”切到 PQ，而不牺牲 HFT；不是因为它今天能多签下一家托管行。

未来 6–9 个月，看四件事就够了：

1. Q1 2027 提案是否定义“账户级 PQ 策略”，而不仅是新增一种签名类型；
2. `slhAuth` 是否进入官方文档与 SDK，是否给出 testnet/mainnet 日期和第三方审计；
3. 托管方是否支持 SLH-DSA 的 HSM/MPC 签名与密钥轮换（BitGo、Anchorage、Fireblocks）；
4. 是否处理降级攻击：`p` 如何绑定账户，能否阻止攻击者省略 `slhAuth`。

如果这四件事都落地，它会是 perp DEX 里少见的“托管级冷出口”，是真正的合规卖点；如果到 2027 年中仍然是“节点里有字段、文档里没有”，那它就只是一个休眠的代码钩子，官方叙事会转向别处，“合规优势”不成立。

**底线判断.** 以 2026-12-15 为界，它更像“有技术含量的路线图信号”，而不是“可卖给托管方的合规优势”。代码是真的，合规是期货；可选性不是护城河，强制性才是。
