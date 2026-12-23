# AGENTS.md — kkdemian portfolio

> 每次对话开始时请读取此文件，了解项目背景和用户偏好。
> 每次对话结束时，如有新的重要信息，请更新 SESSION_LOG 部分。

---

## 关于我

- **身份**：Web3 Product Engineer，6 年经验，数字游民
- **GitHub**：chuhemiao
- **网站**：kkdemian.com
- **持仓偏好**：Bitcoin、ETH、CRCL HODL
- **当前角色**：iBuidl Founder + Yamaswap TPM

---

## 技术栈

**前端**：Next.js、React、TypeScript、Tailwind CSS、Shadcn UI
**后端**：Go、Rust、Node.js、Python
**区块链**：Solana、Solidity、Motoko (ICP)、TON
**数据库**：Supabase、Firebase、Weaviate
**部署**：Cloudflare Pages、Cloudflare Workers、Cloudflare CDN、GitHub Actions
**工具**：pnpm、Figma、Notion

---

## 当前项目

### 1. Portfolio（本项目）

- **Repo**：chuhemiao/portfolio
- **Stack**：Next.js 16 + TypeScript + Tailwind + MDX
- **部署**：推送 `main` 后由 Vercel Git 集成发布至 kkdemian.com，GitHub Actions 独立运行校验。
- **内容管理**：`content/blog/` 目录，MDX 格式
- **新功能**：`/thoughts` 页面，通过 Telegram Bot 自动同步频道消息
- **常用命令**：

  ```bash
  pnpm dev          # 启动开发服务器
  pnpm quick:add    # 快捷新增内容，默认 dry-run
  pnpm new:post     # 底层创建新博客文章
  pnpm content:check # 检查内容格式
  pnpm sync:research # 同步 Research Map / registry
  pnpm status:research:run # 查看研究长任务进度
  pnpm sync:telegram # 手动同步 Telegram 消息
  pnpm sync:oscillator # 刷新 Oscillator 市场与历史快照
  pnpm sync:oscillator --missing-history # 仅补缺失的 ALT/BTC 日线
  pnpm sync:watch     # 刷新 Watch 市场、上市及 BTC 热度快照
  pnpm sync:fear      # 刷新 Fear 市场、情绪与 BTC 观测快照
  pnpm sync:market-news # 刷新三个市场页的方程式新闻快照
  pnpm sync:bstocks-videos -- --check # 校验或从 auto-engine-video-ai-content 同步 bStocks YouTube 视频目录
  pnpm sync:pulse-cards --help # 查看已审核周报数据的重算用法
  pnpm typecheck     # TypeScript 检查
  pnpm build         # 构建并校验混合部署产物（882 静态页 + 7,605 篇按需 CDN 缓存文章）
  ```
- bStocks 的候选行情导入和 Twelve Data 复权采集命令见[市场页实施记录](docs/plans/2026-11-20-market-dashboard-rollout.md#当前数据缺口与更新入口)。Twelve Data 采集使用环境变量 `TWELVE_DATA_API_KEY`，候选文件可先用 `pnpm sync:bstocks --underlying ./capture.json --dry-run` 校验。
- **当前 Research 进度（2026-07-07）**：registry `2811` projects；candidate total `3815`，pending new candidates `381`；depth upgrade queue `0`；本轮最新 1000 篇 depth audit 全部 full-depth pass。注意 raw pending 中仍可能有已被 registry 覆盖的旧候选，新增前以 `generate-cmc-cgo-research-batch --list-only` / registry 过滤结果为准。
- **当前 Skill / 工作流**：当前安装目录未发现旧 `research-map-builder` skill；本仓库以 `src/data/skill.md` 作为 repo-local Research Map workflow reference，核心原则是先本地查重、再写 MDX、再同步 `/research` 与 registry。默认不再调用 Surf skill/API；批量 CMC/CGO 新增可继续使用 `scripts/generate-cmc-cgo-research-batch.mjs` 的本地与其他数据源兜底能力，必要时按用户指定来源补充数据。
- **快捷内容脚本**：`pnpm quick:add -- "内容描述" --category research` 默认 dry-run；加 `--write` 才创建 MDX；research 类内容写入后执行 `pnpm sync:research --add`、`pnpm audit:research:depth -- --limit 100 --write`、`pnpm check:research:logos`。

### 2. Yamaswap

- **定位**：基于 Intent Framework + AI Agent 的无许可 ETF dApp
- **链**：Solana + BASE
- **网站**：yamaswap.com
- **角色**：TPM

### 3. fCurrency

- **定位**：法币与加密资产的可组合兑换引擎
- **平台**：Farcaster Mini App
- **Stack**：Next.js + CMC/CG/Coinapi API

### 4. AnkiRin

- **定位**：AI 驱动的日语词汇卡片学习工具
- **Stack**：Next.js + Firebase + Gemini AI
- **网站**：rin.kkdemian.com

### 5. iBuidl

- **定位**：Web3 数字游民社区 + Web2 to Web3 转型平台
- **网站**：ibuidl.org

---

## 工作偏好

- **语言**：默认中文回答，代码注释可以英文
- **风格**：简洁直接，不废话，给具体方案而不是泛泛而谈
- **多语言 UI**：全站只保留顶部一个语言下拉菜单，文章页不重复提供语言切换控件。
- **新增内容**：每次新增 Blog、Research、Thoughts 等内容，默认同时完成 `zh-CN`、`en`、`ja` 的标题、摘要和完整正文，设置语言分组并检查三语切换；不能只翻译界面、摘要或创建空白占位。多语言翻译全部由模型直接完成，不调用本地翻译服务或脚本。新增研究和思考还须执行下方的三语优化与一致性流程。
- **内容交付**：内容完成后无需启动或打开页面预览；保留必要的内容、语言分组和构建检查。
- **代码**：不要加不必要的注释、docstring、type annotation；不要过度封装
- **包管理**：使用 pnpm，不要用 npm 或 yarn
- **提交**：需要我确认才提交，不要自动 commit
- **Crypto 数据源**：默认不调用 Surf skill/API（用户已无免费 API 额度与速度）。优先使用用户提供材料和仓库本地数据；确需刷新外部数据时，根据任务选择 CoinGecko、CMC、交易所 API、DefiLlama、官方文档或网页搜索。只有用户明确要求时才调用 Surf。

---

## 新增研究与思考：三语优化与一致性流程

适用于新增 Research、Thoughts 及后续修订。默认一轮完成三语成稿、表达优化、复核和报告，无需每次再询问是否执行；用户明确要求“只检测”或“先给报告”时，按该范围交付。

1. **保留基线**：以用户原始材料及已确认的修订为事实和判断基准，保存原稿或优化前初稿。先本地查重、确定分类，再完成三语标题、摘要、完整正文和语言分组；Research 按仓库现有流程同步 Research Map / registry，Thoughts 不因此新增项目卡片。

2. **三语同步优化**：采用 `lieflat-less-ai-tone` 的最小改动、信息守恒、结构保留原则。中文执行脚本检测和逐条语义复核，保存改前、改后结果；英文和日文按各自语法和自然表达同步优化，不套用中文正则、每千汉字阈值或 AI 评分。原译已自然且含义一致的句子可保留，不强行逐字对应或为了降低计数改写。

3. **保留数据与原有判断**：保留金额、单位、币种、百分比、日期、观察窗口、公式、来源、事实主体、因果与比较方向。保留“可能”“假设”“未核实”“非预测”等判断强度和证据边界，不把收入、利润、现金流等不同口径混同。表格、清单、引文和必要否定不得为去 AI 味而删减，不新增未经材料支持的事实或结论。

4. **检查三语内容一致性**：逐段核对完整性、标题层级、表格与公式、功能清单、结论、来源归属及语言分组。核对金额单位换算、日期本地化、年化与实际期间、`>` / `≥` 等门槛与比较关系，不能只看数字数量或段落数量。发现既有误译时依据原文或已确认口径窄修，并在报告中单列说明；不擅自改变原有判断。

5. **复测与保真复核**：优化后复测，逐处核对原文、新文、修改理由及保留边界；条件允许时安排独立复核。确认没有遗漏正文、数据、专名、来源、限定条件或功能项，没有为节奏调整而拆散论证、目录或表格。保留误报、必要专业表达和正常清单的说明，不宣称所有原始命中都应清零。

6. **完成必要检查，不预览**：执行 `pnpm content:check` 和 `pnpm build`，检查三语语言分组、对应链接及内容产物；可只读核对生成的静态文件。不要为内容交付启动开发服务器、预览服务器，或打开浏览器/页面预览。遵守不自动提交、部署的现有偏好。

7. **交付对比报告**：在 `docs/reviews/` 留存原稿或初稿基线、修改记录和检查结果，提供三语一致性汇总及各语言优化前后的可追溯对比。交付时简要说明修改范围、数据与判断保全结果、必要的误译校正和检查结论，并链接报告。

---

## 博客内容方向

- Web3 / DeFi 技术研究
- 投资分析、宏观趋势与美股研究
- AI Agent + 长期记忆架构（正在研究）
- 加密市场分析（BTC、宏观流动性）
- 数字游民 / indie hacker 生活方式

---

## SESSION_LOG

> 记录每次重要对话的结论，保持最近 10 条，旧的删除。

- **2026-12-23**：新增「Zcash（$ZEC）：推文放大的定位重估，还是分发与披露的真实进展」三语思考。本地查重通过，实测全部 10 条去重外链 100% HTTP 200（含 SEC EDGAR 合规 `User-Agent` 直连核实 Cypherpunk `341,858.75 ZEC`、`~13.1%` 算力与 `$104.33/ZEC` 成本，及 AtlasZEC/ZecStats 节点实时校验）并验算全部 8 组算术；完成四处窄修（11 月 1 日回撤 `42.9%→42.8%` 且统一 `价格`、ETF `规模→日度流量` 消歧、修正 `对现→兑现` 与 `Amnesty→托管与发行人之间的合规通道`、去除第一人称）并以 5 行实数节点表替换 `<chart>`；中文语气提示语冒号、过长前置定语、破折号（`11→0`）、分号（`21→0`）、弯引号（`32→0`）与正文结论提示冒号（`11→0`）全部清零，`顿号并列≥3` 降 73.7%；独立三语复核修复 21 项阻断问题（中文 `**约 57%**` 空格与表 2 `较高点 −50%`；英文摘要逻辑倒置、`+1,677%` 冗余、`flows into/low millions`、`market cap processing`、`net outflowing`、时间跨度、时态回撤与悬垂动名词；日文 `公式関連の`、`検証窓`、`転載`、`生態系`、`−34.2k→−3.42万`、`認める反応`、`異常資金流出`、时态与缺谓语）并落地润色，二轮终审 `PASS`（三语 `6/6/6` 标题、`2/2/2` 表格、`10/10/10` 外链、`86/86/86` `<strong>`、`1/1/1` `<code>`、`0/0/0` `<em>`/`<del>`/残留 `**`/`~`/`<chart>`）。`content:check`（`7,644` 篇）、`tsc --noEmit`、887 页构建与 `check-i18n`、414/414 单元测试及 Zstd 打包/RSS/sitemap/`llms*.txt` 只读校验全部通过。[三语复核](docs/reviews/2026-12-23-zcash-zec-tweet-rerating-vs-distribution-disclosure/README.md)

- **2026-12-23**：新增「DGrid AI（$DGAI）深度研究：2,000 万美元会员销售，对上 1.35 倍流通量的 2027 年解锁」三语思考。本地查重通过，实测 7 条去重外链（8 处引用，5 条 HTTP 200 含 OKX Orbit 核实 `1,086 万枚` 销毁，Tokenomist 与 Gate 403 照留并独立佐证）并验算全部 7 组算术；厘清中性情景（100% 原价续费吸收 Nodes 年排放 `10.7%–21.4%`）与乐观情景（会员翻倍全额回购覆盖 2027 年总解锁 `24.6%`）表文口径、修正 `产币方面→持仓分布方面`，并以 5 行价格节点表和 3 行同业表替换 `<chart>` 与 `<tokentable>`；中文语气破折号（`7→0`）、分号（`21→0`）与正文结论提示冒号（`10→0`）全部清零，`顿号并列≥3` 降 83.5%；独立三语复核修复 14 项阻断问题（中文 L79 总供应分母歧义；英文摘要搭配、L27 修饰位、`main-board` 直译、比较结构、悬垂分词、漏 `predictable` 与 `overstate valuation multiples` 方向反转；日文 `需給構造→供給構造`、`混み合っている`、领投作用域、`平均単価→平均約定額`、`本板` 与 L83 病句）并落地润色，二轮终审 `PASS`（三语 `7/7/7` 标题、`5/5/5` 表格、`8/8/8` 外链、`56/56/56` `<strong>`、`2/2/2` `<code>`、`0/0/0` `<em>`/`<del>`/残留 `**`/`~`）。`content:check`（`7,644` 篇，增量编译 6 篇 `0.52s`）、`tsc --noEmit`、887 页构建与 `check-i18n`、414/414 单元测试及 Zstd 打包/RSS/sitemap/`llms*.txt` 只读校验全部通过。[三语复核](docs/reviews/2026-12-23-dgrid-ai-dgai-membership-vs-unlocks/README.md)

- **2026-12-21**：新增「Morfi Markets：Solana 观点市场的机制、融资与早期数据」三语项目研究（`category: "research"`）并同步接入 `/research`（`Prediction` 分类、官方 SVG 图标、三语简介与 Research Registry `2,876` 单条目）。本地查重通过，实测全部 23 条去重外链（26 处引用）100% HTTP 200 并验算全部 8 组算术；据 Defiprime 原文窄修「项目自身安全页」归属，以两张严格取自原稿实数的 5 行摘要表替换不可渲染 `<chart>` 占位；中文语气 `翻案腔`（`2→0`）、`破折号`（`10→0`）与语义层结论提示冒号全部清零，`顿号并列≥3` 降 80.9%（仅留 2 处四品类自然枚举），`分号` 降 85.3%（仅留行内 `①–⑤` 观察清单 4 处）；独立三语复核修复 8 项阻断问题（中文 L26/L34 `**` 前空格与 L24 拆组；英文 L44 团队与 App Store 语法、L95 `leverage-like feel`、L109 搭配失衡与 `App Store review decisions`、L115 `可估值→meaningfully valued`；日文 L104 `事実上→事実と異なる`、L61/L63/L107 货币统一 `ドル` 与 L95 主谓匹配）并落地三语润色，二轮终审 `PASS`（三语 `7/7/7` 标题、`6/6/6` 表格、`26/26/26` 外链、`49/49/49` `<strong>`、`0/0/0` `<em>`/`<del>`/残留 `**`/`~`/`<chart>`）。`sync:research:registry`、`check:research:logos`（`2,826` 项）、`audit:research:depth`、`content:check`（`7,638` 篇，增量编译 `0.46s`）、`tsc --noEmit`、882 页构建与 `check-i18n`、412/412 单元测试及 Zstd 打包/RSS/sitemap/`llms*.txt` 只读校验全部通过。[三语复核](docs/reviews/2026-12-21-morfi-markets-research/README.md)

- **2026-12-21**：新增「CARDS 月度解锁：每月 6.6% 流通量的固定供给冲击」三语思考。本地查重通过（与 `2026-10-19` 初始分配篇不重叠），直调 DefiLlama 公开接口核实 30 日持币人分成 `$171K` 并全量验算 12 组算术；完成四处窄修（表 3 `T−1→T+1` 负收益由 `7 次→8 次` 仅 8 月上涨、表 2 同行成交倍数 `4.7 天→4.6 天` 与 `4.9 倍→4.7 倍`、拆清 Q4 `$38.5 万` 与 30 日 `$17.1 万` 不同时间窗避免跨窗相加错称 `<3%`、以及结论末句 `代际问题→筹码换手`）；中文语气翻案腔、过长前置定语、`破折号`（`7→0`）、`分号`（`9→0`）、弯引号与语义层结论提示冒号（`7→0`）全部清零，`顿号并列≥3` 降 80.6%（仅留 1 处四个月份枚举）；独立三语复核修复 9 项阻断问题（英文 `470M remaining unlocks` 与孤立 `~`、Q4 措辞与 12-29 冲突、`cell→column`、`−45.8% slide`、`eight consecutive months`；日文 `窓` 假友、`創世` 直译、`1営業日分` 错配 24/7 交易、`2桁引き上げない限り→桁を2つ上げない限り`）并落地三语润色，二轮终审 `PASS`（三语 `6/6/6` 标题、`3/3/3` 表格、`40/40/40` `<strong>`、`0/0/0` `<em>`/`<del>`/残留 `**`/`~`）。7,635 篇内容校验（增量编译 3 篇 `0.49s`）、`tsc --noEmit`、882 页构建与 `check-i18n`、412/412 单元测试及 Zstd 打包/RSS/sitemap/`llms*.txt` 只读校验全部通过。[三语复核](docs/reviews/2026-12-21-cards-monthly-unlock-supply-shock/README.md)

- **2026-12-21**：新增「Web3 抽卡与收藏品平台深研：交易入口迁移后的单位经济学（2026 年 12 月）」三语思考。实测 9 条外链（7 条直连 HTTP 200，Dune 与 Gate 403 照留并独立佐证），直调 DefiLlama 公开接口逐元核实 Collector Crypt 30 日费 `$8.96M`、累计 `$134.86M`、持币人 30 日 `$171K` / 累计 `$1.37M`、24 小时 Base/Solana 对半及 Phygitals 负净费，并验算全部 11 组算术；窄修表 1 注 `去年 8 月 → 2026 年 8 月`（据 Cryptic 2026-12-20 原文）与结论 5 家外部入口合计 `44% → 43.1%`，并以 `Q4†` 与纯文本表注修复表 2 星号斜体冲突；中文语气翻案腔、`破折号`（`5→0`）、`分号`（`25→0`）、弯引号与语义层结论提示冒号（`11→0`）全部清零，`顿号并列≥3` 降 85.1%（仅留 1 处 7 平台专名枚举）；独立三语复核修复 8 项阻断问题（英文 L17 叠加限定与 L100 悬垂分词；日文 L4/L96 `割安評価→キャッシュフロー・ディスカウント`、L17 叠加限定、L24 补 2026 年初起点、L53 `純残高` 与重复负号、L57 `逆行成長` 与漏 `よう`、L61 `直近完全日`）并落地三语润色，二轮终审 `PASS`（三语 `7/7/7` 标题、`4/4/4` 表格、`9/9/9` 外链、`36/36/36` `<strong>`、`0/0/0` `<em>`/`<del>`/残留 `**`）。7,632 篇内容校验（增量编译 3 篇 `0.54s`）、`tsc --noEmit`、882 页构建与 `check-i18n`、412/412 单元测试及 Zstd 打包/RSS/sitemap/`llms*.txt` 只读校验全部通过。[三语复核](docs/reviews/2026-12-21-web3-gacha-unit-economics-portal-migration/README.md)

- **2026-12-21**：新增「TCG 卡牌与交易所：流动性寒冬里的增长入口」三语思考。实测 17 条去重外链（32 处引用，16 条直连 HTTP 200，BeInCrypto Cloudflare 403 照留并独立佐证），交叉核验 Coinbase Collect `14.5%` 份额、Collector Crypt 累计收入 `$25.31M→>$130M` 与 Q2 `90.5%` 回购率、Bloomingbit `28.3%` / `-42.3%`、NY AG 起诉 Valve 与全部 12 组算术；结论窄修区分 7 月入局的 `Jupiter` 与 11–12 月六周密集入场的 6 家平台，并以 4 行 Surf 月度加总实数表替换不可渲染 `<chart>` 占位（零跨口径混用）；中文语气顿号并列≥3 降 79.2%（仅留 4 处专名枚举）、破折号（`11→0`）、弯引号与语义层结论提示冒号（`11→0`）清零、正文分号清零；独立三语复核修复 5 项阻断问题（英文 `listings→listing prices` 2 处、日文 `−59%へ落ち込んだ` 符号与助词、`既製の需要` 译腔、`偏りを広げる` 搭配冲突、`2.5億ドル超→以上` 门槛漂移及 `線引きを下す`）并落地三语润色，二轮终审 `PASS`（三语 `7/7/7` 标题、`3/3/3` 表格、`32/32/32` 外链、`56/56/56` `<strong>`、`0/0/0` 残留 `**`/`<em>`/`<del>`/`<chart>`）。7,629 篇内容校验（增量编译 3 篇 `0.49s`）、`tsc --noEmit`、882 页构建与 `check-i18n`、412/412 单元测试及 Zstd 打包/RSS/sitemap/`llms*.txt` 只读校验全部通过。[三语复核](docs/reviews/2026-12-21-tcg-cards-exchanges-liquidity-winter/README.md)

- **2026-12-17**：新增「PNUT 的 19 小时清场：币安上币公信力的反噬，与流动性荒漠里的三层布局清单」三语思考。实测 2 条外链（PANews HTTP 200 核实 `1:1` 换链、1% / 1,000 万枚空投、90 天补领打九折与重启前锁定；CryptoPotato Cloudflare 403 照留并独立佐证），交叉核验币安 18 小时 45 分钟现货窗口、永续提前 30 分钟结算、`LYN`/`GUA` 45 小时 40 分钟窗口及全部 11 组算术；以 9 行 `2026-12-17 10:00 UTC` 快照汇总表替换不可渲染 `<tokentable>` 占位（零杜撰，未单列字段以 `—` 标注）；中文语气翻案腔/提示语冒号/过长前置定语、破折号（`12→0`）、三句同构（`1→0`）及语义层结论提示冒号（`10→0`）全部清零，顿号并列≥3 降 86.9%（仅留 2 处交易所专名枚举）、正文分号清零；独立三语复核修复 11 项阻断问题（英文方向冗余/悬垂分词/漏 `约`、日文 `超小型株`/`追認請求`/`撤収`/5 处 `–→〜`、中文 `释放模板`）并落地 8 组润色，二轮终审 `PASS`，且在 Zstd 解压 HTML 复核中捕获并修复日文 6 处 CommonMark 标点紧邻加粗失效（三语最终 `7/7/7` 标题、`2/2/2` 表格、`2/2/2` 外链、`37/37/37` `<strong>`、`0/0/0` 残留 `**`/`<em>`/`<del>`）。7,626 篇内容校验、`tsc --noEmit`、882 页构建与 `check-i18n`、412/412 单元测试及打包/RSS/sitemap/`llms*.txt` 只读校验全部通过。[三语复核](docs/reviews/2026-12-17-pnut-19-hour-binance-delisting/README.md)
- **2026-12-20** 新增首页中文播客播放器和三语 `/podcast` 入口。音频沿用 Spotify 托管，`/api/podcast` 按 GUID 与音频 URL 去重，过滤未发布单集。Apple Podcasts 节目 ID 为 6849752233。后续上新无需在站点重新上传音频。

- **2026-12-16**：完成两项站点增强：① 新增 Bit.com 邀请链接（`X5UCSE`）并同步首页 4 列网格与页脚；② 在 bStocks 板块嵌入 `@kkdemian` 频道已发布的 43 条链上美股相关 YouTube 视频（36 期《链上美股实验室》EP01–EP40 + 7 期《AI 公司拆解》美股专期，含 `SPCXB` EP02），覆盖三语个股页点击加载隐私增强播放器（含定日视频 `VideoObject` JSON-LD）、标的列表 `Video` 筛选与 `▶` 快捷角标、`/stocks/bstocks#videos` 分类画廊及 `/stocks` 入口链接，并新增 `scripts/sync-bstocks-videos.mjs`（`pnpm sync:bstocks-videos`）用于后续从 `auto-engine-video-ai-content` 持续同步新视频。`sync:bstocks-videos --check`、`tsc --noEmit`、`eslint`、412/412 单元测试与 882 页构建及 `check-i18n` 全部通过。

- **2026-12-16**：新增「Backpack「志愿者奖励表」风波：Binance 的 KOC 与赏金渠道会被重估吗」三语思考。实测 19 条去重外链（22 处引用，14 条直连 HTTP 200，5 条 Binance WAF 202 照留并独立佐证），交叉核验 Binance `$300M` 年度合规基线、`$10.53B` 欺诈拦截、313,000+ 执法请求、10/29 `$6.3B` 盗窃、12 月 FATF 审查、内容挖矿/CreatorPad 规则及全部 7 组算术；中文语气 9 项活跃规则（翻案腔/句首连接词/过长前置定语各 `1→0`、顿号并列≥3 `9→0`）、破折号（`2→0`）与语义层结论提示冒号（`6→0`）全部清零，分号降 87.8%（保留 X 级表 3 引导句与 `「」` 引号）；独立三语复核修复英文 L20 缺动词、L24 志愿者计划时长主语错挂、L42 悬垂动词、L65 丢 `未必` 限定及日文 `クリエイタータスク台` / `領域に落ちる` 两处中式直译并落地 8 项润色，二轮终审 `PASS`（三语 `7/7/7` 标题、`3/3/3` 表格、`22/22/22` 外链、`14/14/14` 粗体、`0/0/0` `<em>`/`<del>`/`~`）。7,623 篇内容校验（增量编译 3 篇 `0.46s`）、`tsc --noEmit`、构建与 `check-i18n`、407/407 单元测试及 Zstd 打包/RSS/sitemap/`llms.txt` 只读校验全部通过。[三语复核](docs/reviews/2026-12-16-backpack-volunteer-koc-binance-repricing/README.md)
