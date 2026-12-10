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

- **2026-12-10**：新增「WabiSabi CoinJoin 深度研究：任意金额混币、单一协调者与 2026 年洗钱冲击」三语思考。实测 11 条去重外链（10 条 HTTP 200，Medium 403 照留）并交叉核验 FinCEN 2026-10-05 撤规、DOJ 2025-11 Samourai 宣判、2025-06 特勤局 Kruw.io 警报、2026-10-29 Binance 失窃洗白潮、WalletWasabi v2.8.5 与全部算术；以 8 行实数摘要表替换不可渲染 `<chart>` 占位并校正时间表 `2025-06` 早于 `2025-11` 顺序；中文语气翻案腔（8→0）、提示语冒号（3→0）、破折号（→0）与语义层结论提示冒号（11→0）全部清零、分号降 71%（保留 3 处正当顿号与 X 级项）；独立三语复核修复英文 `exchange on-ramps → exchange deposit rails` 方向反转与 `50 sat/vB` 缺上限方向并落地 11 项细节润色，二轮终审 `PASS`（三语 `7/7/7` 标题、`6/6/6` 表格、`13/13/13` 外链、`96/96/96` 粗体、`0/0/0` `<del>` 与 `~`）。7,611 篇内容校验（增量编译 3 篇 `0.54s`）、`tsc --noEmit`、构建与 `check-i18n`、407/407 单元测试及打包/RSS/sitemap/`llms.txt` 只读校验全部通过。[三语复核](docs/reviews/2026-12-10-wabisabi-coinjoin-single-coordinator/README.md)

- **2026-12-09**：新增「本轮加密下跌的资金地图：谁在离场，谁在接盘」三语思考。交叉核验 DefiLlama 实时稳定币 API、Glassnode 周报（*A Crisis of Faith*）、River 企业持仓、SoSoValue、Delphi Digital 与 ETF 资金流，校正原稿稳定币收缩 10 倍换算笔误（`-1,600 亿 → -160 亿`、`USDT 800 亿 → 80 亿`）并澄清 Strategy `51.4%` 分母为全部企业持仓（含未上市企业）；中文语气 8 项核心指标与破折号、语义层结论提示冒号均归零（保留 3 处表格正当顿号与 X 级项），独立三语复核修复英文 `dropped -61.6%` 冗余、`over 5 years → 5+ years`、`$10M+ → $10M-scale` 及全部 16 处 ASCII `~` 并落地 6 项细节润色，二轮终审 `PASS`（三语 `7/7/7` 标题、`3/3/3` 表格、`81/81/81` 粗体、`0/0/0` `<del>` 与 `~`）。7,608 篇内容校验（增量编译 3 篇仅 `0.49s`）、`tsc --noEmit`、构建与 `check-i18n`、407/407 单元测试及打包/RSS/sitemap/`llms.txt` 只读校验全部通过。[三语复核](docs/reviews/2026-12-09-crypto-drawdown-capital-flow-map/README.md)

- **2026-12-09**：落地纯 Vercel 方案 A'（零 ISR 免费区域 CDN 缓存动态路由 + Node 24 原生 Zstd 单文件块打包 + 编译器快路径），构建与部署效率大幅提升且严格控制在 Vercel Pro `$20/月` 硬顶内。Phase 0–1 实现单次 AST 解析 + 条件 Shiki（97.9% 文章跳过语法高亮）、`(mtimeMs, size)` 统计快路径与 16 篇/块 Zstd 打包（`.generated/` 从 `432 MB / 15,216` 文件降至 `59 MB / 11` 文件，`content-pack.zst` 为 `36.2 MB`，暖编译 `0.31s`，`library:build` 幂等跳过）；Phase 2 移除 `output: 'export'`，将 `/[locale]/blog/[slug]` 与 `/blog/[slug]` 改为按需 Node.js Route Handler（`Vercel-CDN-Cache-Control: public, s-maxage=31536000, stale-while-revalidate=86400`，`$0` ISR 写入费），配合 `5.9 KB` `public/js/article-ui.js`、构建期提取的 `article-shells.json`（`50 KB`）与 `article-library-reading.json`（`5.9 KB`）以及静态页内文章链接改为 `<a href>` 消除 RSC 预取；`out/`（`2.21 GB / 26,169` 文件）清零，静态页从 `8,487` 降至 `882`（`next build` 零 Turbopack 警告、`~11s`），单篇 HTML 从 `~150 KB`（含 `.txt`）降至 `~49 KB`（冷渲染 `55ms` / 暖渲染 `~3ms`），函数包体积 `/[locale]/blog/[slug]` `49.50 MB`（62 文件）、`/blog/[slug]` `1.07 MB`（53 文件）。`7,605` 篇内容校验、`tsc --noEmit`、`eslint`、`next build`、`check-i18n`、HTTP 端到端烟测及 `407/407` 单元测试全部通过。

- **2026-12-08**：新增「Hyperliquid 抗量子路线图：HYPE 持有者的时间风险，还是生态信任期权？」三语思考。核实全部 7 条去重外链（14 处引用，全部 HTTP 200，含 Hyperliquid 官方 X 公告、Hyperliquid Docs 27 名活跃验证者、Ethereum PQAI、Sui ML-DSA-65、Avalanche PoC 与 Bitcoin 2027-01 提案）及 `$HYPE`/`$BTC` 行情与估值算术（`$14.0B`/`$56.0B`/25.0% 流通/`4.0x`）；中文语气 12/13 项指标归零（破折号降至 `0.315/千字`、分号降至 `5.354/千字`，保留 3 处技术专名正当顿号枚举），独立三语复核修复英文 `pacing` 反转语义、日文 `2027年Q1以降 → より後` 严格晚于边界及三语 L42 还原「独有的量子风险」对比，落地 6 项细节润色后终审 `PASS`（三语 47/47/47 加粗、2 张表、14 条外链、0 日文密码学假友误译）。7,605 篇内容校验、`tsc --noEmit`、8,487 页构建与 `check-i18n`、403/403 单元测试及三语静态产物、RSS、`llms.txt` 校验全部通过。[三语复核](docs/reviews/2026-12-08-hyperliquid-post-quantum-roadmap/README.md)

- **2026-12-07**：新增「链上 Gacha 卡牌赛道：产品、单位经济与分发深度研究」三语思考。直接调用 DefiLlama 实时协议净收入 API 核验全部 6 家平台 30 日数据与 CC/Courtyard 2026 年 5–11 月月度净收入，以 7 个月实测表替换不可渲染 `<chart>` 占位并移除重复图表占位，修复缺失散点图的悬空指向、补全 4 Pillars 2026 年 6 月 33 台机器时间口径并消除 ASCII `~` 删除线风险；中文语气 12/13 项指标归零（保留 17 处表格与专名/合规要件正当顿号枚举），独立三语复核修复日文 `買戻し窓口 → 買戻し期間` 假友误译、英文 `above $70K+/$250M+` 与 `above $8M` 边界不一致及中文表格逗号回退，落地 3 组润色后终审 `PASS`（三语 114/114/114 加粗、5 张表、19 条外链全对齐）。7,602 篇内容校验、`tsc --noEmit`、8,484 页构建与 `check-i18n`、403/403 单元测试及三语静态产物、RSS、`llms.txt` 校验全部通过。[三语复核](docs/reviews/2026-12-07-onchain-gacha-cards-deep-dive/README.md)

- **2026-12-06**：并行新增「Collector Crypt 的 75/20/4/1 赔率结构拆解」与「75/20/4/1 vs 80/15/4/1 玩家返还对比」两篇三语思考。直接调用 `gacha.collectorcrypt.com/api/machines` 实时复核全部 242 台机器（231 vs 11、Fixed EV 47 vs Dynamic EV 195、227 台买回分布精确到单台、均值差 `0.0047 ≈ 0.5pp` 及 10 台具名机器卡池与 EV），校准前者 `4% rare` 为 `1/25`（叠加 epic 后 `rare+` 为 `1/20`），为全部下划线机器代码加反引号防斜体误解析；中文语气 13 项检测均归零，独立三语复核修复前者日文 `5倍超 → 5倍以上`（`≥ 5x` 边界）与 `誤価格` 误译，后者首轮直接 `PASS` 并落地 6 项细节润色。7,599 篇内容校验、`tsc --noEmit`、8,481 页构建与 `check-i18n`、403/403 单元测试及三语静态产物、RSS、`llms.txt` 校验全部通过。[75/20/4/1 拆解复核](docs/reviews/2026-12-06-collector-crypt-75-20-4-1-odds/README.md) · [75/20 vs 80/15 复核](docs/reviews/2026-12-06-collector-crypt-75-20-vs-80-15/README.md)

- **2026-12-06**：新增「量子迁移叙事：OKX 与 Binance 的信任竞赛，以及加密 alpha 的迁移层」三语思考。核实 18 条去重外链（17 条 HTTP 200，TechFlowPost 原链 404 照留且 650 万/450 万结论已独立佐证）与全部时序算术（12/5 00:55/07:12/08:13/13:05 UTC 价差与 6h17m 窗口、OKB/BNB 相对差 7.4pp、200 周均线 `0.61x`、12/9 FOMC 及各链路线图），以 6 行摘要表替换不可渲染 `<tokentable>` 占位（仅用文内数据、注明完整篮子中位数 `+93%`），中文语气 13 项检测全归零；独立三语复核首轮直接 `PASS`（71/71 数值术语、25/25 链接与零日文假友误译）并落地 6 项润色（含日文 `公開鍵未露出アドレス` 与三语 109/109/109 粗体对齐）。7,593 篇内容校验、`tsc --noEmit`、8,475 页构建与 `check-i18n`、403/403 单元测试及三语静态产物、RSS、`llms.txt` 校验全部通过。[三语复核](docs/reviews/2026-12-06-quantum-migration-okx-binance/README.md)

- **2026-12-06**：并行新增「OpenSea Pack Rips 与 Courtyard 开包模式对比」及「P-256 与 Q-Day：未公开经典攻击重估加密世界」两篇三语思考。前者核实 17 条外链与 CC 机器 API（46 机、75/20/4/1、EV/价格 `0.915–0.927x`）、DeFiLlama `ProtocolRevenue` 与 `30d Fees` 口径差异并校正第四节“自营”笔误，独立复核修复英文 `85%–89% buyback haircut` 反向表述与日文 `口径`/`税費` 误译；后者核实 17 条外链与算术，嵌入用户图表 `/thoughts/p256-qday-pq-dispersion.jpg` 并登记浅色图 `data-tone="light"`，校准 Chrome 迁移窗口（约 100 天至 2027-03-15，非 15 个月）、`2^64` 按 `10^16`/秒约 `31 分钟（0.5 小时）`（原稿 5 小时）、抗量子小币市值下限 `350 万–11 亿美元`（原稿 3,500 万）及表 1 ASCII `~` 删除线风险，独立复核消除三语涨跌动词与正负号冗余并润色日文术语与时态。7,590 篇内容校验、`tsc --noEmit`、8,472 页构建与 `check-i18n`、403/403 单元测试及三语静态产物、RSS、`llms.txt` 校验全部通过。[OpenSea 对比复核](docs/reviews/2026-12-06-opensea-pack-rips-vs-courtyard/README.md) · [P-256 复核](docs/reviews/2026-12-06-p256-qday-classical-attack/README.md)

- **2026-12-06**：新增 OpenSea Pack Rips（从抽成货架到“准庄家”的边界）三语思考。核实 15 条外部来源与全部算术（CC Q3 `$433.5M` 销售/`$25.4M` 毛利/`5.9%` 毛利率、5 档单包 EV 边际、BofA `$13B` 品类 GMV 与 `40%→55%` 敏感性、加州刑法 319.3 与 `$4.57B` 估值），澄清 `3.3 倍` 系 CC Q3 毛利 `$25.4M` 对照 Courtyard Q3 收入 `$7.6M`（下滑 `57%`）、校准 OpenSea `$13.3B` C 轮峰值时间为 `2022 年 1 月`、并明确区分 40% 库存回撤对单季毛利（约 `87%`）与年化毛利（约 `22%`）的口径；独立复核修复 4 项阻断问题（三语毛利对照收入标签对齐、英文 `up to 55%` 改回点估计、日文牌照条件语气与 `違法` 范围）及 5 项润色。7,584 篇内容校验、`tsc --noEmit`、8,466 页构建与三语分类、语言分组、RSS、llms.txt 静态检查通过。[三语复核](docs/reviews/2026-12-06-opensea-pack-rips/README.md)

- **2026-12-05**：完成全站 SEO 与 GEO 专项审计与优化。消除 `/[locale]/blog` 的 `useSearchParams` 静态导出 SSR 退化并将 HTML 从 7.07 MB 压缩至 ~114 KB（改为按需加载 `/data/blog-list.json`）；新增 `1200×630` 位图封面 `public/og.png` 替换不可渲染的 `og.svg`；修复全站 `<title>` 品牌模板（`%s | kkdemian` / 首页 `kkdemian — ...`）并为全部 8,463 页及 4 个 sitemap 分片（8,295 URL）补全 `hreflang="x-default"` 与文章级 `og:locale:alternate`/分语种 RSS；升级 `llms.txt`（规范 `/en/...` 路径、12 主题、30 篇去重最新文章）、新增 `llms-full.txt`（94 KB 全量 GEO 摘要）、在 `robots.txt` 区分 AI 实时搜索爬虫（`Crawl-delay: 2`）与训练爬虫（`Crawl-delay: 10`）并支持 `/research?q=` 站内搜索；补齐首页 `Person`+`WebSite` `@graph`、文章动态 `keywords`/`about`/`wordCount`/`workTranslation`/面包屑、Topics/Library/Stocks/工具页 JSON-LD、全站 `<main>` 地标、标题层级与分语种页脚 RSS。7,581 篇内容校验、`tsc --noEmit`、8,463 页构建与 `check-i18n`、403/403 单元测试（含 `scripts/seo-geo.test.mjs`）全部通过。
