import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import site from '../data/site.json';

// 네이버 서치어드바이저·구글 등에 등록하는 RSS 피드입니다.
export async function GET(context) {
  const news = (await getCollection('news', (e) => !e.data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: site.name,
    description: site.description,
    site: context.site + base.replace(/^\//, ''),
    items: news.map((e) => ({
      title: e.data.title,
      pubDate: e.data.date,
      description: e.data.summary,
      author: e.data.author,
      categories: [e.data.category],
      link: `${base}/news/${e.id}/`,
    })),
    customData: '<language>ko-kr</language>',
  });
}
