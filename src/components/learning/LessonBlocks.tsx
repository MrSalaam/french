import type { Block } from '@/domain/content-blocks'
import { SpeakButton } from './SpeakButton'
import { WordLookup, Words } from './WordLookup'

function Title({ children }: { children?: string }) {
  return children ? <h3 className="mb-3 text-xl font-semibold">{children}</h3> : null
}

/**
 * Teaching content. French is set in blue ink (via lang="fr"), English in graphite, a tip is highlighted,
 * and a common mistake is shown as a teacher would correct it: the wrong form struck through in red.
 */
export function LessonBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <WordLookup>
    <div className="space-y-8">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'text':
            return (
              <div key={i}>
                <Title>{b.title}</Title>
                <p className="max-w-[65ch] whitespace-pre-line font-serif text-[1.0625rem] leading-8">{b.body}</p>
              </div>
            )
          case 'phrases':
            return (
              <div key={i}>
                <Title>{b.title}</Title>
                <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
                  {b.items.map((p) => (
                    <li key={p.fr} className="flex items-center gap-3 px-4 py-3.5">
                      <SpeakButton text={p.fr} />
                      <div className="min-w-0">
                        <p lang="fr" className="text-lg font-medium leading-snug"><Words text={p.fr} /></p>
                        <p className="text-ink-2">{p.en}</p>
                        {p.note && <p className="mt-0.5 text-sm text-ink-3">{p.note}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )
          case 'table':
            return (
              <div key={i}>
                <Title>{b.title}</Title>
                <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
                  <table className="w-full min-w-[320px] border-collapse">
                    <thead>
                      <tr className="bg-surface-2">
                        {b.head.map((h) => (
                          <th key={h} scope="col" className="px-4 py-3 text-left text-sm font-semibold text-ink-2">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {b.rows.map((r, ri) => (
                        <tr key={ri}>
                          {r.map((c, ci) => {
                            const french = ci === 0 || b.head.length < 3
                            return (
                              <td key={ci} lang={french ? 'fr' : undefined} className={`px-4 py-3 align-top ${french ? 'font-medium' : 'text-ink-2'}`}>
                                {french ? <Words text={c} /> : c}
                              </td>
                            )
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )
          case 'dialogue': {
            const speakers = [...new Set(b.lines.map((l) => l.who))]
            return (
              <div key={i}>
                <Title>{b.title}</Title>
                <ul className="space-y-3">
                  {b.lines.map((l, li) => {
                    const right = speakers.indexOf(l.who) % 2 === 1
                    return (
                      <li key={li} className={`flex ${right ? 'sm:justify-end' : ''}`}>
                        <div className={`max-w-[34rem] rounded-2xl px-4 py-3 ${right ? 'bg-accent-soft sm:rounded-br-md' : 'border border-line bg-surface sm:rounded-bl-md'}`}>
                          <p className="text-sm font-semibold text-ink-3">{l.who}</p>
                          <div className="mt-0.5 flex items-start gap-2.5">
                            <SpeakButton text={l.fr} />
                            <div>
                              <p lang="fr" className="text-lg font-medium leading-snug"><Words text={l.fr} /></p>
                              <p className="text-ink-2">{l.en}</p>
                            </div>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          }
          case 'tip':
            return (
              <aside key={i} className="rounded-2xl border-l-[5px] border-marker bg-warn-soft px-5 py-4">
                <p className="font-semibold text-warn">Tip</p>
                <p className="mt-0.5 font-serif leading-7 text-ink">{b.body}</p>
              </aside>
            )
          case 'mistake':
            return (
              <aside key={i} className="rounded-2xl border border-line bg-surface px-5 py-4">
                <p className="text-sm font-semibold text-danger">Common mistake</p>
                <p className="mt-2 flex items-baseline gap-2">
                  <span aria-hidden="true" className="font-bold text-danger">✗</span>
                  <span className="sr-only">Not this: </span>
                  <span lang="fr" className="text-lg text-danger! line-through decoration-wavy decoration-danger/70">{b.wrong}</span>
                </p>
                <p className="mt-1 flex items-baseline gap-2">
                  <span aria-hidden="true" className="font-bold text-ok">✓</span>
                  <span className="sr-only">Say this: </span>
                  <span lang="fr" className="text-lg font-medium text-ok! underline decoration-ok/60 decoration-2 underline-offset-4">{b.right}</span>
                </p>
                <p className="mt-3 font-serif leading-7 text-ink-2">{b.why}</p>
              </aside>
            )
        }
      })}
    </div>
    </WordLookup>
  )
}
