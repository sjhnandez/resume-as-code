import { animate, cancelFrame, frame, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useLayoutEffect, useRef, type FocusEvent } from 'react'
import { pose } from '../lib/sheets'
import { About } from './About'
import { Hero } from './Hero'

const wideScreen = window.matchMedia('(min-width: 64rem)')
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const easeOut = (x: number) => Math.sin((x * Math.PI) / 2)

/** How far open the header is when the page loads, before it closes. */
const INTRO = 0.7

/**
 * The header is its own 3D model. Scrolling tips it back and takes it apart into
 * three sheets: the page, its outline and its code. On wide screens they end up
 * beside the profile text, on small ones above it.
 */
export function Stage() {
  const stage = useRef<HTMLDivElement>(null)
  const header = useRef<HTMLDivElement>(null)
  const still = useReducedMotion() ?? false
  const { scrollY } = useScroll()
  const scroll = useSpring(scrollY, { stiffness: 160, damping: 32, restDelta: 0.3 })
  // Quicker, so that the sheets are out of the way before the text gets there.
  const ahead = useSpring(scrollY, { stiffness: 600, damping: 50, restDelta: 0.3 })

  // Before the first paint, so the page never shows the closed header and then jumps.
  useLayoutEffect(() => {
    const [whole, head] = [stage.current, header.current]
    if (still || !whole || !head) return
    const sheets = head.querySelectorAll<HTMLElement>('.sheet')
    const text = whole.querySelector('#about > *')!
    let intro = 1
    let width = 0
    let height = 0
    /** How much of the header has scrolled under the navigation when it gets pinned: only what does not fit the window. */
    let from = 0
    /** How far the page scrolls while the header is pinned. */
    let run = 1
    /** Where the profile text ends. Only wide screens have room beside it. */
    let beside = 0

    const draw = () => {
      const pinned = (y: number) => clamp01((y - from) / run)
      const apart = easeOut(Math.max(clamp01(pinned(scroll.get()) / 0.9), INTRO * intro))
      const aside = easeOut(clamp01(pinned(ahead.get()) * 1.6))
      // Closed, the sheets fill the header. Open, they get what the text leaves free.
      const edge = (beside ? 32 : 14) * apart
      const room = {
        left: edge + aside * beside,
        right: width - edge,
        top: edge + aside * from,
        bottom: height - edge - (beside ? 0 : pinned(window.scrollY) * run),
      }
      pose(width, height, apart, room).forEach((matrix, i) => {
        sheets[i].style.transform = `matrix(${matrix.join()})`
      })
      // This close together, the page covers the words on the other sheets. See index.css.
      head.toggleAttribute('data-covered', apart < 0.12)
      // Open, the links are too small to aim at. The navigation and the footer have them too.
      head.style.pointerEvents = apart > 0.35 ? 'none' : ''
    }
    const measure = () => {
      width = head.offsetWidth
      height = head.offsetHeight
      head.style.setProperty('--height', `${height}px`)
      from = whole.offsetTop - parseFloat(getComputedStyle(head).top)
      beside = wideScreen.matches ? text.getBoundingClientRect().right + 8 : 0
      run = (beside ? whole : head.parentElement!).offsetHeight - height
      draw()
    }
    const schedule = () => frame.render(draw)

    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(whole)
    resize.observe(head)
    window.addEventListener('scroll', schedule, { passive: true })
    const unsubscribe = [scroll.on('change', schedule), ahead.on('change', schedule)]
    const close = animate(1, 0, {
      delay: 0.35,
      duration: 1.25,
      ease: [0.65, 0, 0.1, 1],
      onUpdate: (value) => {
        intro = value
        schedule()
      },
    })
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      unsubscribe.forEach((stop) => stop())
      close.stop()
      cancelFrame(draw)
    }
  }, [scroll, ahead, still])

  // Tabbing to a link in the open header closes it first, so that the link can be seen.
  const showLink = (event: FocusEvent) => {
    const open = window.scrollY > window.innerHeight / 10
    if (open && event.target.matches(':focus-visible')) window.scrollTo({ top: 0 })
  }

  return (
    <div ref={stage} id="top" className="relative scroll-mt-14 overflow-clip">
      {/* On small screens the header stays pinned while the text rises over its lower 42%. */}
      <div className="max-lg:after:block max-lg:after:h-[42svh] lg:contents print:after:hidden">
        <div
          ref={header}
          onFocus={showLink}
          className="stack top-[min(3.5rem,100svh-var(--height,0px))] motion-safe:sticky print:static"
        >
          {still ? null : <Hero skin="code" />}
          {still ? null : <Hero skin="outline" />}
          <Hero skin="page" />
        </div>
      </div>
      <About />
    </div>
  )
}
