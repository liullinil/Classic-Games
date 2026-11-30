// Дачный поезд Минеральные Воды — Пятигорск (глава XXXV «И др.»): «Давно уже театр уехал в Пятигорск, разместясь
// в новеньких дачных вагончиках»; «Дачный поезд, бренча, как телега, в пятьдесят минут дотащил путешественников до
// Пятигорска». Маленький танк-паровоз и летние вагончики: двухосные, с открытыми боками (низкий борт, столбики,
// подвёрнутые парусиновые занавески), поперечные скамьи, свежая краска с красной полосой.
// Ими пользуются сцены minvody (поезд у платформы) и dachtrain (поезд в пути).
//
// Оси: поезд идёт вдоль X, паровоз смотрит в +X; начало детали — середина на уровне головки рельса (y = 0);
// ближний к зрителю борт — +Z. Колея — та же, что в parts/rail.ts.

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { planks, roofTin, signTex } from '../../../../src/stage3d/textures'
import { xcyl } from './rail'

const RED = '#c8321f'

/** Длина вагончика, шаг в составе, пол, полуширина; места на скамьях (x от середины вагона). */
export const DACHA = { L: 8.2, pitch: 8.9, floor: 1.05, half: 1.3, seatH: 0.45, benches: [-2.6, -1.0, 0.6, 2.2] }

export interface DachaCar {
  root: THREE.Group
  /** Колёса (вращаются по пути). */
  wheels: THREE.Object3D[]
  /** Кузов (трясётся, «бренча, как телега»). */
  body: THREE.Group
}

function wheelPair(k: Kit, parent: THREE.Object3D, x: number, r: number, m: THREE.Material, out: THREE.Object3D[]): void {
  for (const s of [-1, 1]) {
    const w = k.group(x, r, s * 0.78, { parent })
    const disc = k.cyl(r * 0.85, r * 0.85, 0.07, m, 0, 0, -0.035, { parent: w, rx: 90, seg: 16 })
    disc.castShadow = true
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(r * 0.93, r * 0.08, 5, 20), k.mat('#2a2826', { rough: 0.4, metal: 0.6 }))
    w.add(tyre)
    for (let i = 0; i < 3; i++) k.box(r * 0.1, r * 1.5, 0.03, k.mat('#1a1816', { rough: 0.5 }), 0, -r * 0.75, 0.04, { parent: k.group(0, 0, 0, { parent: w, rz: i * 60 }), cast: false })
    out.push(w)
  }
}

/**
 * «Новенький дачный вагончик»: открытые бока с низким бортом и столбиками, крыша-фонарь, поперечные скамьи,
 * торцевые площадки. color — свежая краска борта.
 */
export function dachaCar(k: Kit, o: { parent?: THREE.Object3D; color?: string; key?: string } = {}): DachaCar {
  const root = k.group(0, 0, 0, { parent: o.parent })
  const body = k.group(0, 0, 0, { parent: root })
  const g = k.group(0, 0, 0, { parent: body })
  const { L, floor: F, half: W } = DACHA
  const paint = k.tex(planks(o.color ?? '#5e8a5a', { dir: 'v', n: 14, worn: 0.15, key: 'dacha-' + (o.key ?? 'a') }), [1.6, 1.0], { rough: 0.55 })
  const cream = k.mat('#ece4cc', { rough: 0.6 })
  const red = k.mat(RED, { rough: 0.6 })
  const dark = k.mat('#1e1c1a', { rough: 0.7, metal: 0.2 })
  const wood = k.mat('#9a7a52', { rough: 0.7 })
  const steel = k.mat('#6a6660', { rough: 0.4, metal: 0.7 })
  // пол и рама
  k.box(L + 1.0, 0.12, 2 * W + 0.1, dark, 0, F - 0.12, 0, { parent: g })
  k.box(L - 0.2, 0.06, 2 * W - 0.1, wood, 0, F, 0, { parent: g })
  // низкий борт — с обеих сторон; красная полоса по верху
  for (const s of [-1, 1]) {
    k.box(L, 0.86, 0.06, paint, 0, F, s * (W - 0.03), { parent: g })
    k.box(L + 0.04, 0.06, 0.08, red, 0, F + 0.86, s * (W - 0.03), { parent: g })
  }
  // торцы — сплошные с дверью
  for (const s of [-1, 1]) {
    k.box(0.06, 2.1, 2 * W, paint, s * (L / 2 - 0.03), F, 0, { parent: g })
    k.box(0.07, 1.7, 0.7, dark, s * (L / 2 - 0.03), F + 0.05, 0, { parent: g })
  }
  // столбики и крыша
  for (let i = 0; i <= 6; i++) {
    const x = -L / 2 + 0.2 + i * ((L - 0.4) / 6)
    for (const s of [-1, 1]) k.box(0.07, 1.35, 0.07, cream, x, F + 0.86, s * (W - 0.03), { parent: g })
  }
  const roofM = k.texN(roofTin('#5a5a54'), 4, 1, { rough: 0.6, metal: 0.3 })
  k.box(L + 0.5, 0.08, 2 * W + 0.36, roofM, 0, F + 2.21, 0, { parent: g })
  k.box(L - 0.6, 0.26, 1.0, k.mat('#3a3834', { rough: 0.8 }), 0, F + 2.28, 0, { parent: g })
  k.box(L - 0.4, 0.06, 1.2, roofM, 0, F + 2.54, 0, { parent: g })
  // подвёрнутые парусиновые занавески под крышей
  for (const s of [-1, 1]) xcyl(k, 0.07, 0.07, -L / 2 + 0.2, L / 2 - 0.2, F + 2.08, s * (W - 0.05), k.mat('#e2d8bc', { rough: 1 }), g, 8, false)
  // поперечные скамьи: сиденье и спинка
  for (const x of DACHA.benches) {
    k.box(0.42, 0.05, 2 * W - 0.3, wood, x, F + DACHA.seatH, 0, { parent: g })
    k.box(0.05, 0.42, 2 * W - 0.3, wood, x - 0.21, F + DACHA.seatH + 0.05, 0, { parent: g })
    for (const z of [-W + 0.3, W - 0.3]) k.box(0.36, DACHA.seatH, 0.05, dark, x, F, z, { parent: g })
  }
  // площадки с перилами и ступенькой
  for (const s of [-1, 1]) {
    const px = s * (L / 2 + 0.38)
    k.box(0.7, 0.06, 2 * W, dark, px, F - 0.06, 0, { parent: g })
    k.box(0.04, 0.04, 2 * W, steel, px + s * 0.32, F + 0.9, 0, { parent: g, cast: false })
    for (const z of [-W + 0.05, W - 0.05]) k.box(0.04, 0.92, 0.04, steel, px + s * 0.32, F, z, { parent: g, cast: false })
    k.box(0.5, 0.04, 0.3, steel, px, F - 0.45, W + 0.1, { parent: g, cast: false })
    // буфер и сцепка
    xcyl(k, 0.07, 0.07, s > 0 ? L / 2 + 0.7 : -L / 2 - 0.95, s > 0 ? L / 2 + 0.95 : -L / 2 - 0.7, 0.85, 0, steel, g, 8)
  }
  // номер на борту
  const num = 100 + [...(o.key ?? 'a')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 900, 7)
  const plate = signTex('dacha-no-' + (o.key ?? 'a'), 1.4, 0.36, [{ text: 'С.-К. Ж. Д. № ' + num, size: 0.16, color: '#ece4cc', ls: 0.08 }], { bg: '#2a2622', worn: 0.1, pad: 0.06 })
  k.plane(1.1, 0.28, k.mat('#ffffff', { map: plate, rough: 0.7 }), 0, F + 0.42, W + 0.006, { parent: g })
  k.bake(g)
  const wheels: THREE.Object3D[] = []
  const wm = k.mat('#2e2c2a', { rough: 0.5, metal: 0.3 })
  for (const x of [-2.6, 2.6]) wheelPair(k, root, x, 0.42, wm, wheels)
  return { root, wheels, body }
}

export interface TankLoco {
  root: THREE.Group
  wheels: THREE.Object3D[]
  /** Верх трубы (в осях паровоза) — для дыма. */
  stack: V3
  lamps: THREE.Mesh[]
}

/** Маленький танк-паровоз пригородной линии: котёл, боковые баки, будка, низкая труба с колпаком. Длина ~7,4 м. */
export function tankLoco(k: Kit, parent?: THREE.Object3D): TankLoco {
  const root = k.group(0, 0, 0, { parent })
  const g = k.group(0, 0, 0, { parent: root })
  const black = k.mat('#1e1d1c', { rough: 0.45, metal: 0.35 })
  const red = k.mat(RED, { rough: 0.55 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  k.box(6.8, 0.42, 1.1, red, 0, 0.66, 0, { parent: g })
  k.box(7.0, 0.06, 2.4, black, 0, 1.08, 0, { parent: g })
  xcyl(k, 0.62, 0.62, -1.4, 2.7, 1.84, 0, black, g, 18)
  for (const x of [-0.6, 0.8, 2.2]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.625, 0.016, 5, 22), brass)
    band.rotation.y = Math.PI / 2
    band.position.set(x, 1.84, 0)
    g.add(band)
  }
  // боковые баки
  for (const s of [-1, 1]) k.box(2.6, 1.0, 0.42, black, 0.4, 1.14, s * 0.92, { parent: g })
  // труба с колпаком, сухопарник, свисток
  k.lathe([[0.001, 0], [0.22, 0], [0.2, 0.6], [0.3, 0.72], [0.26, 0.78], [0.001, 0.76]], black, 2.3, 2.3, 0, { parent: g })
  k.lathe([[0.001, 0], [0.34, 0], [0.3, 0.26], [0.2, 0.36], [0.001, 0.38]], brass, 0.7, 2.4, 0, { parent: g })
  k.cyl(0.04, 0.05, 0.28, brass, -0.6, 2.42, 0, { parent: g })
  // будка
  k.box(1.8, 1.9, 2.3, black, -2.4, 1.14, 0, { parent: g })
  k.box(2.0, 0.1, 2.5, black, -2.4, 3.04, 0, { parent: g })
  for (const s of [-1, 1]) k.plane(0.55, 0.5, k.mat('#2a2f32', { rough: 0.2, metal: 0.3 }), -2.4, 2.4, s * 1.151, { parent: g, ry: s > 0 ? 0 : 180 })
  // буферный брус
  for (const s of [-1, 1]) k.box(0.18, 0.4, 2.3, red, s * 3.45, 0.56, 0, { parent: g })
  k.bake(g)
  const lamps: THREE.Mesh[] = []
  lamps.push(k.plane(0.16, 0.16, k.glow('#fff1c4'), 3.56, 1.05, 0.7, { parent: root, ry: 90 }))
  lamps.push(k.plane(0.16, 0.16, k.glow('#fff1c4'), 3.56, 1.05, -0.7, { parent: root, ry: 90 }))
  const wheels: THREE.Object3D[] = []
  const wm = k.mat(RED, { rough: 0.5 })
  for (const x of [-1.2, 0.2, 1.6]) wheelPair(k, root, x, 0.5, wm, wheels)
  return { root, wheels, stack: [2.3, 3.1, 0], lamps }
}

/** Повернуть колёса на путь dist (м). */
export function rollDacha(wheels: THREE.Object3D[], dist: number): void {
  for (const w of wheels) {
    const r = (w.children[0] as THREE.Mesh).geometry instanceof THREE.CylinderGeometry ? ((w.children[0] as THREE.Mesh).geometry as THREE.CylinderGeometry).parameters.radiusTop / 0.85 : 0.45
    w.rotation.z = -dist / r
  }
}
