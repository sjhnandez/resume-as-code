import { MotionConfig } from 'motion/react'
import { content } from './content'
import { ui } from './content/ui'
import { lupa } from './content/lupa'
import { LanguageProvider, useLang } from './lib/lang'
import { pageFor } from './lib/route'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Featured } from './components/Featured'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Education } from './components/Education'
import { CaseStudy } from './components/CaseStudy'
import { Footer } from './components/Footer'
import { Seo } from './components/Seo'

function Page() {
  const { lang } = useLang()
  const page = pageFor(window.location.pathname)
  return (
    <MotionConfig reducedMotion="user">
      <Seo meta={page === 'lupa' ? lupa[lang].meta : content[lang].meta} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        {ui[lang].skip}
      </a>
      <Nav page={page} />
      <main id="main">
        {page === 'lupa' ? (
          <CaseStudy />
        ) : (
          <>
            <Hero />
            <Featured />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Education />
          </>
        )}
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  )
}
