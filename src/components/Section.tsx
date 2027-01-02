import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

/** Title in the left column, pinned while its content scrolls past. */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-14">
      <div className="mx-auto grid max-w-[75rem] gap-8 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-12 md:gap-6">
        <h2 className="font-display text-3xl leading-[1.1] font-bold text-balance md:sticky md:top-24 md:col-span-3 md:self-start">
          {title}
        </h2>
        <div className="max-md:wrap-anywhere md:col-span-9">{children}</div>
      </div>
    </section>
  )
}
