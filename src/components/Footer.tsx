import { content } from '../content'
import { ui } from '../content/ui'
import { useLang } from '../lib/lang'
import { ContactChips } from './ContactChips'
import { ArrowUpIcon } from './Icons'

export function Footer() {
  const { lang } = useLang()
  const d = content[lang]
  const t = ui[lang]

  return (
    <footer className="mt-10 bg-pool">
      <div className="mx-auto max-w-[75rem] px-5 py-12 sm:px-8 sm:py-16">
        <p className="font-display text-4xl leading-none font-extrabold tracking-[-0.02em] sm:text-5xl">{d.name}</p>
        <p className="mt-3">{d.role}</p>
        <div className="mt-8">
          <ContactChips />
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 text-sm">
          <p>
            © {new Date().getFullYear()} {d.name}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
          >
            <ArrowUpIcon className="h-3.5 w-3.5" />
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
