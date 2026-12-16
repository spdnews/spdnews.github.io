import cache from '../data/videos-cache.json';

export type Video = { id: string; title: string; published: string; description: string; views: number; isShort: boolean };
export const videos: Video[] = (cache as { videos: Video[] }).videos;

/** 사이트 기본 경로(base)를 붙인 링크를 만듭니다. */
export const u = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
};

export const ytThumb = (id: string, q: 'hq' | 'maxres' | 'mq' = 'hq') =>
  `https://i.ytimg.com/vi/${id}/${q === 'maxres' ? 'maxresdefault' : q === 'mq' ? 'mqdefault' : 'hqdefault'}.jpg`;

export const fmtDate = (d: Date | string) => {
  const x = typeof d === 'string' ? new Date(d) : d;
  return `${x.getFullYear()}.${String(x.getMonth() + 1).padStart(2, '0')}.${String(x.getDate()).padStart(2, '0')}`;
};

/** 기사 대표 이미지: 직접 올린 사진 > 유튜브 썸네일 > 없음 */
export const coverOf = (data: { thumbnail?: string; youtube?: string }) => {
  if (data.thumbnail) return data.thumbnail.startsWith('http') ? data.thumbnail : u(data.thumbnail);
  if (data.youtube) return ytThumb(data.youtube);
  return '';
};
