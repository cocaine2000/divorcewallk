import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(165),
    publishedDate: z.coerce.date(),
    checkedDate: z.string(),
    stateCode: z.string().default('NJ'),
    category: z.enum([
      'Law Updates',
      'Filing & Process',
      'Finances & Property',
      'Custody & Children',
    ]),
    readingMinutes: z.number().int().positive(),
    primarySourceLabel: z.string(),
    primarySourceUrl: z.string().url(),
    relatedGuideHref: z.string(),
    relatedGuideLabel: z.string(),
  }),
});

export const collections = { blog };
