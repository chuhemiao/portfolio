import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');

test('SEO metadata and Blog SSR sources preserve brand title template, raster og.png, x-default, and non-bailout Blog client', () => {
  const localizedMeta = fs.readFileSync(path.join(ROOT, 'src/lib/localized-metadata.ts'), 'utf8');
  const articleView = fs.readFileSync(path.join(ROOT, 'src/components/blog/article-view.tsx'), 'utf8');
  const blogClient = fs.readFileSync(path.join(ROOT, 'src/app/(legacy)/blog/blog-client.tsx'), 'utf8');
  const localeLayout = fs.readFileSync(path.join(ROOT, 'src/app/(localized)/[locale]/layout.tsx'), 'utf8');

  assert.match(localizedMeta, /template:\s*`%s \| \$\{DATA\.name\}`/);
  assert.match(localizedMeta, /'x-default':/);
  assert.match(localizedMeta, /\/og\.png/);
  assert.ok(!localizedMeta.includes('/og.svg'));

  assert.match(localeLayout, /localizedLayoutMetadata/);

  assert.match(articleView, /"x-default":/);
  assert.match(articleView, /application\/rss\+xml/);
  assert.match(articleView, /workTranslation/);
  assert.match(articleView, /wordCount/);
  assert.ok(!articleView.includes('/og.svg'));

  assert.ok(!/\buseSearchParams\b/.test(blogClient.replace(/\/\/.*$/gm, '')), 'BlogClient must not import or call useSearchParams (breaks static-export SSR)');
  assert.match(blogClient, /\/data\/blog-list\.json/);
});

test('raster OG cover exists as a valid PNG', () => {
  const png = fs.readFileSync(path.join(PUBLIC_DIR, 'og.png'));
  assert.deepEqual([...png.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
});

const generatedAssets = [
  'llms.txt',
  'llms-full.txt',
  'robots.txt',
  'data/blog-list.json',
  'sitemaps/pages.xml',
].map((rel) => path.join(PUBLIC_DIR, rel));
const skipGenerated = generatedAssets.every((file) => fs.existsSync(file))
  ? false
  : 'static assets not generated; run pnpm assets:build';

test('generated GEO assets (llms.txt, llms-full.txt, robots.txt, sitemaps, blog-list.json) meet SEO/GEO invariants', { skip: skipGenerated }, () => {
  const llms = fs.readFileSync(path.join(PUBLIC_DIR, 'llms.txt'), 'utf8');
  assert.match(llms, /https:\/\/kkdemian\.com\/llms-full\.txt/);
  assert.match(llms, /https:\/\/kkdemian\.com\/en\/topics\/stablecoin/);
  assert.match(llms, /https:\/\/kkdemian\.com\/en\/stocks/);
  assert.match(llms, /https:\/\/kkdemian\.com\/en\/library/);
  assert.ok(!llms.includes('(https://kkdemian.com/research)'), 'llms.txt should link canonical /en/research');

  const llmsFull = fs.readFileSync(path.join(PUBLIC_DIR, 'llms-full.txt'), 'utf8');
  assert.match(llmsFull, /## Core Research Topics/);
  assert.match(llmsFull, /## Tokenized US Equities Tracker/);
  assert.match(llmsFull, /## Curated Editorial Library/);
  assert.ok(!llmsFull.includes('Related sectors: \n'), 'llms-full.txt should omit empty related sectors');

  const robots = fs.readFileSync(path.join(PUBLIC_DIR, 'robots.txt'), 'utf8');
  for (const bot of ['OAI-SearchBot', 'Perplexity-User', 'Claude-SearchBot', 'Claude-User', 'DuckAssistBot']) {
    assert.match(robots, new RegExp(`User-agent: ${bot}`));
  }

  const pagesSitemap = fs.readFileSync(path.join(PUBLIC_DIR, 'sitemaps/pages.xml'), 'utf8');
  assert.match(pagesSitemap, /hreflang="x-default"/);

  const blogList = JSON.parse(fs.readFileSync(path.join(PUBLIC_DIR, 'data/blog-list.json'), 'utf8'));
  assert.ok(Array.isArray(blogList.posts) && blogList.posts.length > 0);
  assert.ok(blogList.topicPostSlugs && typeof blogList.topicPostSlugs === 'object');
});
