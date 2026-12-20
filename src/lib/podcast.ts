export const feed = 'https://anchor.fm/s/11ba7d19c/podcast/rss';
export const platforms = [
  ['Spotify', 'https://open.spotify.com/show/3k18ND3eG0NbnwLaDFrsR4'],
  ['Apple Podcasts', 'https://podcasts.apple.com/us/podcast/kkdemian/id6849752233'],
  ['小宇宙', 'https://www.xiaoyuzhoufm.com/podcast/607e6146059ef14641f8502d'],
  ['Pocket Casts', 'https://pca.st/fjpvz22a'],
  ['Podcast Addict', 'https://podcastaddict.com/podcast/kkdemian/7450702'],
  ['RSS', feed],
];

export type Episode = {
  guid: string;
  title: string;
  published: string;
  audio: string;
  duration: string;
  notes: string;
};
