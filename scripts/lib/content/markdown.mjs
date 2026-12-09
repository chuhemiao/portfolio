import fs from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

function rehypeMermaid() {
  return (tree) => {
    function walk(node) {
      if (node.children) {
        for (const child of node.children) {
          if (
            child.type === 'element' &&
            child.tagName === 'pre' &&
            child.children?.length === 1 &&
            child.children[0].tagName === 'code'
          ) {
            const code = child.children[0];
            const className = code.properties?.className || [];
            if (className.includes('language-mermaid')) {
              const text = code.children[0]?.value || '';
              child.properties = { className: ['mermaid'] };
              child.children = [{ type: 'text', value: text }];
            }
          }
          walk(child);
        }
      }
    }
    walk(tree);
  };
}

function loadLightImages() {
  try {
    const file = path.resolve(import.meta.dirname, '../../../src/data/article-image-tone.json');
    return new Set(JSON.parse(readFileSync(file, 'utf8')).light ?? []);
  } catch {
    return new Set();
  }
}

const LIGHT_IMAGES = loadLightImages();

function rehypeImageTone() {
  return (tree) => {
    function walk(node) {
      if (node.type === 'element' && node.tagName === 'img') {
        const src = String(node.properties?.src ?? '').split('?')[0];
        if (LIGHT_IMAGES.has(src)) {
          node.properties = { ...node.properties, 'data-tone': 'light' };
        }
      }
      for (const child of node.children ?? []) walk(child);
    }
    walk(tree);
  };
}

function generateId(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}_\s-]/gu, '')
    .replace(/\s+/g, '-');
}

function headingText(node) {
  if (node.type === 'html') return '';
  if (node.type === 'text' || node.type === 'inlineCode') return node.value;
  if (node.type === 'image') return node.alt ?? '';
  if (node.type === 'element' && node.tagName === 'img') return node.properties?.alt ?? '';
  return (node.children ?? []).map(headingText).join('');
}

function headingIds() {
  const used = new Set();
  return (text) => {
    const base = generateId(text) || 'section';
    let id = base;
    let suffix = 0;
    while (used.has(id)) id = `${base}-${++suffix}`;
    used.add(id);
    return id;
  };
}

function rehypeHeadingIds() {
  return (tree, file) => {
    const nextId = headingIds();
    const toc = [];
    function walk(node) {
      if (node.type === 'element' && /^h[1-6]$/.test(node.tagName)) {
        const text = headingText(node);
        const id = node.properties?.id || nextId(text);
        if (!node.properties?.id) {
          node.properties = { ...node.properties, id };
        }
        toc.push({ id: String(id), text, level: Number(node.tagName[1]) });
      }
      for (const child of node.children ?? []) walk(child);
    }
    walk(tree);
    file.data.toc = toc;
  };
}

const FENCED_CODE_RE = /(?:^|\n)[ \t]*(?:```|~~~)/;

let plainProcessor = null;
let codeProcessor = null;

function getPlainProcessor() {
  if (!plainProcessor) {
    plainProcessor = unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeHeadingIds)
      .use(rehypeMermaid)
      .use(rehypeImageTone)
      .use(rehypeStringify)
      .freeze();
  }
  return plainProcessor;
}

function getCodeProcessor() {
  if (!codeProcessor) {
    codeProcessor = unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeHeadingIds)
      .use(rehypeMermaid)
      .use(rehypeImageTone)
      .use(rehypePrettyCode, {
        theme: {
          light: 'min-light',
          dark: 'min-dark'
        },
        keepBackground: false
      })
      .use(rehypeStringify)
      .freeze();
  }
  return codeProcessor;
}

export function countHtmlWords(html) {
  const text = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ');
  const cjk = (text.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g) ?? []).length;
  const latin = (text.replace(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g, ' ').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []).length;
  return cjk + latin;
}

export async function compileMarkdown(markdown) {
  const processor = FENCED_CODE_RE.test(markdown) ? getCodeProcessor() : getPlainProcessor();
  const file = await processor.process(markdown);
  const html = file.toString();
  const toc = Array.isArray(file.data?.toc) ? file.data.toc : [];
  const wordCount = countHtmlWords(html);
  const hasMermaid = html.includes('class="mermaid"');
  return { html, toc, wordCount, hasMermaid };
}

export async function markdownToHTML(markdown) {
  const { html } = await compileMarkdown(markdown);
  return html;
}

export function extractToc(markdown) {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown);
  const toc = [];
  const nextId = headingIds();
  function walk(node) {
    if (node.type === 'heading') {
      const text = headingText(node);
      toc.push({ id: nextId(text), text, level: node.depth });
    }
    for (const child of node.children ?? []) walk(child);
  }
  walk(tree);
  return toc;
}

export async function compilePostFile(filePath) {
  const source = await fs.readFile(filePath, 'utf8');
  const { content: rawContent, data } = matter(source);
  const { html, toc, wordCount, hasMermaid } = await compileMarkdown(rawContent);
  return { html, toc, wordCount, hasMermaid, data };
}
