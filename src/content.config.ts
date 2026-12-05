import { glob } from 'astro/loaders'
import { defineCollection, z } from 'astro:content'

const authors = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    pronouns: z.string().optional(),
    avatar: z.string(),
    bio: z.string().optional(),
    mail: z.string().email().optional(),
    website: z.string().url().optional(),
    twitter: z.string().url().optional(),
    github: z.string().url().optional(),
    linkedin: z.string().url().optional(),
    discord: z.string().url().optional(),
  }),
})

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().default(999),
      description: z.string(),
      tags: z.array(z.string()),
      image: image().optional(),
      role: z.string().optional(),
      year: z.number().optional(),
      status: z.string().optional(),
      /** One plain sentence under the card image, in the owner's voice. */
      caption: z.string().optional(),
      /** The shape of the system in a few words, shown small on the card. */
      shape: z.string().optional(),
      /** Where the cover photo came from (shown on the project page). */
      credit: z.string().optional(),
    }),
})

// Jobs and schooling for About. The body holds the expanded notes.
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    org: z.string(),
    role: z.string(),
    when: z.string(),
    kind: z.enum(['work', 'education']),
    order: z.number(),
  }),
})

const art = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/art' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number().optional(),
      medium: z.string().default('Procreate'),
      image: image(),
      alt: z.string(),
      order: z.number().default(999),
      note: z.string().optional(),
      timelapse: z.string().optional(),
    }),
})

export const collections = { authors, projects, art, experience }
