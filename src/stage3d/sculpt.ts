// Лепка. Тело описывается как скульптура: «налепить» форму (с плавным переходом), «вырезать»,
// «покрасить» участок, «примять» поверхность. Получается поле расстояний (SDF), которое затем
// превращается в гладкую сетку методом Surface Nets. Здесь нет three.js — только числа.
//
// Единицы — метры. Отрицательное расстояние — внутри тела.

export type P3 = [number, number, number]

const SPHERE = 0
const ELLIPSOID = 1
const CONE = 2
const BOX = 3
const TORUS = 4
const CYL = 5
const FRUSTUM = 6

const ADD = 0
const SMOOTH = 1
const CUT = 2
const SCUT = 3
const PAINT = 4
const INTER = 5
const BUMP = 6

export type Op = 'add' | 'smooth' | 'cut' | 'scut' | 'paint' | 'inter'
const OPS: Record<Op, number> = { add: ADD, smooth: SMOOTH, cut: CUT, scut: SCUT, paint: PAINT, inter: INTER }

export interface ShapeOpt {
  /** Как форма соединяется с уже налепленным: по умолчанию — плавно (smooth). */
  op?: Op
  /** Радиус плавного перехода, м. */
  k?: number
  /** Цвет участка (для paint — цвет краски). */
  col?: string
  /** Узор участка: 0 — нет; остальное понимает материал. */
  pat?: number
  /** Поворот формы, градусы (порядок X, Y, Z). */
  rot?: P3
  /** Растяжение формы по осям (после поворота). */
  scale?: P3
}

class Shape {
  t = 0
  cx = 0
  cy = 0
  cz = 0
  rot = false
  m0 = 1
  m1 = 0
  m2 = 0
  m3 = 0
  m4 = 1
  m5 = 0
  m6 = 0
  m7 = 0
  m8 = 1
  sx = 1
  sy = 1
  sz = 1
  smin = 1
  scaled = false
  p0 = 0
  p1 = 0
  p2 = 0
  p3 = 0
  p4 = 0
  p5 = 0
  p6 = 0
  p7 = 0
  p8 = 0
  p9 = 0
  // ограничивающая сфера
  bx = 0
  by = 0
  bz = 0
  bR = 0
}

interface Step {
  op: number
  k: number
  s: Shape
  col: number
  pat: number
  fn: ((x: number, y: number, z: number) => number) | null
  /** Вложенная скульптура (со своими вырезами) и пересчёт её цветов в палитру хозяина. */
  sub: Step[] | null
  colMap: number[] | null
}

const rad = (d: number) => (d * Math.PI) / 180

function shapeDist(s: Shape, x: number, y: number, z: number): number {
  let px = x - s.cx
  let py = y - s.cy
  let pz = z - s.cz
  if (s.rot) {
    const qx = s.m0 * px + s.m1 * py + s.m2 * pz
    const qy = s.m3 * px + s.m4 * py + s.m5 * pz
    const qz = s.m6 * px + s.m7 * py + s.m8 * pz
    px = qx
    py = qy
    pz = qz
  }
  if (s.scaled) {
    px /= s.sx
    py /= s.sy
    pz /= s.sz
  }
  let d: number
  switch (s.t) {
    case SPHERE:
      d = Math.sqrt(px * px + py * py + pz * pz) - s.p0
      break
    case ELLIPSOID: {
      const ax = px / s.p0
      const ay = py / s.p1
      const az = pz / s.p2
      const k0 = Math.sqrt(ax * ax + ay * ay + az * az)
      const bx = ax / s.p0
      const by = ay / s.p1
      const bz = az / s.p2
      const k1 = Math.sqrt(bx * bx + by * by + bz * bz)
      d = k1 > 1e-9 ? (k0 * (k0 - 1)) / k1 : -Math.min(s.p0, s.p1, s.p2)
      break
    }
    case CONE: {
      // конус со скруглёнными концами: от начала (центр формы) до b = (p0, p1, p2), радиусы p3 → p4
      const bax = s.p0
      const bay = s.p1
      const baz = s.p2
      const l2 = s.p5
      const rr = s.p6
      const a2 = s.p7
      const il2 = s.p8
      const yy = px * bax + py * bay + pz * baz
      const zz = yy - l2
      const qx = px * l2 - bax * yy
      const qy = py * l2 - bay * yy
      const qz = pz * l2 - baz * yy
      const x2 = qx * qx + qy * qy + qz * qz
      const y2 = yy * yy * l2
      const z2 = zz * zz * l2
      const k = Math.sign(rr) * rr * rr * x2
      if (Math.sign(zz) * a2 * z2 > k) d = Math.sqrt(x2 + z2) * il2 - s.p4
      else if (Math.sign(yy) * a2 * y2 < k) d = Math.sqrt(x2 + y2) * il2 - s.p3
      else d = (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - s.p3
      break
    }
    case BOX: {
      const qx = Math.abs(px) - s.p0
      const qy = Math.abs(py) - s.p1
      const qz = Math.abs(pz) - s.p2
      const ox = Math.max(qx, 0)
      const oy = Math.max(qy, 0)
      const oz = Math.max(qz, 0)
      d = Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(qx, Math.max(qy, qz)), 0) - s.p3
      break
    }
    case TORUS: {
      const q = Math.sqrt(px * px + pz * pz) - s.p0
      d = Math.sqrt(q * q + py * py) - s.p1
      break
    }
    case CYL: {
      const dx = Math.sqrt(px * px + pz * pz) - s.p0
      const dy = Math.abs(py) - s.p1
      const ox = Math.max(dx, 0)
      const oy = Math.max(dy, 0)
      d = Math.min(Math.max(dx, dy), 0) + Math.sqrt(ox * ox + oy * oy) - s.p2
      break
    }
    default: {
      // усечённый конус: высота 2·p0 вдоль Y, радиус p1 внизу, p2 вверху, скругление p3
      const h = s.p0
      const r1 = s.p1
      const r2 = s.p2
      const qx = Math.sqrt(px * px + pz * pz)
      const qy = py
      const k2x = r2 - r1
      const k2y = 2 * h
      const cax = qx - Math.min(qx, qy < 0 ? r1 : r2)
      const cay = Math.abs(qy) - h
      const t = Math.min(1, Math.max(0, ((r2 - qx) * k2x + (h - qy) * k2y) / (k2x * k2x + k2y * k2y)))
      const cbx = qx - r2 + k2x * t
      const cby = qy - h + k2y * t
      const sg = cbx < 0 && cay < 0 ? -1 : 1
      d = sg * Math.sqrt(Math.min(cax * cax + cay * cay, cbx * cbx + cby * cby)) - s.p3
    }
  }
  return s.scaled ? d * s.smin : d
}

/** Скульптура: последовательность операций над глиной. */
export class Clay {
  readonly steps: Step[] = []
  readonly palette: string[] = []
  /** Текущий цвет. */
  private cur = 0
  /** Радиус плавного перехода по умолчанию. */
  k = 0.01

  constructor(base = '#888888') {
    this.cur = this.color(base)
  }

  /** Номер цвета в палитре. */
  color(c: string): number {
    let i = this.palette.indexOf(c)
    if (i < 0) {
      i = this.palette.length
      this.palette.push(c)
    }
    return i
  }

  /** Сменить текущий цвет глины. */
  paintWith(c: string): this {
    this.cur = this.color(c)
    return this
  }

  private push(s: Shape, o: ShapeOpt, R: number): this {
    if (o.rot && (o.rot[0] || o.rot[1] || o.rot[2])) {
      // обратная матрица поворота (X, затем Y, затем Z) = транспонированная
      const [ax, ay, az] = o.rot.map(rad)
      const cx = Math.cos(ax)
      const sx = Math.sin(ax)
      const cy = Math.cos(ay)
      const sy = Math.sin(ay)
      const cz = Math.cos(az)
      const sz = Math.sin(az)
      // R = Rz·Ry·Rx
      const r00 = cz * cy
      const r01 = cz * sy * sx - sz * cx
      const r02 = cz * sy * cx + sz * sx
      const r10 = sz * cy
      const r11 = sz * sy * sx + cz * cx
      const r12 = sz * sy * cx - cz * sx
      const r20 = -sy
      const r21 = cy * sx
      const r22 = cy * cx
      s.rot = true
      s.m0 = r00
      s.m1 = r10
      s.m2 = r20
      s.m3 = r01
      s.m4 = r11
      s.m5 = r21
      s.m6 = r02
      s.m7 = r12
      s.m8 = r22
    }
    let bound = R
    if (o.scale) {
      s.scaled = true
      ;[s.sx, s.sy, s.sz] = o.scale
      s.smin = Math.min(...o.scale)
      bound *= Math.max(...o.scale)
    }
    s.bR = bound
    const op = OPS[o.op ?? 'smooth']
    this.steps.push({ op, k: o.k ?? (op === SMOOTH || op === SCUT ? this.k : 0), s, col: o.col ? this.color(o.col) : this.cur, pat: o.pat ?? 0, fn: null, sub: null, colMap: null })
    return this
  }

  /** Налепить целую скульптуру (с её собственными вырезами) как одну форму: волосы, бороду, складки. */
  group(sub: Clay, o: { op?: Op; k?: number } = {}): this {
    // ограничивающая сфера — вокруг всех налепленных форм вложенной скульптуры
    const parts = sub.steps.filter((st) => st.op === ADD || st.op === SMOOTH)
    if (!parts.length) return this
    let cx = 0
    let cy = 0
    let cz = 0
    for (const st of parts) {
      cx += st.s.bx
      cy += st.s.by
      cz += st.s.bz
    }
    cx /= parts.length
    cy /= parts.length
    cz /= parts.length
    let R = 0
    for (const st of parts) R = Math.max(R, Math.hypot(st.s.bx - cx, st.s.by - cy, st.s.bz - cz) + st.s.bR + st.k)
    const s = this.at([cx, cy, cz])
    s.bR = R
    const op = OPS[o.op ?? 'smooth']
    this.steps.push({
      op,
      k: o.k ?? (op === SMOOTH || op === SCUT ? this.k : 0),
      s,
      col: this.cur,
      pat: 0,
      fn: null,
      sub: sub.steps,
      colMap: sub.palette.map((c) => this.color(c)),
    })
    return this
  }

  private at(c: P3): Shape {
    const s = new Shape()
    ;[s.cx, s.cy, s.cz] = c
    ;[s.bx, s.by, s.bz] = c
    return s
  }

  sphere(c: P3, r: number, o: ShapeOpt = {}): this {
    const s = this.at(c)
    s.t = SPHERE
    s.p0 = r
    return this.push(s, o, r)
  }

  /** Эллипсоид с полуосями r. */
  ell(c: P3, r: P3, o: ShapeOpt = {}): this {
    const s = this.at(c)
    s.t = ELLIPSOID
    ;[s.p0, s.p1, s.p2] = r
    return this.push(s, o, Math.max(...r))
  }

  /** «Капля»: от точки a радиуса ra к точке b радиуса rb (капсула, если радиусы равны). */
  cone(a: P3, b: P3, ra: number, rb: number, o: ShapeOpt = {}): this {
    const s = this.at(a)
    s.t = CONE
    s.p0 = b[0] - a[0]
    s.p1 = b[1] - a[1]
    s.p2 = b[2] - a[2]
    s.p3 = ra
    s.p4 = rb
    const l2 = s.p0 * s.p0 + s.p1 * s.p1 + s.p2 * s.p2
    s.p5 = l2
    s.p6 = ra - rb
    s.p7 = l2 - (ra - rb) * (ra - rb)
    s.p8 = 1 / l2
    s.bx = (a[0] + b[0]) / 2
    s.by = (a[1] + b[1]) / 2
    s.bz = (a[2] + b[2]) / 2
    if (o.rot || o.scale) throw new Error('cone: поворот задаётся концами')
    return this.push(s, o, Math.sqrt(l2) / 2 + Math.max(ra, rb))
  }

  capsule(a: P3, b: P3, r: number, o: ShapeOpt = {}): this {
    return this.cone(a, b, r, r, o)
  }

  /** Брус размером size (полный), скругление round. */
  box(c: P3, size: P3, round = 0, o: ShapeOpt = {}): this {
    const s = this.at(c)
    s.t = BOX
    s.p0 = Math.max(1e-5, size[0] / 2 - round)
    s.p1 = Math.max(1e-5, size[1] / 2 - round)
    s.p2 = Math.max(1e-5, size[2] / 2 - round)
    s.p3 = round
    return this.push(s, o, Math.hypot(size[0], size[1], size[2]) / 2)
  }

  /** Тор вокруг оси Y. */
  torus(c: P3, R: number, r: number, o: ShapeOpt = {}): this {
    const s = this.at(c)
    s.t = TORUS
    s.p0 = R
    s.p1 = r
    return this.push(s, o, R + r)
  }

  /** Цилиндр вдоль Y: радиус r, высота h, скругление кромки round. */
  cyl(c: P3, r: number, h: number, round = 0, o: ShapeOpt = {}): this {
    const s = this.at(c)
    s.t = CYL
    s.p0 = r - round
    s.p1 = h / 2 - round
    s.p2 = round
    return this.push(s, o, Math.hypot(r, h / 2))
  }

  /** Усечённый конус вдоль Y: радиус r1 внизу, r2 вверху, высота h. */
  frustum(c: P3, r1: number, r2: number, h: number, round = 0, o: ShapeOpt = {}): this {
    const s = this.at(c)
    s.t = FRUSTUM
    s.p0 = h / 2 - round
    s.p1 = Math.max(1e-5, r1 - round)
    s.p2 = Math.max(1e-5, r2 - round)
    s.p3 = round
    return this.push(s, o, Math.hypot(Math.max(r1, r2), h / 2))
  }

  /** Примять поверхность: к расстоянию прибавляется fn (складки, морщины). Действует внутри сферы (c, R). */
  bump(c: P3, R: number, fn: (x: number, y: number, z: number) => number): this {
    const s = this.at(c)
    s.bR = R
    this.steps.push({ op: BUMP, k: 0, s, col: 0, pat: 0, fn, sub: null, colMap: null })
    return this
  }

  /** Симметрия: строить дважды — для правой (s = 1) и левой (s = −1) стороны. */
  sym(build: (s: 1 | -1) => void): this {
    build(1)
    build(-1)
    return this
  }
}

// ───────────── вычисление поля ─────────────

let outCol = 0
let outPat = 0

/** Расстояние до формы шага; для вложенной скульптуры заодно запоминается её цвет в точке. */
let subCol = 0
let subPat = 0
function stepDist(st: Step, x: number, y: number, z: number): number {
  if (!st.sub) {
    subCol = st.col
    subPat = st.pat
    return shapeDist(st.s, x, y, z)
  }
  const d = field(st.sub, x, y, z)
  subCol = st.colMap![outCol]
  subPat = outPat
  return d
}

function field(steps: Step[], x: number, y: number, z: number): number {
  let d = 1e9
  let col = 0
  let pat = 0
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i]
    const s = st.s
    const ex = x - s.bx
    const ey = y - s.by
    const ez = z - s.bz
    const lb = Math.sqrt(ex * ex + ey * ey + ez * ez) - s.bR // нижняя граница расстояния до формы
    switch (st.op) {
      case ADD:
        if (lb > d) continue
        {
          const pd = stepDist(st, x, y, z)
          if (pd < d) {
            d = pd
            col = subCol
            pat = subPat
          }
        }
        break
      case SMOOTH: {
        if (lb > d + st.k) continue
        const pd = stepDist(st, x, y, z)
        const k = st.k
        const h = Math.max(k - Math.abs(pd - d), 0) / k
        if (pd < d) {
          col = subCol
          pat = subPat
        }
        d = Math.min(pd, d) - h * h * k * 0.25
        break
      }
      case CUT:
        if (-lb < d) continue
        {
          const pd = stepDist(st, x, y, z)
          if (-pd > d) d = -pd
        }
        break
      case SCUT: {
        if (-lb + st.k < d) continue
        const pd = -stepDist(st, x, y, z)
        const k = st.k
        const h = Math.max(k - Math.abs(pd - d), 0) / k
        d = Math.max(pd, d) + h * h * k * 0.25
        break
      }
      case PAINT:
        if (lb > 0) continue
        if (stepDist(st, x, y, z) < 0) {
          col = subCol
          pat = subPat
        }
        break
      case INTER: {
        const pd = stepDist(st, x, y, z)
        if (pd > d) d = pd
        break
      }
      default:
        // BUMP
        if (lb > 0) continue
        d += st.fn!(x, y, z)
    }
  }
  outCol = col
  outPat = pat
  return d
}

export interface MeshData {
  pos: Float32Array
  nor: Float32Array
  /** Номер цвета палитры у каждой вершины. */
  col: Uint8Array
  pat: Uint8Array
  idx: Uint32Array
}

/**
 * Превратить скульптуру в сетку. lo, hi — границы области, step — шаг решётки (м).
 * Поле считается сначала грубо, потом подробно — только у поверхности.
 */
export function polygonize(clay: Clay, lo: P3, hi: P3, step: number): MeshData {
  const steps = clay.steps
  const nx = Math.ceil((hi[0] - lo[0]) / step) + 1
  const ny = Math.ceil((hi[1] - lo[1]) / step) + 1
  const nz = Math.ceil((hi[2] - lo[2]) / step) + 1
  const F = new Float32Array(nx * ny * nz).fill(NaN)
  const node = (i: number, j: number, k: number) => i + nx * (j + ny * k)
  const val = (i: number, j: number, k: number): number => {
    const n = node(i, j, k)
    let v = F[n]
    if (v !== v) {
      v = field(steps, lo[0] + i * step, lo[1] + j * step, lo[2] + k * step)
      F[n] = v
    }
    return v
  }

  // грубая решётка блоками по B клеток
  const B = 4
  const bx = Math.ceil((nx - 1) / B)
  const by = Math.ceil((ny - 1) / B)
  const bz = Math.ceil((nz - 1) / B)
  const reach = B * step * Math.sqrt(3) * 1.35
  const active: number[] = []
  /** Для каждого блока у поверхности — только те шаги лепки, что могут его касаться. */
  const blockSteps: Step[][] = []
  for (let k = 0; k < bz; k++)
    for (let j = 0; j < by; j++)
      for (let i = 0; i < bx; i++) {
        const i0 = i * B
        const j0 = j * B
        const k0 = k * B
        const i1 = Math.min(i0 + B, nx - 1)
        const j1 = Math.min(j0 + B, ny - 1)
        const k1 = Math.min(k0 + B, nz - 1)
        let near = false
        let sgn = 0
        let dmin = 1e9
        for (const ii of [i0, i1])
          for (const jj of [j0, j1])
            for (const kk of [k0, k1]) {
              const v = val(ii, jj, kk)
              if (Math.abs(v) < reach) near = true
              if (v < dmin) dmin = v
              const sv = v < 0 ? -1 : 1
              if (sgn === 0) sgn = sv
              else if (sgn !== sv) near = true
            }
        if (!near) continue
        active.push(i0, j0, k0, i1, j1, k1)
        // центр и полудиагональ блока; верхняя граница поля внутри блока
        const cx = lo[0] + ((i0 + i1) / 2) * step
        const cy = lo[1] + ((j0 + j1) / 2) * step
        const cz = lo[2] + ((k0 + k1) / 2) * step
        // запас в одну клетку: вершины потом чуть сдвигаются к поверхности
        const half = (Math.hypot(i1 - i0, j1 - j0, k1 - k0) / 2) * step + step
        const upper = dmin + 2 * half
        const list: Step[] = []
        for (const st of steps) {
          const s = st.s
          const L = Math.hypot(cx - s.bx, cy - s.by, cz - s.bz) - s.bR - half
          if (st.op === ADD || st.op === SMOOTH) {
            if (L > upper + st.k) continue
          } else if (st.op === CUT || st.op === SCUT) {
            if (L > st.k + step) continue
          } else if (st.op === PAINT || st.op === BUMP) {
            if (L > step) continue
          }
          list.push(st)
        }
        blockSteps.push(list)
      }

  // вершины — по одной в каждой клетке, через которую проходит поверхность
  const cx = nx - 1
  const cy = ny - 1
  const cellIdx = new Int32Array(cx * cy * (nz - 1)).fill(-1)
  const cell = (i: number, j: number, k: number) => i + cx * (j + cy * k)
  const verts: number[] = []
  const cells: number[] = []
  const vBlock: number[] = []
  const corner = new Float64Array(8)
  const EDGES = [
    [0, 1],
    [2, 3],
    [4, 5],
    [6, 7],
    [0, 2],
    [1, 3],
    [4, 6],
    [5, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ]
  for (let a = 0; a < active.length; a += 6) {
    const i0 = active[a]
    const j0 = active[a + 1]
    const k0 = active[a + 2]
    const i1 = active[a + 3]
    const j1 = active[a + 4]
    const k1 = active[a + 5]
    const local = blockSteps[a / 6]
    const fval = (i: number, j: number, k: number): number => {
      const n = node(i, j, k)
      let v = F[n]
      if (v !== v) {
        v = field(local, lo[0] + i * step, lo[1] + j * step, lo[2] + k * step)
        F[n] = v
      }
      return v
    }
    for (let k = k0; k < k1; k++)
      for (let j = j0; j < j1; j++)
        for (let i = i0; i < i1; i++) {
          let mask = 0
          for (let c = 0; c < 8; c++) {
            const v = fval(i + (c & 1), j + ((c >> 1) & 1), k + ((c >> 2) & 1))
            corner[c] = v
            if (v < 0) mask |= 1 << c
          }
          if (mask === 0 || mask === 255) continue
          let sx = 0
          let sy = 0
          let sz = 0
          let n = 0
          for (const [e0, e1] of EDGES) {
            const v0 = corner[e0]
            const v1 = corner[e1]
            if (v0 < 0 === v1 < 0) continue
            const t = v0 / (v0 - v1)
            sx += (e0 & 1) + ((e1 & 1) - (e0 & 1)) * t
            sy += ((e0 >> 1) & 1) + (((e1 >> 1) & 1) - ((e0 >> 1) & 1)) * t
            sz += ((e0 >> 2) & 1) + (((e1 >> 2) & 1) - ((e0 >> 2) & 1)) * t
            n++
          }
          cellIdx[cell(i, j, k)] = verts.length / 3
          verts.push(lo[0] + (i + sx / n) * step, lo[1] + (j + sy / n) * step, lo[2] + (k + sz / n) * step)
          cells.push(i, j, k)
          vBlock.push(a / 6)
        }
  }

  // грани — на каждом ребре решётки, которое пересекает поверхность
  const idx: number[] = []
  const axes: P3[] = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ]
  for (let c = 0; c < cells.length; c += 3) {
    const i = cells[c]
    const j = cells[c + 1]
    const k = cells[c + 2]
    const a0 = F[node(i, j, k)]
    for (let ax = 0; ax < 3; ax++) {
      const [dx, dy, dz] = axes[ax]
      const a1 = F[node(i + dx, j + dy, k + dz)]
      if (a0 < 0 === a1 < 0) continue
      const [ux, uy, uz] = axes[(ax + 1) % 3]
      const [vx, vy, vz] = axes[(ax + 2) % 3]
      if (i - ux - vx < 0 || j - uy - vy < 0 || k - uz - vz < 0) continue
      const q0 = cellIdx[cell(i, j, k)]
      const q1 = cellIdx[cell(i - ux, j - uy, k - uz)]
      const q2 = cellIdx[cell(i - ux - vx, j - uy - vy, k - uz - vz)]
      const q3 = cellIdx[cell(i - vx, j - vy, k - vz)]
      if (q1 < 0 || q2 < 0 || q3 < 0) continue
      const quad = a0 < 0 ? [q0, q1, q2, q3] : [q0, q3, q2, q1]
      // делим четырёхугольник по короткой диагонали
      const d02 = dist2(verts, quad[0], quad[2])
      const d13 = dist2(verts, quad[1], quad[3])
      if (d02 <= d13) idx.push(quad[0], quad[1], quad[2], quad[0], quad[2], quad[3])
      else idx.push(quad[0], quad[1], quad[3], quad[1], quad[2], quad[3])
    }
  }

  // уточнить вершины по полю, нормали — по его градиенту, цвет — по ближайшему участку
  const nv = verts.length / 3
  const pos = new Float32Array(verts)
  const nor = new Float32Array(nv * 3)
  const col = new Uint8Array(nv)
  const pat = new Uint8Array(nv)
  const e = step * 0.5
  for (let v = 0; v < nv; v++) {
    const local = blockSteps[vBlock[v]]
    let x = pos[v * 3]
    let y = pos[v * 3 + 1]
    let z = pos[v * 3 + 2]
    // градиент поля — нормаль; один шаг вдоль неё — уточнение положения
    const gx = field(local, x + e, y, z) - field(local, x - e, y, z)
    const gy = field(local, x, y + e, z) - field(local, x, y - e, z)
    const gz = field(local, x, y, z + e) - field(local, x, y, z - e)
    const gl = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1
    const nx_ = gx / gl
    const ny_ = gy / gl
    const nz_ = gz / gl
    const d = field(local, x, y, z)
    const m = Math.max(-step * 0.6, Math.min(step * 0.6, d))
    x -= nx_ * m
    y -= ny_ * m
    z -= nz_ * m
    nor[v * 3] = nx_
    nor[v * 3 + 1] = ny_
    nor[v * 3 + 2] = nz_
    pos[v * 3] = x
    pos[v * 3 + 1] = y
    pos[v * 3 + 2] = z
    field(local, x, y, z)
    col[v] = outCol
    pat[v] = outPat
  }
  return { pos, nor, col, pat, idx: new Uint32Array(idx) }
}

function dist2(v: number[], a: number, b: number): number {
  const dx = v[a * 3] - v[b * 3]
  const dy = v[a * 3 + 1] - v[b * 3 + 1]
  const dz = v[a * 3 + 2] - v[b * 3 + 2]
  return dx * dx + dy * dy + dz * dz
}
