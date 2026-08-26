import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const trips = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/trips" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    category: z.enum(['kilimanjaro', 'safari', 'local']),
    destination: z.string(),
    duration: z.string(),
    difficulty: z.enum(['Easy', 'Moderate', 'Challenging', 'Strenuous']),
    price: z.string(),
    groupSize: z.string(),
    heroImage: image(),
    featured: z.boolean().default(false),
    dates: z.string().optional(),
    startDate: z.string().optional(),
    imagePosition: z.string().optional(),
    gallery: z.array(image()).optional(),
    summary: z.string(),
    highlights: z.array(z.string()),
    includes: z.array(z.string()).optional(),
    excludes: z.array(z.string()).optional(),
  }),
});

export const collections = { trips };
