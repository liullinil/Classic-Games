// Пристань «Бармино» и высокий берег (глава XXXII): дебаркадер, мостки, полоса песка, склон с террасами и
// съездами, яблоневые сады, село по бровке, чайная Коробкова у спуска. Ею пользуются сцены barmino (вся пристань
// с людьми) и steamer (берег за левым бортом, когда «Скрябин» стоит у Бармина — флаг shore=barmino).
// Здесь же — лозунг на кумаче («Все — на тираж!»), который Остап малюет на верхней палубе и вешает на борт.
//
// «На пристань «Бармино» полетела гирька со шпагатом. На этой леске пристанские потащили к себе толстый конец
// причального каната»; «всем боком пристал к дебаркадеру»; «На звуки музыки со всего Бармина сбежались дети, а за
// ними из яблоневых садов двинулись мужики и бабы»; «С крыльца чайной Коробкова полились первые звуки доклада»;
// «Зрители разместились на береговых склонах»; «На террасах и съездах берега расположились зрители».
//
// Оси (как у пристани в Нижнем, parts/../nizhny.ts): берег — к −Z, река — к +Z, вверх по течению — +X. Урез воды —
// z = 0. «Скрябин» стоит носом вверх по течению, левым бортом к дебаркадеру: середина корпуса — (0, 0, SZ).

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, roofTin, speckle, stains } from '../../../../src/stage3d/textures'
import { stamp } from './office'
import { SK } from './skryabin'
import { grassTex, leafTex, slopeTex } from './summer'
import { fitText, SERIF, woodHouse } from './town'
import { sandTex } from './volga'

const D2R = Math.PI / 180
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const ss = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

// ───────────── размеры ─────────────

/** Дебаркадер: понтон с палубой на высоте y. */
export const PIER = { x0: -13, x1: 13, z0: 6, z1: 12, y: 1.0 }
/** «Скрябин» у дебаркадера (середина корпуса). */
export const SX = 0
export const SZ = PIER.z1 + SK.PZ + 0.05
/** Мостки с берега на дебаркадер (x середины). */
export const BRIDGE_X = -2
/** Сходни с дебаркадера на галерею левого борта. */
export const GX = SX + (SK.GANG.x0 + SK.GANG.x1) / 2
export const G_LOW: V3 = [GX, PIER.y, PIER.z1 - 0.25]
export const G_TOP: V3 = [GX, SK.DECK - 0.05, SZ - SK.HB + 0.05]
/** Полоса песка (до z = BEACH) и склон до бровки (z = BROW). */
export const BEACH = -14
export const BROW = -50
/** Чайная Коробкова: фасад (крыльцо) смотрит к реке. */
export const TEA = { x0: -23, w: 9, z: -7.4, depth: 6 }
/** Импровизированная сцена: дощатый помост лицом к склону. */
export const STAGE = { x: 13, z: -4.2, w: 6.4, d: 3.2, h: 0.62 }
/** Съезды — от песка наискось к бровке: [x, z] низа и верха. */
const RAMPS: [number, number, number, number][] = [
  [30, BEACH + 1, -6, BROW - 2],
  [-34, BEACH + 1, -58, BROW - 2],
]

/** Высота земли. */
export function groundY(x: number, z: number): number {
  if (z > 0) return 0.15 - z * 0.3
  if (z > BEACH) return 0.15 + (-z / -BEACH) * 0.75 + Math.sin(x * 0.21) * 0.04
  const u = clamp01((-z + BEACH) / (BEACH - BROW))
  const f = 0.35 * ss(0, 0.2, u) + 0.35 * ss(0.32, 0.52, u) + 0.3 * ss(0.66, 0.92, u)
  let y = 0.9 + 15.1 * f + Math.sin(x * 0.045 + z * 0.02) * 0.7 * Math.sin(u * Math.PI)
  if (z < BROW) y = 16 + Math.sin(x * 0.03) * 0.5 + Math.sin(z * 0.05 + x * 0.02) * 0.4
  // съезды: дорога врезана в склон
  for (const [ax, az, bx, bz] of RAMPS) {
    const dx = bx - ax
    const dz = bz - az
    const L2 = dx * dx + dz * dz
    const t = clamp01(((x - ax) * dx + (z - az) * dz) / L2)
    const px = ax + dx * t
    const pz = az + dz * t
    const d = Math.hypot(x - px, z - pz)
    const w = 1 - ss(1.7, 3.4, d)
    if (w > 0 && z < BEACH + 1.5 && z > BROW - 3) y += (0.9 + 15.1 * t - y) * w
  }
  return y
}

/** Насколько точка — дорога съезда (0…1). */
function rampAt(x: number, z: number): number {
  let r = 0
  for (const [ax, az, bx, bz] of RAMPS) {
    const dx = bx - ax
    const dz = bz - az
    const t = clamp01(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))
    const d = Math.hypot(x - (ax + dx * t), z - (az + dz * t))
    if (z < BEACH + 1.5 && z > BROW - 3) r = Math.max(r, 1 - ss(1.2, 2.2, d))
  }
  return r
}

// ───────────── фактуры ─────────────

function boardTex(key: string, text: string, w: number, h: number, bg = '#efe9dc', fg = '#1c1915'): THREE.CanvasTexture {
  return canvasTex(`brm-board:${key}`, w, h, (ctx, cw, ch, rnd) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, cw, ch)
    ctx.strokeStyle = fg
    ctx.lineWidth = Math.max(3, ch * 0.05)
    ctx.strokeRect(ch * 0.08, ch * 0.08, cw - ch * 0.16, ch - ch * 0.16)
    fitText(ctx, text, cw / 2, ch / 2 + 2, ch * 0.56, cw * 0.84, { font: SERIF, weight: 700, color: fg, ls: 0.12 })
    stains(ctx, cw, ch, rnd, 6, 0.16, 0.3)
  })
}

/** Опушка дальнего лугового берега: лес неровной стеной, отдельные деревья, стога на лугу. Прозрачный верх. */
function farBankTex(): THREE.CanvasTexture {
  return canvasTex('brm-farbank', 2048, 96, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    // опушка: сплошная стена леса с неровной кромкой крон, кое-где — прогалы на луг
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(0, h)
    let y = h * 0.45
    for (let x = 0; x <= w; x += 3) {
      y += (rnd() - 0.5) * 3.2
      y = Math.max(h * 0.25, Math.min(h * 0.62, y))
      const gap = Math.sin(x * 0.011) > 0.93 ? h * 0.3 : 0
      ctx.lineTo(x, y + gap + Math.abs(Math.sin(x * 0.21)) * -4)
    }
    ctx.lineTo(w, h)
    ctx.closePath()
    ctx.fill()
    // стога на лугу у воды
    for (let i = 0; i < 16; i++) {
      const sx = rnd() * w
      const sh = 4 + rnd() * 3
      ctx.beginPath()
      ctx.ellipse(sx, h - 3, sh * 0.8, sh, 0, Math.PI, 0)
      ctx.fill()
    }
  })
}

// ───────────── берег ─────────────

export interface Shore {
  root: THREE.Group
  /** Палуба дебаркадера, мостки (для кукол), крыльцо чайной. */
  porch: V3
  /** Деревья сада (копии) — их видно в кадре «яблоневые сады». */
  trees: THREE.InstancedMesh[]
}

/**
 * Пристань и берег. lite — облегчённо (для сцены steamer: берег за бортом): меньше деревьев, без мелочи у воды.
 */
export function barminoShore(k: Kit, o: { parent?: THREE.Object3D; lite?: boolean } = {}): Shore {
  const root = k.group(0, 0, 0, { parent: o.parent })
  const lite = !!o.lite
  // ── земля: песок у воды, склон с террасами и съездами ──
  const sand = k.tex(sandTex(), [6, 6], { rough: 0.95 })
  const grass = k.tex(slopeTex('brm-slope', '#6e7a48'), [12, 12], { rough: 1 })
  const ground = (x0: number, x1: number, z0: number, z1: number, step: number, m: THREE.Material, tint: boolean) => {
    const nx = Math.round((x1 - x0) / step)
    const nz = Math.round((z1 - z0) / step)
    const pos: number[] = []
    const uv: number[] = []
    const col: number[] = []
    const idx: number[] = []
    for (let j = 0; j <= nz; j++)
      for (let i = 0; i <= nx; i++) {
        const x = x0 + ((x1 - x0) * i) / nx
        const z = z0 + ((z1 - z0) * j) / nz
        pos.push(x, groundY(x, z), z)
        uv.push(x / 6, -z / 6)
        if (tint) {
          // дорога съездов — укатанная глина; бровки террас — выгоревшая трава
          const r = rampAt(x, z)
          const dry = 0.12 * Math.max(0, Math.sin((x + z) * 0.31))
          col.push(1 - r * 0.12 + dry, 1 - r * 0.3 + dry * 0.8, 1 - r * 0.5)
        }
      }
    for (let j = 0; j < nz; j++)
      for (let i = 0; i < nx; i++) {
        const a = j * (nx + 1) + i
        idx.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2)
      }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    if (tint) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
    g.setIndex(idx)
    g.computeVertexNormals()
    const mm = tint ? (m as THREE.MeshStandardMaterial).clone() : m
    if (tint) (mm as THREE.MeshStandardMaterial).vertexColors = true
    const mesh = new THREE.Mesh(g, mm)
    mesh.receiveShadow = true
    mesh.castShadow = false
    root.add(mesh)
    return mesh
  }
  ground(-140, 140, BEACH, 4, 1, sand, false)
  ground(-140, 140, -150, BEACH, lite ? 2 : 1.25, grass, true)
  // трава у подножия (на ней пляшут польку) — заплата на песке
  const turf = k.tex(grassTex('brm-turf', '#7a8a4e'), [2.2, 2.2], { rough: 1 })
  const tg = new THREE.CircleGeometry(1, 28)
  tg.rotateX(-Math.PI / 2)
  const tp = tg.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i) * 7.5 + 1
    const z = tp.getZ(i) * 4.2 - 8.6
    tp.setXYZ(i, x, groundY(x, z) + 0.02, z)
  }
  tg.computeVertexNormals()
  const tuv = tg.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < tuv.count; i++) tuv.setXY(i, tp.getX(i) / 4, tp.getZ(i) / 4)
  const turfM = new THREE.Mesh(tg, turf)
  turfM.receiveShadow = true
  root.add(turfM)

  // ── дебаркадер, мостки ──
  const pg = k.group(0, 0, 0, { parent: root })
  const hullM = k.mat('#2a2826', { rough: 0.7 })
  const deck = k.tex(planks('#8a7458', { dir: 'h', n: 10, worn: 0.8, key: 'brm-pier' }), [3, 3], { rough: 0.9 })
  const white = k.mat('#e6e0d2', { rough: 0.7 })
  const P = PIER
  k.box(P.x1 - P.x0, 1.5, P.z1 - P.z0, hullM, (P.x0 + P.x1) / 2, P.y - 1.6, (P.z0 + P.z1) / 2, { parent: pg })
  k.box(P.x1 - P.x0 + 0.1, 0.1, P.z1 - P.z0 + 0.1, deck, (P.x0 + P.x1) / 2, P.y - 0.1, (P.z0 + P.z1) / 2, { parent: pg })
  for (let x = P.x0 + 1; x < P.x1; x += 4) {
    k.cyl(0.1, 0.1, 0.36, hullM, x, P.y, P.z1 - 0.3, { parent: pg, seg: 8 })
    k.cyl(0.18, 0.18, 0.9, k.mat('#3a3028', { rough: 1 }), x + 1.5, P.y - 1.2, P.z1 + 0.16, { parent: pg, seg: 8 })
  }
  // низкие поручни с берега и по торцам (проход к мосткам)
  const rail = k.mat('#dcd6c6', { rough: 0.6 })
  const railTop = k.mat('#6a4a2e', { rough: 0.5 })
  const railRun = (a: [number, number], b: [number, number]) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const ry = Math.atan2(-(b[1] - a[1]), b[0] - a[0]) / D2R
    const rg = k.group((a[0] + b[0]) / 2, P.y, (a[1] + b[1]) / 2, { parent: pg, ry })
    const n = Math.max(1, Math.round(len / 1.5))
    for (let i = 0; i <= n; i++) k.box(0.05, 0.9, 0.05, rail, -len / 2 + (len * i) / n, 0, 0, { parent: rg, cast: false })
    k.box(len, 0.05, 0.07, railTop, 0, 0.9, 0, { parent: rg })
  }
  railRun([P.x0, P.z0 + 0.05], [P.x0, P.z1 - 0.05])
  railRun([P.x1, P.z0 + 0.05], [P.x1, P.z1 - 0.05])
  railRun([P.x0, P.z0 + 0.05], [BRIDGE_X - 1.1, P.z0 + 0.05])
  railRun([BRIDGE_X + 1.1, P.z0 + 0.05], [P.x1, P.z0 + 0.05])
  // домик пристани с доской «БАРМИНО»
  const house = k.group(-8, P.y, 9, { parent: pg })
  k.box(5.4, 2.4, 3.4, white, 0, 0, 0, { parent: house })
  const tin = k.texN(roofTin('#4e5a5a'), 2, 1, { rough: 0.7, metal: 0.2 })
  for (const s of [-1, 1]) {
    const r = k.box(6.0, 0.1, 2.3, tin, 0, 2.62, s * 0.92, { parent: house })
    r.rotation.x = s * 26 * D2R
  }
  for (const s of [-1, 1])
    k.extrude(
      [
        [-1.75, 0],
        [1.75, 0],
        [0, 0.95],
      ],
      0.06,
      white,
      s * 2.67,
      2.4,
      0,
      { parent: house, ry: 90 },
    )
  for (const x of [-1.6, 1.6]) k.plane(0.8, 0.9, k.mat('#2a3038', { rough: 0.2, metal: 0.3 }), x, 1.3, 1.706, { parent: house })
  k.box(0.9, 2.0, 0.04, k.mat('#5a4a3a', { rough: 0.8 }), 0, 0, -1.72, { parent: house })
  const signM = k.mat('#ffffff', { map: boardTex('name', 'БАРМИНО', 640, 128), rough: 0.7 })
  for (const s of [-1, 1]) {
    const sg = k.group(0, 2.86, s * 1.74, { parent: house, ry: s > 0 ? 0 : 180 })
    k.box(3.3, 0.68, 0.05, k.mat('#3a2f26', { rough: 0.85 }), 0, -0.34, -0.03, { parent: sg })
    k.plane(3.1, 0.6, signM, 0, 0, 0.006, { parent: sg })
  }
  // мостки с берега: доски на сваях, перила
  const bz0 = -0.6
  const by0 = groundY(BRIDGE_X, bz0) + 0.05
  const blen = P.z0 - bz0 + 0.2
  const bb = k.box(2.0, 0.08, blen, deck, BRIDGE_X, 0, (bz0 + P.z0) / 2, { parent: pg })
  bb.position.y = (by0 + P.y) / 2 - 0.08
  bb.rotation.x = -Math.atan2(P.y - by0, blen)
  for (const s of [-1, 1]) {
    const x = BRIDGE_X + s * 0.95
    for (const z of [0.6, 2.6, 4.6]) k.cyl(0.07, 0.08, 1.8, hullM, x, -0.9, z, { parent: pg, seg: 7 })
    const r1 = k.box(0.05, 0.05, blen, railTop, x, 0, (bz0 + P.z0) / 2, { parent: pg })
    r1.position.y = (by0 + P.y) / 2 + 0.85
    r1.rotation.x = bb.rotation.x
    for (const z of [bz0 + 0.1, (bz0 + P.z0) / 2, P.z0 - 0.1]) {
      const t = (z - bz0) / (P.z0 - bz0)
      k.box(0.05, 0.9, 0.05, rail, x, by0 + (P.y - by0) * t - 0.04, z, { parent: pg, cast: false })
    }
  }
  k.bake(pg)

  // ── чайная Коробкова у спуска: сруб, крыльцо под навесом, вывеска ──
  const T = TEA
  const ty = groundY(T.x0 + T.w / 2, T.z - 1) + 0.05
  const tea = woodHouse(k, { x0: T.x0, z: T.z, w: T.w, h: 2.9, depth: T.depth, wins: [0.7, 2.2, 5.9, 7.4], plinth: 0.55, color: '#6a4e34', key: 'brm-tea', casing: '#e2d8c0', roof: '#5a524a', parent: root })
  tea.position.y = ty
  const porchG = k.group(T.x0 + T.w / 2, ty, T.z, { parent: root })
  const boardsM = k.tex(planks('#7a6448', { dir: 'h', n: 6, worn: 0.85, key: 'brm-porch' }), [2, 2], { rough: 0.9 })
  // площадка крыльца и три ступени к реке
  k.box(2.6, 0.55, 1.5, boardsM, 0, 0, 0.75, { parent: porchG })
  for (let i = 0; i < 3; i++) k.box(1.6, 0.18, 0.3, boardsM, 0, 0.55 - (i + 1) * 0.18, 1.5 + i * 0.3 + 0.15, { parent: porchG })
  // дверь в чайную
  k.box(1.0, 2.0, 0.08, k.mat('#4a3424', { rough: 0.8 }), 0, 0.55, 0.06, { parent: porchG })
  // навес на столбиках: тёс от стены к столбам, вывеска по переднему краю
  const postM = k.mat('#5a4430', { rough: 0.9 })
  for (const s of [-1, 1]) k.box(0.12, 2.3, 0.12, postM, s * 1.2, 0.55, 1.48, { parent: porchG })
  const canopy = k.box(3.0, 0.07, 1.62, k.texN(roofTin('#5a524a'), 1, 1, { rough: 0.8 }), 0, 0, 0, { parent: porchG })
  canopy.geometry.translate(0, 0, 0.81)
  canopy.position.set(0, 3.24, 0.04)
  canopy.rotation.x = Math.atan2(0.4, 1.5)
  // вывеска «Чайная Коробкова» по переднему краю навеса
  const tsg = k.group(0, 3.02, 1.64, { parent: porchG })
  k.box(3.5, 0.6, 0.06, k.mat('#2a2018', { rough: 0.85 }), 0, -0.3, -0.03, { parent: tsg })
  k.plane(3.36, 0.5, k.mat('#ffffff', { map: boardTex('tea', 'ЧАЙНАЯ КОРОБКОВА', 1024, 152, '#1e2a3a', '#efe6d0'), rough: 0.75 }), 0, 0, 0.006, { parent: tsg })
  // скамьи вдоль стены и самовар на столике у двери
  const benchM = k.mat('#6a5238', { rough: 0.85 })
  for (const s of [-1, 1]) {
    k.box(2.2, 0.06, 0.38, benchM, s * 3.0, 0.42, 0.35, { parent: porchG })
    for (const dx of [-0.9, 0.9]) k.box(0.06, 0.42, 0.32, benchM, s * 3.0 + dx, 0, 0.35, { parent: porchG })
  }
  const brassM = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })
  k.box(0.6, 0.05, 0.45, benchM, 0.9, 0.55 + 0.72, 0.4, { parent: porchG })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.04, 0.72, 0.04, benchM, 0.9 + sx * 0.26, 0.55, 0.4 + sz * 0.18, { parent: porchG })
  k.lathe([[0.05, 0], [0.09, 0.03], [0.12, 0.12], [0.13, 0.24], [0.09, 0.3], [0.04, 0.34], [0.03, 0.42]], brassM, 0.9, 0.55 + 0.77, 0.4, { parent: porchG })
  k.bake(porchG)

  // ── село по бровке: избы копиями ──
  const izbaPlaces: { x: number; z: number; y: number; turn: number; s: number }[] = []
  for (let i = 0; i < 15; i++) {
    const x = -84 + i * 12 + Math.sin(i * 3.7) * 1.5
    if (Math.abs(x + 6) < 5 || Math.abs(x + 58) < 5) continue
    const z = BROW - 9 + Math.sin(i * 1.9) * 1.2
    izbaPlaces.push({ x, z, y: groundY(x, z) - 0.15, turn: Math.sin(i * 2.3) * 4, s: 0.9 + ((i * 7) % 4) * 0.05 })
  }
  // второй ряд — повыше и дальше
  for (let i = 0; i < 10; i++) {
    const x = -76 + i * 17 + Math.cos(i * 2.1) * 2
    const z = BROW - 26 + Math.cos(i * 1.3) * 2
    izbaPlaces.push({ x, z, y: groundY(x, z) - 0.15, turn: Math.cos(i * 3.1) * 6, s: 0.85 })
  }
  stamp(
    k,
    'brm-izba',
    (g) => {
      woodHouse(k, { x0: -3, z: 3, w: 6, h: 2.6, depth: 6, wins: [0.6, 2.55, 4.5], plinth: 0.4, color: '#6a5238', key: 'brm-izba', casing: '#e8dcc0', shutter: '#5a6a5a', roof: '#5e564c', parent: g })
    },
    izbaPlaces,
    root,
  )

  // ── яблоневые сады: стволы с побелкой и круглые кроны (копиями) ──
  const trunkG = new THREE.CylinderGeometry(0.07, 0.11, 1.6, 6)
  trunkG.translate(0, 0.8, 0)
  // побелка — светлый низ ствола (цвет в вершинах)
  const tpos = trunkG.attributes.position as THREE.BufferAttribute
  const tcol: number[] = []
  for (let i = 0; i < tpos.count; i++) {
    const wh = tpos.getY(i) < 0.75
    tcol.push(wh ? 0.95 : 0.36, wh ? 0.93 : 0.3, wh ? 0.88 : 0.24)
  }
  trunkG.setAttribute('color', new THREE.Float32BufferAttribute(tcol, 3))
  const crownParts: THREE.BufferGeometry[] = []
  for (const [x, y, z, r] of [
    [0, 2.25, 0, 1.25],
    [0.55, 2.05, 0.3, 0.85],
    [-0.5, 2.1, -0.35, 0.9],
    [0.1, 2.7, -0.2, 0.8],
  ]) {
    const s = new THREE.IcosahedronGeometry(r, 1)
    s.scale(1, 0.82, 1)
    s.translate(x, y, z)
    crownParts.push(s.index ? s.toNonIndexed() : s)
  }
  const crownG = mergeGeos(crownParts)
  const leaf = k.texN(leafTex('brm-apple', '#6f8a4a'), 2, 1.5, { rough: 0.95 })
  const trunkM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })
  const spots: [number, number, number][] = []
  const rnd = mulberry(77)
  const free = (x: number, z: number) => {
    if (rampAt(x, z) > 0.05) return false
    if (z > BEACH - 1.5) return false
    if (x > TEA.x0 - 3 && x < TEA.x0 + TEA.w + 3 && z > -18) return false
    // поляна над сценой и пляской — склон открыт (там сидят зрители)
    if (x > -14 && x < 26 && z > -40) return false
    for (const p of izbaPlaces) if (Math.abs(p.x - x) < 4.5 && Math.abs(p.z - x * 0 - z) < 4.5) return false
    return true
  }
  const want = lite ? 140 : 340
  for (let tries = 0; spots.length < want && tries < 4000; tries++) {
    const x = -130 + rnd() * 260
    const z = BEACH - 2 - rnd() * 110
    if (!free(x, z)) continue
    // сады гуще по склону слева и справа от поляны, за селом — реже
    if (z < BROW - 30 && rnd() < 0.6) continue
    spots.push([x, z, 0.8 + rnd() * 0.45])
  }
  const trunks = new THREE.InstancedMesh(trunkG, trunkM, spots.length)
  const crowns = new THREE.InstancedMesh(crownG, leaf, spots.length)
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e = new THREE.Euler()
  spots.forEach(([x, z, s], i) => {
    e.set(0, rnd() * 6.28, 0)
    q.setFromEuler(e)
    m4.compose(new THREE.Vector3(x, groundY(x, z) - 0.05, z), q, new THREE.Vector3(s, s, s))
    trunks.setMatrixAt(i, m4)
    crowns.setMatrixAt(i, m4)
  })
  for (const im of [trunks, crowns]) {
    im.instanceMatrix.needsUpdate = true
    im.castShadow = true
    im.receiveShadow = true
    im.computeBoundingSphere()
    root.add(im)
  }

  // дальний берег за рекой — низкий луговой, с опушкой леса и стогами (силуэт на полотне, цвет — по времени суток)
  k.plane(1400, 300, k.mat('#5a6640', { rough: 1 }), 0, 0.3, 330, { rx: -90, parent: root })
  const ftex = farBankTex()
  ftex.wrapS = THREE.RepeatWrapping
  ftex.repeat.set(3, 1)
  const fm = new THREE.MeshBasicMaterial({ map: ftex, transparent: true, alphaTest: 0.5, color: 0x3e4a32, fog: true, depthWrite: true })
  const fp = k.plane(1400, 11, fm, 0, 5.5 + 0.25, 236, { parent: root, ry: 180 })
  fp.castShadow = false
  k.timed.push((time) => {
    fm.color.set(time === 'night' ? '#0c100e' : time === 'dusk' ? '#2a2e2c' : time === 'sunset' ? '#4a4030' : time === 'evening' ? '#4a5038' : '#4a5a3c')
  })
  return { root, porch: [T.x0 + T.w / 2, ty + 0.55, T.z + 0.9], trees: [trunks, crowns] }
}

function mulberry(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function mergeGeos(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let n = 0
  for (const g of list) n += g.attributes.position.count
  const pos = new Float32Array(n * 3)
  const nor = new Float32Array(n * 3)
  const uv = new Float32Array(n * 2)
  let o = 0
  for (const g of list) {
    g.computeVertexNormals()
    pos.set(g.attributes.position.array as Float32Array, o * 3)
    nor.set(g.attributes.normal.array as Float32Array, o * 3)
    const p = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) {
      uv[(o + i) * 2] = Math.atan2(p.getZ(i), p.getX(i)) / Math.PI + 1
      uv[(o + i) * 2 + 1] = p.getY(i) * 0.6
    }
    o += g.attributes.position.count
  }
  const out = new THREE.BufferGeometry()
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3))
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  return out
}

// ───────────── лозунг на кумаче ─────────────

export const SLOGAN = 'ВСЕ — НА ТИРАЖ! КАЖДЫЙ ТРУДЯЩИЙСЯ ДОЛЖЕН ИМЕТЬ В КАРМАНЕ ОБЛИГАЦИЮ ГОСЗАЙМА'
/** Длина и ширина полосы кумача, м. */
export const STRIP = { w: 9.2, h: 0.62 }

/**
 * Полоса кумача. state: bad — «Надпись поползла вниз»; flip — перевёрнута наизнанку, чистая; lines — «отбил
 * вымеленной веревочкой две параллельных линии»; letters — буквы пишутся (до середины); done — «Буквы лозунга были
 * разной толщины и несколько скошены в стороны».
 */
export function sloganTex(state: 'bad' | 'flip' | 'lines' | 'letters' | 'done'): THREE.CanvasTexture {
  return canvasTex(`brm-slogan:${state}`, 2048, 138, (ctx, w, h, rnd) => {
    // кумач: красная бумазея, складки и потёртости
    ctx.fillStyle = state === 'bad' ? '#b8281c' : '#ad2a1e'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 26; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(x - 30, 0, x + 30, 0)
      g.addColorStop(0, 'rgba(0,0,0,0)')
      g.addColorStop(0.5, `rgba(${rnd() < 0.5 ? '60,0,0' : '255,120,100'},${0.06 + rnd() * 0.08})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - 30, 0, 60, h)
    }
    speckle(ctx, w, h, rnd, 1600, 0.06)
    const chalk = (y: number) => {
      ctx.strokeStyle = 'rgba(244,238,226,0.75)'
      ctx.lineWidth = 2
      ctx.beginPath()
      for (let x = 6; x <= w - 6; x += 32) ctx.lineTo(x, y + (rnd() - 0.5) * 1.6)
      ctx.stroke()
    }
    if (state === 'lines' || state === 'letters' || state === 'done') {
      chalk(h * 0.16)
      chalk(h * 0.84)
    }
    const chars = [...SLOGAN]
    const paint = (upto: number, fall: boolean) => {
      const cw = (w - 60) / chars.length
      for (let i = 0; i < upto; i++) {
        const ch = chars[i]
        if (ch === ' ') continue
        const x = 30 + cw * (i + 0.5)
        // поползла: строка уходит вниз и за край
        const y = fall ? h * 0.42 + (i / chars.length) * h * 2.1 + i * i * 0.012 : h * 0.52 + (rnd() - 0.5) * h * 0.05
        const px = h * (fall ? 0.62 - i * 0.002 : 0.6 + (rnd() - 0.5) * 0.06)
        const wt = fall ? 700 : [500, 600, 700, 800, 900][Math.floor(rnd() * 5)]
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(((rnd() - 0.5) * (fall ? 18 : 11) * Math.PI) / 180)
        ctx.font = `${wt} ${px}px 'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = '#f4ecdc'
        const sx = Math.min(1, (cw * 0.98) / Math.max(1, ctx.measureText(ch).width))
        ctx.scale(sx * (0.9 + rnd() * 0.18), 1)
        ctx.fillText(ch, 0, 0)
        ctx.restore()
      }
    }
    if (state === 'bad') paint(30, true)
    if (state === 'letters') paint(Math.round(chars.length * 0.55), false)
    if (state === 'done') paint(chars.length, false)
    stains(ctx, w, h, rnd, 5, 0.1, 0.2)
  })
}
