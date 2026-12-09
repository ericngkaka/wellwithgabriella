import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const questions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/questions' }),
  schema: z.object({
    lang: z.enum(['zh', 'en']),
    slugKey: z.string(),
    title: z.string(),
    directAnswer: z.string(),
    publishedAt: z.string(),
    category: z.string(),
  }),
});

export const collections = { questions };
