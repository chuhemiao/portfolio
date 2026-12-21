import test from 'node:test';
import assert from 'node:assert/strict';
import { parseEpisodes } from './podcast-feed.ts';

const item = (guid, day, src = 'https://audio.example/'+guid) =>
  `<item><guid>${guid}</guid><title>KK &amp; AI</title><pubDate>2026-12-${day}T00:00:00Z</pubDate>
  <description><![CDATA[<p>AI &amp; KK</p><br/>00:00 章节]]></description><itunes:duration>00:15:00</itunes:duration>
  <enclosure type="audio/mpeg" url="${src}"/></item>`;
test('Only released feeds, unique GUIDs and audio, sorted newest first', () => {
  const rows = parseEpisodes('<rss><channel><email>private</email>'+item('a',20)+item('a',20,'https://audio.example/dup')+
    item('b',21)+item('c',22)+item('d',21,'https://audio.example/b')+item('e',21,'javascript:bad')+'</channel></rss>', Date.parse('2026-12-21T12:00:00Z'));
  assert.deepEqual(rows.map(e => e.guid), ['b','a']);
  assert.equal(rows[0].notes, 'AI & KK\n\n00:00 章节');
  assert.equal(rows[0].title, 'KK & AI');
  assert.ok(!JSON.stringify(rows).includes('private'));
});
test('Do not return a partial feed for malformed XML or DTD', () => {
  assert.throws(() => parseEpisodes('<rss>'));
  assert.throws(() => parseEpisodes('<!DOCTYPE rss><rss/>'));
});
