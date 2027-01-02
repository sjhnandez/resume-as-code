import { content } from '../content'
import { ui } from '../content/ui'
import { useLang } from '../lib/lang'
import { CvButtons } from './CvButtons'
import { ArrowLeftIcon } from './Icons'

const PORTAL_URL = 'https://portal.superseb.xyz'

const anchorIds = ['about', 'experience', 'projects', 'skills', 'education'] as const

export function Nav() {
  const { lang, setLang } = useLang()
  const t = ui[lang]
  const [firstName, ...rest] = content[lang].name.split(' ')

  return (
    <header className="sticky top-0 z-40 h-14 bg-pool">
      <div className="bar mx-auto flex h-full max-w-[75rem] items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#top" className="font-display font-bold whitespace-nowrap">
          {firstName}
          <span className="max-sm:sr-only"> {rest.join(' ')}</span>
        </a>

        <nav aria-label={t.navLabel} className="hidden items-center lg:flex">
          {anchorIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="px-3 py-1.5 text-sm underline-offset-4 hover:underline"
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PORTAL_URL}
            aria-label={t.portal}
            title={t.portal}
            className="inline-flex h-8 items-center gap-1.5 px-2 text-sm whitespace-nowrap underline-offset-4 hover:underline"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{t.portal}</span>
          </a>
          <div
            role="group"
            aria-label={t.lang.label}
            className="flex items-center rounded-full border border-ink/40 p-0.5"
          >
            {(['en', 'es'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={
                  lang === code
                    ? 'rounded-full bg-ink px-2.5 py-1 text-xs text-paper'
                    : 'rounded-full px-2.5 py-1 text-xs hover:underline'
                }
              >
                {t.lang[code]}
              </button>
            ))}
          </div>
          <CvButtons compact />
        </div>
      </div>
    </header>
  )
}
