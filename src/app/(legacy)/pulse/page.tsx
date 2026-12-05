import { localizedPageMetadata } from '@/lib/localized-metadata';
import { getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import CardWeekly from './card-weekly';
import PulseClient from './pulse-client';
import { DATA } from '@/data/resume';
import { getPulseData } from '@/lib/pulse-data';
import type { Metadata } from 'next';

export const metadata: Metadata = localizedPageMetadata('/pulse', 'en');

export default async function PulsePage() {
  return renderPage('en');
}

export async function renderPage(locale: Locale) {
  const t = getTranslator(locale);
  const data = await getPulseData();
  const pageUrl = `${DATA.url}${localizeHref('/pulse', locale)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${DATA.url}${localizeHref('/', locale)}` },
          { '@type': 'ListItem', position: 2, name: t('Market Pulse', '市场脉搏', 'マーケットパルス'), item: pageUrl },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: t('kkdemian Market Pulse — Web3 Intelligence Dashboard', 'kkdemian 市场脉搏 — Web3 市场情报', 'kkdemian マーケットパルス — Web3 市場インテリジェンス'),
        description: t('Web3 market intelligence, trends, signals, and weekly research snapshots.', 'Web3 市场情报、叙事热度、趋势信号与每周研究快照。', 'Web3 の市場情報、トレンド、シグナル、週次リサーチのスナップショット。'),
        url: pageUrl,
        inLanguage: locale,
        author: { '@type': 'Person', '@id': `${DATA.url}/#person`, name: DATA.name, url: DATA.url },
      },
    ],
  };
  return (
    <div lang={locale}>
      <script type='application/ld+json' suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PulseClient data={data}><CardWeekly locale={locale} /></PulseClient>
    </div>
  );
}
