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

/** 날짜를 한국 시간 기준 YYYY.MM.DD 로 표시 */
export const fmtDate = (d: Date | string) => {
  const x = typeof d === 'string' ? new Date(d) : d;
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(x).map((t) => [t.type, t.value]));
  return `${p.year}.${p.month}.${p.day}`;
};

/** 기사 대표 이미지: 직접 올린 사진 > 유튜브 썸네일 > 없음 */
export const coverOf = (data: { thumbnail?: string; youtube?: string }) => {
  if (data.thumbnail) return data.thumbnail.startsWith('http') ? data.thumbnail : u(data.thumbnail);
  if (data.youtube) return ytThumb(data.youtube);
  return '';
};
