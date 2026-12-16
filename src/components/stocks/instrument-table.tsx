'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/components/locale-provider';
import { getAllInstruments, getInstruments, getQuote, issuerSlugsWithInstruments } from '@/data/instruments';
import { INSTRUMENT_GROUPS, groupForTicker } from '@/data/instrument-groups';
import { getTickerVideoSummary } from '@/data/bstocks-videos';
import { ISSUERS, UNDERLYING_KIND_LABEL, pick, type UnderlyingKind } from '@/data/tokenized-equities';
import { articleHref, localizeHref } from '@/lib/i18n';
import {
  MISSING,
  TURNOVER_TONE_CLASS,
  changeToneClass,
  formatChange,
  formatPrice,
  formatTurnover,
  formatUsd,
  turnoverTone,
} from '@/lib/instrument-format';

const TH =
  'border-b border-border-strong px-3.5 py-2.5 text-left font-mono text-[10px] font-normal uppercase tracking-[0.12em] text-subtle';

const SORTS = ['marketCap', 'volume', 'turnover', 'listed'] as const;
type Sort = (typeof SORTS)[number];

/** Leveraged products sit on their own filter: their turnover runs an order of
 *  magnitude above the spot names, so one sorted list is all leverage at the top. */
const KIND_ORDER: UnderlyingKind[] = [
  'common-stock',
  'adr',
  'etf',
  'leveraged-etf',
  'inverse-etf',
  'pre-ipo',
  'unknown',
];

const issuerName = (slug: string) => ISSUERS.find((issuer) => issuer.slug === slug)?.name ?? slug;

/**
 * Omit `issuerSlug` for the cross-issuer index on /stocks; pass one for an
 * issuer page. The issuer column and filter appear only once a second issuer
 * has an ingested list — with one, they would be 100 identical cells.
 *
 * Data comes from the module rather than props on purpose: 300 instrument pages
 * carrying this list in their RSC payload is megabytes of duplicated JSON.
 */
export default function InstrumentTable({ issuerSlug }: { issuerSlug?: string }) {
  const { locale, t } = useI18n();
  const [sort, setSort] = useState<Sort>('marketCap');
  const [kind, setKind] = useState<UnderlyingKind | 'all'>('all');
  const [issuer, setIssuer] = useState<string>('all');
  const [sector, setSector] = useState<string>('all');
  const [videoFilter, setVideoFilter] = useState<'all' | 'direct' | 'any'>('all');

  const scoped = issuerSlug !== undefined;
  const issuerSlugs = useMemo(() => (scoped ? [issuerSlug] : issuerSlugsWithInstruments()), [scoped, issuerSlug]);
  const showIssuer = issuerSlugs.length > 1;

  const instruments = useMemo(
    () => (scoped ? getInstruments(issuerSlug) : getAllInstruments()),
    [scoped, issuerSlug]
  );

  const kinds = useMemo(() => {
    const present = new Set(instruments.map((instrument) => instrument.underlying.kind));
    return KIND_ORDER.filter((value) => present.has(value));
  }, [instruments]);

  const videoCounts = useMemo(() => {
    let direct = 0;
    let any = 0;
    for (const instrument of instruments) {
      const summary = getTickerVideoSummary(
        instrument.issuerSlug,
        instrument.ticker,
        groupForTicker(instrument.ticker)?.slug
      );
      if (!summary) continue;
      any += 1;
      if (summary.directCount > 0) direct += 1;
    }
    return { direct, any };
  }, [instruments]);

  const rows = useMemo(() => {
    const picked = instruments.filter((instrument) => {
      const groupSlug = groupForTicker(instrument.ticker)?.slug;
      if (kind !== 'all' && instrument.underlying.kind !== kind) return false;
      if (issuer !== 'all' && instrument.issuerSlug !== issuer) return false;
      if (sector !== 'all' && groupSlug !== sector) return false;
      if (videoFilter !== 'all') {
        const summary = getTickerVideoSummary(instrument.issuerSlug, instrument.ticker, groupSlug);
        if (!summary) return false;
        if (videoFilter === 'direct' && summary.directCount === 0) return false;
      }
      return true;
    });
    const value = (ticker: string, key: 'marketCapUsd' | 'volume24hUsd' | 'turnover') =>
      getQuote(ticker)?.[key];

    return picked.slice().sort((a, b) => {
      if (sort === 'listed') {
        return b.listedAt.localeCompare(a.listedAt) || a.ticker.localeCompare(b.ticker);
      }
      const key = sort === 'marketCap' ? 'marketCapUsd' : sort === 'volume' ? 'volume24hUsd' : 'turnover';
      const av = value(a.ticker, key);
      const bv = value(b.ticker, key);
      // An instrument with no quote sorts last rather than as a zero.
      if (av === undefined && bv === undefined) return a.ticker.localeCompare(b.ticker);
      if (av === undefined) return 1;
      if (bv === undefined) return -1;
      return bv - av || a.ticker.localeCompare(b.ticker);
    });
  }, [instruments, issuer, kind, sector, sort, videoFilter]);

  // Only the sectors that actually have a row here, so an issuer page does not
  // offer twenty filters that each return nothing.
  const sectors = useMemo(() => {
    const present = new Set(instruments.map((instrument) => groupForTicker(instrument.ticker)?.slug));
    return INSTRUMENT_GROUPS.filter((group) => present.has(group.slug));
  }, [instruments]);

  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-3.5 py-2 font-mono text-[11.5px] transition-colors ${
      active ? 'border-brand bg-surface-2 text-brand' : 'border-border text-subtle hover:text-foreground'
    }`;

  const sortLabel: Record<Sort, string> = {
    marketCap: t('Market cap', '市值', '時価総額'),
    volume: t('24h volume', '24h 成交', '24h 出来高'),
    turnover: t('Turnover', '换手', '回転率'),
    listed: t('Listed', '上线日', '上場日'),
  };

  return (
    <div>
      <div className='mb-5 flex flex-wrap gap-x-7 gap-y-4'>
        <div>
          <div className='mono-label mb-2'>{t('Sort', '排序', '並び順')}</div>
          <div className='flex flex-wrap gap-1.5'>
            {SORTS.map((option) => (
              <button
                key={option}
                type='button'
                onClick={() => setSort(option)}
                aria-pressed={sort === option}
                className={chip(sort === option)}
              >
                {sortLabel[option]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className='mono-label mb-2'>{t('Type', '类型', '種類')}</div>
          <div className='flex flex-wrap gap-1.5'>
            <button
              type='button'
              onClick={() => setKind('all')}
              aria-pressed={kind === 'all'}
              className={chip(kind === 'all')}
            >
              {t('All', '全部', 'すべて')}
            </button>
            {kinds.map((option) => (
              <button
                key={option}
                type='button'
                onClick={() => setKind(option)}
                aria-pressed={kind === option}
                className={chip(kind === option)}
              >
                {pick(UNDERLYING_KIND_LABEL[option], locale)}
              </button>
            ))}
          </div>
        </div>

        {sectors.length > 1 && (
          <div>
            <div className='mono-label mb-2'>{t('Sector', '板块', 'セクター')}</div>
            <select
              value={sector}
              onChange={(event) => setSector(event.target.value)}
              aria-label={t('Filter by sector', '按板块筛选', 'セクターで絞り込む')}
              className={`min-h-11 rounded-full border bg-background px-3.5 py-2 font-mono text-[11.5px] ${
                sector === 'all' ? 'border-border text-subtle' : 'border-brand text-brand'
              }`}
            >
              <option value='all'>{t('All sectors', '全部板块', 'すべて')}</option>
              {sectors.map((group) => (
                <option key={group.slug} value={group.slug}>
                  {pick(group.label, locale)}
                </option>
              ))}
            </select>
          </div>
        )}

        {videoCounts.any > 0 && (
          <div>
            <div className='mono-label mb-2'>{t('Video', '视频', '動画')}</div>
            <div className='flex flex-wrap gap-1.5'>
              <button
                type='button'
                onClick={() => setVideoFilter('all')}
                aria-pressed={videoFilter === 'all'}
                className={chip(videoFilter === 'all')}
              >
                {t('All', '全部', 'すべて')}
              </button>
              {videoCounts.direct > 0 && (
                <button
                  type='button'
                  onClick={() => setVideoFilter('direct')}
                  aria-pressed={videoFilter === 'direct'}
                  className={chip(videoFilter === 'direct')}
                >
                  {t('Single stock', '个股视频', '個別動画')}
                  <span className='tnum ml-1.5 opacity-70'>{videoCounts.direct}</span>
                </button>
              )}
              <button
                type='button'
                onClick={() => setVideoFilter('any')}
                aria-pressed={videoFilter === 'any'}
                className={chip(videoFilter === 'any')}
              >
                {t('Has video', '含分组视频', '動画あり')}
                <span className='tnum ml-1.5 opacity-70'>{videoCounts.any}</span>
              </button>
            </div>
          </div>
        )}

        {showIssuer && (
          <div>
            <div className='mono-label mb-2'>{t('Issuer', '发行方', '発行体')}</div>
            <div className='flex flex-wrap gap-1.5'>
              <button
                type='button'
                onClick={() => setIssuer('all')}
                aria-pressed={issuer === 'all'}
                className={chip(issuer === 'all')}
              >
                {t('All', '全部', 'すべて')}
              </button>
              {issuerSlugs.map((slug) => (
                <button
                  key={slug}
                  type='button'
                  onClick={() => setIssuer(slug)}
                  aria-pressed={issuer === slug}
                  className={chip(issuer === slug)}
                >
                  {issuerName(slug)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className='overflow-x-auto border border-border'>
        <table className={`w-full border-collapse text-[12.5px] ${showIssuer ? 'min-w-[1080px]' : 'min-w-[940px]'}`}>
          <caption className='sr-only'>
            {scoped
              ? t('Instruments issued by this issuer', '该发行方已发行的标的', 'この発行体が発行した銘柄')
              : t('Every tokenized equity with an ingested quote', '已摄入行情的全部链上美股标的', '価格を取り込んだオンチェーン米国株の全銘柄')}
          </caption>
          <thead>
            <tr>
              <th scope='col' className={TH}>
                {t('Token', '代币', 'トークン')}
              </th>
              {showIssuer && (
                <th scope='col' className={TH}>
                  {t('Issuer', '发行方', '発行体')}
                </th>
              )}
              <th scope='col' className={TH}>
                {t('Underlying', '标的', '原資産')}
              </th>
              <th scope='col' className={TH}>
                {t('Type', '类型', '種類')}
              </th>
              <th scope='col' className={TH}>
                {t('Sector · report', '板块 · 研报', 'セクター・レポート')}
              </th>
              <th scope='col' className={`${TH} text-right`}>
                {t('Price', '价格', '価格')}
              </th>
              <th scope='col' className={`${TH} text-right`}>
                {t('Market cap', '市值', '時価総額')}
              </th>
              <th scope='col' className={`${TH} text-right`}>
                {t('24h volume', '24h 成交', '24h 出来高')}
              </th>
              <th scope='col' className={`${TH} text-right`}>
                {t('Turnover', '换手', '回転率')}
              </th>
              <th scope='col' className={`${TH} text-right`}>
                {t('7d', '7 天', '7日')}
              </th>
              <th scope='col' className={`${TH} text-right`}>
                {t('Listed', '上线', '上場')}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((instrument) => {
              const quote = getQuote(instrument.ticker);
              const leverage = instrument.underlying.leverage;
              const group = groupForTicker(instrument.ticker);
              const videoSummary = getTickerVideoSummary(instrument.issuerSlug, instrument.ticker, group?.slug);
              // Linked only once the group's article ships, so the cell never
              // promises a page that returns a 404.
              const articleSlug = group?.articleSlugs?.[locale];
              return (
                <tr key={`${instrument.issuerSlug}/${instrument.ticker}`} className='border-b border-border last:border-0'>
                  <td className='px-3.5 py-2.5 font-mono text-[12px] font-medium'>
                    <div className='flex items-center gap-1.5'>
                      <Link href={localizeHref(`/stocks/${instrument.issuerSlug}/${instrument.ticker}`, locale)}>
                        {instrument.ticker}
                      </Link>
                      {videoSummary && (
                        <Link
                          href={localizeHref(`/stocks/${instrument.issuerSlug}/${instrument.ticker}#videos`, locale)}
                          title={
                            videoSummary.directCount > 0
                              ? t(
                                  `${videoSummary.totalCount} YouTube breakdown${videoSummary.totalCount > 1 ? 's' : ''} (includes dedicated episode)`,
                                  `${videoSummary.totalCount} 期 YouTube 视频（含个股专期）`,
                                  `YouTube解説動画 ${videoSummary.totalCount} 本（個別銘柄回あり）`
                                )
                              : t(
                                  `${videoSummary.totalCount} sector-group YouTube breakdown${videoSummary.totalCount > 1 ? 's' : ''}`,
                                  `${videoSummary.totalCount} 期板块分组 YouTube 视频`,
                                  `セクター解説動画 ${videoSummary.totalCount} 本`
                                )
                          }
                          aria-label={t(
                            `Watch YouTube breakdown for ${instrument.ticker}`,
                            `查看 ${instrument.ticker} 的 YouTube 视频拆解`,
                            `${instrument.ticker} のYouTube解説動画を見る`
                          )}
                          className={`inline-flex shrink-0 items-center rounded-sm border px-1 py-px text-[9.5px] leading-none transition-colors ${
                            videoSummary.directCount > 0
                              ? 'border-brand/50 bg-surface-2 text-brand hover:border-brand'
                              : 'border-border text-subtle hover:border-border-strong hover:text-foreground'
                          }`}
                        >
                          ▶{videoSummary.directCount > 1 ? ` ${videoSummary.directCount}` : ''}
                        </Link>
                      )}
                    </div>
                  </td>
                  {showIssuer && (
                    <td className='px-3.5 py-2.5 text-[12px] text-muted-foreground'>
                      <Link href={localizeHref(`/stocks/${instrument.issuerSlug}`, locale)}>
                        {issuerName(instrument.issuerSlug)}
                      </Link>
                    </td>
                  )}
                  <td className='px-3.5 py-2.5'>
                    {instrument.underlying.name}
                    {instrument.underlying.symbol && (
                      <span className='ml-1.5 font-mono text-[10.5px] text-subtle'>
                        {instrument.underlying.symbol}
                      </span>
                    )}
                  </td>
                  <td className='px-3.5 py-2.5 font-mono text-[11px] text-muted-foreground'>
                    {pick(UNDERLYING_KIND_LABEL[instrument.underlying.kind], locale)}
                    {leverage !== undefined && <span className='ml-1 text-subtle'>{leverage}x</span>}
                  </td>
                  <td className='px-3.5 py-2.5 font-mono text-[11px] text-muted-foreground'>
                    {group === undefined ? (
                      MISSING
                    ) : articleSlug === undefined ? (
                      pick(group.label, locale)
                    ) : (
                      <a href={articleHref(articleSlug, locale)} className='text-brand'>
                        {pick(group.label, locale)}
                      </a>
                    )}
                  </td>
                  <td className='tnum px-3.5 py-2.5 text-right font-mono text-[11.5px]'>
                    {formatPrice(quote?.priceUsd)}
                  </td>
                  <td className='tnum px-3.5 py-2.5 text-right font-mono text-[11.5px]'>
                    {formatUsd(quote?.marketCapUsd)}
                  </td>
                  <td className='tnum px-3.5 py-2.5 text-right font-mono text-[11.5px] text-muted-foreground'>
                    {formatUsd(quote?.volume24hUsd)}
                  </td>
                  <td
                    className={`tnum px-3.5 py-2.5 text-right font-mono text-[11.5px] ${TURNOVER_TONE_CLASS[turnoverTone(quote?.turnover)]}`}
                  >
                    {formatTurnover(quote?.turnover)}
                  </td>
                  <td
                    className={`tnum px-3.5 py-2.5 text-right font-mono text-[11.5px] ${changeToneClass(quote?.change7d)}`}
                  >
                    {formatChange(quote?.change7d)}
                  </td>
                  <td className='tnum px-3.5 py-2.5 text-right font-mono text-[11px] text-subtle'>
                    {instrument.listedAt}
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={showIssuer ? 11 : 10} className='px-3.5 py-5 font-mono text-[11.5px] text-subtle'>
                  {t('No instruments match this filter', '没有符合该筛选条件的标的', 'この条件に一致する銘柄はありません')}{' '}
                  {MISSING}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
