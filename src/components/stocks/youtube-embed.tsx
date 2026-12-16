'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PlayIcon } from 'lucide-react';
import {
  VIDEO_SERIES_LABEL,
  formatEpisodeCode,
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
  type BstockVideo,
} from '@/data/bstocks-videos';
import { pick } from '@/data/tokenized-equities';
import { getTranslator, localizeHref, type Locale } from '@/lib/i18n';

export function YouTubeVideoCard({
  video,
  locale,
  scopeBadge,
  highlightTicker,
  displayTickers,
  showTickers = true,
}: {
  video: BstockVideo;
  locale: Locale;
  scopeBadge?: string;
  highlightTicker?: string;
  displayTickers?: readonly string[];
  showTickers?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const t = getTranslator(locale);
  const title = pick(video.title, locale);
  const seriesLabel = pick(VIDEO_SERIES_LABEL[video.series], locale);
  const episodeCode = formatEpisodeCode(video);
  const tickers = displayTickers ?? video.tickers;

  return (
    <article className='flex flex-col border border-border bg-surface'>
      <div className='relative aspect-video w-full overflow-hidden border-b border-border bg-black'>
        {playing ? (
          <iframe
            src={youtubeEmbedUrl(video.youtubeId)}
            title={title}
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
            allowFullScreen
            referrerPolicy='strict-origin-when-cross-origin'
            className='h-full w-full border-0'
          />
        ) : (
          <button
            type='button'
            onClick={() => setPlaying(true)}
            aria-label={t(`Play video: ${title}`, `播放视频：${title}`, `動画を再生：${title}`)}
            className='group relative block h-full w-full cursor-pointer text-left'
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={youtubeThumbnailUrl(video.youtubeId)}
              alt={title}
              loading='lazy'
              decoding='async'
              className='h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.02] group-hover:opacity-100'
            />
            <span
              aria-hidden='true'
              className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/20 transition-colors group-hover:via-black/5'
            />
            <span className='absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-sm border border-white/25 bg-black/75 px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-white'>
              <span>{episodeCode}</span>
              {locale !== 'zh-CN' && (
                <span className='border-l border-white/25 pl-1.5 text-white/75'>ZH</span>
              )}
            </span>
            {video.duration && (
              <span className='tnum absolute bottom-3 right-3 rounded-sm bg-black/80 px-1.5 py-0.5 font-mono text-[10.5px] text-white'>
                {video.duration}
              </span>
            )}
            <span
              aria-hidden='true'
              className='absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white transition-transform duration-200 group-hover:scale-110 group-hover:border-brand group-hover:bg-brand'
            >
              <PlayIcon className='ml-0.5 size-5 fill-current' />
            </span>
          </button>
        )}
      </div>

      <div className='flex flex-1 flex-col justify-between gap-3 p-4'>
        <div>
          <div className='mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.08em] text-subtle'>
            <span>{seriesLabel}</span>
            {scopeBadge && (
              <>
                <span aria-hidden='true'>·</span>
                <span className='text-brand'>{scopeBadge}</span>
              </>
            )}
            {video.publishedAt && (
              <>
                <span aria-hidden='true'>·</span>
                <time dateTime={video.publishedAt} className='tnum'>
                  {video.publishedAt}
                </time>
              </>
            )}
          </div>
          <h3 className='text-[13.5px] font-medium leading-[1.55] text-foreground'>{title}</h3>
        </div>

        <div className='flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[11px]'>
          <div className='flex flex-wrap items-center gap-1.5'>
            {showTickers &&
              tickers.map((ticker) =>
                ticker === highlightTicker ? (
                  <span
                    key={ticker}
                    className='rounded-sm border border-brand/50 bg-surface-2 px-1.5 py-0.5 text-[10.5px] text-brand'
                  >
                    {ticker}
                  </span>
                ) : (
                  <Link
                    key={ticker}
                    href={localizeHref(`/stocks/bstocks/${ticker}`, locale)}
                    className='rounded-sm border border-border px-1.5 py-0.5 text-[10.5px] text-muted-foreground transition-colors hover:border-brand hover:text-brand'
                  >
                    {ticker}
                  </Link>
                )
              )}
          </div>

          <a
            href={youtubeWatchUrl(video.youtubeId)}
            target='_blank'
            rel='noopener noreferrer'
            className='text-subtle transition-colors hover:text-brand'
          >
            YouTube ↗
          </a>
        </div>
      </div>
    </article>
  );
}
