import { describe, expect, it } from 'vitest'
import { pose, type Matrix, type Room } from './sheets'

const steps = Array.from({ length: 101 }, (_, i) => i / 100)

/** The corners of a sheet on screen, in pixels from the header's top left corner. */
function corners(width: number, height: number, [a, b, c, d, e, f]: Matrix) {
  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([i, j]) => {
    const [x, y] = [(i * width) / 2, (j * height) / 2]
    return [width / 2 + a * x + c * y + e, height / 2 + b * x + d * y + f]
  })
}

describe.each([
  ['small phone', 320, 606],
  ['phone', 390, 788],
  ['tablet', 820, 1124],
  ['small laptop', 1024, 712],
  ['laptop', 1440, 844],
  ['wide screen', 2560, 1244],
])('the sheets on a %s', (_, width, height) => {
  const whole: Room = { left: 0, right: width, top: 0, bottom: height }
  const beside: Room = { left: width * 0.42, right: width - 32, top: 32, bottom: height - 32 }
  const above: Room = { left: 14, right: width - 14, top: 14, bottom: height * 0.55 }

  it('close into exactly the flat header', () => {
    for (const matrix of pose(width, height, 0, whole)) {
      matrix.forEach((n, i) => expect(n).toBeCloseTo([1, 0, 0, 1, 0, 0][i], 10))
    }
  })

  it.each([
    ['the whole header', whole],
    ['the space beside the text', beside],
    ['the space above the text', above],
  ])('fill %s and never leave it', (_, room) => {
    for (const apart of steps) {
      const all = pose(width, height, apart, room).flatMap((m) => corners(width, height, m))
      const [xs, ys] = [all.map(([x]) => x), all.map(([, y]) => y)]
      const spare = [
        Math.min(...xs) - room.left,
        room.right - Math.max(...xs),
        Math.min(...ys) - room.top,
        room.bottom - Math.max(...ys),
      ]
      expect(Math.min(...spare), `${apart} apart`).toBeGreaterThan(-1e-6)
      // As large as it can be: it touches both sides, or the top and the bottom.
      expect(Math.min(spare[0] + spare[1], spare[2] + spare[3]), `${apart} apart`).toBeCloseTo(0, 6)
    }
  })

  it('stay parallel and evenly spaced, with the page on top', () => {
    for (const apart of steps) {
      const [code, outline, page] = pose(width, height, apart, beside)
      expect(page.slice(0, 5)).toEqual(code.slice(0, 5))
      expect(page.slice(0, 5)).toEqual(outline.slice(0, 5))
      expect(code[5] - outline[5]).toBeCloseTo(outline[5] - page[5], 6)
      if (apart > 0) expect(page[5]).toBeLessThan(outline[5])
    }
  })
})

it.each([
  [1024, 712],
  [1440, 844],
  [2560, 1244],
])('a landscape header of %i x %i shows all of every sheet once open', (width, height) => {
  const [, outline, page] = pose(width, height, 1, { left: width / 2, right: width, top: 0, bottom: height })
  const [a, b, c, d] = page
  // The gap on screen, measured along the height of the sheet itself.
  expect((a * (outline[5] - page[5])) / (a * d - b * c)).toBeGreaterThanOrEqual(height)
})
