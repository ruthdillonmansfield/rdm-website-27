import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOPIC_NAMES } from './data/site';

// Every post's frontmatter is checked against this when the site builds.
// A missing description, unknown topic or bad date stops the build.
const posts = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/posts', generateId: ({ data }) => String(data.slug) }),
  schema: ({ image }) => z.object({
    title: z.string().min(5),
    slug: z.string().regex(/^[a-z0-9-]+$/, 'lowercase letters, numbers and hyphens only'),
    description: z.string().min(50).max(300),
    seoTitle: z.string().max(70).optional(),
    seoDescription: z.string().max(170).optional(),
    topic: z.enum(TOPIC_NAMES as [string, ...string[]]),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date(),
    // The latest real revision: shown in the byline as "Updated …" and given to Google as the modified date.
    updated: z.coerce.date().optional(),
    // Your call on where the post sits in lists: set it to bring a post back to the top as if it were new.
    // Leave it out and the post is listed by its first-published date.
    listDate: z.coerce.date().optional(),
    cover: image().optional(),
    coverAlt: z.string().default(''),
    coverCredit: z.string().optional(),
    canonical: z.string().url().optional(),
    draft: z.boolean().default(false),
    // The three posts under "Fall down another rabbit hole", by slug. Optional: missing ones are picked automatically.
    rabbitHole: z.object({ similar: z.string().optional(), vaguelySimilar: z.string().optional(), different: z.string().optional() }).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    kind: z.enum(['Games', 'Tools', 'Websites']),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    cover: image().optional(),
    coverAlt: z.string().default(''),
    url: z.string().url().optional(),
    repo: z.string().url().optional(),
    // Extra screenshots shown in a gallery on the project's page.
    screenshots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
  }),
});

export const collections = { posts, projects };
