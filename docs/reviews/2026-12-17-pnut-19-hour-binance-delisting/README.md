# 三语优化与一致性复核报告：PNUT 19 小时清场、币安上币公信力与三层流动性清单

- **发布日期**：`2026-12-17`
- **分类**：`thoughts`（思考类，不新增 Research Map / registry 卡片）
- **语言分组 (`translationKey` / `sourceSlug`)**：`pnut-19-hour-binance-delisting-credibility-liquidity-watchlist`
- **三语文件**：
  - `zh-CN`：[pnut-19-hour-binance-delisting-credibility-liquidity-watchlist.mdx](../../../content/blog/2026/thoughts/pnut-19-hour-binance-delisting-credibility-liquidity-watchlist.mdx)
  - `en`：[pnut-19-hour-binance-delisting-credibility-liquidity-watchlist-en.mdx](../../../content/blog/2026/thoughts/pnut-19-hour-binance-delisting-credibility-liquidity-watchlist-en.mdx)
  - `ja`：[pnut-19-hour-binance-delisting-credibility-liquidity-watchlist-ja.mdx](../../../content/blog/2026/thoughts/pnut-19-hour-binance-delisting-credibility-liquidity-watchlist-ja.mdx)
- **留存基线与对比产物**：
  - 原稿/初稿基线：[baseline.zh-CN.md](baseline.zh-CN.md) · [baseline.en.md](baseline.en.md) · [baseline.ja.md](baseline.ja.md)
  - 逐行差异：[comparison.zh-CN.diff](comparison.zh-CN.diff) · [comparison.en.diff](comparison.en.diff) · [comparison.ja.diff](comparison.ja.diff)
  - 语气与语义检测：[tone-before.json](tone-before.json) → [tone-after.json](tone-after.json) · [semantic-before.json](semantic-before.json) → [semantic-after.json](semantic-after.json)
  - 来源与产物核验：[source-checks.json](source-checks.json) · [static-checks.json](static-checks.json)

---

## 1. 事实、链接、算术与占位替换核验

- **本地查重**：仓库内无 PNUT 19 小时下架或币安上币公信力相关重复文章（早期思考仅在其他语境提及 Robinhood Chain 与 Pons）。
- **外部链接实测（2 条去重外链 / 2 处引用）**：
  - **PANews**（HTTP 200）：直连核实 2026-12-15 PNUT 由 Solana 迁移至 Robinhood Chain 并通过 Pons / Migrate.Fun 按 `1:1` 重新发行（代码与总量不变、`1% / 1,000 万枚` 迁移空投、逾期 90 天内补领打九折、迁移资产在 Pons 重启前锁定）。
  - **CryptoPotato**（HTTP 403，Cloudflare 反爬拦截）：照留原链并通过外部检索独立佐证报道内容（单日暴跌约 50% 及币安常规「定期审核」所列交易活跃度、开发进度、监管与项目质量标准）。
- **时间线与算术复核**：外部检索交叉核实币安永续自 `2026-12-15 11:15 UTC` 仅可减仓、`PNUT` 永续 `12-16 11:30 UTC` 自动结算、`PNUT` 现货 `12-16 12:00 UTC` 停牌且不支持换链、`LYN`/`GUA` 永续 `12-17 09:00 UTC` 结算；验算全部 11 组算术（现货窗口 `18 小时 45 分钟`、永续与现货差 `30 分钟`、历史新低距停牌 `12 分钟`、`LYN`/`GUA` `45 小时 40 分钟`、PNUT 距 `$2.44` 回撤 `99.58% ≈ 99.6%`、2025 年 `714/182 = 3.92:1`、2026 年 `322` 同比 `-54.9% ≈ -55%`、上下架比例 `322 / (≥1,000 + 132) ≤ 0.284 < 0.3:1`、第二层跑赢 BTC `11.2–25.4pp`、`$STRK` `+48.0pp`、`$LIT` `25.43% ≈ 25.5%`、`$SENT` `21.12% ≈ 21.1%`），全部准确（详见 [source-checks.json](source-checks.json)）。
- **不可渲染标签替换**：原稿 `<tokentable item_id="liquidity_watchlist"></tokentable>` 在 MDX 中无法渲染，替换为 9 行标准 Markdown 汇总表，严格仅使用原稿 `2026-12-17 10:00 UTC` 快照数字，正文未单列的 3 处单元格统一以 `—` 标注，零杜撰与零跨时点混用。

---

## 2. 中文去 AI 味前后对比（`lieflat-less-ai-tone` v2）

采用最小改动、信息守恒、结构保留原则，保留全部原始数据、专名、直角引号 `「」`、两张表格与 X 级已否决项（2 处列表/表格引导句）。

| 指标 | 优化前 (`tone-before.json`) | 优化后 (`tone-after.json`) | 变化与说明 |
|---|---:|---:|---|
| `翻案腔` | `0.438`（1 处） | `0.0` | 清零（L99 改为直接判断句） |
| `提示语冒号` | `0.438`（1 处） | `0.0` | 清零（L17 改为「布局上，…」） |
| `过长前置定语` | `0.438`（1 处） | `0.0` | 清零（L45 拆短为自然条件句） |
| `顿号并列≥3` | `6.132`（14 处） | `0.802`（2 处） | 下降 **86.9%**；仅保留 L37、L53 两处 4–5 家交易所专名自然枚举 |
| 其余 5 项活跃规则 | `0.0` | `0.0` | 起手式 / 当…时 / 前置话题壳 / 句首连接词 / 拟人化喻体均保持 `0.0` |
| `空转句引列表(已否决)` | `0.876`（2 处） | `0.802`（2 处） | X 级已否决项（L43 三层传导与 L73 表 2 引导句），按规范保留 |
| `破折号`（每千字） | `5.256`（12 处） | `0.0` | 全部清零，转为逗号、句号或括号 |
| `分号`（每千字） | `8.322`（19 处） | `3.614`（9 处） | 下降 **56.6%**；正文分号完全清零，剩余 9 处均位于表 2 紧凑单元格 |
| `引号`（弯引号每千字） | `10.951` | `0.0` | 必要引语统一改直角引号 `「」`，去除冗余引号 |
| 语义层结论提示冒号 | `10` 处有效命中（总 14） | `0` 处有效命中（余 6 处为 `10:00`/`11:30`/`1:1` 误报） | 全部清零 |
| `两句同构/百段` / `三句同构/百段` | `15.79` / `5.26`（`n_iso3=1`） | `5.56` / `0.0`（`n_iso3=0`） | `iso3` 清零，`mtld粗估` 由 `1205` 升至 `1329` |

---

## 3. 独立三语复核与修订记录

独立只读研究代理（`PNUT Delisting Trilingual Auditor`）对照 `baseline.zh-CN.md`、`source-checks.json` 及三语 MDX 全文开展两轮审查：

- **首轮审校结论**：`FAIL`（检出 **11 项阻断问题**：中文 1 项、英文 5 项、日文 5 项；外加 8 组润色建议；数字边界、表 2 实数与 2 条外链首轮即对齐）：
  - **B1–B3（英文 L16、L87、L91）**：消除 `down −30.0%`、`−30% drop` 与 3 处 `up +...%` 方向/符号冗余。
  - **B4（英文 L14）**：修复 `window ... settling` 悬垂分词，改为 `The perpetual contract had a roughly 24-hour window and settled 30 minutes before spot closed.`。
  - **B5（英文 L89）**：补回 `$ENA` 解锁被遗漏的近似限定 `约` → `roughly **0.9% of total supply**`。
  - **B6（日文 L17）**：修正股票术语误用 `超小型株` → `超小型銘柄`。
  - **B7（日文 L23）**：修正法律假友误译 `追認請求` 与 `10%割引` → `遅延請求は10%減額（9割受領）`。
  - **B8（日文 L28、L41、L89）**：全量 5 处区间半角连字符 `–` 统一为日文 `〜`（`11:15〜11:20`、`1〜6月`、`7〜12月`、`11〜25ポイント`、`3.5%〜22.5%`）。
  - **B9（日文 L41、L57）**：修正主语偏移的 `撤収` / `迅速撤収` → `PNUTの上場廃止を完了` / `迅速な上場廃止`。
  - **B10（日文 L87）**：消除 `−30%の下落` 双重负号冗余 → `30%の下落`。
  - **B11（中文 L99）**：修正动宾搭配 `释放的是…新模板` → `给出的是…新模板`。
  - **同步落地 8 组润色（P1–P8）**：英文统一标题 `Blowback`、去悬垂分词、全量 ISO 日期与尾句消歧；日文补齐摘要 `上場デュレーションの割引`、`取引の活発さ`、`板の厚みの低下`、`流通比率の低さ`、`基本方針` 等自然财经表达；中文补回 L45 `在`、顺滑 L57 与 L97 断句。
- **二轮终审结论**：**`PASS`**（11 项阻断与 8 组润色全部通过，零回退）。
- **编译后 HTML 实测额外修复**：解压 Zstd 打包块核验时发现日文版 6 处 `**...**` 因 CommonMark 标点紧邻规则未解析为 `<strong>`（原始 HTML 残留 12 个 `**`）；立即为日文版加粗边界补齐空格并重编，最终三语渲染 HTML 均达 `37/37/37` `<strong>` 与 `0/0/0` 残留 `**`。

---

## 4. 三语结构与产物校验汇总

| 检查项 | `zh-CN` | `en` | `ja` | 结论 |
|---|---:|---:|---:|---|
| 文件行数 / H2 小标题 | `99` / `7` | `99` / `7` | `99` / `7` | 完全一致 |
| 表格数 / 表格总行数（含表头） | `2` / `20` | `2` / `20` | `2` / `20` | 完全一致 |
| 外部链接数（去重） | `2`（`2`） | `2`（`2`） | `2`（`2`） | 完全一致 |
| 解压 HTML `<strong>` / `<em>` / `<del>` / 残留 `**` | `37` / `0` / `0` / `0` | `37` / `0` / `0` / `0` | `37` / `0` / `0` / `0` | 零异常（零 `<tokentable>`） |
| Zstd 打包块解压校验（Block 483 / 484） | `14,522 B` | `16,594 B` | `19,007 B` | 语言分组与 HTML 完整 |
| `blog-0001.xml` sitemap & `hreflang` | 含 `zh-CN`/`en`/`ja`/`x-default` | 同左 | 同左 | 通过 |
| RSS（主源 + 分语种源）& `llms*.txt` | `rss.xml` + `rss-zh-CN.xml` + `llms*.txt` | `rss.xml` + `rss-en.xml` + `llms*.txt` | `rss.xml` + `rss-ja.xml` + `llms*.txt` | 语种隔离准确 |

### 仓库命令校验结果

- `pnpm content:check`：`PASS`（扫描 `7,626` 篇 MDX）
- `pnpm typecheck`：`PASS`（`tsc --noEmit` 零错误）
- `pnpm build`：`PASS`（增量编译 `0.46s`，882 静态页 + `7,626` 篇 Zstd 打包与 `check-i18n.mjs` 通过）
- `pnpm test`：`PASS`（`412/412` 通过，`0` 失败）
- 未启动开发/预览服务器，未打开浏览器，未自动提交。
