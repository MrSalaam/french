import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth/session'

// The door to the course, in the public pages' style: one flat brand-blue panel with a big chunky headline and a sticker,
// and the form on a bordered white card.
export default async function AuthLayout({ children }: LayoutProps<'/'>) {
  if (await getCurrentUser()) redirect('/')
  return (
    <main className="min-h-screen p-3 sm:p-4 lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-4">
      <section className="relative overflow-hidden rounded-3xl bg-brand px-6 py-10 text-white sm:px-12 lg:flex lg:flex-col lg:justify-between lg:py-14">
        <div className="relative z-10 flex items-center gap-3">
          <span aria-hidden="true" className="font-chunk flex size-11 items-center justify-center rounded-full bg-sun text-2xl text-sun-ink">É</span>
          <p className="font-chunk text-3xl">École</p>
        </div>
        <div className="relative z-10 mt-10 lg:mt-0">
          <p lang="fr" className="font-chunk text-5xl !text-white sm:text-7xl lg:text-[5rem]">
            Je parle <span className="!text-sun">français.</span>
          </p>
          <p className="mt-6 max-w-md text-lg text-white/85">French from first words to B2, built to prepare you for the TCF Canada.</p>
        </div>
        <div className="relative z-10 mt-8 hidden lg:block">
          <div className="sticker flex w-72 -rotate-2 items-center gap-3 rounded-2xl bg-sun p-3 text-sun-ink">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#333] text-white" aria-hidden="true">✓</span>
            <div className="min-w-0">
              <p className="text-base font-semibold">Instant corrections</p>
              <p className="truncate text-sm">Short lessons, TCF-style practice</p>
            </div>
          </div>
          <p className="mt-8 text-sm text-white/65">A study tool, not an official TCF product.</p>
        </div>
      </section>
      <div className="flex items-center justify-center px-2 py-10 sm:px-8">
        <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 sm:p-8">{children}</div>
      </div>
    </main>
  )
}
