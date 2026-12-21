import { feed } from '@/lib/podcast';
import { parseEpisodes } from '@/lib/podcast-feed';

export async function GET() {
  try {
    const res = await fetch(feed, { cache: 'no-store', signal: AbortSignal.timeout(9000) });
    if (!res.ok) throw new Error('Upstream unavailable');
    const episodes = parseEpisodes(await res.text());
    if (!episodes.length) throw new Error('No published audio');
    return Response.json(episodes, { headers: {
      'Cache-Control': 'public, max-age=60',
      'Vercel-CDN-Cache-Control': 'public, s-maxage=300, stale-while-revalidate=900, stale-if-error=86400',
    } });
  } catch {
    return Response.json({ error: 'Feed unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
