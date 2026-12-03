# Renaiss 与 Courtyard 三语复核

2026-12-02

以《Renaiss vs Courtyard：收藏品 RWA 的两种生意》为基线，将全文收录到博客「思考」。三语的七个主节、两张表和每家五项风险逐项对应。保留原稿对 Courtyard 经营深度及 Renaiss 金融化潜力的判断，并明确 Earn 的结算条件和指数产品的开发状态。

| 语言 | 成稿 | 优化前基线 | 逐行对照 |
| --- | --- | --- | --- |
| 简体中文 | [MDX](../../../content/blog/2026/thoughts/renaiss-courtyard-collectible-rwa-business-models.mdx) | [附件原稿](baseline.zh-CN.md) | [改前改后](comparison.zh-CN.diff) |
| English | [MDX](../../../content/blog/2026/thoughts/renaiss-courtyard-collectible-rwa-business-models-en.mdx) | [初稿](baseline.en.md) | [改前改后](comparison.en.diff) |
| 日本語 | [MDX](../../../content/blog/2026/thoughts/renaiss-courtyard-collectible-rwa-business-models-ja.mdx) | [初稿](baseline.ja.md) | [改前改后](comparison.ja.diff) |

## 数据与判断

- **Earn 的售出条件。** 将原稿的「60 天保底退出」修订为示例池 **60 天、48% APY**。卡售出才以 USDT 结算质押日 FMV 的 **90%** 加已赚收益。到期未售则可取回卡，领取锁定期收益。卖出看跌期权的类比限于固定成交结算价下的价格敞口。保留库存周转、期限错配和资金成本的判断。 [Renaiss Earn](https://www.renaiss.xyz/earn)
- **Courtyard 的托管与报价。** 2025-02-27 公告说明由 Brink’s 迁往特拉华州自营金库，帮助中心注明目前暂停接收外寄卡。保留 Brink’s 早期托管和种子轮关系。现行点对点市场费率为 0%，赎回处理费可于高峰加收。当前 FMV 现金报价有效 7 天。五年为自 2021 年起的经营历史，卡包、交易和赎回列为其间积累的经营记录。 [金库公告](https://courtyard.io/blog/post/introducing-the-courtyard-vault-adc65cca3c80) · [入库说明](https://help.courtyard.io/en/articles/11006165-vault-your-cards) · [回购说明](https://help.courtyard.io/en/articles/11955231-understanding-buyback-offers) · [赎回说明](https://docs.courtyard.io/courtyard/logistics-and-legal/asset-redemption-and-shipping)
- **规模的分子与分母。** 保留 $708.1M、$67.6M、$1.89M 及 $41.8M。近 30 天费用乘 12 为 $22.68M，约 $22.7M。以原稿取整的约 $708M 作分母，累计费用占比为 9.55%，包含卡包及市场活动。7 日销售额 $8.18M 分别除以 $32.05M、$8.95M，核得 25.5%、91.4%。$967K、21,117 笔、5,774 个买家地址、13,997 个持有人和 4.8 天平均持有期沿用原稿快照，缺精确截点和可重现的历史读数。 [DefiLlama](https://defillama.com/protocol/courtyard) · [周度报道](https://crypto.news/nft-sales-fall-20-percent-to-32-05m-courtyard-leads/) · [CryptoSlam](https://www.cryptoslam.io/courtyard)
- **Renaiss 披露口径。** $10M+ 是 2026-04-28 的平台成交报道，未独立验证全量链上成交。$30M+ 是 2026-08-31 的累计平台收入披露，继续保留原稿的毛口径理解，并注明公司没有说明成本和回购的会计处理。融资稿只写用户超 26 万，保留原稿的注册口径解释并注明无指标定义。$1.5M 与 $37M 是融资额，无法据此核定实际储备。 [4 月成交报道](https://www.kucoin.com/news/flash/renaiss-protocol-platform-volume-surpasses-10m-30-day-growth-hits-131-5) · [8 月披露](https://www.kucoin.com/news/flash/renaiss-platform-revenue-surpasses-30m-launches-first-fairness-verification-standard-for-blind-box-draws) · [融资稿](https://www.globenewswire.com/news-release/2026/06/18/3314360/0/en/renaiss-secures-1-5m-in-first-round-led-by-yzi-labs-to-build-trustless-infrastructure-for-real-world-collectibles.html)
- **分发与产品状态。** 核对 2026-11-25 接入 Binance Wallet 和四档 $28／$48／$88／$128，保留 Proof of Fair 与 Binance 分发的判断。Pokémon Top 50 是与 Asseto 公布的开发计划，最终条款待定。管理费和杠杆引擎保留为潜在收入与设计方向。 [Binance Wallet 公告](https://renaiss-protocol.medium.com/renaiss-binance-wallet-open-your-first-pack-and-find-your-next-favourite-1279cbd20c36) · [Asseto 合作公告](https://x.com/renaissxyz/status/2125925519334191389)

[来源核对与复算](source-checks.json)记录了数值输入、出处及原稿哈希。

## 表达复测

中文用 `lieflat-less-ai-tone` 做规则检测和逐条语义复核，改前 45 条、改后 29 条语义候选均有记录。以下是本篇读数。技能的配对语料只能作为比较背景，单篇命中无法推断作者身份。

| 项目 | 改前 | 改后 | 处理 |
| --- | ---: | ---: | --- |
| 反驳式转折 | 1 | 0 | 在原稿第 45 行直接写固定结算条件和两种到期结果 |
| 提示语冒号，正则 | 1 | 0 | 去掉结论前的空提示，保留短期与长期判断 |
| 结论提示冒号，语义复核 | 8 / 12 | 0 / 1 | 摘要、风险与结尾直接写比较结果。保留 1:1 比例 |
| 顿号并列候选 | 15 | 4 | 将收入与风险机制改成主体明确的动作，保留地名、分类及表内数据 |
| 同义换称 | 2 组 / 25 段 | 0 组 / 24 段 | 保留验证节点和平台收入的原始名称。两项研究参考分别为 0.49 与 0.83–0.86 次／段 |
| 最长明确承接 | 3 | 1 | 从原样式候选逐条判读。相邻来源链接遮蔽正文末句时标为无法判断 |
| 高度同构三连 | 0 | 0 | 新稿的一处粗筛由两步算术和口径说明组成，经复核为部分同构 |
| 全篇结构 | 句长 CV 0.567，双句同构 4.0／百段 | 句长 CV 0.473，双句同构 25.0／百段 | 如实记录结构变化。保留数字推导与双平台对照句 |

英文将赎回、资金来源和到期无成交的句子改为明确主体，避免平行结构把计划写成已运行产品。日文区分 FMV、到账利息和卡牌取回，明确未售时的付息主体。两版按本地语法完成，原稿及三语差异保存在上表。 [中文改前](tone-before.json) · [中文改后](tone-after.json) · [语义改前](semantic-before.json) · [语义改后](semantic-after.json)

## 验收

- 独立复核核对了三语表格、十项风险、收益结算、币种、时间范围和计算结果。按反馈明确 26 万的计数定义、日文付息主体及五年经营时点。
- `pnpm content:check` 通过，扫描 7,539 篇 MDX。最终 `pnpm build` 生成 8,421 个静态页面，导出检查通过。
- 三语成页均有 7 个二级标题、2 张表、14 条表格数据、一个可见语言下拉框及 19 个不同的来源链接。分类索引、语言分组、canonical、hreflang、旧链接和三语 RSS 逐一核对。[静态检查](static-checks.json)
