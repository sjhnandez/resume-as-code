import { useEffect } from 'react'
import { content } from '../content'

/**
 * Keeps <title> and the meta description in sync with the page and its language, and
 * injects a JSON-LD Person record (built from the English content — the
 * canonical identity) for search engines.
 */
export function Seo({ meta }: { meta: { title: string; description: string } }) {

  useEffect(() => {
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [meta])

  useEffect(() => {
    const person = content.en
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: person.name,
      jobTitle: person.role,
      url: person.meta.site,
      email: person.contacts.find((c) => c.id === 'email')?.label,
      sameAs: person.contacts.filter((c) => c.href?.startsWith('http')).map((c) => c.href),
    }
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(jsonLd)
    document.head.append(script)
    return () => script.remove()
  }, [])

  return null
}
