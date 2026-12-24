import { lupa } from '../content/lupa'
import { useLang } from '../lib/lang'
import type { LinkItem } from '../content/types'
import { ArrowLeftIcon, ExternalLinkIcon, GitHubIcon } from './Icons'

function TextLink({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-sm underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
    >
      {link.label}
      <ExternalLinkIcon className="h-3 w-3" />
    </a>
  )
}

/** The page at /lupa. */
export function CaseStudy() {
  const { lang } = useLang()
  const c = lupa[lang]

  return (
    <article id="top" className="mx-auto max-w-[75rem] scroll-mt-14 px-5 pt-14 sm:px-8 sm:pt-20">
      <p className="label">{c.eyebrow}</p>
      <h1 className="mt-4 font-display text-[clamp(4rem,14.5vw,12rem)] leading-[0.86] tracking-[-0.02em]">
        {c.title}
      </h1>
      <p className="mt-10 max-w-3xl font-display text-3xl leading-tight text-pretty sm:text-4xl">
        {c.lead}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a
          href={c.cta.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-md bg-accent px-6 transition-colors hover:bg-ink hover:text-bg"
        >
          {c.cta.label}
          <ExternalLinkIcon className="h-4 w-4" />
        </a>
        <a
          href={c.source.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
        >
          <GitHubIcon className="h-4 w-4" />
          {c.source.label}
        </a>
      </div>

      <figure className="mt-14 sm:mt-20">
        <img
          src={c.picture.src}
          width={c.picture.width}
          height={c.picture.height}
          alt={c.picture.alt}
          className="h-auto w-full rounded-2xl border border-line"
        />
        <figcaption className="mt-3 text-sm text-muted">{c.picture.caption}</figcaption>
      </figure>

      <div className="mt-14 sm:mt-20">
        {c.sections.map((s) => (
          <section
            key={s.id}
            className="grid gap-5 border-t border-ink py-10 sm:py-14 md:grid-cols-12 md:gap-6"
          >
            <h2 className="font-display text-4xl leading-none text-balance md:col-span-4">
              {s.title}
            </h2>
            <div className="max-w-2xl space-y-5 md:col-span-8">
              {s.text.map((text) => (
                <p key={text} className="leading-relaxed text-muted">
                  {text}
                </p>
              ))}
              {s.points ? (
                <ul className="divide-y divide-line border-y border-line">
                  {s.points.map((point) => (
                    <li key={point} className="py-3.5 leading-relaxed text-muted">
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
              {s.link ? <TextLink link={s.link} /> : null}
            </div>
          </section>
        ))}
      </div>

      <a
        href="/"
        className="inline-flex items-center gap-1.5 text-sm underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
      >
        <ArrowLeftIcon className="h-3.5 w-3.5" />
        {c.back}
      </a>
    </article>
  )
}
