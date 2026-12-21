'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Headphones, Play } from 'lucide-react';
import { formatLocaleDate, getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import { platforms, type Episode } from '@/lib/podcast';

export default function PodcastPlayer({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const t = getTranslator(locale);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [selected, setSelected] = useState('');
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [query, setQuery] = useState('');
  const current = episodes.find(item => item.guid === selected) ?? episodes[0];
  const matches = episodes.filter(item => item.title.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      if (document.hidden) return;
      try {
        // Cloudflare may cache a response longer than the origin TTL. Share one URL per five-minute window.
        const windowId = Math.floor(Date.now() / 300000);
        const res = await fetch('/api/podcast?v=' + windowId, { signal: controller.signal });
        if (!res.ok) throw new Error();
        const items: Episode[] = await res.json();
        if (!Array.isArray(items) || !items.length) throw new Error();
        setEpisodes(items);
        setSelected(id => id || items[0].guid);
        setError(false);
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }
    refresh();
    const handle = window.setInterval(refresh, 300000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      controller.abort();
      clearInterval(handle);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [retry]);

  return (
    <section className="min-w-0" aria-label={t('Podcast', '播客', 'ポッドキャスト')}>
      <div className="rounded border border-border bg-surface p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2 font-semibold text-brand">
            <Headphones className="size-4" aria-hidden />
            {compact ? t('Latest podcast', '最新播客', '最新のポッドキャスト') : t('Now selected', '当前单集', '選択中のエピソード')}
          </span>
          {current && <time dateTime={current.published}>{formatLocaleDate(current.published, locale, { timeZone: 'Asia/Shanghai' })}</time>}
        </div>
        {current && <>
          <h2 lang="zh-CN" className={compact ? 'text-base font-semibold leading-relaxed' : 'max-w-3xl text-xl font-semibold leading-relaxed'}>{current.title}</h2>
          <audio key={current.guid} controls preload="none" className="mt-4 w-full" src={current.audio} aria-label={current.title} />
          {!compact && current.notes && <details className="mt-4 text-sm">
            <summary className="cursor-pointer text-brand">{t('Show notes & chapters', '简介与章节', '概要とチャプター')}</summary>
            <p lang="zh-CN" className="mt-3 whitespace-pre-line break-words leading-7 text-muted-foreground">{current.notes}</p>
          </details>}
        </>}
        {!current && !error && <p role="status">{t('Loading episodes…','正在读取单集…','読み込み中…')}</p>}
        {error && <p role="status" className="my-3 text-sm">
          {t('Unable to refresh episodes.', '暂时无法更新单集。', '更新できませんでした。')}
          <button className="ml-2 underline" onClick={() => setRetry(n => n+1)}>{t('Retry', '重试', '再試行')}</button>
          <a className="ml-3 underline" href={platforms[0][1]}>Spotify</a>
        </p>}
        {compact && <Link className="mt-4 inline-flex items-center gap-1 text-sm text-brand" href={localizeHref('/podcast', locale)}>
          {t('All episodes', '全部单集', 'すべてのエピソード')} <ArrowUpRight aria-hidden className="size-4" />
        </Link>}
        <p className="mt-3 text-xs text-subtle">{t('Mandarin · AI-generated narration', '中文播客 · 人工智能合成配音', '中国語 · AI 合成音声')}</p>
      </div>
      {!compact && episodes.length > 0 && <>
        <div className="mb-2 mt-9 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold">{t('Episodes', '单集列表', 'エピソード')} · {matches.length}</h2>
          <input type="search" className="max-w-full rounded border border-border bg-surface px-3 py-2 text-sm"
            placeholder={t('Search titles or EP', '搜索标题或期号', 'タイトルや回数で検索')}
            aria-label={t('Search episodes', '搜索单集', 'エピソード検索')}
            value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        {!matches.length && <p className="py-6 text-sm">{t('No matches', '未找到匹配的单集', '該当なし')}</p>}
        {matches.map(item => (
          <button key={item.guid} aria-pressed={item.guid === current.guid}
            onClick={() => {
              setSelected(item.guid);
              document.getElementById('podcast-player')?.scrollIntoView({ block: 'start' });
            }}
            className="flex w-full items-center gap-3 border-b border-border py-4 text-left hover:text-brand aria-pressed:text-brand">
            {item.guid === current.guid ? <Headphones aria-hidden className="size-4 shrink-0"/> : <Play aria-hidden className="size-4 shrink-0"/>}
            <span className="min-w-0 flex-1"><span lang="zh-CN" className="block break-words text-sm leading-relaxed">{item.title}</span>
              <small className="mt-1 block font-mono text-subtle">{formatLocaleDate(item.published,locale,{timeZone:'Asia/Shanghai'})} · {item.duration}</small>
            </span>
          </button>
        ))}
      </>}
    </section>
  );
}
