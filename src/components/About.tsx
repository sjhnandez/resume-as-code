import { content } from '../content'
import { useLang } from '../lib/lang'
import { Section } from './Section'

export function About() {
  const { lang } = useLang()
  const s = content[lang].sections.profile

  return (
    <Section id="about" title={s.title}>
      <p className="max-w-3xl text-xl leading-relaxed text-pretty sm:text-2xl sm:leading-relaxed">{s.text}</p>
    </Section>
  )
}
