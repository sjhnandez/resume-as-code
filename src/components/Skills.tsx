import { content } from '../content'
import { useLang } from '../lib/lang'
import { Section } from './Section'

export function Skills() {
  const { lang } = useLang()
  const s = content[lang].sections.skills

  return (
    <Section id="skills" title={s.title}>
      <dl className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
        {s.groups.map((g) => (
          <div key={g.id}>
            <dt className="font-semibold">{g.label}</dt>
            <dd className="mt-1 leading-relaxed text-pretty text-muted">{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
