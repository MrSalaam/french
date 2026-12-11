import type { Block } from '@/domain/content-blocks'
import { SpeakButton } from './SpeakButton'

function Title({ children }: { children?: string }) {
  return children ? <h3 className="mb-2 text-base font-semibold">{children}</h3> : null
}

export function LessonBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'text':
            return (
              <div key={i}>
                <Title>{b.title}</Title>
                <p className="whitespace-pre-line leading-relaxed text-ink-2">{b.body}</p>
              </div>
            )
          case 'phrases':
            return (
              <div key={i}>
                <Title>{b.title}</Title>
                <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
                  {b.items.map((p) => (
                    <li key={p.fr} className="flex items-center gap-3 px-4 py-2.5">
                      <SpeakButton text={p.fr} />
                      <div className="min-w-0">
                        <p lang="fr" className="font-medium">{p.fr}</p>
                        <p className="text-sm text-ink-2">{p.en}{p.note ? ` — ${p.note}` : ''}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )
          case 'table':
            return (
              <div key={i} className="overflow-x-auto">
                <Title>{b.title}</Title>
                <table className="w-full min-w-[320px] border-collapse text-sm">
                  <thead>
                    <tr>{b.head.map((h) => <th key={h} className="border-b border-line px-3 py-2 text-left font-semibold">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, ri) => (
                      <tr key={ri}>{r.map((c, ci) => <td key={ci} lang={ci === 0 || b.head.length < 3 ? 'fr' : undefined} className="border-b border-line px-3 py-2">{c}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'dialogue':
            return (
              <div key={i}>
                <Title>{b.title}</Title>
                <ul className="space-y-2 rounded-xl border border-line bg-surface p-4">
                  {b.lines.map((l, li) => (
                    <li key={li} className="flex items-start gap-3">
                      <SpeakButton text={l.fr} />
                      <div>
                        <p><span className="font-semibold">{l.who}: </span><span lang="fr">{l.fr}</span></p>
                        <p className="text-sm text-ink-2">{l.en}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )
          case 'tip':
            return <p key={i} className="rounded-lg bg-accent-soft px-4 py-3 text-sm"><strong>Tip: </strong>{b.body}</p>
          case 'mistake':
            return (
              <div key={i} className="rounded-lg bg-warn-soft px-4 py-3 text-sm">
                <p className="font-semibold">Common mistake</p>
                <p><span className="text-danger line-through" lang="fr">{b.wrong}</span> → <span className="font-medium text-ok" lang="fr">{b.right}</span></p>
                <p className="mt-1 text-ink-2">{b.why}</p>
              </div>
            )
        }
      })}
    </div>
  )
}
