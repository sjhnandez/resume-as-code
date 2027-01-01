import { content } from '../content'
import { useLang } from '../lib/lang'
import { ExternalLinkIcon, GitHubIcon } from './Icons'

/** The one project that can be tried right now, told beside the track it explains. */
export function Featured() {
  const { lang } = useLang()
  const f = content[lang].featured

  return (
    <section
      id="lab"
      className="relative z-10 mx-auto max-w-[75rem] scroll-mt-14 px-5 pt-12 pb-16 sm:px-8 lg:min-h-[110svh] lg:pt-24 lg:pb-20"
    >
      <div className="lg:max-w-[29rem]">
        <p className="text-sm">{f.eyebrow}</p>
        <h2 className="mt-2 font-display text-5xl leading-none font-extrabold tracking-[-0.02em] sm:text-6xl">
          {f.title}
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-pretty">{f.summary}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={f.cta.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-steel px-6 text-paper transition-colors hover:bg-ink"
          >
            {f.cta.label}
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
          <a
            href={f.source.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
          >
            <GitHubIcon className="h-4 w-4" />
            {f.source.label}
          </a>
        </div>
        <dl className="mt-12 space-y-5">
          {f.points.map((point) => (
            <div key={point.title}>
              <dt className="font-semibold">{point.title}</dt>
              <dd className="mt-0.5 leading-relaxed">{point.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
