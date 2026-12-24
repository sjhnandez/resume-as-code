import { describe, expect, it } from 'vitest'
import { pageFor } from './route'

describe('pageFor', () => {
  it('finds the case study, with or without a slash at the end', () => {
    expect(pageFor('/lupa')).toBe('lupa')
    expect(pageFor('/lupa/')).toBe('lupa')
  })

  it('shows the profile everywhere else', () => {
    for (const path of ['/', '/index.html', '/lupa/more', '/lupas', '/about']) {
      expect(pageFor(path), path).toBe('home')
    }
  })
})
