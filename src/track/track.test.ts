import { describe, expect, it } from 'vitest'
import {
  BALL_RADIUS,
  GAP,
  GATE,
  HOPPER,
  RETURNER,
  ballAt,
  ballsOnTrack,
  gateShut,
  laneFor,
  lanePoint,
  phaseAt,
} from './track'

// The figure claims to show what the router does, so its rules are asserted
// here over the whole story instead of trusted to look right.
const clocks = Array.from({ length: 401 }, (_, i) => i * 0.005)
const distance = (a: readonly number[], b: readonly number[]) =>
  Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

describe('track choreography', () => {
  it('splits at the router and merges again, so no request is lost', () => {
    for (const u of [-1, -0.4, 0, 1, 1.5, 2]) {
      expect(distance(lanePoint(0, u), lanePoint(1, u))).toBeLessThan(1e-9)
      expect(distance(lanePoint(2, u), lanePoint(1, u))).toBeLessThan(1e-9)
    }
  })

  it('never lets two balls touch', () => {
    for (const clock of clocks) {
      const points = ballsOnTrack(clock).map((n) => ballAt(n, clock).point)
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          expect(distance(points[i], points[j]), `clock ${clock}`).toBeGreaterThan(2 * BALL_RADIUS)
        }
      }
    }
  })

  it('never rolls a ball through the shut gate', () => {
    for (const n of ballsOnTrack(1)) {
      if (laneFor(n) !== 1 || n === HOPPER) continue
      expect(gateShut(n * GAP + GATE), `ball ${n}`).toBe(0)
    }
    expect(gateShut(HOPPER * GAP + GATE)).toBe(1)
  })

  it('reroutes only the ball that met the gate, and lands it on the left lane', () => {
    const rerouted = new Set(
      clocks.flatMap((clock) => ballsOnTrack(clock).filter((n) => ballAt(n, clock).rerouted)),
    )
    expect([...rerouted]).toEqual([HOPPER])
    expect(laneFor(HOPPER)).toBe(1)
    const landed = HOPPER * GAP + 0.6
    expect(distance(ballAt(HOPPER, landed).point, lanePoint(0, 0.6))).toBeLessThan(1e-9)
  })

  it('keeps new balls off the stalled lane until it has recovered', () => {
    for (let n = HOPPER + 1; n < RETURNER; n++) expect(laneFor(n)).not.toBe(1)
    const after = Array.from({ length: 3 }, (_, i) => laneFor(RETURNER + i))
    expect(after).toContain(1)
  })

  it('tells the story in order', () => {
    const seen = clocks.map(phaseAt).filter((phase, i, all) => phase !== all[i - 1])
    expect(seen).toEqual(['healthy', 'stalled', 'cooldown', 'recovered'])
  })
})
