// The article renderer, shared by /[locale]/blog/[slug].
//
// This used to be the page module for a second route, /blog/<slug>, which
// rendered every article a second time without a locale prefix. That doubled
// the static export -- 7,260 extra pages at ~219 KB, 1.86 GB of 3.9 GB -- for
// URLs the sitemap, RSS and every internal link had already stopped pointing
// at. The route is gone; scripts/emit-legacy-blog-redirects.mjs writes a small
// redirect document at each old URL so inbound links keep working.
import { getPost, getPostMeta, getRelatedPosts, getRelatedTopicSlugs, getLocalizedPosts, getPostHref } from "@/data/blog";
import { DATA } from "@/data/resume";
import { TOPICS, localizedTopic } from "@/data/topics";
import { articleHref, categoryLabel, formatLocaleDate, getTranslator, localizeHref, LOCALES, OG_LOCALES, type Locale } from "@/lib/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import ScrollToTop from "@/components/blog/scroll-to-top";
import TableOfContents from "@/components/blog/table-of-contents";
import Mermaid from "@/components/mermaid";
import { ArrowUpRightIcon, RssIcon, ArrowRightIcon } from "lucide-react";
import { LibraryArticleReading } from "@/components/library/related-reading";

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  thoughts: ["Crypto Market Analysis", "Market Structure", "Investment Thesis"],
  research: ["Crypto Research", "Protocol Analysis", "Market Structure"],
  economics: ["Token Economics", "Macroeconomics", "Digital Assets"],
  philosophy: ["Decentralization", "Web3", "Crypto Philosophy"],
  investing: ["Crypto Investment", "Capital Allocation", "Digital Assets"],
  ai: ["AI", "AI Agents", "Crypto x AI"],
  tech: ["Web3 Engineering", "Blockchain Architecture", "Software Engineering"],
  story: ["Digital Nomad", "Web3 Builder", "Indie Hacker"],
};

function resolveOgImageUrl(image: string | undefined) {
  if (!image || image.trim().length === 0) {
    return `${DATA.url}/og.png`;
  }

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.startsWith("/")) {
    return `${DATA.url}${image}`;
  }

  return `${DATA.url}/${image}`;
}

function resolveArticleXDefault(
  translations: Partial<Record<Locale, string>> | undefined,
  sourceSlug: string,
  fallbackSlug: string,
  fallbackLocale: Locale
) {
  const entries = Object.entries(translations ?? {}) as Array<[Locale, string]>;
  if (translations?.en) return `${DATA.url}${articleHref(translations.en, "en")}`;
  const sourceEntry = entries.find(([, target]) => target === sourceSlug);
  if (sourceEntry) return `${DATA.url}${articleHref(sourceEntry[1], sourceEntry[0])}`;
  return `${DATA.url}${articleHref(fallbackSlug, fallbackLocale)}`;
}

function countArticleWords(html: string) {
  const text = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z0-9#]+;/gi, " ");
  const cjk = (text.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g) ?? []).length;
  const latin = (text.replace(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g, " ").match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []).length;
  return cjk + latin;
}

function toIsoOrNow(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString();
  }
  return date.toISOString();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = getPostMeta(slug);
  if (!post) {
    return undefined;
  }

  const {
    title,
    publishedAt: publishedTime,
    summary,
    image,
    category,
    language,
    sourceSlug,
    translations,
  } = post.metadata;
  const postLocale = language ?? "en";
  const description = summary || `${title} - ${DATA.name}`;
  const ogImage = resolveOgImageUrl(image);
  const socialTitle = title.includes(DATA.name) ? title : `${title} | ${DATA.name}`;
  const translationEntries = Object.entries(translations ?? { [postLocale]: post.slug }) as Array<[Locale, string]>;
  const topicKeywords = getRelatedTopicSlugs(post.slug)
    .map((topicSlug) => TOPICS.find((topic) => topic.slug === topicSlug))
    .filter((topic): topic is (typeof TOPICS)[number] => Boolean(topic))
    .map((topic) => localizedTopic(topic, postLocale).name);

  const keywords = [
    ...new Set([
      ...topicKeywords,
      ...(category && CATEGORY_KEYWORDS[category] ? CATEGORY_KEYWORDS[category] : ["Crypto Research", "Market Structure"]),
    ]),
  ];

  const alternateLocale = translationEntries
    .map(([loc]) => loc)
    .filter((loc) => loc !== postLocale)
    .map((loc) => OG_LOCALES[loc])
    .filter(Boolean);

  return {
    title,
    description,
    keywords,
    authors: [{ name: DATA.name, url: DATA.url }],
    creator: DATA.name,
    publisher: DATA.name,
    alternates: {
      canonical: `${DATA.url}${articleHref(post.slug, postLocale)}`,
      languages: {
        ...Object.fromEntries(translationEntries.map(([loc, target]) => [loc, `${DATA.url}${articleHref(target, loc)}`])),
        "x-default": resolveArticleXDefault(translations, sourceSlug, post.slug, postLocale),
      },
      types: {
        "application/rss+xml": `${DATA.url}/rss-${postLocale}.xml`,
      },
    },
    openGraph: {
      title: socialTitle,
      description,
      type: "article",
      publishedTime,
      url: `${DATA.url}${articleHref(post.slug, postLocale)}`,
      siteName: DATA.name,
      locale: OG_LOCALES[postLocale],
      ...(alternateLocale.length > 0 ? { alternateLocale } : {}),
      authors: [DATA.name],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          ...(ogImage.endsWith(".png") ? { type: "image/png" } : {}),
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      creator: "@0xkkdemian",
      images: [ogImage],
    },
    category: category || "Technology",
  };
}

export async function renderPage(locale: Locale, slug: string) {
  const t = getTranslator(locale);
  const href = (url: string) => localizeHref(url, locale);
  const post = await getPost(slug);


  if (!post) {
    notFound();
  }

  // Related posts and topics are precomputed by the content compiler.
  const relatedPosts = getLocalizedPosts(getRelatedPosts(post.slug), locale);
  const relatedTopicSlugs = getRelatedTopicSlugs(post.slug);
  const relatedTopics = relatedTopicSlugs
    .map((topicSlug) => TOPICS.find((t) => t.slug === topicSlug))
    .filter((t): t is (typeof TOPICS)[number] => Boolean(t))
    .map((topic) => localizedTopic(topic, locale));

  const ogImage = resolveOgImageUrl(post.metadata.image);
  const publishedAtIso = toIsoOrNow(post.metadata.publishedAt);
  const language = post.metadata.language ?? "en";
  const translations = post.metadata.translations ?? { [language]: post.slug };
  const canonicalUrl = `${DATA.url}${articleHref(post.slug, language)}`;
  const wordCount = countArticleWords(post.source);
  const dynamicKeywords = [
    ...(post.metadata.category ? [categoryLabel(post.metadata.category, locale)] : []),
    ...relatedTopics.map((topic) => topic.name),
    ...(relatedTopics.length === 0 ? ["Crypto Research", "Market Structure"] : []),
  ].filter((value, index, array) => array.findIndex((item) => item.toLowerCase() === value.toLowerCase()) === index);
  const workTranslation = (Object.entries(translations) as Array<[Locale, string]>)
    .filter(([lang]) => lang !== language)
    .map(([lang, targetSlug]) => ({
      "@type": "BlogPosting",
      inLanguage: lang,
      url: `${DATA.url}${articleHref(targetSlug, lang)}`,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonicalUrl}#article`,
    headline: post.metadata.title,
    description: post.metadata.summary || post.metadata.title,
    image: ogImage,
    datePublished: publishedAtIso,
    dateModified: publishedAtIso,
    wordCount,
    author: {
      "@type": "Person",
      "@id": `${DATA.url}/#person`,
      name: DATA.name,
      url: DATA.url,
      jobTitle: "Web3 Product Engineer & Crypto Researcher",
      image: `${DATA.url}${DATA.avatarUrl}`,
      sameAs: [
        "https://github.com/chuhemiao",
        "https://x.com/0xkkdemian",
        "https://www.youtube.com/@kkdemian",
        "https://t.me/kkdemian2050",
      ],
    },
    publisher: {
      "@type": "Person",
      "@id": `${DATA.url}/#person`,
      name: DATA.name,
      url: DATA.url,
      image: `${DATA.url}${DATA.avatarUrl}`,
    },
    isPartOf: {
      "@type": "Blog",
      "@id": `${DATA.url}/${locale}/blog#blog`,
      name: `${DATA.name} ${t("Blog", "博客", "ブログ")}`,
      url: `${DATA.url}/${locale}/blog`,
    },
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    keywords: dynamicKeywords,
    ...(relatedTopics.length > 0
      ? {
          about: relatedTopics.map((topic) => ({
            "@type": "Thing",
            name: topic.name,
            url: `${DATA.url}${href(`/topics/${topic.slug}`)}`,
          })),
        }
      : {}),
    ...(workTranslation.length > 0 ? { workTranslation } : {}),
    articleSection: post.metadata.category || "Technology",
    inLanguage: language,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t("Home", "首页", "ホーム"),
        item: `${DATA.url}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t("Blog", "博客", "ブログ"),
        item: `${DATA.url}/${locale}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.metadata.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <main
        id="blog"
        className="mx-auto w-full max-w-6xl px-4 pb-dock-safe pt-6 sm:px-6 sm:pb-dock-safe-lg sm:pt-10 lg:px-8"
      >
        <div className="xl:grid xl:grid-cols-[220px_minmax(0,1fr)] xl:gap-12">
          <TableOfContents
            toc={post.toc}
            className="hidden xl:block xl:sticky xl:top-24 xl:max-h-[calc(100vh-6rem)] xl:self-start xl:overflow-y-auto"
          />
          <div className="min-w-0 xl:max-w-3xl">
            <script
              type="application/ld+json"
              suppressHydrationWarning
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd),
              }}
            />
            <script
              type="application/ld+json"
              suppressHydrationWarning
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(breadcrumbJsonLd),
              }}
            />
            <nav
              aria-label={t("Breadcrumb", "面包屑", "パンくず")}
              className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-subtle"
            >
              <Link href={href("/")} className="transition-colors hover:text-foreground">
                {t("Home", "首页", "ホーム")}
              </Link>
              <span aria-hidden="true">/</span>
              <Link href={href("/blog")} className="transition-colors hover:text-foreground">
                {t("Blog", "博客", "ブログ")}
              </Link>
              {post.metadata.category && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link
                    href={href(`/blog?category=${post.metadata.category}`)}
                    className="transition-colors hover:text-foreground"
                  >
                    {categoryLabel(post.metadata.category, locale)}
                  </Link>
                </>
              )}
            </nav>
            <h1 className="mb-4 max-w-[760px] text-[27px] font-semibold leading-[1.22] tracking-[-0.028em] sm:text-[38px]">
              {post.metadata.title}
            </h1>
            {post.metadata.summary && (
              <p className="mb-6 max-w-[760px] font-serif text-[17px] leading-[1.75] text-muted-foreground sm:text-[18px]">
                {post.metadata.summary}
              </p>
            )}
            <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border pb-5 font-mono text-[12px] tracking-[0.04em] text-subtle">
              <Suspense fallback={<span className="h-5" />}>
                <time dateTime={publishedAtIso} className="tnum">
                  {formatLocaleDate(post.metadata.publishedAt, locale)}
                </time>
              </Suspense>
              {post.metadata.category && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase">{categoryLabel(post.metadata.category, locale)}</span>
                </>
              )}
            </div>
            {LOCALES.some((target) => !translations[target]) && (
              <p className="mb-8 text-xs text-muted-foreground">
                {t('Use the language menu at the top to open an available translation. Languages without a translation open the article list.', '通过顶部语言菜单打开已有译文；尚无译文的语言会打开文章列表。', 'ページ上部の言語メニューから利用可能な翻訳を開けます。翻訳のない言語は記事一覧を開きます。')}
              </p>
            )}
            <article
              lang={language}
              className="article-prose prose max-w-none break-words dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: post.source }}
            ></article>

            <LibraryArticleReading translationKey={post.metadata.translationKey} locale={locale} />

            {/* Related Topics */}
            {relatedTopics.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-2">
                <span className="text-xs font-medium text-muted-foreground self-center">{t("Related topics:", "相关主题：", "関連トピック：")}</span>
                {relatedTopics.map((t) => (
                  <Link
                    key={t.slug}
                    href={href(`/topics/${t.slug}`)}
                    className="inline-flex items-center gap-1 rounded-sm border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-border-strong"
                  >
                    {t.emoji} {t.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Subscribe CTA */}
            <div className="mt-10 rounded border border-border bg-surface p-6">
              <div className="flex items-center gap-2 mb-3">
                <RssIcon className="size-4 text-muted-foreground" />
                <span className="text-sm font-semibold text-foreground">{t("Stay updated", "订阅更新", "最新情報を受け取る")}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-6 mb-4">
                {t("Get weekly research updates, market signals, and listing intelligence — follow along on Telegram or X.", "在 Telegram 或 X 关注每周研究、市场信号与上币动态。", "Telegram や X で毎週のリサーチ、市場シグナル、上場情報をチェック。")}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={DATA.contact.social.TelegramChannel.url}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-all hover:border-border-strong"
                >
                  <DATA.contact.social.TelegramChannel.icon className="size-3.5" />
                  {t("Follow on Telegram", "关注 Telegram", "Telegram でフォロー")}
                </Link>
                <Link
                  href={DATA.contact.social.X.url}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:border-border-strong hover:text-foreground"
                >
                  <DATA.contact.social.X.icon className="size-3.5" />
                  {t("Follow on X", "关注 X", "X でフォロー")}
                </Link>
              </div>
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="mt-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-foreground">{t("More in", "更多文章：", "関連記事：")} {categoryLabel(post.metadata.category ?? "research", locale)}</span>
                  <Link
                    href={href(`/blog?category=${post.metadata.category}`)}
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                  >
                    {t("See all", "查看全部", "すべて見る")} <ArrowRightIcon className="size-3" />
                  </Link>
                </div>
                <div className="space-y-3">
                  {relatedPosts.map((p) => (
                    <Link
                      key={p.slug}
                      href={getPostHref(p, locale)}
                      className="group flex items-start justify-between gap-3 rounded border border-border bg-surface px-4 py-3.5 transition-all hover:border-border-strong"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-foreground">{p.metadata.title}</div>
                        {p.metadata.summary && (
                          <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{p.metadata.summary}</p>
                        )}
                        <div className="mt-1.5 text-[10px] text-muted-foreground">
                          {formatLocaleDate(p.metadata.publishedAt, locale)}
                        </div>
                      </div>
                      <ArrowUpRightIcon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-transform" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Mermaid />
      <ScrollToTop />
    </>
  );
}
