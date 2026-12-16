// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 배포 주소는 GitHub Actions에서 자동으로 넣어줍니다.
// 나중에 자체 도메인(예: https://spd.kr)을 연결하면 SITE_URL만 바꾸면 됩니다.
export default defineConfig({
  site: process.env.SITE_URL || 'https://spdnews.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      lastmod: new Date(),
      changefreq: 'daily',
      filter: (page) => !page.includes('/admin'),
      serialize(item) {
        if (/\/news\/[^/]+\/?$/.test(item.url)) { item.priority = 0.8; item.changefreq = 'weekly'; }
        else if (/\/$/.test(new URL(item.url).pathname) && new URL(item.url).pathname.split('/').filter(Boolean).length === 0) { item.priority = 1.0; item.changefreq = 'hourly'; }
        return item;
      },
    }),
  ],
});
