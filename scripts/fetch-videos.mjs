// 유튜브 채널의 최신 영상 목록을 가져와 src/data/videos-cache.json에 저장합니다.
// API 키가 필요 없는 공개 RSS 피드를 사용합니다 (최신 15개).
// 가져오기에 실패하면 기존 파일을 그대로 두므로 사이트 빌드는 항상 성공합니다.
import { readFile, writeFile } from 'node:fs/promises';

const site = JSON.parse(await readFile(new URL('../src/data/site.json', import.meta.url), 'utf8'));
const cachePath = new URL('../src/data/videos-cache.json', import.meta.url);
const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtubeChannelId}`;

const decode = (s = '') =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
   .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const pick = (block, re) => decode((block.match(re) || [])[1] || '').trim();

try {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const link = pick(e, /<link rel="alternate" href="([^"]+)"/);
    return {
      id: pick(e, /<yt:videoId>([^<]+)<\/yt:videoId>/),
      title: pick(e, /<title>([^<]*)<\/title>/),
      published: pick(e, /<published>([^<]+)<\/published>/),
      description: pick(e, /<media:description>([\s\S]*?)<\/media:description>/).slice(0, 300),
      views: Number(pick(e, /<media:statistics views="(\d+)"/) || 0),
      isShort: link.includes('/shorts/'),
    };
  }).filter(v => v.id);
  if (!videos.length) throw new Error('영상 0개');
  await writeFile(cachePath, JSON.stringify({ fetchedAt: new Date().toISOString(), videos }, null, 2) + '\n');
  console.log(`[videos] ${videos.length}개 영상 갱신 완료`);
} catch (err) {
  console.warn(`[videos] 가져오기 실패 (${err.message}) - 기존 목록을 사용합니다.`);
}
