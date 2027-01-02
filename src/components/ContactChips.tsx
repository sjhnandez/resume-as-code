import { content } from '../content'
import { useLang } from '../lib/lang'
import { iconFor } from './Icons'

const item = 'inline-flex items-center gap-2'
const link = `${item} underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current`

export function ContactChips() {
  const { lang } = useLang()
  const d = content[lang]

  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 wrap-anywhere">
      {d.contacts.map((c) => {
        const Icon = iconFor(c.id)
        const body = (
          <>
            <Icon className="h-4 w-4 shrink-0" />
            {c.label}
          </>
        )
        const isExternal = c.href?.startsWith('http')
        return (
          <li key={c.id}>
            {c.href ? (
              <a
                href={c.href}
                className={link}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
              >
                {body}
              </a>
            ) : (
              <span className={item}>{body}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
