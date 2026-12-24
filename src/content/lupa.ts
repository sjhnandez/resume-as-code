import en from '../assets/lupa-en.webp'
import es from '../assets/lupa-es.webp'
import type { Lang, LinkItem } from './types'

export interface CaseStudy {
  /** For <title> and the meta description. */
  meta: { title: string; description: string }
  eyebrow: string
  title: string
  lead: string
  cta: LinkItem
  source: LinkItem
  picture: { src: string; width: number; height: number; alt: string; caption: string }
  sections: { id: string; title: string; text: string[]; points?: string[]; link?: LinkItem }[]
  back: string
}

const APP = 'https://lupa.superseb.xyz'
const REPO = 'https://github.com/sjhnandez/lupa'

/**
 * The case study at /lupa. Site-only, so it isn't in resume/data. Its numbers
 * come from the Lupa repository: docs/evals.md, docs/mutation-testing.md and
 * docs/ai-log.md.
 */
export const lupa: Record<Lang, CaseStudy> = {
  en: {
    meta: {
      title: 'Lupa: a case study',
      description:
        'How Lupa turns a question about spending into a query that ordinary code checks and runs.',
    },
    eyebrow: 'Case study',
    title: 'Lupa',
    lead: 'Ask about your spending in English or Spanish. An AI turns the question into a typed query, and ordinary code checks it and runs it.',
    cta: { label: 'Open Lupa', href: APP },
    source: { label: 'Source code', href: REPO },
    picture: {
      src: en,
      width: 1600,
      height: 1882,
      alt: 'Lupa in English: the question box and the filters, above a chart of one month of spending by category.',
      caption: 'The filters show what was understood, and every one of them can be changed.',
    },
    sections: [
      {
        id: 'idea',
        title: 'The idea',
        text: [
          'Filters are exact but slow to set. A sentence is quick, but it is hard to check what a model made of it. Lupa puts the two together: you ask, the filters fill in, and you see how the question was understood before you trust the answer.',
          'It explores a year and a half of transactions of two made-up people, one in Austin who pays in dollars and one in Barranquilla who pays in Colombian pesos. No real bank data is involved.',
        ],
      },
      {
        id: 'boundary',
        title: 'The model proposes, code decides',
        text: [
          'The model never writes SQL. It returns a small typed object with the period, the categories, the merchants, the amounts and the kind of view. If the question could mean two things it asks which one, and if the data can’t answer it says why.',
        ],
        points: [
          'Ordinary code validates that object, compiles it to SQL and runs it as a database role that can only read.',
          'The same object is in the filters and in the address of the page, so every answer can be edited by hand, shared as a link and reached without the AI.',
          'A button explains a result in a sentence or two. The text stays only if every number in it matches the data.',
        ],
      },
      {
        id: 'evals',
        title: 'Measured, not assumed',
        text: [
          'There are 120 questions and 24 explanations to grade a model on, in both languages and on both people’s data. A question counts as right when its query gives the same result as the expected one, however it is written.',
          'A third of the questions are held back: no prompt changes because of them. The rule that picks the model was written down before there was any result.',
        ],
        link: { label: 'The results', href: `${APP}/en/evals` },
      },
      {
        id: 'cost',
        title: 'Open to anyone, with a capped bill',
        text: [
          'Anyone can ask, so every call to the model has to get past recorded answers, a cache, a bot check, limits for each visitor and a budget of 5 dollars a month kept in the database. When the money runs out, the filters go on working.',
        ],
      },
      {
        id: 'tests',
        title: 'Tests that are tested',
        text: [
          'The query engine is written twice, once in SQL and once in memory, and the two are compared on random queries. Mutation testing then breaks the code on purpose to see whether a test notices: in the last full run the tests caught 3,127 of 3,199 changes, and the other 72 are explained one by one.',
        ],
        link: { label: 'How it is tested', href: `${REPO}/blob/main/docs/testing.md` },
      },
      {
        id: 'authors',
        title: 'Who wrote what',
        text: [
          'Claude Code wrote the app, the data, the tests and the documentation, from a plan and a set of rules that are in the repository. I wrote the part that talks to the model by hand, and Claude Code can’t touch it: its permissions, a hook and a CI job see to that.',
          'I reviewed and merged every pull request until 21 December 2026. Since then Claude Code merges its own, once every check has passed.',
        ],
      },
      {
        id: 'mistakes',
        title: 'What went wrong',
        text: [
          'The repository keeps a log of the mistakes the AI made: how each was caught, and what stops it from happening again, or that nothing does. Three of them:',
        ],
        points: [
          '45 of 71 reference screenshots were taken while the page was still loading. A broken chart would have passed on a phone.',
          'Buttons that disappear when pressed took the keyboard’s place with them, on pages that had passed every automatic accessibility check.',
          'The weekly mutation test failed on its first two runs, and nobody looked.',
        ],
        link: { label: 'The whole log', href: `${REPO}/blob/main/docs/ai-log.md` },
      },
    ],
    back: 'Back to the profile',
  },
  es: {
    meta: {
      title: 'Lupa: caso de estudio',
      description:
        'Cómo Lupa convierte una pregunta sobre gastos en una consulta que código corriente revisa y ejecuta.',
    },
    eyebrow: 'Caso de estudio',
    title: 'Lupa',
    lead: 'Pregunta por tus gastos en español o en inglés. Una IA convierte la pregunta en una consulta con tipos, y código corriente la revisa y la ejecuta.',
    cta: { label: 'Abrir Lupa', href: APP },
    source: { label: 'Código fuente', href: REPO },
    picture: {
      src: es,
      width: 1600,
      height: 1929,
      alt: 'Lupa en español, con el tema oscuro: el cuadro de preguntas y los filtros, sobre un gráfico de los gastos del año mes por mes.',
      caption: 'Los filtros muestran lo que se entendió, y todos se pueden cambiar.',
    },
    sections: [
      {
        id: 'idea',
        title: 'La idea',
        text: [
          'Los filtros son exactos, pero ponerlos toma tiempo. Una frase es rápida, pero cuesta comprobar qué entendió un modelo. Lupa junta las dos cosas: preguntas, los filtros se llenan y ves cómo se entendió la pregunta antes de confiar en la respuesta.',
          'Explora año y medio de movimientos de dos personas inventadas: una en Austin, que paga en dólares, y otra en Barranquilla, que paga en pesos colombianos. No hay datos bancarios reales.',
        ],
      },
      {
        id: 'boundary',
        title: 'El modelo propone, el código decide',
        text: [
          'El modelo nunca escribe SQL. Devuelve un pequeño objeto con tipos: el periodo, las categorías, los comercios, los montos y la clase de vista. Si la pregunta puede significar dos cosas, pregunta cuál, y si los datos no alcanzan para responder, dice por qué.',
        ],
        points: [
          'Código corriente valida ese objeto, lo compila a SQL y lo ejecuta con un rol de base de datos que solo puede leer.',
          'El mismo objeto está en los filtros y en la dirección de la página, así que cada respuesta se puede editar a mano, compartir con un enlace y alcanzar sin la IA.',
          'Un botón explica un resultado en una o dos frases. El texto se queda solo si todos sus números coinciden con los datos.',
        ],
      },
      {
        id: 'evals',
        title: 'Medido, no supuesto',
        text: [
          'Hay 120 preguntas y 24 explicaciones para calificar a un modelo, en los dos idiomas y con los datos de las dos personas. Una pregunta cuenta como correcta cuando su consulta da el mismo resultado que la esperada, esté escrita como esté.',
          'Un tercio de las preguntas está reservado: ningún prompt cambia por ellas. La regla que elige el modelo quedó escrita antes de que hubiera resultados.',
        ],
        link: { label: 'Los resultados', href: `${APP}/es/evals` },
      },
      {
        id: 'cost',
        title: 'Abierto a cualquiera, con un gasto limitado',
        text: [
          'Cualquiera puede preguntar, así que cada llamada al modelo tiene que pasar antes por respuestas grabadas, una caché, una verificación contra bots, límites por visitante y un presupuesto de 5 dólares al mes que se lleva en la base de datos. Cuando se acaba el dinero, los filtros siguen funcionando.',
        ],
      },
      {
        id: 'tests',
        title: 'Pruebas puestas a prueba',
        text: [
          'El motor de consultas está escrito dos veces, en SQL y en memoria, y los dos se comparan con consultas al azar. Después, las pruebas de mutación dañan el código a propósito para ver si alguna prueba se da cuenta: en la última ejecución completa detectaron 3.127 de 3.199 cambios, y los otros 72 están explicados uno por uno.',
        ],
        link: { label: 'Cómo se prueba (en inglés)', href: `${REPO}/blob/main/docs/testing.md` },
      },
      {
        id: 'authors',
        title: 'Quién escribió qué',
        text: [
          'Claude Code escribió la aplicación, los datos, las pruebas y la documentación, a partir de un plan y unas reglas que están en el repositorio. Yo escribí a mano la parte que habla con el modelo, y Claude Code no puede tocarla: lo impiden sus permisos, un hook y un control en CI.',
          'Revisé y fusioné todos los pull requests hasta el 21 de diciembre de 2026. Desde entonces Claude Code fusiona los suyos, cuando han pasado todos los controles.',
        ],
      },
      {
        id: 'mistakes',
        title: 'Lo que salió mal',
        text: [
          'El repositorio lleva un registro de los errores que cometió la IA: cómo se descubrió cada uno y qué evita que se repita, o que nada lo evita. Tres de ellos:',
        ],
        points: [
          '45 de 71 capturas de referencia se tomaron mientras la página aún cargaba. En un teléfono, un gráfico roto habría pasado.',
          'Los botones que desaparecen al pulsarlos se llevaban consigo el lugar del teclado, en páginas que habían pasado todos los controles automáticos de accesibilidad.',
          'La prueba de mutación semanal falló en sus dos primeras ejecuciones, y nadie miró.',
        ],
        link: { label: 'El registro completo (en inglés)', href: `${REPO}/blob/main/docs/ai-log.md` },
      },
    ],
    back: 'Volver al perfil',
  },
}
