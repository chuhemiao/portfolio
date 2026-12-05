import { localizedPageMetadata } from '@/lib/localized-metadata';
import { getBlogPosts, getPostHref, getLocalizedPosts } from '@/data/blog';
import { getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import { DATA } from '@/data/resume';
import type { Metadata } from 'next';
import BlogClient, { type BlogListPost } from './blog-client';

export const metadata: Metadata = localizedPageMetadata('/blog', 'en');

const POSTS_PER_PAGE = 12;
const JSON_LD_ITEM_LIMIT = 100;

export async function renderPage(locale: Locale) {
  const t = getTranslator(locale);
  // blog-index.json is already sorted newest-first by the content compiler.
  const posts = await getBlogPosts();
  const sortedPosts = getLocalizedPosts(posts, locale);
  const initialPosts: BlogListPost[] = sortedPosts.slice(0, POSTS_PER_PAGE).map((post) => ({
    slug: post.slug,
    metadata: {
      title: post.metadata.title,
      summary: post.metadata.summary,
      publishedAt: post.metadata.publishedAt,
      language: post.metadata.language,
      category: post.metadata.category,
      translationKey: post.metadata.translationKey,
      sourceSlug: post.metadata.sourceSlug,
      translations: post.metadata.translations,
    },
  }));

  const blogUrl = `${DATA.url}${localizeHref('/blog', locale)}`;

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${blogUrl}#blog`,
    name: `${DATA.name} ${t('Blog', '博客', 'ブログ')}`,
    description: t(
      'Deep-dive research, essays, and market observations on crypto, DeFi, tokenized equities, AI, and macro market structure.',
      '关于加密资产、DeFi、链上美股、AI 与宏观市场结构的深度研究、长文分析与市场观察。',
      '暗号資産、DeFi、トークン化米国株、AI、マクロ市場構造に関するリサーチ記事・考察・市場観察のアーカイブ。'
    ),
    inLanguage: locale,
    url: blogUrl,
    author: {
      '@type': 'Person',
      '@id': `${DATA.url}/#person`,
      name: DATA.name,
      url: DATA.url,
    },
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${DATA.name} ${t('Blog Posts', '博客文章', 'ブログ記事')}`,
    description: t('Articles on Web3, DeFi, crypto investing, and blockchain technology.', '关于 Web3、DeFi、加密资产投资和区块链技术的文章。', 'Web3、DeFi、暗号資産投資、ブロックチェーン技術に関する記事。'),
    url: blogUrl,
    numberOfItems: sortedPosts.length,
    itemListElement: sortedPosts.slice(0, JSON_LD_ITEM_LIMIT).map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${DATA.url}${getPostHref(post, post.metadata.language)}`,
      name: post.metadata.title,
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${DATA.url}${localizeHref('/', locale)}` },
      { '@type': 'ListItem', position: 2, name: t('Blog', '博客', 'ブログ'), item: blogUrl },
    ],
  };

  return (
    <div className='relative left-1/2 min-h-[100dvh] w-screen -translate-x-1/2 overflow-x-clip'>
      <main className='relative mx-auto w-full max-w-4xl px-4 pb-dock-safe pt-6 sm:px-6 sm:pb-dock-safe-lg sm:pt-10 lg:px-8'>
        <script
          type='application/ld+json'
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
        />
        <script
          type='application/ld+json'
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
        <script
          type='application/ld+json'
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <BlogClient initialPosts={initialPosts} totalLocalizedCount={sortedPosts.length} />
      </main>
    </div>
  );
}

export default async function BlogPage() {
  return renderPage('en');
}
