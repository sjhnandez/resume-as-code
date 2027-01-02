import { content } from '../content'
import { ui } from '../content/ui'
import { useLang } from '../lib/lang'
import { ContactChips } from './ContactChips'
import { CvButtons } from './CvButtons'

/**
 * The header, as one of three sheets. Only the page is real. The other two are the
 * same markup in another skin (see index.css), so that everything lines up.
 */
export function Hero({ skin }: { skin: 'page' | 'outline' | 'code' }) {
  const { lang } = useLang()
  const d = content[lang]
  const [firstName, ...rest] = d.name.split(' ')

  return (
    <section data-skin={skin} aria-hidden={skin !== 'page' || undefined} inert={skin !== 'page'} className="sheet">
      <div className="mx-auto flex h-full max-w-[75rem] flex-col justify-between gap-12 px-5 pt-10 pb-10 sm:px-8 sm:pt-14">
        <div>
          <p className="text-xl sm:text-2xl">{ui[lang].hero.greeting}</p>
          <h1 className="hero-name mt-3 font-display leading-[0.94] font-extrabold tracking-[-0.025em] whitespace-nowrap">
            <span className="block w-fit">{firstName} </span>
            <span className="inline-block">{rest.join(' ')}</span>
            {skin === 'code' ? <i /> : null}
          </h1>
          <p className="mt-5 text-xl sm:text-2xl">{d.role}</p>
          <div className="mt-8">
            <CvButtons />
          </div>
        </div>
        <ContactChips />
      </div>
    </section>
  )
}
