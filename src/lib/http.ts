import { NextResponse } from 'next/server'
import { ZodError, type ZodType } from 'zod'

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
    public headers?: Record<string, string>,
  ) {
    super(message)
  }
}

/** CSRF defence in depth on top of SameSite=Lax: mutating requests must come from our own origin. */
export function assertSameOrigin(req: Request) {
  const origin = req.headers.get('origin')
  if (!origin) return // non-browser clients (tests, curl) send no Origin
  const host = req.headers.get('host')
  if (!host || new URL(origin).host !== host) throw new HttpError(403, 'Cross-origin request blocked')
}

export async function parseJson<T>(req: Request, schema: ZodType<T>): Promise<T> {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    throw new HttpError(400, 'Invalid JSON body')
  }
  const parsed = schema.safeParse(body)
  if (!parsed.success) throw new HttpError(422, parsed.error.issues[0]?.message ?? 'Invalid input')
  return parsed.data
}

export function clientIp(req: Request): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local'
}

export function handleError(err: unknown) {
  if (err instanceof HttpError) {
    return NextResponse.json({ error: err.message }, { status: err.status, headers: err.headers })
  }
  if (err instanceof ZodError) return NextResponse.json({ error: 'Invalid input' }, { status: 422 })
  console.error('[api] unhandled error', err)
  return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
}
