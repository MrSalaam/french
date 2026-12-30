import { BackLink } from '@/components/ui/primitives'
import { AttemptRunner } from '@/components/learning/AttemptRunner'

export const metadata = { title: 'Placement test' }

export default function PlacementPage() {
  return (
    <article className="max-w-2xl">
      <BackLink href="/curriculum">Course map</BackLink>
      <h1 className="font-chunk mt-5 text-4xl sm:text-5xl">Placement test</h1>
      <p className="mb-8 mt-3 max-w-[60ch] font-serif text-lg leading-8">
        For students who already know some French. It tests grammar, vocabulary, reading and short listening items, from A1 up to B2, and
        estimates where to start. It does not test speaking or writing; use the Speaking and Writing practice to check those. Don’t guess wildly: a wrong placement just means you skip material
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
