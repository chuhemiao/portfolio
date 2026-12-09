import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';

import matter from 'gray-matter';

import {
  artifactIdForSlug,
  buildTranslationGroups,
  validateTranslationProvenance,
  discoverContentFiles,
  hashSource,
  isDraftPost,
  resolveSlug,
  toIndexMetadata,
  toRelativePath
} from './lib/content/discovery.mjs';
import {
  buildCategoryIndex,
  buildRelations,
  buildTopicIndex,
  loadTopics,
  sortNewestFirst
} from './lib/content/indexes.mjs';
import { buildPackfile, readPackIndex } from './lib/content/packfile.mjs';
import {
  ARTICLE_SHELLS_FILE,
  BLOG_INDEX_FILE,
  CACHE_DIR,
  CACHE_MANIFEST_FILE,
  CACHE_PACK_FILE,
  CACHE_PACK_INDEX_FILE,
  CATEGORY_INDEX_FILE,
  CONTENT_PACK_FILE,
  CONTENT_PACK_INDEX_FILE,
  GENERATED_DIR,
  LEGACY_REDIRECT_MAP_FILE,
  POSTS_DIR,
  RELATIONS_FILE,
  TOPIC_INDEX_FILE
} from './lib/content/paths.mjs';
import { runCompileJobs } from './lib/content/pool.mjs';

export const CONTENT_COMPILER_VERSION = 10;

function parseArgs(argv) {
  const options = { force: false, workers: undefined };

  for (const arg of argv) {
    if (arg === '--force') options.force = true;
    else if (arg.startsWith('--workers=')) options.workers = Number(arg.slice('--workers='.length));
  }

  return options;
}

async function readJsonFile(filePath, fallback) {
  try {
    return JSON.parse(await fs.readFile(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

async function writeJsonFile(filePath, value) {
  await fs.writeFile(filePath, JSON.stringify(value), 'utf8');
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function syncFile(src, dest) {
  if (path.resolve(src) === path.resolve(dest)) return;
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.rm(dest, { force: true });
  try {
    await fs.link(src, dest);
  } catch {
    await fs.copyFile(src, dest);
  }
}

async function main() {
  const started = Date.now();
  const options = parseArgs(process.argv.slice(2));

  await Promise.all([
    fs.mkdir(GENERATED_DIR, { recursive: true }),
    fs.mkdir(CACHE_DIR, { recursive: true })
  ]);

  const manifest = options.force
    ? { compilerVersion: CONTENT_COMPILER_VERSION, files: {} }
    : await readJsonFile(CACHE_MANIFEST_FILE, { compilerVersion: CONTENT_COMPILER_VERSION, files: {} });
  const cachedFiles = manifest.compilerVersion === CONTENT_COMPILER_VERSION ? manifest.files ?? {} : {};

  let prevPackPath = null;
  let prevPackIndex = null;
  if (!options.force) {
    for (const [packFile, idxFile] of [
      [CACHE_PACK_FILE, CACHE_PACK_INDEX_FILE],
      [CONTENT_PACK_FILE, CONTENT_PACK_INDEX_FILE]
    ]) {
      if (await fileExists(packFile)) {
        const idx = await readPackIndex(idxFile);
        if (idx) {
          prevPackPath = packFile;
          prevPackIndex = idx;
          break;
        }
      }
    }
  }

  const [files, topics] = await Promise.all([
    discoverContentFiles(),
    loadTopics()
  ]);

  // Fast batched stat() pass across all MDX files (~15ms for 7,605 files)
  const STAT_BATCH = 128;
  const stats = new Array(files.length);
  for (let i = 0; i < files.length; i += STAT_BATCH) {
    const slice = files.slice(i, i + STAT_BATCH);
    const batchStats = await Promise.all(slice.map((filePath) => fs.stat(filePath)));
    for (let j = 0; j < batchStats.length; j += 1) {
      stats[i + j] = batchStats[j];
    }
  }

  const entries = [];
  const manifestEntries = [];
  const jobs = [];
  const slugToFile = new Map();
  let cacheHits = 0;
  let statHits = 0;
  let drafts = 0;

  for (let i = 0; i < files.length; i += 1) {
    const filePath = files[i];
    const st = stats[i];
    const relativePath = toRelativePath(filePath);
    const cached = cachedFiles[relativePath];
    const hasPackArtifact = Boolean(
      cached && (cached.draft || prevPackIndex?.entries?.[cached.artifact])
    );

    let entry;
    let cacheHit = false;

    if (
      cached &&
      hasPackArtifact &&
      cached.mtimeMs === st.mtimeMs &&
      cached.size === st.size
    ) {
      cacheHit = true;
      statHits += 1;
      entry = { ...cached, sourcePath: relativePath };
    } else {
      const source = await fs.readFile(filePath, 'utf8');
      const contentHash = hashSource(source);

      if (cached && cached.hash === contentHash && hasPackArtifact) {
        cacheHit = true;
        entry = {
          ...cached,
          hash: contentHash,
          mtimeMs: st.mtimeMs,
          size: st.size,
          sourcePath: relativePath
        };
      } else {
        const { data } = matter(source);

        if (isDraftPost(data, filePath)) {
          entry = {
            hash: contentHash,
            mtimeMs: st.mtimeMs,
            size: st.size,
            draft: true,
            sourcePath: relativePath,
            slug: resolveSlug(filePath, data),
            meta: toIndexMetadata(data)
          };
        } else {
          const slug = resolveSlug(filePath, data);
          const artifact = artifactIdForSlug(slug);
          entry = {
            hash: contentHash,
            mtimeMs: st.mtimeMs,
            size: st.size,
            draft: false,
            slug,
            artifact,
            sourcePath: relativePath,
            meta: toIndexMetadata(data)
          };
          jobs.push({ filePath, artifact, slug });
        }
      }
    }

    manifestEntries.push(entry);

    if (entry.draft) {
      drafts += 1;
      continue;
    }

    if (cacheHit) cacheHits += 1;

    const existingFile = slugToFile.get(entry.slug);
    if (existingFile) {
      throw new Error(
        `Duplicate slug "${entry.slug}" found in ${existingFile} and ${relativePath}`
      );
    }

    slugToFile.set(entry.slug, relativePath);
    entries.push(entry);
  }

  validateTranslationProvenance(manifestEntries.map((entry) => ({
    slug: entry.slug,
    sourceHash: entry.hash,
    sourceSlug: entry.meta.sourceSlug,
    translationSourceHash: entry.meta.translationSourceHash
  })));

  const compiledMap = new Map();
  await runCompileJobs(jobs, {
    workerCount: options.workers,
    onResult: (job, data) => {
      compiledMap.set(job.artifact, data);
    }
  });

  const packResult = await buildPackfile({
    entries,
    compiledMap,
    prevPackPath,
    prevIndex: prevPackIndex,
    outPackPath: CONTENT_PACK_FILE,
    outIndexPath: CONTENT_PACK_INDEX_FILE,
    forceCompact: options.force
  });

  const packEntries = packResult.index.entries;

  const posts = buildTranslationGroups(
    manifestEntries.map((entry) => {
      const packMeta = !entry.draft ? packEntries[entry.artifact] : null;
      return {
        slug: entry.slug,
        title: entry.meta.title,
        publishedAt: entry.meta.publishedAt,
        summary: entry.meta.summary,
        language: entry.meta.language,
        ...(entry.meta.category !== undefined ? { category: entry.meta.category } : {}),
        ...(entry.meta.image !== undefined ? { image: entry.meta.image } : {}),
        ...Object.fromEntries(
          ['translationSlug', 'translationKey', 'sourceSlug']
            .filter((field) => entry.meta[field] !== undefined)
            .map((field) => [field, entry.meta[field]])
        ),
        draft: entry.draft,
        artifact: entry.artifact,
        contentHash: entry.hash,
        sourcePath: entry.sourcePath,
        ...(packMeta ? { wordCount: packMeta[3], hasMermaid: Boolean(packMeta[4]) } : {})
      };
    })
  ).filter((post) => !post.draft).map((post) => {
    delete post.draft;
    return post;
  });

  posts.sort(sortNewestFirst);

  const nextManifestFiles = {};
  for (const entry of manifestEntries) {
    nextManifestFiles[entry.sourcePath] = entry.draft
      ? {
          hash: entry.hash,
          mtimeMs: entry.mtimeMs,
          size: entry.size,
          draft: true,
          slug: entry.slug,
          meta: entry.meta,
          compilerVersion: CONTENT_COMPILER_VERSION
        }
      : {
          hash: entry.hash,
          mtimeMs: entry.mtimeMs,
          size: entry.size,
          slug: entry.slug,
          artifact: entry.artifact,
          draft: false,
          compilerVersion: CONTENT_COMPILER_VERSION,
          meta: entry.meta
        };
  }

  const legacyRedirectMap = Object.fromEntries(
    posts.map((post) => [post.slug, post.language])
  );
  const legacyRedirectBytes = zlib.gzipSync(JSON.stringify(legacyRedirectMap), { level: 9 });

  await Promise.all([
    writeJsonFile(BLOG_INDEX_FILE, {
      compilerVersion: CONTENT_COMPILER_VERSION,
      generatedAt: new Date().toISOString(),
      count: posts.length,
      posts
    }),
    writeJsonFile(CATEGORY_INDEX_FILE, buildCategoryIndex(posts)),
    writeJsonFile(TOPIC_INDEX_FILE, buildTopicIndex(posts, topics)),
    writeJsonFile(RELATIONS_FILE, buildRelations(posts, topics)),
    fs.writeFile(LEGACY_REDIRECT_MAP_FILE, legacyRedirectBytes),
    fs.access(ARTICLE_SHELLS_FILE).catch(() => fs.writeFile(ARTICLE_SHELLS_FILE, '{}', 'utf8')),
    writeJsonFile(CACHE_MANIFEST_FILE, {
      compilerVersion: CONTENT_COMPILER_VERSION,
      files: nextManifestFiles
    }),
    syncFile(CONTENT_PACK_FILE, CACHE_PACK_FILE),
    syncFile(CONTENT_PACK_INDEX_FILE, CACHE_PACK_INDEX_FILE),
    fs.rm(POSTS_DIR, { recursive: true, force: true })
  ]);

  const elapsed = ((Date.now() - started) / 1000).toFixed(2);
  const articleGroups = posts.filter((post) => post.slug === post.sourceSlug);
  const completeGroups = articleGroups.filter((post) => Object.keys(post.translations).length === 3).length;
  console.log(
    [
      `Content files discovered: ${files.length}`,
      `Published posts: ${posts.length}`,
      `Trilingual article groups: ${completeGroups}/${articleGroups.length}`,
      `Article groups missing translations: ${articleGroups.length - completeGroups}`,
      `Drafts skipped: ${drafts}`,
      `Cache hits: ${cacheHits} (stat fast-path: ${statHits})`,
      `Compiled: ${jobs.length}`,
      `Packfile: ${(packResult.packBytes / 1048576).toFixed(1)} MB (${packResult.totalBlocks} blocks, reused ${packResult.reusedBlocks}, compressed ${packResult.compressedBlocks})`,
      `Legacy redirect map: ${(legacyRedirectBytes.length / 1024).toFixed(1)} KB gz`,
      `Content compile: ${elapsed}s`
    ].join('\n')
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
