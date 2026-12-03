# 比特币 vs 以太坊 — 量子风险对比

## TL;DR

**数学上，两者面对的是同一个问题；结构上，风险分布完全不同。** 用户签名都使用 secp256k1 ECDSA。Google 参与的研究估计，约 **1,200–1,450 个逻辑量子比特**就能在几分钟内破解这类椭圆曲线；链上暴露的公钥就是攻击目标。比特币的风险集中在老 UTXO：约 **604–712 万枚 BTC**（占供应 **30.2–35.4%**，按现价 **$3,330–3,930 亿**）的公钥已经暴露，其中 **192 万枚**（含 Satoshi 币）需要网络级修复。以太坊的风险更分散：约 **54.6% 的执行层 ETH** 位于已暴露公钥的 EOA 中（**4,200–7,950 万枚 ETH**，按现价约 **$650–1,220 亿**），并且还叠加 PoS 的 BLS 共识签名、合约 admin key、跨链桥等更大的攻击面。

**解决进度也不同：以太坊领先，但还没到终点。** 以太坊有 2018 年起的研究、pq.ethereum.org 正式路线图、I/J/L/M 四个硬分叉，L1 初始升级目标为 **2029**；比特币没有统一路线图，只有 BIP-360、Fireblocks PQB 等零散方案，治理更慢。结论：**以太坊的量子准备度更高，但暴露面更大；比特币的暴露更集中，但治理更慢。** 今天市场没有区分两者——BTC 和 ETH 都跌约 **7.6%**；90 天维度 ETH 反而跌得更多（**-39.0%** vs **-31.9%**）。短期这是流动性/beta 交易，不是量子交易；中期若 Q-Day 时间表前移，ETH 有相对准备度溢价的条件，但不会是一个简单的交易。

---

## 一、相同的数学，不同的“暴露面”

**两者的用户签名是同一个算法，量子计算机不会区分 BTC 和 ETH。** 比特币的 UTXO 和以太坊的 EOA 都使用 ECDSA over secp256k1；Google 参与的研究估计，约 **1,200–1,450 个逻辑量子比特**就能在几分钟内破解这类椭圆曲线，链上“on-spend”攻击窗口可能短至 **9–12 分钟**。这意味着：只要公钥暴露，比特币和以太坊的用户资金面临的是同一把锁被同一把钥匙打开。[AMBCrypto](https://ambcrypto.com/google-research-flags-quantum-attack-risk-as-ethereum-advances-post-quantum-roadmap/)

差别在“谁的钥匙已经挂在门上”：

| 维度 | 比特币 | 以太坊 |
|---|---|---|
| 用户签名 | ECDSA secp256k1 | ECDSA secp256k1（EOA） |
| 公钥暴露条件 | P2PK、复用地址、Taproot 输出等 | 只要 EOA 发过交易（nonce > 0） |
| 已暴露供应占比 | **30.2–35.4%**（604–712 万 BTC） | **54.6%** 的执行层 ETH（11 月论文） |
| 暴露数量 | 604–712 万 BTC | 4,200–7,950 万 ETH（Bitkub 估算） |
| 按现价规模 | **约 $3,330–3,930 亿** | **约 $650–1,220 亿** |
| 风险形态 | 集中：老 UTXO、Satoshi 币 | 分散：EOA、PoS、合约、桥、DA |

关键反差：**比特币暴露的 USD 规模约为以太坊的 3 倍，但以太坊暴露的供应占比更高（54.6% vs 30–35%）。** 原因是以太坊的账户模型——一个地址只要发过交易，公钥就会永久留在链上；而比特币的 P2PKH 地址在未花费前只暴露哈希，只有 P2PK、复用地址和 Taproot 输出会提前暴露公钥。以太坊的“面”更广，比特币的“点”更重。[TechFlow](https://www.techflowpost.com/en-US/newsletter/146411) [Coinpedia](https://coinpedia.org/news/8-tech-giants-push-for-urgent-encryption-upgrade-putting-bitcoin-cryptography-under-threat/)

## 二、比特币：集中式的“老币风险”

**比特币的量子风险不是均匀分布，而是集中在最老、最不会动的那批币上。** 这既是它的短板，也是它的特点——风险可识别、可量化，但很难治理。

- 约 **192 万枚 BTC**（含 Satoshi 时代币；HRF 估算其中约 **110 万枚**与 Satoshi 相关）需要网络级修复，按现价约 **$1,060 亿**。这些币的持有者可能已经丢失私钥，无法主动迁移；任何“冻结、销毁、限时强制迁移”的方案都会引发合法性争议。[BeInCrypto](https://beincrypto.com/nsa-quantum-proof-encryption-bitcoin-exposed/) [Coinpedia](https://coinpedia.org/news/8-tech-giants-push-for-urgent-encryption-upgrade-putting-bitcoin-cryptography-under-threat/)
- **Taproot 让问题变大了**：P2TR 输出把公钥直接放在输出里，2021 年后的 Taproot 交易同样暴露公钥；BIP-360 的 Pay-to-Merkle-Root（P2MR）就是为了移除 Taproot 的直接密钥花费路径，减少长期暴露。[crypto.news](https://crypto.news/bitcoin-quantum-fears-satoshi-nakamoto-security-plan/)
- **治理是真正的瓶颈**：比特币没有统一的量子迁移路线图；BIP-360 是讨论中最具体的提案，但仍是草案，尚未形成核心开发者共识；Fireblocks 的 PQB 格式提供了“无需软分叉、单笔约 $3”的替代路径，但它只解决新交易，不解决旧币。Coinbase 顾问委员会已公开敦促比特币开始迁移，Nic Carter 曾直言比特币的应对是“最差的”，Adam Back 则认为量子系统仍在实验室阶段、但支持提前部署可选升级。[ChainCatcher](https://www.chaincatcher.com/en/article/2260854) [crypto.news](https://crypto.news/bitcoin-quantum-fears-satoshi-nakamoto-security-plan/)

比特币的优势也很明确：**共识层是 PoW/SHA-256，Grover 算法只给平方根加速，不会像 Shor 破 ECDSA 那样直接击穿；基础层简单，用户可以把币转到新地址，不需要整个网络先完成账户迁移。** 它的问题是“有一个病人不能上台手术”——Satoshi 币和丢失私钥的老币，才是最难处理的部分。

## 三、以太坊：分散式的“系统性风险”

**以太坊的风险不在某一个池子，而在每一层。** 账户模型让公钥暴露更普遍，PoS 共识、智能合约、跨链桥和 DA 层又各自增加了攻击面。

- **执行层**：约 **54.6%** 的执行层 ETH 位于已暴露公钥的 EOA 中；截至 11 月初，持有至少 0.1 ETH 的 **445 万个账户**是迁移对象。研究模拟：如果全部提前注册后量子密钥，约需 **29.4 天**；如果停用旧签名后按每批 4 个账户恢复，约需 **235 天**。[TechFlow](https://www.techflowpost.com/en-US/newsletter/146411)
- **共识层**：以太坊 PoS 使用 BLS 验证者签名，属于配对型密码学，Shor 算法同样能破。这意味着量子攻击不只威胁用户钱包，还可能威胁共识——这是比特币 PoW 没有的问题。以太坊路线图的“I”分叉就是给验证者换上抗量子公钥。[TechFlow](https://www.techflowpost.com/en-US/newsletter/detail_117899.html)
- **合约与桥**：合约代码本身没有私钥，但 admin/owner 键、多签、预言机、跨链桥、L2 排序器都有。稳定币的 blacklist/admin 权限尤其敏感——量子攻击者若拿到 admin key，不需要破解用户钱包就能铸币或冻结。Google 参与的研究也明确指出，以太坊的智能合约、PoS 验证者和 DA 机制让它比简单链有**更大的攻击面**。[AMBCrypto](https://ambcrypto.com/google-research-flags-quantum-attack-risk-as-ethereum-advances-post-quantum-roadmap/)
- **数据层**：KZG 承诺基于配对型密码学，也在量子威胁范围内；路线图的“L/M”分叉分别处理状态压缩和 L2 的量子抵抗。

但以太坊也有比特币没有的工具：**账户抽象（ERC-4337）、EIP-7702、EIP-8288**。EIP-7702 让 EOA 可以委托给智能合约代码，EIP-8288 用 STARK 聚合降低抗量子签名的验证成本；论文提出的“先注册 PQ 密钥、再停用 ECDSA、用 ZK 证明恢复账户”是比“换地址”更平滑的迁移路径。代价是复杂度：EIP-7702 已经出现过多起授权滥用/钓鱼事件，账户抽象是优势，也是新的攻击面。[ChainCatcher](https://www.chaincatcher.com/en/article/2291561) [PANews](https://www.panewslab.com/en/articles/019f8fb7-cb28-76bd-99dc-f7c521953884)

## 四、解决进度比较：以太坊领先，但没到终点

**以太坊的路线图更完整，但“有路线图”不等于“已经安全”；比特币更慢，但它的共识层天然更抗量子。** 这是一场“准备度 vs 暴露面”的交换，不是一边倒。

| 维度 | 比特币 | 以太坊 |
|---|---|---|
| 正式路线图 | 无统一路线图；BIP-360、PQB | 有；pq.ethereum.org；I/J/L/M 四叉 |
| 目标时间 | 无官方日期；社区 5–30 年 | L1 初始升级 2029；Justin Drake 希望 2028 |
| 共识层 | PoW/SHA-256，较抗量子 | PoS/BLS，需替换验证者签名 |
| 执行层 | P2MR 新输出；旧 UTXO 需主动迁移 | 账户抽象 + PQ 签名；EOA 需注册/停用 ECDSA |
| 迁移工具 | Fireblocks PQB（约 $3/笔，无需软分叉） | EIP-7702/EIP-8288；ZK 账户恢复 |
| 治理风格 | 保守、最小化、共识门槛高 | 主动、多层、迭代快、复杂 |
| 主要短板 | 老币无法自迁移、治理慢 | 攻击面广、协调复杂、路线图可能滑期 |

时间表是关键：以太坊基金会自己说，可构成密码学威胁的量子计算机**还需 8–12 年**；但 Scott Aaronson 的激进估计是“下任美国总统就职前”（2029 年 1 月前）。如果按 2029 年算，以太坊的 L1 目标只是“刚赶上”，执行层完整迁移还要数年；比特币则连统一时间表都没有。反过来，如果威胁在 2030 年代之后才到，比特币的保守策略可能更稳，以太坊的复杂路线图则有更多滑期风险。[TechFlow](https://www.techflowpost.com/en-US/newsletter/detail_117899.html) [TradingView](https://www.tradingview.com/news/stocktwits:f4c6b58d4094b:0-starkware-ceo-challenges-michael-saylor-on-btc-s-quantum-risk-warns-bitcoin-community-against-waiting-for-q-day/)

顺带一提，横向看，Solana 把主网抗量子资产安全目标定在 **2027 年 3 月**，XRP Ledger 定在 **2028 年**——比特币在这场比赛里确实是主要资产中最慢的之一。[crypto.news](https://crypto.news/solana-accelerates-quantum-security-upgrade-for-march-2027-rollout/) [crypto.news](https://crypto.news/xrp-price-prediction-ripple-quantum-security-upgrades/)

## 五、市场怎么定价：今天没给“准备度”溢价

**今天市场没有区分两者——这说明当前定价的是流动性/beta，不是量子准备度。** BTC 24 小时 **-7.59%**，ETH **-7.57%**，几乎一模一样；90 天维度 ETH **-39.0%**，比 BTC 的 **-31.9%** 跌得更多，ETH/BTC 同期下跌约 **10.5%**。如果市场真的在为“谁的量子路线图更好”定价，ETH 不该跑输。

这给出两个判断：

1. **短期（数周–数月）**：量子新闻是板块性去杠杆的触发器，不是相对价值因子。ETH 的高 beta、资金面压力、以及更广的攻击面，都会压过它的路线图优势。不要因为“ETH 有 PQ 路线图”就做多 ETH/BTC。
2. **中期（2027–2029）**：如果出现**可信的 CRQC 时间表前移**，或者比特币治理再次卡住，ETH 的“准备度溢价”才可能被定价。但这不是简单的交易——以太坊的 PoS/BLS、合约/桥的攻击面，可能在同一个叙事里反噬它。

**观察指标：** ① 是否有可复现的 secp256k1/ECDSA 攻击（对两者都是致命信号）；② 比特币 BIP-360 是否进入核心开发者共识；③ 以太坊 I/J 分叉是否按 2029 时间表落地；④ ETH/BTC 是否在“量子头条日”出现相对强势——那才是市场开始区分两者的信号。

## 结论

**一句话：同一个数学问题，不同的风险分布。** 比特币是**集中式的老币风险**——受影响的数量少，但有一个不能上台手术的 Satoshi；以太坊是**分散式的系统性风险**——受影响的账户多，但解决方案更早、更完整。中期来看，以太坊的相对量子风险应下降；比特币的“量子折价”可能更持久。

**底线判断：比特币的量子风险更集中绝对规模更大，以太坊的量子风险分布更广且网络层面更直接。** 如果只看“今天谁更危险”：以太坊在供应占比和攻击面上短期风险略大；如果看“未来五年谁更可能解决”：以太坊的路线图更可信，比特币的治理是更大的不确定性。对 BTC 持有者，先把大额资产转到从未花过的新地址，等待 BIP-360/P2MR；对 ETH 持有者，关注 pq.ethereum.org 的 I/J 分叉，谨慎使用 EIP-7702 委托，别把账户抽象当成自动安全；对交易者，只有出现“可复现 ECDSA 攻击”或“比特币正式路线图”时，才值得交易这个 quantum gap——在那之前，它只是头条风险。