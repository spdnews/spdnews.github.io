import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['국내', '국제', '대회', '인터뷰', '기록', '칼럼']),
    summary: z.string(),
    author: z.string().default('스피디 SPD'),
    thumbnail: z.string().optional(),
    imageCredit: z.string().optional(),            // 사진 출처·저작권 표기 (예: 사진=홍길동 / CC BY 4.0 / 위키미디어 공용)
    youtube: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    // ---- SEO·신뢰도 ----
    updated: z.coerce.date().optional(),            // 기사 수정 시각
    tags: z.array(z.string()).default([]),          // 검색 키워드 (대회명, 종목, 선수 등)
    videoDate: z.coerce.date().optional(),          // 첨부 영상 업로드 날짜
    sources: z.array(z.object({ title: z.string(), url: z.string() })).default([]), // 참고 자료
    aiAssisted: z.boolean().default(false),         // AI 작성 표기
  }),
});

export const collections = { news };
