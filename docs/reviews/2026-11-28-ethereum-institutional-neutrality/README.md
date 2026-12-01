# Ethereum Institutional 中立性三语复核

2026 年 11 月 28 日 · 博客「思考」

| 语言 | 基线 | 前后差异 | 成稿 |
| --- | --- | --- | --- |
| 简体中文 | [原稿](baseline.zh-CN.md) | [简中差异](comparison.zh-CN.diff) | [简中 MDX](../../../content/blog/2026/thoughts/ethereum-institutional-neutrality-eth-treasury.mdx) |
| English | [英文初稿](baseline.en.md) | [英文差异](comparison.en.diff) | [英文 MDX](../../../content/blog/2026/thoughts/ethereum-institutional-neutrality-eth-treasury-en.mdx) |
| 日本語 | [日文初稿](baseline.ja.md) | [日文差异](comparison.ja.diff) | [日文 MDX](../../../content/blog/2026/thoughts/ethereum-institutional-neutrality-eth-treasury-ja.mdx) |

## 数据与判断

- **治理与融资。** 核实 11 月 25 日为等待名单开放日。EI 负责平台，两家财库公司提供锚定资金，Lee 与 Chalom 列在董事会。保留 7 月 29 日融资、四个锚定出资方和 100 多位生态支持者。后一个数字涵盖出资及其他支持。EthLabs 的研究隔离按其公开安排描述，EI 是否有可比制度仍待披露。 [平台公告索引](https://ethereuminstitutional.org/research) · [治理页](https://ethereuminstitutional.org/governance) · [融资公告](https://www.ethereuminstitutional.org/blog/ecosystem-supporters/) · [EthLabs 公告](https://www.prnewswire.com/news-releases/ethlabs-founded-by-former-ethereum-foundation-contributors-and-funded-by-bitmine-sharplink-and-joe-lubin-launches-to-accelerate-ethereums-institutional-supercycle-302806705.html)
- **资产估值。** 保留原稿报价、峰值、市值及 0.85／0.73 倍。倍数明确以 ETH 资产估值为分母，普通股 NAV 需另计其他资产、负债与优先股。统一按 1,680 美元／ETH 重估，算得约 0.850／0.724。BitMine 的 104 亿美元是跨期情景估算。SharpLink 的约 13.7 亿美元只计原生 ETH，表内 ETH 等值使用约数，精确计算需要 LST 换算比。 [复算与来源](source-checks.json)
- **BitMine 财报。** 10-K 的年度末股数为约 6.133 亿股，原稿约 6.26 亿股是 11 月 4 日的股数。保留 63 亿美元净亏、62 亿美元 ETH 未实现损失、60 亿美元累计赤字、3.951 亿股 ATM 和 132 亿美元募资毛额。按 3.5 亿美元优先金额及 9.5% 计算，年股息 3,325 万美元。管理层估计质押年化收入约为该项的 7.4 倍。每 40 美元 ETH 价格波动对应约 2.44 亿美元资产变动。 [BitMine 10-K](https://www.sec.gov/Archives/edgar/data/1829311/000162828026072846/bmnr-20260831.htm) · [11 月披露](https://www.sec.gov/Archives/edgar/data/1829311/000149315226053668/ex99-1.htm)
- **SharpLink 财报。** 6,231.8 万美元是前九个月加密资产损益小计的亏损额，净亏为 3.28392 亿美元。原稿的 6.77 亿美元对应第三季度未实现收益，三季度净利润另列约 7.514 亿美元。保留 9 月末现金和原生 ETH 的取得成本及公允价值。 [SharpLink 10-Q](https://www.sec.gov/Archives/edgar/data/1981535/000149315226050483/form10-q.htm)
- **平台边界。** 11 月 24 日评估的 JSON 含 115 条记录和 86 个机构，各条均有来源和首次观察时间。目录的质押类别实数为 16，更新原稿的「20+」。两家赞助商在出资人栏，相关商业服务在质押类别里暂无列项。等待名单的资料用途与 Forum 报名的赞助商共享条款分别表述。 [部署数据](https://ethereuminstitutional.org/data/deployments.json) · [生态目录](https://ethereuminstitutional.org/ecosystem) · [隐私政策](https://ethereuminstitutional.org/privacy)
- **银行与情景。** 保留四项尽调影响、三种路径和六个触发信号。Kendrick 的行业评价、机构采购、EI 自报的 Forum 规模及公司高管对 EIP-8363 草案的立场均明确归属。原稿对赞助商影响的基准判断保持条件性。 [EI 成立公告](https://www.prnewswire.com/news-releases/ethereum-institutional-launches-as-independent-non-profit-to-bring-institutional-finance-onchain-at-scale-302815328.html) · [Kendrick 报道](https://www.theblock.co/news/ecosystems/2026-07-01-neutral-counterpart-bitmine-sharplink-joe-lubin-back-ethereum-institutional-non-profit-406920) · [EIP-8363](https://eips.ethereum.org/EIPS/eip-8363)

## 表达复测

简中将「软性自救」落到选题和机构接触，把财务结论建立在分母、时间与单位上。英文分别表述两家公司的董事席位与市值折价，日文明确每股净资产的稀释条件和关联产品的准入场景。三语保留作者对直接抬升币价的低概率判断，并保留营销为明确公开职能这一事实。

| 项目 | 改前 | 改后 |
| --- | ---: | ---: |
| 翻案腔（脚本） | 4 | 0 |
| 结论提示冒号（语义） | 4 | 0 |
| 顿号并列（脚本） | 14 | 11 |
| 同义重命名（次数／候选段） | 1／12 | 0／18 |
| 最长明确承接（候选接口） | 2 | 5 |
| 高度同构三连（语义） | 0 | 0 |
| 句长变异系数 | 0.976 | 0.966 |

保留机构名称、披露事项和利益冲突清单。改后的「对赞助商而言」限定机构网络的商业价值适用谁，作为必要视角保留。补充财务口径后篇幅增加，31 条改前候选和 35 条改后候选均逐条留存。统计用于版本对比。 [改前检测](tone-before.json) · [改后检测](tone-after.json) · [改前语义](semantic-before.json) · [改后语义](semantic-after.json)

## 验收

- 独立复核财务单位、公司角色、情景与观察条件，并采纳摘要中币价推广、估值分母与产品准入三处窄修。
- `pnpm content:check` 通过，共 7,530 篇。`pnpm build` 通过，生成 8,412 个静态页面。构建报告五处既有的 Turbopack 文件匹配范围警告。
- 三语各有 7 节、两张表（10 与 3 行）、4 项摘要、4 项银行后果、6 条观察项，以及顺序一致的 23 个来源链接。核对了 Thoughts 分类、博客列表、canonical、共 9 个语言对应链接、每页 1 处可见语言下拉、同语 RSS 及旧入口。
