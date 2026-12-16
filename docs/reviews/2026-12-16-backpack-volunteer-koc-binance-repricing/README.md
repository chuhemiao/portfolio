# 三语优化与一致性复核报告：Backpack「志愿者奖励表」风波与 Binance KOC 渠道评估

- **发布日期**：`2026-12-16`
- **分类**：`thoughts`（思考类，不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`backpack-volunteer-reward-sheet-binance-koc-bounty-repricing`
- **三语文件**：
  - `zh-CN`：[backpack-volunteer-reward-sheet-binance-koc-bounty-repricing.mdx](../../../content/blog/2026/thoughts/backpack-volunteer-reward-sheet-binance-koc-bounty-repricing.mdx)
  - `en`：[backpack-volunteer-reward-sheet-binance-koc-bounty-repricing-en.mdx](../../../content/blog/2026/thoughts/backpack-volunteer-reward-sheet-binance-koc-bounty-repricing-en.mdx)
  - `ja`：[backpack-volunteer-reward-sheet-binance-koc-bounty-repricing-ja.mdx](../../../content/blog/2026/thoughts/backpack-volunteer-reward-sheet-binance-koc-bounty-repricing-ja.mdx)
- **留存基线与对比产物**：
  - 原稿/初稿基线：[baseline.zh-CN.md](baseline.zh-CN.md) · [baseline.en.md](baseline.en.md) · [baseline.ja.md](baseline.ja.md)
  - 逐行差异：[comparison.zh-CN.diff](comparison.zh-CN.diff) · [comparison.en.diff](comparison.en.diff) · [comparison.ja.diff](comparison.ja.diff)
  - 语气与语义检测：[tone-before.json](tone-before.json) → [tone-after.json](tone-after.json) · [semantic-before.json](semantic-before.json) → [semantic-after.json](semantic-after.json)
  - 来源与产物核验：[source-checks.json](source-checks.json) · [static-checks.json](static-checks.json)

---

## 1. 事实、链接与算术核验

- **本地查重**：仓库内仅有一篇 2026 年 6 月的 Backpack TGE 指南（`how-can-i-join-the-backpack-tge-and-what-s.mdx`），与本次 12 月 12 日「志愿者奖励表」风波及 Binance KOC/赏金渠道分析无重复。
- **外部链接实测（19 条去重外链 / 22 处引用）**：
  - **14 条直连 HTTP 200**：全部 9 条 X 原帖、`asksurf.ai`、`web3gua.com`、`take3.io`、`crypto.news`（FATF 审查）、`news.bitcoin.com`（Binance 年度 `$300M` 合规支出）。
  - **5 条 Binance 官方页返回 HTTP 202（AWS WAF JS 挑战）**：内容挖矿 FAQ、创作者任务台 FAQ、超级返佣规范、币安广场社区准则与币安天使博客均照留官方原链，并通过外部检索交叉佐证内容挖矿 20%/50% 分档、CreatorPad 积分池及反刷量/反 AI 洗稿规则。
- **事实与算术复核**：交叉佐证 Binance 每年约 `$300M` 合规支出、1,500 名合规人员（约四分之一员工）、`$10.53B` 欺诈拦截、313,000+ 执法请求、2026 年 10 月 29 日 `$6.3B` 史上最大热钱包被盗与 12 月 FATF 审查；逐项验算全部 7 组算术（`150/145,700 = 0.103%`、`98/14 = 7.0x`、`60,000/1,700 = $35.29`、BNB `−3.94%`、BTC `−6.57%`、BACKPACK `−8.10%`、`60,000 / 300,000,000 = 0.02%`），全部准确无误（详见 [source-checks.json](source-checks.json)）。
- **格式与边界窄修**：标题分隔符由 `—` 统一为全角冒号 `：`；中文多外链括号内分号改中圆点 `·` 避免人为拉高分号密度；三语摘要对 `$35/条` 均补全「按估算 / estimated / 推計」边界限定，与正文量级示意保持一致。

---

## 2. 中文去 AI 味前后对比（`lieflat-less-ai-tone` v2）

采用最小改动、信息守恒、结构保留原则，保留全部原始数据、专名、直角引号 `「」`、表格与 X 级已否决项（1 处表 3 引导句）。

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化与说明 |
|---|---:|---:|---|
| `翻案腔` | `0.416`（1 处） | `0.0` | 清零（L31 改为直接陈述） |
| `句首连接词` | `0.416`（1 处） | `0.0` | 清零（L37 去除 `因此，`） |
| `顿号并列≥3` | `3.745`（9 处） | `0.0` | 全部转为自然并列或逗号分句，信息零删减 |
| `过长前置定语` | `0.416`（1 处） | `0.0` | 清零（L80 拆短并独立成句） |
| 其余 5 项活跃规则 | `0.0` | `0.0` | 提示语冒号 / 起手式 / 当…时 / 前置话题壳 / 拟人化喻体保持 `0.0` |
| `空转句引列表(已否决)` | `0.416`（1 处） | `0.405`（1 处） | X 级已否决项（L62 表 3 引导句），按规范保留未动 |
| `破折号`（每千字） | `0.832`（2 处） | `0.0` | 全部替换为逗号或句号 |
| `分号`（每千字） | `13.317` | `1.621` | 下降 **87.8%**（剩余 4 处中 3 处位于紧凑表格单元格，正文仅保留 1 处末句分号） |
| 语义层结论提示冒号 | `6` 处 | `0` 处 | 全部清零 |
| `两句同构/百段` / `三句同构/百段` | `4.0` / `0.0` | `12.0` / `0.0` | `iso3 = 0`，`mtld粗估` 由 `1100` 升至 `1167` |

---

## 3. 独立三语复核与修订记录

独立只读研究代理（`Backpack KOC Trilingual Auditor`）对照 `baseline.zh-CN.md`、`source-checks.json` 及三语 MDX 全文开展两轮审查：

- **首轮审校结论**：`FAIL`（发现 **6 项阻断问题**：英文 4 项、日文 2 项；外加 8 项细节润色建议；数值、算术、22 条链接与 8 个带下划线账号首轮即 100% 对齐且零斜体误解析）：
  - **B1（英文 L20）**：分号后 `the allegations aimed at...` 缺主谓动词 → 改为 `the allegations targeted...`。
  - **B2（英文 L24）**：将「志愿者计划已运行半年多」误挂到表格主语 → 修正为 `tracked tweets promoting Backpack under a volunteer program that had been running for more than six months.`
  - **B3（英文 L42）**：`then package it` 存在悬垂动词主语歧义 → 改为 `with the output then packaged via a reward spreadsheet as "organic volunteer activity"`。
  - **B4（英文 L65）**：丢失中文 `未必` / 日文 `必ずしも` 限定边界 → 还原为 `so mid- and long-tail KOCs do not necessarily fall within its scope.`
  - **B5（日文表 2 L55）**：清除中式直译 `クリエイタータスク台` 与正文唯一全角冒号 `：` → 改为 `| CreatorPad | ... | 単回プールは8,600,000 ROBO、2,390,000 BABY、12,058,823 VANRYなど |`。
  - **B6（日文 L89）**：清除 `增量会落在四处` 的中式直译 `増分は4つの領域に落ちる` → 改为 `増分が生じるのは4つの領域である。`
  - **同步落地 8 项润色**：三语摘要统一补全 `$35` 估算口径；中文顺滑 L22 统计项标点、消除 L40 `一份` 重复及 L89 逗号连写；英文统一 `payment trails`、`80% or more`、`self-reported`、`Unsourced critical posts`、`no material rewards`、`fake-engagement detection`，拆分 L87 长句并收紧 L97；日文统一 `証拠の境界`、`再評価`、`出回り`、`いずれも確認されていない`、`物質的報酬なし`、`返還請求条項` 与 `上昇幅`。
- **二轮终审结论**：**`PASS`**（全部 6 项阻断问题与 8 项润色均已核验通过，零回退）。

---

## 4. 三语结构与产物校验汇总

| 检查项 | `zh-CN` | `en` | `ja` | 结论 |
|---|---:|---:|---:|---|
| 文件行数 / H2 小标题 / 正文段落 | `98` / `7` / `24` | `98` / `7` / `24` | `98` / `7` / `24` | 完全一致 |
| 表格数 / 表格总行数 | `3` / `17` | `3` / `17` | `3` / `17` | 完全一致 |
| 外部链接数（去重） | `22`（`19`） | `22`（`19`） | `22`（`19`） | 完全一致 |
| 加粗 `<strong>` / `<em>` / `<del>` / ASCII `~` | `14` / `0` / `0` / `0` | `14` / `0` / `0` / `0` | `14` / `0` / `0` / `0` | 零异常（8 个账号下划线零误斜体） |
| Zstd 打包块（Block 482）解压校验 | `13,089 B` | `15,370 B` | `17,927 B` | 三语语言分组与 HTML 完整 |
| `blog-0001.xml` sitemap & `hreflang` | 含 `zh-CN`/`en`/`ja`/`x-default` | 同左 | 同左 | 通过 |
| RSS（主源 + 分语种源）& `llms*.txt` | `rss.xml` + `rss-zh-CN.xml` + `llms*.txt` | `rss.xml` + `rss-en.xml` + `llms*.txt` | `rss.xml` + `rss-ja.xml` + `llms*.txt` | 语种隔离准确 |

### 仓库命令校验结果

- `pnpm content:check`：`PASS`（扫描 `7,623` 篇 MDX）
- `pnpm typecheck`：`PASS`（`tsc --noEmit` 零错误）
- `pnpm build`：`PASS`（增量编译 3 篇 `0.46s`，缓存命中 `7,620`，Zstd 块复用 `482/483`，`next build` + `check-i18n.mjs` 通过）
- `pnpm test`：`PASS`（`407/407` 通过，`0` 失败）
- 未启动开发/预览服务器，未打开浏览器，未自动提交。
