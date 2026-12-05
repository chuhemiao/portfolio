import { localizedPageMetadata } from '@/lib/localized-metadata';
import { getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import BlurFade from '@/components/magicui/blur-fade';
import ThoughtsList from '@/components/thoughts-list';
import { DATA } from '@/data/resume';
import { promises as fs } from 'fs';
import type { Metadata } from 'next';
import path from 'path';
import { localizeThought, type Thought, type ThoughtTranslations } from '@/lib/thought-localization';

export const metadata: Metadata = localizedPageMetadata('/thoughts', 'en');

async function getThoughts() {
  try {
    const filePath = path.join(process.cwd(), 'content', 'thoughts.json');
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch {
    return { thoughts: [], lastSync: null, totalCount: 0 };
  }
}

export default async function ThoughtsPage() { return renderPage('en'); }

export async function renderPage(locale: Locale) {
  const t = getTranslator(locale);
  const { thoughts: originals } = await getThoughts();
  let translations: ThoughtTranslations = {};
  try {
    translations = JSON.parse(await fs.readFile(path.join(process.cwd(), 'content', 'thought-translations.json'), 'utf8'));
  } catch { /* New source messages remain readable before translation. */ }
  const thoughts = originals.map((thought: Thought) => localizeThought(thought, locale, translations));

  const pageUrl = `${DATA.url}${localizeHref('/thoughts', locale)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${DATA.url}${localizeHref('/', locale)}` },
          { '@type': 'ListItem', position: 2, name: t('Thoughts', '随想', '考察'), item: pageUrl },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: `${DATA.name} ${t('Thoughts', '随想', '考察')}`,
        description: t('Market notes and observations from kkdemian’s Telegram channel.', '来自 kkdemian Telegram 频道的市场随记与观察。', 'kkdemian の Telegram チャンネルからの市場メモと観察。'),
        url: pageUrl,
        inLanguage: locale,
        author: { '@type': 'Person', '@id': `${DATA.url}/#person`, name: DATA.name, url: DATA.url },
      },
    ],
  };

  return (
    <div className='relative left-1/2 min-h-[100dvh] w-screen -translate-x-1/2 overflow-x-clip'>
      <main className='relative mx-auto flex min-h-[100dvh] w-full max-w-4xl flex-col gap-8 px-4 pb-dock-safe pt-6 sm:px-6 sm:pb-dock-safe-lg sm:pt-10 lg:px-8'>
        <script type='application/ld+json' suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <section id='thoughts'>
          <div className='mx-auto w-full max-w-2xl space-y-8'>
            <BlurFade delay={0.04}>
              <div className='space-y-4'>
                <div className='inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-muted-foreground'>
                  <span className='h-1.5 w-1.5 rounded-full bg-violet-500' />
                  {t('Stream', '动态', 'ストリーム')}
                </div>
                <h1 className='text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl'>
                  {t('Thoughts', '思考', '考察')}
                </h1>
                <p className='text-[15px] leading-7 text-muted-foreground'>
                  {t('Notes and observations from kkdemian', '来自小白的碎碎念', '日々の気づきとメモ')}
                </p>
              </div>
            </BlurFade>

            {thoughts.length === 0 ? (
              <p className='text-muted-foreground text-center py-12'>
                {t('No thoughts yet.', '暂无内容', '投稿はまだありません。')}
              </p>
            ) : (
              <>
                <p className='text-xs text-muted-foreground'>{t('Messages follow the selected language. New or edited messages show their original text until translated.', '消息按所选语言显示。新增或修改的消息在译文补齐前显示原文。', '選択した言語で投稿を表示します。新規・変更された投稿は、翻訳が揃うまで原文を表示します。')}</p>
                <ThoughtsList thoughts={thoughts} />
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
