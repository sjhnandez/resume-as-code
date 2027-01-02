import { content } from '../content'
import { badgesForRepo } from '../lib/badges'
import { useLang } from '../lib/lang'
import { Featured } from './Featured'
import { ExternalLinkIcon } from './Icons'
import { Section } from './Section'

export function Projects() {
  const { lang } = useLang()
  const { featured, sections } = content[lang]
  const s = sections.projects

  return (
    <Section id="projects" title={s.title}>
      <div className="divide-y divide-shade/60">
        {featured ? <Featured {...featured} /> : null}
        {s.entries.map((p) => (
          <article
            key={p.id}
            className="grid gap-x-6 gap-y-5 py-10 first:pt-0 last:pb-0 lg:grid-cols-9 lg:grid-rows-[auto_1fr]"
          >
            <div className="lg:col-span-4">
              <h3 className="font-display text-2xl leading-tight font-bold text-balance">{p.title}</h3>
              {p.tags?.length ? <p className="mt-2 text-sm text-muted">{p.tags.join(', ')}</p> : null}
            </div>
            <div className="lg:col-span-5 lg:row-span-2">
              {p.summary ? <p className="text-lg leading-relaxed text-pretty">{p.summary}</p> : null}
              {p.bullets?.length ? (
                <ul className="mt-5 list-disc space-y-3 pl-5 marker:text-steel">
                  {p.bullets.map((b) => (
                    <li key={b} className="text-[0.95rem] leading-relaxed text-muted">
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            {p.links?.length ? (
              <ul className="space-y-4 lg:col-span-4">
                {p.links.map((l) => {
                  const badges = badgesForRepo(l.href)
                  return (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-steel underline decoration-steel/30 underline-offset-4 transition-colors hover:decoration-steel"
                      >
                        {l.label} <ExternalLinkIcon className="mb-0.5 inline h-3.5 w-3.5" />
                      </a>
                      {badges.length ? (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          {badges.map((b) => (
                            <a key={b.src} href={b.href} target="_blank" rel="noreferrer" title={b.alt}>
                              <img src={b.src} alt={b.alt} loading="lazy" className="h-4 w-auto" />
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  )
}
