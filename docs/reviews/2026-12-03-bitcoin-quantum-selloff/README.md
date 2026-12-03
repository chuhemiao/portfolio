# 比特币与 Q-Day 三语复核

2026-12-03

本篇作为新的「思考」收录，并按语言链接到同日讨论全球密码迁移的 Q-Day 专题。三语保留原稿的三段风险判断、三档主观情景和四项观察指标。中文基线为附件原文。英文、日文基线为事实校对后的完整初译。

| 语言 | 成稿 | 基线 | 逐行对照 |
| --- | --- | --- | --- |
| 简体中文 | [MDX](../../../content/blog/2026/thoughts/bitcoin-quantum-risk-market-selloff-q-day.mdx) | [附件原稿](baseline.zh-CN.md) | [改前改后](comparison.zh-CN.diff) |
| English | [MDX](../../../content/blog/2026/thoughts/bitcoin-quantum-risk-market-selloff-q-day-en.mdx) | [初译](baseline.en.md) | [改前改后](comparison.en.diff) |
| 日本語 | [MDX](../../../content/blog/2026/thoughts/bitcoin-quantum-risk-market-selloff-q-day-ja.mdx) | [編集前の訳稿](baseline.ja.md) | [変更前後](comparison.ja.diff) |

## 事实与数据校对

- **分开密码研究和迁移声明。** 将 HAWK 的密码分析成果及约 **60 小时**发现、开发和验证过程归到 **7 月 28 日**公布的研究。NIST 状态页记录 HAWK 随后退出补充签名评选。**11 月 30 日**另有四篇格论文。CIRG 的评估限定在特定格问题和参数。**12 月 2 日**美国三机构声明与八家公司声明分别列示。Matthew Prince 的表态按公开报道转述，并区分表态、简报内容与实证证据。NVIDIA 公告的 **最高 13,000 倍**限定为量子纠错的解码研究基准。 [Anthropic HAWK 研究](https://www.anthropic.com/research/discovering-cryptographic-weaknesses) · [NIST 候选状态](https://csrc.nist.gov/projects/pqc-dig-sig/round-3-additional-signatures) · [CIRG](https://cirg.org/statements/1/) · [美国联合声明](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [产业联合声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)
- **统一市场窗口和分母。** 使用 Binance 标为 **2026-12-03 09:30 UTC** 的 5 分钟 K 线收盘 **55,288.26 USDT**，24 小时、7 天、90 天分别跌 **7.6%、9.1%、31.8%**。四小时内从 **58,940.01** 到 **56,010.98 USDT**，回报为 **−4.97%**。统一用 24 小时起点计算，三个子区间分别约为 **−1.54、−4.89、−1.21 个百分点**。该分段只依据时序。保留附件引用的 CoinGlass 两档清算快照并标注来源口径，复核恐慌贪婪指数 **13** 和美国现货 BTC ETF 截至 11 月 30 日的 30 天 **62.04 亿美元**净流出。 [Binance 5 分钟线](https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=5m&startTime=1796203800000&limit=289) · [Alternative.me](https://alternative.me/crypto/fear-and-greed-index/) · [CF Benchmarks](https://docs.cfbenchmarks.com/Monthly%20Recap%20-%20November%202026.pdf#page=18)
- **保留链上信号的证据边界。** 附件所引财经快讯的 **1,449 BTC**与 ChainCatcher 的 **999 BTC**分列，两组样本可能重叠。按报道保留向 Kraken 和 Coinbase Institutional 转入约 **7,315 BTC**，以当时的报价估值约 **4.28 亿美元**。交易所流入只表明去向，托管升级属于待证解释。约 **300 BTC** 的矿工异动、**8,250 BTC** 关联估算和归属按附件所述保留，并标明还缺可独立核验的资料。 [ChainCatcher 链上与市场报道](https://www.chaincatcher.com/en/article/2309871)
- **明确公钥敞口和迁移阶段。** Glassnode 在 **5 月 20 日**与 **11 月 10 日**的观察值分别为 **604 万（30.2%）**与 **712 万 BTC（35.4%）**，按同一市场快照估值约 **3,339 亿**和 **3,937 亿美元**。**192 万 BTC**为 5 月结构性公钥暴露，包含早期输出、裸多签和 Taproot，无法用这个数字推算遗失密钥的余额。两项 BIP 仍是草案。Fireblocks 的 **约 3 美元**是研究方案的每次 GPU 计算成本，另有矿工费。 [Glassnode 5 月研究](https://research.glassnode.com/measuring-bitcoins-quantum-exposed-supply/) · [Glassnode 11 月更新](https://x.com/glassnode/status/2120148394287280471) · [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) · [BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki) · [Fireblocks PQB](https://www.fireblocks.com/blog/post-quantum-bitcoin-pqb-launch)
- **校正技术时间表和共识议题。** GAO 的 **2030 年代**是转述专家的可能窗口。Scott Aaronson 的 **2028 年美国大选前**针对小规模容错 Shor 演示。中本聪在 2010 年谈论的是假设 SHA-256 失效后的链历史共识，不同于签名迁移。保留原文对协议治理的判断，并补上使用新地址时仍需考虑输出类型、公开密钥和花费过程的限制。 [GAO](https://www.gao.gov/products/gao-27-108740) · [Aaronson 澄清](https://scottaaronson.blog/?p=9344) · [中本聪原帖](https://satoshi.nakamotoinstitute.org/posts/bitcointalk/119/) · [Fireblocks 暴露说明](https://www.fireblocks.com/blog/bitcoin-bunker-mode-public-key-exposure)

[来源与复算记录](source-checks.json)留有行情锚点、按统一分母计算的区间变化、未独立回放数据的来源状态和敞口估值。保留 **60%、25%、15%** 三个主观权重、**53,000–60,000 美元**的基准区间和 **40,000 美元以下**的尾部情景。**53,000 美元**按作者采用的实现价格估计作为情景参照。

## 表达复测

中文用 `lieflat-less-ai-tone` 执行两次扫描。脚本提取了改前 **31** 条、改后 **26** 条语义候选。新增文字用于区分几个日期、价格分母及签名迁移方案适用范围。

| 项目 | 改前 | 改后 | 处理 |
| --- | ---: | ---: | --- |
| 翻案句式 | 2 | 0 | 直接写短期情景和可验证的资金去向 |
| 结论型正文冒号 | 1／6 | 0／1 | 改为描述证据和判断，改后候选是 UTC 时刻 |
| 有同义换称的候选段 | 3／13 | 0／12 | 统一密码研究、迁移、跌幅和敞口等术语，改前共 4 次换称 |
| 顿号并列候选 | 8 | 4 | 保留并列输出类型、统计指标等必要枚举 |
| 序数标题 | 5 | 5 | 维持章节次序 |
| 句长变异系数 | 1.036 | 0.454 | 文本和结构统计均存档。改后两条三连候选逐条判断均无高度同构 |
| 最长可判定的承接链 | 5 | 2 | 两轮各有 2 个段间候选的前句只截取到来源标签 |

改后「反映／说明」粗筛对应价格反应与风险规模两个不同指向。保留具体表述。 [改前检测](tone-before.json) · [改后检测](tone-after.json) · [改前语义](semantic-before.json) · [改后语义](semantic-after.json)

## 三语一致性

英文把四小时回报和同一分母下的「百分点」分开。日文核对美元的億、万单位及两次暴露观察的时点。独立复核逐段核对数据、单位和比较关系，并同步明确 HAWK 涉及对候选方案的密码分析。结论保留作者对「大部分事件冲击已反映在行情中」的主观判断。三语各有 7 节、3 张表、4 项观察指标和 31 处来源引用。三份差异均从对应基线重放并核对成稿。

## 内容与构建检查

- `pnpm content:check` 通过，校验 7,557 篇 MDX。
- `pnpm build` 通过，生成 8,439 个静态页面，导出检查覆盖 717 个本地化页面、文章与旧链接和三语 RSS。
- 静态产物通过语言分组、canonical、hreflang、单一语言下拉菜单、博客和「思考」分类、同语专题链接、旧链接及 RSS 检查。 [静态核验](static-checks.json)
