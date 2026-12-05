import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostMeta } from '@/data/blog';
import { DATA } from '@/data/resume';
import { getTopicBySlug, localizedTopic } from '@/data/topics';
import { formatLocaleDate, getTranslator, localizeHref, type Locale } from '@/lib/i18n';
import { getLibrarySnapshot } from '@/lib/library/catalog';
import { libraryArticleLinks } from '@/lib/library/relations';
import { libraryKindLabel, libraryLanguageLabel, libraryLevelLabel, libraryPublicationDate, libraryValidityLabel } from '@/lib/library/presentation';
import { LibraryItemActions, LibraryLocalProvider } from './local-state-provider';

const SCHEMA_KIND: Record<string, string> = {
  book: 'Book',
  paper: 'ScholarlyArticle',
  video: 'VideoObject',
  spec: 'TechArticle',
  article: 'Article',
};

export async function LibraryItemView({ locale, slug }: { locale: Locale; slug: string }) {
  const snapshot = await getLibrarySnapshot();
  const item = snapshot.items.find(item => item.slug === slug && item.detail_enabled);
  const detail = item && snapshot.details[item.id];
  if (!item || !detail) notFound();
  const t = getTranslator(locale);
  const local = item.locales[locale];
  const articles = libraryArticleLinks(snapshot.relations.filter(relation => relation.item_id === item.id), locale, getPostMeta);
  const topics = item.topic_slugs.flatMap(slug => { const source = getTopicBySlug(slug); return source ? [localizedTopic(source, locale)] : []; });
  const pageUrl = `${DATA.url}${localizeHref(`/library/items/${item.slug}`, locale)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', '首页', 'ホーム'), item: `${DATA.url}${localizeHref('/', locale)}` },
          { '@type': 'ListItem', position: 2, name: t('Library', '资料库', 'ライブラリ'), item: `${DATA.url}${localizeHref('/library', locale)}` },
          { '@type': 'ListItem', position: 3, name: local.title, item: pageUrl },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': pageUrl,
        url: pageUrl,
        name: local.title,
        description: local.description,
        inLanguage: locale,
        dateModified: local.reviewed_at,
        author: { '@type': 'Person', '@id': `${DATA.url}/#person`, name: DATA.name, url: DATA.url },
        mainEntity: {
          '@type': SCHEMA_KIND[item.kind] ?? 'CreativeWork',
          name: item.original_title,
          ...(local.title !== item.original_title ? { alternateName: local.title } : {}),
          url: item.canonical_url,
          sameAs: item.canonical_url,
          description: local.description,
          ...(item.creators.length > 0 ? { author: item.creators.map((creator) => ({ '@type': 'Person', name: creator })) } : {}),
          ...(item.original_language !== 'und' ? { inLanguage: item.original_language } : {}),
          ...(item.original_published_at ? { datePublished: item.original_published_at } : {}),
          ...(topics.length > 0 ? { about: topics.map((topic) => ({ '@type': 'Thing', name: topic.name, url: `${DATA.url}${localizeHref(`/topics/${topic.slug}`, locale)}` })) } : {}),
        },
      },
    ],
  };
  return <main className="mx-auto w-full max-w-5xl px-4 pb-12 pt-7 sm:px-8 sm:pt-10">
    <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <nav aria-label={t('Breadcrumb', '面包屑', 'パンくず')} className="mb-7 flex flex-wrap gap-2 text-xs text-subtle"><Link href={localizeHref('/library', locale)} className="hover:text-brand">{t('Library', '资料库', 'ライブラリ')}</Link><span aria-hidden="true">/</span><span>{libraryKindLabel(item.kind, locale)}</span></nav>
    <div className="mb-3 flex flex-wrap gap-3 text-xs text-subtle"><span className="text-brand">{t('Editorial pick', '编辑精选', '編集セレクト')}</span><span>{libraryKindLabel(item.kind, locale)}</span><span>{t('Original language', '原文语言', '原文の言語')}: {libraryLanguageLabel(item.original_language, locale)}</span></div>
    <h1 className="break-words text-[28px] font-semibold leading-snug tracking-tight sm:text-[38px]">{local.title}</h1>
    <dl className="my-5 grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-3 text-sm leading-7"><dt className="text-subtle">{t('Original title', '原始题名', '原題')}</dt><dd lang={item.original_language === 'und' ? undefined : item.original_language} className="break-words">{item.original_title}</dd><dt className="text-subtle">{t('Creators', '创作者', '著者')}</dt><dd className="break-words">{item.creators.length ? item.creators.join(', ') : t('Not recorded', '未记录', '未記録')}</dd><dt className="text-subtle">{t('Publication', '出版日期', '公開日')}</dt><dd>{libraryPublicationDate(item, locale)}</dd><dt className="text-subtle">{t('Level', '阅读难度', '難易度')}</dt><dd>{libraryLevelLabel(item.level, locale)}</dd><dt className="text-subtle">{t('Validity', '资料时效', '現行性')}</dt><dd>{libraryValidityLabel(item.validity_status, locale)}</dd><dt className="text-subtle">{t('Source status', '来源状态', 'リンク先の状態')}</dt><dd>{item.availability === 'available' ? t('Recorded as available', '记录为可用', '利用可能と記録') : item.availability === 'unavailable' ? t('Unavailable; this page preserves the editorial reference.', '来源不可用；本页保留编辑阅读线索。', '利用できません。このページには編集メモを残しています。') : t('Availability not verified', '可用性未核实', '利用可否は未確認')}</dd></dl>
    {(item.availability === 'unavailable' || ['disputed', 'superseded', 'historical'].includes(item.validity_status)) && <p className="mb-5 border-l-2 border-brand bg-surface p-4 text-sm leading-7 text-muted-foreground">{t('Read the recorded version and limitations carefully; check the current original source before applying it.', '请留意已记录的版本与局限，实际使用前核对原始来源的当前状态。', '記録された版と限界に注意し、利用前に原典の現在の状態を確認してください。')}</p>}
    <a href={item.canonical_url} target="_blank" rel="noopener noreferrer" className="mb-6 inline-flex max-w-full items-center gap-3 rounded-sm border border-brand/40 bg-brand/10 px-4 py-3 text-sm text-brand">{t('Open original source', '打开原始来源', '原典を開く')} ↗<span className="break-all text-xs text-muted-foreground">{item.source_hostname}</span><span className="sr-only">{t('(new tab)', '（新标签页）', '（新しいタブ）')}</span></a>
    <LibraryLocalProvider ids={snapshot.items.map(item => item.id)} aliases={snapshot.aliases} locale={locale}><LibraryItemActions id={item.id} title={local.title} locale={locale} /></LibraryLocalProvider>
    <p className="mt-3 text-xs leading-6 text-subtle">{t('Saved and reading states stay in this browser. No account or upload is used.', '保存与阅读状态仅存于此浏览器，无需账号，不上传阅读清单。', '保存・読書状況はこのブラウザだけに保持し、アカウントや読書リストのアップロードは利用しません。')}</p>
    <section className="mt-8 border-t border-border pt-6"><h2 className="mb-4 text-lg font-medium">{t('Why read', '为什么读', '読む理由')}</h2><ul className="flex flex-col gap-3 border-l-2 border-brand/60 pl-4 text-sm leading-7 text-muted-foreground">{local.reasons.slice(0, 3).map(reason => <li key={reason.id}>{reason.text}<span className="ml-2 text-[11px] text-subtle">({reason.basis_type === 'editorial_selection' ? t('editorial selection', '编辑精选', '編集セレクト') : t('verified outside recommendation', '已核外部推荐', '確認済みの外部推薦')})</span></li>)}</ul></section>
    <section className="mt-8 border-t border-border pt-6"><h2 className="mb-4 text-lg font-medium">{t('Editorial reading note', '编辑阅读说明', '編集者の読書メモ')}</h2><div className="flex flex-col gap-5 text-[15px] leading-8 text-muted-foreground">{detail.locales[locale].editorial_body.split(/\n\n/u).map((paragraph, index) => <p key={index} className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{paragraph}</p>)}</div><p className="mt-5 text-xs leading-7 text-subtle">{t('Editorial review', '编辑复核', '編集確認')}: {formatLocaleDate(local.reviewed_at, locale)}{local.machine_assisted && ` · ${t('Machine-assisted editorial text, reviewed by an editor.', '编辑说明使用机器辅助，并经过编辑复核。', '編集メモは機械の補助を用い、編集者が確認しています。')}`}</p></section>
    {item.editorial_selections.length > 0 && <section className="mt-8 border-t border-border pt-6"><h2 className="mb-3 text-base font-medium">{t('Selection basis', '入选依据', '選定の根拠')}</h2>{item.editorial_selections.map(selection => <p key={selection.id} className="text-sm leading-7 text-muted-foreground">{selection.rationale_locales[locale]}</p>)}<p className="mt-3 text-xs leading-6 text-subtle">{t('Editorial selection is not community consensus, author endorsement, or a credibility probability.', '编辑精选不等于社区共识、作者背书或可信度概率。', '編集セレクトはコミュニティの合意、著者の支持、信頼性の確率を示すものではありません。')}</p></section>}
    {item.evidence.length > 0 && <section className="mt-8 border-t border-border pt-6"><h2 className="mb-3 text-base font-medium">{t('Source evidence', '来源证据', '出典の記録')}</h2>{item.evidence.map(evidence => <div key={evidence.id} className="mb-3 text-sm leading-7"><a href={evidence.source_url} target="_blank" rel="noopener noreferrer" className="break-all text-brand">{evidence.source_hostname} ↗</a><span className="ml-2 text-xs text-subtle">{formatLocaleDate(evidence.observed_at, locale)}</span>{evidence.excerpt && <p className="text-muted-foreground">{evidence.excerpt}</p>}</div>)}</section>}
    {topics.length > 0 && <section className="mt-8 border-t border-border pt-6"><h2 className="mb-3 text-base font-medium">{t('Related topics', '相关主题', '関連トピック')}</h2><div className="flex flex-wrap gap-2">{topics.map(topic => <a key={topic.slug} href={localizeHref(`/topics/${topic.slug}`, locale)} className="rounded-sm border border-border px-3 py-2 text-xs text-muted-foreground hover:text-brand">{topic.name} ↗</a>)}</div></section>}
    {articles.length > 0 && <section className="mt-8 border-t border-border pt-6"><h2 className="mb-3 text-base font-medium">{t('Related original research', '关联原创研究', '関連する独自リサーチ')}</h2><p className="mb-3 text-xs leading-6 text-subtle">{t('Further-reading links do not mean that this source supports an article’s conclusions.', '延伸阅读关系不代表本资料支持文章结论。', '関連資料としてのリンクは、記事の結論への支持を意味しません。')}</p><ul>{articles.map(article => <li key={article.translationKey} className="border-b border-border py-3"><a href={article.href} lang={article.language} className="text-sm leading-7 hover:text-brand">{article.title} ↗</a>{article.language !== locale && <p className="text-xs text-subtle">{t('Available in', '现有语言', '利用可能な言語')}: {libraryLanguageLabel(article.language, locale)}</p>}</li>)}</ul></section>}
    {item.attributions.length > 0 && <section className="mt-8 border-t border-border pt-6"><h2 className="mb-3 text-base font-medium">{t('Attribution', '来源署名', '出典表記')}</h2>{item.attributions.map((attribution, index) => <p key={index} className="break-words text-xs leading-7 text-subtle">{attribution.hostname} {attribution.text}{attribution.license_url && <a href={attribution.license_url} target="_blank" rel="noopener noreferrer" className="ml-2 text-brand">{attribution.license_identifier ?? t('License', '许可', 'ライセンス')} ↗</a>}</p>)}</section>}
  </main>;
}
