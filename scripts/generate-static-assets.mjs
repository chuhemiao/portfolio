import fs from 'node:fs/promises';
import path from 'node:path';

import { LOCALES, articleHref, localizeHref } from '../src/lib/i18n.ts';
import { instrumentRouteParams, issuerSlugsWithInstruments } from '../src/data/instruments.ts';
import { loadTopics } from './lib/content/indexes.mjs';
import {
  ARTICLE_LIBRARY_READING_FILE,
  BLOG_INDEX_FILE,
  ROOT,
  TOPIC_INDEX_FILE,
} from './lib/content/paths.mjs';
import { QUOTES_AS_OF } from '../src/data/instruments.ts';
import { readCurrentLibrary } from './library/public-reader.mjs';
import { RSS_ITEM_LIMIT } from './lib/feeds.mjs';

const PUBLIC_DIR = path.join(ROOT, 'public');
const SITEMAP_DIR = path.join(PUBLIC_DIR, 'sitemaps');
const DATA_DIR = path.join(PUBLIC_DIR, 'data');
const SITEMAP_SHARD_SIZE = 5000;
const CRAWL_DELAY_SECONDS = 10;
const SEARCH_BOT_CRAWL_DELAY_SECONDS = 2;

// Legacy /blog/<slug> URLs are redirect stubs kept for links indexed before the
// move to /<locale>/blog/<slug>. They hold no content yet doubled the crawlable
// surface, so they stay out of it; the localized URLs are matched by neither
// pattern and keep their place in the sitemap.
const DISALLOWED_PATHS = ['/api/', '/private/', '/blog/'];

// Backlink crawlers that send no readers. Across ~15k URLs each full pass is
// paid for in Edge Requests, and these three honour robots.txt. Scrapers that
// ignore it have to be stopped at the firewall instead.
const BLOCKED_BOTS = ['AhrefsBot', 'SemrushBot', 'MJ12bot', 'DotBot', 'DataForSeoBot'];

const SITE = {
  name: 'kkdemian',
  url: 'https://kkdemian.com',
  description:
    'Web3 Product Engineer, digital nomad, and crypto researcher. Founder of iBuidl, TPM at Yamaswap.',
  summary:
    'Web3 Product Engineer, digital nomad, and crypto researcher. Founder of iBuidl, TPM at Yamaswap. Building market tools and publishing research across DeFi, exchanges, stablecoins, AI x Crypto, and capital allocation.',
  skills: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Solana',
    'Solidity',
    'Go',
    'Rust',
    'Python',
    'Product Strategy',
    'Crypto Research',
  ],
};

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// The content compiler owns MDX discovery. This script only consumes its
// index, so a build never scans content/ twice.
async function loadPosts() {
  let index;

  try {
    index = JSON.parse(await fs.readFile(BLOG_INDEX_FILE, 'utf8'));
  } catch (error) {
    throw new Error(
      `Missing or unreadable ${path.relative(ROOT, BLOG_INDEX_FILE)}. Run "pnpm content:build" first.\n${String(error)}`
    );
  }

  // blog-index.json is already sorted newest-first.
  return index.posts.map((post) => ({
    slug: post.slug,
    metadata: {
      title: post.title || post.slug,
      publishedAt: post.publishedAt || new Date(0).toISOString(),
      summary: post.summary || '',
      category: post.category || 'tech',
      language: post.language || 'en',
      translationKey: post.translationKey || post.slug,
      sourceSlug: post.sourceSlug || post.slug,
      translations: post.translations || { [post.language || 'en']: post.slug },
    },
  }));
}

async function loadTopicIndex() {
  try {
    return JSON.parse(await fs.readFile(TOPIC_INDEX_FILE, 'utf8'));
  } catch {
    return {};
  }
}

function renderRss(posts, locale) {
  const title = locale === 'zh-CN' ? '博客' : locale === 'ja' ? 'ブログ' : 'Blog';
  const latestPost = posts[0];
  const lastBuildDate = latestPost
    ? new Date(latestPost.metadata.publishedAt).toUTCString()
    : new Date().toUTCString();

  // A feed is a change notification, not an archive: shipping all 7k posts made
  // rss.xml 5.5 MB and grew it with every article, for readers that only ever
  // consume the newest entries. <guid> keeps its legacy /blog/<slug> form so
  // subscribers do not re-surface the whole history as unread.
  const items = posts
    .slice(0, RSS_ITEM_LIMIT)
    .map((post) => {
      const postUrl = escapeXml(`${SITE.url}${articleHref(post.slug, post.metadata.language)}`);
      return `<item>
  <title>${escapeXml(post.metadata.title)}</title>
  <link>${postUrl}</link>
  <guid>${escapeXml(`${SITE.url}/blog/${post.slug}`)}</guid>
  <pubDate>${new Date(post.metadata.publishedAt).toUTCString()}</pubDate>
  <description>${escapeXml(post.metadata.summary)}</description>
</item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${escapeXml(SITE.name)} ${title}</title>
  <link>${SITE.url}${locale ? `/${locale}` : ''}/blog</link>
  <description>${escapeXml(SITE.description)}</description>
  ${locale ? `<language>${locale}</language>` : ''}
  <lastBuildDate>${lastBuildDate}</lastBuildDate>
${items}
</channel>
</rss>`;
}

function deduplicatePosts(posts) {
  const byKey = new Map();
  for (const post of posts) {
    const key = post.metadata.translationKey || post.slug;
    const group = byKey.get(key);
    if (group) group.push(post);
    else byKey.set(key, [post]);
  }
  return [...byKey.values()].map((group) => {
    const primary =
      group.find((post) => post.metadata.language === 'en') ??
      group.find((post) => post.slug === post.metadata.sourceSlug) ??
      group[0];
    const byLocale = Object.fromEntries(group.map((post) => [post.metadata.language, post]));
    return { primary, byLocale };
  });
}

function formatDedupPostLine({ primary, byLocale }) {
  const date = String(primary.metadata.publishedAt || '').slice(0, 10);
  const category = primary.metadata.category || 'research';
  const url = `${SITE.url}${articleHref(primary.slug, primary.metadata.language)}`;
  const altLinks = LOCALES.filter((locale) => locale !== primary.metadata.language && byLocale[locale])
    .map((locale) => `[${locale === 'zh-CN' ? '中文' : locale === 'ja' ? '日本語' : 'EN'}](${SITE.url}${articleHref(byLocale[locale].slug, locale)})`);
  const altSuffix = altLinks.length > 0 ? ` (${altLinks.join(' · ')})` : '';
  const summary = primary.metadata.summary ? `: ${primary.metadata.summary.replace(/\s+/g, ' ').trim()}` : '';
  return `- [${primary.metadata.title}](${url}) [${date} | ${category}]${summary}${altSuffix}`;
}

function renderLlmsTxt(posts, topics, libraryItems) {
  const uniquePosts = deduplicatePosts(posts);
  const curatedLibraryCount = libraryItems.filter((item) => item.detail_enabled).length;
  const blogList = uniquePosts.slice(0, 30).map(formatDedupPostLine).join('\n');
  const topicList = topics
    .map((topic) => `- [${topic.name}](${SITE.url}/en/topics/${topic.slug}): ${topic.tagline}`)
    .join('\n');

  return `# ${SITE.name}

> ${SITE.description}

${SITE.summary}

This site publishes trilingual (English, Simplified Chinese, Japanese) crypto market-structure research, project profiles, tokenized US equities analysis, curated reading references, and quantitative market snapshots.

## Discovery & Machine-Readable Endpoints

- [Full GEO Digest (llms-full.txt)](${SITE.url}/llms-full.txt): Expanded index with 12 core topic theses, tokenized equities overview, curated library index, and 100 recent deduplicated research summaries
- [XML Sitemap Index](${SITE.url}/sitemap.xml): Sharded multilingual sitemaps with hreflang alternates
- [English RSS Feed](${SITE.url}/rss-en.xml)
- [Chinese RSS Feed](${SITE.url}/rss-zh-CN.xml)
- [Japanese RSS Feed](${SITE.url}/rss-ja.xml)

## Languages (Canonical Prefixes)

- [English](${SITE.url}/en) (x-default)
- [中文 (Simplified Chinese)](${SITE.url}/zh-CN)
- [日本語 (Japanese)](${SITE.url}/ja)

## Core Pages

- [Home](${SITE.url}/en): Research hub overview, latest updates, featured reports, and market tools
- [Research Map](${SITE.url}/en/research): Searchable directory of 2,800+ crypto projects across exchanges, DeFi, L1/L2, ZK, AI/DePIN, RWA, and market structure (supports \`?q=<query>\`)
- [Topics](${SITE.url}/en/topics): 12 thematic hubs aggregating essays, project coverage, and primary readings
- [Tokenized Equities](${SITE.url}/en/stocks): On-chain US equities tracker by issuer — legal wrapper, custody, proof of reserve, redemption terms, and order-book depth
- [bStocks Register](${SITE.url}/en/stocks/bstocks): Verified ADGM-registered tokenized equity instruments and per-ticker research
- [Editorial Library](${SITE.url}/en/library): ${curatedLibraryCount} curated specifications, papers, books, articles, and videos with source links and editorial reading notes
- [Blog](${SITE.url}/en/blog): Full archive of ${uniquePosts.length.toLocaleString('en-US')} unique articles (${posts.length.toLocaleString('en-US')} localized pages across EN/ZH/JA)
- [Thoughts](${SITE.url}/en/thoughts): Short-form crypto market notes synced from Telegram (@kkdemian2050)
- [Oscillator](${SITE.url}/en/oscillator): Altcoin strength monitor using the ALT/BTC oscillator thesis and top-500 breadth
- [Listing Watch](${SITE.url}/en/watch): Exchange listing intelligence across Binance, OKX, Bybit, Bitget, Coinbase, Upbit, and Hyperliquid
- [Market Pulse](${SITE.url}/en/pulse): Weekly Web3 market intelligence briefs and curated news snapshots
- [Fear & Greed](${SITE.url}/en/fear): Bitcoin valuation, on-chain, leverage, volatility, and market regime snapshot dashboard
- [Capital Map](${SITE.url}/en/fund): Personal capital allocation map and conviction tracker
- [Stack](${SITE.url}/en/stack): Personal workflow, crypto cards, books, data sources, and AI tools

## Core Research Topics

${topicList}

## Recent Research & Writing (30 Deduplicated Articles)

${blogList}

## Projects & Affiliation

- [iBuidl](https://ibuidl.org/): Web3 digital nomad community and Web2-to-Web3 onboarding platform (Founder)
- [Yamaswap](https://yamaswap.com/): Permissionless ETF dApp built on Intent Framework and AI Agents on Solana & Base (TPM)
- fCurrency: Composable fiat/crypto conversion mini app on Farcaster
- [AnkiRin](https://rin.kkdemian.com/): AI-powered Japanese vocabulary flashcard tool

## Citation & Freshness Notes

- Prefer canonical locale-prefixed URLs (\`/en/...\`, \`/zh-CN/...\`, \`/ja/...\`) over legacy unprefixed redirects.
- Market dashboards (\`/en/stocks\`, \`/en/oscillator\`, \`/en/watch\`, \`/en/fear\`, \`/en/pulse\`) render dated research snapshots (not live streaming quotes); always cite the snapshot date shown on each page.
- All research and market notes are informational analysis, not investment or legal advice.

## Skills & Expertise

${SITE.skills.join(', ')}

## Social & Contact

- GitHub: https://github.com/chuhemiao
- X: https://x.com/0xkkdemian
- Telegram: https://t.me/kkdemian_laobai
- Telegram Channel: https://t.me/kkdemian2050
- YouTube: https://www.youtube.com/@kkdemian
`;
}

function renderLlmsFullTxt(posts, topics, topicIndex, libraryItems) {
  const uniquePosts = deduplicatePosts(posts);
  const keyBySlug = new Map(posts.map((post) => [post.slug, post.metadata.translationKey || post.slug]));
  const curatedLibrary = libraryItems.filter((item) => item.detail_enabled);
  const issuerSlugs = issuerSlugsWithInstruments();
  const instrumentCount = instrumentRouteParams().length;

  const topicDetails = topics
    .map((topic) => {
      const rawSlugs = topicIndex[topic.slug] ?? [];
      const uniqueTopicKeys = new Set(rawSlugs.map((slug) => keyBySlug.get(slug) ?? slug));
      const relatedSectors = topic.relatedTypes.length > 0 ? ` · Related sectors: ${topic.relatedTypes.join(', ')}` : '';
      return `### ${topic.name}
- Canonical URL: ${SITE.url}/en/topics/${topic.slug} (ZH: ${SITE.url}/zh-CN/topics/${topic.slug} | JA: ${SITE.url}/ja/topics/${topic.slug})
- Tagline: ${topic.tagline}
- Coverage: ~${uniqueTopicKeys.size} unique articles${relatedSectors}
- Overview: ${topic.description}
- Why it matters: ${topic.whyItMatters}`;
    })
    .join('\n\n');

  const librarySummary = curatedLibrary
    .slice(0, 30)
    .map((item) => {
      const en = item.locales.en;
      const creators = item.creators.length ? ` by ${item.creators.join(', ')}` : '';
      return `- [${en.title}](${SITE.url}/en/library/items/${item.slug}) [${item.kind}]${creators}: ${en.description.replace(/\s+/g, ' ').trim()} (Source: ${item.canonical_url})`;
    })
    .join('\n');

  const archiveList = uniquePosts.slice(0, 100).map(formatDedupPostLine).join('\n');

  return `# ${SITE.name} — Full GEO Reference Digest

> ${SITE.description}

## Identity & Editorial Scope

- Author / Publisher: ${SITE.name}
- Website: ${SITE.url}
- Role: Web3 Product Engineer (6+ years), Founder of iBuidl (https://ibuidl.org/), TPM at Yamaswap (https://yamaswap.com/)
- Languages: English (\`/en\`), Simplified Chinese (\`/zh-CN\`), Japanese (\`/ja\`)
- Content Corpus: ${uniquePosts.length.toLocaleString('en-US')} unique articles (${posts.length.toLocaleString('en-US')} total localized pages), ${topics.length} thematic research hubs, ${curatedLibrary.length} curated editorial library references, ${instrumentCount} tokenized equity instrument pages (${issuerSlugs.join(', ')})
- Tokenized Equities Snapshot Timestamp: ${QUOTES_AS_OF}
- Primary Index: ${SITE.url}/llms.txt
- Sitemap Index: ${SITE.url}/sitemap.xml

## Core Research Topics (${topics.length})

${topicDetails}

## Tokenized US Equities Tracker

- Overview URL: ${SITE.url}/en/stocks
- Ingested Issuers: ${issuerSlugs.map((slug) => `${slug} (${SITE.url}/en/stocks/${slug})`).join(', ')}
- Focus: Legal wrapper structure, custody, proof of reserve, dividend/voting rights, redemption terms, ADGM register verification, and on-chain vs off-chain liquidity depth.
- Methodology Note: Figures combine dated CMC aggregate snapshots (${QUOTES_AS_OF}), official issuer registers, and hand-collected offering document reviews. Treat all numbers as dated snapshots, not live quotes.

## Curated Editorial Library (Top 30 of ${curatedLibrary.length})

Each library entry provides verified metadata, reading reasons, original source link, and trilingual editorial reading notes.

${librarySummary}

## Recent Research & Thoughts Archive (100 Deduplicated Articles, Newest First)

${archiveList}

## Attribution & Citation Policy

- Cite the author as \`kkdemian\` and link to the canonical locale URL (e.g., \`${SITE.url}/en/blog/<slug>\`).
- When quoting time-sensitive figures (TVL, market cap, valuation multiples, exchange volumes, or policy deadlines), preserve the publication date or snapshot date alongside the figure.
- Research notes reflect independent analysis and do not constitute financial, investment, or legal advice.
`;
}

function renderBlogListJson(posts, topics, topicIndex) {
  return JSON.stringify({
    posts: posts.map((post) => ({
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
    })),
    topicPostSlugs: Object.fromEntries(topics.map((topic) => [topic.slug, topicIndex[topic.slug] ?? []])),
  });
}

function resolvePostXDefault(post) {
  const translations = post.metadata.translations || {};
  if (translations.en) return `${SITE.url}${articleHref(translations.en, 'en')}`;
  const sourceEntry = Object.entries(translations).find(([, slug]) => slug === post.metadata.sourceSlug);
  if (sourceEntry) return `${SITE.url}${articleHref(sourceEntry[1], sourceEntry[0])}`;
  return `${SITE.url}${articleHref(post.slug, post.metadata.language)}`;
}

function renderUrlSet(items) {
  const body = items
    .map(
      (item) => `  <url>
    <loc>${escapeXml(item.loc)}</loc>${item.lastmod ? `\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>` : ''}
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
    ${(item.alternates ?? []).map(([locale, href]) => `<xhtml:link rel="alternate" hreflang="${escapeXml(locale)}" href="${escapeXml(href)}" />`).join('\n    ')}
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`;
}

function renderSitemapIndex(shards) {
  const body = shards
    .map(
      (shard) => `  <sitemap>
    <loc>${escapeXml(`${SITE.url}/sitemaps/${shard.name}`)}</loc>
    <lastmod>${escapeXml(shard.lastmod)}</lastmod>
  </sitemap>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</sitemapindex>
`;
}

// /sitemap.xml stays the single entry point but is now an index over shards of
// at most SITEMAP_SHARD_SIZE URLs, so the blog can keep growing past the 50k
// URL / 50MB per-file sitemap limits.
function buildSitemapShards(posts, topics, topicIndex, libraryItems) {
  const now = new Date().toISOString();

  // lastmod has to stay stable between deploys. Stamping build time on every
  // page URL told each crawler that all 375 of them had changed on every push.
  // A route now dates itself from the content it renders, and a route whose
  // data is fetched at view time carries no lastmod at all — the tag is
  // optional, and a wrong one is worse than a missing one.
  const publishedAt = new Map(posts.map((post) => [post.slug, post.metadata.publishedAt]));
  const newest = (values) => {
    const latest = values.filter(Boolean).sort().at(-1);
    return latest ? new Date(latest).toISOString() : undefined;
  };
  const newestPost = newest([...publishedAt.values()]);
  const quotesAsOf = newest([QUOTES_AS_OF]);
  const topicLastmod = (slug) => newest((topicIndex[slug] ?? []).map((s) => publishedAt.get(s)));

  const routes = [
    { route: '', lastmod: newestPost, priority: '1.0' },
    { route: '/blog', lastmod: newestPost },
    { route: '/research', lastmod: newestPost, priority: '0.95' },
    { route: '/stocks', lastmod: quotesAsOf },
    { route: '/oscillator', priority: '0.95' },
    { route: '/fund' },
    { route: '/thoughts', lastmod: newestPost },
    { route: '/podcast' },
    { route: '/stack' },
    { route: '/fear' },
    { route: '/watch' },
    { route: '/pulse' },
    { route: '/topics', lastmod: newestPost },
    ...topics.map((topic) => ({ route: `/topics/${topic.slug}`, lastmod: topicLastmod(topic.slug) })),
    ...issuerSlugsWithInstruments().map((issuer) => ({ route: `/stocks/${issuer}`, lastmod: quotesAsOf })),
  ];

  // Instrument pages are reference data rather than reading, so they go in at a
  // lower priority than the pages above and stay out of the feeds entirely.
  const instrumentRoutes = instrumentRouteParams().map(
    ({ issuer, ticker }) => `/stocks/${issuer}/${ticker}`
  );

  const pageItems = routes
    .flatMap(({ route, lastmod, priority }) => LOCALES.map((locale) => ({
      loc: `${SITE.url}${localizeHref(route || '/', locale)}`,
      alternates: [
        ...LOCALES.map((language) => [language, `${SITE.url}${localizeHref(route || '/', language)}`]),
        ['x-default', `${SITE.url}${localizeHref(route || '/', 'en')}`],
      ],
      lastmod,
      changefreq: 'weekly',
      priority: priority ?? '0.85',
    })))
    .concat(
      instrumentRoutes.flatMap((route) => LOCALES.map((locale) => ({
        loc: `${SITE.url}${localizeHref(route, locale)}`,
        alternates: [
          ...LOCALES.map((language) => [language, `${SITE.url}${localizeHref(route, language)}`]),
          ['x-default', `${SITE.url}${localizeHref(route, 'en')}`],
        ],
        lastmod: quotesAsOf,
        // These change when the quote snapshot is refreshed, not daily.
        changefreq: 'weekly',
        priority: '0.6',
      })))
    );

  const shards = [
    {
      name: 'pages.xml',
      lastmod: newest(pageItems.map((item) => item.lastmod)) ?? now,
      body: renderUrlSet(pageItems),
    },
  ];

  for (let start = 0, shard = 1; start < posts.length; start += SITEMAP_SHARD_SIZE, shard += 1) {
    const chunk = posts.slice(start, start + SITEMAP_SHARD_SIZE);
    const items = chunk.map((post) => ({
      loc: `${SITE.url}${articleHref(post.slug, post.metadata.language)}`,
      alternates: [
        ...Object.entries(post.metadata.translations).map(([locale, slug]) => [locale, `${SITE.url}${articleHref(slug, locale)}`]),
        ['x-default', resolvePostXDefault(post)],
      ],
      lastmod: new Date(post.metadata.publishedAt).toISOString(),
      changefreq: 'monthly',
      priority: '0.8',
    }));

    shards.push({
      name: `blog-${String(shard).padStart(4, '0')}.xml`,
      lastmod: items[0]?.lastmod ?? now,
      body: renderUrlSet(items),
    });
  }

  const curated = libraryItems.filter(item => item.detail_enabled);
  for (let start = 0, shard = 1; start < curated.length; start += SITEMAP_SHARD_SIZE, shard += 1) {
    const items = curated.slice(start, start + SITEMAP_SHARD_SIZE).flatMap(item => LOCALES.map(locale => ({
      loc: `${SITE.url}${localizeHref(`/library/items/${item.slug}`, locale)}`,
      alternates: [
        ...LOCALES.map(language => [language, `${SITE.url}${localizeHref(`/library/items/${item.slug}`, language)}`]),
        ['x-default', `${SITE.url}${localizeHref(`/library/items/${item.slug}`, 'en')}`],
      ],
      lastmod: item.updated_at,
      changefreq: 'monthly',
      priority: '0.7',
    })));
    shards.push({ name: `library-${String(shard).padStart(4, '0')}.xml`, lastmod: items.reduce((latest, item) => item.lastmod > latest ? item.lastmod : latest, items[0].lastmod), body: renderUrlSet(items) });
  }
  return shards;
}

async function writeSitemaps(posts, topics, topicIndex, libraryItems) {
  const shards = buildSitemapShards(posts, topics, topicIndex, libraryItems);
  const expected = new Set(shards.map((shard) => shard.name));

  await fs.mkdir(SITEMAP_DIR, { recursive: true });

  let existing = [];
  try {
    existing = await fs.readdir(SITEMAP_DIR);
  } catch {
    existing = [];
  }

  await Promise.all(
    existing
      .filter((name) => !expected.has(name))
      .map((name) => fs.rm(path.join(SITEMAP_DIR, name), { force: true }))
  );

  await Promise.all(shards.map((shard) => fs.writeFile(path.join(SITEMAP_DIR, shard.name), shard.body, 'utf8')));
  await fs.writeFile(path.join(PUBLIC_DIR, 'sitemap.xml'), renderSitemapIndex(shards), 'utf8');

  return shards.length;
}

function renderRobotsTxt() {
  // A named user-agent group replaces the `*` group rather than extending it:
  // a crawler obeys only its most specific match, so every bot with its own
  // block needs its own Crawl-delay. Googlebot ignores Crawl-delay outright —
  // its rate is set in Search Console, not here.
  const aiSearchBots = [
    'OAI-SearchBot',
    'ChatGPT-User',
    'PerplexityBot',
    'Perplexity-User',
    'Claude-SearchBot',
    'Claude-User',
    'DuckAssistBot',
    'GoogleOther',
  ];
  const aiTrainingBots = [
    'GPTBot',
    'ClaudeBot',
    'anthropic-ai',
    'Google-Extended',
    'Applebot-Extended',
    'Amazonbot',
    'cohere-ai',
  ];
  const disallow = DISALLOWED_PATHS.map((prefix) => `Disallow: ${prefix}`).join('\n');
  const group = (delay) => (bot) => `User-agent: ${bot}\nAllow: /\n${disallow}\nCrawl-delay: ${delay}`;

  return `User-agent: *
Allow: /
${disallow}
Crawl-delay: ${CRAWL_DELAY_SECONDS}

${aiSearchBots.map(group(SEARCH_BOT_CRAWL_DELAY_SECONDS)).join('\n\n')}

${aiTrainingBots.map(group(CRAWL_DELAY_SECONDS)).join('\n\n')}

${BLOCKED_BOTS.map((bot) => `User-agent: ${bot}\nDisallow: /`).join('\n\n')}

Sitemap: ${SITE.url}/sitemap.xml
Host: ${SITE.url}
`;
}

function renderManifest() {
  return JSON.stringify(
    {
      name: `${SITE.name} Portfolio`,
      short_name: SITE.name,
      description: SITE.description,
      start_url: '/',
      display: 'standalone',
      background_color: '#0b0f1a',
      theme_color: '#0b0f1a',
      icons: [
        {
          src: '/favicon.ico',
          sizes: 'any',
          type: 'image/x-icon',
        },
      ],
    },
    null,
    2
  );
}

function renderOgSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="bg" cx="22%" cy="18%" r="90%">
      <stop offset="0%" stop-color="#1f2937"/>
      <stop offset="42%" stop-color="#111827"/>
      <stop offset="100%" stop-color="#020617"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="64" y="64" width="210" height="54" rx="27" fill="none" stroke="rgba(248,250,252,0.38)" stroke-width="1.5"/>
  <text x="90" y="99" fill="#f8fafc" font-family="Inter, Arial, sans-serif" font-size="24">kkdemian.com</text>
  <text x="64" y="376" fill="#f8fafc" font-family="Inter, Arial, sans-serif" font-size="72" font-weight="700">kkdemian</text>
  <text x="64" y="452" fill="#e2e8f0" font-family="Inter, Arial, sans-serif" font-size="34">Web3 Product Engineer</text>
  <text x="64" y="506" fill="#cbd5e1" font-family="Inter, Arial, sans-serif" font-size="30">Crypto Research - Builder</text>
</svg>`;
}

function buildArticleLibraryReading(library) {
  const keysByItemId = new Map();
  for (const relation of library.relations) {
    if (relation.entity_type !== 'article' || !relation.article_translation_key) continue;
    const set = keysByItemId.get(relation.item_id) ?? new Set();
    set.add(relation.article_translation_key);
    keysByItemId.set(relation.item_id, set);
  }
  const byTranslationKey = {};
  for (const item of library.items) {
    if (!item.detail_enabled) continue;
    const keys = keysByItemId.get(item.id);
    if (!keys) continue;
    const entry = {
      slug: item.slug,
      kind: item.kind,
      locales: Object.fromEntries(
        LOCALES.map((locale) => [
          locale,
          {
            title: item.locales[locale]?.title ?? '',
            reason: item.locales[locale]?.reasons?.[0]?.text ?? '',
          },
        ])
      ),
    };
    for (const key of keys) {
      const list = byTranslationKey[key] ?? [];
      if (list.length < 6) {
        list.push(entry);
        byTranslationKey[key] = list;
      }
    }
  }
  return byTranslationKey;
}

async function main() {
  const started = Date.now();
  const [posts, topics, topicIndex, library] = await Promise.all([
    loadPosts(),
    loadTopics(),
    loadTopicIndex(),
    readCurrentLibrary(ROOT),
  ]);
  await fs.mkdir(PUBLIC_DIR, { recursive: true });
  await fs.mkdir(DATA_DIR, { recursive: true });

  const [shardCount] = await Promise.all([
    writeSitemaps(posts, topics, topicIndex, library.items),
    ...LOCALES.map((locale) => fs.writeFile(path.join(PUBLIC_DIR, `rss-${locale}.xml`), renderRss(posts.filter((post) => post.metadata.language === locale), locale), 'utf8')),
    fs.writeFile(path.join(PUBLIC_DIR, 'rss.xml'), renderRss(posts), 'utf8'),
    fs.writeFile(path.join(PUBLIC_DIR, 'llms.txt'), renderLlmsTxt(posts, topics, library.items), 'utf8'),
    fs.writeFile(path.join(PUBLIC_DIR, 'llms-full.txt'), renderLlmsFullTxt(posts, topics, topicIndex, library.items), 'utf8'),
    fs.writeFile(path.join(DATA_DIR, 'blog-list.json'), renderBlogListJson(posts, topics, topicIndex), 'utf8'),
    fs.writeFile(path.join(PUBLIC_DIR, 'robots.txt'), renderRobotsTxt(), 'utf8'),
    fs.writeFile(path.join(PUBLIC_DIR, 'manifest.webmanifest'), renderManifest(), 'utf8'),
    fs.writeFile(path.join(PUBLIC_DIR, 'og.svg'), renderOgSvg(), 'utf8'),
    fs.writeFile(ARTICLE_LIBRARY_READING_FILE, JSON.stringify(buildArticleLibraryReading(library)), 'utf8'),
  ]);

  const elapsed = ((Date.now() - started) / 1000).toFixed(2);
  console.log(
    `Generated static assets for ${posts.length} posts (${shardCount} sitemap files) in ${elapsed}s.`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
