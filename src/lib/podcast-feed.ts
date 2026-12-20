import { SaxesParser } from 'saxes';
import { decodeHTML } from 'entities';
import type { Episode } from './podcast';

export function parseEpisodes(xml: string, now = Date.now()) {
  const episodes: Episode[] = [];
  const seen = new Set<string>();
  const parser = new SaxesParser();
  const stack: string[] = [];
  let fields: Record<string,string> | undefined;
  let text = '';
  parser.on('doctype', () => { throw new Error('Unexpected DTD'); });
  parser.on('opentag', tag => {
    stack.push(tag.name);
    if (stack.join('/') === 'rss/channel/item') fields = Object.create(null);
    if (fields && stack.length === 4) {
      text = '';
      if (tag.name === 'enclosure' && tag.attributes.type?.startsWith('audio/')) {
        fields.audio = tag.attributes.url;
      }
    }
  });
  parser.on('text', value => { if (fields) text += value; });
  parser.on('cdata', value => { if (fields) text += value; });
  parser.on('closetag', tag => {
    if (fields && stack.length === 4) fields[tag.name] = text.trim();
    stack.pop();
    if (!fields || stack.length !== 2 || tag.name !== 'item') return;
    const { guid, title, audio, pubDate, description = '', 'itunes:duration': duration = '' } = fields;
    fields = undefined;
    const time = Date.parse(pubDate);
    if (!guid || !title || !audio || !Number.isFinite(time) || time > now ||
        !URL.canParse(audio) || new URL(audio).protocol !== 'https:' ||
        seen.has(guid) || seen.has(audio)) return;
    seen.add(guid);
    seen.add(audio);
    const notes = decodeHTML(description.replace(/<br\s*\/?>|<\/p>/gi, '\n').replace(/<[^>]*>/g, ''))
      .replace(/\n{3,}/g, '\n\n').trim();
    episodes.push({ guid, title, audio, published: new Date(time).toISOString(), duration, notes });
  });
  parser.write(xml).close();
  return episodes.sort((a,b) => b.published.localeCompare(a.published));
}
