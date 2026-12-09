import fs from 'node:fs';
import path from 'node:path';
import { getPost, getRelatedPosts, getRelatedTopicSlugs, getLocalizedPosts, getPostHref } from '@/data/blog';
import { TOPICS, localizedTopic } from '@/data/topics';
import { articleHref, categoryLabel, formatLocaleDate, getTranslator, localizeHref, LOCALES, OG_LOCALES, type Locale } from '@/lib/i18n';
import { getArticleShell } from '@/lib/article-shell';
import { libraryItemHref, libraryKindLabel } from '@/lib/library/presentation';
import type { LibraryKind } from '@/lib/library/types';

const SITE = {
  name: 'kkdemian',
  url: 'https://kkdemian.com',
  avatarUrl: '/me.jpg',
  telegramUrl: 'https://t.me/kkdemian2050',
  xUrl: 'https://x.com/0xkkdemian',
};

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  thoughts: ['Crypto Market Analysis', 'Market Structure', 'Investment Thesis'],
  research: ['Crypto Research', 'Protocol Analysis', 'Market Structure'],
  economics: ['Token Economics', 'Macroeconomics', 'Digital Assets'],
  philosophy: ['Decentralization', 'Web3', 'Crypto Philosophy'],
  investing: ['Crypto Investment', 'Capital Allocation', 'Digital Assets'],
  ai: ['AI', 'AI Agents', 'Crypto x AI'],
  tech: ['Web3 Engineering', 'Blockchain Architecture', 'Software Engineering'],
  story: ['Digital Nomad', 'Web3 Builder', 'Indie Hacker'],
};

type ArticleLibraryItem = {
  slug: string;
  kind: LibraryKind;
  locales: Record<Locale, { title: string; reason: string }>;
};

const isDevelopment = process.env.NODE_ENV === 'development';
let libraryReadingCache: Record<string, ArticleLibraryItem[]> | null = null;

function getArticleLibraryReading(translationKey: string): ArticleLibraryItem[] {
  if (!libraryReadingCache || isDevelopment) {
    try {
      const filePath = path.join(process.cwd(), '.generated', 'article-library-reading.json');
      libraryReadingCache = JSON.parse(fs.readFileSync(filePath, 'utf8')) as Record<string, ArticleLibraryItem[]>;
    } catch {
      libraryReadingCache = {};
    }
  }
  return libraryReadingCache[translationKey] ?? [];
}

function resolveOgImageUrl(image: string | undefined) {
  if (!image || image.trim().length === 0) {
    return `${SITE.url}/og.png`;
  }
  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image;
  }
  if (image.startsWith('/')) {
    return `${SITE.url}${image}`;
  }
  return `${SITE.url}/${image}`;
}

function resolveArticleXDefault(
  translations: Partial<Record<Locale, string>> | undefined,
  sourceSlug: string,
  fallbackSlug: string,
  fallbackLocale: Locale
) {
  const entries = Object.entries(translations ?? {}) as Array<[Locale, string]>;
  if (translations?.en) return `${SITE.url}${articleHref(translations.en, 'en')}`;
  const sourceEntry = entries.find(([, target]) => target === sourceSlug);
  if (sourceEntry) return `${SITE.url}${articleHref(sourceEntry[1], sourceEntry[0])}`;
  return `${SITE.url}${articleHref(fallbackSlug, fallbackLocale)}`;
}

function countArticleWords(html: string) {
  const text = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ');
  const cjk = (text.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g) ?? []).length;
  const latin = (text.replace(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g, ' ').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []).length;
  return cjk + latin;
}

function toIsoOrNow(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString();
  }
  return date.toISOString();
}

function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement,t=localStorage.getItem('theme')||'dark';d.classList.remove('light','dark');if(t==='system'){var s=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.classList.add(s);d.style.colorScheme=s;}else{d.classList.add(t);d.style.colorScheme=t;}}catch(e){document.documentElement.classList.add('dark');}})();`;

const SVG_RSS = '<svg aria-hidden="true" class="size-4 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>';
const SVG_ARROW_RIGHT = '<svg aria-hidden="true" class="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
const SVG_ARROW_UP_RIGHT = '<svg aria-hidden="true" class="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
const SVG_ARROW_UP = '<svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>';
const SVG_SEND = '<svg aria-hidden="true" class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>';
const SVG_X = '<svg aria-hidden="true" class="size-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';

export async function renderArticleHtml(locale: Locale, slug: string, origin?: string): Promise<string | null> {
  const post = await getPost(slug);
  if (!post || (post.metadata.language ?? 'en') !== locale) {
    return null;
  }

  const shell = await getArticleShell(locale, origin);
  const t = getTranslator(locale);
  const href = (url: string) => localizeHref(url, locale);
  const relatedPosts = getLocalizedPosts(getRelatedPosts(post.slug), locale);
  const relatedTopicSlugs = getRelatedTopicSlugs(post.slug);
  const relatedTopics = relatedTopicSlugs
    .map((topicSlug) => TOPICS.find((item) => item.slug === topicSlug))
    .filter((item): item is (typeof TOPICS)[number] => Boolean(item))
    .map((topic) => localizedTopic(topic, locale));

  const language = post.metadata.language ?? 'en';
  const translations = post.metadata.translations ?? { [language]: post.slug };
  const translationEntries = Object.entries(translations) as Array<[Locale, string]>;
  const canonicalUrl = `${SITE.url}${articleHref(post.slug, language)}`;
  const xDefaultUrl = resolveArticleXDefault(translations, post.metadata.sourceSlug, post.slug, language);
  const ogImage = resolveOgImageUrl(post.metadata.image);
  const publishedAtIso = toIsoOrNow(post.metadata.publishedAt);
  const wordCount = post.metadata.wordCount ?? countArticleWords(post.source);
  const description = post.metadata.summary || `${post.metadata.title} - ${SITE.name}`;
  const socialTitle = post.metadata.title.includes(SITE.name) ? post.metadata.title : `${post.metadata.title} | ${SITE.name}`;

  const keywords = [
    ...new Set([
      ...relatedTopics.map((topic) => topic.name),
      ...(post.metadata.category && CATEGORY_KEYWORDS[post.metadata.category]
        ? CATEGORY_KEYWORDS[post.metadata.category]
        : ['Crypto Research', 'Market Structure']),
    ]),
  ];

  const dynamicKeywords = [
    ...(post.metadata.category ? [categoryLabel(post.metadata.category, locale)] : []),
    ...relatedTopics.map((topic) => topic.name),
    ...(relatedTopics.length === 0 ? ['Crypto Research', 'Market Structure'] : []),
  ].filter((value, index, array) => array.findIndex((item) => item.toLowerCase() === value.toLowerCase()) === index);

  const workTranslation = translationEntries
    .filter(([lang]) => lang !== language)
    .map(([lang, targetSlug]) => ({
      '@type': 'BlogPosting',
      inLanguage: lang,
      url: `${SITE.url}${articleHref(targetSlug, lang)}`,
    }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonicalUrl}#article`,
    headline: post.metadata.title,
    description: post.metadata.summary || post.metadata.title,
    image: ogImage,
    datePublished: publishedAtIso,
    dateModified: publishedAtIso,
    wordCount,
    author: {
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: SITE.name,
      url: SITE.url,
      jobTitle: 'Web3 Product Engineer & Crypto Researcher',
      image: `${SITE.url}${SITE.avatarUrl}`,
      sameAs: [
        'https://github.com/chuhemiao',
        'https://x.com/0xkkdemian',
        'https://www.youtube.com/@kkdemian',
        'https://t.me/kkdemian2050',
      ],
    },
    publisher: {
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: SITE.name,
      url: SITE.url,
      image: `${SITE.url}${SITE.avatarUrl}`,
    },
    isPartOf: {
      '@type': 'Blog',
      '@id': `${SITE.url}/${locale}/blog#blog`,
      name: `${SITE.name} ${t('Blog', '博客', 'ブログ')}`,
      url: `${SITE.url}/${locale}/blog`,
    },
    url: canonicalUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    keywords: dynamicKeywords,
    ...(relatedTopics.length > 0
      ? {
          about: relatedTopics.map((topic) => ({
            '@type': 'Thing',
            name: topic.name,
            url: `${SITE.url}${href(`/topics/${topic.slug}`)}`,
          })),
        }
      : {}),
    ...(workTranslation.length > 0 ? { workTranslation } : {}),
    articleSection: post.metadata.category || 'Technology',
    inLanguage: language,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${SITE.url}/${locale}` },
      { '@type': 'ListItem', position: 2, name: t('Blog', '博客', 'ブログ'), item: `${SITE.url}/${locale}/blog` },
      { '@type': 'ListItem', position: 3, name: post.metadata.title, item: canonicalUrl },
    ],
  };

  const alternateLanguages: Record<string, string> = {
    ...Object.fromEntries(
      translationEntries.map(([loc, target]) => [loc, `${SITE.url}${articleHref(target, loc)}`])
    ),
    "x-default": xDefaultUrl,
  };

  const alternateLinks = [
    ...Object.entries(alternateLanguages).map(
      ([loc, url]) => `<link rel="alternate" hreflang="${loc}" href="${escapeHtml(url)}"/>`
    ),
    `<link rel="alternate" type="application/rss+xml" href="${escapeHtml(`${SITE.url}/rss-${language}.xml`)}"/>`,
  ].join('\n');

  const ogAlternateMeta = translationEntries
    .filter(([loc]) => loc !== language)
    .map(([loc]) => OG_LOCALES[loc])
    .filter(Boolean)
    .map((ogLoc) => `<meta property="og:locale:alternate" content="${ogLoc}"/>`)
    .join('\n');

  const minLevel = post.toc.length > 0 ? Math.min(...post.toc.map((item) => item.level)) : 2;
  const tocHtml =
    post.toc.length > 0
      ? `<aside data-article-toc="1" class="hidden xl:block xl:sticky xl:top-24 xl:max-h-[calc(100vh-6rem)] xl:self-start xl:overflow-y-auto"><div class="border-l-2 border-border pl-3"><h2 class="text-xs font-medium uppercase tracking-wider mb-3 text-muted-foreground">${escapeHtml(t('On this page', '本页目录', '目次'))}</h2><ul class="space-y-1">${post.toc
          .map(
            (item) =>
              `<li style="padding-left:${(item.level - minLevel) * 6}px"><a href="#${escapeHtml(item.id)}" class="block py-0.5 leading-snug transition-colors hover:text-foreground line-clamp-2 text-xs text-muted-foreground">${escapeHtml(item.text)}</a></li>`
          )
          .join('')}</ul></div></aside>`
      : '';

  const libraryItems = getArticleLibraryReading(post.metadata.translationKey);
  const libraryHtml =
    libraryItems.length > 0
      ? `<section class="mt-8 border-t border-border pt-6" aria-label="${escapeHtml(t('Further reading from the Library', '资料库延伸阅读', 'ライブラリの関連資料'))}"><h2 class="mb-2 text-base font-medium">${escapeHtml(t('Further reading', '延伸阅读', '関連資料'))}</h2><p class="mb-4 text-xs leading-6 text-muted-foreground">${escapeHtml(t('Editorial reading leads. A link does not establish support for the article’s conclusions.', '编辑挑选的阅读线索，关联不代表资料支持文章结论。', '編集者が選んだ読書の手がかりです。リンクは記事の結論への支持を示しません。'))}</p><ul class="border-t border-border">${libraryItems
          .map(
            (item) =>
              `<li class="border-b border-border py-4"><a href="${escapeHtml(libraryItemHref(item.slug, locale))}" class="text-sm font-medium leading-7 hover:text-brand">${escapeHtml(item.locales[locale]?.title ?? '')} ↗</a><span class="ml-3 text-[10px] text-subtle">${escapeHtml(libraryKindLabel(item.kind, locale))}</span><p class="mt-1 text-xs leading-6 text-muted-foreground">${escapeHtml(item.locales[locale]?.reason ?? '')}</p></li>`
          )
          .join('')}</ul></section>`
      : '';

  const relatedTopicsHtml =
    relatedTopics.length > 0
      ? `<div class="mt-10 flex flex-wrap gap-2"><span class="text-xs font-medium text-muted-foreground self-center">${escapeHtml(t('Related topics:', '相关主题：', '関連トピック：'))}</span>${relatedTopics
          .map(
            (topic) =>
              `<a href="${escapeHtml(href(`/topics/${topic.slug}`))}" class="inline-flex items-center gap-1 rounded-sm border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-border-strong">${escapeHtml(topic.emoji)} ${escapeHtml(topic.name)}</a>`
          )
          .join('')}</div>`
      : '';

  const relatedPostsHtml =
    relatedPosts.length > 0
      ? `<div class="mt-10"><div class="flex items-center justify-between mb-4"><span class="text-sm font-semibold text-foreground">${escapeHtml(t('More in', '更多文章：', '関連記事：'))} ${escapeHtml(categoryLabel(post.metadata.category ?? 'research', locale))}</span><a href="${escapeHtml(href(`/blog?category=${post.metadata.category}`))}" class="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">${escapeHtml(t('See all', '查看全部', 'すべて見る'))} ${SVG_ARROW_RIGHT}</a></div><div class="space-y-3">${relatedPosts
          .map(
            (p) =>
              `<a href="${escapeHtml(getPostHref(p, locale))}" class="group flex items-start justify-between gap-3 rounded border border-border bg-surface px-4 py-3.5 transition-all hover:border-border-strong"><div class="min-w-0"><div class="truncate text-sm font-semibold text-foreground">${escapeHtml(p.metadata.title)}</div>${
                p.metadata.summary
                  ? `<p class="mt-1 line-clamp-1 text-xs text-muted-foreground">${escapeHtml(p.metadata.summary)}</p>`
                  : ''
              }<div class="mt-1.5 text-[10px] text-muted-foreground">${escapeHtml(formatLocaleDate(p.metadata.publishedAt, locale))}</div></div>${SVG_ARROW_UP_RIGHT}</a>`
          )
          .join('')}</div></div>`
      : '';

  const missingTransNotice = LOCALES.some((target) => !translations[target])
    ? `<p class="mb-8 text-xs text-muted-foreground">${escapeHtml(t('Use the language menu at the top to open an available translation. Languages without a translation open the article list.', '通过顶部语言菜单打开已有译文；尚无译文的语言会打开文章列表。', 'ページ上部の言語メニューから利用可能な翻訳を開けます。翻訳のない言語は記事一覧を開きます。'))}</p>`
    : '';

  const categoryCrumb = post.metadata.category
    ? `<span aria-hidden="true">/</span><a href="${escapeHtml(href(`/blog?category=${post.metadata.category}`))}" class="transition-colors hover:text-foreground">${escapeHtml(categoryLabel(post.metadata.category, locale))}</a>`
    : '';

  const categoryMeta = post.metadata.category
    ? `<span aria-hidden="true">·</span><span class="uppercase">${escapeHtml(categoryLabel(post.metadata.category, locale))}</span>`
    : '';

  return `<!DOCTYPE html>
<html lang="${language}" class="dark">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${escapeHtml(socialTitle)}</title>
<meta name="description" content="${escapeHtml(description)}"/>
<meta name="keywords" content="${escapeHtml(keywords.join(','))}"/>
<meta name="author" content="${escapeHtml(SITE.name)}"/>
<meta name="creator" content="${escapeHtml(SITE.name)}"/>
<meta name="publisher" content="${escapeHtml(SITE.name)}"/>
<meta name="referrer" content="origin-when-cross-origin"/>
<meta name="robots" content="index, follow"/>
<meta name="googlebot" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1"/>
<meta name="category" content="${escapeHtml(post.metadata.category || 'Technology')}"/>
<link rel="canonical" href="${escapeHtml(canonicalUrl)}"/>
${alternateLinks}
<link rel="manifest" href="/manifest.webmanifest"/>
<link rel="icon" href="/favicon.ico"/>
<meta property="og:title" content="${escapeHtml(socialTitle)}"/>
<meta property="og:description" content="${escapeHtml(description)}"/>
<meta property="og:url" content="${escapeHtml(canonicalUrl)}"/>
<meta property="og:site_name" content="${escapeHtml(SITE.name)}"/>
<meta property="og:locale" content="${OG_LOCALES[language]}"/>
${ogAlternateMeta}
<meta property="og:type" content="article"/>
<meta property="article:published_time" content="${escapeHtml(post.metadata.publishedAt)}"/>
<meta property="article:author" content="${escapeHtml(SITE.name)}"/>
<meta property="og:image" content="${escapeHtml(ogImage)}"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
${ogImage.endsWith('.png') ? '<meta property="og:image:type" content="image/png"/>' : ''}
<meta property="og:image:alt" content="${escapeHtml(post.metadata.title)}"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:creator" content="@0xkkdemian"/>
<meta name="twitter:title" content="${escapeHtml(socialTitle)}"/>
<meta name="twitter:description" content="${escapeHtml(description)}"/>
<meta name="twitter:image" content="${escapeHtml(ogImage)}"/>
${shell.fontPreloads}
${shell.cssLinks}
<script>${THEME_INIT_SCRIPT}</script>
</head>
<body class="${escapeHtml(shell.bodyClass)}">
${shell.headerHtml}
<main id="blog" class="mx-auto w-full max-w-6xl px-4 pb-dock-safe pt-6 sm:px-6 sm:pb-dock-safe-lg sm:pt-10 lg:px-8">
<div class="xl:grid xl:grid-cols-[220px_minmax(0,1fr)] xl:gap-12">
${tocHtml}
<div class="min-w-0 xl:max-w-3xl">
<script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
<script type="application/ld+json">${safeJsonLd(breadcrumbJsonLd)}</script>
<nav aria-label="${escapeHtml(t('Breadcrumb', '面包屑', 'パンくず'))}" class="mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-subtle">
<a href="${escapeHtml(href('/'))}" class="transition-colors hover:text-foreground">${escapeHtml(t('Home', '首页', 'ホーム'))}</a>
<span aria-hidden="true">/</span>
<a href="${escapeHtml(href('/blog'))}" class="transition-colors hover:text-foreground">${escapeHtml(t('Blog', '博客', 'ブログ'))}</a>
${categoryCrumb}
</nav>
<h1 class="mb-4 max-w-[760px] text-[27px] font-semibold leading-[1.22] tracking-[-0.028em] sm:text-[38px]">${escapeHtml(post.metadata.title)}</h1>
${post.metadata.summary ? `<p class="mb-6 max-w-[760px] font-serif text-[17px] leading-[1.75] text-muted-foreground sm:text-[18px]">${escapeHtml(post.metadata.summary)}</p>` : ''}
<div class="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border pb-5 font-mono text-[12px] tracking-[0.04em] text-subtle">
<time dateTime="${escapeHtml(publishedAtIso)}" class="tnum">${escapeHtml(formatLocaleDate(post.metadata.publishedAt, locale))}</time>
${categoryMeta}
</div>
${missingTransNotice}
<article lang="${language}" class="article-prose prose max-w-none break-words dark:prose-invert">${post.source}</article>
${libraryHtml}
${relatedTopicsHtml}
<div class="mt-10 rounded border border-border bg-surface p-6">
<div class="flex items-center gap-2 mb-3">${SVG_RSS}<span class="text-sm font-semibold text-foreground">${escapeHtml(t('Stay updated', '订阅更新', '最新情報を受け取る'))}</span></div>
<p class="text-sm text-muted-foreground leading-6 mb-4">${escapeHtml(t('Get weekly research updates, market signals, and listing intelligence — follow along on Telegram or X.', '在 Telegram 或 X 关注每周研究、市场信号与上币动态。', 'Telegram や X で毎週のリサーチ、市場シグナル、上場情報をチェック。'))}</p>
<div class="flex flex-wrap gap-3">
<a href="${escapeHtml(SITE.telegramUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-all hover:border-border-strong">${SVG_SEND}${escapeHtml(t('Follow on Telegram', '关注 Telegram', 'Telegram でフォロー'))}</a>
<a href="${escapeHtml(SITE.xUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:border-border-strong hover:text-foreground">${SVG_X}${escapeHtml(t('Follow on X', '关注 X', 'X でフォロー'))}</a>
</div>
</div>
${relatedPostsHtml}
</div>
</div>
</main>
<button data-article-scroll-top="1" type="button" class="hidden fixed bottom-8 right-8 p-3 rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 z-50" aria-label="${escapeHtml(t('Scroll to top', '返回顶部', 'ページの先頭へ'))}">${SVG_ARROW_UP}</button>
${shell.footerHtml}
<script src="/js/article-ui.js" defer></script>
</body>
</html>`;
}

export async function renderArticleNotFoundHtml(locale: Locale, origin?: string): Promise<string> {
  const shell = await getArticleShell(locale, origin);
  const t = getTranslator(locale);
  const href = (url: string) => localizeHref(url, locale);
  return `<!DOCTYPE html>
<html lang="${locale}" class="dark">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>404 | ${escapeHtml(SITE.name)}</title>
<meta name="robots" content="noindex, nofollow"/>
${shell.fontPreloads}
${shell.cssLinks}
<script>${THEME_INIT_SCRIPT}</script>
</head>
<body class="${escapeHtml(shell.bodyClass)}">
${shell.headerHtml}
<main class="mx-auto flex min-h-[55vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
<p class="font-mono text-xs uppercase tracking-[0.2em] text-subtle">404</p>
<h1 class="mt-3 text-2xl font-semibold">${escapeHtml(t('Article not found', '未找到该文章', '記事が見つかりません'))}</h1>
<a href="${escapeHtml(href('/blog'))}" class="mt-6 rounded-sm border border-border px-4 py-2 font-mono text-xs text-foreground hover:border-border-strong">${escapeHtml(t('Browse articles', '浏览文章列表', '記事一覧へ戻る'))}</a>
</main>
${shell.footerHtml}
<script src="/js/article-ui.js" defer></script>
</body>
</html>`;
}
