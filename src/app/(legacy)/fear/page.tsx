import { localizedPageMetadata } from '@/lib/localized-metadata';
import { getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import FearClient from './fear-client';
import { MarketNews } from '@/components/market-news';
import { DATA } from '@/data/resume';
import fearSnapshot from '@/data/fear-dashboard-snapshot.json';
import type { FearDashboardData } from '@/lib/fear-data';
import type { Metadata } from 'next';

export const metadata: Metadata = localizedPageMetadata('/fear', 'en');

export default async function FearPage() {
  return renderPage('en');
}

export async function renderPage(locale: Locale) {
  const t = getTranslator(locale);
  const pageUrl = `${DATA.url}${localizeHref('/fear', locale)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${DATA.url}${localizeHref('/', locale)}` },
          { '@type': 'ListItem', position: 2, name: t('Fear & Greed', '恐惧与贪婪', '恐怖と強欲'), item: pageUrl },
        ],
      },
      {
        '@type': 'WebApplication',
        name: t('kkdemian Fear & Greed — Bitcoin Regime Dashboard', 'kkdemian 恐惧与贪婪 — 比特币周期监测', 'kkdemian 恐怖と強欲 — ビットコイン相場局面ダッシュボード'),
        description: t('Monitor Bitcoin and crypto market sentiment, valuation metrics, and market regimes.', '监测比特币与加密市场情绪、估值指标、链上活动及市场周期状态。', 'ビットコインと暗号資産の市場心理、バリュエーション、オンチェーン指標、相場局面を監視。'),
        url: pageUrl,
        inLanguage: locale,
        applicationCategory: 'FinanceApplication',
        author: { '@type': 'Person', '@id': `${DATA.url}/#person`, name: DATA.name, url: DATA.url },
      },
    ],
  };
  return (
    <main lang={locale} className='mx-auto w-full max-w-[1150px] px-4 pb-dock-safe pt-6 sm:px-6 sm:pb-dock-safe-lg sm:pt-10 lg:px-8'>
      <script type='application/ld+json' suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FearClient data={fearSnapshot as FearDashboardData}>
        <MarketNews page='fear' locale={locale} />
      </FearClient>
    </main>
  );
}
