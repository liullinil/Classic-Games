// Общие детали праздничных сцен (глава XIII: Первое мая, пуск трамвая): красные флаги и полотнища с лозунгами,
// хвойные дуги и гирлянды, грузовик двадцатых годов, открытый автомобиль, фордовский полугрузовичок,
// духовые инструменты и барабаны, юпитер и киноаппарат. Всё стоит носом к +X (машины) или лицом к +Z.

import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, ensureDrawn, signTex, softDisc, speckle, stains } from '../../../../src/stage3d/textures'
import { rod, taper } from './shapes'

export const RED = '#c8321f'
export const INK = '#1c1915'
export const PAPER = '#efe6d0'
const D2R = Math.PI / 180

// ───────────── фактуры с повтором ─────────────
// k.tex/k.texN снимают копию с холста фактуры; если холст ещё не нарисован (его рисуют «потом», между кадрами),
// копия уходит в видеокарту пустой и остаётся чёрной до пересборки сцены. Поэтому холст рисуется сразу.

/** k.tex, но холст фактуры нарисован заранее. */
export function texT(k: Kit, map: THREE.Texture, tile: [number, number] | null, o: Parameters<Kit['tex']>[2] = {}): THREE.MeshStandardMaterial {
  ensureDrawn(map)
  return k.tex(map, tile, o)
}

/** k.texN, но холст фактуры нарисован заранее. */
export function texN(k: Kit, map: THREE.Texture, nx: number, ny: number, o: Parameters<Kit['texN']>[3] = {}): THREE.MeshStandardMaterial {
  ensureDrawn(map)
  return k.texN(map, nx, ny, o)
}

/**
 * Брус с развёрткой в метрах (как у стен-выдавок): фактура с повтором tile ложится одинаково на брус любой
 * длины — кирпич не растягивается по длинному простенку.
 */
export function wbox(k: Kit, w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, o: Parameters<Kit['box']>[7] = {}): THREE.Mesh {
  const mesh = k.box(w, h, d, m, x, y, z, o)
  const uv = mesh.geometry.attributes.uv as THREE.BufferAttribute
  const dims: [number, number][] = [
    [d, h],
    [d, h],
    [w, d],
    [w, d],
    [w, h],
    [w, h],
  ]
  for (let f = 0; f < 6; f++)
    for (let i = 0; i < 4; i++) {
      const j = f * 4 + i
      uv.setXY(j, uv.getX(j) * dims[f][0], uv.getY(j) * dims[f][1])
    }
  uv.needsUpdate = true
  return mesh
}

// ───────────── флаги, лозунги, хвоя ─────────────

const flagGeo = new Map<string, THREE.PlaneGeometry>()

/**
 * Красный флаг на древке: полотнище колышется на ветру. Древко стоит в (x, y, z), высота h.
 * ry — куда «смотрит» полотнище (0 — вдоль +X).
 */
export function flag(
  k: Kit,
  x: number,
  y: number,
  z: number,
  o: { h?: number; w?: number; fh?: number; ry?: number; rz?: number; parent?: THREE.Object3D; phase?: number; color?: string; wind?: number; pole?: string } = {},
): THREE.Group {
  const h = o.h ?? 2.4
  const w = o.w ?? 1.1
  const fh = o.fh ?? 0.7
  const g = k.group(x, y, z, { parent: o.parent, ry: o.ry, rz: o.rz })
  k.cyl(0.018, 0.022, h, k.mat(o.pole ?? '#5a4632', { rough: 0.8 }), 0, 0, 0, { parent: g, seg: 8 })
  k.ball(0.04, k.mat('#c9a24a', { rough: 0.35, metal: 0.8 }), 0, h + 0.03, 0, { parent: g, seg: 10, cast: false })
  const key = `${w}:${fh}`
  let base = flagGeo.get(key)
  if (!base) {
    base = new THREE.PlaneGeometry(w, fh, 10, 3)
    base.translate(w / 2 + 0.02, 0, 0)
    flagGeo.set(key, base)
  }
  const geo = base.clone()
  const cloth = new THREE.Mesh(geo, k.mat(o.color ?? RED, { rough: 0.85, side: THREE.DoubleSide }))
  cloth.position.set(0, h - fh / 2 - 0.04, 0)
  cloth.castShadow = true
  cloth.receiveShadow = true
  g.add(cloth)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const x0 = Float32Array.from({ length: pos.count }, (_, i) => pos.getX(i))
  const y0 = Float32Array.from({ length: pos.count }, (_, i) => pos.getY(i))
  const ph = o.phase ?? x * 0.7 + z * 0.3
  const wind = o.wind ?? 1
  k.anim((t) => {
    for (let i = 0; i < pos.count; i++) {
      const u = x0[i] / w
      const a = Math.sin(u * 7.5 - t * 4.2 * wind + ph) * 0.09 * u * wind + Math.sin(u * 3.1 - t * 2.3 + ph) * 0.05 * u
      pos.setZ(i, a)
      pos.setY(i, y0[i] - u * u * 0.08 * (1.2 - wind * 0.5))
    }
    pos.needsUpdate = true
    geo.computeVertexNormals()
  })
  return g
}

/**
 * Полотнище с лозунгом: красное сукно, белые буквы. Середина — в (x, y, z), лицом к +Z.
 * sag — полотнище, натянутое между опорами, чуть провисает и волнуется.
 */
export function slogan(
  k: Kit,
  key: string,
  lines: string[],
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  o: { ry?: number; parent?: THREE.Object3D; sag?: number; bg?: string; fg?: string; serif?: boolean; wave?: boolean } = {},
): THREE.Mesh {
  const px = Math.min(8, w)
  const py = (px * h) / w
  const size = (py / Math.max(1, lines.length)) * 0.62
  const tex = signTex(
    `slogan:${key}`,
    px,
    py,
    lines.map((text) => ({ text, size, color: o.fg ?? '#f4ecd8', ls: 0.12, serif: o.serif, weight: o.serif ? 700 : 600 })),
    { bg: o.bg ?? RED, worn: 0.12, pad: 0.06 },
  )
  const geo = new THREE.PlaneGeometry(w, h, 16, 1)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const sag = o.sag ?? 0
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) / w + 0.5
    pos.setY(i, pos.getY(i) - Math.sin(u * Math.PI) * sag)
  }
  geo.computeVertexNormals()
  const m = new THREE.Mesh(geo, k.mat('#ffffff', { map: tex, rough: 0.9, side: THREE.DoubleSide }))
  m.position.set(x, y, z)
  if (o.ry) m.rotation.y = o.ry * D2R
  m.castShadow = true
  m.receiveShadow = true
  ;(o.parent ?? k.root).add(m)
  if (o.wave) {
    const z0 = Float32Array.from({ length: pos.count }, () => 0)
    const ph = x * 0.4
    k.anim((t) => {
      for (let i = 0; i < pos.count; i++) {
        const u = pos.getX(i) / w + 0.5
        pos.setZ(i, z0[i] + Math.sin(u * 9 - t * 2.6 + ph) * 0.05 * Math.sin(u * Math.PI))
      }
      pos.needsUpdate = true
    })
  }
  return m
}

/** Хвоя: тёмно-зелёные лапы с иглами (фактура для гирлянд и дуг). */
export function needlesTex(): THREE.CanvasTexture {
  return canvasTex('ch13-needles', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2c3a24'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 900; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const a = rnd() * Math.PI * 2
      const l = 5 + rnd() * 9
      ctx.strokeStyle = rnd() < 0.5 ? `rgba(70,96,52,${0.5 + rnd() * 0.5})` : `rgba(18,28,14,${0.4 + rnd() * 0.5})`
      ctx.lineWidth = 1 + rnd()
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 600, 0.2)
  })
}

/**
 * Хвойная дуга над воротами: толстая гирлянда из лап по дуге, с пучками хвои и красным бантом в замке.
 * cx — середина, y0 — высота пят дуги, span — пролёт, rise — подъём.
 */
export function pineArch(k: Kit, cx: number, y0: number, z: number, span: number, rise: number, o: { parent?: THREE.Object3D; r?: number; bow?: boolean } = {}): THREE.Group {
  const g = k.group(0, 0, 0, { parent: o.parent })
  const m = texT(k, needlesTex(), [0.6, 0.6], { rough: 1 })
  const pts: V3[] = []
  const n = 14
  for (let i = 0; i <= n; i++) {
    const a = Math.PI * (1 - i / n)
    pts.push([cx + Math.cos(a) * span * 0.5, y0 + Math.sin(a) * rise, z])
  }
  const r = o.r ?? 0.17
  taper(k, pts, (t) => r * (0.85 + 0.25 * Math.sin(t * Math.PI)), m, { parent: g, seg: 48, sides: 8 })
  // пучки лап торчат из гирлянды
  const tuft = new THREE.ConeGeometry(r * 0.75, r * 2.6, 5)
  for (let i = 0; i < 26; i++) {
    const t = i / 25
    const a = Math.PI * (1 - t)
    const px = cx + Math.cos(a) * span * 0.5
    const py = y0 + Math.sin(a) * rise
    const mesh = new THREE.Mesh(tuft, m)
    mesh.position.set(px + (k.rnd() - 0.5) * 0.1, py + (k.rnd() - 0.5) * 0.1, z + (k.rnd() - 0.3) * r)
    mesh.rotation.set(k.rnd() * 6.28, k.rnd() * 6.28, k.rnd() * 6.28)
    mesh.castShadow = true
    g.add(mesh)
  }
  k.bake(g)
  if (o.bow ?? true) bow(k, cx, y0 + rise + 0.05, z + r + 0.02, 0.5, o.parent)
  return g
}

/** Гирлянда хвои, провисающая между двумя точками (по карнизу, вдоль перил трибуны). */
export function pineSwag(k: Kit, a: V3, b: V3, sag: number, o: { parent?: THREE.Object3D; r?: number } = {}): THREE.Mesh {
  const pts: V3[] = []
  for (let i = 0; i <= 10; i++) {
    const t = i / 10
    pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t])
  }
  return taper(k, pts, o.r ?? 0.08, texT(k, needlesTex(), [0.5, 0.5], { rough: 1 }), { parent: o.parent, seg: 30, sides: 7, cast: false })
}

/** Большой красный бант (на груди у Альхена, в замке хвойной дуги, на ленточке). s — ширина. */
export function bow(k: Kit, x: number, y: number, z: number, s: number, parent?: THREE.Object3D, color = RED): THREE.Group {
  const g = k.group(x, y, z, { parent })
  const m = k.mat(color, { rough: 0.6 })
  for (const sx of [-1, 1]) {
    k.ball(s * 0.24, m, sx * s * 0.25, 0, 0, { parent: g, scale: [1.15, 0.72, 0.42], cast: false })
    taper(
      k,
      [
        [sx * s * 0.04, -s * 0.04, 0.005],
        [sx * s * 0.12, -s * 0.3, 0.01],
        [sx * s * 0.2, -s * 0.55, 0],
      ],
      (t) => s * (0.06 - t * 0.02),
      m,
      { parent: g, cast: false, sides: 6 },
    )
  }
  k.ball(s * 0.1, m, 0, 0, s * 0.03, { parent: g, cast: false })
  return g
}

// ───────────── машины ─────────────

export interface Car {
  root: THREE.Group
  body: THREE.Group
  wheels: THREE.Group[]
}

function wheel(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, r: number, o: { spokes?: number; disc?: boolean; tyre?: THREE.Material; rim?: THREE.Material } = {}): THREE.Group {
  const w = k.group(x, y, z, { parent })
  const tyreM = o.tyre ?? k.mat('#1b1917', { rough: 0.92 })
  const rimM = o.rim ?? k.mat('#5a4a36', { rough: 0.6 })
  const tyre = new THREE.Mesh(new THREE.TorusGeometry(r * 0.83, r * 0.16, 8, 26), tyreM)
  tyre.castShadow = true
  w.add(tyre)
  if (o.disc) {
    k.cyl(r * 0.7, r * 0.7, 0.05, rimM, 0, 0, -0.025, { parent: w, rx: 90, seg: 20 })
  } else {
    w.add(new THREE.Mesh(new THREE.TorusGeometry(r * 0.68, r * 0.05, 6, 24), rimM))
    const n = o.spokes ?? 10
    for (let i = 0; i < n; i++) k.box(r * 0.08, r * 1.36, r * 0.07, rimM, 0, 0, 0, { parent: w, rz: (i * 180) / n, cast: false })
  }
  k.cyl(r * 0.17, r * 0.17, 0.12, k.mat('#2a2622', { rough: 0.5, metal: 0.4 }), 0, 0, -0.06, { parent: w, rx: 90, seg: 10 })
  return w
}

/**
 * Грузовик двадцатых годов (АМО-Ф-15): капот с радиатором, открытая кабина под брезентовым верхом,
 * бортовая платформа. Носом к +X, середина задней оси — в начале координат группы; колёса — радиус 0,45.
 * bed — группа платформы (пол на высоте 1,1 м) — на неё ставят детей или фанерный паровоз.
 */
export function lorry(k: Kit, o: { color?: string; parent?: THREE.Object3D; x?: number; z?: number; ry?: number; sides?: number; cab?: boolean } = {}): Car & { bed: THREE.Group } {
  const root = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const body = k.group(0, 0, 0, { parent: root })
  const paint = k.mat(o.color ?? '#4a5246', { rough: 0.55, metal: 0.2 })
  const black = k.mat('#161514', { rough: 0.6 })
  const wood = k.mat('#7a6446', { rough: 0.9 })
  const brass = k.mat('#c2a460', { rough: 0.35, metal: 0.7 })
  const wheels = [wheel(k, root, 0, 0.45, 0.82, 0.45), wheel(k, root, 0, 0.45, -0.82, 0.45), wheel(k, root, 3.1, 0.45, 0.78, 0.45), wheel(k, root, 3.1, 0.45, -0.78, 0.45)]
  for (const w of wheels) if (w.position.z < 0) w.rotation.y = Math.PI
  // рама и крылья
  k.box(5.0, 0.18, 0.9, black, 1.3, 0.5, 0, { parent: body })
  for (const s of [-1, 1]) {
    k.box(0.9, 0.05, 0.36, black, 3.1, 0.98, s * 0.8, { parent: body, rz: -6 })
    k.box(1.1, 0.05, 0.4, black, 2.2, 0.62, s * 0.8, { parent: body })
  }
  // радиатор и капот
  k.box(0.12, 0.8, 0.74, brass, 3.86, 0.62, 0, { parent: body })
  k.box(0.13, 0.66, 0.6, k.mat('#2a2826', { rough: 0.8 }), 3.87, 0.69, 0, { parent: body })
  k.box(1.15, 0.62, 0.78, paint, 3.25, 0.68, 0, { parent: body })
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k.box(0.06, 0.24, 0.01, black, 2.9 + i * 0.13, 0.98, s * 0.395, { parent: body })
  for (const s of [-1, 1]) k.cyl(0.1, 0.12, 0.14, brass, 3.98, 1.18, s * 0.34, { parent: body, rz: -90 })
  // кабина: щиток, сиденье, брезентовый верх на стойках
  k.box(0.08, 0.7, 1.5, paint, 2.66, 0.68, 0, { parent: body })
  k.box(0.9, 0.08, 1.5, black, 2.2, 0.98, 0, { parent: body })
  k.box(0.5, 0.36, 1.4, k.mat('#3a2a20', { rough: 0.7 }), 2.0, 1.06, 0, { parent: body })
  k.box(0.1, 0.6, 1.4, k.mat('#3a2a20', { rough: 0.7 }), 1.78, 1.3, 0, { parent: body })
  if (o.cab ?? true) {
    const canvas = k.mat('#4a463c', { rough: 1 })
    for (const s of [-1, 1]) {
      rod(k, [2.62, 1.0, s * 0.72], [2.62, 2.15, s * 0.72], 0.022, black, body)
      rod(k, [1.76, 1.0, s * 0.72], [1.76, 2.15, s * 0.72], 0.022, black, body)
    }
    k.box(1.06, 0.05, 1.6, canvas, 2.2, 2.15, 0, { parent: body })
    k.box(0.04, 0.4, 1.5, k.mat('#9fb4b8', { rough: 0.1, metal: 0.2, transparent: true, opacity: 0.3 }), 2.66, 1.4, 0, { parent: body })
  }
  // рулевое колесо
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.014, 6, 20), black)
  sw.position.set(2.45, 1.35, 0.32)
  sw.rotation.set(0, Math.PI / 2, 0.5, 'YZX')
  body.add(sw)
  // платформа
  const bed = k.group(-0.4, 1.1, 0, { parent: body })
  const L = 3.6
  k.box(L, 0.08, 1.9, wood, 0, -0.08, 0, { parent: bed })
  const sh = o.sides ?? 0.42
  if (sh > 0) {
    for (const s of [-1, 1]) {
      k.box(L, sh, 0.05, wood, 0, 0, s * 0.95, { parent: bed })
      for (const dx of [-1.4, -0.45, 0.45, 1.4]) k.box(0.06, sh + 0.02, 0.07, black, dx, 0, s * 0.97, { parent: bed })
    }
    k.box(0.05, sh, 1.9, wood, -L / 2, 0, 0, { parent: bed })
    k.box(0.05, sh, 1.9, wood, L / 2, 0, 0, { parent: bed })
  }
  return { root, body, wheels, bed }
}

/**
 * Открытый туристский автомобиль (комсомольцы во фраках; старый «фиат» Гаврилина). Носом к +X, задняя ось —
 * в начале координат группы. top — поднятый брезентовый верх («фиат» поджидает в ночи).
 */
export function tourer(k: Kit, o: { color: string; parent?: THREE.Object3D; x?: number; z?: number; ry?: number; top?: boolean; plate?: string } = { color: '#3b4a42' }): Car {
  const root = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const body = k.group(0, 0, 0, { parent: root })
  const paint = k.mat(o.color, { rough: 0.45, metal: 0.3 })
  const paintDS = k.mat(o.color, { rough: 0.45, metal: 0.3, side: THREE.DoubleSide })
  const black = k.mat('#141312', { rough: 0.6 })
  const brass = k.mat('#c9ad6a', { rough: 0.3, metal: 0.75 })
  const leather = k.mat('#3d2b1f', { rough: 0.6 })
  const wheels = [wheel(k, root, 0, 0.4, 0.7, 0.4), wheel(k, root, 0, 0.4, -0.7, 0.4), wheel(k, root, 2.75, 0.4, 0.7, 0.4), wheel(k, root, 2.75, 0.4, -0.7, 0.4)]
  for (const w of wheels) if (w.position.z < 0) w.rotation.y = Math.PI
  k.box(3.9, 0.12, 0.82, black, 1.35, 0.36, 0, { parent: body })
  for (const s of [-1, 1]) k.box(1.6, 0.04, 0.22, black, 1.35, 0.4, s * 0.8, { parent: body })
  const fender = (x: number, z: number, front: boolean) => {
    const g = new THREE.CylinderGeometry(0.46, 0.46, 0.25, 18, 1, true, front ? 1.22 : 1.57, front ? 3.49 : 3.54)
    const m = new THREE.Mesh(g, paintDS)
    m.rotation.x = Math.PI / 2
    m.position.set(x, 0.4, z)
    m.castShadow = true
    body.add(m)
  }
  for (const s of [-1, 1]) {
    fender(2.75, s * 0.7, true)
    fender(0, s * 0.7, false)
  }
  k.box(0.13, 0.66, 0.58, brass, 3.32, 0.46, 0, { parent: body })
  k.box(1.1, 0.5, 0.56, paint, 2.72, 0.5, 0, { parent: body })
  // кузов-«ванна»
  const x0 = -0.45
  const x1 = 2.15
  k.box(x1 - x0, 0.06, 0.92, black, (x0 + x1) / 2, 0.47, 0, { parent: body })
  for (const s of [-1, 1]) k.box(x1 - x0, 0.6, 0.045, paint, (x0 + x1) / 2, 0.5, s * 0.46, { parent: body })
  k.box(0.05, 0.64, 0.92, paint, x0, 0.5, 0, { parent: body })
  k.box(0.32, 0.66, 0.92, paint, x1, 0.5, 0, { parent: body })
  k.box(0.5, 0.28, 0.86, leather, 1.45, 0.52, 0, { parent: body })
  k.box(0.12, 0.46, 0.86, leather, 1.12, 0.74, 0, { parent: body, rz: 8 })
  k.box(0.62, 0.3, 0.86, leather, 0.15, 0.52, 0, { parent: body })
  k.box(0.12, 0.5, 0.86, leather, -0.3, 0.78, 0, { parent: body, rz: 10 })
  for (const s of [-1, 1]) k.box(0.032, 0.46, 0.032, brass, 2.3, 1.12, s * 0.44, { parent: body })
  k.plane(0.86, 0.42, k.mat('#a8bcc0', { rough: 0.1, metal: 0.3, transparent: true, opacity: 0.25 }), 2.31, 1.38, 0, { parent: body, ry: 90 })
  for (const s of [-1, 1]) k.cyl(0.1, 0.11, 0.15, brass, 3.42, 0.9, s * 0.38, { parent: body, rz: -90 })
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.014, 6, 20), black)
  sw.position.set(1.9, 1.08, -0.24)
  sw.rotation.set(0, Math.PI / 2, 0.62, 'YZX')
  body.add(sw)
  if (o.top) {
    const canvas = k.mat('#2e2a24', { rough: 1, side: THREE.DoubleSide })
    const g = new THREE.CylinderGeometry(0.9, 0.9, 2.4, 14, 1, true, -1.1, 2.2)
    const m = new THREE.Mesh(g, canvas)
    m.rotation.z = Math.PI / 2
    m.scale.set(1, 1, 0.52)
    m.position.set(0.9, 0.85, 0)
    m.castShadow = true
    body.add(m)
  } else {
    k.cyl(0.14, 0.14, 0.96, k.mat('#3a352c', { rough: 0.95 }), -0.52, 1.18, -0.48, { parent: body, rx: 90, seg: 10 })
  }
  if (o.plate) {
    const pm = k.mat('#ffffff', { map: signTex(`ch13-plate-${o.plate}`, 2.4, 1, [{ text: o.plate, size: 0.55, color: INK, ls: 0.05 }], { bg: '#ece6d4', border: INK, worn: 0.3, pad: 0.12 }), rough: 0.7 })
    k.plane(0.46, 0.19, pm, 3.44, 0.3, 0, { parent: body, ry: 90 })
    k.plane(0.46, 0.19, pm, -0.49, 0.6, 0.12, { parent: body, ry: -90 })
  }
  return { root, body, wheels }
}

/**
 * Фордовский полугрузовичок (Форд-TT) кинохроники: высокий тонкий капот, закрытая кабинка, короткая платформа
 * под брезентом. Носом к +X, задняя ось — в начале координат группы.
 */
export function fordTT(k: Kit, o: { parent?: THREE.Object3D; x?: number; z?: number; ry?: number } = {}): Car & { bed: THREE.Group } {
  const root = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const body = k.group(0, 0, 0, { parent: root })
  const paint = k.mat('#4a524a', { rough: 0.45, metal: 0.3 })
  const black = k.mat('#121212', { rough: 0.6 })
  const wood = k.mat('#6a5640', { rough: 0.9 })
  const wheels = [wheel(k, root, 0, 0.42, 0.72, 0.42, { spokes: 12 }), wheel(k, root, 0, 0.42, -0.72, 0.42, { spokes: 12 }), wheel(k, root, 2.6, 0.38, 0.68, 0.38, { spokes: 12 }), wheel(k, root, 2.6, 0.38, -0.68, 0.38, { spokes: 12 })]
  for (const w of wheels) if (w.position.z < 0) w.rotation.y = Math.PI
  k.box(4.0, 0.14, 0.8, black, 1.1, 0.42, 0, { parent: body })
  k.box(0.1, 0.62, 0.52, k.mat('#2a2a28', { rough: 0.7 }), 3.22, 0.58, 0, { parent: body })
  k.box(0.9, 0.5, 0.5, paint, 2.75, 0.62, 0, { parent: body })
  for (const s of [-1, 1]) k.box(0.95, 0.04, 0.3, black, 2.6, 0.78, s * 0.68, { parent: body, rz: -10 })
  // кабинка
  k.box(1.0, 1.25, 1.36, paint, 1.8, 0.55, 0, { parent: body })
  k.box(1.1, 0.06, 1.46, black, 1.8, 1.8, 0, { parent: body })
  const glass = k.mat('#9fb4b8', { rough: 0.1, metal: 0.2, transparent: true, opacity: 0.35 })
  k.plane(1.1, 0.5, glass, 2.31, 1.45, 0, { parent: body, ry: 90 })
  for (const s of [-1, 1]) k.plane(0.6, 0.45, glass, 1.85, 1.45, s * 0.685, { parent: body, ry: s < 0 ? 180 : 0 })
  // платформа под брезентом
  k.box(2.2, 0.08, 1.6, wood, 0.2, 0.84, 0, { parent: body })
  for (const s of [-1, 1]) k.box(2.2, 0.36, 0.05, wood, 0.2, 0.9, s * 0.8, { parent: body })
  k.box(0.05, 0.36, 1.6, wood, -0.88, 0.9, 0, { parent: body })
  const bed = k.group(0.2, 0.92, 0, { parent: body })
  for (const s of [-1, 1]) k.cyl(0.11, 0.11, 0.06, k.mat('#c9ad6a', { rough: 0.3, metal: 0.7 }), 3.27, 0.86, s * 0.3, { parent: body, rz: -90 })
  return { root, body, wheels, bed }
}

// ───────────── оркестр ─────────────

const brassCache = new WeakMap<Kit, THREE.MeshStandardMaterial>()
export function brass(k: Kit): THREE.MeshStandardMaterial {
  let m = brassCache.get(k)
  if (!m) {
    m = k.mat('#d4b25a', { rough: 0.28, metal: 0.9 })
    brassCache.set(k, m)
  }
  return m
}

/** Труба (корнет) в руке: раструб вперёд. Крепится к кисти (d.armR.c). */
export function trumpet(k: Kit, hand: THREE.Object3D, s = 1): THREE.Group {
  const g = k.group(0, -0.05 * s, 0.03 * s, { parent: hand, rx: -90 })
  const m = brass(k)
  k.cyl(0.008 * s, 0.008 * s, 0.34 * s, m, 0, -0.06 * s, 0, { parent: g, seg: 8, cast: false })
  k.lathe([[0.008 * s, 0], [0.016 * s, 0.05 * s], [0.035 * s, 0.09 * s], [0.06 * s, 0.11 * s]], m, 0, 0.27 * s, 0, { parent: g, cast: false })
  k.box(0.05 * s, 0.05 * s, 0.03 * s, m, 0, 0.02 * s, 0.02 * s, { parent: g, cast: false })
  return g
}

/** Геликон — большая басовая труба, обвивающая плечо; раструб над головой. Крепится к корпусу (d.torso). */
export function helicon(k: Kit, torso: THREE.Object3D, s = 1): THREE.Group {
  const g = k.group(0.02 * s, 0.32 * s, 0.03 * s, { parent: torso })
  const m = brass(k)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2 * s, 0.03 * s, 8, 26), m)
  ring.rotation.set(0.3, 0.6, 0.4)
  g.add(ring)
  k.lathe([[0.03 * s, 0], [0.06 * s, 0.1 * s], [0.12 * s, 0.18 * s], [0.2 * s, 0.22 * s]], m, -0.12 * s, 0.2 * s, -0.05 * s, { parent: g, cast: false })
  return g
}

/** Барабан: большой (на ремне у живота или лежит на земле) или пионерский малый. Бок — красный с белой «ёлкой» шнуров. */
export function drum(k: Kit, r: number, h: number, o: { parent?: THREE.Object3D; x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; shell?: string } = {}): THREE.Group {
  const g = k.group(o.x ?? 0, o.y ?? 0, o.z ?? 0, { parent: o.parent, rx: o.rx, ry: o.ry, rz: o.rz })
  const shell = canvasTex(`ch13-drum:${o.shell ?? RED}`, 256, 64, (ctx, w, hh, rnd) => {
    ctx.fillStyle = o.shell ?? RED
    ctx.fillRect(0, 0, w, hh)
    ctx.strokeStyle = '#f2ead6'
    ctx.lineWidth = 2
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath()
      ctx.moveTo(x, 6)
      ctx.lineTo(x + 16, hh - 6)
      ctx.lineTo(x + 32, 6)
      ctx.stroke()
    }
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, 5)
    ctx.fillRect(0, hh - 5, w, 5)
    stains(ctx, w, hh, rnd, 4, 0.2)
  })
  const side = k.mat('#ffffff', { map: shell, rough: 0.6 })
  k.cyl(r, r, h, side, 0, -h / 2, 0, { parent: g, seg: 20 })
  const skin = k.mat('#ece2c8', { rough: 0.8 })
  k.cyl(r * 1.01, r * 1.01, 0.012, skin, 0, h / 2 - 0.004, 0, { parent: g, seg: 20, cast: false })
  k.cyl(r * 1.01, r * 1.01, 0.012, skin, 0, -h / 2 - 0.008, 0, { parent: g, seg: 20, cast: false })
  return g
}

/** Барабанная палочка в кисти. */
export function stick(k: Kit, hand: THREE.Object3D, s = 1): THREE.Mesh {
  return k.cyl(0.007 * s, 0.009 * s, 0.34 * s, k.mat('#c8b48a', { rough: 0.6 }), 0, -0.04 * s, 0.02 * s, { parent: hand, rx: 70, seg: 6, cast: false })
}

/** Флейта или гобой: тонкая трубка у губ. Крепится к кисти. */
export function flute(k: Kit, hand: THREE.Object3D, s = 1, black = false): THREE.Mesh {
  const m = black ? k.mat('#1a1614', { rough: 0.4 }) : k.mat('#d8d4c8', { rough: 0.25, metal: 0.8 })
  return k.cyl(0.007 * s, 0.007 * s, 0.5 * s, m, 0, -0.04 * s, 0.02 * s, { parent: hand, rz: 90, seg: 6, cast: false })
}

/** Бумажный флажок на палочке — в руке у ребёнка. */
export function paperFlag(k: Kit, hand: THREE.Object3D, s = 1, color = RED): THREE.Group {
  const g = k.group(0, -0.03 * s, 0.02 * s, { parent: hand })
  k.cyl(0.004, 0.004, 0.4 * s, k.mat('#cbb48a'), 0, 0, 0, { parent: g, seg: 5, cast: false })
  k.plane(0.16 * s, 0.11 * s, k.mat(color, { rough: 0.9, side: THREE.DoubleSide }), 0.085 * s, 0.33 * s, 0, { parent: g })
  return g
}

// ───────────── кино ─────────────

/** Юпитер — прожектор на треноге; горит, когда on. Стоит в (x, z), светит в сторону поворота ry. */
export function jupiter(k: Kit, x: number, z: number, ry: number, parent?: THREE.Object3D): { g: THREE.Group; set(on: boolean): void } {
  const g = k.group(x, 0, z, { parent, ry })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [Math.cos(a) * 0.45, 0, Math.sin(a) * 0.45], [0, 1.5, 0], 0.016, iron, g)
  }
  rod(k, [0, 1.5, 0], [0, 2.0, 0], 0.022, iron, g)
  const head = k.group(0, 2.05, 0, { parent: g, rx: -8 })
  k.cyl(0.26, 0.3, 0.42, iron, 0, -0.21, 0, { parent: head, rx: 90, seg: 16 })
  const lens = new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(new THREE.CircleGeometry(0.25, 20), k.glow('#fff4d8'))
  lens.position.set(0, 0, 0.215)
  head.add(lens)
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fff2d0'), transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  halo.scale.set(1.8, 1.8, 1)
  halo.position.set(0, 0, 0.35)
  head.add(halo)
  const spot = new THREE.SpotLight(0xfff2da, 0, 30, 0.5, 0.5, 1.2)
  spot.position.set(0, 0, 0.2)
  spot.target.position.set(0, -1.8, 8)
  head.add(spot, spot.target)
  const lit: THREE.Material = lens.material
  const dark: THREE.Material = k.mat('#4a4844', { rough: 0.2, metal: 0.4 })
  const set = (on: boolean) => {
    lens.material = on ? lit : dark
    halo.visible = on
    spot.intensity = on ? 60 : 0
  }
  set(false)
  return { g, set }
}

/** Киноаппарат на треноге с ручкой (оператор крутит). */
export function cineCamera(k: Kit, x: number, z: number, ry: number, parent?: THREE.Object3D): { g: THREE.Group; crank: THREE.Group } {
  const g = k.group(x, 0, z, { parent, ry })
  const wood = k.mat('#5a4430', { rough: 0.6 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5
    rod(k, [Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42], [0, 1.3, 0], 0.018, wood, g)
  }
  const box = k.mat('#2a241e', { rough: 0.5, metal: 0.2 })
  k.box(0.22, 0.3, 0.42, box, 0, 1.32, 0, { parent: g })
  for (const dz of [-0.08, 0.1]) k.cyl(0.12, 0.12, 0.05, box, 0, 1.72, dz, { parent: g, rz: 90, seg: 16 })
  k.cyl(0.05, 0.06, 0.16, k.mat('#141210', { rough: 0.3, metal: 0.5 }), 0, 1.47, 0.28, { parent: g, rx: 90, seg: 12 })
  const crank = k.group(0.13, 1.47, -0.05, { parent: g })
  k.box(0.02, 0.12, 0.02, k.mat('#8a7a5a', { metal: 0.6, rough: 0.4 }), 0.01, -0.06, 0, { parent: crank, cast: false })
  return { g, crank }
}

/** Фотоаппарат-зеркалка на груди корреспондента: коробка с шахтой видоискателя, на ремешке. */
export function reflexCamera(k: Kit, torso: THREE.Object3D, s = 1): THREE.Group {
  const g = k.group(0, 0.22 * s, 0.17 * s, { parent: torso })
  const box = k.mat('#1e1b18', { rough: 0.55, metal: 0.15 })
  k.box(0.13 * s, 0.13 * s, 0.11 * s, box, 0, 0, 0, { parent: g })
  k.box(0.09 * s, 0.05 * s, 0.09 * s, box, 0, 0.13 * s, -0.005 * s, { parent: g })
  k.cyl(0.03 * s, 0.034 * s, 0.05 * s, k.mat('#0e0d0c', { rough: 0.2, metal: 0.6 }), 0, 0.06 * s, 0.075 * s, { parent: g, rx: 90, seg: 12 })
  rod(k, [-0.06 * s, 0.12 * s, -0.02 * s], [-0.09 * s, 0.32 * s, -0.12 * s], 0.005 * s, k.mat('#3a2a1e'), g)
  rod(k, [0.06 * s, 0.12 * s, -0.02 * s], [0.09 * s, 0.32 * s, -0.12 * s], 0.005 * s, k.mat('#3a2a1e'), g)
  return g
}

/** Блокнот в руке (корреспонденты записывают). */
export function notebook(k: Kit, hand: THREE.Object3D, s = 1): THREE.Group {
  const g = k.group(0, -0.05 * s, 0.04 * s, { parent: hand, rx: -50 })
  k.box(0.1 * s, 0.012 * s, 0.14 * s, k.mat('#efe6d0', { rough: 0.9 }), 0, 0, 0, { parent: g, cast: false })
  k.box(0.102 * s, 0.006 * s, 0.142 * s, k.mat('#3a2e26', { rough: 0.8 }), 0, -0.008 * s, 0, { parent: g, cast: false })
  return g
}

/** Вперёд выставленная рука с семечками: кукла лузгает (анимация — в сцене). */
export const SEEDS_ARM: [number, number, number, number] = [62, -22, 132, -44]

// ───────────── толпа на дальнем плане ─────────────

const PEG_WOOD = '#d8b58c'

/**
 * Дальняя толпа — неподвижные куколки-кегли, слитые в одну сетку с цветом в вершинах (одна отрисовка на всю
 * толпу). Силуэт повторяет кукол сцены: основание, точёный корпус, шар головы, картуз или платок.
 * spots — [x, z, рост?]; палитры одежды и уборов перебираются по кругу.
 */
export function crowdMass(
  k: Kit,
  spots: [number, number, number?][],
  o: { coats: string[]; legs?: string[]; hats?: (string | null)[]; parent?: THREE.Object3D; arms?: number; flags?: number } = { coats: ['#4a4a46'] },
): THREE.Mesh {
  const parts: THREE.BufferGeometry[] = []
  const paint = (g: THREE.BufferGeometry, color: string) => {
    const c = new THREE.Color(color)
    const n = g.attributes.position.count
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) c.toArray(arr, i * 3)
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3))
    return g
  }
  const legs = o.legs ?? ['#2e2c2a', '#3a3632', '#45423b']
  const hats = o.hats ?? ['#2a2622', null, '#3a3630', '#c8321f', null, '#d8cfb6']
  spots.forEach(([x, z, hh], i) => {
    const s = (hh ?? 1.6 + ((i * 37) % 10) * 0.025) / 1.75
    const coat = o.coats[i % o.coats.length]
    const female = i % 3 === 1
    const fig: THREE.BufferGeometry[] = []
    const base = new THREE.CylinderGeometry(0.12 * s, female ? 0.22 * s : 0.12 * s, 0.86 * s, 7)
    base.translate(0, 0.43 * s, 0)
    fig.push(paint(base, female ? coat : legs[i % legs.length]))
    const torso = new THREE.CylinderGeometry(0.15 * s, 0.15 * s, 0.56 * s, 7)
    torso.translate(0, 1.13 * s, 0)
    fig.push(paint(torso, coat))
    const sh = new THREE.SphereGeometry(0.15 * s, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2)
    sh.translate(0, 1.41 * s, 0)
    fig.push(paint(sh, coat))
    const head = new THREE.SphereGeometry(0.105 * s, 8, 6)
    head.translate(0, 1.6 * s, 0)
    fig.push(paint(head, PEG_WOOD))
    const hat = female ? (i % 2 ? '#c8321f' : '#8a8070') : hats[i % hats.length]
    if (hat) {
      const cap = female ? new THREE.SphereGeometry(0.112 * s, 8, 4, 0, Math.PI * 2, 0, Math.PI * 0.55) : new THREE.CylinderGeometry(0.11 * s, 0.115 * s, 0.07 * s, 8)
      cap.translate(0, female ? 1.61 * s : 1.7 * s, 0)
      fig.push(paint(cap, hat))
    }
    // поднятая рука (машут) — у каждого arms-го
    if (o.arms && i % o.arms === 0) {
      const arm = new THREE.CylinderGeometry(0.04 * s, 0.04 * s, 0.55 * s, 5)
      arm.rotateZ(0.35)
      arm.translate(0.24 * s, 1.62 * s, 0)
      fig.push(paint(arm, coat))
      if (o.flags) {
        const f = new THREE.PlaneGeometry(0.2 * s, 0.14 * s)
        f.translate(0.45 * s, 1.95 * s, 0)
        fig.push(paint(f, RED))
      }
    }
    // разворот к сцене и место
    const m = new THREE.Matrix4().makeTranslation(x, 0, z).multiply(new THREE.Matrix4().makeRotationY((((i * 53) % 40) - 20) * D2R))
    for (const g of fig) {
      g.applyMatrix4(m)
      parts.push(g)
    }
  })
  for (const p of parts) {
    for (const name of Object.keys(p.attributes)) if (!['position', 'normal', 'color'].includes(name)) p.deleteAttribute(name)
  }
  const merged = mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p)))
  for (const p of parts) p.dispose()
  const mesh = new THREE.Mesh(merged ?? new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide }))
  mesh.castShadow = true
  mesh.receiveShadow = true
  ;(o.parent ?? k.root).add(mesh)
  return mesh
}
