# 全球 U 卡与稳定币支付产业研究三语复核

2026-12-03

完整报告收录于「研究」，保留原稿的 15 章、66 个编号小节及最终结论。研究地图增加一个支付专题入口，三种语言各自链接全文。附件中的图表文字和交互模型整理为表格及可复算公式。[附件原稿](original.zh-CN.txt)

| 语言 | 成稿 | 优化前基线 | 逐行对照 |
| --- | --- | --- | --- |
| 简体中文 | [MDX](../../../content/blog/2026/research/global-crypto-card-and-stablecoin-payment-industry-research.mdx) | [结构整理稿](baseline.zh-CN.md) | [改前改后](comparison.zh-CN.diff) |
| English | [MDX](../../../content/blog/2026/research/global-crypto-card-and-stablecoin-payment-industry-research-en.mdx) | [初译](baseline.en.md) | [改前改后](comparison.en.diff) |
| 日本語 | [MDX](../../../content/blog/2026/research/global-crypto-card-and-stablecoin-payment-industry-research-ja.mdx) | [出典を揃える前の訳稿](baseline.ja.md) | [変更前後](comparison.ja.diff) |

## 市场数据与模型

- **原稿时点和更新数据。** 保留 DefiLlama 12 月 2 日市值快照 2,785.23 亿美元及币种明细，标注原截取时点无法精确复现。Castle Labs 12 月 1 日快照的 12 个具名项目仍按原顺序列示，5.377 亿美元未归属额及 RedotPay 的发行方披露单独说明。11 月追踪消费展示值 14.78 亿美元乘 12 为 177.36 亿美元，原模型保留用 14.8 亿美元取整值获得的 177.6 亿美元基准。三语分别注明充值、消费、结算及营收等七种统计指标。 [DefiLlama](https://defillama.com/stablecoins) · [Paymentscan](https://paymentscan.xyz/cards) · [Castle Labs 快照](https://castlelabs.io/research/crypto-cards) · [SpendNode 月报](https://www.spendnode.io/crypto-cards/stats/november-2026/)
- **Visa 与实际支付。** 保留 Visa 财年第二季度 160 个以上关联卡项目及 9 月披露的结算年化超 200 亿美元。补入 10 月 27 日的 225 个以上计划、约 500 万张卡、50 多个市场及结算年化超 250 亿美元。McKinsey 与 Artemis 的 3,900 亿美元实际支付和 2,260 亿美元 B2B 支付同用 2025 年 12 月活动年化口径。 [Visa 9 月披露](https://www.visa.com/en-us/thought-leadership/innovation/onchain-settlement-financing) · [Visa 四季度业绩会](https://docs.publicnow.com/viewDoc?filename=40687%5CEXT%5C4FFA44735C9F7EFC41518BD6A0D626EACC2FB1C8_AF8D2AE744A5CE2F749E1575417A4E339963917A.PDF#page=6) · [McKinsey 与 Artemis](https://www.mckinsey.com/industries/financial-services/our-insights/stablecoins-in-payments-what-the-raw-transaction-numbers-miss)
- **经营与 2030 年情景。** 保留 100 美元消费的分配例、四种用户规模及三种经营情景。从 **−19,000 美元**的示例贡献反推，每月 1,000 名新客、每人 CAC 15 美元。以 3,200,000 美元月消费、0.5% 贡献率、20,000 美元固定成本复算盈亏平衡 21,875 人。30 天计月、三天覆盖及 30% 缓冲对应 416,000 美元备付金。25%／50%／75% 的 CAGR 按四年复利得到约 434 亿、899 亿、1,666 亿美元，保留另按活跃用户和人均支出推算的三组数据。[来源与算式存档](source-checks.json)

## 发卡、API 与监管

- **供应商范围。** 保留 25 家候选、七家选型矩阵以及品牌关系表。Reap 和 StraitsX 的 100 多个市场是扩展计划或能力范围。Nium 与 Coinbase 的公开合作覆盖 USDC 支付等场景。法定发行主体按地区和持卡协议判断。 [Reap 与 Visa](https://reap.global/newsroom/reap-visa-launch-100-markets-stablecoin-card-program) · [Visa 与 StraitsX](https://www.visa.com.sg/about-visa/newsroom/press-releases/straitsx-partners-visa-to-expand-its-reach-to-over-100-markets-globally-on-stablecoin-backed-card-programmes.html) · [Nium 与 Coinbase](https://www.nium.com/newsroom/nium-coinbase-usdc-global-payments)
- **技术与停卡边界。** 逐项核对 Immersve 的资金、授权及通知模型。Kulipa 按旧接入文档保留端点、请求和事件，注明旧计划停运、新签约和生产可用性待核实。Google Pay 的单项参考与接入指南存在路径差异，两家 API 均为文档复核，沙箱联调留待实际接入。Gnosis 的旧卡授权与旧 Web App 除提款外的功能于 12 月 20 日 23:59 UTC 终止，Safe 提款无截止日。 [Immersve 资金协议](https://docs.immersve.com/guides/custodial-funding-protocol/) · [Kulipa 接入指南](https://kulipa.readme.io/reference/onboarding-flow) · [Kulipa Google Pay 单项参考](https://kulipa.readme.io/reference/generategooglepaytokenizationdata) · [Gnosis Pay 正式通知](https://help.gnosispay.com/articles/1452055581-formal-notice-closure-of-the-gnosis-pay-web-app-and-card-21-september-2026)
- **生效日与对价。** OCC 最终规则于 2027 年 1 月 18 日生效。区分 EBA 针对部分 EMT 支付服务的 2026 年 3 月 2 日节点与 MiCA 既有服务商最长过渡期。新加坡 9 月文件是修法咨询。将 Reap 的 6 亿美元和 BVNK 的 18 亿美元均按交易对价上限披露，BVNK 金额内含最高 3 亿美元或有对价。 [OCC](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html) · [EBA](https://www.eba.europa.eu/publications-and-media/press-releases/eba-advises-national-authorities-actions-take-end-transition-period-under-its-no-action-letter) · [MAS](https://www.mas.gov.sg/news/media-releases/2026/mas-consults-on-legislative-amendments-to-implement-stablecoin-regulatory-framework) · [Payward](https://www.payward.com/press-release/payward-acquires-reap) · [Mastercard](https://www.mastercard.com/us/en/news-and-trends/press/2026/march/Mastercard-to-acquire-BVNK-to-connect-on-chain-payments-and-fiat-rails.html)

## 表达复测与三语一致性

中文基线先从附件恢复章节、表格及代码块。语义检测器每轮最多导出 60 条换称和 60 条衔接候选，两轮各自导出的 140／130 条候选均留存判读。链接、表格复位及个别图注改为正文会影响全稿段落计数。 [改前检测](tone-before.json) · [改后检测](tone-after.json) · [改前语义](semantic-before.json) · [改后语义](semantic-after.json)

| 指标 | 改前 | 改后 | 处理 |
| --- | ---: | ---: | --- |
| 反驳式转折 | 7 | 0 | 直接写出全球账户、发行依赖和运营要求 |
| 提示语冒号 | 1 | 0 | 改成实际支付渗透率判断 |
| 语义冒号 | 1 个结论提示／20 条 | 0 个结论提示／10 条 | 直接交代开卡、争议与售后边界，保留时间和来源标签 |
| 前置话题壳、当…时从句、句首连接词 | 2／2／9 | 0／0／0 | 保留时间条件、法规主体和因果关系 |
| 顿号并列候选 | 166 | 160 | 机构清单、行业角色、API、法规与表内字段继续列全 |
| 同义换称，抽查 60 段 | 1 | 1 | 原图注及混合支付架构在同段保留对应关系 |
| 明确承接，抽查 60 条 | 42 | 34 | 表格和换节影响相邻段落的抽取，按各轮样本记录 |
| 句长变异系数 | 0.530 | 0.554 | 只记录变化，维持 15 章结构和技术说明 |

英文用同一金额单位区分追踪消费与年化规模，校正 $10.8B 的范围及发卡方称谓。日文将 DefiLlama 表中的「供給額」校正为「時価総額」，同步授权截止、提款条件和 UTC 时点。独立复核核对了两次 Visa 披露、暂未验证的供应商能力、模型算式和三语判断。原稿的 14 项创业评分、八个产品设计与三条战略路径均保留。

## 静态交付

- `pnpm content:check` 扫描 7,545 篇 MDX，`pnpm build` 生成 8,427 个静态页面。三语各 70 张表，核对了研究地图入口、分类、canonical、hreflang、语言下拉框、旧链接、同语言的相关阅读和三语 RSS。[静态检查](static-checks.json)
- 研究地图标记为 PayFi，registry 新增一个源语条目，保留原候选库。Logo 检查通过，专题沿用文字图标。项目型深度审计的长度、证据数量与表格检查通过，章节项仍标记待升级。此次保留产业报告的章节结构。[深度审计结果](project-depth-check.json)
