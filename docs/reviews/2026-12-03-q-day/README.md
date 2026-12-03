# Q-Day 三语复核

2026-12-03

《Q-Day：量子计算、超级智能与全球密码学安全范式的重构》收录于「思考」。三语保留 16 章、23 个编号小节及原稿关于提前迁移、密码敏捷性与产业机会的判断。图表和模拟器摘录恢复为数据表及可复算公式。[附件原稿](original.zh-CN.txt)

| 语言 | 成稿 | 优化前基线 | 逐行对照 |
| --- | --- | --- | --- |
| 简体中文 | [MDX](../../../content/blog/2026/thoughts/q-day-quantum-ai-cryptographic-transition.mdx) | [结构整理稿](baseline.zh-CN.md) | [改前改后](comparison.zh-CN.diff) |
| English | [MDX](../../../content/blog/2026/thoughts/q-day-quantum-ai-cryptographic-transition-en.mdx) | [初译](baseline.en.md) | [改前改后](comparison.en.diff) |
| 日本語 | [MDX](../../../content/blog/2026/thoughts/q-day-quantum-ai-cryptographic-transition-ja.mdx) | [統合前の訳稿](baseline.ja.md) | [変更前後](comparison.ja.diff) |

## 事实核对

- **两份 12 月声明。** 三家美国机构的联合声明与八家公司的产业声明分别列示。核验 Anthropic 官网的完整署名，页面可见日期为 **12 月 2 日**，元数据记载 **12 月 3 日**更新，替代原稿仅凭媒体确认的口径。CIRG 核实了 11 月 16 日的有限披露。11 月 30 日有四篇格密码论文及 Lean 形式化，Cloudflare 次日发布评估。成稿保留截至 12 月 3 日缺少公开 RSA-2048 实际破解证据的判断。 [美国联合声明](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [八家公司声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) · [CIRG 评估](https://cirg.org/statements/1/) · [Anthropic 公开记录](https://github.com/anthropics/formal-math/commits) · [Cloudflare 评估](https://blog.cloudflare.com/pq-is-still-safe/)
- **理论结果及单位。** 保留特定格问题族的固定模格秩、递增环维度条件，并对照现行标准维度 **256**。CIRG 的 **2¹⁰⁰⁰** 是比较尺度，在有利于攻击的假设下也远低于相关估算。区分 RSA 的 **2,000 万**与**不足 100 万**物理量子比特、**约 8 小时**与**不到一周**。**约 90 万**沿用原图近似值。256 位 ECC 的不足 50 万、分钟级为另一组工程假设。IBM Starling 的 **200 个逻辑量子比特、1 亿次操作**均标注为 2029 年目标。 [2019 RSA 估算](https://arxiv.org/abs/1905.09749) · [2025 RSA 估算](https://arxiv.org/abs/2505.15917) · [2026 ECC 估算](https://arxiv.org/abs/2603.28846) · [IBM 路线图](https://www.ibm.com/quantum/blog/path-to-ibm-quantum-starling)
- **时间窗和路线图。** GRI 与 evolutionQ 的 2025 报告于 2026 年 3 月 9 日发布，汇总 **26 位**专家在调查时点对未来 **10 年的 28%–49%**、**15 年的 51%–70%**判断。补齐原稿中缺少日期的七项机构节点，区分适用的美国国家安全系统采购、高价值及高影响联邦系统的密钥建立与签名、英国分期及 DARPA 的经济价值评估。作者的四档时间情景保持原判断。 [GRI 报告](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/) · [NSA 采购要求](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/article/4615285/nsa-announces-post-quantum-cryptography-measures-to-safeguard-national-security/) · [美国联邦系统节点](https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/) · [英国 NCSC](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines) · [DARPA 最终阶段](https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage)
- **标准和公链进展。** 区分 TLS 1.3 的 X25519MLKEM768 混合密钥建立及签名迁移。Bitcoin 两项 BIP 各自按规范草案和信息性草案标注。保留 Ethereum Foundation 的 2029 年底 L1 目标，并记录 11 月提出提前至 2028 年底、内部仍按 2029 年及 2027 年 1 月复审。全量账户迁移可能需要更长时间。Solana 的 Falcon 路线处于研究及初步实现阶段。 [TLS RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html) · [Bitcoin BIP 索引](https://github.com/bitcoin/bips) · [Ethereum 9 月路线图](https://blog.ethereum.org/2026/09/07/protocol-priorities) · [11 月更新](https://blog.ethereum.org/2026/11/23/pqai-0) · [Solana 公告](https://solana.com/news/quantum-readiness)

## 复算

- **Mosca 算例。** 保密 10 年、迁移 5 年、假设再过 9 年出现 Q-Day。缺口为 **6 年**，按 2026 年基准回推最迟启动年 **2020 年**。这是原稿的确定性情景计算。 [ETSI 的模型说明](https://www.etsi.org/deliver/etsi_tr/104000_104099/104016/01.01.01_60/tr_104016v010101p.pdf#page=31)
- **签名规模。** 3,309 字节 ÷ 64 字节约为 **51.7 倍**。每秒一万笔且每笔一个签名，以十进制单位和 365 天复算，原始签名数据分别约为 **20.2 TB／年**与 **1.04 PB／年**。其他网络负荷另计。 [RFC 9958](https://www.rfc-editor.org/rfc/rfc9958.html) · [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final)
- **模拟控制台。** 1,284 项减去待迁移的 386 项，得 898 项，覆盖率取整为 **69.9%**。系统示例分别为 92%、76%、58% 和 24%。保留原作者的六项监控权重，合计 100%。 [来源与复算记录](source-checks.json)

## 表达复测与三语一致性

中文使用 `lieflat-less-ai-tone`。语义检测器每轮最多抽取 60 条换称和 60 条衔接候选，改前 132 条、改后 124 条候选均保存判读。表格、来源及段落结构影响抽取结果。 [改前检测](tone-before.json) · [改后检测](tone-after.json) · [改前语义](semantic-before.json) · [改后语义](semantic-after.json)

| 指标 | 改前 | 改后 | 处理 |
| --- | ---: | ---: | --- |
| 反驳式转折 | 12 | 0 | 直接写 RSA 证据、资源变化及迁移条件 |
| 结论提示冒号 | 1／12 | 0／4 | 保留术语解释和论文标题 |
| 「当…时」、前置话题壳、句首连接词 | 2／2／7 | 0／0／0 | 用主语和条件承接，保留原因果关系 |
| 顿号并列候选 | 58 | 57 | 保留算法、机构、系统用途及风险指标的枚举 |
| 同义换称，抽查 60 段 | 0 | 0 | 保持标准缩写、技术角色和数量口径 |
| 明确承接，抽查 60 条 | 46 | 39 | 按两轮样本记录，不外推全篇连环 |
| 句长变异系数 | 0.537 | 0.566 | 记录段落变化，保留章序和数据 |

英文将 IBM 单位明确为 logical qubits，区分假设的 Q-Day、取整图例和迁移目标。日文统一公开声明的归属、CRQC 调查时点及格参数条件。独立复核覆盖 7 项机构节点、Bitcoin 草案、Ethereum 路线图、Solana 实现状态及关键算例。三语都保留六条硬件路线、五个 Q-Day 阶段、八项产业机会、六个模拟模块和 14 行原有参考入口。

## 静态检查

`pnpm content:check` 扫描 7,548 篇 MDX，`pnpm build` 生成 8,430 个静态页面。三语各有 28 张表及 155 行表格数据。分类、语言分组、对应链接、单一语言下拉框、canonical、hreflang、旧链接及三语 RSS 均通过静态核验。[检查记录](static-checks.json)
