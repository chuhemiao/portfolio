import { lookupLegacyBlogLocale } from '@/lib/legacy-redirects';
import { articleHref } from '@/lib/i18n';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const locale = lookupLegacyBlogLocale(slug);

  if (!locale) {
    return new Response('Not Found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=60',
        'Vercel-CDN-Cache-Control': 'public, s-maxage=300',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  let decodedSlug = slug;
  try {
    decodedSlug = decodeURIComponent(slug);
  } catch {
    // Keep raw slug if already decoded or malformed
  }

  const reqUrl = new URL(request.url);
  const target = `${articleHref(decodedSlug, locale)}${reqUrl.search}`;

  return new Response(null, {
    status: 308,
    headers: {
      Location: target,
      'Cache-Control': 'public, max-age=3600',
      'Vercel-CDN-Cache-Control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
