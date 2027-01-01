import { content } from '../content'
import { useLang } from '../lib/lang'
import { Section } from './Section'

export function Education() {
  const { lang } = useLang()
  const s = content[lang].sections.education

  return (
    <Section id="education" title={s.title}>
      <ul className="space-y-8">
        {s.entries.map((e) => (
          <li key={e.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-xl leading-tight font-bold">{e.title}</h3>
              {e.dates ? <p className="text-sm text-muted">{e.dates}</p> : null}
            </div>
            <p className="mt-1">{e.org}</p>
            {e.meta ? <p className="mt-0.5 text-sm text-muted">{e.meta}</p> : null}
          </li>
        ))}
      </ul>
    </Section>
  )
}
