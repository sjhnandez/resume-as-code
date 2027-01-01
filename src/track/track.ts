/**
 * Choreography for the 3D track beside the hero and routing-lab: a simplified
 * model of how the LiteLLM router behind this server treats a stalled provider
 * (routing-lab scenarios S2 and S5). Each ball is a request, each lane a model.
 *
 * Everything is a pure function of a clock. Scrolling drives the clock, so
 * scrolling back rewinds the story, and track.test.ts can assert its rules.
 *
 * Units: `u` is progress along the track (0 = router, 1 = lanes merge again).
 * Ball `n` sits at `u = clock - n * GAP`.
 */
export type Vec3 = [number, number, number]
export type Lane = 0 | 1 | 2
export type Phase = 'healthy' | 'stalled' | 'cooldown' | 'recovered'

export const BALL_RADIUS = 0.25
/** Spacing between consecutive balls. */
export const GAP = 0.115
/** Where the gate stands on the middle lane. */
export const GATE = 0.37
/** The part of the track that is built; both ends run off the canvas. */
export const TRACK_START = -1.3
export const TRACK_END = 2.3

/** The ball that meets the shut gate and hops to the left lane. */
export const HOPPER = 7
/** The first ball sent down the middle lane again. */
export const RETURNER = 12

const HOP_TIME = 0.17
const SHUT_AT = HOPPER * GAP + GATE - 0.1
const HOP_AT = HOPPER * GAP + GATE - 0.065
const OPEN_AT = RETURNER * GAP + 0.1

const LENGTH = 12.5
const LANE_X = [-2.5, 0, 2.3] as const

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (from: number, to: number, x: number) => {
  const t = clamp01((x - from) / (to - from))
  return t * t * (3 - 2 * t)
}

/** Center line of a lane: x across, y up, z toward the viewer. */
export function lanePoint(lane: Lane, u: number): Vec3 {
  const spread = smooth(0, 0.26, u) - smooth(0.76, 1, u)
  let x = LANE_X[lane] * spread
  let y = 0.5 + 3.3 * (1 - smooth(-1.1, 1.7, u))
  let z = (u - 0.5) * LENGTH

  if (lane === 0) {
    // A bridge: climbs over the middle of the run and comes back down.
    y += smooth(0.2, 0.52, u) - smooth(0.52, 0.86, u)
  }
  if (lane === 2) {
    // One downhill loop, steep enough to clear the rail it crosses.
    const turn = 2 * Math.PI * smooth(0.26, 0.8, u)
    x += 1.3 * (1 - Math.cos(turn))
    z += 1.56 * Math.sin(turn)
    y += 0.7 * smooth(0, 0.32, u) - 1.35 * smooth(0.34, 0.74, u) + 0.65 * smooth(0.74, 1, u)
  }
  return [x, y, z]
}

/** Which lane the router picks. It skips the middle lane while that lane cools down. */
export function laneFor(n: number): Lane {
  const inCooldown = n > HOPPER && n < RETURNER
  if (inCooldown) return n % 2 === 0 ? 0 : 2
  return (((n % 3) + 3) % 3) as Lane
}

/** 0 = gate open, 1 = gate shut. */
export function gateShut(clock: number): number {
  return smooth(SHUT_AT - 0.06, SHUT_AT, clock) - smooth(OPEN_AT, OPEN_AT + 0.07, clock)
}

export function phaseAt(clock: number): Phase {
  if (clock < SHUT_AT) return 'healthy'
  if (clock < HOP_AT + HOP_TIME) return 'stalled'
  return clock < OPEN_AT ? 'cooldown' : 'recovered'
}

/** Where a ball touches the track (or the air, mid-hop). */
export function ballAt(n: number, clock: number): { point: Vec3; rerouted: boolean } {
  const u = clock - n * GAP
  const point = lanePoint(laneFor(n), u)
  if (n !== HOPPER || clock <= HOP_AT) return { point, rerouted: false }

  const t = clamp01((clock - HOP_AT) / HOP_TIME)
  const landing = lanePoint(0, u)
  return {
    point: [
      point[0] + (landing[0] - point[0]) * t,
      point[1] + (landing[1] - point[1]) * t + 6 * t * (1 - t),
      point[2] + (landing[2] - point[2]) * t,
    ],
    rerouted: true,
  }
}

/** Numbers of every ball currently on the track, front to back. */
export function ballsOnTrack(clock: number): number[] {
  const first = Math.ceil((clock - TRACK_END) / GAP)
  const last = Math.floor((clock - TRACK_START) / GAP)
  return Array.from({ length: last - first + 1 }, (_, i) => first + i)
}
