// Вагон старгородского трамвая (глава XIII): «десять светло-зеленых вагонов, занумерованных от 701 до 710».
// Двухосный моторный вагон двадцатых годов: салон с семью окнами по борту, закрытые площадки с трёхстворчатым
// лбом, фонарь-надстройка на крыше, дуга токоприёмника, предохранительные решётки, фара и номер на лбу.
// Вагон стоит вдоль X, лбом к +X; середина вагона — в начале координат группы, пол — на высоте 0,95 м.
// Вечером окна светятся сами (горят лампы салона): свет переключается по времени суток (k.timed).

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, signTex, speckle, stains } from '../../../../src/stage3d/textures'
import { rod } from './shapes'

/** Размеры вагона. */
export const TRAM = {
  /** Длина кузова с площадками. */
  L: 10.2,
  /** Длина салона. */
  S: 6.4,
  W: 2.2,
  floor: 0.95,
  /** Низ окон, верх окон, верх кузова. */
  win0: 1.95,
  win1: 2.85,
  top: 3.12,
  /** Высота контактного провода над рельсами. */
  wire: 5.5,
  /** Оси: ±base. */
  base: 1.6,
  wheelR: 0.38,
  gauge: 0.76,
}

const GREEN = '#a6c79a'
const CREAM = '#ece2c2'

interface TramMats {
  green: THREE.Material
  cream: THREE.Material
  roof: THREE.Material
  iron: THREE.Material
  wood: THREE.Material
  brass: THREE.Material
  glassDay: THREE.Material
  glassNight: THREE.Material
  lamp: THREE.Material
  lampOff: THREE.Material
  rubber: THREE.Material
}

const cache = new WeakMap<Kit, TramMats>()

function panelTex(): THREE.CanvasTexture {
  return canvasTex('ch13-tram-panel', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = GREEN
    ctx.fillRect(0, 0, w, h)
    // филёнки с тонкой кремовой обводкой
    ctx.strokeStyle = 'rgba(236,226,194,0.85)'
    ctx.lineWidth = 3
    ctx.strokeRect(10, 14, w - 20, h - 28)
    ctx.strokeStyle = 'rgba(40,52,36,0.35)'
    ctx.lineWidth = 2
    ctx.strokeRect(16, 20, w - 32, h - 40)
    stains(ctx, w, h, rnd, 4, 0.08, 0.6)
    speckle(ctx, w, h, rnd, 500, 0.05)
  })
}

function mats(k: Kit): TramMats {
  let m = cache.get(k)
  if (!m) {
    m = {
      green: k.tex(panelTex(), [1.2, 0.95], { rough: 0.45, metal: 0.05 }),
      cream: k.mat(CREAM, { rough: 0.5 }),
      roof: k.mat('#5c5b55', { rough: 0.8 }),
      iron: k.mat('#1e1c1a', { rough: 0.6, metal: 0.4 }),
      wood: k.mat('#8a6a46', { rough: 0.6 }),
      brass: k.mat('#cfae5c', { rough: 0.3, metal: 0.85 }),
      glassDay: k.mat('#9db2b4', { rough: 0.08, metal: 0.25, transparent: true, opacity: 0.42, side: THREE.DoubleSide }),
      glassNight: k.glow('#ffd894', 0.9),
      lamp: k.glow('#fff1c8'),
      rubber: k.mat('#141210', { rough: 0.8 }),
      lampOff: k.mat('#e8e0c8', { rough: 0.3 }),
    }
    cache.set(k, m)
  }
  return m
}

/** Номер на лбу и на борту: тёмные цифры на светло-зелёной доске. */
function numberTex(num: number): THREE.CanvasTexture {
  return signTex(`ch13-tram-${num}`, 2.2, 1.0, [{ text: String(num), size: 0.7, color: '#1c1915', ls: 0.06, serif: true }], { bg: '#e4dcbc', border: '#1c1915', worn: 0.2, pad: 0.1 })
}

/** Маршрутная доска над лобовыми окнами. */
function routeTex(): THREE.CanvasTexture {
  return signTex('ch13-tram-route', 6, 0.9, [{ text: 'ГУСИЩЕ — ВОКЗАЛ', size: 0.5, color: '#1c1915', ls: 0.14 }], { bg: '#efe6d0', border: '#1c1915', worn: 0.2, pad: 0.06 })
}

export interface TramCar {
  root: THREE.Group
  /** Колёса — крутятся, когда вагон едет. */
  wheels: THREE.Group[]
  /** Середина лобовой площадки (вожатый стоит здесь), задней площадки — в координатах вагона. */
  front: V3
  rear: V3
  /** Дуга токоприёмника (поднята). */
  bow: THREE.Group
  /** Окна, у которых можно выставить трубы (во втором вагоне едет оркестр). */
  windows: V3[]
}

/** Колёсная пара с буксой и рессорой — на одну сторону. */
function wheelSide(k: Kit, M: TramMats, parent: THREE.Object3D, x: number, z: number): THREE.Group {
  const w = k.group(x, TRAM.wheelR, z, { parent })
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(TRAM.wheelR, TRAM.wheelR, 0.09, 20), M.iron)
  disc.rotation.x = Math.PI / 2
  disc.castShadow = true
  w.add(disc)
  const flange = new THREE.Mesh(new THREE.CylinderGeometry(TRAM.wheelR + 0.03, TRAM.wheelR + 0.03, 0.02, 20), M.iron)
  flange.rotation.x = Math.PI / 2
  flange.position.z = z > 0 ? -0.05 : 0.05
  w.add(flange)
  // спицы-рёбра, чтобы было видно, что колесо крутится: три поперечника через ось, внутри обода
  const rib = TRAM.wheelR * 1.7
  for (let i = 0; i < 3; i++) {
    const r = k.group(0, 0, z > 0 ? 0.05 : -0.05, { parent: w, rz: i * 60 })
    k.box(0.05, rib, 0.012, M.cream, 0, -rib / 2, 0, { parent: r, cast: false })
  }
  return w
}

/**
 * Построить вагон номер num. route — маршрутная доска на лбу; bow — поднятая дуга.
 * Возвращает группу и важные точки.
 */
export function tramCar(k: Kit, num: number, o: { parent?: THREE.Object3D; x?: number; y?: number; z?: number; ry?: number; route?: boolean; bow?: boolean; open?: boolean } = {}): TramCar {
  const M = mats(k)
  const root = k.group(o.x ?? 0, o.y ?? 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const body = k.group(0, 0, 0, { parent: root })
  const { L, S, W, floor, win0, win1, top } = TRAM
  const hw = W / 2

  // ── ходовая часть ──
  k.box(L - 0.6, 0.26, W - 0.5, M.iron, 0, floor - 0.32, 0, { parent: body })
  for (const s of [-1, 1]) {
    k.box(1.2, 0.12, 0.1, M.iron, s * TRAM.base, TRAM.wheelR + 0.08, hw - 0.42, { parent: body })
    k.box(1.2, 0.12, 0.1, M.iron, s * TRAM.base, TRAM.wheelR + 0.08, -hw + 0.42, { parent: body })
    // предохранительная решётка под площадкой
    for (let i = 0; i < 6; i++) k.box(0.05, 0.05, W - 0.4, M.wood, s * (L / 2 - 0.12 - i * 0.07), 0.2, 0, { parent: body, cast: false })
    k.box(0.36, 0.04, W - 0.36, M.iron, s * (L / 2 - 0.25), 0.24, 0, { parent: body })
  }
  // мотор-ящики между колёсами
  k.box(1.0, 0.44, 1.1, M.iron, 0, 0.36, 0, { parent: body })
  const wheels: THREE.Group[] = []
  for (const s of [-1, 1]) for (const zz of [-TRAM.gauge, TRAM.gauge]) wheels.push(wheelSide(k, M, root, s * TRAM.base, zz))

  // ── пол, низ кузова ──
  k.box(L, 0.08, W, M.wood, 0, floor - 0.08, 0, { parent: body })
  // борта салона: низ (филёнки), поясок, простенки между окнами, надоконная доска
  const nWin = 7
  const step = S / nWin
  for (const side of [-1, 1]) {
    const zf = side * hw
    k.box(S, win0 - floor, 0.06, M.green, 0, floor, zf - side * 0.03, { parent: body })
    k.box(S + 0.04, 0.07, 0.09, M.cream, 0, win0 - 0.06, zf, { parent: body })
    for (let i = 0; i <= nWin; i++) k.box(0.1, win1 - win0, 0.07, M.green, -S / 2 + i * step, win0, zf - side * 0.035, { parent: body })
    // стёкла «на резине»: тёмная прокладка по краю каждого окна
    for (let i = 0; i < nWin; i++) {
      const cx = -S / 2 + (i + 0.5) * step
      const zr = zf - side * 0.06
      k.box(step - 0.1, 0.025, 0.02, M.rubber, cx, win0 + 0.01, zr, { parent: body, cast: false })
      k.box(step - 0.1, 0.025, 0.02, M.rubber, cx, win1 - 0.035, zr, { parent: body, cast: false })
      for (const ex of [-1, 1]) k.box(0.025, win1 - win0 - 0.02, 0.02, M.rubber, cx + ex * (step / 2 - 0.065), win0 + 0.01, zr, { parent: body, cast: false })
    }
    k.box(S, top - win1, 0.07, M.green, 0, win1, zf - side * 0.035, { parent: body })
    k.box(S + 0.04, 0.05, 0.09, M.cream, 0, win1, zf, { parent: body })
  }
  // номер на бортах
  const numM = k.mat('#ffffff', { map: numberTex(num), rough: 0.6 })
  for (const side of [-1, 1]) {
    const pl = k.plane(0.66, 0.3, numM, 0, floor + 0.5, side * (hw + 0.008), { parent: body, ry: side < 0 ? 180 : 0 })
    pl.castShadow = false
  }

  // ── площадки: бока с дверными проёмами, лоб в три грани ──
  const windows: V3[] = []
  for (const end of [-1, 1]) {
    const x0 = end * (S / 2)
    const x1 = end * (L / 2 - 0.35)
    const mid = (x0 + x1) / 2
    for (const side of [-1, 1]) {
      const zf = side * hw
      // дверной проём — справа по ходу (side = end), с другой стороны — глухая стенка с окном
      if (side === end) {
        k.box(0.08, top - floor, 0.07, M.green, x0 + end * 0.06, floor, zf - side * 0.035, { parent: body })
        k.box(0.08, top - floor, 0.07, M.green, x1 - end * 0.02, floor, zf - side * 0.035, { parent: body })
        rod(k, [mid + end * 0.38, floor + 0.15, zf - side * 0.06], [mid + end * 0.38, win1 - 0.05, zf - side * 0.06], 0.018, M.brass, body)
        // подножка
        k.box(Math.abs(x1 - x0) - 0.1, 0.05, 0.3, M.iron, mid, floor - 0.45, zf - side * 0.05, { parent: body })
      } else {
        k.box(Math.abs(x1 - x0), win0 - floor, 0.06, M.green, mid, floor, zf - side * 0.03, { parent: body })
        k.box(Math.abs(x1 - x0) + 0.02, 0.07, 0.09, M.cream, mid, win0 - 0.06, zf, { parent: body })
        k.box(Math.abs(x1 - x0), top - win1, 0.07, M.green, mid, win1, zf - side * 0.035, { parent: body })
        k.box(0.1, win1 - win0, 0.07, M.green, x1, win0, zf - side * 0.035, { parent: body })
      }
    }
    // лоб: центральная грань и две скошенные
    const fx = end * (L / 2 - 0.08)
    const lob = k.group(fx, 0, 0, { parent: body, ry: end < 0 ? 180 : 0 })
    const wf = 1.0
    k.box(0.06, win0 - floor, wf, M.green, 0, floor, 0, { parent: lob })
    k.box(0.06, top - win1, wf, M.green, 0, win1, 0, { parent: lob })
    k.box(0.09, 0.07, wf + 0.02, M.cream, 0.01, win0 - 0.06, 0, { parent: lob })
    for (const s of [-1, 1]) {
      const sg = k.group(-0.13, 0, s * (wf / 2 + 0.25), { parent: lob, ry: s * 32 })
      k.box(0.06, win0 - floor, 0.58, M.green, 0, floor, 0, { parent: sg })
      k.box(0.06, top - win1, 0.58, M.green, 0, win1, 0, { parent: sg })
      k.box(0.07, win1 - win0, 0.08, M.green, 0, win0, s * 0.27, { parent: sg })
      k.box(0.07, win1 - win0, 0.08, M.green, 0, win0, -s * 0.27, { parent: sg })
      k.box(0.09, 0.07, 0.6, M.cream, 0.01, win0 - 0.06, 0, { parent: sg })
    }
    // фара, номер, маршрутная доска
    k.cyl(0.11, 0.13, 0.12, M.iron, 0.06, floor + 0.62, 0, { parent: lob, rz: -90, seg: 14 })
    // стекло фары — вне сливаемой группы: вечером оно загорается
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.095, 16), M.lampOff)
    lens.position.set(fx + end * 0.128, floor + 0.62, 0)
    lens.rotation.y = (end * Math.PI) / 2
    root.add(lens)
    k.timed.push((_t, lit) => (lens.material = lit ? M.lamp : M.lampOff))
    const np = k.plane(0.5, 0.23, numM, 0.035, floor + 0.28, 0, { parent: lob, ry: 90 })
    np.castShadow = false
    if (o.route) {
      const rp = k.plane(0.9, 0.14, k.mat('#ffffff', { map: routeTex(), rough: 0.7 }), 0.04, top - 0.14, 0, { parent: lob, ry: 90 })
      rp.castShadow = false
    }
    // буфер-брус
    k.box(0.12, 0.16, W - 0.4, M.iron, 0.05, floor - 0.3, 0, { parent: lob })
    // контроллер и тормозное колесо у вожатого (на обеих площадках)
    k.box(0.26, 1.0, 0.3, M.iron, -0.32, floor, -0.35, { parent: lob })
    const brake = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.015, 6, 18), M.brass)
    brake.position.set(-0.32, floor + 1.06, 0.3)
    brake.rotation.x = Math.PI / 2
    lob.add(brake)
    rod(k, [-0.32, floor, 0.3], [-0.32, floor + 1.06, 0.3], 0.02, M.iron, lob)
    windows.push([fx, win0 + 0.4, 0])
  }

  // ── крыша: пологий свод вдоль всего вагона, фонарь над салоном ──
  const arch: [number, number][] = []
  const R = hw + 0.1
  for (let i = 0; i <= 12; i++) {
    const zz = -R + (i / 12) * 2 * R
    arch.push([zz, 0.28 * (1 - (zz / R) ** 2)])
  }
  for (let i = 12; i >= 0; i--) {
    const zz = -R + (i / 12) * 2 * R
    arch.push([zz * 0.98, 0.28 * (1 - (zz / R) ** 2) - 0.07])
  }
  k.extrude(arch, L + 0.1, M.roof, (L + 0.1) / 2, top + 0.02, 0, { parent: body, ry: 90 })
  const lan = k.group(0, top + 0.26, 0, { parent: body })
  k.box(S - 0.4, 0.26, 1.1, M.roof, 0, 0, 0, { parent: lan })
  k.box(S - 0.2, 0.05, 1.3, M.roof, 0, 0.26, 0, { parent: lan })
  // ── салон: скамьи вдоль бортов, потолочная полоса ламп ──
  for (const side of [-1, 1]) {
    k.box(S - 0.4, 0.07, 0.42, M.wood, 0, floor + 0.38, side * (hw - 0.3), { parent: body })
    k.box(S - 0.4, 0.4, 0.06, M.wood, 0, floor + 0.45, side * (hw - 0.1), { parent: body })
    k.box(S - 0.4, 0.36, 0.05, M.iron, 0, floor, side * (hw - 0.45), { parent: body, cast: false })
  }
  k.box(L - 0.4, 0.04, W - 0.3, M.cream, 0, top - 0.02, 0, { parent: body, cast: false })
  // ── дуга токоприёмника ──
  const bow = k.group(-0.6, top + 0.5, 0, { parent: root })
  if (o.bow ?? true) {
    const bh = TRAM.wire - (top + 0.5)
    k.box(0.5, 0.12, 0.7, M.iron, 0, -0.05, 0, { parent: bow })
    for (const s of [-1, 1]) rod(k, [0, 0, s * 0.3], [-1.2, bh, s * 0.48], 0.022, M.iron, bow)
    rod(k, [-1.2, bh, -0.55], [-1.2, bh, 0.55], 0.03, k.mat('#8a8070', { rough: 0.4, metal: 0.7 }), bow)
    rod(k, [0, 0.02, 0], [-0.7, bh * 0.5, 0], 0.016, M.iron, bow)
  }
  k.bake(body)
  // стёкла: по одному на борт салона, на площадки и на лоб — свет меняется по времени суток
  const glass: THREE.Mesh[] = []
  for (const side of [-1, 1]) {
    // open — рамы опущены (во втором вагоне едет оркестр и выставляет трубы из окон)
    if (!(o.open && side > 0)) glass.push(k.plane(S - 0.04, win1 - win0, M.glassDay, 0, (win0 + win1) / 2, side * (hw - 0.045), { parent: root, ry: side < 0 ? 180 : 0 }))
    for (const end of [-1, 1]) {
      if (side === end) continue
      const x0 = end * (S / 2)
      const x1 = end * (L / 2 - 0.35)
      glass.push(k.plane(Math.abs(x1 - x0) - 0.06, win1 - win0, M.glassDay, (x0 + x1) / 2, (win0 + win1) / 2, side * (hw - 0.045), { parent: root, ry: side < 0 ? 180 : 0 }))
    }
  }
  for (const end of [-1, 1]) {
    const fx = end * (L / 2 - 0.09)
    const g = new THREE.Mesh(new THREE.PlaneGeometry(1.9, win1 - win0), M.glassDay)
    g.position.set(fx - end * 0.12, (win0 + win1) / 2, 0)
    g.rotation.y = (end * Math.PI) / 2
    root.add(g)
    glass.push(g)
  }
  for (const g of glass) g.castShadow = false
  k.timed.push((_t, lit) => {
    for (const g of glass) g.material = lit ? M.glassNight : M.glassDay
  })
  // салонные окна посередине — точки для труб оркестра
  for (let i = 0; i < nWin; i++) windows.push([-S / 2 + (i + 0.5) * step, win0 + 0.35, hw])
  return {
    root,
    wheels,
    front: [L / 2 - 0.75, floor, 0.1],
    rear: [-L / 2 + 0.75, floor, 0.1],
    bow,
    windows,
  }
}

/** Рельсы прямого пути длиной len вдоль X (в группе — по оси пути), со шпалами. */
export function track(k: Kit, len: number, o: { parent?: THREE.Object3D; x?: number; z?: number; ry?: number; sleepers?: boolean; paved?: boolean } = {}): THREE.Group {
  const g = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const rail = k.mat('#6a665e', { rough: 0.35, metal: 0.75 })
  for (const s of [-1, 1]) {
    k.box(len, 0.1, 0.07, rail, 0, 0.01, s * TRAM.gauge, { parent: g, cast: false })
  }
  if (o.sleepers ?? true) {
    const sl = k.mat('#4a3c2c', { rough: 1 })
    for (let x = -len / 2 + 0.3; x < len / 2; x += 0.75) k.box(0.22, 0.06, 2.3, sl, x, -0.02, 0, { parent: g, cast: false })
  }
  k.bake(g)
  return g
}
