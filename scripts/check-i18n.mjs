import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import { LOCALES, articleHref } from '../src/lib/i18n.ts';
import { extractShellFromHtml } from '../src/lib/article-shell-parser.ts';
import { assets } from '../src/data/fund.ts';
import {
  ARTICLE_LIBRARY_READING_FILE,
  ARTICLE_SHELLS_FILE,
  BLOG_INDEX_FILE,
  CONTENT_PACK_FILE,
  CONTENT_PACK_INDEX_FILE,
  LEGACY_REDIRECT_MAP_FILE,
} from './lib/content/paths.mjs';
import { readCurrentLibrary } from './library/public-reader.mjs';
import { countInitialHeaderLanguageMenus } from './lib/export-html.mjs';
import { RSS_ITEM_LIMIT, feedSlugs, newestFeedSlugs } from './lib/feeds.mjs';

const root = process.cwd();
const distDir = process.env.NEXT_DIST_DIR || '.next';
const appDir = path.join(root, distDir, 'server', 'app');
const index = JSON.parse(fs.readFileSync(BLOG_INDEX_FILE, 'utf8'));
const packIndex = JSON.parse(fs.readFileSync(CONTENT_PACK_INDEX_FILE, 'utf8'));
const legacyRedirects = JSON.parse(zlib.gunzipSync(fs.readFileSync(LEGACY_REDIRECT_MAP_FILE)).toString('utf8'));
const { TOPICS } = await import('../src/data/topics.ts');
const { instrumentRouteParams, issuerSlugsWithInstruments } = await import('../src/data/instruments.ts');
const library = await readCurrentLibrary(root);
const libraryDetails = library.items.filter(item => item.detail_enabled);

const pages = [
  '', 'blog', 'research', 'topics', 'podcast', 'thoughts', 'watch', 'pulse', 'fear', 'fund', 'oscillator', 'stack', 'stocks', 'library',
  ...libraryDetails.map(item => `library/items/${item.slug}`),
  ...TOPICS.map((topic) => `topics/${topic.slug}`),
  ...issuerSlugsWithInstruments().map((issuer) => `stocks/${issuer}`),
  ...instrumentRouteParams().map(({ issuer, ticker }) => `stocks/${issuer}/${ticker}`),
];
const site = 'https://kkdemian.com';

const postByRoute = new Map(
  index.posts.map((post) => [decodeURIComponent(articleHref(post.slug, post.language)), post])
);
const postBySlug = new Map(index.posts.map((post) => [post.slug, post]));

function routeHtmlPath(route) {
  const rel = decodeURIComponent(route).replace(/^\//, '') || 'index';
  return path.join(appDir, `${rel}.html`);
}

function readRoute(route) {
  return fs.readFileSync(routeHtmlPath(route), 'utf8');
}

function checkDocument(html, locale, canonical) {
  assert.ok(html.includes(`<html lang="${locale}"`), `wrong document language: ${canonical}`);
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`), `wrong canonical: ${canonical}`);
}

for (const locale of LOCALES) {
  for (const page of pages) {
    const route = `/${locale}${page ? `/${page}` : ''}`;
    const html = readRoute(route);
    checkDocument(html, locale, site + route);
    for (const language of LOCALES) {
      assert.ok(html.includes(`hrefLang="${language}"`) || html.includes(`hreflang="${language}"`), `missing page alternate ${language}: ${route}`);
    }
    const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
    if (page === 'library' || page.startsWith('library/items/')) {
      assert.ok(html.includes('<meta name="referrer" content="no-referrer"'), `missing Library referrer policy: ${route}`);
      assert.ok(html.includes(`<meta name="robots" content="${page === 'library' ? 'noindex' : 'index'}, follow"`), `wrong Library robots: ${route}`);
      assert.equal(countInitialHeaderLanguageMenus(markup), 1, `Library needs one initial header language menu: ${route}`);
      assert.ok(!/googletagmanager\.com|gtag\('config'/u.test(html), `Library HTML initializes analytics: ${route}`);
    }
    if (page === 'fund') {
      for (const asset of assets) {
        const symbol = asset.ticker ?? asset.handle;
        if (symbol) assert.ok(markup.includes(`>${symbol}</span>`), `translated ticker ${symbol}: ${route}`);
      }
    }
    for (const [, rawHref] of markup.matchAll(/href="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
      const target = decodeURIComponent(rawHref.replaceAll('&amp;', '&'));
      if (!/^\/(?:zh-CN|en|ja)(?:\/|$)/.test(target) && !/^\/blog\//.test(target)) continue;
      if (postByRoute.has(target)) continue;
      if (target.startsWith('/blog/') && postBySlug.has(target.slice('/blog/'.length))) continue;
      assert.ok(fs.existsSync(routeHtmlPath(target)), `broken locale link ${rawHref} on ${route}`);
    }
  }
  const feed = fs.readFileSync(path.join(root, 'public', `rss-${locale}.xml`), 'utf8');
  assert.ok(feed.includes(`<language>${locale}</language>`), `wrong feed language ${locale}`);
  assert.deepEqual(feedSlugs(feed), newestFeedSlugs(index.posts, locale), `${locale} feed must carry its newest ${RSS_ITEM_LIMIT} posts, newest first`);
}

for (const page of ['library', ...libraryDetails.map(item => `library/items/${item.slug}`)]) {
  checkDocument(readRoute(`/${page}`), 'en', `${site}/en/${page}`);
}

const librarySitemapNames = fs.readdirSync(path.join(root, 'public/sitemaps')).filter(name => /^library-\d{4}\.xml$/u.test(name));
const libraryUrls = librarySitemapNames.flatMap(name => [...fs.readFileSync(path.join(root, 'public/sitemaps', name), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url));
assert.deepEqual(libraryUrls.sort(), libraryDetails.flatMap(item => LOCALES.map(locale => `${site}/${locale}/library/items/${item.slug}`)).sort(), 'Library sitemap must contain exactly the eligible canonical details');

// Extract exact built CSS + Header/Footer chrome for the dynamic article Route Handler
const extractedShells = {};
for (const locale of LOCALES) {
  const shell = extractShellFromHtml(readRoute(`/${locale}/blog`));
  assert.ok(shell && shell.cssLinks.includes('/_next/static/'), `failed to extract article shell for ${locale}`);
  assert.ok(shell.headerHtml.includes('data-article-lang="1"'), `missing language switcher hook in ${locale} shell`);
  assert.equal(countInitialHeaderLanguageMenus(shell.headerHtml), 1, `expected 1 language menu in ${locale} article shell`);
  extractedShells[locale] = shell;
}
fs.writeFileSync(ARTICLE_SHELLS_FILE, JSON.stringify(extractedShells), 'utf8');

const articleLibraryReading = JSON.parse(fs.readFileSync(ARTICLE_LIBRARY_READING_FILE, 'utf8'));
assert.ok(Object.keys(articleLibraryReading).length > 0, 'article-library-reading.json is empty');

// Verify all 7,605 articles are indexed in the Zstd packfile and legacy 308 redirect map
const packSize = fs.statSync(CONTENT_PACK_FILE).size;
assert.ok(packSize > 0, 'content-pack.zst is empty');
assert.equal(Object.keys(packIndex.entries).length, index.posts.length, 'packfile entry count mismatch');
assert.equal(Object.keys(legacyRedirects).length, index.posts.length, 'legacy redirect map count mismatch');

const samplePosts = [
  index.posts.find((p) => p.language === 'zh-CN'),
  index.posts.find((p) => p.language === 'en'),
  index.posts.find((p) => p.language === 'ja'),
  index.posts.find((p) => /[^\x00-\x7f]/.test(p.slug)),
  index.posts.find((p) => Object.keys(p.translations).length < 3),
  index.posts.find((p) => p.hasMermaid),
].filter(Boolean);

const packFd = fs.openSync(CONTENT_PACK_FILE, 'r');
try {
  for (const post of index.posts) {
    assert.ok(packIndex.entries[post.artifact], `missing packfile entry: ${post.slug}`);
    assert.equal(legacyRedirects[post.slug], post.language, `legacy redirect locale mismatch: ${post.slug}`);
  }
  for (const post of samplePosts) {
    const [blockIdx, itemOffset, itemLen] = packIndex.entries[post.artifact];
    const [bOff, bLen] = packIndex.blocks[blockIdx];
    const comp = Buffer.allocUnsafe(bLen);
    fs.readSync(packFd, comp, 0, bLen, bOff);
    const raw = zlib.zstdDecompressSync(comp);
    const parsed = JSON.parse(raw.subarray(itemOffset, itemOffset + itemLen).toString('utf8'));
    assert.ok(typeof parsed.html === 'string' && parsed.html.length > 0, `empty packed html: ${post.slug}`);
    assert.ok(Array.isArray(parsed.toc), `missing packed toc: ${post.slug}`);
  }
} finally {
  fs.closeSync(packFd);
}

console.log(
  `i18n & packfile check passed: ${LOCALES.length * pages.length} prerendered localized pages, ` +
    `${index.posts.length} packed articles (${(packSize / 1048576).toFixed(1)} MB zst) + 308 legacy map, three language feeds.`
);
