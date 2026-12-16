// 검색엔진 수집 규칙 (네이버 Yeti, 구글 Googlebot 모두 허용)
export function GET({ site }) {
  const base = new URL(import.meta.env.BASE_URL, site).href.replace(/\/$/, '');
  return new Response(
`User-agent: *
Allow: /
Disallow: /admin/

User-agent: Yeti
Allow: /

Sitemap: ${base}/sitemap-index.xml
Sitemap: ${base}/news-sitemap.xml
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
