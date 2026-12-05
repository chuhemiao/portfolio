# PQC 迁移：PANW 与 CRWD，谁更有利？

## TL;DR

**一句话：PANW 是更直接、也更便宜的 PQC 表达；CRWD 是更好的软件公司，但 PQC 对它只是“功能包”，而且估值更贵。**

- **收入弹性：PANW 更直接。** PQC 预算主要集中在网络加密边界（TLS/IPsec/VPN）、固件/硬件信任根和遗留设备代理；PANW 的 NGFW/Prisma Access 正好覆盖这些环节，**Quantum-Safe Security 已于 2026 年 1 月 30 日 GA**，比 12 月的政策冲击早约 10 个月。CRWD 的 PQC 能力是 Falcon for IT 里的“证书盘点 + 就绪度”功能包，强在端点发现，不在网络再加密。
- **财务结构：CRWD 毛利率更高，PANW 现金流更强。** 最新季度 CRWD 营收 **$1.583B（+28.3%，有机）**、毛利率 **75.9%**、GAAP 经营利润率约 **0%**；PANW 营收 **$3.445B（+39.3%，含 CyberArk 并表）**、毛利率 **68.0%**、经营利润率 **2.8%**，但单季 FCF **$1.842B**，远超 CRWD。
- **估值：PANW 反而更便宜。** 按拆股后实际股本，PANW 约 **31x TTM P/S**，CRWD 约 **47x**；P/FCF 分别约 **90x** 和 **160–170x**。市场上“CRWD 只有 11x P/S”的说法，是 4:1 拆股后的股本/价格口径错误。
- **裁决：为 PQC 主题选 PANW；为软件复利选 CRWD，但当前 47x 的 P/S 已经把“高质量”定价得很满。**

---

## 一、PQC 的钱花在哪：网络层是主战场，端点层是入口

PQC 迁移不是买一个算法库，而是一次跨应用、网络、终端、证书和硬件的“密码资产大扫除”。NSA 在 12 月 2 日的指引里把企业动作拆成三步：**盘点密码依赖、评估风险、实施缓解**。这三步对应的预算池并不一样。

更关键的是，NSA 明确点名了两个“硬件级”难题：**固件签名和硬件信任根在设备生命周期内很难更新，采购时不实现抗量子保护，可能导致持久漏洞和昂贵的硬件更换**。这句话直接把 PQC 预算引向网络设备、防火墙、VPN、固件和硬件刷新——也就是 PANW 的地盘，而不是纯软件端点。

| 预算项 | 具体花在哪 | PANW 的位置 | CRWD 的位置 |
|---|---|---|---|
| 密码资产发现 / CBOM | 流量探针、端点代理、CMDB 对齐 | **强**：NGFW + Prisma Access 遥测，能看到 TLS/IPsec 会话的算法 | **强**：Falcon 传感器覆盖 Windows/Linux/macOS 的证书与加密库 |
| 网络加密升级 | TLS 1.3 + ML-KEM、IPsec/VPN、SASE、负载均衡 | **最强**：NGFW、Prisma Access、PAN-OS 12.1 的 PQC 支持 | 弱：不终止网络加密 |
| 遗留 / IoT 设备 | 无法升级的设备和应用，需要网络边缘代理 | **强**：Cipher Translation Proxy 可把遗留流量实时转成 ML-KEM | 弱：无 Agent 的设备覆盖不到 |
| 固件 / 硬件信任根 | 防火墙、VPN、路由器的固件签名与安全启动 | **强**：NGFW 是硬件设备，天然落在硬件刷新预算里 | 弱：软件 Agent 不解决固件/信任根 |
| 证书 / 密钥生命周期 | PKI、HSM、CLM、代码签名 | 中：证书合规指导，不是 HSM/PKI 厂商 | 中：证书库存与到期管理 |
| 应用改造 / 数据重加密 | 应用代码、数据库、备份 | 弱：不是应用安全厂商 | 弱：不是应用安全厂商 |
| 合规 / 评估服务 | CNSA 2.0、NIST、DORA、NSM-10 | **强**：Quantum Readiness Assessment、Integrated Quantum Practices | 中：支持 OMB M-23-02 / NSM-10 报表 |

这张表的核心结论是：**PQC 预算沿着数据路径走，而数据路径先经过网络，再到端点。** 网络层的加密终止、协议升级和设备刷新是最大、最急的支出项；端点层的证书盘点很重要，但它是“发现”而不是“再加密”。这就是为什么 PANW 的收入弹性更大。

CRWD 并非没有机会。端点是最细粒度的密码资产来源：证书、密钥库、TLS 服务、加密库版本，只有 Agent 能看得清。NSA 的第一步“盘点”正好是 Falcon for IT 的强项。但盘点的预算是安全/IT 运营的小科目，远小于网络设备刷新和 SASE 升级。**CRWD 卖的是“地图”，PANW 卖的是“修路”。**

## 二、产品与披露：PANW 有“货架产品”，CRWD 有“功能包”

### PANW：把 PQC 做成了一个解决方案

Palo Alto 在 2026 年 1 月发布 **Quantum-Safe Security**，并计划于 1 月 30 日 GA。它是四段式方案：

1. **持续发现**：以 PAN-OS NGFW 和 Prisma Access 为传感器，摄取第三方 EDR、SIEM、CMDB 的数据，生成实时 CBOM。
2. **风险评估**：识别量子易受攻击的算法、证书、协议和硬件。
3. **修复**：给出硬件/软件升级建议；对无法升级的遗留设备，用 **Cipher Translation Proxy** 在网络边缘把流量实时重加密为 ML-KEM，不需要改一行代码。公司称其为“行业首创的实时密码翻译”。
4. **治理**：CBOM 漂移检测、弱密码阻断、NIST/FIPS 140-3/DORA 合规映射。

PAN-OS 12.1（Orion）也加入了 PQC 特性和 Quantum Readiness 评估；文档明确支持 ML-KEM/Kyber 的 PQC-Standard 模式。更重要的是，**PANW 的 10-Q 已经把 “Quantum-Safe Security” 列入 Prisma Access 的服务清单**——这说明它已经进入产品线，而不是实验室项目。当然，PQC 收入没有单独披露，具体贡献仍不透明。

### CRWD：把 PQC 做成了 Falcon for IT 的一个内容包

CrowdStrike 的路径不同。它在 NSA 12 月 2 日指引发布后发了一篇博文，讲 **Falcon for IT** 的 **Certificate Inventory + PQC Readiness** 内容包：

- 用现有 Falcon 传感器，在 Windows/Linux/macOS 上自动发现证书、密钥库、TLS 服务、加密算法和密钥长度。
- 生成 CBOM，标出 RSA/ECC/DSA 等量子易受攻击的资产。
- 用 IT 自动化做批量修复和验证。
- 支持 OMB M-23-02 / NSM-10 的报表要求。

这是一个真实的能力，但它有几个边界：**它依赖 Agent**，覆盖不了无代理的 IoT/OT 设备；**它不终止网络加密**，所以不承担 TLS/IPsec 的再加密；**它是 Falcon for IT 的一个内容包**，不是独立的 PQC 平台。最直接的证据是：**CRWD 的最新 10-Q 全文没有出现 “quantum” 一词**，而 PANW 的 10-Q 至少把 Quantum-Safe Security 列进了服务清单。这不代表 CRWD 不做 PQC，但说明 PQC 目前还不是它的收入叙事。

| 维度 | PANW | CRWD |
|---|---|---|
| 产品形态 | Quantum-Safe Security，独立解决方案 | Falcon for IT 的 Certificate Inventory + PQC Readiness 内容包 |
| 覆盖位置 | 网络加密边界（NGFW、Prisma Access、VPN） | 端点/服务器上的证书与加密库 |
| 遗留设备 | Cipher Translation Proxy，网络边缘代理 | 需装 Agent，覆盖不了无代理设备 |
| 固件 / 硬件信任根 | 可绑定 NGFW 硬件刷新 | 不涉及 |
| 合规映射 | NIST、FIPS 140-3、DORA | OMB M-23-02、NSM-10 |
| 收入披露 | 10-Q 列为 Prisma Access 服务，未单独披露 | 10-Q 未出现 quantum，未单独披露 |
| 先发节奏 | 2026-01 GA，比 12 月政策冲击早约 10 个月 | 2026-12 博文，快速跟进 |

**一句话：PANW 卖的是“PQC 迁移项目”，CRWD 卖的是“PQC 盘点功能”。** 前者的客单价、预算科目和续费粘性都更高。

## 三、财务弹性：PANW 吃收入，CRWD 吃利润率

两家公司的最新季度都截至 2026-10-31，但财年不同：PANW 是 FY2027 Q1，CRWD 是 FY2027 Q3。这个对比是干净的。

| 指标 | PANW FY27Q1 | CRWD FY27Q3 |
|---|---|---|
| 营收 | **$3.445B，+39.3%** | **$1.583B，+28.3%** |
| 增长质量 | 含 CyberArk 并表（2026-02-11 完成） | 有机增长，环比加速 |
| 毛利率 | 68.0% | **75.9%** |
| GAAP 经营利润率 | **2.8%** | 约 0%（经营亏损 $0.8M） |
| 单季 FCF | **$1.842B** | 约 $0.4–0.5B（TTM $1.61B） |
| RPO | **$21.0B** | $11.7B |
| 美国收入占比 | 62.4% | 64.7% |

几个关键点：

- **PANW 的 39.3% 不是有机增速。** CyberArk 在 2026 年 2 月 11 日并表，Q1 FY2027 是第一个完整包含 CyberArk 的季度；产品收入 +37%、订阅收入 +39.7% 都受到并表推动。10-Q 明确说，产品收入增长部分来自 CyberArk 的硬件和软件许可。有机增速没有披露，但肯定低于 39%。
- **PANW 的毛利率被硬件和并表摊销拖累。** 68.0% 的毛利率同比下降 6.2 个百分点；产品毛利率因供应链成本和 CyberArk 无形资产摊销而下降。PQC 如果推动 NGFW 硬件刷新，收入会增长，但毛利率可能继续承压。这是“收入弹性”的代价。
- **CRWD 的 28.3% 是完全有机的，而且环比加速**（Q2 为 +25.8%）。毛利率 75.9%，经营亏损从去年同期的 -$62M 收窄到 -$0.8M，接近盈亏平衡。它的净利润 $24M 主要来自利息收入，不是经营利润，但趋势是向上的。
- **PANW 的现金流更强。** 单季 FCF $1.842B，FCF 利润率 53.5%；CRWD 的 TTM FCF 约 $1.61B，FCF 利润率约 30%。PANW 的订阅/支持收入和账单模式带来了大量递延收入，现金生成能力远超其 GAAP 经营利润。
- **两者的 RPO 都很厚。** PANW $21.0B，其中 $9.4B 将在未来 12 个月确认；CRWD $11.7B，46% 将在未来 12 个月确认。backlog 不是瓶颈。

所以，**如果你要的是“PQC 带来增量收入”，PANW 的杠杆更大；如果你要的是“高质量、有机、利润率扩张”，CRWD 的财务结构更好。** 这不是一个“谁绝对更好”的问题，而是“你要什么”的问题。

## 四、估值与股价：市场已经投票，PANW 仍更便宜

先纠正一个关键的数据陷阱：**CRWD 在 2026 年 7 月 1 日完成了 4:1 拆股**。拆股后，CRWD 的流通股是 **10.306 亿股**（截至 2026-11-19），当前股价 $263.50；如果按拆股前的股本算市值，会得到一个小 4 倍的错误数字。市场上一些“CRWD 只有 11x P/S”的说法，正是用了未调整的股本/价格口径。

按拆股后的实际股本计算：

| 指标 | PANW | CRWD |
|---|---|---|
| 股价（2026-12-05） | $465.94 | $263.50 |
| 流通股 | 8.21 亿 | 10.306 亿 |
| 市值 | **约 $383B** | **约 $272B** |
| TTM 营收（至 2026-10-31） | $12.45B | $5.75B |
| **P/S** | **约 31x** | **约 47x** |
| TTM FCF | $4.27B | $1.61B（至 2026-07） |
| **P/FCF** | **约 90x** | **约 160–170x** |

结论很反直觉：**PANW 的 P/S 比 CRWD 低约三分之一，P/FCF 也低得多。** 这不是因为 PANW 增长慢——它的 headline 增速更高；而是因为它的收入基数是 CRWD 的 2.2 倍，市值却只有 1.4 倍。市场给 CRWD 的“纯软件、75% 毛利率、GAAP 转正”支付了很高的溢价。

股价表现也说明市场已经选边：

| 区间 | PANW | CRWD |
|---|---|---|
| 5 个交易日 | **+27.2%** | +23.1% |
| 21 个交易日 | **+34.1%** | +10.9% |
| 63 个交易日 | **+40.0%** | +25.4% |
| 1 年 | **+141.0%** | +104.0% |

在 11 月这波 PQC/NSA 冲击里，PANW 21 日涨 34%，CRWD 只涨 11%。市场把 PANW 当成“网络层 PQC 赢家”，把 CRWD 当成“端点侧跟随者”。这不是一个尚未被发现的主题；**相对赢家已经被交易得很拥挤**。但即便涨了这么多，PANW 的 P/S 仍低于 CRWD——这说明它的相对估值并没有因为上涨而变得离谱。

代币化通道方面，PANW 有 Ondo 的 **PANWON**（以太坊），CRWD 有 Ondo 的 **CRWDON**（以太坊）等映射产品；这些产品提供 24/7 敞口，但链上深度远小于纳斯达克现货，不构成价格发现的主要场所，也不改变上面的基本面判断。

## 五、情景与风险：CRWD 反超需要什么条件？

### 情景一：PQC 预算在 2027 年加速，网络层先花（基准，主观概率 60%）

NSA 的 12 月指引、CNSA 2.0 从 2027 年起对新采购的要求，都会把预算推向 2027 年。网络加密升级、SASE、NGFW 刷新和硬件信任根是最大科目，PANW 直接受益。PANW 的 Quantum-Safe Security 已经 GA，销售团队可以在 2027 预算周期里带着产品去谈；CRWD 的 PQC Readiness 更像是一个 attach/retention 功能，收入弹性小。

**结果：PANW 的收入增速和 RPO 继续跑赢，PQC 从“叙事”变成 FY2028 的增量收入；CRWD 仍能增长 25%+，但 PQC 不是主要驱动。**

### 情景二：PQC 从“网络设备”转向“软件/端点密码敏捷”（CRWD 反超，主观概率 25%）

如果企业的第一优先级是“先搞清楚密码资产在哪”，而不是“马上换防火墙”，CRWD 的 Falcon for IT 就有机会。它的优势是：不需要新硬件、不需要新 Agent、按端点/服务器覆盖、可以和现有的 Falcon 平台捆绑。若 CRWD 把 PQC Readiness 做成 Falcon for IT 的标准模块，并借助庞大的 Falcon 安装基础快速铺开，它可以用更低的客单价换取更高的覆盖面。

但这条路要成立，需要两个条件：**（1）PQC 预算从网络设备转向软件/服务；（2）CRWD 能把“盘点”卖出独立价值，而不是免费功能。** 目前没有证据表明这两点正在发生；CRWD 的 10-Q 甚至没有提 quantum。

**结果：CRWD 的 PQC 收入仍然很小，但估值故事可以从“端点安全”扩展到“密码敏捷平台”，多重估值可能维持/扩张。**

### 情景三：PQC 紧迫性消退，主题降温（主观概率 15%）

NSA 的 12 月 2 日声明虽然措辞紧迫，但它的动作框架仍是 NSS + CNSA 2.0 的迁移，而不是“Q-Day 已到”。如果 2027 年没有出现新的突破，预算可能推迟，主题降温。两家公司都会回撤，但 **CRWD 的 47x P/S 更脆弱**；PANW 的 31x P/S 和 90x P/FCF 也不算便宜，但它的 FCF 和更低的相对估值提供了一点缓冲。

**结果：PANW 相对抗跌，CRWD 的估值压缩更剧烈。**

### 主要风险

1. **PQC 收入不透明。** 两家公司都没有单独披露 PQC 收入；上述“受益”是从产品能力和预算池推导的，不是已实现的财务数据。
2. **竞争不止两家。** 网络层还有 Cisco、Fortinet、Check Point、Zscaler、Cloudflare、F5；PKI/HSM 层有 Thales、Entrust、DigiCert、Keyfactor。PANW 不是独占赛道。
3. **PANW 的并表与硬件风险。** CyberArk 整合、供应链成本、硬件毛利率下滑，都可能让“收入增长”无法转化为“利润增长”。
4. **CRWD 的估值风险。** 47x P/S、160x+ P/FCF，任何增速放缓或 PQC 叙事降温都会带来剧烈的估值压缩。
5. **主题已经涨了很多。** PANW 一年 +141%，CRWD +104%；5 日分别 +27%/+23%。在这个位置，仓位管理比选股更重要。

## 结论

**如果问题是“PQC 迁移对谁的生意更有利”，答案是 PANW。** 它拥有最靠近网络加密边界的产品、已经 GA 的 Quantum-Safe Security、能处理遗留设备的 Cipher Translation Proxy，以及更大的网络装机基础。PQC 的预算科目——NGFW/SASE 刷新、TLS/IPsec 升级、固件/硬件信任根、合规评估——正好落在它的收入池里。

**如果问题是“哪只股票更值得买”，答案要分两层：**

- **为 PQC 主题表达：PANW。** 它更直接，而且按拆股后口径，P/S 约 **31x**，反而比 CRWD 的 **47x** 便宜。市场已经把它选为赢家（21 日 +34% vs +11%），但相对估值还没有到离谱的程度。
- **为软件复利表达：CRWD。** 它的毛利率 **75.9%**、有机增速 **28.3%**、GAAP 经营利润率约 **0%**，业务质量确实更好；但 47x P/S 已经把这份质量定价得很满。除非你认为 PQC 会从网络层扩散到端点层的“密码敏捷”预算，否则 CRWD 是二等出口。

**底线：PQC 迁移是一个网络层先行的多年周期，PANW 是更纯粹、也更便宜的表达；CRWD 是更好的公司，但不是更好的 PQC 交易——至少在这个价格上。**

*以上为研究分析，不构成投资建议。*

**主要来源：** [NSA 12 月 2 日 PQC 指引](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)、[CNSA 2.0](https://www.nsa.gov/resources/cnsa-suite/)、[PANW Quantum-Safe Security 发布博文](https://www.paloaltonetworks.com/blog/2026/01/introducing-quantum-safe-security/)、[PANW Quantum-Safe 产品页](https://www.paloaltonetworks.com/quantum-safe)、[PANW 最新 10-Q](https://www.sec.gov/Archives/edgar/data/1327567/000132756726000033/panw-20261031.htm)、[CRWD PQC Readiness 博文](https://www.crowdstrike.com/en-us/blog/preparing-for-post-quantum-cryptography/)、[CRWD 最新 10-Q](https://www.sec.gov/Archives/edgar/data/1535527/000153552726000038/crwd-20261031.htm)、[CyberArk 交割公告](https://investors.paloaltonetworks.com/news-releases/news-release-details/palo-alto-networks-completes-acquisition-cyberark-secure--ai-era)。
