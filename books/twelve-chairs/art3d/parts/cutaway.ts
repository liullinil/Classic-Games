// Дом в разрезе — общие детали интерьеров «кукольного домика» (передней стены нет, зритель смотрит из +Z):
// стены с проёмами (арки, полукруглые окна), обшивка комнат, полы и потолки с развёрткой в метрах,
// окна, картины, музейный шнур на столбиках, ряды одинаковых стульев Гамбса. Первыми ими собраны музей
// мебельного мастерства и аукцион в пассаже на Петровке (глава XVIII).
//
// Фактуры: rep() ставит повтор прямо на холст фактуры — без клонов. Клон фактуры, отданный видеокарте
// до того, как холст нарисован, остаётся пустым (чёрным); ключи фактур у сцены должны быть свои.

import * as THREE from 'three'
import type { Kit, MatOpt } from '../../../../src/stage3d/kit'
import { gambs, type ChairMats } from './gambs'
import { rect, taper, type P2 } from './shapes'

const D2R = Math.PI / 180

/** Повтор рисунка на самой фактуре (без клона). */
export function rep<T extends THREE.Texture>(t: T, rx: number, ry = rx): T {
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(rx, ry)
  return t
}

/** Материал с фактурой. */
export function tm(k: Kit, t: THREE.Texture, o: MatOpt = {}): THREE.MeshStandardMaterial {
  return k.mat('#ffffff', { ...o, map: t })
}

/** Поворот к точке (градусы, как у кукол и мебели: 0 — к +Z, 90 — к +X). */
export const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

/**
 * Пластина пола (верх — на высоте y) или потолка (down: низ — на высоте y): развёртка в метрах,
 * так что одна фактура с повтором ложится одинаково на полы любой величины.
 */
export function slab(k: Kit, x0: number, x1: number, z0: number, z1: number, y: number, d: number, m: THREE.Material, parent: THREE.Object3D, down = false): THREE.Mesh {
  return down
    ? k.extrude(rect(x0, z0, x1 - x0, z1 - z0), d, m, 0, y, 0, { rx: 90, parent, cast: false })
    : k.extrude(rect(x0, -z1, x1 - x0, z1 - z0), d, m, 0, y, 0, { rx: -90, parent, cast: false })
}

/** Прямоугольный проём (точки контура). */
export const hole = (u: number, v: number, w: number, h: number): P2[] => rect(u, v, w, h)

/** Арочный проём: прямоугольник с полукруглым верхом (h — полная высота). */
export function arch(u: number, v: number, w: number, h: number, n = 14): P2[] {
  const r = w / 2
  const pts: P2[] = [
    [u, v],
    [u + w, v],
    [u + w, v + h - r],
  ]
  for (let i = 1; i < n; i++) {
    const a = (i / n) * Math.PI
    pts.push([u + r + Math.cos(a) * r, v + h - r + Math.sin(a) * r])
  }
  pts.push([u, v + h - r])
  return pts
}

/** Полукруглое окно «от самого пола»: плоский низ на высоте v. */
export function lunette(c: number, v: number, r: number, n = 16): P2[] {
  const pts: P2[] = [[c - r, v]]
  for (let i = 1; i < n; i++) {
    const a = Math.PI - (i / n) * Math.PI
    pts.push([c + Math.cos(a) * r, v + Math.sin(a) * r])
  }
  pts.push([c + r, v])
  return pts
}

/** Стена поперёк фасада (в плоскости YZ): x ∈ [x0, x0 + t], z ∈ [z0, z1]; проёмы — в мировых (z, y). */
export function wallZ(k: Kit, x0: number, t: number, z0: number, z1: number, y0: number, y1: number, m: THREE.Material, holes: P2[][] = [], parent?: THREE.Object3D, cast = true): THREE.Mesh {
  return k.extrude(rect(0, 0, z1 - z0, y1 - y0), t, m, x0, y0, z0, {
    ry: -90,
    holes: holes.map((hh) => hh.map(([z, y]) => [z - z0, y - y0] as P2)),
    parent,
    cast,
  })
}

/** Стена вдоль фасада (в плоскости XY): внутренняя грань z = zi, толщина — назад; проёмы — в мировых (x, y). */
export function wallX(k: Kit, x0: number, x1: number, zi: number, t: number, y0: number, y1: number, m: THREE.Material, holes: P2[][] = [], parent?: THREE.Object3D, cast = true): THREE.Mesh {
  return k.extrude(rect(0, 0, x1 - x0, y1 - y0), t, m, x0, y0, zi, {
    holes: holes.map((hh) => hh.map(([x, y]) => [x - x0, y - y0] as P2)),
    parent,
    cast,
  })
}

/** Комната в разрезе: внутренние грани стен x0…x1, пол y0, потолок y1, задняя стена zb, срез zf. */
export interface RoomDef {
  x0: number
  x1: number
  y0: number
  y1: number
  zb: number
  zf: number
  wall: THREE.Material
  floor: THREE.Material
  /** null — потолка нет (свод, плафон ставятся отдельно). */
  ceil?: THREE.Material | null
  /** Проёмы задней стены — в мировых (x, y); боковых — в мировых (z, y). */
  back?: P2[][]
  left?: P2[][]
  right?: P2[][]
  /** Панель нижнего пояса: высота и материал. */
  dado?: { h: number; m: THREE.Material }
  /** Карниз под потолком и плинтус. */
  trim?: THREE.Material
  base?: THREE.Material
  noLeft?: boolean
  noRight?: boolean
}

/**
 * Обшивка комнаты: задняя и боковые стены — тонкими слоями (2 см) в 6 мм от сердцевины стен, пол, потолок,
 * панели, плинтус, карниз. Сердцевину стен (с теми же проёмами) и срез ставит сцена.
 */
export function room(k: Kit, r: RoomDef, parent: THREE.Object3D): void {
  const s = 0.006
  const th = 0.02
  const H = r.y1 - r.y0
  const ZF = r.zf
  wallX(k, r.x0 + s, r.x1 - s, r.zb + s + th, th, r.y0, r.y1, r.wall, r.back, parent, false)
  if (!r.noLeft) wallZ(k, r.x0 + s, th, r.zb + s, ZF, r.y0, r.y1, r.wall, r.left, parent, false)
  if (!r.noRight) wallZ(k, r.x1 - s - th, th, r.zb + s, ZF, r.y0, r.y1, r.wall, r.right, parent, false)
  slab(k, r.x0, r.x1, r.zb, ZF, r.y0, 0.03, r.floor, parent)
  if (r.ceil !== null) slab(k, r.x0, r.x1, r.zb, ZF, r.y1 - 0.03, 0.03, r.ceil ?? r.wall, parent, true)
  const D = ZF - r.zb
  const along = (y: number, hh: number, dep: number, m: THREE.Material) => {
    k.box(r.x1 - r.x0 - 0.02, hh, dep, m, (r.x0 + r.x1) / 2, y, r.zb + s + th + dep / 2, { parent, cast: false })
    if (!r.noLeft) k.box(dep, hh, D - 0.03, m, r.x0 + s + th + dep / 2, y, r.zb + 0.02 + D / 2, { parent, cast: false })
    if (!r.noRight) k.box(dep, hh, D - 0.03, m, r.x1 - s - th - dep / 2, y, r.zb + 0.02 + D / 2, { parent, cast: false })
  }
  if (r.dado) along(r.y0, r.dado.h, 0.012, r.dado.m)
  if (r.base) along(r.y0, 0.14, 0.03, r.base)
  if (r.trim) {
    along(r.y0 + H - 0.12, 0.12, 0.06, r.trim)
    along(r.y0 + H - 0.2, 0.06, 0.1, r.trim)
  }
}

/** Окно в проёме стены вдоль фасада (внутренняя грань zi, толщина t): рама, переплёт, стекло, подоконник. */
export function sash(k: Kit, x: number, y0: number, w: number, h: number, zi: number, t: number, frame: THREE.Material, glass: THREE.Material, parent: THREE.Object3D, o: { arch?: boolean; cols?: number; rows?: number } = {}): void {
  const z = zi - t / 2
  const b = 0.06
  const cols = o.cols ?? 2
  const rows = o.rows ?? 3
  const hh = o.arch ? h - w / 2 : h
  k.box(w, b, 0.08, frame, x, y0, z, { parent })
  if (!o.arch) k.box(w, b, 0.08, frame, x, y0 + h - b, z, { parent })
  for (const s of [-1, 1]) k.box(b, hh, 0.08, frame, x + s * (w / 2 - b / 2), y0, z, { parent })
  for (let i = 1; i < cols; i++) k.box(b * 0.6, hh, 0.05, frame, x - w / 2 + (w / cols) * i, y0, z, { parent })
  for (let i = 1; i < rows; i++) k.box(w, b * 0.6, 0.05, frame, x, y0 + (hh / rows) * i, z, { parent })
  if (o.arch) {
    const r = w / 2
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r - b / 2, b / 2, 6, 20, Math.PI), frame)
    ring.position.set(x, y0 + hh, z)
    ring.castShadow = true
    parent.add(ring)
    for (const a of [45, 90, 135]) {
      const sp = k.box(b * 0.5, r, 0.04, frame, 0, 0, 0, { parent })
      sp.position.set(x, y0 + hh, z)
      sp.rotation.z = (90 - a) * D2R
    }
    const g = new THREE.Mesh(new THREE.CircleGeometry(r, 20, 0, Math.PI), glass)
    g.position.set(x, y0 + hh, z - 0.01)
    parent.add(g)
  }
  k.plane(w - 0.02, hh - 0.02, glass, x, y0 + hh / 2, z - 0.01, { parent })
  k.box(w + 0.16, 0.05, t + 0.12, frame, x, y0 - 0.05, zi - t / 2 + 0.04, { parent })
}

/** Окно в стене поперёк фасада (в плоскости YZ); xMid — середина толщины стены t. */
export function sashZ(k: Kit, xMid: number, z: number, y0: number, w: number, h: number, t: number, frame: THREE.Material, glass: THREE.Material, parent: THREE.Object3D): void {
  const g = k.group(xMid, 0, z, { parent, ry: 90 })
  const b = 0.06
  k.box(w, b, 0.08, frame, 0, y0, 0, { parent: g })
  k.box(w, b, 0.08, frame, 0, y0 + h - b, 0, { parent: g })
  for (const s of [-1, 1]) k.box(b, h, 0.08, frame, s * (w / 2 - b / 2), y0, 0, { parent: g })
  k.box(b * 0.6, h, 0.05, frame, 0, y0, 0, { parent: g })
  for (let i = 1; i < 3; i++) k.box(w, b * 0.6, 0.05, frame, 0, y0 + (h / 3) * i, 0, { parent: g })
  k.plane(w - 0.02, h - 0.02, glass, 0, y0 + h / 2, -0.01, { parent: g })
  k.box(w + 0.16, 0.05, t + 0.12, frame, 0, y0 - 0.05, 0.02, { parent: g })
}

/** Рама с картинкой на стене (лицом к +Z, если ry не задан). */
export function picture(k: Kit, tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, frame: THREE.Material, parent: THREE.Object3D, ry = 0): THREE.Group {
  const g = k.group(x, y, z, { parent, ry })
  const b = Math.min(w, h) * 0.09
  k.box(w + b * 2, b, 0.04, frame, 0, -h / 2 - b, 0.02, { parent: g, cast: false })
  k.box(w + b * 2, b, 0.04, frame, 0, h / 2, 0.02, { parent: g, cast: false })
  for (const s of [-1, 1]) k.box(b, h, 0.04, frame, s * (w / 2 + b / 2), -h / 2, 0.02, { parent: g, cast: false })
  k.plane(w, h, k.mat('#ffffff', { map: tex, rough: 0.8 }), 0, 0, 0.012, { parent: g })
  return g
}

/** Бархатный шнур на латунных столбиках (музейное ограждение). */
export function rope(k: Kit, pts: P2[], y0: number, parent: THREE.Object3D, M: { brass: THREE.Material; cord: THREE.Material }): void {
  for (const [x, z] of pts) {
    k.cyl(0.11, 0.13, 0.03, M.brass, x, y0, z, { parent, seg: 12 })
    k.cyl(0.018, 0.018, 0.82, M.brass, x, y0 + 0.03, z, { parent, seg: 8 })
    k.ball(0.035, M.brass, x, y0 + 0.88, z, { parent, seg: 8 })
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i]
    const [bx, bz] = pts[i + 1]
    taper(
      k,
      [
        [ax, y0 + 0.82, az],
        [(ax + bx) / 2, y0 + 0.62, (az + bz) / 2],
        [bx, y0 + 0.82, bz],
      ],
      0.016,
      M.cord,
      { parent, seg: 12, sides: 6, cast: false },
    )
  }
}

/** Место стула в ряду: x, y (уровень пола), z, поворот; flip — вверх ножками (свалены в кучу). */
export interface ChairSpot {
  x: number
  y: number
  z: number
  turn: number
  flip?: boolean
}

/** Образец стула — по Kit и по обивке (ChairMats): у второго гарнитура с другой обивкой — свой образец. */
const chairTpl = new WeakMap<Kit, Map<ChairMats, THREE.Mesh[]>>()

/**
 * Много одинаковых стульев Гамбса сразу: стул строится один раз (parts/gambs.ts), сливается по материалам
 * и расставляется копиями (InstancedMesh — один вызов отрисовки на материал на все стулья).
 * Спрятать стул: chairShow(set, i, false).
 */
export function chairSet(k: Kit, CM: ChairMats, spots: ChairSpot[], parent: THREE.Object3D): THREE.InstancedMesh[] {
  let byMats = chairTpl.get(k)
  if (!byMats) chairTpl.set(k, (byMats = new Map()))
  let tpl = byMats.get(CM)
  if (!tpl) {
    const tmp = new THREE.Group()
    gambs(k, tmp, CM)
    k.bake(tmp)
    tpl = tmp.children.filter((c): c is THREE.Mesh => c instanceof THREE.Mesh)
    byMats.set(CM, tpl)
  }
  return tpl.map((src) => {
    const im = new THREE.InstancedMesh(src.geometry, src.material, spots.length)
    im.userData.spots = spots
    spots.forEach((s, i) => im.setMatrixAt(i, chairMatrix(s)))
    im.instanceMatrix.needsUpdate = true
    im.castShadow = true
    im.receiveShadow = true
    im.computeBoundingSphere()
    parent.add(im)
    return im
  })
}

const _m = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _p = new THREE.Vector3()
const _s = new THREE.Vector3()

function chairMatrix(s: ChairSpot, scale = 1): THREE.Matrix4 {
  _e.set(0, s.turn * D2R, s.flip ? Math.PI : 0)
  _q.setFromEuler(_e)
  return _m.compose(_p.set(s.x, s.y, s.z), _q, _s.setScalar(scale))
}

/** Показать или спрятать i-й стул набора; spot — переставить его. */
export function chairShow(set: THREE.InstancedMesh[], i: number, on: boolean, spot?: ChairSpot): void {
  for (const im of set) {
    const spots = im.userData.spots as ChairSpot[]
    if (spot) spots[i] = spot
    im.setMatrixAt(i, chairMatrix(spots[i], on ? 1 : 0))
    im.instanceMatrix.needsUpdate = true
    im.computeBoundingSphere()
  }
}
