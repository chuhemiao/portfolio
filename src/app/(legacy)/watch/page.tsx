import { localizedPageMetadata } from '@/lib/localized-metadata';
import { getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import WatchClient from './watch-client';
import { ListingEvents } from './listing-events';
import { MarketNews } from '@/components/market-news';
import news from '@/data/market-news.json';
import listingEvents from '@/data/watch-listing-events.json';
import { DATA } from '@/data/resume';
import { getWatchData } from '@/lib/watch-data';
import { readWatchListingEvents } from '@/lib/watch-listing-events';
import type { Metadata } from 'next';

const verifiedEvents = readWatchListingEvents(listingEvents, news.panels.watch);

export const metadata: Metadata = localizedPageMetadata('/watch', 'en');

export default async function WatchPage() {
  return renderPage('en');
}

export async function renderPage(locale: Locale) {
  const t = getTranslator(locale);
  const data = await getWatchData();
  const pageUrl = `${DATA.url}${localizeHref('/watch', locale)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${DATA.url}${localizeHref('/', locale)}` },
          { '@type': 'ListItem', position: 2, name: t('Listing Watch', '上币监测', '上場ウォッチ'), item: pageUrl },
        ],
      },
      {
        '@type': 'WebApplication',
        name: t('kkdemian Listing Watch — Crypto Exchange Listing Intelligence', 'kkdemian 上币监测 — 交易所上币情报', 'kkdemian 上場ウォッチ — 取引所上場インテリジェンス'),
        description: t('Track exchange listings and crypto market opportunities across Binance, OKX, Bybit, Bitget, Coinbase, Upbit, and Hyperliquid.', '跟踪 Binance、OKX、Bybit、Bitget、Coinbase、Upbit 与 Hyperliquid 的交易所上币动态与市场信号。', 'Binance、OKX、Bybit、Bitget、Coinbase、Upbit、Hyperliquid の上場動向と市場シグナルを追跡。'),
        url: pageUrl,
        inLanguage: locale,
        applicationCategory: 'FinanceApplication',
        author: { '@type': 'Person', '@id': `${DATA.url}/#person`, name: DATA.name, url: DATA.url },
      },
    ],
  };
  return (
    <div lang={locale}>
      <script type='application/ld+json' suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <WatchClient data={data}>
        {verifiedEvents ? <ListingEvents {...verifiedEvents} locale={locale} /> : null}
        <MarketNews page='watch' locale={locale} />
      </WatchClient>
    </div>
  );
}
