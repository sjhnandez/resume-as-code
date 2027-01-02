import type { Featured as FeaturedContent } from '../content/types'
import { ExternalLinkIcon, GitHubIcon } from './Icons'

/** The project to try right now, as the first entry of the Projects list. */
export function Featured({ eyebrow, title, summary, points, cta, source }: FeaturedContent) {
  return (
    <article className="grid gap-x-6 gap-y-5 py-10 first:pt-0 last:pb-0 lg:grid-cols-9 lg:grid-rows-[auto_1fr]">
      <div className="lg:col-span-4">
        <h3 className="font-display text-2xl leading-tight font-bold text-balance">{title}</h3>
        <p className="mt-2 text-sm text-muted">{eyebrow}</p>
      </div>
      <div className="lg:col-span-5 lg:row-span-2">
        <p className="text-lg leading-relaxed text-pretty">{summary}</p>
        <dl className="mt-5 space-y-3">
          {points.map((point) => (
            <div key={point.title}>
              <dt className="font-semibold">{point.title}</dt>
              <dd className="text-[0.95rem] leading-relaxed text-muted">{point.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 self-start lg:col-span-4">
        <a
          href={cta.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-steel px-5 text-paper transition-colors hover:bg-ink"
        >
          {cta.label}
          <ExternalLinkIcon className="h-4 w-4" />
        </a>
        <a
          href={source.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-steel underline decoration-steel/30 underline-offset-4 transition-colors hover:decoration-steel"
        >
          <GitHubIcon className="h-4 w-4" />
          {source.label}
        </a>
      </div>
    </article>
  )
}
