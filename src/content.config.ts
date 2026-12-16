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
    youtube: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news };
