import type { Phase } from '../track/track'
import type { Lang } from './types'

/** UI chrome strings (navigation, buttons) — content itself lives in the JSON. */
export interface UiStrings {
  skip: string
  navLabel: string
  /** Link back to the homelab launcher (portal.superseb.xyz). */
  portal: string
  nav: {
    lab: string
    about: string
    experience: string
    projects: string
    skills: string
    education: string
  }
  lang: {
    label: string
    en: string
    es: string
  }
  /** Said right before the name. */
  hero: {
    greeting: string
  }
  /** The 3D track beside the hero: a text alternative and one caption per phase. */
  track: {
    label: string
    phases: Record<Phase, string>
  }
  cv: {
    download: string
    other: string
  }
  footer: {
    backToTop: string
  }
}

export const ui: Record<Lang, UiStrings> = {
  en: {
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    portal: 'Return to portal',
    nav: {
      lab: 'routing-lab',
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
    },
    lang: { label: 'Language', en: 'EN', es: 'ES' },
    hero: { greeting: "Hello, I'm" },
    track: {
      label:
        'A rolling-ball track with three lanes. A gate shuts on the middle lane, the ball that meets it hops to the next lane, later balls go around, and then the lane reopens.',
      phases: {
        healthy: 'Each ball is a request, the hoop is the router, and each lane is an AI model.',
        stalled: 'One model stalls. Its request moves to another lane.',
        cooldown: 'While that model cools down, new requests go around it.',
        recovered: 'When the cooldown ends, requests return to it.',
      },
    },
    cv: { download: 'Download CV', other: 'CV in Spanish' },
    footer: {
      backToTop: 'Back to top',
    },
  },
  es: {
    skip: 'Saltar al contenido',
    navLabel: 'Navegación principal',
    portal: 'Volver al portal',
    nav: {
      lab: 'routing-lab',
      about: 'Perfil',
      experience: 'Experiencia',
      projects: 'Proyectos',
      skills: 'Habilidades',
      education: 'Educación',
    },
    lang: { label: 'Idioma', en: 'EN', es: 'ES' },
    hero: { greeting: 'Hola, soy' },
    track: {
      label:
        'Una pista de bolas con tres carriles. Una barrera cierra el carril central, la bola que llega a ella salta al carril de al lado, las siguientes lo evitan y después el carril se reabre.',
      phases: {
        healthy: 'Cada bola es una solicitud, el aro es el router y cada carril es un modelo de IA.',
        stalled: 'Un modelo se bloquea. Su solicitud pasa a otro carril.',
        cooldown: 'Mientras ese modelo está en pausa, las nuevas solicitudes lo evitan.',
        recovered: 'Cuando termina la pausa, el modelo vuelve a recibir solicitudes.',
      },
    },
    cv: { download: 'Descargar CV', other: 'CV en inglés' },
    footer: {
      backToTop: 'Volver arriba',
    },
  },
}
