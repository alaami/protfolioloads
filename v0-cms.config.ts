import { z } from 'zod'
import {
  defaultSchema,
  defineCollection,
  defineConfig,
} from 'v0-cms/config'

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
        client: z.string().optional(),
        role: z.string().optional(),
        stack: z.array(z.string()).default([]),
      }),
    }),
  },
})
