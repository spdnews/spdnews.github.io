// 자동 기사 작성용 목록: 이미 기사로 만든 유튜브 영상 ID와 기사 정보를 알려줍니다.
import { getCollection } from 'astro:content';

export async function GET() {
  const all = await getCollection('news');
  const items = all
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((e) => ({ id: e.id, title: e.data.title, date: e.data.date.toISOString(), category: e.data.category,
      youtube: e.data.youtube ?? null, draft: e.data.draft, sources: e.data.sources.map((s) => s.url) }));
  return new Response(JSON.stringify({
    generatedAt: new Date().toISOString(),
    youtubeDone: items.filter((i) => i.youtube).map((i) => i.youtube),
    sourceUrlsDone: [...new Set(items.flatMap((i) => i.sources))],
    articles: items,
  }, null, 1), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
