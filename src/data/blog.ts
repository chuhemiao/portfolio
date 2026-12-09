import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { pathToFileURL } from 'url';
import { articleHref, normalizeLocale, type Locale } from '../lib/i18n';
import { selectLocalizedPosts } from '../lib/post-locale-selection';

function resolveGeneratedDir(): string {
  if (process.env.NODE_ENV !== 'production' && process.env.CONTENT_CACHE_DIR) {
    return path.resolve(process.cwd(), process.env.CONTENT_CACHE_DIR);
  }
  return path.join(process.cwd(), '.generated');
}

const GENERATED_DIR = resolveGeneratedDir();
const BLOG_INDEX_FILE = path.join(GENERATED_DIR, 'blog-index.json');
const RELATIONS_FILE = path.join(GENERATED_DIR, 'relations.json');
const TOPIC_INDEX_FILE = path.join(GENERATED_DIR, 'topic-index.json');
const CATEGORY_INDEX_FILE = path.join(GENERATED_DIR, 'category-index.json');
const CONTENT_PACK_FILE = path.join(GENERATED_DIR, 'content-pack.zst');
const CONTENT_PACK_INDEX_FILE = path.join(GENERATED_DIR, 'content-pack.idx.json');

const isDevelopment = process.env.NODE_ENV === 'development';

export type Category = 'thoughts' | 'research' | 'economics' | 'philosophy' | 'investing' | 'tech' | 'ai' | 'story';

export type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  category?: Category;
  slug?: string;
  draft?: boolean;
  status?: string;
  language: Locale;
  translationSlug?: string;
  translationKey: string;
  sourceSlug: string;
  translations: Partial<Record<Locale, string>>;
  wordCount?: number;
  hasMermaid?: boolean;
};

export type TocItem = {
  id: string;
  text: string;
  level: number;
};

export type PostListItem = {
  metadata: Metadata;
  slug: string;
  source: string;
};

export type ParsedPost = {
  source: string;
  metadata: Metadata;
  slug: string;
  toc: TocItem[];
};

type BlogIndexEntry = {
  slug: string;
  title: string;
  publishedAt: string;
  summary: string;
  category?: Category;
  image?: string;
  language: Locale;
  translationSlug?: string;
  translationKey: string;
  sourceSlug: string;
  translations: Partial<Record<Locale, string>>;
  artifact: string;
  contentHash: string;
  sourcePath: string;
  wordCount?: number;
  hasMermaid?: boolean;
};

type BlogIndexFile = {
  compilerVersion: number;
  generatedAt: string;
  count: number;
  posts: BlogIndexEntry[];
};

type PackIndexFile = {
  version: number;
  blockSize: number;
  blocks: Array<[number, number]>;
  entries: Record<string, [number, number, number, number, number]>;
};

type Relation = { posts: string[]; topics: string[] };

type ContentIndex = {
  entries: BlogIndexEntry[];
  items: PostListItem[];
  bySlug: Map<string, BlogIndexEntry>;
  itemBySlug: Map<string, PostListItem>;
};

function readJson<T>(filePath: string, label: string): T {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
  } catch (error) {
    throw new Error(
      `Missing or unreadable ${label} at ${path.relative(process.cwd(), filePath)}. Run "pnpm content:build" first.\n${String(error)}`
    );
  }
}

function toMetadata(entry: BlogIndexEntry): Metadata {
  const metadata: Metadata = {
    title: entry.title,
    publishedAt: entry.publishedAt,
    summary: entry.summary,
    language: normalizeLocale(entry.language) ?? 'en',
    translationKey: entry.translationKey ?? entry.slug,
    sourceSlug: entry.sourceSlug ?? entry.slug,
    translations: entry.translations ?? { [normalizeLocale(entry.language) ?? 'en']: entry.slug }
  };

  if (entry.category !== undefined) metadata.category = entry.category;
  if (entry.image !== undefined) metadata.image = entry.image;
  if (entry.translationSlug !== undefined) metadata.translationSlug = entry.translationSlug;
  if (entry.wordCount !== undefined) metadata.wordCount = entry.wordCount;
  if (entry.hasMermaid !== undefined) metadata.hasMermaid = entry.hasMermaid;

  return metadata;
}

function loadContentIndex(): ContentIndex {
  const file = readJson<BlogIndexFile>(BLOG_INDEX_FILE, 'blog index');
  const entries = file.posts;
  const items = entries.map((entry) => ({
    metadata: toMetadata(entry),
    slug: entry.slug,
    source: ''
  }));

  return {
    entries,
    items,
    bySlug: new Map(entries.map((entry) => [entry.slug, entry])),
    itemBySlug: new Map(items.map((item) => [item.slug, item]))
  };
}

let contentIndex: ContentIndex | null = null;
let contentIndexStamp = '';

function getContentIndex(): ContentIndex {
  if (isDevelopment) {
    const stamp = String(fs.statSync(BLOG_INDEX_FILE).mtimeMs);
    if (!contentIndex || stamp !== contentIndexStamp) {
      contentIndex = loadContentIndex();
      contentIndexStamp = stamp;
    }
    return contentIndex;
  }

  contentIndex ??= loadContentIndex();
  return contentIndex;
}

function loadLazyJson<T>(filePath: string, label: string, holder: { value: T | null }): T {
  if (isDevelopment) return readJson<T>(filePath, label);
  holder.value ??= readJson<T>(filePath, label);
  return holder.value;
}

const relationsHolder: { value: Record<string, Relation> | null } = { value: null };
const topicIndexHolder: { value: Record<string, string[]> | null } = { value: null };
const categoryIndexHolder: { value: Record<string, string[]> | null } = { value: null };
const packIndexHolder: { value: PackIndexFile | null } = { value: null };

const BLOCK_CACHE_LIMIT = 32;
const blockCache = new Map<number, Buffer>();
let packFd: number | null = null;

function getPackFd(): number {
  if (packFd === null) {
    packFd = fs.openSync(CONTENT_PACK_FILE, 'r');
  }
  return packFd;
}

function readPackBlock(blockIdx: number, packIndex: PackIndexFile): Buffer {
  const cached = blockCache.get(blockIdx);
  if (cached) {
    blockCache.delete(blockIdx);
    blockCache.set(blockIdx, cached);
    return cached;
  }

  const [offset, length] = packIndex.blocks[blockIdx];
  const compressed = Buffer.allocUnsafe(length);
  fs.readSync(getPackFd(), compressed, 0, length, offset);
  const decompressed = zlib.zstdDecompressSync(compressed);

  blockCache.set(blockIdx, decompressed);
  if (blockCache.size > BLOCK_CACHE_LIMIT) {
    const oldest = blockCache.keys().next().value;
    if (oldest !== undefined) blockCache.delete(oldest);
  }
  return decompressed;
}

export async function readCompiledPost(artifact: string): Promise<{ html: string; toc: TocItem[]; wordCount: number; hasMermaid: boolean } | null> {
  const packIndex = loadLazyJson<PackIndexFile>(CONTENT_PACK_INDEX_FILE, 'content pack index', packIndexHolder);
  const meta = packIndex.entries[artifact];
  if (!meta) return null;

  const [blockIdx, itemOffset, itemLen, wordCount, hasMermaidFlag] = meta;
  const blockBuf = readPackBlock(blockIdx, packIndex);
  const parsed = JSON.parse(blockBuf.subarray(itemOffset, itemOffset + itemLen).toString('utf8')) as {
    html: string;
    toc: TocItem[];
  };
  return {
    html: parsed.html,
    toc: parsed.toc,
    wordCount,
    hasMermaid: Boolean(hasMermaidFlag)
  };
}

function normalizeSlug(slug: string): string {
  return slug.trim().replace(/^\/+|\/+$/g, '');
}

function lookupKey<T>(slug: string, map: Map<string, T>): T | undefined {
  const normalized = normalizeSlug(slug);
  const direct = map.get(normalized);
  if (direct !== undefined) return direct;

  try {
    return map.get(decodeURIComponent(normalized));
  } catch {
    return undefined;
  }
}

export async function getBlogPosts(): Promise<PostListItem[]> {
  return getContentIndex().items.slice();
}

export function getPostMeta(slug: string): PostListItem | null {
  return lookupKey(slug, getContentIndex().itemBySlug) ?? null;
}

const POST_CACHE_LIMIT = 32;
const postCache = new Map<string, ParsedPost>();

function rememberPost(post: ParsedPost): ParsedPost {
  postCache.set(post.slug, post);
  if (postCache.size > POST_CACHE_LIMIT) {
    const oldest = postCache.keys().next().value;
    if (oldest !== undefined) postCache.delete(oldest);
  }
  return post;
}

async function compileFromSource(entry: BlogIndexEntry): Promise<ParsedPost> {
  const root = process.env.PWD || process.cwd();
  const compilerPath = [root, 'scripts', 'lib', 'content', 'markdown.mjs'].join(path.sep);
  const sourceFile = [root, ...entry.sourcePath.split('/')].join(path.sep);
  const compiler = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ pathToFileURL(compilerPath).href);
  const { html, toc, wordCount, hasMermaid } = await compiler.compilePostFile(sourceFile);
  const metadata = toMetadata(entry);
  metadata.wordCount = wordCount;
  metadata.hasMermaid = hasMermaid;
  return { source: html, metadata, slug: entry.slug, toc };
}

export async function getPost(slug: string): Promise<ParsedPost | null> {
  const entry = lookupKey(slug, getContentIndex().bySlug);

  if (!entry) {
    return null;
  }

  const normalizedSlug = entry.slug;

  if (isDevelopment) {
    return compileFromSource(entry);
  }

  const cached = postCache.get(normalizedSlug);
  if (cached) return cached;

  const compiled = await readCompiledPost(entry.artifact);
  if (!compiled) {
    return null;
  }

  const metadata = toMetadata(entry);
  metadata.wordCount ??= compiled.wordCount;
  metadata.hasMermaid ??= compiled.hasMermaid;

  return rememberPost({
    source: compiled.html,
    metadata,
    slug: entry.slug,
    toc: compiled.toc
  });
}

function resolveSlugs(slugs: string[]): PostListItem[] {
  const { itemBySlug } = getContentIndex();
  const items: PostListItem[] = [];

  for (const slug of slugs) {
    const item = itemBySlug.get(slug);
    if (item) items.push(item);
  }

  return items;
}

let relationMap: Map<string, Relation> | null = null;

function getRelation(slug: string): Relation | undefined {
  const relations = loadLazyJson<Record<string, Relation>>(RELATIONS_FILE, 'relations index', relationsHolder);
  if (!relationMap || isDevelopment) relationMap = new Map(Object.entries(relations));
  return lookupKey(slug, relationMap);
}

export function getRelatedPosts(slug: string, locale?: Locale): PostListItem[] {
  const posts = resolveSlugs(getRelation(slug)?.posts ?? []);
  return locale ? getLocalizedPosts(posts, locale) : posts;
}

export function getRelatedTopicSlugs(slug: string): string[] {
  return getRelation(slug)?.topics ?? [];
}

export function getPostsForTopic(topicSlug: string, limit?: number): PostListItem[] {
  const topicIndex = loadLazyJson<Record<string, string[]>>(TOPIC_INDEX_FILE, 'topic index', topicIndexHolder);
  const slugs = topicIndex[topicSlug] ?? [];
  return resolveSlugs(limit === undefined ? slugs : slugs.slice(0, limit));
}

export function getPostsForCategory(category: string, limit?: number): PostListItem[] {
  const categoryIndex = loadLazyJson<Record<string, string[]>>(
    CATEGORY_INDEX_FILE,
    'category index',
    categoryIndexHolder
  );
  const slugs = categoryIndex[category] ?? [];
  return resolveSlugs(limit === undefined ? slugs : slugs.slice(0, limit));
}

export function getPostTranslations(post: PostListItem | ParsedPost | string): Partial<Record<Locale, string>> {
  const item = typeof post === 'string' ? getPostMeta(post) : post;
  return item?.metadata.translations ?? {};
}

export function getLocalizedPosts(posts: PostListItem[], locale: Locale): PostListItem[] {
  return selectLocalizedPosts(posts, locale, getPostMeta);
}

export function getTopicPostCount(topicSlug: string, locale: Locale): number {
  return getLocalizedPosts(getPostsForTopic(topicSlug), locale).length;
}

export function getPostHref(post: PostListItem | ParsedPost, locale: Locale): string {
  const targetSlug = post.metadata.translations[locale];
  return targetSlug ? articleHref(targetSlug, locale) : articleHref(post.slug, post.metadata.language);
}
