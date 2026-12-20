import fs from 'node:fs';
import path from 'node:path';
import { extractShellFromHtml, type ArticleShell } from './article-shell-parser';
import { getTranslator, LANGUAGE_NAMES, LOCALES, localizeHref, type Locale } from './i18n';

export { extractShellFromHtml, type ArticleShell };

const SITE_NAME = 'kkdemian';
const isDevelopment = process.env.NODE_ENV === 'development';
const shellCache = new Map<Locale, ArticleShell>();
let prebuiltShellsLoaded = false;

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function readPrebuiltShell(locale: Locale): ArticleShell | null {
  if (!prebuiltShellsLoaded) {
    prebuiltShellsLoaded = true;
    try {
      const filePath = path.join(process.cwd(), '.generated', 'article-shells.json');
      const raw = JSON.parse(fs.readFileSync(filePath, 'utf8')) as Partial<Record<Locale, ArticleShell>>;
      for (const lang of LOCALES) {
        const entry = raw[lang];
        if (entry && entry.cssLinks && entry.headerHtml && entry.footerHtml) {
          shellCache.set(lang, entry);
        }
      }
    } catch {
      // Fall through to disk / origin shell
    }
  }
  return shellCache.get(locale) ?? null;
}

function readDiskShell(locale: Locale): ArticleShell | null {
  const distDir = process.env.NEXT_DIST_DIR || '.next';
  const root = process.cwd();
  const candidates = [
    [root, distDir, 'server', 'app', locale, 'blog.html'].join(path.sep),
    [root, distDir, 'server', 'app', `${locale}.html`].join(path.sep),
  ];
  for (const filePath of candidates) {
    try {
      const html = fs.readFileSync(filePath, 'utf8');
      const extracted = extractShellFromHtml(html);
      if (extracted) return extracted;
    } catch {
      continue;
    }
  }
  return null;
}

function fallbackShell(locale: Locale): ArticleShell {
  const t = getTranslator(locale);
  const href = (url: string) => localizeHref(url, locale);
  const nav = [
    { href: '/research', label: t('Research', '研究', 'リサーチ') },
    { href: '/blog', label: t('Writing', '文章', '記事'), active: true },
    { href: '/topics', label: t('Topics', '主题', 'トピック') },
    { href: '/library', label: t('Library', '资料库', 'ライブラリ') },
    { href: '/stocks', label: t('Equities', '链上美股', '米国株') },
    { href: '/podcast', label: t('Podcast', '播客', 'ポッドキャスト') },
    { href: '/thoughts', label: t('Thoughts', '思考', '考察') },
    { href: '/oscillator', label: t('Tools', '工具', 'ツール') },
    { href: '/fund', label: t('Fund', '投资', '投資') },
  ];

  const navLinks = (mobile: boolean) =>
    nav
      .map(
        (item) =>
          `<a href="${escapeAttr(href(item.href))}"${item.active ? ' aria-current="page"' : ''} class="${
            mobile
              ? `shrink-0 border-b-2 px-3 py-2.5 text-[13px] transition-colors ${item.active ? 'border-brand text-foreground' : 'border-transparent text-muted-foreground'}`
              : `border-b-2 px-2.5 py-2 text-sm transition-colors ${item.active ? 'border-brand text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`
          }">${escapeAttr(item.label)}</a>`
      )
      .join('');

  const options = LOCALES.map(
    (lang) =>
      `<option value="${lang}" lang="${lang}"${lang === locale ? ' selected' : ''} class="bg-background text-foreground">${LANGUAGE_NAMES[lang]}</option>`
  ).join('');

  const headerHtml = `<header class="sticky top-0 z-40 border-b border-border bg-background"><div class="mx-auto flex h-[60px] max-w-[1240px] items-center gap-6 px-4 sm:px-8"><a href="${escapeAttr(href('/'))}" class="flex shrink-0 items-center gap-2.5"><span aria-hidden="true" class="block size-2.5 bg-brand"></span><span class="font-mono text-[13px] font-medium tracking-[0.16em]">KKDEMIAN</span></a><nav aria-label="${escapeAttr(t('Primary', '主导航', 'メインナビ'))}" class="hidden flex-1 items-center xl:flex">${navLinks(false)}</nav><div class="ml-auto flex shrink-0 items-center gap-2"><a href="${escapeAttr(href('/research'))}" aria-label="${escapeAttr(t('Search', '搜索', '検索'))}" class="flex h-[34px] items-center gap-2.5 rounded border border-border bg-surface px-2.5 text-[13px] text-subtle transition-colors hover:border-border-strong hover:text-foreground"><span class="hidden sm:inline">${escapeAttr(t('Search', '搜索', '検索'))}</span></a><nav aria-label="${escapeAttr(t('Site language', '网站语言', 'サイトの言語'))}" class="shrink-0"><div class="relative inline-flex h-[34px] items-center gap-1 rounded border border-border pl-2.5 pr-1 transition-colors hover:border-border-strong"><select data-article-lang="1" aria-label="${escapeAttr(t('Site language', '网站语言', 'サイトの言語'))}" class="w-[5.75rem] cursor-pointer appearance-none bg-transparent py-1.5 pl-1 pr-5 font-mono text-[12px] text-muted-foreground outline-none">${options}</select></div></nav><button data-article-theme-toggle="1" type="button" aria-label="${escapeAttr(t('Switch to light theme', '切换浅色主题', 'ライトテーマに切り替え'))}" class="inline-flex size-[34px] items-center justify-center rounded border border-border text-muted-foreground hover:border-border-strong hover:text-foreground"><span class="hidden dark:inline">☀</span><span class="dark:hidden">☾</span></button></div></div><nav aria-label="${escapeAttr(t('Primary', '主导航', 'メインナビ'))}" class="flex gap-1 overflow-x-auto border-t border-border px-4 xl:hidden [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden">${navLinks(true)}</nav></header>`;

  const footerHtml = `<footer class="mt-20 border-t border-border"><div class="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-4 py-10 sm:px-8 text-xs text-subtle"><span>${escapeAttr(SITE_NAME)}</span><a href="/rss-${locale}.xml" class="font-mono hover:text-foreground">RSS</a></div></footer>`;

  return {
    cssLinks: '',
    fontPreloads: '<link rel="preload" href="/fonts/ibm-plex-sans/latin.woff2" as="font" type="font/woff2" crossorigin=""/>',
    bodyClass: 'min-h-screen bg-background font-sans antialiased overflow-x-hidden',
    headerHtml,
    footerHtml,
  };
}

export async function getArticleShell(locale: Locale, origin?: string): Promise<ArticleShell> {
  if (!isDevelopment) {
    const cached = shellCache.get(locale) ?? readPrebuiltShell(locale);
    if (cached) return cached;
  }

  const fromDisk = readDiskShell(locale);
  if (fromDisk) {
    if (!isDevelopment) shellCache.set(locale, fromDisk);
    return fromDisk;
  }

  if (origin) {
    try {
      const headers: Record<string, string> = { Accept: 'text/html' };
      if (process.env.VERCEL_AUTOMATION_BYPASS_SECRET) {
        headers['x-vercel-protection-bypass'] = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
      }
      const res = await fetch(`${origin}/${locale}/blog`, {
        headers,
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const extracted = extractShellFromHtml(await res.text());
        if (extracted) {
          if (!isDevelopment) shellCache.set(locale, extracted);
          return extracted;
        }
      }
    } catch {
      // Fall through to static shell
    }
  }

  return fallbackShell(locale);
}
