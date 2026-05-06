import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    category: z.enum(['reportage', 'documentary', 'multimedia']),
    year: z.number(),
    countries: z.string().optional(),
    coverImage: z.string(),
    description: z.string(),
    featured: z.boolean().default(false),
  }),
});

const news = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    image: z.string(),
    excerpt: z.string().optional(),
  }),
});

const books = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    author: z.string(),
    year: z.number().optional(),
    cover: z.string(),
    buyLink: z.string().optional(),
    description: z.string(),
  }),
});

export const collections = {
  projects,
  news,
  books,
};
