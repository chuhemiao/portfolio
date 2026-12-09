import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { registerHooks } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import zlib from 'node:zlib';

import { compileMarkdown } from './lib/content/markdown.mjs';
import { buildPackfile, readPackIndex } from './lib/content/packfile.mjs';
import {
  BLOG_INDEX_FILE,
  CONTENT_PACK_FILE,
  CONTENT_PACK_INDEX_FILE,
  LEGACY_REDIRECT_MAP_FILE,
} from './lib/content/paths.mjs';

import { extractShellFromHtml } from '../src/lib/article-shell-parser.ts';

const tsResolveHooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === './i18n' && context.parentURL?.endsWith('/src/lib/legacy-redirects.ts')) {
      return nextResolve('./i18n.ts', context);
    }
    return nextResolve(specifier, context);
  },
});

const { lookupLegacyBlogLocale } = await import('../src/lib/legacy-redirects.ts');
tsResolveHooks.deregister();

test('single-pass compileMarkdown extracts html, toc, wordCount, hasMermaid and toggles Shiki by fenced code', async () => {
  const plain = await compileMarkdown('## Overview\n\nHello world 测试字数。\n\n### Details\n\nPlain paragraph.');
  assert.match(plain.html, /<h2 id="overview">Overview<\/h2>/);
  assert.deepEqual(plain.toc, [
    { id: 'overview', text: 'Overview', level: 2 },
    { id: 'details', text: 'Details', level: 3 },
  ]);
  assert.equal(plain.hasMermaid, false);
  assert.ok(plain.wordCount >= 8);
  assert.ok(!plain.html.includes('data-rehype-pretty-code'));

  const withCode = await compileMarkdown('## Code\n\n```ts\nconst x: number = 1;\n```\n\n```mermaid\ngraph TD;\nA-->B;\n```');
  assert.equal(withCode.hasMermaid, true);
  assert.match(withCode.html, /data-rehype-pretty-code/);
  assert.match(withCode.html, /class="mermaid"/);
});

test('Zstd packfile supports cold build, no-op reuse, and incremental 1-post block updates', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'packfile-test-'));
  try {
    const packPath = path.join(dir, 'content-pack.zst');
    const idxPath = path.join(dir, 'content-pack.idx.json');

    const entries = Array.from({ length: 20 }, (_, i) => ({
      slug: `post-${String(i).padStart(2, '0')}`,
      artifact: `art-${String(i).padStart(2, '0')}`,
      meta: { category: i < 16 ? 'research' : 'thoughts' },
    }));

    const compiledMap = new Map(
      entries.map((e) => [
        e.artifact,
        {
          html: `<p>Body for ${e.slug}</p>`,
          toc: [{ id: 's1', text: e.slug, level: 2 }],
          wordCount: 42,
          hasMermaid: e.slug === 'post-03',
        },
      ])
    );

    const cold = await buildPackfile({
      entries,
      compiledMap,
      prevPackPath: null,
      prevIndex: null,
      outPackPath: packPath,
      outIndexPath: idxPath,
    });
    assert.equal(cold.totalBlocks, 2);
    assert.equal(cold.reusedBlocks, 0);
    assert.equal(cold.compressedBlocks, 2);

    // No-op rebuild reuses all blocks without recompressing
    const prevIdx = await readPackIndex(idxPath);
    const noop = await buildPackfile({
      entries,
      compiledMap: new Map(),
      prevPackPath: packPath,
      prevIndex: prevIdx,
      outPackPath: packPath,
      outIndexPath: idxPath,
    });
    assert.equal(noop.reusedBlocks, 2);
    assert.equal(noop.compressedBlocks, 0);

    // Adding 1 post reuses both existing blocks and compresses only 1 new tail block
    const nextEntries = [
      ...entries,
      { slug: 'post-20', artifact: 'art-20', meta: { category: 'thoughts' } },
    ];
    const inc = await buildPackfile({
      entries: nextEntries,
      compiledMap: new Map([
        [
          'art-20',
          { html: '<p>Brand new post</p>', toc: [], wordCount: 3, hasMermaid: false },
        ],
      ]),
      prevPackPath: packPath,
      prevIndex: prevIdx,
      outPackPath: packPath,
      outIndexPath: idxPath,
    });
    assert.equal(inc.reusedBlocks, 2);
    assert.equal(inc.compressedBlocks, 1);

    // Verify reading back the new and old entries directly via zstdDecompressSync
    const rawPack = await fs.readFile(packPath);
    const finalIdx = await readPackIndex(idxPath);
    for (const [art, expectedSnippet] of [
      ['art-03', 'Body for post-03'],
      ['art-20', 'Brand new post'],
    ]) {
      const [bIdx, off, len] = finalIdx.entries[art];
      const [bOff, bLen] = finalIdx.blocks[bIdx];
      const block = zlib.zstdDecompressSync(rawPack.subarray(bOff, bOff + bLen));
      const payload = JSON.parse(block.subarray(off, off + len).toString('utf8'));
      assert.match(payload.html, new RegExp(expectedSnippet));
    }
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
});

test('extractShellFromHtml extracts stylesheets, font preloads, body class, and injects interactive article hooks', () => {
  const sample = `<!DOCTYPE html><html lang="en"><head>
    <link rel="preload" href="/fonts/ibm-plex-sans/latin.woff2" as="font" type="font/woff2" crossorigin=""/>
    <link rel="stylesheet" href="/_next/static/chunks/abc123.css" data-precedence="next"/>
  </head><body class="min-h-screen __variable_mono __variable_serif">
    <header><select aria-label="Site language"><option value="en">English</option></select><button aria-label="Switch to light theme">T</button></header>
    <main>List</main>
    <footer>Footer</footer>
  </body></html>`;
  const shell = extractShellFromHtml(sample);
  assert.ok(shell);
  assert.match(shell.cssLinks, /\/_next\/static\/chunks\/abc123\.css/);
  assert.match(shell.fontPreloads, /latin\.woff2/);
  assert.match(shell.bodyClass, /__variable_mono/);
  assert.match(shell.headerHtml, /<select data-article-lang="1"/);
  assert.match(shell.headerHtml, /<button data-article-theme-toggle="1"/);
  assert.equal(shell.footerHtml, '<footer>Footer</footer>');
});

test('compiled packfile and legacy redirect map stay aligned with blog-index.json', async () => {
  const [indexRaw, packIdx, gzMap] = await Promise.all([
    fs.readFile(BLOG_INDEX_FILE, 'utf8'),
    readPackIndex(CONTENT_PACK_INDEX_FILE),
    fs.readFile(LEGACY_REDIRECT_MAP_FILE),
  ]);
  const index = JSON.parse(indexRaw);
  const redirects = JSON.parse(zlib.gunzipSync(gzMap).toString('utf8'));
  const packStat = await fs.stat(CONTENT_PACK_FILE);

  assert.ok(packStat.size > 0 && packStat.size < 100 * 1024 * 1024);
  assert.equal(Object.keys(packIdx.entries).length, index.posts.length);
  assert.equal(Object.keys(redirects).length, index.posts.length);

  const zhPost = index.posts.find((p) => p.language === 'zh-CN');
  const enPost = index.posts.find((p) => p.language === 'en');
  const jaPost = index.posts.find((p) => p.language === 'ja');
  assert.equal(lookupLegacyBlogLocale(zhPost.slug), 'zh-CN');
  assert.equal(lookupLegacyBlogLocale(enPost.slug), 'en');
  assert.equal(lookupLegacyBlogLocale(jaPost.slug), 'ja');
  assert.equal(lookupLegacyBlogLocale('definitely-nonexistent-slug-xyz'), null);
});
