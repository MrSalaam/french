import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth/session'

// The door to the course: Seyès paper, the brand, and one handwritten French sentence. The form sits beside it.
export default async function AuthLayout({ children }: LayoutProps<'/'>) {
  if (await getCurrentUser()) redirect('/')
  return (
    <main className="paper min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-5xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <section>
          <p className="font-display text-3xl font-semibold tracking-tight">École</p>
          <p lang="fr" className="date-rule mt-8 inline-block pb-3 font-hand text-4xl leading-none sm:mt-12 sm:text-6xl">
            Je parle français.
          </p>
          <p className="mt-6 max-w-md text-lg text-ink-2">French from first words to B2, built to prepare you for the TCF Canada.</p>
          <ul className="mt-6 hidden max-w-md space-y-3 text-ink-2 lg:block">
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Short lessons, each with practice and instant corrections.</li>
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Listening and reading sets in the TCF format.</li>
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Word cards that return just before you would forget them.</li>
          </ul>
        </section>
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-[0_1px_0_0_var(--line)] sm:p-8">{children}</div>
      </div>
    </main>
  )
}
