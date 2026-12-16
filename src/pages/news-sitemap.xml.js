// 구글 뉴스용 사이트맵 (최근 2일 기사)
import { getCollection } from 'astro:content';
import site from '../data/site.json';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET(ctx) {
  const base = new URL(import.meta.env.BASE_URL, ctx.site).href.replace(/\/$/, '');
  const since = Date.now() - 2 * 86400000;
  const items = (await getCollection('news', (e) => !e.data.draft))
    .filter((e) => e.data.date.valueOf() >= since)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const body = items.map((e) => `  <url>
    <loc>${base}/news/${e.id}/</loc>
    <news:news>
      <news:publication><news:name>${esc(site.name)}</news:name><news:language>ko</news:language></news:publication>
      <news:publication_date>${e.data.date.toISOString()}</news:publication_date>
      <news:title>${esc(e.data.title)}</news:title>
    </news:news>
  </url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${body}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
