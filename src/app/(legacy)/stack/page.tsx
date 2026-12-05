import { localizedPageMetadata } from '@/lib/localized-metadata';
import { getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import StackClient from './stack-client';
import { DATA } from '@/data/resume';
import type { Metadata } from 'next';

export const metadata: Metadata = localizedPageMetadata('/stack', 'en');

export default function StackPage() {
  return renderPage('en');
}

export function renderPage(locale: Locale) {
  const t = getTranslator(locale);
  const pageUrl = `${DATA.url}${localizeHref('/stack', locale)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${DATA.url}${localizeHref('/', locale)}` },
          { '@type': 'ListItem', position: 2, name: t('Stack', '工具栈', 'ツールスタック'), item: pageUrl },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: `${DATA.name} ${t('Stack', '工具栈', 'ツールスタック')}`,
        description: t('Tools, books, data sources, crypto cards, and AI workflows for building and research.', '用于 Web3 开发与加密研究的工具、推荐书籍、数据源、加密卡与 AI 工作流。', 'Web3 開発とリサーチに使うツール、書籍、データソース、暗号資産カード、AI ワークフロー。'),
        url: pageUrl,
        inLanguage: locale,
        author: { '@type': 'Person', '@id': `${DATA.url}/#person`, name: DATA.name, url: DATA.url },
      },
    ],
  };
  return (
    <main lang={locale} className='mx-auto w-full max-w-[1150px] px-4 pb-dock-safe pt-6 sm:px-6 sm:pb-dock-safe-lg sm:pt-10 lg:px-8'>
      <script type='application/ld+json' suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <StackClient />
    </main>
  );
}
