import { z } from 'zod'

/** Teaching content is stored as validated blocks so the renderer never has to guess a shape. */
export const blockSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), title: z.string().optional(), body: z.string().min(1) }),
  z.object({
    type: z.literal('phrases'),
    title: z.string().optional(),
    items: z.array(z.object({ fr: z.string().min(1), en: z.string().min(1), note: z.string().optional() })).min(1),
  }),
  z.object({
    type: z.literal('table'),
    title: z.string().optional(),
    head: z.array(z.string()).min(1),
    rows: z.array(z.array(z.string())).min(1),
  }),
  z.object({
    type: z.literal('dialogue'),
    title: z.string().optional(),
    lines: z.array(z.object({ who: z.string(), fr: z.string(), en: z.string() })).min(2),
  }),
  z.object({ type: z.literal('tip'), body: z.string().min(1) }),
  z.object({ type: z.literal('mistake'), wrong: z.string(), right: z.string(), why: z.string() }),
])

export const blocksSchema = z.array(blockSchema).min(1)
export type Block = z.infer<typeof blockSchema>
