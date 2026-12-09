import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { normalizeLocale, type Locale } from './i18n';

function resolveRedirectMapPath(): string {
  if (process.env.NODE_ENV !== 'production' && process.env.CONTENT_CACHE_DIR) {
    return path.resolve(process.cwd(), process.env.CONTENT_CACHE_DIR, 'legacy-redirects.json.gz');
  }
  return path.join(process.cwd(), '.generated', 'legacy-redirects.json.gz');
}

const isDevelopment = process.env.NODE_ENV === 'development';
let redirectMap: Map<string, Locale> | null = null;

function getRedirectMap(): Map<string, Locale> {
  if (!redirectMap || isDevelopment) {
    const gz = fs.readFileSync(resolveRedirectMapPath());
    const raw = JSON.parse(zlib.gunzipSync(gz).toString('utf8')) as Record<string, string>;
    redirectMap = new Map(
      Object.entries(raw).map(([slug, lang]) => [slug, normalizeLocale(lang) ?? 'en'])
    );
  }
  return redirectMap;
}

export function lookupLegacyBlogLocale(slug: string): Locale | null {
  const map = getRedirectMap();
  const normalized = slug.trim().replace(/^\/+|\/+$/g, '');
  const direct = map.get(normalized);
  if (direct !== undefined) return direct;
  try {
    return map.get(decodeURIComponent(normalized)) ?? null;
  } catch {
    return null;
  }
}
