import { content } from '../content'
import { useLang } from '../lib/lang'
import { Section } from './Section'

export function Experience() {
  const { lang } = useLang()
  const s = content[lang].sections.experience

  return (
    <Section id="experience" title={s.title}>
      <ol className="rail space-y-14 pl-10 sm:pl-14">
        {s.entries.map((e) => (
          <li key={e.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1 -left-10 size-6 rounded-full border-2 border-ink bg-paper sm:-left-14"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-2xl leading-tight font-bold">{e.title}</h3>
              {e.dates ? <p className="text-sm text-muted tabular-nums">{e.dates}</p> : null}
            </div>
            <p className="mt-1">
              {e.org}
              {e.meta ? <span className="text-muted">, {e.meta}</span> : null}
            </p>
            {e.bullets?.length ? (
              <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5 marker:text-steel">
                {e.bullets.map((b) => (
                  <li key={b} className="leading-relaxed text-muted">
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  )
}
