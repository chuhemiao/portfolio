import videosJson from './bstocks-videos.json' with { type: 'json' };
import type { L10n } from './tokenized-equities';

export type VideoSeries = 'bstocks' | 'ai-series';

export type BstockVideo = {
  id: string;
  series: VideoSeries;
  episode: number;
  youtubeId: string;
  publishedAt?: string;
  duration?: string;
  title: L10n;
  tickers: string[];
  groupSlugs?: string[];
};

export type TickerVideoSummary = {
  directCount: number;
  groupCount: number;
  totalCount: number;
  primaryYoutubeId: string;
};

export const BSTOCKS_PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PLCirGnw2MWeU';
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@kkdemian';

export const VIDEO_SERIES_LABEL: Record<VideoSeries, L10n> = {
  bstocks: ['bStocks Lab', '链上美股实验室', 'オンチェーン米国株ラボ'],
  'ai-series': ['AI Company Breakdown', 'AI 公司拆解', 'AI企業分析'],
};

export const BSTOCKS_VIDEOS: readonly BstockVideo[] = videosJson as unknown as BstockVideo[];

export const youtubeWatchUrl = (youtubeId: string) =>
  `https://www.youtube.com/watch?v=${youtubeId}`;

export const youtubeEmbedUrl = (youtubeId: string) =>
  `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`;

export const youtubeThumbnailUrl = (youtubeId: string) =>
  `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

export const formatEpisodeCode = (video: Pick<BstockVideo, 'series' | 'episode'>) =>
  `${video.series === 'bstocks' ? 'EP' : 'AI EP'}${String(video.episode).padStart(2, '0')}`;

const DIRECT_BY_TICKER = new Map<string, BstockVideo[]>();
const GROUP_BY_SLUG = new Map<string, BstockVideo[]>();

for (const video of BSTOCKS_VIDEOS) {
  for (const ticker of video.tickers) {
    const list = DIRECT_BY_TICKER.get(ticker);
    if (list) list.push(video);
    else DIRECT_BY_TICKER.set(ticker, [video]);
  }
  for (const groupSlug of video.groupSlugs ?? []) {
    const list = GROUP_BY_SLUG.get(groupSlug);
    if (list) list.push(video);
    else GROUP_BY_SLUG.set(groupSlug, [video]);
  }
}

export function getVideosForInstrument(
  issuerSlug: string,
  ticker: string,
  groupSlug?: string
): { direct: BstockVideo[]; group: BstockVideo[]; all: BstockVideo[] } {
  if (issuerSlug !== 'bstocks') return { direct: [], group: [], all: [] };
  const direct = DIRECT_BY_TICKER.get(ticker) ?? [];
  const directIds = new Set(direct.map((video) => video.id));
  const group = groupSlug
    ? (GROUP_BY_SLUG.get(groupSlug) ?? []).filter((video) => !directIds.has(video.id))
    : [];
  return { direct, group, all: [...direct, ...group] };
}

export function getVideosForGroup(groupSlug: string): BstockVideo[] {
  return GROUP_BY_SLUG.get(groupSlug) ?? [];
}

export function getTickerVideoSummary(
  issuerSlug: string,
  ticker: string,
  groupSlug?: string
): TickerVideoSummary | undefined {
  if (issuerSlug !== 'bstocks') return undefined;
  const { direct, group, all } = getVideosForInstrument(issuerSlug, ticker, groupSlug);
  if (all.length === 0) return undefined;
  return {
    directCount: direct.length,
    groupCount: group.length,
    totalCount: all.length,
    primaryYoutubeId: all[0].youtubeId,
  };
}

export function getBstocksVideoStats() {
  return {
    totalVideos: BSTOCKS_VIDEOS.length,
    bstocksSeriesCount: BSTOCKS_VIDEOS.filter((video) => video.series === 'bstocks').length,
    aiSeriesCount: BSTOCKS_VIDEOS.filter((video) => video.series === 'ai-series').length,
    directTickerCount: DIRECT_BY_TICKER.size,
    coveredGroupCount: GROUP_BY_SLUG.size,
  };
}
