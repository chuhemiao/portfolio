/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: {
    unoptimized: true,
  },
  outputFileTracingExcludes: {
    '*': [
      './content/**',
      './data/**',
      './src/**',
      './out/**',
      './docs/**',
      './scripts/**',
      './public/assets/**',
      './public/article/**',
      './public/images/**',
      './public/thoughts/**',
      './public/research-logos/**',
      './public/sitemaps/**',
      './public/fonts/**',
      './public/data/**',
      './public/*.png',
      './public/*.jpg',
      './public/*.xml',
      './public/*.txt',
      './.generated/posts/**',
      './.generated/cache-manifest.json',
      './.generated/bstocks-study.json',
      './.generated/dark-mode-preview/**',
      './.git/**',
    ],
  },
  outputFileTracingIncludes: {
    '/[locale]/blog/[slug]': [
      './.generated/content-pack.zst',
      './.generated/content-pack.idx.json',
      './.generated/blog-index.json',
      './.generated/relations.json',
      './.generated/topic-index.json',
      './.generated/category-index.json',
      './.generated/article-shells.json',
      './.generated/article-library-reading.json',
    ],
    '/blog/[slug]': [
      './.generated/legacy-redirects.json.gz',
    ],
  },
  experimental: {
    staticGenerationMaxConcurrency: 4,
    staticGenerationMinPagesPerWorker: 50,
  },
};

export default nextConfig;
