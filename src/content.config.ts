import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Content collections exist so the client edits markdown, not markup.
 *
 * Adding a gallery piece = drop a .md file in src/content/gallery/ and a photo in
 * public/media/work/. Adding an FAQ = drop a .md file in src/content/faq/.
 * See README.md.
 */

export const WORK_CATEGORIES = [
  'custom',
  'traditional',
  'cover-ups',
  'restoration',
  'piercing',
] as const;

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(WORK_CATEGORIES),
    /** CSS aspect-ratio, e.g. "1 / 1". Drives the masonry rhythm. */
    ratio: z.string().default('1 / 1'),
    ratioLabel: z.string().default('1:1'),
    /**
     * Path under /public once real photography exists, e.g. "/media/work/piece-01.avif".
     * Omitted = renders a marked placeholder at the right ratio.
     *
     * MUST be a photograph of Dave's actual work. Never an AI-generated tattoo —
     * presenting generated work as a portfolio misrepresents his skill to people
     * choosing who will permanently mark their body.
     */
    image: z.string().optional(),
    /** Required whenever `image` is set. */
    alt: z.string().optional(),
    order: z.number().default(100),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    order: z.number().default(100),
  }),
});

export const collections = { gallery, faq };
