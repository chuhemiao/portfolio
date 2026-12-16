import { localizedPageMetadata } from '@/lib/localized-metadata';
import { formatTurnover, formatUsd as usd } from '@/lib/instrument-format';
import { articleHref, getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import { DATA } from '@/data/resume';
import StocksIssuers from './stocks-client';
import InstrumentTable from '@/components/stocks/instrument-table';
import {
  QUOTES_AS_OF,
  BSTOCKS_REGISTER,
  QUOTES_SOURCE,
  getBookTotals,
  issuerSlugsWithInstruments,
} from '@/data/instruments';
import { getBstocksVideoStats } from '@/data/bstocks-videos';
import {
  AAPL_CASE_STUDY,
  ACTIVITY_DIVERGENCE,
  CONCENTRATION_READING,
  DATA_AS_OF,
  ISSUERS,
  MARKET_SNAPSHOTS,
  REGULATORY_NOTES,
  UNDERLYING_CONCENTRATION,
  pick,
} from '@/data/tokenized-equities';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRightIcon } from 'lucide-react';

export const metadata: Metadata = localizedPageMetadata('/stocks', 'en');


// The case study lives as a research article now; its slug differs per locale.
const CASE_STUDY_SLUG: Record<Locale, string> = {
  'zh-CN': 'aapl-four-books-tokenized-equity-liquidity',
  en: 'aapl-four-books-tokenized-equity-liquidity-en',
  ja: 'aapl-four-books-tokenized-equity-liquidity-ja',
};

// The four wrappers, and the watch list that followed from them, were prose on
// this page. They read as research, so they moved out to one.
const WRAPPER_SLUG: Record<Locale, string> = {
  'zh-CN': 'tokenized-equity-four-wrappers-and-what-to-watch',
  en: 'tokenized-equity-four-wrappers-and-what-to-watch-en',
  ja: 'tokenized-equity-four-wrappers-and-what-to-watch-ja',
};

export default async function Page() { return renderPage('en'); }

export async function renderPage(locale: Locale) {
  const t = getTranslator(locale);
  const href = (url: string) => localizeHref(url, locale);
  const L = <T extends readonly [string, string, string]>(value: T) => pick(value, locale);

  const book = getBookTotals();
  const videoStats = getBstocksVideoStats();
  // With one ingested issuer the table hides its issuer column, so the
  // attribution has to be stated here instead of implied by the rows.
  const ingestedNames = issuerSlugsWithInstruments()
    .map((slug) => ISSUERS.find((issuer) => issuer.slug === slug)?.name ?? slug)
    .join(' / ');

  // Its own source and date, older than DATA_AS_OF, so the hero points at it
  // rather than folding it into the hand-collected layer.
  const CONCENTRATION_AS_OF = '2026-10-15';

  // DATA_AS_OF dates the hand-collected layer only. The instrument table
  // carries its own snapshot timestamp, half a month fresher, so the page
  // states both rather than letting one stand for everything on it.
  const quotesAsOfLabel = `${QUOTES_AS_OF.slice(0, 10)} ${QUOTES_AS_OF.slice(11, 16)} UTC`;

  const stocksUrl = `${DATA.url}${href('/stocks')}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${DATA.url}${href('/')}` },
          { '@type': 'ListItem', position: 2, name: t('Tokenized Equities', '链上美股', 'オンチェーン米国株'), item: stocksUrl },
        ],
      },
      {
        '@type': 'Dataset',
        name: t('Tokenized US Equities Tracker', '链上美股追踪数据库', 'トークン化米国株トラッカー'),
        description: t(
          'Tokenized US equities: a priced table of every instrument we hold a quote for, plus each issuer legal wrapper, custody, proof of reserve, redemption terms and order-book depth.',
          '按发行方拆解链上美股：标的行情快照、法律包装、托管、储备证明、赎回条款与真实订单簿深度。',
          '発行体別のトークン化米国株：銘柄スナップショット、法的ラッパー、保管、準備金証明、償還条件、板の厚み。'
        ),
        url: stocksUrl,
        creator: { '@type': 'Person', '@id': `${DATA.url}/#person`, name: DATA.name, url: DATA.url },
        inLanguage: locale,
        temporalCoverage: `${CONCENTRATION_AS_OF}/${QUOTES_AS_OF.slice(0, 10)}`,
      },
    ],
  };

  return (
    <main>
      <script type='application/ld+json' suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className='border-b border-border'>
        <div className='mx-auto max-w-[1240px] px-4 pb-12 pt-14 sm:px-8'>
          <div className='mb-6 flex items-center gap-2.5'>
            <span aria-hidden='true' className='block size-1.5 bg-positive' />
            <span className='mono-label'>{t('On-chain equities', '链上美股', 'オンチェーン米国株')}</span>
          </div>

          <h1 className='mb-4 max-w-[820px] text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[42px] sm:leading-[1.12]'>
            {t('A tokenized stock is not a stock', '代币化股票不是股票', 'トークン化株式は株式ではない')}
          </h1>
          <p className='mb-8 max-w-[700px] text-[15px] leading-[1.75] text-muted-foreground sm:text-base'>
            {t(
              'Most tokenized equities are a claim on the issuer, not the share. An instrument’s identity is underlying + issuer + legal wrapper + chain + contract address + venue — six fields, not a ticker.',
              '大多数链上美股是对发行方的一张债权凭证，不是股票本身。真正的资产身份是：底层股票 + 发行方 + 法律包装 + 链 + 合约地址 + 交易场所 —— 六个字段，不是一个代码。',
              'トークン化株式の多くは株式ではなく発行体への請求権です。資産の正体は、原資産 + 発行体 + 法的ラッパー + チェーン + コントラクトアドレス + 取引場所の六項目です。'
            )}
          </p>

          <div className='rounded border border-brand/40 bg-surface p-4'>
            <div className='mono-label mb-2 text-brand'>{t('Data age', '数据时效', 'データの鮮度')}</div>
            <p className='text-[13.5px] leading-[1.7] text-muted-foreground'>
              {t(
                `The instrument table is a snapshot taken ${quotesAsOfLabel}; the issuer, market-size and top-token figures are hand-collected and dated ${DATA_AS_OF}; the concentration read and the AAPL case study each carry their own source and date. Depth, spread and market share move within days — read these as research snapshots, not live quotes.`,
                `标的表是 ${quotesAsOfLabel} 的行情快照；发行方、市场规模和主要代币为 ${DATA_AS_OF} 人工整理；需求集中度和 AAPL 案例各自标注了来源与日期。这个赛道的深度、价差和份额以天为单位变化，请当作研究快照而不是实时报价。`,
                `銘柄テーブルは ${quotesAsOfLabel} 時点のスナップショット、発行体・市場規模・主要トークンは ${DATA_AS_OF} 時点の手集計、需要の集中度と AAPL のケースはそれぞれ出典と日付を併記しています。板の厚み・スプレッド・シェアは数日で変わるため、リアルタイムの気配ではなく調査スナップショットとして扱ってください。`
              )}
            </p>
          </div>
        </div>
      </section>

      <div className='mx-auto max-w-[1240px] px-4 sm:px-8'>

        {/* ── 标的索引 ─────────────────────────────────────────── */}
        {/* This page used to open with the wrapper explainer and reach the
            instruments through one unstyled numeral in the issuer table. The
            quotes move every second and the legal wrapper moves once a year, so
            the table leads and the issuer attributes sit on the issuer page. */}
        <section className='border-b border-border py-12'>
          <div className='mb-5 flex flex-wrap items-baseline justify-between gap-3'>
            <h2 className='text-xl font-semibold tracking-[-0.015em]'>{t('Instruments', '标的', '銘柄')}</h2>
            <span className='tnum font-mono text-[11.5px] text-subtle'>
              {QUOTES_SOURCE} · {QUOTES_AS_OF}
            </span>
          </div>

          <div className='mb-6 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-5'>
            {[
              { label: t('Issuers', '发行方', '発行体'), value: String(book.issuerCount) },
              { label: t('Instruments', '标的', '銘柄'), value: String(book.instrumentCount) },
              { label: t('Combined market cap', '合计市值', '時価総額合計'), value: usd(book.marketCapUsd) },
              { label: t('24h volume', '24h 成交', '24h 出来高'), value: usd(book.volume24hUsd) },
              { label: t('Turnover', '换手', '回転率'), value: formatTurnover(book.turnover) },
            ].map((metric) => (
              <div key={metric.label} className='bg-background p-4'>
                <div className='tnum font-mono text-[17px] font-medium'>{metric.value}</div>
                <div className='mono-label mt-1'>{metric.label}</div>
              </div>
            ))}
          </div>

          <InstrumentTable />

          <div className='mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11.5px]'>
            <Link
              href={href('/stocks/bstocks#videos')}
              className='inline-flex items-center gap-1.5 text-brand hover:underline'
            >
              <span aria-hidden='true'>▶</span>
              <span>
                {t(
                  `Browse all ${videoStats.totalVideos} bStocks YouTube breakdowns (${videoStats.directTickerCount} single-stock deep dives) →`,
                  `查看全部 ${videoStats.totalVideos} 期链上美股 YouTube 视频拆解（含 ${videoStats.directTickerCount} 个标的专期） →`,
                  `全 ${videoStats.totalVideos} 本の bStocks YouTube 解説動画を見る（個別銘柄 ${videoStats.directTickerCount} 銘柄） →`
                )}
              </span>
            </Link>
          </div>

          <p className='mt-3 max-w-[760px] font-mono text-[11px] leading-[1.8] text-subtle'>
            {t(
              `${ingestedNames} · ${book.instrumentCount} verified listings, ${book.quotedCount} in the dated CMC aggregate. `,
              `${ingestedNames} 共核验 ${book.instrumentCount} 个发行标的。旧版 CMC 聚合快照覆盖 ${book.quotedCount} 个。`,
              `${ingestedNames} の上場確認済み ${book.instrumentCount} 銘柄のうち、CMC 集計の取得対象は ${book.quotedCount} 銘柄です。`
            )}
            <a href={BSTOCKS_REGISTER.source} target='_blank' rel='noopener noreferrer' className='mr-1 text-brand'>ADGM ↗</a>
            {t(
              'The other issuers below have no ingested instrument list, so their rows carry their own published figures and nothing to open. Market cap is price times circulating supply on the CMC definition; turnover is 24h volume over market cap, so a small market cap inflates it. The on-chain size on an issuer row comes from another source at another date and will not tie out against the total above.',
              '下面其余发行方没有已摄入的标的清单，所以那些行显示的是它们自己公布的数字，点不开。市值为 CMC 口径的价格 × 流通量；换手为 24h 成交额 ÷ 市值，分母小的时候这个比值会被放大。发行方行上的「链上规模」来自另一个来源和时点，不会与上面的合计对平。',
              '下の他の発行体は銘柄一覧を取り込んでいないため、各行は自社公表値であり開くページはありません。時価総額は CMC 基準の価格 × 流通量、回転率は 24h 出来高 ÷ 時価総額で、分母が小さいと大きく出ます。発行体行の「オンチェーン規模」は別の出所・別の時点であり、上の合計とは一致しません。'
            )}
          </p>
        </section>

        {/* ── 发行方 ───────────────────────────────────────────── */}
        {/* Two views over one slot: by issuer, or inverted by venue. Switching
            rather than stacking keeps the page from growing another section. */}
        <StocksIssuers />

        <div className='border-b border-border py-8'>
          <a
            href={articleHref(WRAPPER_SLUG[locale], locale)}
            className='flex items-center justify-between gap-4 rounded border border-border bg-surface px-5 py-4 transition-colors hover:border-border-strong'
          >
            <span className='text-[13.5px] leading-[1.6]'>
              {t(
                'What you actually hold: one ticker, four legal structures — and which column is empty',
                '你买的到底是什么：同一个代码，四种法律结构 —— 以及哪一栏是空的',
                '実際に保有するもの：同じティッカー、四つの法的構造 —— そしてどの欄が空いているか'
              )}
              <span className='ml-2 font-mono text-[11px] text-subtle'>
                {t(`${ISSUERS.length} issuers`, `${ISSUERS.length} 家发行方`, `${ISSUERS.length} 社`)}
              </span>
            </span>
            <ArrowUpRightIcon aria-hidden='true' className='size-4 shrink-0 text-subtle' />
          </a>
        </div>

        {/* ── 市场规模 ─────────────────────────────────────────── */}
        <section className='border-b border-border py-12'>
          <h2 className='mb-2 text-xl font-semibold tracking-[-0.015em]'>{t('Market size', '市场规模', '市場規模')}</h2>
          <p className='mb-6 max-w-[700px] text-[14px] leading-[1.7] text-muted-foreground'>
            {t(
              'Two methodologies, two totals. The gap is scope, not error — one counts shares registered on-chain, the other only third-party wrappers.',
              '两种口径，两个总量。差距来自统计范围而不是错误 —— 一个把链上登记的股份也算进来，另一个只统计第三方包装的代币。',
              '二つの基準で総額が異なります。差は誤りではなく範囲 —— 一方はオンチェーン登記株を含み、他方は第三者ラッパーのみを数えます。'
            )}
          </p>

          <div className='mb-6 grid gap-5 sm:grid-cols-2'>
            {MARKET_SNAPSHOTS.map((snap) => (
              <div key={snap.source} className='rounded border border-border bg-surface p-5'>
                <div className='mb-1 flex items-baseline justify-between gap-3'>
                  <span className='tnum font-mono text-[12px] tracking-[0.08em]'>{snap.date}</span>
                  <Link href={snap.sourceUrl} target='_blank' rel='noopener' className='font-mono text-[11px] text-subtle hover:text-foreground'>
                    {snap.source} ↗
                  </Link>
                </div>
                <p className='mb-4 font-mono text-[10.5px] leading-[1.6] text-subtle'>{L(snap.scope)}</p>
                {snap.metrics.map((m) => (
                  <div key={m.label[0]} className='flex items-baseline justify-between gap-4 border-b border-border py-2 last:border-0'>
                    <span className='text-[13px] text-muted-foreground'>{L(m.label)}</span>
                    <span className='flex shrink-0 items-baseline gap-2'>
                      <span className='tnum font-mono text-[13.5px] font-medium'>{m.value}</span>
                      {m.delta && (
                        <span className={`tnum font-mono text-[11px] ${m.delta.startsWith('−') ? 'text-negative' : 'text-positive'}`}>{m.delta}</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className='rounded border border-negative/40 bg-surface p-5'>
            <div className='mono-label mb-3 text-negative'>
              {t('Market cap up, usage down', '市值在涨，活跃度在跌', '時価総額は上昇、利用は低下')}
            </div>
            <div className='mb-3 flex flex-wrap gap-8'>
              {[
                { label: t('Market cap', '市值', '時価総額'), value: ACTIVITY_DIVERGENCE.marketCap },
                { label: t('Transfers', '转账量', '送金量'), value: ACTIVITY_DIVERGENCE.transfers },
                { label: t('Active addresses', '月活地址', 'アクティブアドレス'), value: ACTIVITY_DIVERGENCE.activeAddresses },
              ].map((item) => (
                <div key={item.label}>
                  <div className={`tnum font-mono text-[22px] font-medium ${item.value.startsWith('−') ? 'text-negative' : 'text-positive'}`}>
                    {item.value}
                  </div>
                  <div className='mono-label mt-1'>{item.label} · 30d</div>
                </div>
              ))}
            </div>
            <p className='text-[13.5px] leading-[1.7] text-muted-foreground'>{L(ACTIVITY_DIVERGENCE.reading)}</p>
          </div>
        </section>

        {/* The token ranking moved into the issuer rows, where each token sits
            under the issuer that minted it. What stays here is the concentration
            read, which is about underlyings rather than issuers. */}
        <section className='border-b border-border py-12'>
          <div className='mb-2 flex flex-wrap items-baseline justify-between gap-3'>
            <h2 className='text-xl font-semibold tracking-[-0.015em]'>{t('Where the demand sits', '需求集中在哪', '需要の集中先')}</h2>
            <span className='tnum font-mono text-[11.5px] text-subtle'>{CONCENTRATION_AS_OF} · CoinGecko / Castle Labs</span>
          </div>
          <div className='mt-4 grid gap-px border border-border bg-border sm:grid-cols-3 lg:grid-cols-5'>
            {UNDERLYING_CONCENTRATION.map((item) => (
              <div key={item.underlying} className='bg-background p-4'>
                <div className='tnum font-mono text-[17px] font-medium'>{usd(item.valueUsd)}</div>
                <div className='mt-1 text-[12.5px] leading-[1.5] text-muted-foreground'>{item.underlying}</div>
                {item.note && <div className='mt-1 font-mono text-[10px] text-subtle'>{L(item.note)}</div>}
              </div>
            ))}
          </div>
          <p className='mt-3 font-mono text-[11px] leading-[1.7] text-subtle'>{L(CONCENTRATION_READING)}</p>

          {/* The AAPL case study is a single-instrument deep dive rather than an
              overview, so it reads as research. One line out to it instead. */}
          <a
            href={articleHref(CASE_STUDY_SLUG[locale], locale)}
            className='mt-6 flex items-center justify-between gap-4 rounded border border-border bg-surface px-5 py-4 transition-colors hover:border-border-strong'
          >
            <span className='text-[13.5px] leading-[1.6]'>
              {t(
                'Case study: one stock, four books — taking apart the liquidity of tokenized AAPL',
                '案例：同一只股票，四本账 —— AAPL 代币化版本的流动性拆解',
                'ケース：同じ株、四つの板 —— トークン化 AAPL の流動性を分解する'
              )}
              <span className='ml-2 font-mono text-[11px] text-subtle'>{AAPL_CASE_STUDY.asOf}</span>
            </span>
            <ArrowUpRightIcon aria-hidden='true' className='size-4 shrink-0 text-subtle' />
          </a>
        </section>

        {/* ── 监管 + 观察信号 ──────────────────────────────────── */}
        <section className='py-12'>
          <h2 className='mb-6 text-xl font-semibold tracking-[-0.015em]'>{t('Regulatory record', '监管进展', '規制の動き')}</h2>
          <div className='space-y-px border border-border bg-border'>
            {REGULATORY_NOTES.map((note) => (
              <div key={note.title[0]} className='bg-background p-5'>
                <div className='mb-2 flex flex-wrap items-baseline gap-3'>
                  <span className='tnum font-mono text-[12px] text-brand'>{note.date}</span>
                  <Link href={note.url} target='_blank' rel='noopener' className='text-[14px] font-semibold hover:text-brand'>
                    {L(note.title)} ↗
                  </Link>
                </div>
                <p className='text-[13.5px] leading-[1.75] text-muted-foreground'>{L(note.summary)}</p>
              </div>
            ))}
          </div>

          <p className='mt-8 max-w-[760px] font-mono text-[11px] leading-[1.8] text-subtle'>
            {t(
              'Research, not advice. This page makes no judgement about whether readers in any particular jurisdiction may buy, hold, transfer or redeem these instruments — verify that against the issuer’s offering documents.',
              '本页为研究整理，不构成投资建议，也不对任何特定地区读者能否购买、持有、转让或赎回这些产品作法律判断 —— 请自行对照发行方的正式发行文件核实。',
              '本ページは調査であり投資助言ではありません。特定地域の読者がこれらを取得・保有・移転・償還できるかの判断は行いません。発行体の正式書類でご確認ください。'
            )}
          </p>
        </section>
      </div>
    </main>
  );
}
