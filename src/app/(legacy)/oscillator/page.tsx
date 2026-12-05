import { localizedPageMetadata } from '@/lib/localized-metadata';
import { getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import OscillatorClient from './oscillator-client';
import { MarketNews } from '@/components/market-news';
import { DATA } from '@/data/resume';
import { getOscillatorData } from '@/lib/oscillator-data';
import type { Metadata } from 'next';

export const metadata: Metadata = localizedPageMetadata('/oscillator', 'en');

export default async function OscillatorPage() {
  return renderPage('en');
}

export async function renderPage(locale: Locale) {
  const t = getTranslator(locale);
  const pageUrl = `${DATA.url}${localizeHref('/oscillator', locale)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${DATA.url}${localizeHref('/', locale)}` },
          { '@type': 'ListItem', position: 2, name: t('Altcoin Oscillator', '山寨币振荡指标', 'アルトコイン・オシレーター'), item: pageUrl },
        ],
      },
      {
        '@type': 'WebApplication',
        inLanguage: locale,
        name: t('kkdemian Oscillator — Altcoin Strength Monitor', 'kkdemian 山寨币强弱监测', 'kkdemian アルトコイン強弱モニター'),
        description: t('Altcoin strength monitor using ALT/BTC oscillator thesis. Research watchlist, market breadth table, and BTC market heat index.', '基于 ALT/BTC 震荡指标的山寨币强弱监测，涵盖研究列表、市场广度与 BTC 热度。', 'ALT/BTC に基づくアルトコイン強弱モニター。リサーチ対象、市場の広がり、BTC 過熱度を表示。'),
        url: pageUrl,
        applicationCategory: 'FinanceApplication',
        author: { '@type': 'Person', '@id': `${DATA.url}/#person`, name: DATA.name, url: DATA.url },
      },
    ],
  };
  const data = await getOscillatorData();
  return (
    <div className='relative left-1/2 min-h-[100dvh] w-screen -translate-x-1/2 overflow-x-clip'>
      <main className='relative mx-auto w-full max-w-[1150px] px-4 pb-dock-safe pt-6 sm:px-6 sm:pb-dock-safe-lg sm:pt-10 lg:px-8'>
        <script type='application/ld+json' suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <OscillatorClient data={data}>
          <MarketNews page='oscillator' locale={locale} />
        </OscillatorClient>
      </main>
    </div>
  );
}
