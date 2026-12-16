// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 배포 주소는 GitHub Actions에서 자동으로 넣어줍니다.
// 나중에 자체 도메인(예: https://spd.kr)을 연결하면 SITE_URL만 바꾸면 됩니다.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
