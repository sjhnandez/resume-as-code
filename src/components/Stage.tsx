import {
  animate,
  cancelFrame,
  frame,
  transform,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { ui } from '../content/ui'
import { useLang } from '../lib/lang'
import { createScene, type Palette } from '../track/scene'
import { phaseAt, type Phase } from '../track/track'
import { Featured } from './Featured'
import { Hero } from './Hero'

const wideScreen = window.matchMedia('(min-width: 64rem)')

// Scroll progress → clock and camera. The clock runs slower around the middle,
// where the stalled ball changes lanes.
const clockAt = transform([0, 0.46, 0.7, 1], [0.35, 1.06, 1.3, 1.95])
const yawAt = transform([0, 1], [0.42, -0.25])
const pitchAt = transform([0, 1], [0.76, 0.62])
const TOP_DOWN = Math.PI / 2
const phases: Phase[] = ['healthy', 'stalled', 'cooldown', 'recovered']
/** Reduced motion gets one still: the ball in mid-air, which tells the story alone. */
const STILL = 0.58

function readPalette(): Palette {
  const css = getComputedStyle(document.documentElement)
  const color = (name: string) => css.getPropertyValue(`--color-${name}`)
  return {
    ground: color('pool'),
    shadow: color('shade'),
    steel: color('steel'),
    arm: color('ink'),
    ball: color('paper'),
    rerouted: color('signal'),
  }
}

/**
 * Hero and routing-lab share one 3D track. On wide screens it stays pinned
 * beside both while they scroll; on small ones it sits between them.
 */
export function Stage() {
  const { lang } = useLang()
  const t = ui[lang].track
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const still = useReducedMotion() ?? false
  const [phase, setPhase] = useState<Phase>('healthy')
  const [unsupported, setUnsupported] = useState(false)
  // Pinned, the story spans the whole stage. In flow it has to finish while the
  // track is on screen, so there it follows the canvas instead.
  const pinned = useScroll({ target: stage, offset: ['start start', 'end end'] }).scrollYProgress
  const passing = useScroll({ target: canvas, offset: ['start 650px', 'start -100px'] }).scrollYProgress
  const scrolled = useTransform([pinned, passing], ([a, b]: number[]) => (wideScreen.matches ? a : b))
  const progress = useSpring(scrolled, { stiffness: 140, damping: 30, restDelta: 0.0002 })

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    let scene = createScene(element, readPalette())
    if (!scene) {
      setUnsupported(true)
      return
    }
    let intro = still ? 1 : 0

    const draw = () => {
      const at = still ? STILL : progress.get()
      const clock = clockAt(at) - (1 - intro) * 0.3
      const wide = wideScreen.matches
      const { width, height } = element
      // The run is about 9.5 units across and 13 deep; keep both in view. Seen flat
      // from above it is longer, so the camera starts a little further out.
      const zoom = Math.min((wide ? width / 2 : width) / 9.5, height / 13) * (0.84 + 0.16 * intro)
      scene?.({
        clock,
        rise: intro,
        yaw: yawAt(at) * intro,
        pitch: TOP_DOWN + (pitchAt(at) - TOP_DOWN) * intro,
        zoom,
        offset: [wide ? 0.29 : 0, 0],
      })
      setPhase(phaseAt(clock))
    }
    const schedule = () => frame.render(draw)

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      element.width = Math.round(element.clientWidth * ratio)
      element.height = Math.round(element.clientHeight * ratio)
      draw()
    })
    resize.observe(element)

    // On load the track is a flat drawing for a beat, then stands up once.
    const rise = still
      ? undefined
      : animate(0, 1, {
          delay: 0.35,
          duration: 1.6,
          ease: [0.6, 0, 0.2, 1],
          onUpdate: (value) => {
            intro = value
            schedule()
          },
        })
    const unsubscribe = still ? undefined : progress.on('change', schedule)

    const onLost = (event: Event) => event.preventDefault()
    const onRestored = () => {
      scene = createScene(element, readPalette())
      draw()
    }
    element.addEventListener('webglcontextlost', onLost)
    element.addEventListener('webglcontextrestored', onRestored)

    return () => {
      resize.disconnect()
      rise?.stop()
      unsubscribe?.()
      cancelFrame(draw)
      element.removeEventListener('webglcontextlost', onLost)
      element.removeEventListener('webglcontextrestored', onRestored)
    }
  }, [progress, still])

  return (
    <div ref={stage} className="relative overflow-clip bg-pool">
      <Hero />
      <div hidden={unsupported} className="max-lg:mt-4 lg:pointer-events-none lg:absolute lg:inset-0">
        <figure className="lg:sticky lg:top-14 lg:h-[calc(100svh-3.5rem)]">
          <canvas
            ref={canvas}
            role="img"
            aria-label={t.label}
            className="block h-[118vw] max-h-[min(36rem,85svh)] w-full max-lg:mask-y-from-88% lg:h-full lg:max-h-none"
          />
          {/* Every caption shares one cell, so the label keeps its size as they swap.
              On small screens it waits at the bottom edge until the track has scrolled in. */}
          <figcaption className="mx-5 mt-4 grid max-w-[19rem] items-center rounded-sm bg-paper px-4 py-3 text-sm leading-snug text-balance max-lg:sticky max-lg:bottom-4 sm:mx-8 lg:absolute lg:right-8 lg:bottom-8 lg:m-0 lg:w-[16.5rem] xl:right-[max(2rem,calc(50vw-35.5rem))]">
            {phases.map((name) => (
              <span
                key={name}
                className={`[grid-area:1/1] ${name === (still ? 'stalled' : phase) ? '' : 'invisible'}`}
              >
                {t.phases[name]}
              </span>
            ))}
          </figcaption>
        </figure>
      </div>
      <Featured />
    </div>
  )
}
