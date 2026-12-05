# P=BQP 深度研究三语复核

2026-12-05

以《P=BQP 深度研究 — 一个被误读的密码学信号》为基线，结合用户补充的 12 月 5 日 BlockBeats 快讯（马斯克转发 Luke Hutchison 分析），将全文收录到博客「思考」（Thoughts），不新增 Research Map 或 registry 项目卡片。三语完整保留原稿的七个二级标题（含 TL;DR）、四条要点、时间线表、五档主观情景表、六项观察信号、四项证伪条件与底线判断，将不可渲染的 `<chart item_id="btc_pbqp">` 与 `<tokentable item_id="pbqp_tokens">` 替换为严格取材自原稿数据的两张 Markdown 表格。英文与日文全部由模型直接完成翻译与本地化润色，未调用任何本地翻译服务。

| 语言 | 成稿 | 基线 | 逐行对照 |
| --- | --- | --- | --- |
| 简体中文 | [MDX](../../../content/blog/2026/thoughts/p-equals-bqp-misread-cryptographic-signal.mdx) | [原稿基线](baseline.zh-CN.md) · [补充快讯](supplement.zh-CN.md) | [改前改后](comparison.zh-CN.diff) |
| English | [MDX](../../../content/blog/2026/thoughts/p-equals-bqp-misread-cryptographic-signal-en.mdx) | [初译](baseline.en.md) | [改前改后](comparison.en.diff) |
| 日本語 | [MDX](../../../content/blog/2026/thoughts/p-equals-bqp-misread-cryptographic-signal-ja.mdx) | [初訳](baseline.ja.md) | [変更前後](comparison.ja.diff) |

## 数据、补充材料与口径校对

- **外部来源与时间线核实。** 全部 15 条外部链接与事实边界均经核实或交叉佐证：包含复杂性包含链与 Raz-Tal 2018 不可相对化结果（VibeMathLab）、FT 关于 AI 实验室向美政府披露且 RSA 保持完整的报道、12 月 2 日 NSA/CISA/ONCD 及八家科技公司联署文件、12 月 3 日 Chrome（2027-03-15 停信 P-256 CA 密钥）与 Mozilla（优先 P-384）公告、OpenAI 科学家 Dan Roberts 12 月 4 日否认、Scott Aaronson 澄清、浙大 IACR ePrint 2026/3020 与 Galbraith 评述、Valsorda 解读、Bitsight 1 亿张证书扫描（P-256 占 43.05%，P-384 占 7.48%）、CryptoBriefing（含 Polymarket 赔率）及 CIRG Statement #1（Anthropic lattice 攻击需 >2^1000 次量子操作）。
- **两处细微口径澄清。** ① 原稿时间线表将 NSA/ONCD/CISA 列在 `12/2`、Chrome/Mozilla 列在 `12/3`，正文却写“Chrome/Mozilla 在同一天收紧了 256-bit 曲线的信任策略”。经核对 Google Chrome 官方公告发布于 12 月 3 日，三语统一澄清为 Chrome 与 Mozilla 于随后 12 月 3 日同日收紧策略。② 原稿正文给出 ZEC 市值 `$15.2B` 及 QRL 日成交 `$36 万`，表后概括“市值从 `$2.5M` 到 `$121M`，日成交从 `$0.5M` 到 `$1.2M`”。三语明确说明该区间对应剔除 `$15.2B` ZEC 后的小市值量子抗性样本，并同步注明 QRL 当日 `$36 万` 读数。
- **算术与占位表替换。** 复算 BTC 从 2025-10-06 ATH `$126,080` 至 `$44,800` 回撤 `−64.47%`（正文保留约 `64%`）、至低点 `$42,615` 回撤 `−66.20%`；QRL 从 `$1.825` 至 `$1.56` 回落 `−14.52%`；五档主观概率 `55 + 22 + 16 + 5 + 2 = 100%`（保留“主观判断、非市场报价”声明）。`<chart item_id="btc_pbqp">` 替换为 4 行 BTC 价格与宏观背景表，`<tokentable item_id="pbqp_tokens">` 替换为 4 行量子叙事代币表（QRL、QANX、CELL、ZEC，原稿未提供字段以 `—` 留白，零编造数据）。
- **12 月 5 日补充材料融入与纠偏。** 将用户补充的 12 月 5 日马斯克转发 Luke Hutchison 分析（评价 `"Good assessment"`）融入三语「矛盾三」，明确区分阿贝尔群传统密码（RSA、ECC、DH）与 LWE、BPR12、PH 无限层级、P≠NP、ETH、格/哈希密码学及 3-SAT。同时校对原观点并修正 BlockBeats 快讯中的一处翻译笔误（将“并不意味着量子计算机能够高效模拟所有量子采样任务”校正为随机电路采样 RCS 与 BosonSampling 在经典模拟上仍可能保持困难），与正文第二节保持完全一致。

[来源核对与复算记录](source-checks.json)留存基线 SHA-256 哈希、算术输入输出、两处口径澄清、补充材料校对及全部 15 条外部来源核查结论。

## 中文表达复测

中文按 `lieflat-less-ai-tone` 执行改前与改后脚本扫描及逐条语义判读（改前 51 条候选，改后 44 条候选）。基线识别为 0.26 万汉字、27 段、8 个标题；因补充两张原稿数据表格及 Luke Hutchison 段落，改后识别为 0.30 万汉字、25 段、8 个标题（含主标题）。对照语料仅作编辑参照，单篇读数不作统计显著性推断。

| 项目 | 改前 | 改后 | 处理 |
| --- | ---: | ---: | --- |
| 翻案腔 | 2（0.775／千字） | 0（0.0） | 第 47、57 行改直陈表达，保留 ECC-specific 边界与“非确认已破”限定 |
| 提示语冒号（正则） | 2（0.775／千字） | 0（0.0） | 删去“结论：”与“也是同一结论：”，直接陈述核心判断 |
| 结论提示／空转提示冒号（语义） | 6 + 2／14 | 0 + 0／5 | 改用句号与自然衔接；保留 2 处“矛盾二/三：”版式冒号、1 处时间戳 `01:00` 与 2 处引语冒号 |
| 过长前置定语 | 1（0.388／千字） | 0（0.0） | 精简“一个 ECC-specific 的结果”及结论段定语结构 |
| 顿号并列 ≥3 | 9（3.488／千字） | 0（0.0） | 末项改用“和／与／以及”或拆分列举，完整保留全部并列项 |
| 破折号（指纹） | 5（1.938／千字） | 0（0.0） | 改用逗号、句号或自然主谓结构，标题破折号同步统一为冒号 |
| 分号（指纹） | 15.891／千字 | 0.0 | 拆顺长复句，提升可读性且不改变因果关系 |
| 同义换称（语义） | 1 组／18 段 | 0 组／19 段 | 结论段统一“标签”指称，消除“标签→一句标题”换称 |
| 同义换称（正则 `syn_hits`） | 1（误报） | 1（误报） | “判定问题”与“未解难题”（P≠PSPACE）概念不同，属误报照录 |
| 最长明确承接链 | 3 | 3 | 未触及 ≥6 连环门槛 |
| 高度同构三连（语义） | 0／1 | 0／2 | 均为第 16 行定义、包含链与定理推论，句法骨架不同 |
| 已否决项（X 级） | 引列表 1 | 引列表 1 | 保留正常列表导语“观察信号按优先级排：” |
| 全篇结构（C 级） | 句长 CV 0.848，双句同构 14.81／百段 | 句长 CV 0.764，双句同构 24.0／百段 | 如实记录结构变化，不强求目标值 |

[中文改前检测](tone-before.json) · [中文改后检测](tone-after.json) · [中文改前语义](semantic-before.json) · [中文改后语义](semantic-after.json)

## 三语一致性与独立复核

独立复核子代理通读三语成稿、`baseline.zh-CN.md`、`supplement.zh-CN.md` 与 `source-checks.json`，并在 `remark-parse` + `remark-gfm` + `remark-rehype` 管道下核验编译结果。首轮中文通过，英文与日文发现 9 项缺陷（含 2 项高优先级技术译义问题），窄修后终审复检 **PASS**：

- **高优先级技术译义校正**：英文情景 C 与证伪条件原将“公开的密钥恢复”译作 `public key recovery`（在 ECDSA 中易与签名恢复公钥 `ecrecover` 混淆），已修正为 `Publicly demonstrated private-key recovery` / `publicly demonstrated private-key recovery`；日文证伪条件原写 `公開秘密鍵復元`，已修正为 `秘密鍵復元の公開実証`，与情景 C 表述统一。
- **日文直译与排版修正**：将中式直译 `誤価格`、`最も弱い環だ`、`転載した`、`12月3日に同日で` 分别修正为 `ミスプライシング`、`最も弱い輪だ`、`リポストした`、`翌12月3日に揃って`；移除 3 处 `「 **...** 」` 钩括号内多余空格并验证 CommonMark 渲染无误；将 `52,177ドル（約52kドル）` 统一为 `52,177ドル（約52,000ドル）`，`暗号解読` 精确为 `暗号解析`，并微调 TL;DR 负号搭配。
- **英文语气与细节润色**：TL;DR `almost certainly not` 调整为与原稿“大概率不是”一致的 `most likely not`；`BTC dropped −15.4%` 调整为 `BTC posted −15.4%` 消除双重否定感；`flipping −5.4%` 补全介词为 `flipping to −5.4%`。
- **中文编译自检修正**：初稿编译核验发现 `**针对 ECC（ECC-specific）**的结果` 因右括号紧邻 `**` 与汉字触发 CommonMark 边界残留 2 处 `**`，改为 `**针对 ECC**（ECC-specific）的结果` 后三语编译结构完全对齐。

## 内容与构建验收

- `pnpm content:check` 通过，扫描 **7,575** 篇 MDX。
- `pnpm content:prepare` 与 `next build` 通过，生成 **8,457** 个静态页面，完成 TypeScript 检查；`prune-segment-cache`、`emit-legacy-blog-redirects` 与 `check-i18n` 通过（717 个本地化页面、7,575 篇文章及旧链接、三语 RSS）。
- 只读核验 `out/` 下三语成页：均有 **7** 个二级标题、**4** 张表（数据行 `[8, 4, 4, 5]`）、**53** 处粗体、**2** 处行内代码、**0** 处意外 `<em>`、**0** 处裸露 `**`、**0** 处占位标签、**15** 个去重外部来源链接、正文内 **0** 个语言切换器（全站仅保留顶部响应式语言下拉框）；`hreflang`、分类索引（`thoughts`）、博客语言分组、旧链接重定向与三语 RSS 均通过。未启动预览服务器或浏览器，未自动提交。 [静态核验记录](static-checks.json)
