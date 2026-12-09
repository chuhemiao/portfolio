export type ArticleShell = {
  cssLinks: string;
  fontPreloads: string;
  bodyClass: string;
  headerHtml: string;
  footerHtml: string;
};

function decorateHeaderHtml(rawHeader: string): string {
  let header = rawHeader;
  header = header.replace(/<select\b(?![^>]*data-article-lang)/, '<select data-article-lang="1"');
  header = header.replace(
    /<button\b(?![^>]*data-article-theme-toggle)([^>]*aria-label="[^"]*(?:theme|主题|テーマ)[^"]*")/i,
    '<button data-article-theme-toggle="1"$1'
  );
  return header.replace(/<!--\$[!?/]?-->/g, '');
}

function stripReactMarkers(html: string): string {
  return html.replace(/<!--\$[!?/]?-->/g, '');
}

export function extractShellFromHtml(html: string): ArticleShell | null {
  const cssMatches = html.match(/<link\b[^>]*rel="stylesheet"[^>]*>/gi) ?? [];
  const fontMatches = html.match(/<link\b[^>]*rel="preload"[^>]*as="font"[^>]*>/gi) ?? [];
  const bodyMatch = html.match(/<body\b[^>]*class="([^"]*)"/i);
  const headerMatch = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/i);
  const footerMatch = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/i);

  if (!headerMatch || !footerMatch || cssMatches.length === 0) {
    return null;
  }

  return {
    cssLinks: cssMatches.join('\n'),
    fontPreloads: fontMatches.join('\n'),
    bodyClass: bodyMatch?.[1] ?? 'min-h-screen bg-background font-sans antialiased overflow-x-hidden',
    headerHtml: decorateHeaderHtml(headerMatch[0]),
    footerHtml: stripReactMarkers(footerMatch[0]),
  };
}
