/** Pixels, from the top left corner of the header. */
export interface Room {
  left: number
  right: number
  top: number
  bottom: number
}

/** The six numbers of a CSS `matrix()`, applied around the middle of the header. */
export type Matrix = [a: number, b: number, c: number, d: number, e: number, f: number]

/** The header once it is open: tipped back and turned (degrees), and the gap between its sheets. */
const TIP = 62
const TURN = -27
const GAP = 0.5

/**
 * Where to draw the three sheets, bottom one first, when they are `apart` (0 is
 * closed, 1 is open) and have to fill a room.
 *
 * They are seen from far away, without perspective, so that every pose is a flat
 * 2D matrix. Browsers redraw the letters as shapes for those. For a 3D transform
 * they squash a picture of the sheet instead, and its thin lines flicker.
 */
export function pose(width: number, height: number, apart: number, room: Room): Matrix[] {
  const tip = (apart * TIP * Math.PI) / 180
  const turn = (apart * TURN * Math.PI) / 180
  const flat = Math.cos(tip)
  const [sin, cos] = [Math.sin(turn), Math.cos(turn)]
  // How much lower on the screen each sheet sits than the one above it.
  const drop = apart * GAP * Math.min(width, 1.4 * height) * Math.sin(tip)

  const across = width * cos + height * Math.abs(sin)
  const down = (width * Math.abs(sin) + height * cos) * flat + 2 * drop
  const scale = Math.min((room.right - room.left) / across, (room.bottom - room.top) / down)
  const x = (room.left + room.right - width) / 2
  const y = (room.top + room.bottom - height) / 2

  return [1, 0, -1].map((level) => [
    scale * cos,
    scale * sin * flat,
    -scale * sin,
    scale * cos * flat,
    x,
    y + level * drop * scale,
  ])
}
