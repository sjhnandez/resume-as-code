import { content } from '../content'
import { useLang } from '../lib/lang'

/** Scrolls in while the header comes apart: beside it, or over its lower part on small screens. */
export function About() {
  const { lang } = useLang()
  const s = content[lang].sections.profile

  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-[75rem] scroll-mt-14 px-5 pt-8 pb-16 max-lg:-mt-[42svh] max-lg:bg-paper sm:px-8 lg:pointer-events-none lg:flex lg:items-center lg:py-20 motion-safe:lg:min-h-svh print:mt-0 print:min-h-0"
    >
      <div className="lg:pointer-events-auto lg:max-w-[29rem]">
        <h2 className="font-display text-3xl leading-[1.1] font-bold">{s.title}</h2>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-pretty">{s.text}</p>
      </div>
    </section>
  )
}
