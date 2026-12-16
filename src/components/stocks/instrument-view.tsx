import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BSTOCKS_REGISTER, QUOTES_AS_OF, QUOTES_SOURCE, getInstrument, getQuote } from '@/data/instruments';
import { groupForTicker } from '@/data/instrument-groups';
import {
  getVideosForInstrument,
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
} from '@/data/bstocks-videos';
import {
  DIVIDEND_LABEL,
  POR_LABEL,
  UNDERLYING_KIND_LABEL,
  VOTING_LABEL,
  WRAPPER_LABEL,
  pick,
} from '@/data/tokenized-equities';
import { DATA } from '@/data/resume';
import { articleHref, getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import { localizedDynamicMetadata } from '@/lib/localized-metadata';
import {
  MISSING,
  TURNOVER_TONE_CLASS,
  changeToneClass,
  formatChange,
  formatPrice,
  formatSupply,
  formatTurnover,
  formatUsd,
  turnoverTone,
} from '@/lib/instrument-format';
import { findIssuer } from '@/components/stocks/issuer-view';
import { BstocksStudyView } from '@/components/stocks/bstocks-study-view';
import { YouTubeVideoCard } from '@/components/stocks/youtube-embed';

export function instrumentPageMetadata(issuerSlug: string, ticker: string, locale: Locale) {
  const instrument = getInstrument(issuerSlug, ticker);
  const issuer = findIssuer(issuerSlug);
  if (!instrument || !issuer) {
    return localizedDynamicMetadata('/stocks', locale, {
      title: ['Tokenized Equities', '链上美股', 'オンチェーン米国株'],
      description: ['', '', ''],
    });
  }

  const name = instrument.underlying.name;
  return localizedDynamicMetadata(`/stocks/${issuerSlug}/${ticker}`, locale, {
    title: [`${ticker} — ${name} on ${issuer.name}`, `${ticker}：${issuer.name} 的 ${name}`, `${ticker}：${issuer.name} の ${name}`],
    description: [
      `${ticker} tracks ${name} through ${issuer.name}. Price, market cap, 24h volume and turnover, plus the wrapper, voting, dividend and redemption terms that decide what the token is a claim on.`,
      `${ticker} 经由 ${issuer.name} 追踪 ${name}。价格、市值、24h 成交与换手，以及决定这个代币到底对应什么的法律包装、投票权、分红与赎回条款。`,
      `${ticker} は ${issuer.name} を通じて ${name} を追跡します。価格、時価総額、24h出来高、回転率に加え、トークンが何に対する請求権かを決める法的ラッパー、議決権、配当、償還条件。`,
    ],
  });
}

export function renderInstrumentPage(issuerSlug: string, ticker: string, locale: Locale) {
  const instrument = getInstrument(issuerSlug, ticker);
  const issuer = findIssuer(issuerSlug);
  if (!instrument || !issuer) notFound();

  const t = getTranslator(locale);
  const L = <T extends readonly [string, string, string]>(value: T) => pick(value, locale);
  const href = (url: string) => localizeHref(url, locale);

  const quote = getQuote(ticker);
  const group = groupForTicker(ticker);
  const videos = getVideosForInstrument(issuerSlug, ticker, group?.slug);
  const siblings = group?.tickers.filter((other) => other !== ticker) ?? [];
  const article = group?.articleSlugs;
  const { symbol, name, kind, leverage } = instrument.underlying;
  const listing = instrument.listing;
  const cmcUrl = instrument.cmcSlug ? `https://coinmarketcap.com/currencies/${instrument.cmcSlug}/` : undefined;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t('Tokenized Equities', '链上美股', 'オンチェーン米国株'), item: `${DATA.url}${href('/stocks')}` },
        { '@type': 'ListItem', position: 2, name: issuer.name, item: `${DATA.url}${href(`/stocks/${issuerSlug}`)}` },
        { '@type': 'ListItem', position: 3, name: ticker, item: `${DATA.url}${href(`/stocks/${issuerSlug}/${ticker}`)}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FinancialProduct',
      name: `${ticker} — ${name}`,
      category: L(UNDERLYING_KIND_LABEL[kind]),
      provider: { '@type': 'Organization', name: issuer.entity ?? issuer.name },
      identifier: listing?.isin,
      url: `${DATA.url}${href(`/stocks/${issuerSlug}/${ticker}`)}`,
      // Deliberately no offers/price: this is a reference page, not a quote feed,
      // and the snapshot is hours old by the time anyone reads it.
      termsOfService: cmcUrl,
    },
    ...videos.direct
      .filter((video): video is typeof video & { publishedAt: string } => Boolean(video.publishedAt))
      .map((video) => ({
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: L(video.title),
        description: `${ticker} (${name}) — ${L(video.title)}`,
        thumbnailUrl: youtubeThumbnailUrl(video.youtubeId),
        uploadDate: video.publishedAt,
        contentUrl: youtubeWatchUrl(video.youtubeId),
        embedUrl: youtubeEmbedUrl(video.youtubeId).replace('?autoplay=1&rel=0', ''),
        inLanguage: 'zh-CN',
      })),
  ];

  const basics: { label: string; value: React.ReactNode }[] = [
    { label: t('Token', '代币', 'トークン'), value: <span className='font-mono'>{ticker}</span> },
    {
      label: t('Underlying symbol', '正股代码', '原資産ティッカー'),
      value: symbol ? <span className='font-mono'>{symbol}</span> : <span className='font-mono text-subtle'>{MISSING}</span>,
    },
    {
      label: t('Type', '类型', '種類'),
      value: (
        <>
          {L(UNDERLYING_KIND_LABEL[kind])}
          {leverage !== undefined && <span className='ml-1.5 font-mono text-subtle'>{leverage}x</span>}
        </>
      ),
    },
    { label: t('Market listing', '交易市场上线', '市場での取引開始'), value: <span className='font-mono'>{listing?.marketAt ?? instrument.listedAt}</span> },
    ...(listing ? [{ label: 'ISIN', value: <span className='font-mono'>{listing.isin}</span> }] : []),
    { label: t('Issuer', '发行方', '発行体'), value: <Link href={href(`/stocks/${issuerSlug}`)}>{issuer.name}</Link> },
    { label: t('Chain', '链', 'チェーン'), value: instrument.chains.join(' · ') },
    {
      label: t('Contract', '合约地址', 'コントラクト'),
      value: (
        <>
          {listing?.contractAddress ? (
            <a href={`https://bscscan.com/address/${listing.contractAddress}`} rel='noopener noreferrer' target='_blank' className='break-all font-mono text-[11px] text-brand'>{listing.contractAddress} ↗</a>
          ) : <span className='font-mono text-subtle'>{MISSING}</span>}
          {!listing?.contractAddress && cmcUrl && (
            <a href={cmcUrl} rel='nofollow noopener' target='_blank' className='ml-2 text-[11px]'>
              CMC ↗
            </a>
          )}
        </>
      ),
    },
    { label: t('Wrapper', '法律包装', '法的ラッパー'), value: L(WRAPPER_LABEL[issuer.wrapper]) },
    { label: t('Voting', '投票权', '議決権'), value: L(VOTING_LABEL[issuer.voting]) },
    { label: t('Dividend', '分红', '配当'), value: L(DIVIDEND_LABEL[issuer.dividend]) },
    {
      label: t('Redemption', '赎回', '償還'),
      value:
        issuer.redemption.available === true
          ? [
              t('available', '可赎回', '可能'),
              issuer.redemption.kyc === true ? t('KYC', '需 KYC', 'KYC必須') : undefined,
              issuer.redemption.minimumUsd === undefined ? undefined : `≥$${issuer.redemption.minimumUsd}`,
            ]
              .filter(Boolean)
              .join(' · ')
          : issuer.redemption.available === false
            ? t('not available', '不可赎回', '不可')
            : t('unknown', '未知', '不明'),
    },
    { label: t('Proof of reserve', '储备证明', '準備金証明'), value: L(POR_LABEL[issuer.proofOfReserve.kind]) },
  ];

  const figures: { label: string; value: string; tone?: string }[] = [
    { label: t('Market cap', '市值', '時価総額'), value: formatUsd(quote?.marketCapUsd) },
    { label: t('24h volume', '24h 成交', '24h 出来高'), value: formatUsd(quote?.volume24hUsd) },
    {
      label: t('Turnover', '换手', '回転率'),
      value: formatTurnover(quote?.turnover),
      tone: TURNOVER_TONE_CLASS[turnoverTone(quote?.turnover)],
    },
    { label: t('Circulating', '流通量', '流通量'), value: formatSupply(quote?.circulatingSupply) },
    { label: t('7d', '7 天', '7日'), value: formatChange(quote?.change7d), tone: changeToneClass(quote?.change7d) },
    { label: t('30d', '30 天', '30日'), value: formatChange(quote?.change30d), tone: changeToneClass(quote?.change30d) },
    { label: t('High since listing', '上线以来最高', '上場来高値'), value: formatPrice(quote?.listedHigh) },
    { label: t('Low since listing', '上线以来最低', '上場来安値'), value: formatPrice(quote?.listedLow) },
  ];

  return (
    <main>
      {jsonLd.map((entry, index) => (
        <script
          key={`${entry['@type']}-${index}`}
          type='application/ld+json'
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
        />
      ))}

      <section className='border-b border-border'>
        <div className='mx-auto max-w-[1240px] px-4 pb-9 pt-8 sm:px-8'>
          <nav aria-label={t('Breadcrumb', '面包屑', 'パンくず')} className='mb-6 font-mono text-[11px] text-subtle'>
            <Link href={href('/stocks')}>{t('Tokenized Equities', '链上美股', 'オンチェーン米国株')}</Link>
            <span aria-hidden='true' className='px-2'>
              /
            </span>
            <Link href={href(`/stocks/${issuerSlug}`)}>{issuer.name}</Link>
            <span aria-hidden='true' className='px-2'>
              /
            </span>
            <span className='text-foreground'>{ticker}</span>
          </nav>

          <div className='mb-4 flex flex-wrap items-baseline gap-x-3.5 gap-y-2'>
            <h1 className='font-mono text-[28px] font-medium tracking-[-0.02em] sm:text-[34px]'>{ticker}</h1>
            <span className='text-[20px] text-muted-foreground'>{name}</span>
            <span className='inline-block rounded-sm border border-border-strong px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground'>
              {L(UNDERLYING_KIND_LABEL[kind])}
              {leverage !== undefined && <span className='ml-1'>{leverage}x</span>}
            </span>
            {videos.all.length > 0 && (
              <a
                href='#videos'
                className='inline-flex items-center gap-1 rounded-sm border border-brand/50 bg-surface-2 px-2 py-0.5 font-mono text-[10.5px] text-brand transition-colors hover:border-brand'
              >
                <span aria-hidden='true'>▶</span>
                <span>
                  {t(
                    `${videos.all.length} ${videos.all.length === 1 ? 'video' : 'videos'}`,
                    `${videos.all.length} 个视频`,
                    `動画 ${videos.all.length} 本`
                  )}
                </span>
              </a>
            )}
          </div>

          <p className='max-w-[740px] text-[13.5px] leading-[1.75] text-muted-foreground'>
            {kind === 'pre-ipo'
              ? t(
                  `${name} has no public listing, so this token has no market quote to track — it follows the issuer's own valuation. Holding it is not holding shares in ${name}.`,
                  `${name} 没有公开上市，所以这个代币没有可对照的市场报价 —— 它追踪的是发行方自己的估值口径。持有它不等于持有 ${name} 的股份。`,
                  `${name} は公開上場しておらず、このトークンに対応する市場価格は存在しません。追跡しているのは発行体自身の評価額であり、保有は ${name} の株式保有ではありません。`
                )
              : t(
                  `This token is a claim on ${issuer.entity ?? issuer.name}, not a share of ${name}. The wrapper, voting and redemption terms below are what you actually hold.`,
                  `这个代币是对 ${issuer.entity ?? issuer.name} 的一张凭证，不是 ${name} 的股票。下面的法律包装、投票权与赎回条款才是你实际持有的东西。`,
                  `このトークンは ${name} の株式ではなく、${issuer.entity ?? issuer.name} に対する請求権です。実際に保有しているのは下記の法的ラッパー、議決権、償還条件です。`
                )}
          </p>
        </div>
      </section>

      <section className='border-b border-border'>
        <div className='mx-auto max-w-[1240px] px-4 py-8 sm:px-8'>
          <h2 className='mono-label mb-4'>{t('One · Basics', '一 · 基础信息', '一 · 基本情報')}</h2>
          <dl className='grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4'>
            {basics.map((item) => (
              <div key={item.label} className='bg-surface px-4 py-3'>
                <dt className='font-mono text-[10px] uppercase tracking-[0.08em] text-subtle'>{item.label}</dt>
                <dd className='mt-1 text-[12.5px]'>{item.value}</dd>
              </div>
            ))}
          </dl>
          {listing && <p className='mt-3 max-w-[820px] text-[11.5px] leading-[1.7] text-subtle'>
            <a href={BSTOCKS_REGISTER.source} className='text-brand' rel='noopener noreferrer' target='_blank'>ADGM ↗</a> · {listing.description} · {BSTOCKS_REGISTER.issuer} · {BSTOCKS_REGISTER.exchange} · {BSTOCKS_REGISTER.observedAt}
            {listing.announcement && <> · <a href={listing.announcement} className='text-brand' rel='noopener noreferrer' target='_blank'>{t('Exchange notice', '交易所公告', '取引所の告知')} ↗</a></>}
          </p>}
        </div>
      </section>

      {videos.all.length > 0 && (
        <section id='videos' className='border-b border-border'>
          <div className='mx-auto max-w-[1240px] px-4 py-8 sm:px-8'>
            <div className='mb-4 flex flex-wrap items-baseline justify-between gap-3'>
              <h2 className='mono-label'>
                {t('Video breakdowns', '视频拆解', '動画解説')} · {videos.all.length}
              </h2>
              <Link
                href={href(`/stocks/${issuerSlug}#videos`)}
                className='font-mono text-[11px] text-brand hover:underline'
              >
                {t('All bStocks videos →', '查看全部链上美股视频 →', 'すべての解説動画を見る →')}
              </Link>
            </div>

            <div
              className={
                videos.all.length === 1
                  ? 'grid max-w-[680px] gap-4'
                  : videos.all.length === 2
                    ? 'grid gap-4 sm:grid-cols-2'
                    : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
              }
            >
              {videos.direct.map((video) => (
                <YouTubeVideoCard
                  key={video.id}
                  video={video}
                  locale={locale}
                  highlightTicker={ticker}
                  scopeBadge={t('Ticker breakdown', '标的精讲', '個別解説')}
                />
              ))}
              {videos.group.map((video) => (
                <YouTubeVideoCard
                  key={video.id}
                  video={video}
                  locale={locale}
                  highlightTicker={ticker}
                  displayTickers={group?.tickers}
                  scopeBadge={group ? L(group.label) : t('Sector group', '板块分组', 'セクター組')}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <BstocksStudyView instrument={instrument} locale={locale} />

      <section className='border-b border-border'>
        <div className='mx-auto max-w-[1240px] px-4 py-8 sm:px-8'>
          <div className='mb-5 flex flex-wrap items-baseline justify-between gap-3'>
            <h2 className='mono-label'>{t('Historical market-cap snapshot', '历史市值快照', '時価総額の過去スナップショット')}</h2>
            <span className='font-mono text-[10.5px] text-subtle'>
              {QUOTES_AS_OF} · {QUOTES_SOURCE}
            </span>
          </div>

          <div className='mb-6 flex flex-wrap items-end gap-5'>
            <div className='tnum font-mono text-[40px] leading-none tracking-[-0.02em] sm:text-[46px]'>
              {formatPrice(quote?.priceUsd)}
            </div>
            <div className={`tnum pb-1 font-mono text-[15px] ${changeToneClass(quote?.change24h)}`}>
              {formatChange(quote?.change24h)}
              <span className='ml-1.5 text-[11px] text-subtle'>24h</span>
            </div>
          </div>

          <dl className='grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4'>
            {figures.map((figure) => (
              <div key={figure.label} className='bg-surface px-4 py-3.5'>
                <dt className='font-mono text-[10px] uppercase tracking-[0.08em] text-subtle'>{figure.label}</dt>
                <dd className={`tnum mt-1.5 font-mono text-[16px] ${figure.tone ?? ''}`}>{figure.value}</dd>
              </div>
            ))}
          </dl>

          <p className='mt-4 max-w-[820px] text-[11.5px] leading-[1.75] text-subtle'>
            {t(
              `CoinMarketCap measures these highs and lows from the token's listing date through its snapshot.`,
              `CoinMarketCap 按代币上线至快照的期间统计这些高点和低点。`,
              `高値・安値は CoinMarketCap がトークン上場から取得時点までを集計した値です。`
            )}
          </p>
        </div>
      </section>

      {group && (
        <section className='border-b border-border'>
          <div className='mx-auto max-w-[1240px] px-4 py-8 sm:px-8'>
            <h2 className='mono-label mb-4'>{t('Three · Research', '三 · 研报', '三 · リサーチ')}</h2>

            <div className='border border-border-strong bg-surface-2 px-5 py-5'>
              <div className='font-mono text-[10px] uppercase tracking-[0.08em] text-brand'>
                {t('Group', '第', 'グループ')} {String(group.index).padStart(2, '0')} · {L(group.title)}
              </div>
              {article ? (
                <h3 className='mt-2.5 text-[19px] font-medium'>
                  <a href={articleHref(article[locale], locale)}>{L(group.title)}</a>
                </h3>
              ) : (
                <div className='mt-2.5 font-mono text-[11.5px] text-subtle'>
                  {t('Article not published yet', '研报尚未发布', 'レポートは未公開')}
                </div>
              )}
              <p className='mt-2.5 max-w-[800px] text-[13px] leading-[1.75] text-muted-foreground'>{L(group.thesis)}</p>
            </div>

            {siblings.length > 0 && (
              <div className='mt-7'>
                <h3 className='mono-label mb-3.5'>{t('Others in this group', '同组其他标的', '同グループの他銘柄')}</h3>
                <ul className='grid gap-px border border-border bg-border sm:grid-cols-4'>
                  {siblings.map((other) => {
                    const sibling = getInstrument(issuerSlug, other);
                    return (
                      <li key={other} className='bg-surface'>
                        <Link href={href(`/stocks/${issuerSlug}/${other}`)} className='block px-4 py-3.5'>
                          <div className='font-mono text-[13px] font-medium text-brand'>{other}</div>
                          <div className='mt-1 text-[12px] text-muted-foreground'>
                            {sibling?.underlying.name ?? MISSING}
                          </div>
                          <div className='mt-2 font-mono text-[10.5px] text-subtle'>
                            {sibling ? pick(UNDERLYING_KIND_LABEL[sibling.underlying.kind], locale) : MISSING} ·{' '}
                            {sibling?.listedAt ?? MISSING}
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
