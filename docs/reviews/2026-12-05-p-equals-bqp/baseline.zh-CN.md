# P=BQP 深度研究 — 一个被误读的密码学信号

## TL;DR

**结论：P=BQP 没有被证明，而且大概率不是这次事件的真实内容。** 可核实的事实是：AI 实验室向美国政府披露了某种削弱在用公钥密码的发现，触发 NSA 在 12 月 2 日要求加速后量子迁移；OpenAI 科学家 Dan Roberts 已公开否认公司取得了 P=BQP 结果；没有任何论文、具名作者或可复现实验。市场跌的是宏观、杠杆和叙事，不是对“已被破解”的理性定价。

- 官方反应精确指向 **256-bit ECC**（P-256、X25519、Ed25519），而不是 RSA；这与 P=BQP 的“全模型坍缩”不是一回事。
- “银河算法”与“P-256 实用破解”互斥；已公开的 ECDLP 论文明确说对 P-256/Ed25519 不适用。
- BTC **24h -15.4%、30d -44.3%**，市值跌破 **1 万亿美元**；但联储 12 月加息概率 95%、10Y 收益率 5.08%，加密故事是催化剂而非根因。
- 量子抗性小币是情绪代理：QRL 7d **+82%** 后 24h 转跌，日成交仅 **36 万美元**；不要把它当基本面对冲。

---

## 命题解剖：P=BQP 有多强，也有多脆

P 是经典计算机多项式时间可解的问题；BQP 是量子计算机多项式时间可解、错误率有界的问题。已知的包含关系是 **P ⊆ BPP ⊆ BQP ⊆ PP ⊆ PSPACE**，且没有一个是已知严格的。Shor 在 1994 年把整数分解和离散对数放进 BQP，Proos-Zalka 在 2003 年把它扩展到椭圆曲线。因此 P=BQP 一旦成立，RSA、Diffie-Hellman、ECDSA 都会在理论上被多项式时间攻破。

但“理论上”有三个闸门：**证明是否存在、算法是否显式、多项式次数有多大**。一个 n^50 的算法是数学里程碑，却不是攻击工具。“Galactic”正是这个意思：渐近有效，常数或次数大到无法在现实输入上运行。Anthropic 的 lattice 攻击被 CIRG 估算为需要超过 **2^1000 次量子操作**才能触及最小参数集；浙大的 ECDLP 论文则明确把有效门槛放在 **2^(2^17)** 规模的网络上。这两个都是“论文里的胜利、机房里的失败”。

P=BQP 比“分解在 P 中”强得多。它不只是把几个数论问题拉进 P，而是宣称整个量子多项式时间模型都可以被经典模拟，量子计算在判定问题上不再有超多项式优势。这也解释了为什么它极难被相信：Raz-Tal 在 2018 年构造了一个 oracle，使 BQP 不在多项式层级 PH 内；任何证明都必须使用非相对化技术。而且证明 P≠BQP 会顺带证明 P≠PSPACE，后者本身就是未解难题。它与 P=NP 也是两回事——**P=BQP 且 P≠NP 在逻辑上完全自洽**。即便 P=BQP，BosonSampling、随机电路采样这类“采样优势”仍可能保留，因为那不是判定问题。[VibeMathLab 的技术梳理](https://vibemathlab.com/guide/has-anyone-proved-p-equals-bqp)

## 证据链：哪些是事实，哪些是转述

把时间线摊开，事实和转述的边界很清楚。

| 日期 | 事件 | 状态 |
|---|---|---|
| 11/26 | X 上传出 MIT 闭门会已证明 P=BQP；与会研究者 Tarun Kathuria 否认 | 未证实 |
| 11/28 | 浙大团队发布确定性亚指数 DLP 论文，基于 OpenAI 10 月结果，已过 Lean 验证 | 公开，条件性 |
| 11/30 | Anthropic 发布 4 篇 lattice 论文；OpenAI 限制密码学相关内部研究 | 公开 / 媒体报道 |
| 12/2 | NSA 发布加速 PQC 指令；ONCD/NSA/CISA 联合声明；八家科技公司联署 | 官方 |
| 12/3 | Schneier 称可靠信源告知 P-256 被破；Chrome 宣布 2027-03-15 起不信任 P-256 CA 密钥；Mozilla 转向 P-384 | 公开，无攻击细节 |
| 12/3 | 沉睡约 17 年的 650 BTC（合计 1,449 BTC）移动 | 链上可见 |
| 12/4 | Shkreli 发布“OpenAI discloses P=BQP”等三条标题 | 单一来源，未证实 |
| 12/4–5 | OpenAI 科学家 Dan Roberts 否认；BTC 盘中低点 $42,615 | 否认 / 行情 |

已确认的硬事实只有三类：**AI 实验室确实向美国政府做了披露**（[Financial Times](https://www.ft.com/content/a44619d4-8c3f-4443-8c36-592be4814df3)）；**NSA 及三个机构在 12 月 2 日发布了加速 PQC 的指令**，八家科技公司联署（[NSA](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)、[CISA](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)、[OpenAI](https://openai.com/index/joint-statement-post-quantum-cryptography/)）；**Chrome/Mozilla 在同一天收紧了 256-bit 曲线的信任策略**（[Google Security Blog](https://blog.google/security/keeping-https-connections-safe-in-chrome/)、[Mozilla](https://blog.mozilla.org/en/mozilla/post-quantum-transition/)）。除此之外，关于“具体是什么算法、破了什么、破了多少参数”，没有任何公开技术文档。

Shkreli 的标题是这条链上最弱的一环：单一来源、未具名、与 OpenAI 有财务和人身关联（他自称 OpenAI 股东，伴侣在 OpenAI 工作七年），Godel Terminal 又有把“独家快讯”变成产品的动机。OpenAI 科学家 Dan Roberts 在 12 月 4 日直接回复“**我们可以确认我们没有取得这个结果**”；前 OpenAI 研究员 Will Depue 也称内部人士说该说法为假。[TechFlow](https://www.techflowpost.com/en-US/newsletter/148378/openai-scientist-denies-p-bqp-result) Aaronson 的“virtually certain”只针对“实验室手里有密码学炸弹”，不针对 P=BQP，也明确拒绝评论 ECDSA。[Shtetl-Optimized](https://scottaaronson.blog/?p=10430) 把这个当作 P=BQP 的背书，是二次转述的典型失真。

## 一致性检验：三个自相矛盾

把 Shkreli 的三条标题放在一起，逻辑上过不去。

**矛盾一：银河算法不可能同时是实用破解。** “presently galactic”意味着多项式次数或常数大到无法在现实输入上运行；“P-256 曲线已有实用破解”意味着现在就能在 production 参数上恢复私钥。两者只能有一个成立。已公开的浙大论文把复杂度做到 2^(O(b/√log log b))，但明确条件于 OpenAI 的布尔张量收缩构造，且只对 **2^(2^17)** 规模的网络有节省。Galbraith 的结论很直白：“对 P-256、Ed25519 这类真实曲线没有影响。”[IACR ePrint 2026/3020](https://eprint.iacr.org/2026/3020)、[Steven Galbraith](https://ellipticnews.wordpress.com/2026/10/29/subexponential-time-elliptic-curve-discrete-logarithms/)

**矛盾二：如果是 P=BQP，RSA 不会成为“安全垫”。** 如果 P=BQP 成立，整数分解也在 P 中，RSA 同样在理论上失效。但 NSA 的指令把 RSA 3072 和 P-384 列为过渡期根证书基线，FT 更直接说这些发现“让 RSA 保持完整”。一个真正的 P=BQP 结果不会给出这种清单。除非 RSA 对应的多项式次数大到不可用、而 ECC 对应的次数小到可用——但那就不是 P=BQP 的 headline，而是一个 **ECC-specific** 的结果。

**矛盾三：P=BQP 反而会保护后量子密码。** Coinbase CTO 和多位密码学家都指出：P=BQP 只会把量子威胁变成经典威胁，不会削弱 ML-KEM/ML-DSA/SLH-DSA——这些方案的安全性不依赖已知在 BQP 中的问题。因此“大多数密码学都撑不过去”与 P=BQP 自相矛盾。Elon Musk 转发的分析也是同一结论：**P=BQP 不意味着后量子密码失效**。

真实的图景更像“路径”而不是“破解”：AI 把亚指数攻击的渐近线往下推了一截，情报机构按最坏情况提前迁移，浏览器厂商把 256-bit 曲线从“默认安全”降级为“待淘汰”。这三件事都是真的，但它们加起来不等于 P=BQP，也不等于今天能伪造比特币签名。Franklin Crypto 的 Seth Ginns 把话说得最准确：实验室展示的是一条 **path**，不是“已经破了”；走完这条路还需要更多算力或新型计算，但路径存在。

## 政策与市场：预防如何被读成确认

NSA 的文本没有点名任何算法，但它用排除法给出了方向：CNSA 2.0 只允许 P-384/P-521，禁用 EdDSA、禁用 pairing-based cryptography、禁用 P-384/P-521 以外的曲线。Valsorda 的解读是“**get off 256-bit ECC**”，把 X25519/Ed25519 一起包括进去；RSA 反而被留作过渡。[Filippo Valsorda](https://words.filippo.io/nsa-advisory/) Chrome 给 CA 的窗口到 **2027-03-15**；Mozilla 让 Firefox 优先 P-384；Bitsight 的 1 亿张证书扫描里 **P-256 占 43.05%，P-384 只有 7.48%**。[Bitsight](https://www.bitsight.com/blog/is-nist-p-256-elliptic-curve-broken) 这就是为什么一条“曲线降级”能变成系统性迁移。

这不是“确认已破”的证据，而是“按最坏情况准备”的证据。两者的区别，正是本周市场定价错误的根源。

BTC 从 12 月 3 日的 $52k 跌到 12 月 5 日 01:00 UTC 的 $44,800 附近：**24h -15.4%，7d -25.1%，30d -44.3%**，较 2025-10-06 的 ATH $126,080 回撤 **64%**；市值 **$902B**，跌破 1 万亿美元。盘中低点 **$42,615**。

<chart item_id="btc_pbqp"></chart>

但把这条下跌全部归因于 P=BQP 是错的。路透社当天写得很清楚：BTC 周四已经跌 12% 至 $52,177，创两年多新低，年内跌约 40%；联储 12 月 9 日加息 25bp 的隐含概率 **95%**，10Y 收益率 **5.08%**，ETF 流出偏高。交易员的原话是“**买家罢工，加密故事只是借口**”。周五的 Shkreli 标题、650 BTC 沉睡地址移动、超过 **$2B** 的清算，是加速器，不是起点。

Polymarket 的“量子在 2026 年底前破解比特币”只有 **0.9%**，2027 年 3 月 **4%**，2027 年底 **15.5%**。[CryptoBriefing](https://cryptobriefing.com/shkreli-claims-openai-revealed-pbqp-algorithm-potential-crypto-security-threat/) 市场对“现在已破”的定价接近零；现货的暴跌是杠杆和宏观，不是对量子风险的理性重估。

量子抗性叙事是这轮唯一的逆势交易，但它已经完成了一轮“买谣言、卖新闻”。QRL 7d **+82%**、30d **+38%**，12 月 3 日见 $1.825 后回落至 $1.56；24h 转跌 5.4%，日成交只有 **$36 万**，而市值 $1.21 亿。QANX 7d +43%、24h -18%；CELL 7d +84%、24h -28%。ZEC 是唯一有真实机构叙事的：12 月 3 日宣布 PQC 加速计划，7d **+20.6%**，但 30d 仍 **-31.6%**，市值 $15.2B。

<tokentable item_id="pbqp_tokens"></tokentable>

这些标的的市值从 $2.5M 到 $121M，日成交从 $0.5M 到 $1.2M，任何一个六位数的买单都能把价格推飞。它们是***叙事温度计，不是密码学对冲***。

## 情景与观察信号

把“已确认的事实”和“未知的技术细节”分开，情景就不难列。以下概率是我的主观判断，不是市场报价。

| 情景 | 内容 | 主观概率 |
|---|---|---|
| A 窄口径真实进展 | ECC 特定参数/渐近削弱，非实用破解；政策按最坏情况迁移 | 55% |
| B 预防性过度反应 | 无新实用攻击，只是时间表提前；Schneier 的“broken”指安全裕度 | 22% |
| C P-256 实用破解 | 12 个月内公开的生产参数密钥恢复 | 16% |
| D P=BQP 被证明 | 含 galactic；短期不改变安全 | 5% |
| E 系统性崩塌 | RSA + ECC + PQC 同时失守 | 2% |

观察信号按优先级排：

1. **论文与验证**：具名作者、Lean/Coq 形式化、CIRG 评估；arXiv/IACR ePrint 的新条目。CIRG 对 Anthropic lattice 结果的初步评估已经给出模板：先看是否 practical，再看是否影响 NIST 标准。[CIRG](https://cirg.org/statements/1/)
2. **浏览器与 CA**：2027-03-15 Chrome 截止日、CA/Browser Forum、Mozilla 的 P-384 计划。
3. **比特币升级**：BIP 360、Fireblocks Post-Quantum Bitcoin、MARA Slipstream 的采用；是否有 PQC 签名提案进入共识流程。
4. **链上**：伪造签名、暴露公钥地址的异常花费；**7.12M BTC（35.4%）** 的迁移进度（另一口径为 6.04M BTC）。
5. **市场**：BTC $42,615 低点、资金费率、ETF 流、清算；QRL/QANX 的相对强弱。
6. **官方口径**：OpenAI/Anthropic/NSA 是否点名具体原语；CIRG 下一次声明。

会改变我判断的信号：一篇可验证的 **BQP ⊆ P** 证明；一次 P-256 或 secp256k1 生产参数的公开密钥恢复；链上出现伪造签名；或 OpenAI/Anthropic 从“迁移”改口为“已破”。

## 结论

P=BQP 是一个标签，不是一项发现。它把三个不同层级的东西——渐近的数学进展、预防性的政策反应、以及一个渴望叙事的杠杆市场——压缩成了一句标题。真实的故事更朴素，也更值得警惕：AI 正在把密码分析的渐近线往下推，256-bit ECC 的安全边际在被重新定价，而后量子迁移的时间表已经从“十年规划”变成“三年冲刺”。

**底线：交易波动，不要交易标题。** 在论文、CIRG 评估和浏览器/CA 时间表给出下一个硬信号之前，把 P=BQP 当作未经证实的传闻；把量子抗性小币当作情绪指标，而不是对冲工具。
