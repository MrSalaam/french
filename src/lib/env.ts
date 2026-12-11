import { z } from 'zod'

const schema = z.object({
  DATABASE_URL: z.string().min(1),
  // AI gateway (server-side only). Optional so the app runs without AI until a key is added.
  AI_PROVIDER: z.enum(['gemini']).default('gemini'),
  GEMINI_API_KEY: z.string().optional(),
  GEMINI_MODEL: z.string().default('gemini-flash-latest'),
})

// Validated once at first import so a misconfigured server fails fast with a clear message.
export const env = schema.parse(process.env)
