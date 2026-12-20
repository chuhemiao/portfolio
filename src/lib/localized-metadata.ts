import type { Metadata } from 'next';
import { feed } from '@/lib/podcast';
import { DATA } from '@/data/resume';
import { getTranslator, LOCALES, localizeHref, OG_LOCALES, type Locale } from '@/lib/i18n';

const PAGE_COPY: Record<string, { title: [string, string, string]; description: [string, string, string] }> = {
  '/': {
    title: ['Crypto Research Hub', '加密研究中心', '暗号資産リサーチハブ'],
    description: [
      'Crypto research, market structure, and thesis discovery across DeFi, exchanges, stablecoins, tokenized equities, and AI.',
      '覆盖 DeFi、交易所、稳定币、链上美股、公链与 AI 的加密资产深度研究、市场结构分析与投资逻辑数据库。',
      'DeFi、取引所、ステーブルコイン、トークン化米国株、L1/L2、AI を横断する暗号資産リサーチと市場構造分析ハブ。',
    ],
  },
  '/podcast': {
    title: ['Podcast', '播客', 'ポッドキャスト'],
    description: ['Listen to KK on AI companies, tokenized US stocks and crypto markets in Mandarin.', '收听 KK 的中文播客，了解 AI 公司、链上美股和加密市场。', 'AI 企業、トークン化米国株、暗号資産市場を語る KK の中国語ポッドキャスト。'],
  },
  '/blog': {
    title: ['Blog', '博客', 'ブログ'],
    description: [
      'Deep-dive research, essays, and market observations on crypto, DeFi, tokenized equities, AI, and macro market structure.',
      '关于加密资产、DeFi、链上美股、AI 与宏观市场结构的深度研究、长文分析与市场观察。',
      '暗号資産、DeFi、トークン化米国株、AI、マクロ市場構造に関するリサーチ記事・考察・市場観察のアーカイブ。',
    ],
  },
  '/research': {
    title: ['Research Map', '研究地图', 'リサーチマップ'],
    description: ['Explore crypto project research by sector, type, and investment thesis.', '按赛道、类型和投资逻辑浏览 2,800+ 加密项目研究报告。', '分野、種類、投資仮説から 2,800 以上の暗号資産プロジェクトリサーチを検索。'],
  },
  '/topics': {
    title: ['Topics', '研究主题', 'トピック'],
    description: ['Explore research themes across DeFi, blockchains, AI, and market structure.', '按叙事与赛道探索稳定币、永续合约、交易所、公链、AI 与市场结构等核心研究主题。', 'ステーブルコイン、無期限 DEX、取引所、L1/L2、AI、市場構造など 12 の主要リサーチテーマを閲覧。'],
  },
  '/library': {
    title: ['Library', '资料库', 'ライブラリ'],
    description: ['An editorial reading list of specifications, papers, books, articles, and videos with source links and reading notes.', '精选规范、论文、书籍、文章与视频，保留原始来源和编辑阅读说明。', '仕様、論文、書籍、記事、動画を原典リンクと編集者の読書メモから探すライブラリ。'],
  },
  '/stocks': {
    title: ['Tokenized Equities', '链上美股', 'オンチェーン米国株'],
    description: ['Tokenized US equities by issuer: legal wrapper, custody, proof of reserve, redemption terms and real order-book depth.', '按发行方拆解链上美股：法律包装、托管与储备证明、赎回条款与真实订单簿深度。', '発行体別のトークン化米国株：法的ラッパー、保管と準備金証明、償還条件、実際の板の厚み。'],
  },
  '/thoughts': {
    title: ['Thoughts', '随想', '考察'],
    description: ['Market notes and observations from kkdemian’s Telegram channel.', '来自 kkdemian Telegram 频道的市场随记与观察。', 'kkdemian の Telegram チャンネルからの市場メモと観察。'],
  },
  '/watch': {
    title: ['Listing Watch', '上币监测', '上場ウォッチ'],
    description: ['Track exchange listings and crypto market opportunities across Binance, OKX, Bybit, Bitget, Coinbase, Upbit, and Hyperliquid.', '跟踪 Binance、OKX、Bybit、Bitget、Coinbase、Upbit 与 Hyperliquid 的交易所上币动态与市场信号。', 'Binance、OKX、Bybit、Bitget、Coinbase、Upbit、Hyperliquid の上場動向と市場シグナルを追跡。'],
  },
  '/pulse': {
    title: ['Market Pulse', '市场脉搏', 'マーケットパルス'],
    description: ['Web3 market intelligence, trends, signals, and weekly research snapshots.', 'Web3 市场情报、叙事热度、趋势信号与每周研究快照。', 'Web3 の市場情報、トレンド、シグナル、週次リサーチのスナップショット。'],
  },
  '/fear': {
    title: ['Fear & Greed', '恐惧与贪婪', '恐怖と強欲'],
    description: ['Monitor Bitcoin and crypto market sentiment, valuation metrics, and market regimes.', '监测比特币与加密市场情绪、估值指标、链上活动及市场周期状态。', 'ビットコインと暗号資産の市場心理、バリュエーション、オンチェーン指標、相場局面を監視。'],
  },
  '/oscillator': {
    title: ['Altcoin Oscillator', '山寨币振荡指标', 'アルトコイン・オシレーター'],
    description: ['Monitor altcoin strength, market breadth, and ALT/BTC cycle signals.', '基于 ALT/BTC 震荡指标监测山寨币强弱、Top 500 市场广度与周期信号。', 'ALT/BTC 指標に基づくアルトコインの強さ、市場の広がり、サイクルシグナルを監視。'],
  },
  '/fund': {
    title: ['Capital Map', '资金地图', '資金マップ'],
    description: ['Explore capital allocation and conviction across crypto assets, DeFi, infrastructure, and equities.', '查看跨加密资产、公链、稳定币卡、DeFi 基础设施与美股的资本配置与投资判断。', '暗号資産、L1、ステーブルコインカード、DeFi インフラ、米国株の資本配分と判断を確認。'],
  },
  '/stack': {
    title: ['Stack', '工具栈', 'ツールスタック'],
    description: ['Tools, books, data sources, crypto cards, and AI workflows for building and research.', '用于 Web3 开发与加密研究的工具、推荐书籍、数据源、加密卡与 AI 工作流。', 'Web3 開発とリサーチに使うツール、書籍、データソース、暗号資産カード、AI ワークフロー。'],
  },
};

type PageCopy = { title: [string, string, string]; description: [string, string, string] };

const DEFAULT_OG_IMAGE = `${DATA.url}/og.png`;

function withBrandTitle(title: string) {
  return title.includes(DATA.name) ? title : `${title} | ${DATA.name}`;
}

export function localizedLayoutMetadata(locale: Locale, base: Metadata = {}): Metadata {
  const page = build('/', locale, PAGE_COPY['/'], base);
  const homeTitle = getTranslator(locale)(...PAGE_COPY['/'].title);
  return {
    ...page,
    title: {
      default: withBrandTitle(homeTitle),
      template: `%s | ${DATA.name}`,
    },
  };
}

export function localizedPageMetadata(route: string, locale: Locale, base: Metadata = {}): Metadata {
  return build(route, locale, PAGE_COPY[route] ?? PAGE_COPY['/topics'], base);
}

/**
 * For routes whose copy cannot live in PAGE_COPY because there is one per
 * issuer or per instrument. Canonical and alternates still come from the route,
 * so localizeHref has to recognise it.
 */
export function localizedDynamicMetadata(route: string, locale: Locale, copy: PageCopy, base: Metadata = {}): Metadata {
  return build(route, locale, copy, base);
}

function build(route: string, locale: Locale, copy: PageCopy, base: Metadata): Metadata {
  const t = getTranslator(locale);
  const title = t(...copy.title);
  const socialTitle = route === '/' ? `${DATA.name} — ${title}` : withBrandTitle(title);
  const description = t(...copy.description);
  const url = `${DATA.url}${localizeHref(route, locale)}`;
  return {
    ...base,
    title: route === '/' ? { absolute: socialTitle } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LOCALES.map((language) => [language, `${DATA.url}${localizeHref(route, language)}`])),
        'x-default': `${DATA.url}${localizeHref(route, 'en')}`,
      },
      types: { 'application/rss+xml': route === '/podcast' ? feed : `${DATA.url}/rss-${locale}.xml` },
    },
    openGraph: {
      type: 'website',
      title: socialTitle,
      description,
      url,
      siteName: DATA.name,
      locale: OG_LOCALES[locale],
      alternateLocale: LOCALES.filter((language) => language !== locale).map((language) => OG_LOCALES[language]),
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, type: 'image/png', alt: socialTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      creator: '@0xkkdemian',
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
