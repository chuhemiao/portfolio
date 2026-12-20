import { getTranslator, type Locale } from '@/lib/i18n';
import { localizedPageMetadata } from '@/lib/localized-metadata';
import { platforms } from '@/lib/podcast';
import PodcastPlayer from '@/components/podcast-player';

export const metadata = localizedPageMetadata('/podcast', 'en');
export default function Page() { return renderPage('en'); }

export function renderPage(locale: Locale) {
  const t = getTranslator(locale);
  return <main className="mx-auto max-w-4xl px-4 py-10 sm:px-8 sm:py-16">
    <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t('kkdemian Podcast', 'kkdemian 播客', 'kkdemian ポッドキャスト')}</h1>
    <p className="mt-4 leading-7 text-muted-foreground">{t(
      'KK explores AI businesses, tokenized US equities and crypto markets. Episodes are in Mandarin.',
      '我是 KK。每期从一个问题出发，聊 AI 公司的生意、链上美股和加密市场。',
      'KK が AI 企業のビジネス、トークン化米国株、暗号資産市場を中国語で解説します。'
    )}</p>
    <div className="my-6 flex flex-wrap gap-x-5 gap-y-3 text-sm">
      {platforms.map(([name, url]) => <a key={name} className="text-brand hover:underline" href={url}>{name} ↗</a>)}
    </div>
    <div id="podcast-player" className="scroll-mt-32"><PodcastPlayer locale={locale} /></div>
  </main>;
}
