# 三语优化与一致性复核报告：Hyperliquid 抗量子签名（`slhAuth` 可选性与合规边界）

- **发布日期**：`2026-12-15`
- **分类**：`thoughts`（思考类，不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`hyperliquid-post-quantum-slhauth-optionality-compliance`
- **三语文件**：
  - `zh-CN`：[hyperliquid-post-quantum-slhauth-optionality-compliance.mdx](../../../content/blog/2026/thoughts/hyperliquid-post-quantum-slhauth-optionality-compliance.mdx)
  - `en`：[hyperliquid-post-quantum-slhauth-optionality-compliance-en.mdx](../../../content/blog/2026/thoughts/hyperliquid-post-quantum-slhauth-optionality-compliance-en.mdx)
  - `ja`：[hyperliquid-post-quantum-slhauth-optionality-compliance-ja.mdx](../../../content/blog/2026/thoughts/hyperliquid-post-quantum-slhauth-optionality-compliance-ja.mdx)
- **留存基线与对比产物**：
  - 原稿/初稿基线：[baseline.zh-CN.md](baseline.zh-CN.md) · [baseline.en.md](baseline.en.md) · [baseline.ja.md](baseline.ja.md)
  - 逐行差异：[comparison.zh-CN.diff](comparison.zh-CN.diff) · [comparison.en.diff](comparison.en.diff) · [comparison.ja.diff](comparison.ja.diff)
  - 语气与语义检测：[tone-before.json](tone-before.json) → [tone-after.json](tone-after.json) · [semantic-before.json](semantic-before.json) → [semantic-after.json](semantic-after.json)
  - 来源与产物核验：[source-checks.json](source-checks.json) · [static-checks.json](static-checks.json)

---

## 1. 事实、链接与算术核验

- **本地查重**：与 `2026-12-08` 路线图思考（`hyperliquid-post-quantum-roadmap-hype-holders-trust-option`）主题区隔清晰；本文聚焦验证者 `@janklimo` 于 12 月 12 日发现的节点可选字段 `slhAuth`（SLH-DSA-128s）、字节与吞吐物理约束以及机构托管四项控制测试。
- **外部链接实测（15 条去重外链 / 17 处引用）**：
  - **12 条直连 HTTP 200**：Hyperliquid 官方 X、`@janklimo` X、Open Quantum Safe、Hyperliquid Exchange API 文档（实测未见 `slhAuth`）、Hyperliquid Python SDK `signing.py`（实测 `slhAuth` 命中数为 `0`）、Hyperliquid 官网、NIST 2025 SPHINCS+ PDF、BitGo HYPE 托管公告、TradingView/NewsBTC（Grayscale BitGo）、Anchorage Digital PQC 战略公告（原文直接核实 `all four NIST-finalized post-quantum signature algorithms` 与 `Turnstile`）、Crypto.news（Sui v145）、TradingView/CoinMarketCal（Aptos AIP-137）。
  - **3 条反爬/限流拦截页（原链照留并独立佐证）**：`etfs.grayscale.com/hypg`（429 Vercel Security Checkpoint）、`investors.bitgo.com/...`（403 Cloudflare，已通过网络检索佐证 BitGo 与 Silence Laboratories 的 ML-DSA FIPS 204 MPC 模拟）、`techflowpost.com/.../helius-2027`（403 Cloudflare，已独立佐证 NEAR ML-DSA-65 与 Fireblocks 真实账户轮换及 HyperCore 架构事实）。
- **算术与参数复核**：逐项验算全部 10 组字节、带宽与吞吐公式（`7,856 / 65 = 120.86x`、`644,740,090 / 3.1e9 = 0.208 s ≈ 5 签/秒`、`20–38 笔/批 → 100–190 笔/秒`、`1k/10k/200k 笔/秒 → 7.86 MB/s (63 Mbps) / 78.6 MB/s (628 Mbps) / 1.57 GB/s`、`200k × 0.07 s = 1.4 万笔/块 → 110 MB`）及 FIPS 205/204 参数字节尺寸，全部准确无误（详见 [source-checks.json](source-checks.json)）。
- **格式与边界窄修**：将标题分隔符由 `-` 统一为全角冒号 `：`，修正文末 `**底线判断.**` 英文句点，不改动原文任何数据或核心判断。

---

## 2. 中文去 AI 味前后对比（`lieflat-less-ai-tone` v2）

采用最小改动、信息守恒、结构保留原则，保留全部原始数据、专名、表格、清单结构及 X 级已否决项（5 处正常表格/清单引语）。

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化与说明 |
|---|---:|---:|---|
| `翻案腔` | `1.528`（4 处） | `0.0` | 全部清零（L5、L32、L50、L95 改为直接陈述） |
| `提示语冒号` | `0.764`（2 处） | `0.0` | 全部清零（L11 `结论：` 与末节 H2 `结论：` → `定性：`） |
| `顿号并列≥3` | `4.966`（13 处） | `0.0` | 全部转为自然并列或短句，数据与要点零删减 |
| 其余 6 项活跃规则 | `0.0` | `0.0` | 起手式 / 当…时 / 前置话题壳 / 句首连接词 / 过长前置定语 / 拟人化喻体均保持 `0.0` |
| `空转句引列表(已否决)` | `1.91`（5 处） | `1.857`（5 处） | X 级已否决项（正常表格与清单引导句），按规范保留未动 |
| `破折号`（每千字） | `3.82`（10 处） | `0.0` | 全部替换为括号、逗号或句号 |
| `分号`（每千字） | `9.931` | `4.085` | 下降 **58.9%**（剩余 11 处中 10 处位于紧凑表格单元格，正文仅保留 1 处对称对比分号） |
| 语义层结论提示冒号 | `9` 处 | `0` 处 | 全部清零 |
| `两句同构/百段` / `三句同构/百段` | `11.54` / `0.0` | `7.69` / `0.0` | 同构度进一步下降且 `iso3 = 0` |
| `句长CV` / `mtld粗估` | `0.888` / `1052` | `0.901` / `1219` | 句长起伏与词汇丰富度同步提升 |

---

## 3. 独立三语复核与修订记录

独立只读研究代理（`Hyperliquid slhAuth Trilingual Auditor`）对照 `baseline.zh-CN.md`、`source-checks.json` 及三语 MDX 全文开展两轮审查：

- **首轮审校结论**：`FAIL`（发现 **5 项阻断问题** + 6 组非阻断润色建议；62 组数值/字节/时延/日期/FIPS 规范与全部 17 条链接首轮即 100% 对齐）：
  - **B1（中文 L37）**：去冒号改写时 `它包含一个可选字段、7,856 字节的签名 s 和 32 字节的 p` 改变了 `slhAuth` 的包含层级 → 修正为 `它本身是一个可选字段，内含 7,856 字节的签名 \`s\` 和 32 字节的 \`p\`（他判断为公钥）`。
  - **B2（中文 L14）**：去翻案腔后 `消息源头并非……，由……发现` 存在主语衔接断层 → 修正为 `先把事实摆正，消息并非出自 Hyperliquid 官方推文，源自 Hyperliquid 验证者 jan.hl（@janklimo）在 12 月 12 日拆解节点软件时发现的可选字段 \`slhAuth\`。`
  - **B3（英文 L108）**：修正拼写错误 `custoding` → `holding HYPE in custody today does not require it.`
  - **B4（英文 L4/L20/L102）**：消除 `compliance policy` 与上文 `account-level enforcement policy` 的词义碰撞，还原“期权 vs 保单”核心比喻 → `active compliance insurance policy`（L4/L20）与 `## Verdict: An Option, Not an Insurance Policy`（L102）。
  - **B5（日文表 1 & 表 5，L30/L32/L93–96）**：清除 10 处中式全角分号 `；`（`fullwidthSemicolon = 0`），改为自然日文句号 `。` 与括号 `（…）`。
  - **同步落地 6 组润色**：英文修正 H2 措辞（`Hyperliquid Never Showcased It—a Validator Found It First`）、统一行内代码标注（三语 `14/14/14`）、修正 L76 `no account-level policy is visible` 与 L81 `harder than that of lattice schemes; BitGo's PQ-MPC has already chosen ML-DSA`、统一表 5 月份缩写与 `live account`、收紧末句排比节奏；日文修正 L16 `運ぶ → に格納される`、将 5 处引导句尾冒号 `：` 改为 `。`、澄清 L65 `保有HYPEの 89.19%`、L98 `高価値ボールト` 及 L118 `公式のナラティブ`。
- **二轮终审结论**：**`PASS`**（全部 5 项阻断问题与润色均已核验通过，零回退）。

---

## 4. 三语结构与产物校验汇总

| 检查项 | `zh-CN` | `en` | `ja` | 结论 |
|---|---:|---:|---:|---|
| 文件行数 / H2 小标题 | `121` / `6` | `121` / `6` | `121` / `6` | 完全一致 |
| 表格数 / 表格总行数 | `5` / `23` | `5` / `23` | `5` / `23` | 完全一致 |
| 外部链接数（去重） | `17`（`15`） | `17`（`15`） | `17`（`15`） | 完全一致 |
| 加粗 `<strong>` / 行内 `<code>` | `17` / `14` | `17` / `14` | `17` / `14` | 完全一致 |
| `<del>` / 未解析 `**` / ASCII `~` | `0` / `0` / `0` | `0` / `0` / `0` | `0` / `0` / `0` | 零异常 |
| Zstd 打包块（Block 481）解压校验 | `15,866 B` | `17,623 B` | `21,731 B` | 三语语言分组与 HTML 完整 |
| `blog-0001.xml` sitemap & `hreflang` | 含 `zh-CN`/`en`/`ja`/`x-default` | 同左 | 同左 | 通过 |
| RSS（主源 + 分语种源）& `llms*.txt` | `rss.xml` + `rss-zh-CN.xml` + `llms*.txt` | `rss.xml` + `rss-en.xml` + `llms*.txt` | `rss.xml` + `rss-ja.xml` + `llms*.txt` | 语种隔离准确 |

### 仓库命令校验结果

- `pnpm content:check`：`PASS`（扫描 `7,620` 篇 MDX）
- `pnpm typecheck`：`PASS`（`tsc --noEmit` 零错误）
- `pnpm build`：`PASS`（增量编译 3 篇 `0.46s`，缓存命中 `7,617`，Zstd 块复用 `481/482`，`next build` + `check-i18n.mjs` 通过）
- `pnpm test`：`PASS`（`407/407` 通过，`0` 失败）
- 未启动开发/预览服务器，未打开浏览器，未自动提交。
