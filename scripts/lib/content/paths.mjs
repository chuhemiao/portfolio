import path from 'node:path';

export const ROOT = process.cwd();
export const CONTENT_DIR = path.join(ROOT, 'content');
export const BLOG_CONTENT_DIR = path.join(CONTENT_DIR, 'blog');

export function resolveGeneratedDir(cwd = ROOT, env = process.env) {
  if (env.CONTENT_CACHE_DIR) {
    return path.resolve(cwd, env.CONTENT_CACHE_DIR);
  }
  return path.join(cwd, '.generated');
}

export function resolveCacheDir(cwd = ROOT, env = process.env) {
  if (env.CONTENT_CACHE_DIR) {
    return path.resolve(cwd, env.CONTENT_CACHE_DIR);
  }
  if (env.VERCEL) {
    return path.join(cwd, env.NEXT_DIST_DIR || '.next', 'cache', 'content');
  }
  return path.join(cwd, '.generated');
}

export const GENERATED_DIR = resolveGeneratedDir();
export const CACHE_DIR = resolveCacheDir();
export const POSTS_DIR = path.join(GENERATED_DIR, 'posts');

export const BLOG_INDEX_FILE = path.join(GENERATED_DIR, 'blog-index.json');
export const CATEGORY_INDEX_FILE = path.join(GENERATED_DIR, 'category-index.json');
export const TOPIC_INDEX_FILE = path.join(GENERATED_DIR, 'topic-index.json');
export const RELATIONS_FILE = path.join(GENERATED_DIR, 'relations.json');
export const CONTENT_PACK_FILE = path.join(GENERATED_DIR, 'content-pack.zst');
export const CONTENT_PACK_INDEX_FILE = path.join(GENERATED_DIR, 'content-pack.idx.json');
export const LEGACY_REDIRECT_MAP_FILE = path.join(GENERATED_DIR, 'legacy-redirects.json.gz');
export const ARTICLE_SHELLS_FILE = path.join(GENERATED_DIR, 'article-shells.json');
export const ARTICLE_LIBRARY_READING_FILE = path.join(GENERATED_DIR, 'article-library-reading.json');

export const CACHE_MANIFEST_FILE = path.join(CACHE_DIR, 'cache-manifest.json');
export const CACHE_PACK_FILE = path.join(CACHE_DIR, 'content-pack.zst');
export const CACHE_PACK_INDEX_FILE = path.join(CACHE_DIR, 'content-pack.idx.json');

export function artifactHtmlPath(artifact) {
  return path.join(POSTS_DIR, `${artifact}.html`);
}

export function artifactJsonPath(artifact) {
  return path.join(POSTS_DIR, `${artifact}.json`);
}
