// Железная дорога: путь (шпалы, рельсы, балласт), паровоз с тендером и пассажирский вагон
// (снаружи). Ими пользуются вокзал (station.ts) и все сцены, где виден поезд.
//
// Оси: поезд идёт вдоль X, голова паровоза смотрит в +X. Начало координат детали — середина
// на уровне головки рельса (y = 0), z = 0 — ось пути; ближний к зрителю борт — +Z.

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, roofTin, speckle, stains } from '../../../../src/stage3d/textures'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#b8321f'

/** Колея (половина): рельсы — на z = ±GAUGE. */
export const GAUGE = 0.76

/** Цилиндр вдоль оси X — от a до b (радиусы ra, rb на концах). */
export function xcyl(k: Kit, ra: number, rb: number, a: number, b: number, y: number, z: number, m: THREE.Material, parent?: THREE.Object3D, seg = 14, cast = true): THREE.Mesh {
  return k.cyl(rb, ra, b - a, m, a, y, z, { parent, rz: -90, seg, cast })
}

// ───────────── путь ─────────────

/** Балласт, шпалы и рельсы от x0 до x1 по оси z. Всё запекается. */
export function track(k: Kit, x0: number, x1: number, z: number, y = 0): THREE.Group {
  const g = k.group(0, y, z)
  const ballast = canvasTex('rail-ballast', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6e665a'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 2600; i++) {
      const v = 70 + rnd() * 90
      ctx.fillStyle = `rgb(${v},${v * 0.95},${v * 0.86})`
      const s = 1.5 + rnd() * 4
      ctx.fillRect(rnd() * w, rnd() * h, s, s * (0.6 + rnd() * 0.6))
    }
    stains(ctx, w, h, rnd, 10, 0.25, 0.2)
  })
  const len = x1 - x0
  k.box(len, 0.16, 3.4, k.texN(ballast, len / 2.5, 1.4, { rough: 1 }), (x0 + x1) / 2, -0.36, 0, { parent: g })
  const sleeper = k.mat('#3a2e24', { rough: 1 })
  for (let x = x0 + 0.3; x < x1; x += 0.62) k.box(0.22, 0.14, 2.6, sleeper, x, -0.2, (k.rnd() - 0.5) * 0.05, { parent: g, ry: (k.rnd() - 0.5) * 2 })
  const rail = k.mat('#5c5650', { rough: 0.35, metal: 0.75 })
  const head = k.mat('#a8a49c', { rough: 0.25, metal: 0.9 })
  for (const s of [-1, 1]) {
    k.box(len, 0.13, 0.07, rail, (x0 + x1) / 2, -0.13, s * GAUGE, { parent: g })
    k.box(len, 0.025, 0.075, head, (x0 + x1) / 2, -0.012, s * GAUGE, { parent: g, cast: false })
  }
  k.bake(g)
  return g
}

// ───────────── колёса ─────────────

const wheelProto = new WeakMap<Kit, Map<string, THREE.Group>>()
/** Колесо со спицами, бандажом и противовесом; ось колеса — Z. Лепится один раз, дальше — копии. */
function wheel(k: Kit, r: number, paint: string, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
  let byKey = wheelProto.get(k)
  if (!byKey) wheelProto.set(k, (byKey = new Map()))
  const key = r.toFixed(3) + paint
  let proto = byKey.get(key)
  if (!proto) {
    const m = k.mat(paint, { rough: 0.5, metal: 0.2 })
    const tyre = k.mat('#2a2826', { rough: 0.4, metal: 0.6 })
    proto = new THREE.Group()
    const disc = k.cyl(r * 0.86, r * 0.86, 0.06, m, 0, 0, -0.03, { parent: proto, rx: 90, seg: 20 })
    disc.castShadow = true
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.93, r * 0.075, 6, 26), tyre)
    proto.add(rim)
    k.cyl(r * 0.16, r * 0.16, 0.14, tyre, 0, 0, -0.07, { parent: proto, rx: 90 })
    // спицы — рельефом на диске (по ним видно, что колесо вертится)
    for (let i = 0; i < 6; i++) {
      const sp = k.group(0, 0, 0.035, { parent: proto, rz: i * 30 })
      k.box(r * 0.11, r * 1.6, 0.03, tyre, 0, -r * 0.8, 0, { parent: sp, cast: false })
    }
    // противовес
    k.extrude(
      Array.from({ length: 9 }, (_, i) => {
        const a = (-50 + i * 12.5) * D2R
        return [Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8] as [number, number]
      }).concat([[0, -r * 0.3]]),
      0.03,
      tyre,
      0,
      0,
      0.075,
      { parent: proto, cast: false },
    )
    k.bake(proto)
    byKey.set(key, proto)
  }
  const g = proto.clone()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}

// ───────────── паровоз ─────────────

export interface Loco {
  root: THREE.Group
  /** Колёса — вращаются по пройденному пути. */
  wheels: { g: THREE.Group; r: number }[]
  /** Дышла (спарники): ходят по кругу вместе с пальцами кривошипов. */
  rods: THREE.Object3D[]
  /** Верх трубы и свисток — в координатах паровоза. */
  stack: V3
  whistle: V3
  /** Стёкла фонарей: светятся вечером и ночью. */
  lamps: THREE.Mesh[]
  /** Отсвет топки в будке машиниста. */
  fire: THREE.Mesh
}

/**
 * Паровоз с тендером (вроде «овечки» серии О): четыре сцепных оси, высокая труба, сухопарник,
 * будка машиниста, красный буферный брус и красные колёса. Длина — от −11,4 (зад тендера) до +5,2.
 */
export function locomotive(k: Kit, parent?: THREE.Object3D): Loco {
  const root = k.group(0, 0, 0, { parent })
  const g = k.group(0, 0, 0, { parent: root })
  const black = k.mat('#1e1d1c', { rough: 0.45, metal: 0.35 })
  const blackM = k.mat('#2a2826', { rough: 0.6, metal: 0.25 })
  const red = k.mat(RED, { rough: 0.55 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const steel = k.mat('#8a8680', { rough: 0.35, metal: 0.8 })
  // рама и площадки
  k.box(9.4, 0.5, 1.12, red, -0.1, 0.78, 0, { parent: g })
  k.box(9.6, 0.06, 2.7, blackM, -0.1, 1.5, 0, { parent: g })
  k.box(9.6, 0.12, 0.06, red, -0.1, 1.42, 1.36, { parent: g })
  k.box(9.6, 0.12, 0.06, red, -0.1, 1.42, -1.36, { parent: g })
  // котёл с медными бандажами
  xcyl(k, 0.74, 0.74, -2.42, 3.6, 2.42, 0, black, g, 22)
  for (const x of [-1.6, 0.0, 1.6, 3.1]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.745, 0.018, 6, 28), brass)
    band.rotation.y = Math.PI / 2
    band.position.set(x, 2.42, 0)
    g.add(band)
  }
  // дымовая коробка, дверца, труба
  xcyl(k, 0.8, 0.8, 3.3, 4.45, 2.42, 0, blackM, g, 22)
  xcyl(k, 0.66, 0.62, 4.45, 4.53, 2.42, 0, black, g, 22)
  k.ball(0.06, brass, 4.56, 2.42, 0, { parent: g })
  for (const a of [0, 90, 180, 270]) k.box(0.04, 0.08, 0.2, steel, 4.53, 2.38 + Math.cos(a * D2R) * 0.45, Math.sin(a * D2R) * 0.45, { parent: g })
  k.lathe(
    [
      [0.001, 0],
      [0.27, 0],
      [0.24, 0.2],
      [0.22, 1.2],
      [0.26, 1.42],
      [0.34, 1.52],
      [0.3, 1.56],
      [0.2, 1.48],
      [0.001, 1.46],
    ],
    black,
    4.0,
    3.1,
    0,
    { parent: g },
  )
  // сухопарник и песочница
  k.lathe([[0.001, 0], [0.42, 0], [0.38, 0.32], [0.3, 0.46], [0.14, 0.53], [0.001, 0.54]], brass, 1.2, 3.05, 0, { parent: g })
  k.lathe([[0.001, 0], [0.34, 0], [0.31, 0.24], [0.22, 0.36], [0.001, 0.4]], black, -0.4, 3.08, 0, { parent: g })
  // свисток и предохранительные клапаны
  k.cyl(0.05, 0.06, 0.32, brass, -1.65, 3.1, 0, { parent: g })
  k.cyl(0.07, 0.07, 0.12, brass, -1.65, 3.42, 0, { parent: g })
  k.cyl(0.035, 0.04, 0.26, brass, -1.25, 3.1, 0.18, { parent: g })
  k.cyl(0.035, 0.04, 0.26, brass, -1.25, 3.1, -0.18, { parent: g })
  // поручни вдоль котла
  for (const s of [-1, 1]) {
    xcyl(k, 0.015, 0.015, -2.2, 3.8, 2.72, s * 0.86, brass, g, 6, false)
    for (const x of [-1.8, 0.4, 2.6]) k.box(0.02, 0.2, 0.06, steel, x, 2.62, s * 0.82, { parent: g, cast: false })
  }
  // цилиндры и золотниковые коробки
  for (const s of [-1, 1]) {
    xcyl(k, 0.32, 0.32, 2.4, 3.5, 1.12, s * 1.06, blackM, g, 16)
    k.box(0.9, 0.42, 0.3, black, 2.95, 1.34, s * 0.88, { parent: g })
  }
  // будка машиниста
  const cabW = 2.8
  k.box(2.4, 2.3, 0.08, black, -3.6, 1.55, cabW / 2 - 0.04, { parent: g })
  k.box(2.4, 2.3, 0.08, black, -3.6, 1.55, -cabW / 2 + 0.04, { parent: g })
  k.box(0.08, 2.3, cabW, black, -2.42, 1.55, 0, { parent: g })
  const cabWin = k.mat('#2a2f32', { rough: 0.2, metal: 0.3 })
  for (const s of [-1, 1]) k.plane(0.7, 0.6, cabWin, -3.2, 3.15, s * (cabW / 2 + 0.004), { parent: g, ry: s > 0 ? 0 : 180 })
  k.box(2.9, 0.12, cabW + 0.24, blackM, -3.6, 3.85, 0, { parent: g })
  k.box(2.7, 0.18, cabW - 0.2, blackM, -3.6, 3.97, 0, { parent: g })
  // буферный брус, буфера
  k.box(0.22, 0.46, 2.7, red, 4.82, 0.62, 0, { parent: g })
  for (const s of [-1, 1]) {
    xcyl(k, 0.09, 0.09, 4.93, 5.15, 0.85, s * 0.88, steel, g)
    xcyl(k, 0.2, 0.2, 5.15, 5.2, 0.85, s * 0.88, steel, g)
  }
  // номер на будке
  const plate = canvasTex('loco-no', 256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#1a1918'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    ctx.fillStyle = '#c9a24a'
    ctx.font = "700 54px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('О-5121', w / 2, h / 2 + 3)
  })
  k.plane(0.9, 0.34, k.mat('#ffffff', { map: plate, rough: 0.6 }), -3.6, 2.35, cabW / 2 + 0.008, { parent: g })
  k.bake(g)
  // отсвет топки — в проёме будки
  const fire = k.plane(0.5, 0.42, k.glow('#ff8a3a', 0.85), -4.6, 2.05, cabW / 2 - 0.12, { parent: root })

  // фонари на брусе и на дымовой коробке
  const lamps: THREE.Mesh[] = []
  const lampAt = (x: number, y: number, z: number) => {
    k.box(0.22, 0.28, 0.22, blackM, x, y, z, { parent: root })
    k.cyl(0.07, 0.09, 0.08, blackM, x, y + 0.28, z, { parent: root })
    lamps.push(k.plane(0.15, 0.15, k.glow('#fff1c4'), x + 0.116, y + 0.14, z, { parent: root, ry: 90 }))
  }
  lampAt(4.82, 1.08, 1.0)
  lampAt(4.82, 1.08, -1.0)
  lampAt(4.56, 3.28, 0)

  // колёса: четыре сцепные оси и бегунок; тендер — три оси
  const wheels: Loco['wheels'] = []
  for (const x of [-2.1, -0.8, 0.5, 1.8]) for (const s of [-1, 1]) wheels.push({ g: wheel(k, 0.62, RED, root, x, 0.62, s * 0.8), r: 0.62 })
  for (const s of [-1, 1]) wheels.push({ g: wheel(k, 0.42, RED, root, 3.7, 0.42, s * 0.8), r: 0.42 })
  // дышла: брус по пальцам кривошипов
  const rods: THREE.Object3D[] = []
  for (const s of [-1, 1]) {
    const rod = k.group(0, 0.62, s * 0.93, { parent: root })
    k.box(4.1, 0.1, 0.05, steel, -0.15, -0.05, 0, { parent: rod })
    for (const x of [-2.1, -0.8, 0.5, 1.8]) k.cyl(0.05, 0.05, 0.08, steel, x, 0, -0.04, { parent: rod, rx: 90 })
    k.bake(rod)
    rods.push(rod)
  }

  // тендер
  const t = k.group(-8.3, 0, 0, { parent: root })
  k.box(5.9, 0.4, 1.1, red, 0, 0.62, 0, { parent: t })
  k.box(6.0, 1.7, 2.7, black, 0, 1.02, 0, { parent: t })
  k.box(6.1, 0.08, 2.8, blackM, 0, 2.72, 0, { parent: t })
  k.box(6.0, 0.1, 0.04, red, 0, 1.02, 1.37, { parent: t })
  const coal = k.mat('#141312', { rough: 0.85, metal: 0.1 })
  for (let i = 0; i < 10; i++) k.ball(0.55 + k.rnd() * 0.3, coal, -2.2 + i * 0.5, 2.62, (k.rnd() - 0.5) * 1.2, { parent: t, scale: [1, 0.45, 1.1] })
  k.box(0.2, 0.46, 2.7, red, -3.0, 0.62, 0, { parent: t })
  k.bake(t)
  for (const x of [-1.8, 0, 1.8]) for (const s of [-1, 1]) wheels.push({ g: wheel(k, 0.47, RED, t, x, 0.47, s * 0.8), r: 0.47 })

  return { root, wheels, rods, stack: [4.0, 4.7, 0], whistle: [-1.65, 3.6, 0], lamps, fire }
}

/** Повернуть колёса и дышла паровоза на путь dist (м). */
export function rollLoco(L: Loco, dist: number): void {
  for (const w of L.wheels) w.g.rotation.z = -dist / w.r
  const a = -dist / 0.62
  for (const r of L.rods) {
    r.position.x = Math.sin(a) * 0.26
    r.position.y = 0.62 - Math.cos(a) * 0.26
  }
}

// ───────────── вагон ─────────────

/** Длина вагона с площадками и шаг между вагонами в составе. */
export const CAR_LEN = 13.9
export const CAR_PITCH = 14.45
/** Окна ближнего борта (по оси вагона) и их размеры. */
export const CAR_WINDOWS = Array.from({ length: 10 }, (_, i) => -5.4 + i * 1.2)
export const CAR_WIN = { y0: 2.28, h: 0.78, w: 0.62 }
/** Пол вагона над головкой рельса; подножки площадок (x — от середины вагона); полуширина кузова. */
export const CAR_FLOOR = 1.26
export const CAR_STEPS = [-6.58, 6.58]
export const CAR_HALF = 1.5

export interface Carriage {
  root: THREE.Group
  wheels: { g: THREE.Group; r: number }[]
  /** Глубь вагона за окнами: днём тёмная (dim), вечером светится (glow). */
  glow: THREE.Mesh
  dim: THREE.Mesh
}

/** Глубь вагона за окнами: полки, узлы, головы пассажиров, свеча в фонаре. */
function insideTex(lit: boolean): THREE.CanvasTexture {
  return canvasTex('car-inside-' + (lit ? 'lit' : 'dim'), 1024, 128, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    if (lit) {
      g.addColorStop(0, '#5a3a1c')
      g.addColorStop(0.45, '#e2a45a')
      g.addColorStop(1, '#8a5a2c')
    } else {
      g.addColorStop(0, '#2a2420')
      g.addColorStop(0.5, '#4a3e32')
      g.addColorStop(1, '#2e2620')
    }
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = lit ? 'rgba(40,22,10,0.85)' : 'rgba(16,12,10,0.8)'
    // полки и перегородки
    for (let x = 0; x < w; x += 102) {
      ctx.fillRect(x, 0, 6, h)
      ctx.fillRect(x, h * 0.22, 102, 5)
    }
    // узлы на полках, головы и плечи пассажиров
    for (let i = 0; i < 26; i++) {
      ctx.beginPath()
      ctx.ellipse(rnd() * w, h * 0.16, 10 + rnd() * 18, 7 + rnd() * 6, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let i = 0; i < 22; i++) {
      const x = 20 + rnd() * (w - 40)
      const y = h * (0.52 + rnd() * 0.12)
      ctx.beginPath()
      ctx.arc(x, y, 9 + rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(x, y + 26, 20 + rnd() * 6, 16, 0, Math.PI, 0)
      ctx.fill()
      if (rnd() < 0.3) ctx.fillRect(x - 12, y - 14, 24, 5)
    }
    if (lit)
      for (let x = 51; x < w; x += 204) {
        const rg = ctx.createRadialGradient(x, h * 0.35, 0, x, h * 0.35, 46)
        rg.addColorStop(0, 'rgba(255,236,190,0.9)')
        rg.addColorStop(1, 'rgba(255,200,120,0)')
        ctx.fillStyle = rg
        ctx.fillRect(x - 46, 0, 92, h)
      }
    speckle(ctx, w, h, rnd, 1600, 0.12)
  })
}

/**
 * Пассажирский вагон: деревянный кузов, крашенный в зелёный, крыша с фонарём (надстройкой с форточками),
 * открытые площадки с подножками и перилами, две тележки. Ближний борт — с окнами насквозь:
 * за ними видна глубь вагона (вечером она светится) — и тот, кто сидит у окна.
 */
export function carriage(k: Kit, o: { color?: string; parent?: THREE.Object3D } = {}): Carriage {
  const root = k.group(0, 0, 0, { parent: o.parent })
  const g = k.group(0, 0, 0, { parent: root })
  const paint = o.color ?? '#4e6e50'
  const L = 12.4
  const W = CAR_HALF
  const yF = CAR_FLOOR
  const yE = 3.9
  const ptex = planks(paint, { dir: 'v', n: 16, worn: 0.45, key: 'car-' + paint })
  const bodyBox = k.texN(ptex, 6, 1, { rough: 0.7 })
  const bodyWall = k.tex(ptex, [2.0, 2.7], { rough: 0.7 })
  const dark = k.mat('#1e1c1a', { rough: 0.7, metal: 0.2 })
  const trim = k.mat('#c9b88a', { rough: 0.6 })
  const steel = k.mat('#6a6660', { rough: 0.4, metal: 0.7 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })
  const roofM = k.texN(roofTin('#4a4844'), 6, 1, { rough: 0.7, metal: 0.3 })
  // ближний борт — стена с окнами насквозь
  const holes = CAR_WINDOWS.map((x) => {
    const x0 = x + L / 2 - CAR_WIN.w / 2
    const y0 = CAR_WIN.y0 - yF
    return [
      [x0, y0],
      [x0, y0 + CAR_WIN.h],
      [x0 + CAR_WIN.w, y0 + CAR_WIN.h],
      [x0 + CAR_WIN.w, y0],
    ] as [number, number][]
  })
  k.extrude(
    [
      [0, 0],
      [L, 0],
      [L, yE - yF],
      [0, yE - yF],
    ],
    0.06,
    bodyWall,
    -L / 2,
    yF,
    W,
    { parent: g, holes },
  )
  // дальний борт, торцы, пол, потолок
  k.box(L, yE - yF, 0.06, bodyBox, 0, yF, -W + 0.03, { parent: g })
  for (const s of [-1, 1]) k.box(0.06, yE - yF, 2 * W - 0.14, bodyBox, s * (L / 2 - 0.04), yF, 0, { parent: g })
  k.box(L, 0.08, 2 * W, k.mat('#2a2420', { rough: 1 }), 0, yF - 0.08, 0, { parent: g })
  k.box(L - 0.12, 0.04, 2 * W - 0.16, k.mat('#3a2c20', { rough: 1 }), 0, yE - 0.07, 0, { parent: g })
  // рамы окон, пояс, нижний брус
  for (const x of CAR_WINDOWS) {
    k.box(CAR_WIN.w + 0.12, 0.06, 0.05, trim, x, CAR_WIN.y0 - 0.06, W + 0.025, { parent: g })
    k.box(CAR_WIN.w + 0.12, 0.05, 0.04, trim, x, CAR_WIN.y0 + CAR_WIN.h, W + 0.02, { parent: g })
    for (const s of [-1, 1]) k.box(0.05, CAR_WIN.h, 0.04, trim, x + s * (CAR_WIN.w / 2 + 0.026), CAR_WIN.y0, W + 0.02, { parent: g })
  }
  k.box(L + 0.04, 0.07, 0.04, k.mat('#2a3a2c', { rough: 0.7 }), 0, 2.0, W + 0.02, { parent: g })
  k.box(L + 0.04, 0.09, 0.05, dark, 0, yF + 0.02, W + 0.025, { parent: g })
  // крыша: свод и фонарь с форточками
  k.box(L + 0.3, 0.1, 2 * W + 0.24, roofM, 0, yE, 0, { parent: g })
  for (const s of [-1, 1]) {
    const slope = k.box(L + 0.3, 0.08, 1.0, roofM, 0, yE + 0.08, s * 0.92, { parent: g })
    slope.rotation.x = s * 12 * D2R
  }
  k.box(L - 1.2, 0.42, 1.3, k.mat('#2e2a26', { rough: 0.8 }), 0, yE + 0.2, 0, { parent: g })
  const vent = k.mat('#141210', { rough: 0.3, metal: 0.3 })
  for (let x = -5.2; x <= 5.21; x += 0.8) k.box(0.36, 0.2, 0.02, vent, x, yE + 0.3, 0.665, { parent: g, cast: false })
  k.box(L - 1.0, 0.08, 1.5, roofM, 0, yE + 0.62, 0, { parent: g })
  // площадки: пол, перила, подножки, поручни, буфера
  for (const s of [-1, 1]) {
    const px = s * (L / 2 + 0.36)
    const sx = CAR_STEPS[s > 0 ? 1 : 0]
    k.box(0.75, 0.07, 2 * W, dark, px, yF - 0.07, 0, { parent: g })
    for (const z of [W - 0.03, -W + 0.03]) k.box(0.05, 0.95, 0.04, steel, px + s * 0.34, yF, z, { parent: g })
    k.box(0.04, 0.04, 2 * W, steel, px + s * 0.34, yF + 0.93, 0, { parent: g })
    k.box(0.72, 0.035, 0.035, steel, px, yF + 0.93, -W + 0.03, { parent: g })
    for (let i = 0; i < 3; i++) k.box(0.5, 0.04, 0.28, steel, sx, yF - 0.34 - i * 0.3, W + 0.12 + i * 0.04, { parent: g })
    for (const dx of [-0.27, 0.27]) k.box(0.035, 1.0, 0.035, steel, sx + dx, yF - 1.0, W + 0.16, { parent: g })
    k.box(0.03, 0.8, 0.03, brass, s * (L / 2 - 0.08), yF + 0.4, W + 0.05, { parent: g })
    for (const z of [-0.88, 0.88]) {
      xcyl(k, 0.07, 0.07, s > 0 ? 6.9 : -7.26, s > 0 ? 7.26 : -6.9, 0.85, z, steel, g)
      xcyl(k, 0.17, 0.17, s > 0 ? 7.26 : -7.3, s > 0 ? 7.3 : -7.26, 0.85, z, steel, g)
    }
  }
  // рама, ящики, тележки
  k.box(L + 1.4, 0.24, 1.9, dark, 0, 0.9, 0, { parent: g })
  k.box(1.6, 0.36, 0.5, dark, -1.2, 0.52, 0.5, { parent: g })
  k.box(1.0, 0.3, 0.5, dark, 1.6, 0.56, -0.5, { parent: g })
  for (const bx of [-4.6, 4.6]) {
    k.box(2.6, 0.26, 1.7, dark, bx, 0.38, 0, { parent: g })
    for (const s of [-1, 1]) k.box(2.3, 0.18, 0.06, steel, bx, 0.5, s * 0.92, { parent: g })
  }
  k.bake(g)
  // глубь вагона (две плоскости — переключаются по времени суток)
  const glow = k.plane(L - 0.2, 1.6, k.glow('#ffffff', 1, insideTex(true)), 0, CAR_WIN.y0 + 0.3, -W + 0.1, { parent: root })
  const dim = k.plane(L - 0.2, 1.6, k.mat('#ffffff', { map: insideTex(false), rough: 1 }), 0, CAR_WIN.y0 + 0.3, -W + 0.1, { parent: root })
  glow.visible = false
  // стёкла
  const glass = k.mat('#9fb0b4', { rough: 0.08, metal: 0.4, transparent: true, opacity: 0.16 })
  for (const x of CAR_WINDOWS) k.plane(CAR_WIN.w, CAR_WIN.h, glass, x, CAR_WIN.y0 + CAR_WIN.h / 2, W + 0.01, { parent: root })
  // колёсные пары
  const wheels: Carriage['wheels'] = []
  for (const bx of [-4.6, 4.6]) for (const dx of [-0.85, 0.85]) for (const s of [-1, 1]) wheels.push({ g: wheel(k, 0.45, '#2e2c2a', root, bx + dx, 0.45, s * 0.8), r: 0.45 })
  return { root, wheels, glow, dim }
}

/** Повернуть колёса вагона на путь dist (м). */
export function rollCar(c: Carriage, dist: number): void {
  for (const w of c.wheels) w.g.rotation.z = -dist / w.r
}

/** Доска маршрута под карнизом вагона (например «N — СТАРГОРОД»). */
export function routeBoard(k: Kit, parent: THREE.Object3D, key: string, text: string): THREE.Group {
  const tex = canvasTex('route-' + key, 512, 64, (ctx, w, h) => {
    ctx.fillStyle = '#e9e1c9'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 3
    ctx.strokeRect(4, 4, w - 8, h - 8)
    ctx.fillStyle = INK
    ctx.font = "700 40px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, w / 2, h / 2 + 2)
  })
  const g = k.group(0, 3.4, CAR_HALF + 0.035, { parent })
  k.box(3.3, 0.36, 0.03, k.mat('#2a2420', { rough: 0.8 }), 0, -0.02, -0.016, { parent: g })
  k.plane(3.2, 0.3, k.mat('#ffffff', { map: tex, rough: 0.8 }), 0, 0.16, 0.002, { parent: g })
  return g
}
