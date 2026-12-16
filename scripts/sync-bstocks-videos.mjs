#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CATALOG_PATH = path.join(ROOT, 'src/data/bstocks-videos.json');
const BSTOCKS_PATH = path.join(ROOT, 'src/data/instruments/bstocks.json');
const DEFAULT_VIDEO_REPO = path.resolve(ROOT, '../auto-engine-video-ai-content');
const YT_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DURATION_RE = /^(?:\d+:)?\d{1,2}:\d{2}$/;

export function extractYoutubeId(input) {
  if (!input) return null;
  const trimmed = String(input).trim();
  if (YT_ID_RE.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      return YT_ID_RE.test(id) ? id : null;
    }
    if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      const v = url.searchParams.get('v');
      if (v && YT_ID_RE.test(v)) return v;
      const parts = url.pathname.split('/').filter(Boolean);
      if (['embed', 'shorts', 'live'].includes(parts[0]) && YT_ID_RE.test(parts[1] ?? '')) {
        return parts[1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function loadValidBstocks() {
  const rows = JSON.parse(fs.readFileSync(BSTOCKS_PATH, 'utf8'));
  const tickers = new Set(rows.map((row) => row.ticker));
  const bySymbol = new Map();
  for (const row of rows) {
    if (row.underlying?.symbol) bySymbol.set(row.underlying.symbol.toUpperCase(), row.ticker);
  }
  return { tickers, bySymbol };
}

export function detectTickersFromText(text, bySymbol) {
  const matched = new Set();
  for (const [symbol, ticker] of bySymbol.entries()) {
    if (symbol.length < 2) continue;
    const pattern = new RegExp(`(?<![A-Za-z0-9])${symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z0-9])`);
    if (pattern.test(text)) matched.add(ticker);
  }
  return [...matched].sort();
}

export function sortVideos(videos) {
  const rank = (series) => (series === 'bstocks' ? 0 : 1);
  return [...videos].sort((a, b) => rank(a.series) - rank(b.series) || b.episode - a.episode || a.id.localeCompare(b.id));
}

export function validateCatalog(videos, validTickers) {
  const errors = [];
  const seenIds = new Set();
  const seenYt = new Set();

  for (const video of videos) {
    if (!video.id || seenIds.has(video.id)) errors.push(`duplicate or empty id: ${video.id}`);
    seenIds.add(video.id);

    if (!['bstocks', 'ai-series'].includes(video.series)) {
      errors.push(`${video.id}: invalid series ${video.series}`);
    }
    if (!Number.isInteger(video.episode) || video.episode < 1) {
      errors.push(`${video.id}: invalid episode ${video.episode}`);
    }
    if (!YT_ID_RE.test(video.youtubeId ?? '')) {
      errors.push(`${video.id}: invalid youtubeId ${video.youtubeId}`);
    }
    if (seenYt.has(video.youtubeId)) {
      errors.push(`${video.id}: duplicate youtubeId ${video.youtubeId}`);
    }
    seenYt.add(video.youtubeId);

    if (video.publishedAt && !DATE_RE.test(video.publishedAt)) {
      errors.push(`${video.id}: invalid publishedAt ${video.publishedAt}`);
    }
    if (video.duration && !DURATION_RE.test(video.duration)) {
      errors.push(`${video.id}: invalid duration ${video.duration}`);
    }
    if (!Array.isArray(video.title) || video.title.length !== 3 || video.title.some((s) => !String(s).trim())) {
      errors.push(`${video.id}: title must be a 3-element [en, zh, ja] tuple`);
    }
    for (const ticker of video.tickers ?? []) {
      if (!validTickers.has(ticker)) {
        errors.push(`${video.id}: unknown bStocks ticker ${ticker}`);
      }
    }
  }
  return errors;
}

function parseArgs(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith('--')) continue;
    const key = arg.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith('--')) {
      flags[key] = true;
    } else {
      flags[key] = next;
      i += 1;
    }
  }
  return flags;
}

function printHelp() {
  console.log(`Usage:
  pnpm sync:bstocks-videos -- --check
  pnpm sync:bstocks-videos -- --from-records [path/to/records.json] [--write]
  pnpm sync:bstocks-videos -- --add --id bstocks-ep41 --youtube-id <ID|URL> \\
    --title-zh "..." --title-en "..." --title-ja "..." \\
    [--tickers ORCLB] [--groups software-and-saas] [--published 2026-12-17] [--duration 14:20] [--write]

Defaults to dry-run unless --write is passed.`);
}

function parseEpisodeMeta(task) {
  const clean = String(task || '').replace(/^A\//, '');
  const bstockMatch = clean.match(/^bstocks-ep(\d+)$/);
  if (bstockMatch) return { id: clean, series: 'bstocks', episode: Number(bstockMatch[1]) };
  const aiMatch = clean.match(/^ai(?:-series)?-ep(\d+)$/);
  if (aiMatch) return { id: `ai-series-ep${aiMatch[1].padStart(2, '0')}`, series: 'ai-series', episode: Number(aiMatch[1]) };
  return null;
}

function stripSeriesSuffix(title) {
  return String(title || '')
    .replace(/\s*[｜|]\s*(?:bStock)?链上美股实验室\s*EP\d+\s*$/i, '')
    .replace(/\s*[｜|]\s*AI\s*公司拆解\s*EP\d+\s*$/i, '')
    .trim();
}

function main() {
  const flags = parseArgs(process.argv.slice(2));
  if (flags.help || Object.keys(flags).length === 0) {
    printHelp();
    return;
  }

  const { tickers: validTickers, bySymbol } = loadValidBstocks();
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));

  if (flags.check) {
    const errors = validateCatalog(catalog, validTickers);
    if (errors.length > 0) {
      console.error(`Validation failed (${errors.length}):\n- ${errors.join('\n- ')}`);
      process.exit(1);
    }
    console.log(`OK: ${catalog.length} videos verified against ${validTickers.size} bStocks tickers.`);
    return;
  }

  const next = [...catalog];
  const byId = new Map(next.map((video, idx) => [video.id, idx]));
  const byYoutube = new Set(next.map((video) => video.youtubeId));
  const added = [];

  if (flags.add) {
    const id = String(flags.id || '').trim();
    const parsed = parseEpisodeMeta(id);
    if (!parsed) throw new Error(`Invalid --id "${id}". Expected bstocks-epNN or ai-series-epNN.`);
    const youtubeId = extractYoutubeId(flags['youtube-id'] || flags.url);
    if (!youtubeId) throw new Error('Valid --youtube-id or --url is required.');

    const titleEn = String(flags['title-en'] || '').trim();
    const titleZh = String(flags['title-zh'] || '').trim();
    const titleJa = String(flags['title-ja'] || '').trim();
    if (!titleEn || !titleZh || !titleJa) {
      throw new Error('--title-en, --title-zh, and --title-ja are all required.');
    }

    const tickers = flags.tickers
      ? String(flags.tickers).split(',').map((s) => s.trim().toUpperCase()).filter(Boolean)
      : [];
    const groupSlugs = flags.groups
      ? String(flags.groups).split(',').map((s) => s.trim()).filter(Boolean)
      : undefined;

    const entry = {
      id: parsed.id,
      series: parsed.series,
      episode: parsed.episode,
      youtubeId,
      ...(flags.published ? { publishedAt: String(flags.published).trim() } : {}),
      ...(flags.duration ? { duration: String(flags.duration).trim() } : {}),
      title: [titleEn, titleZh, titleJa],
      tickers,
      ...(groupSlugs && groupSlugs.length > 0 ? { groupSlugs } : {}),
    };

    if (byId.has(entry.id)) {
      next[byId.get(entry.id)] = entry;
    } else {
      next.push(entry);
    }
    added.push(entry);
  }

  if (flags['from-records']) {
    const recordsPath =
      typeof flags['from-records'] === 'string'
        ? path.resolve(flags['from-records'])
        : path.join(DEFAULT_VIDEO_REPO, '.local/operations/records.json');
    if (!fs.existsSync(recordsPath)) {
      throw new Error(`records.json not found at ${recordsPath}`);
    }
    const repoRoot = path.resolve(path.dirname(recordsPath), '../..');
    const records = JSON.parse(fs.readFileSync(recordsPath, 'utf8'));

    for (const post of records.posts ?? []) {
      if (post.platform !== 'youtube') continue;
      const parsed = parseEpisodeMeta(post.task);
      if (!parsed) continue;
      const youtubeId = extractYoutubeId(post.url);
      if (!youtubeId || byId.has(parsed.id) || byYoutube.has(youtubeId)) continue;

      const exportMdPath = path.join(repoRoot, 'exports/youtube', parsed.id, `${parsed.id}-youtube.md`);
      const exportText = fs.existsSync(exportMdPath) ? fs.readFileSync(exportMdPath, 'utf8') : '';
      const tickers = detectTickersFromText(`${post.public_title || ''}\n${exportText}`, bySymbol);
      if (parsed.series === 'ai-series' && tickers.length === 0) continue;

      const zhTitle = stripSeriesSuffix(post.public_title || parsed.id);
      const publishedAt = post.published_at ? String(post.published_at).slice(0, 10) : undefined;
      const entry = {
        id: parsed.id,
        series: parsed.series,
        episode: parsed.episode,
        youtubeId,
        ...(publishedAt && DATE_RE.test(publishedAt) ? { publishedAt } : {}),
        title: [
          `[TODO: EN] ${zhTitle}`,
          zhTitle,
          `[TODO: JA] ${zhTitle}`,
        ],
        tickers,
      };
      next.push(entry);
      byId.set(entry.id, next.length - 1);
      byYoutube.add(youtubeId);
      added.push(entry);
    }
  }

  const sorted = sortVideos(next);
  const errors = validateCatalog(sorted, validTickers);
  if (errors.length > 0) {
    console.error(`Validation failed (${errors.length}):\n- ${errors.join('\n- ')}`);
    process.exit(1);
  }

  if (added.length === 0) {
    console.log('No new videos to add. Catalog is up to date.');
    return;
  }

  console.log(`${flags.write ? 'Writing' : 'Dry-run — would add/update'} ${added.length} video(s):`);
  for (const item of added) {
    console.log(`  - ${item.id} (${item.youtubeId}) tickers=[${item.tickers.join(', ')}] :: ${item.title[1]}`);
  }

  if (flags.write) {
    fs.writeFileSync(CATALOG_PATH, `${JSON.stringify(sorted, null, 2)}\n`);
    console.log(`Updated ${path.relative(ROOT, CATALOG_PATH)} (${sorted.length} total videos).`);
  } else {
    console.log('Re-run with --write to persist changes.');
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
