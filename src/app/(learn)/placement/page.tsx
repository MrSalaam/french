import Link from 'next/link'
import { AttemptRunner } from '@/components/learning/AttemptRunner'

export const metadata = { title: 'Placement test' }

export default function PlacementPage() {
  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/curriculum" className="text-sm text-ink-2 underline underline-offset-2">← Course map</Link>
      <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">Placement test</h1>
      <p className="mb-8 mt-2 text-ink-2">
        For students who already know some French. It tests grammar, vocabulary, reading and short listening items, from A1 up to B2, and
        estimates where to start. It does not test speaking or writing yet. Don’t guess wildly: a wrong placement just means you skip material
        you may need. If you are a complete beginner, skip this and start the curriculum.
      </p>
      <AttemptRunner
        startUrl="/api/assessments/start"
        submitBase="/api/assessments"
        startBody={{ placement: true }}
        startLabel="Start placement test"
        placement
      />
    </article>
  )
}
