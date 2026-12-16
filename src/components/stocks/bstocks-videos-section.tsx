'use client';

import { useMemo, useState } from 'react';
import {
  BSTOCKS_PLAYLIST_URL,
  BSTOCKS_VIDEOS,
  YOUTUBE_CHANNEL_URL,
  type BstockVideo,
} from '@/data/bstocks-videos';
import { INSTRUMENT_GROUPS } from '@/data/instrument-groups';
import { pick } from '@/data/tokenized-equities';
import { getTranslator, type Locale } from '@/lib/i18n';
import { YouTubeVideoCard } from './youtube-embed';

type VideoFilter = 'all' | 'ticker' | 'group' | 'macro' | 'ai-series';

const INITIAL_VISIBLE = 6;

const GROUP_BY_SLUG = new Map(INSTRUMENT_GROUPS.map((group) => [group.slug, group]));

const matchesFilter = (video: BstockVideo, filter: VideoFilter): boolean => {
  if (filter === 'all') return true;
  if (filter === 'ai-series') return video.series === 'ai-series';
  if (filter === 'ticker') return video.tickers.length > 0;
  if (filter === 'group') return (video.groupSlugs?.length ?? 0) > 0;
  return video.tickers.length === 0 && (video.groupSlugs?.length ?? 0) === 0;
};

export function BstocksVideosSection({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);
  const [filter, setFilter] = useState<VideoFilter>('all');
  const [expanded, setExpanded] = useState(false);

  const counts = useMemo(
    () => ({
      all: BSTOCKS_VIDEOS.length,
      ticker: BSTOCKS_VIDEOS.filter((video) => matchesFilter(video, 'ticker')).length,
      group: BSTOCKS_VIDEOS.filter((video) => matchesFilter(video, 'group')).length,
      macro: BSTOCKS_VIDEOS.filter((video) => matchesFilter(video, 'macro')).length,
      'ai-series': BSTOCKS_VIDEOS.filter((video) => matchesFilter(video, 'ai-series')).length,
    }),
    []
  );

  const filtered = useMemo(
    () => BSTOCKS_VIDEOS.filter((video) => matchesFilter(video, filter)),
    [filter]
  );

  const visible = expanded ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const remaining = filtered.length - visible.length;

  const tabs: { id: VideoFilter; label: string }[] = [
    { id: 'all', label: t('All', '全部', 'すべて') },
    { id: 'ticker', label: t('Single stock', '个股深拆', '個別銘柄') },
    { id: 'group', label: t('Sector groups', '板块分组', 'セクター組') },
    { id: 'macro', label: t('Market & structure', '市场与结构', '市場・構造') },
    { id: 'ai-series', label: t('AI companies', 'AI 公司拆解', 'AI企業分析') },
  ];

  const chip = (active: boolean) =>
    `min-h-10 rounded-full border px-3.5 py-1.5 font-mono text-[11.5px] transition-colors ${
      active ? 'border-brand bg-surface-2 text-brand' : 'border-border text-subtle hover:text-foreground'
    }`;

  return (
    <section id='videos' className='border-b border-border'>
      <div className='mx-auto max-w-[1240px] px-4 py-8 sm:px-8'>
        <div className='mb-4 flex flex-wrap items-baseline justify-between gap-3'>
          <h2 className='mono-label'>
            {t('YouTube breakdowns', 'YouTube 视频拆解', 'YouTube 動画解説')} · {BSTOCKS_VIDEOS.length}
          </h2>
          <div className='flex flex-wrap items-center gap-3 font-mono text-[11px] text-subtle'>
            <a
              href={BSTOCKS_PLAYLIST_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='text-brand hover:underline'
            >
              {t('bStocks Lab playlist', '链上美股实验室播放列表', 'プレイリスト')} ↗
            </a>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-foreground'
            >
              @kkdemian ↗
            </a>
          </div>
        </div>

        <p className='mb-5 max-w-[780px] text-[13px] leading-[1.7] text-muted-foreground'>
          {t(
            'Mandarin video breakdowns produced alongside this dataset. Click any card to play via privacy-enhanced YouTube embed, or open a ticker tag to inspect filings, liquidity and pricing.',
            '配合本站链上美股数据制作的 YouTube 视频拆解。点击任意卡片直接站内播放（隐私增强模式），点击标的标签可跳转查看对应标的基本面、盘口深度与研报。',
            '本データセットと併せて制作した中国語解説動画です。カードをクリックするとプライバシー強化モードの YouTube 埋め込みで再生でき、銘柄タグから各銘柄の詳細ページへ移動できます。'
          )}
        </p>

        <div className='mb-5 flex flex-wrap gap-1.5'>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type='button'
              onClick={() => {
                setFilter(tab.id);
                setExpanded(false);
              }}
              aria-pressed={filter === tab.id}
              className={chip(filter === tab.id)}
            >
              {tab.label}
              <span className='tnum ml-1.5 opacity-70'>{counts[tab.id]}</span>
            </button>
          ))}
        </div>

        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {visible.map((video) => {
            const groupSlug = video.groupSlugs?.[0];
            const group = groupSlug ? GROUP_BY_SLUG.get(groupSlug) : undefined;
            const scopeBadge = group ? pick(group.label, locale) : undefined;
            const displayTickers = video.tickers.length > 0 ? video.tickers : group?.tickers;
            return (
              <YouTubeVideoCard
                key={video.id}
                video={video}
                locale={locale}
                scopeBadge={scopeBadge}
                displayTickers={displayTickers}
              />
            );
          })}
        </div>

        {filtered.length > INITIAL_VISIBLE && (
          <div className='mt-5 flex justify-center'>
            <button
              type='button'
              onClick={() => setExpanded((prev) => !prev)}
              className='rounded-full border border-border-strong bg-surface px-5 py-2 font-mono text-[11.5px] text-foreground transition-colors hover:border-brand hover:text-brand'
            >
              {expanded
                ? t('Show fewer videos', '收起视频列表', '表示を減らす')
                : t(
                    `Show all ${filtered.length} videos (+${remaining} more)`,
                    `展开全部 ${filtered.length} 期视频（还有 ${remaining} 期）`,
                    `全 ${filtered.length} 本を表示（残り ${remaining} 本）`
                  )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
