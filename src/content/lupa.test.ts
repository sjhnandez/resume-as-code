import { describe, expect, it } from 'vitest'
import { content, langs } from './index'
import { lupa } from './lupa'

describe.each(langs)('the Lupa case study in %s', (lang) => {
  const study = lupa[lang]

  it('has a text for every part', () => {
    expect(study.meta.title).toBeTruthy()
    expect(study.meta.description).toBeTruthy()
    expect(study.picture.alt).toBeTruthy()
    expect(study.sections.length).toBeGreaterThan(0)
    for (const section of study.sections) {
      expect(section.title, section.id).toBeTruthy()
      expect(section.text.length, section.id).toBeGreaterThan(0)
      for (const text of [...section.text, ...(section.points ?? [])]) {
        expect(text, section.id).toBeTruthy()
      }
    }
  })

  it('is linked from its project card', () => {
    const card = content[lang].sections.projects.entries.find((entry) => entry.id === 'lupa')
    expect(card?.links?.map((link) => link.href)).toContain(`${content[lang].meta.site}/lupa`)
    // The CV is a separate decision.
    expect(card?.inResume).toBe(false)
  })
})

it('has the same parts in both languages', () => {
  const shape = (lang: 'en' | 'es') =>
    lupa[lang].sections.map(({ id, text, points, link }) => ({
      id,
      texts: text.length,
      points: points?.length,
      // The results are at an address of their own in each language.
      link: link?.href.replace(/\/(en|es)\/evals$/, '/evals'),
    }))
  expect(shape('es')).toEqual(shape('en'))
})
