import { renderArticleHtml, renderArticleNotFoundHtml } from '@/components/blog/article-view';
import { isLocale } from '@/lib/i18n';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RouteContext = {
  params: Promise<{ locale: string; slug: string }>;
};

const HTML_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'public, max-age=300, stale-while-revalidate=86400',
  'Vercel-CDN-Cache-Control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
  'X-Content-Type-Options': 'nosniff',
};

const NOT_FOUND_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'public, max-age=60',
  'Vercel-CDN-Cache-Control': 'public, s-maxage=300',
  'X-Content-Type-Options': 'nosniff',
};

export async function GET(request: Request, { params }: RouteContext) {
  const { locale, slug } = await params;
  const origin = new URL(request.url).origin;

  if (!isLocale(locale)) {
    const html = await renderArticleNotFoundHtml('en', origin);
    return new Response(html, { status: 404, headers: NOT_FOUND_HEADERS });
  }

  const html = await renderArticleHtml(locale, slug, origin);
  if (!html) {
    const notFoundHtml = await renderArticleNotFoundHtml(locale, origin);
    return new Response(notFoundHtml, { status: 404, headers: NOT_FOUND_HEADERS });
  }

  return new Response(html, { status: 200, headers: HTML_HEADERS });
}
