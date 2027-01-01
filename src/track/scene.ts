import { FLOATS_PER_VERTEX, Mesh, TONE, cross, dot, normalize, subtract } from './mesh'
import {
  BALL_RADIUS,
  GATE,
  TRACK_END,
  TRACK_START,
  ballAt,
  ballsOnTrack,
  gateShut,
  lanePoint,
  type Lane,
  type Vec3,
} from './track'

/** CSS hex colors, so the stylesheet stays the only place that names them. */
export interface Palette {
  ground: string
  shadow: string
  steel: string
  arm: string
  ball: string
  rerouted: string
}

export interface View {
  clock: number
  /** 0 = flat drawing on the page, 1 = standing model. */
  rise: number
  /** Camera angles in radians; a pitch of PI / 2 looks straight down. */
  yaw: number
  pitch: number
  /** Device pixels per world unit. */
  zoom: number
  /** Where the model's center lands, as a fraction of the canvas from its middle. */
  offset: [number, number]
}

const WIRE = 0.04
const HALF_GAUGE = 0.14
/** Height of a ball's center above the rails it rests on. */
const LIFT = Math.sqrt((BALL_RADIUS + WIRE) ** 2 - HALF_GAUGE ** 2)
const SUN = normalize([-0.5, 0.85, -0.25])
/** Middle of the built model; the loop makes it lean to the right. */
const CENTER: Vec3 = [1.1, 1, 0]
const GATE_POST_X = 0.52

// One program draws everything. With uShadow on, the same geometry is flattened
// onto the page along the sun's direction, which gives crisp shadows for free.
const VERTEX = `#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aTone;
layout(location = 3) in vec4 aInstance; // xyz offset, tone shift
uniform mat4 uView;
uniform vec3 uSun, uPivot;
uniform float uRise, uTurn;
uniform bool uShadow;
out vec3 vNormal;
flat out int vTone;
void main() {
  mat2 turn = mat2(cos(uTurn), sin(uTurn), -sin(uTurn), cos(uTurn));
  vec3 p = vec3(turn * aPosition.xy, aPosition.z) + uPivot + aInstance.xyz;
  p.y *= uRise;
  if (uShadow) p = vec3(p.x - uSun.x / uSun.y * p.y, 0.0, p.z - uSun.z / uSun.y * p.y);
  vNormal = vec3(turn * aNormal.xy, aNormal.z);
  vTone = int(aTone + aInstance.w + 0.5);
  gl_Position = uView * vec4(p, 1.0);
}`

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 vNormal;
flat in int vTone;
uniform vec3 uSun, uEye, uGround, uShadowColor, uPalette[4];
uniform float uRise;
uniform bool uShadow;
out vec4 color;
void main() {
  if (uShadow) { color = vec4(uShadowColor, 1.0); return; }
  vec3 n = normalize(vNormal);
  vec3 base = uPalette[vTone];
  bool glossy = vTone >= 2;
  float sun = clamp(max(dot(n, uSun), 0.0) * 1.15 + 0.08, 0.0, 1.0);
  float up = 0.5 + 0.5 * n.y;
  vec3 bounce = glossy ? mix(uGround, vec3(1.0), 0.45) : uGround * 0.92;
  vec3 ambient = mix(bounce, vec3(0.80, 0.86, 0.92), up * up);
  float shine = pow(max(dot(n, normalize(uSun + uEye)), 0.0), glossy ? 70.0 : 30.0);
  vec3 lit = base * (ambient * 0.72 + 0.46 * sun * vec3(1.0, 0.975, 0.92)) + shine * (glossy ? 0.55 : 0.25);
  color = vec4(mix(base, lit, clamp(uRise * 1.4, 0.0, 1.0)), 1.0);
}`

function rgb(hex: string): Vec3 {
  const digits = hex.trim().slice(1)
  const full = digits.length === 3 ? digits.replace(/./g, '$&$&') : digits
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255) as Vec3
}

/** Unit vector across the track, in the horizontal plane. */
function acrossAt(lane: Lane, u: number): Vec3 {
  const along = subtract(lanePoint(lane, u + 0.002), lanePoint(lane, u - 0.002))
  return normalize([along[2], 0, -along[0]])
}

function buildTrack(): Mesh {
  const mesh = new Mesh()
  const railPoint = (lane: Lane, u: number, side: number, drop = 0): Vec3 => {
    const [x, y, z] = lanePoint(lane, u)
    const across = acrossAt(lane, u)
    return [x + across[0] * HALF_GAUGE * side, y - drop, z + across[2] * HALF_GAUGE * side]
  }

  const rails = (lane: Lane, from: number, to: number, steps: number) => {
    for (const side of [-1, 1]) {
      const points = Array.from({ length: steps + 1 }, (_, i) =>
        railPoint(lane, from + ((to - from) * i) / steps, side),
      )
      mesh.tube(points, WIRE, TONE.steel)
    }
  }
  rails(1, TRACK_START, 0, 60)
  rails(1, 1, TRACK_END, 60)
  for (const lane of [0, 1, 2] as const) rails(lane, 0, 1, 170)

  const posts: Record<Lane, number[]> = {
    0: [0.24, 0.38, 0.52, 0.66, 0.82],
    1: [-1.05, -0.8, -0.55, -0.3, 0.24, 0.54, 0.76, 1.06, 1.28, 1.5, 1.72],
    2: [0.24, 0.4, 0.6, 0.84],
  }
  for (const lane of [0, 1, 2] as const) {
    for (const u of posts[lane]) {
      const [x, y, z] = lanePoint(lane, u)
      mesh.tube([[x, 0, z], [x, y - 0.1, z]], 0.03, TONE.steel, 6)
      mesh.tube([railPoint(lane, u, -1, 0.06), railPoint(lane, u, 1, 0.06)], 0.03, TONE.steel, 6)
    }
  }

  // The router: a hoop every ball passes through just before the lanes split.
  const [x, y, z] = lanePoint(1, -0.03)
  const along = normalize(subtract(lanePoint(1, 0), lanePoint(1, -0.06)))
  const across = normalize(cross(along, [0, 1, 0]))
  const upright = cross(across, along)
  const radius = 0.62
  // 48 steps around, plus one more so the two ends overlap and the join disappears.
  const hoop = Array.from({ length: 50 }, (_, i): Vec3 => {
    const angle = (i / 48) * Math.PI * 2
    const offset = (k: number) => (across[k] * Math.cos(angle) + upright[k] * Math.sin(angle)) * radius
    return [x + offset(0), y + LIFT + offset(1), z + offset(2)]
  })
  mesh.tube(hoop, 0.06, TONE.steel, 8)
  mesh.tube([[x, 0, z], [x, y + LIFT - radius, z]], 0.06, TONE.steel, 8)

  const gate = lanePoint(1, GATE)
  mesh.tube([[GATE_POST_X, 0, gate[2]], [GATE_POST_X, gate[1] + 0.42, gate[2]]], 0.045, TONE.steel, 8)
  return mesh
}

/** Orthographic view matrix, column-major. */
function viewMatrix({ yaw, zoom, offset, rise }: View, eye: Vec3, width: number, height: number) {
  const right: Vec3 = [Math.cos(yaw), 0, -Math.sin(yaw)]
  const up = cross(eye, right)
  const sx = (2 * zoom) / width
  const sy = (2 * zoom) / height
  const depth = 1 / 60
  const center: Vec3 = [CENTER[0], CENTER[1] * rise, CENTER[2]]
  return [
    ...[0, 1, 2].flatMap((k) => [right[k] * sx, up[k] * sy, -eye[k] * depth, 0]),
    offset[0] * 2 - dot(right, center) * sx,
    offset[1] * 2 - dot(up, center) * sy,
    dot(eye, center) * depth,
    1,
  ]
}

/** Compiles the scene once and returns its draw function, or null without WebGL 2. */
export function createScene(canvas: HTMLCanvasElement, palette: Palette): ((view: View) => void) | null {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true })
  if (!gl) return null

  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const at = {
    view: uniform('uView'),
    eye: uniform('uEye'),
    pivot: uniform('uPivot'),
    turn: uniform('uTurn'),
    rise: uniform('uRise'),
    shadow: uniform('uShadow'),
  }

  gl.uniform3fv(uniform('uSun'), SUN)
  gl.uniform3fv(uniform('uGround'), rgb(palette.ground))
  gl.uniform3fv(uniform('uShadowColor'), rgb(palette.shadow))
  gl.uniform3fv(
    uniform('uPalette'),
    [palette.steel, palette.arm, palette.ball, palette.rerouted].flatMap(rgb),
  )

  const upload = (mesh: Mesh) => {
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.vertices), gl.STATIC_DRAW)
    const stride = FLOATS_PER_VERTEX * 4
    for (const [location, size, start] of [[0, 3, 0], [1, 3, 3], [2, 1, 6]]) {
      gl.enableVertexAttribArray(location)
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, start * 4)
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh.indices), gl.STATIC_DRAW)
    return { vao, count: mesh.indices.length }
  }

  const track = upload(buildTrack())
  const arm = upload(
    new Mesh()
      .box([-1.06, -0.07, -0.035], [0.1, 0.07, 0.035], TONE.arm)
      .tube([[0, 0, -0.06], [0, 0, 0.06]], 0.12, TONE.steel, 14),
  )
  const ball = upload(new Mesh().sphere(BALL_RADIUS, TONE.ball))

  // Balls take their position from this buffer; everything else reads the constant.
  const instances = new Float32Array(4 * 48)
  const instanceBuffer = gl.createBuffer()
  gl.vertexAttrib4f(3, 0, 0, 0, 0)
  gl.bindVertexArray(ball.vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer)
  gl.bufferData(gl.ARRAY_BUFFER, instances, gl.DYNAMIC_DRAW)
  gl.enableVertexAttribArray(3)
  gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 0, 0)
  gl.vertexAttribDivisor(3, 1)
  gl.enable(gl.DEPTH_TEST)
  gl.polygonOffset(1, 0)

  const gatePoint = lanePoint(1, GATE)

  return (view) => {
    const { width, height } = canvas
    const eye: Vec3 = [
      Math.sin(view.yaw) * Math.cos(view.pitch),
      Math.sin(view.pitch),
      Math.cos(view.yaw) * Math.cos(view.pitch),
    ]
    gl.viewport(0, 0, width, height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniformMatrix4fv(at.view, false, viewMatrix(view, eye, width, height))
    gl.uniform3fv(at.eye, eye)
    gl.uniform1f(at.rise, view.rise)

    const numbers = ballsOnTrack(view.clock)
    numbers.forEach((n, i) => {
      const { point, rerouted } = ballAt(n, view.clock)
      instances.set([point[0], point[1] + LIFT, point[2], rerouted ? 1 : 0], i * 4)
    })
    gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer)
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, instances, 0, numbers.length * 4)

    const drawAll = () => {
      gl.uniform3f(at.pivot, 0, 0, 0)
      gl.uniform1f(at.turn, 0)
      // Wire facets seen edge-on have steep depth; the offset keeps them from
      // speckling the balls in front of them.
      gl.enable(gl.POLYGON_OFFSET_FILL)
      gl.bindVertexArray(track.vao)
      gl.drawElements(gl.TRIANGLES, track.count, gl.UNSIGNED_SHORT, 0)
      gl.disable(gl.POLYGON_OFFSET_FILL)
      gl.bindVertexArray(ball.vao)
      gl.drawElementsInstanced(gl.TRIANGLES, ball.count, gl.UNSIGNED_SHORT, 0, numbers.length)
      gl.uniform3f(at.pivot, GATE_POST_X, gatePoint[1] + LIFT, gatePoint[2])
      gl.uniform1f(at.turn, -1.25 * (1 - gateShut(view.clock)))
      gl.bindVertexArray(arm.vao)
      gl.drawElements(gl.TRIANGLES, arm.count, gl.UNSIGNED_SHORT, 0)
    }

    // Shadows all lie in one plane, so they ignore depth and then reset it.
    gl.uniform1i(at.shadow, 1)
    gl.depthFunc(gl.ALWAYS)
    drawAll()
    gl.clear(gl.DEPTH_BUFFER_BIT)
    gl.uniform1i(at.shadow, 0)
    gl.depthFunc(gl.LEQUAL)
    drawAll()
  }
}
