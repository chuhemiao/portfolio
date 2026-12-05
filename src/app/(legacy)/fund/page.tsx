import { localizedPageMetadata } from '@/lib/localized-metadata';
import { getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import FundClient from './fund-client';
import { DATA } from '@/data/resume';
import type { Metadata } from 'next';

export const metadata: Metadata = localizedPageMetadata('/fund', 'en');

export default function FundPage() {
  return renderPage('en');
}

export function renderPage(locale: Locale) {
  const t = getTranslator(locale);
  const pageUrl = `${DATA.url}${localizeHref('/fund', locale)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${DATA.url}${localizeHref('/', locale)}` },
          { '@type': 'ListItem', position: 2, name: t('Capital Map', '资金地图', '資金マップ'), item: pageUrl },
        ],
      },
      {
        '@type': 'WebPage',
        inLanguage: locale,
        name: t('kkdemian Fund — Capital Map', 'kkdemian 投资组合 — 资本配置图', 'kkdemian 投資ポートフォリオ — 資本配分マップ'),
        description: t('Live capital allocation map covering crypto assets, L1s, stablecoin crypto cards, DeFi infrastructure, US equities, and prediction markets.', '资本配置图，覆盖加密资产、公链、稳定币卡、DeFi 基础设施、美股与预测市场。', '暗号資産、L1、ステーブルコインカード、DeFi インフラ、米国株、予測市場の資本配分マップ。'),
        url: pageUrl,
        author: { '@type': 'Person', '@id': `${DATA.url}/#person`, name: DATA.name, url: DATA.url },
      },
    ],
  };
  return (
    <div className='relative left-1/2 min-h-[100dvh] w-screen -translate-x-1/2 overflow-x-clip'>
      <main className='relative mx-auto w-full max-w-[1150px] px-4 pb-dock-safe pt-6 sm:px-6 sm:pb-dock-safe-lg sm:pt-10 lg:px-8'>
        <script type='application/ld+json' suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <FundClient />
      </main>
    </div>
  );
}
