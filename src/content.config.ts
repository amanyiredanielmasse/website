import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The Foundry: everything being made. One markdown file per project.
const foundry = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/foundry' }),
  schema: z.object({
    title: z.string(),
    status: z.enum(['Live', 'Building', 'Experimenting', 'Paused', 'Retired']),
    thread: z.enum(['AI', 'Faith', 'Innovation']).default('AI'),
    kind: z.string(),                 // e.g. "Education"
    summary: z.string(),              // one line for the card
    url: z.string().url().optional(), // where to see it
    linkLabel: z.string().default('Open it'),
    working: z.string(),              // what is working
    next: z.string(),                 // what is rough / what is next
    order: z.number().default(50),    // lower = earlier
    flagship: z.boolean().default(false),
  }),
});

// The Scriptorium: essays, notes and stories.
const scriptorium = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/scriptorium' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['Essay', 'Note', 'Story']).default('Essay'),
    tags: z.array(z.enum(['AI', 'Faith', 'Innovation', 'Philosophy', 'Fiction', 'Life'])).default([]),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { foundry, scriptorium };
