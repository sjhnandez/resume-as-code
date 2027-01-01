import { content } from '../content'
import { ui } from '../content/ui'
import { useLang } from '../lib/lang'
import { ContactChips } from './ContactChips'
import { CvButtons } from './CvButtons'

export function Hero() {
  const { lang } = useLang()
  const d = content[lang]

  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex max-w-[75rem] scroll-mt-14 flex-col justify-between gap-12 px-5 pt-10 sm:px-8 sm:pt-16 lg:min-h-[calc(100svh-3.5rem)] lg:pb-12"
    >
      <div>
        <p className="text-xl sm:text-2xl">{ui[lang].hero.greeting}</p>
        <h1 className="mt-3 max-w-[7.6em] font-display text-[11.8vw] leading-[0.94] font-extrabold tracking-[-0.025em] sm:text-[clamp(4rem,6.6vw,6rem)]">
          {d.name}
        </h1>
        <p className="mt-5 text-xl sm:text-2xl">{d.role}</p>
        <div className="mt-8">
          <CvButtons />
        </div>
      </div>
      <div className="lg:max-w-[26rem]">
        <ContactChips />
      </div>
    </section>
  )
}
