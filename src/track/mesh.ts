import type { Vec3 } from './track'

/** Index into the palette the shader colors by. */
export const TONE = { steel: 0, arm: 1, ball: 2, rerouted: 3 } as const

/** Interleaved position, normal and tone. */
export const FLOATS_PER_VERTEX = 7

const TAU = Math.PI * 2

export const subtract = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
export const normalize = (a: Vec3): Vec3 => {
  const length = Math.hypot(...a) || 1
  return [a[0] / length, a[1] / length, a[2] / length]
}

/** A growing triangle mesh. Every builder appends, so one mesh is one draw call. */
export class Mesh {
  readonly vertices: number[] = []
  readonly indices: number[] = []

  private get count() {
    return this.vertices.length / FLOATS_PER_VERTEX
  }

  /** Round wire along a list of points. */
  tube(points: Vec3[], radius: number, tone: number, sides = 7) {
    const base = this.count
    const steep = Math.abs(normalize(subtract(points[1], points[0]))[1]) > 0.9
    let up: Vec3 = steep ? [1, 0, 0] : [0, 1, 0]
    points.forEach((point, i) => {
      const next = points[Math.min(i + 1, points.length - 1)]
      const along = normalize(subtract(next, points[Math.max(i - 1, 0)]))
      // Each ring starts from the last one's "up", so the wire bends without twisting.
      const side = normalize(cross(along, up))
      up = cross(side, along)
      for (let j = 0; j < sides; j++) {
        const angle = (j / sides) * TAU
        const normal = side.map((s, k) => s * Math.cos(angle) + up[k] * Math.sin(angle))
        this.vertices.push(...point.map((p, k) => p + normal[k] * radius), ...normal, tone)
        if (i === points.length - 1) continue
        const a = base + i * sides + j
        const b = base + i * sides + ((j + 1) % sides)
        this.indices.push(a, a + sides, b, b, a + sides, b + sides)
      }
    })
    return this
  }

  sphere(radius: number, tone: number, around = 28, down = 18) {
    const base = this.count
    for (let y = 0; y <= down; y++) {
      for (let x = 0; x <= around; x++) {
        const a = (x / around) * TAU
        const b = (y / down) * Math.PI
        const normal = [Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)]
        this.vertices.push(...normal.map((n) => n * radius), ...normal, tone)
        if (y === down || x === around) continue
        const i = base + y * (around + 1) + x
        this.indices.push(i, i + 1, i + around + 1, i + 1, i + around + 2, i + around + 1)
      }
    }
    return this
  }

  /** Axis-aligned box between two corners. */
  box(min: Vec3, max: Vec3, tone: number) {
    for (const axis of [0, 1, 2]) {
      for (const sign of [-1, 1]) {
        const base = this.count
        const [u, v] = [(axis + 1) % 3, (axis + 2) % 3]
        for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
          const corner: Vec3 = [0, 0, 0]
          const normal: Vec3 = [0, 0, 0]
          normal[axis] = sign
          corner[axis] = sign < 0 ? min[axis] : max[axis]
          corner[u] = s ? max[u] : min[u]
          corner[v] = t ? max[v] : min[v]
          this.vertices.push(...corner, ...normal, tone)
        }
        this.indices.push(base, base + 1, base + 2, base, base + 2, base + 3)
      }
    }
    return this
  }
}
