import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

import {
  BSTOCKS_VIDEOS,
  formatEpisodeCode,
  getBstocksVideoStats,
  getTickerVideoSummary,
  getVideosForGroup,
  getVideosForInstrument,
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
} from './bstocks-videos.ts';
import { INSTRUMENT_GROUPS, groupForTicker } from './instrument-groups.ts';
import { getInstrument, getInstruments } from './instruments.ts';
import { extractYoutubeId, validateCatalog } from '../../scripts/sync-bstocks-videos.mjs';

const VALID_TICKERS = new Set(getInstruments('bstocks').map((instrument) => instrument.ticker));
const VALID_GROUPS = new Set(INSTRUMENT_GROUPS.map((group) => group.slug));

test('every bStocks video passes catalog schema and references real tickers/groups', () => {
  assert.ok(BSTOCKS_VIDEOS.length >= 40, `expected >=40 videos, got ${BSTOCKS_VIDEOS.length}`);
  assert.deepEqual(validateCatalog(BSTOCKS_VIDEOS, VALID_TICKERS), []);

  for (const video of BSTOCKS_VIDEOS) {
    for (const ticker of video.tickers) {
      assert.ok(getInstrument('bstocks', ticker), `${video.id} references unknown ticker ${ticker}`);
    }
    for (const groupSlug of video.groupSlugs ?? []) {
      assert.ok(VALID_GROUPS.has(groupSlug), `${video.id} references unknown group ${groupSlug}`);
    }
    assert.notEqual(video.title[0], video.title[1], `${video.id} zh title matches English`);
    assert.notEqual(video.title[0], video.title[2], `${video.id} ja title matches English`);
    assert.ok(!video.title[0].startsWith('[TODO:'), `${video.id} has untranslated EN title`);
    assert.ok(!video.title[2].startsWith('[TODO:'), `${video.id} has untranslated JA title`);
  }
});

test('SPCXB and core single-stock tickers resolve directly to their verified YouTube videos', () => {
  const spcxb = getVideosForInstrument('bstocks', 'SPCXB', groupForTicker('SPCXB')?.slug);
  assert.equal(spcxb.direct.length, 1);
  assert.equal(spcxb.direct[0].id, 'bstocks-ep02');
  assert.equal(spcxb.direct[0].youtubeId, '_JA6LAzvUbU');

  const nvdab = getVideosForInstrument('bstocks', 'NVDAB', groupForTicker('NVDAB')?.slug);
  assert.ok(nvdab.direct.length >= 3, 'NVDAB should include EP03, EP30, and AI EP08');
  assert.ok(nvdab.group.some((video) => video.id === 'bstocks-ep08'));

  const crwvb = getVideosForInstrument('bstocks', 'CRWVB', groupForTicker('CRWVB')?.slug);
  assert.ok(crwvb.direct.some((video) => video.id === 'bstocks-ep40'));
  assert.ok(crwvb.group.some((video) => video.id === 'bstocks-ep12'));

  assert.equal(getVideosForInstrument('xstocks', 'SPCXB').all.length, 0);
  assert.equal(getTickerVideoSummary('xstocks', 'SPCXB'), undefined);
});

test('video summaries, URL helpers and stats are consistent', () => {
  const spcxbSummary = getTickerVideoSummary('bstocks', 'SPCXB', groupForTicker('SPCXB')?.slug);
  assert.deepEqual(spcxbSummary, {
    directCount: 1,
    groupCount: 0,
    totalCount: 1,
    primaryYoutubeId: '_JA6LAzvUbU',
  });

  const aaoibSummary = getTickerVideoSummary('bstocks', 'AAOIB', groupForTicker('AAOIB')?.slug);
  assert.equal(aaoibSummary?.directCount, 0);
  assert.equal(aaoibSummary?.groupCount, 1);

  assert.equal(youtubeWatchUrl('_JA6LAzvUbU'), 'https://www.youtube.com/watch?v=_JA6LAzvUbU');
  assert.equal(youtubeEmbedUrl('_JA6LAzvUbU'), 'https://www.youtube-nocookie.com/embed/_JA6LAzvUbU?autoplay=1&rel=0');
  assert.equal(youtubeThumbnailUrl('_JA6LAzvUbU'), 'https://i.ytimg.com/vi/_JA6LAzvUbU/hqdefault.jpg');
  assert.equal(formatEpisodeCode({ series: 'bstocks', episode: 2 }), 'EP02');
  assert.equal(formatEpisodeCode({ series: 'ai-series', episode: 8 }), 'AI EP08');

  assert.ok(getVideosForGroup('optics-and-interconnect').some((video) => video.id === 'bstocks-ep11'));

  const stats = getBstocksVideoStats();
  assert.equal(stats.totalVideos, BSTOCKS_VIDEOS.length);
  assert.ok(stats.directTickerCount >= 18);
  assert.ok(stats.coveredGroupCount >= 14);
});

test('sync helper extracts YouTube IDs across URL formats', () => {
  assert.equal(extractYoutubeId('_JA6LAzvUbU'), '_JA6LAzvUbU');
  assert.equal(extractYoutubeId('https://www.youtube.com/watch?v=_JA6LAzvUbU&t=30'), '_JA6LAzvUbU');
  assert.equal(extractYoutubeId('https://youtu.be/_JA6LAzvUbU'), '_JA6LAzvUbU');
  assert.equal(extractYoutubeId('https://www.youtube-nocookie.com/embed/_JA6LAzvUbU'), '_JA6LAzvUbU');
  assert.equal(extractYoutubeId('https://example.com/watch?v=_JA6LAzvUbU'), null);
  assert.equal(extractYoutubeId('too-short'), null);
});

test('stocks pages wire YouTube embeds and video filters', () => {
  const read = (rel) => fs.readFileSync(new URL(rel, import.meta.url), 'utf8');
  assert.match(read('../components/stocks/instrument-view.tsx'), /YouTubeVideoCard/);
  assert.match(read('../components/stocks/instrument-view.tsx'), /id='videos'/);
  assert.match(read('../components/stocks/instrument-table.tsx'), /getTickerVideoSummary/);
  assert.match(read('../components/stocks/issuer-view.tsx'), /BstocksVideosSection/);
  assert.match(read('../app/(legacy)/stocks/page.tsx'), /\/stocks\/bstocks#videos/);
});
