import { renderPage } from '@/app/(legacy)/topics/[slug]/page';
import { TOPICS, localizedTopic } from '@/data/topics';
import { localizedDynamicMetadata } from '@/lib/localized-metadata';
import { LOCALES, type Locale } from '@/lib/i18n';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return LOCALES.flatMap((locale) => TOPICS.map(({ slug }) => ({ locale, slug }))); }
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const source = TOPICS.find((topic) => topic.slug === slug);
  if (!source) notFound();
  const en = localizedTopic(source, 'en');
  const zh = localizedTopic(source, 'zh-CN');
  const ja = localizedTopic(source, 'ja');
  return localizedDynamicMetadata(`/topics/${slug}`, locale, {
    title: [`${en.name} Research`, `${zh.name}研究`, `${ja.name} リサーチ`],
    description: [en.description, zh.description, ja.description],
  });
}
export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  return renderPage(locale, slug);
}
