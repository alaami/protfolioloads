import { z } from 'zod'
import {
  defaultSchema,
  defineCollection,
  defineConfig,
} from 'v0-cms/config'

const projectBlockSchema = z.object({
  title: z.string().default(''),
  body: z.string().default(''),
  servicecards: z.array(z.object({
    title: z.string().min(1),
    description: z.string().default(''),
  })).default([]),
  files: z.array(z.object({
    url: z.string().min(1),
    alternativeText: z.string().default(''),
    name: z.string().default(''),
    width: z.number().optional(),
    height: z.number().optional(),
  })).default([]),
})

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Journal',
      schema: defaultSchema.extend({
        description: z.string().min(1),
        date: z.string().min(1),
        category: z.string().min(1).default('Notes'),
      }),
    }),
    projects: defineCollection({
      label: 'Selected work',
      schema: defaultSchema.extend({
        description: z.string().min(1),
        date: z.string().min(1),
        cover: z.string().optional(),
        client: z.string().optional(),
        role: z.string().optional(),
        stack: z.array(z.string()).default([]),
        blocks: z.array(projectBlockSchema).default([]),
        category: z.string().min(1),
      }),
    }),
  },
})
