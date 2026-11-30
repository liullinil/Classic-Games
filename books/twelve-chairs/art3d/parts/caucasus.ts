// Кавказ третьей части (глава XXXVIII «Под облаками»; пригодится и главе XXXIX — Военно-Грузинская дорога):
// снежный хребет задником, «темные отвесные скалы», Терек в пене, облака, орлы; припасы концессионеров —
// «пятифунтовый хлеб, завернутый во владикавказскую газету», «любительская колбаса»; «высокая клюка с загнутым
// концом» отца Федора.
//
// Горы — крупными формами, без россыпи камней: хребет — одна сетка-поле высот, раскрашенная по высоте одной
// фактурой (внизу скалы, выше — снег с кулуарами); на рассвете снега розовеют — та же фактура светится
// (emissive), а тёмные скалы почти нет. Скальная стена — сетка с рельефом из гладкого шума; где на стене надписи,
// рельеф гасится маской, и стена там ровная (надписи ложатся без мерцания).

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, shade, softDisc, speckle } from '../../../../src/stage3d/textures'
import { newsTex } from './luggage'
import { rod } from './shapes'
import { wrapStains } from './summer'

const D2R = Math.PI / 180

// ───────────── шум ─────────────

function hash2(ix: number, iy: number, seed: number): number {
  let h = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

/** Гладкий шум 0…1. */
export function noise2(x: number, y: number, seed = 1): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const u = fx * fx * (3 - 2 * fx)
  const v = fy * fy * (3 - 2 * fy)
  const a = hash2(ix, iy, seed)
  const b = hash2(ix + 1, iy, seed)
  const c = hash2(ix, iy + 1, seed)
  const d = hash2(ix + 1, iy + 1, seed)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}

/** Шум в несколько октав, 0…1. */
export function fbm(x: number, y: number, seed = 1, oct = 4): number {
  let s = 0
  let a = 0.5
  let f = 1
  let n = 0
  for (let i = 0; i < oct; i++) {
    s += a * noise2(x * f, y * f, seed + i * 17)
    n += a
    a *= 0.5
    f *= 2.03
  }
  return s / n
}

/** Гребнистый шум: острые гребни и пики, 0…1. */
export function ridged(x: number, y: number, seed = 1, oct = 4): number {
  let s = 0
  let a = 0.5
  let f = 1
  let n = 0
  for (let i = 0; i < oct; i++) {
    const r = 1 - Math.abs(noise2(x * f, y * f, seed + i * 31) * 2 - 1)
    s += a * r * r
    n += a
    a *= 0.5
    f *= 2.07
  }
  return s / n
}

const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// ───────────── фактуры ─────────────

/**
 * Хребет по высоте: низ (v = 0) — тёмные скалы и осыпи, выше — снег с тёмными кулуарами; по u — повторяется.
 * snow — где начинается снег (доля высоты); grass — зелень у подножья (0 — без неё).
 */
export function ridgeTex(key: string, o: { rock?: string; snow?: number; grass?: number; snowColor?: string; tongues?: number } = {}): THREE.CanvasTexture {
  return canvasTex(`cauc-ridge:${key}`, 512, 512, (ctx, w, h, rnd) => {
    const rock = o.rock ?? '#4a4a4e'
    const snowAt = o.snow ?? 0.52
    const grass = o.grass ?? 0
    const snowC = o.snowColor ?? '#f2f2ee'
    // скалы: снизу темнее, к снегу — светлее; у подножья — зелень
    const g = ctx.createLinearGradient(0, h, 0, 0)
    g.addColorStop(0, grass ? '#4e5c36' : shade(rock, 0.8))
    g.addColorStop(Math.max(0.01, grass), grass ? '#5a6040' : shade(rock, 0.85))
    g.addColorStop(Math.min(0.98, grass + 0.08), shade(rock, 0.9))
    g.addColorStop(snowAt, shade(rock, 1.15))
    g.addColorStop(1, shade(rock, 1.2))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // пласты и осыпи
    for (let i = 0; i < 140; i++) {
      const x = rnd() * w
      const y = h * (1 - rnd() * snowAt * 1.1)
      ctx.strokeStyle = `rgba(${rnd() < 0.6 ? '20,20,24' : '150,146,140'},${0.15 + rnd() * 0.25})`
      ctx.lineWidth = 1 + rnd() * 3
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 12, y + 20 + rnd() * 60)
      ctx.stroke()
    }
    // снег: верх холста; нижняя кромка неровная — языки снега вниз по кулуарам
    const line = (x: number) => h * (1 - snowAt) + Math.sin(x * 0.05) * 10 + Math.sin(x * 0.13 + 1) * 6
    ctx.fillStyle = snowC
    ctx.beginPath()
    ctx.moveTo(0, 0)
    for (let x = 0; x <= w; x += 4) ctx.lineTo(x, line(x))
    ctx.lineTo(w, 0)
    ctx.closePath()
    ctx.fill()
    for (let i = 0; i < (o.tongues ?? 34); i++) {
      // языки снега, стекающие вниз по кулуарам
      const x = rnd() * w
      const y0 = line(x) - 4
      const len = 8 + rnd() * 34
      const wd = 5 + rnd() * 12
      for (const dx of [-w, 0, w]) {
        ctx.beginPath()
        ctx.moveTo(x + dx - wd, y0)
        ctx.quadraticCurveTo(x + dx + (rnd() - 0.5) * 8, y0 + len * 0.7, x + dx, y0 + len)
        ctx.quadraticCurveTo(x + dx + (rnd() - 0.5) * 8, y0 + len * 0.6, x + dx + wd, y0)
        ctx.fill()
      }
    }
    // тёмные гребни и кулуары в снегу
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w
      const y = rnd() * h * (1 - snowAt)
      ctx.strokeStyle = `rgba(40,40,46,${0.25 + rnd() * 0.35})`
      ctx.lineWidth = 1 + rnd() * 2.5
      ctx.beginPath()
      ctx.moveTo(x, y)
      let xx = x
      let yy = y
      for (let k = 0; k < 5; k++) {
        xx += (rnd() - 0.5) * 14
        yy += 8 + rnd() * 16
        ctx.lineTo(xx, yy)
      }
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 4000, 0.08)
  })
}

/** Тёмный гранит ущелья: пласты, трещины, светлые грани — бесшовно (на большой стене повтор не виден). */
export function rockTex(key: string, base = '#4e4a46'): THREE.CanvasTexture {
  return canvasTex(`cauc-rock:${key}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    wrapStains(ctx, w, h, rnd, 34, 0.24, 0.42)
    // пласты: волнистые линии, замкнутые по горизонтали
    for (let i = 0; i < 8; i++) {
      const y0 = rnd() * h
      const a1 = 4 + rnd() * 12
      const k1 = 1 + Math.floor(rnd() * 3)
      const a2 = rnd() * 4
      const k2 = 3 + Math.floor(rnd() * 4)
      const ph = rnd() * 6.28
      const dark = rnd() < 0.7
      ctx.strokeStyle = dark ? `rgba(14,12,10,${0.1 + rnd() * 0.16})` : `rgba(190,184,172,${0.06 + rnd() * 0.1})`
      ctx.lineWidth = 1 + rnd() * 1.6
      for (const dy of [-h, 0, h]) {
        ctx.beginPath()
        for (let x = 0; x <= w; x += 8) {
          const y = y0 + dy + a1 * Math.sin((x / w) * Math.PI * 2 * k1 + ph) + a2 * Math.sin((x / w) * Math.PI * 2 * k2 + ph * 2)
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
    }
    // трещины: короткие ломаные, с переносом через края
    for (let i = 0; i < 30; i++) {
      const pts: [number, number][] = []
      let x = rnd() * w
      let y = rnd() * h
      const dx = (rnd() - 0.5) * 0.8
      pts.push([x, y])
      for (let k = 0; k < 4; k++) {
        x += (rnd() - 0.5) * 12 + dx * 20
        y += 10 + rnd() * 24
        pts.push([x, y])
      }
      ctx.strokeStyle = `rgba(8,6,4,${0.22 + rnd() * 0.3})`
      ctx.lineWidth = 1 + rnd() * 1.8
      for (const ox of [-w, 0, w])
        for (const oy of [-h, 0, h]) {
          ctx.beginPath()
          pts.forEach(([px, py], j) => (j ? ctx.lineTo(px + ox, py + oy) : ctx.moveTo(px + ox, py + oy)))
          ctx.stroke()
        }
    }
    // светлые грани и лишайник — неровными пятнами
    for (let i = 0; i < 28; i++) {
      const cx = rnd() * w
      const cy = rnd() * h
      const r = 6 + rnd() * 22
      const c = rnd() < 0.6 ? '186,180,168' : '116,124,92'
      const a = 0.06 + rnd() * 0.1
      const n = 7
      const rr = Array.from({ length: n }, () => r * (0.5 + rnd() * 0.7))
      for (const ox of [-w, 0, w])
        for (const oy of [-h, 0, h]) {
          ctx.fillStyle = `rgba(${c},${a})`
          ctx.beginPath()
          for (let j = 0; j < n; j++) {
            const an = (j / n) * Math.PI * 2
            const px = cx + ox + Math.cos(an) * rr[j]
            const py = cy + oy + Math.sin(an) * rr[j] * 0.7
            if (j) ctx.lineTo(px, py)
            else ctx.moveTo(px, py)
          }
          ctx.closePath()
          ctx.fill()
        }
    }
    speckle(ctx, w, h, rnd, 7000, 0.14, 2.4)
  })
}

/** Вода Терека: серо-зелёная муть с белыми струями пены вдоль течения (по u). */
export function torrentTex(key = 'terek'): THREE.CanvasTexture {
  return canvasTex(`cauc-water:${key}`, 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a6662'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '36,46,44' : '130,140,134'},${0.12 + rnd() * 0.16})`
      ctx.fillRect(0, rnd() * h, w, 4 + rnd() * 18)
    }
    // струи пены — белые штрихи вдоль течения (гуще у камней), бесшовно по горизонтали
    for (let i = 0; i < 170; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const len = 14 + rnd() * 60
      ctx.strokeStyle = `rgba(232,236,230,${0.1 + rnd() * 0.38})`
      ctx.lineWidth = 1 + rnd() * 2.5
      for (const dx of [-w, 0, w]) {
        ctx.beginPath()
        ctx.moveTo(x + dx, y)
        ctx.bezierCurveTo(x + dx + len * 0.3, y + (rnd() - 0.5) * 6, x + dx + len * 0.7, y + (rnd() - 0.5) * 6, x + dx + len, y + (rnd() - 0.5) * 4)
        ctx.stroke()
      }
    }
    speckle(ctx, w, h, rnd, 1500, 0.1)
  })
}

// ───────────── хребет задником ─────────────

export interface Ridge {
  mesh: THREE.Mesh
  mat: THREE.MeshStandardMaterial
}

export interface RidgeOpt {
  /** Середина основания и размеры: ширина вдоль X, глубина вдоль Z, высота пиков. */
  x: number
  z: number
  w: number
  d: number
  h: number
  seed?: number
  /** Сколько пиков на ширину (масштаб шума). */
  peaks?: number
  tex?: THREE.Texture
  /** Повтор фактуры по ширине, м. */
  tile?: number
  /** Основание (передняя кромка) — на этой высоте. */
  y?: number
  segX?: number
  segZ?: number
  /** Выраженные вершины: [доля ширины −0.5…0.5, прибавка высоты 0…1, полуширина в долях]. */
  tops?: [number, number, number][]
}

/** Высота хребта над основанием в точке (x, z) — в координатах хребта (середина основания — 0). */
export function ridgeY(o: RidgeOpt, x: number, z: number): number {
  const seed = o.seed ?? 1
  const peaks = o.peaks ?? 6
  const xn = x / o.w
  const zn = (o.d / 2 - z) / o.d
  let crest = 0.3 + 0.7 * ridged(xn * peaks + 3.1, zn * 2.2, seed)
  for (const [cx, add, half] of o.tops ?? []) crest += add * Math.exp(-(((xn - cx) / half) ** 2))
  const rise = sstep(0, 0.62, zn) * (1 - 0.35 * sstep(0.78, 1, zn))
  const det = (fbm(xn * peaks * 4, zn * 6, seed + 5) - 0.5) * 0.14
  return Math.max(0, o.h * (crest * rise + det * rise))
}

/** Самая высокая точка гребня над x (мировые координаты): [x, y, z] — для бликов на снегах. */
export function ridgeTop(o: RidgeOpt, wx: number): V3 {
  let best = -1
  let bz = 0
  for (let i = 0; i <= 40; i++) {
    const z = o.d / 2 - (o.d * i) / 40
    const y = ridgeY(o, wx - o.x, z)
    if (y > best) {
      best = y
      bz = z
    }
  }
  return [wx, best + (o.y ?? 0), bz + o.z]
}

/** Горный хребет: сетка-поле высот. Передняя кромка — у земли, гребень и пики — позади. Без теней. */
export function ridge(k: Kit, o: RidgeOpt): Ridge {
  const nx = o.segX ?? 150
  const nz = o.segZ ?? 34
  const geo = new THREE.PlaneGeometry(o.w, o.d, nx, nz)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const uv = geo.attributes.uv as THREE.BufferAttribute
  const seed = o.seed ?? 1
  const tile = o.tile ?? o.w / 5
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const xn = x / o.w
    const zn = (o.d / 2 - z) / o.d
    const y = ridgeY(o, x, z)
    pos.setY(i, y + (o.y ?? 0))
    uv.setXY(i, x / tile, Math.min(0.999, Math.max(0.001, y / o.h + (fbm(xn * 30, zn * 8, seed + 9) - 0.5) * 0.12)))
  }
  geo.computeVertexNormals()
  const map = (o.tex ?? ridgeTex('main')).clone()
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.ClampToEdgeWrapping
  map.needsUpdate = true
  const mat = new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: new THREE.Color('#000000'), roughness: 1, metalness: 0 })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(o.x, 0, o.z)
  mesh.castShadow = false
  mesh.receiveShadow = false
  k.root.add(mesh)
  return { mesh, mat }
}

/** Снега светятся: на рассвете — розовым (color), днём — чуть-чуть белым; '#000000' — погасить. */
export function ridgeGlow(r: Ridge, color: string, power: number): void {
  r.mat.emissive.set(color)
  r.mat.emissiveIntensity = power
}

// ───────────── склоны ─────────────

/**
 * Склон или дно долины: сетка над прямоугольником [x0, x1] × [z0, z1], высота — h(x, z) в мировых координатах;
 * фактура повторяется по миру через tile метров.
 */
export function terrain(k: Kit, o: { x0: number; x1: number; z0: number; z1: number; step?: number; h: (x: number, z: number) => number; mat: THREE.Material; tile?: number; cast?: boolean; parent?: THREE.Object3D }): THREE.Mesh {
  const step = o.step ?? 2
  const nx = Math.max(2, Math.round((o.x1 - o.x0) / step))
  const nz = Math.max(2, Math.round((o.z1 - o.z0) / step))
  const tile = o.tile ?? 8
  const pos: number[] = []
  const uvs: number[] = []
  const idx: number[] = []
  for (let j = 0; j <= nz; j++)
    for (let i = 0; i <= nx; i++) {
      const x = o.x0 + ((o.x1 - o.x0) * i) / nx
      const z = o.z0 + ((o.z1 - o.z0) * j) / nz
      pos.push(x, o.h(x, z), z)
      uvs.push(x / tile, -z / tile)
    }
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i
      const b = a + 1
      const c = a + nx + 1
      const d = c + 1
      idx.push(a, c, b, b, c, d)
    }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const mesh = new THREE.Mesh(geo, o.mat)
  mesh.castShadow = o.cast ?? false
  mesh.receiveShadow = true
  ;(o.parent ?? k.root).add(mesh)
  return mesh
}

// ───────────── скальная стена ─────────────

export interface CliffOpt {
  x0: number
  x1: number
  y0: number
  /** Верхний край стены над x. */
  top: (x: number) => number
  /** Плоскость стены (стена смотрит в +Z). */
  z: number
  /** Шаг сетки, м. */
  step?: number
  /** Сила рельефа, м. */
  amp?: number
  /** Крупность рельефа (1 — складки около 7 м). */
  scale?: number
  seed?: number
  mat: THREE.Material
  /** Где рельеф гасится (0 — стена ровная, 1 — полный рельеф). */
  mask?: (x: number, y: number) => number
  /** Сдвиг всей стены к зрителю по высоте (наклон, нависание). */
  lean?: (x: number, y: number) => number
  /** Повернуть стену лицом в −Z (стена напротив). */
  flip?: boolean
  parent?: THREE.Object3D
  cast?: boolean
}

export interface Cliff {
  mesh: THREE.Mesh
  /** Поверхность стены: z в точке (x, y). */
  surf: (x: number, y: number) => number
}

/** Отвесная скала: сетка с рельефом из шума, развёртка — в метрах (фактура повторяется по миру). */
export function cliffFace(k: Kit, o: CliffOpt): Cliff {
  const step = o.step ?? 1.2
  const nx = Math.max(2, Math.round((o.x1 - o.x0) / step))
  const tallest = Math.max(...[0, 0.25, 0.5, 0.75, 1].map((t) => o.top(o.x0 + (o.x1 - o.x0) * t)))
  const ny = Math.max(2, Math.round((tallest - o.y0) / step))
  const amp = o.amp ?? 1.2
  const seed = o.seed ?? 1
  const sgn = o.flip ? -1 : 1
  const sc = o.scale ?? 1
  const relief = (x: number, y: number) => {
    const m = o.mask ? o.mask(x, y) : 1
    const r = (fbm(x / (7 * sc), y / (7 * sc), seed) - 0.5) * 2 * amp + (fbm(x / (2.2 * sc), y / (2.2 * sc), seed + 3) - 0.5) * amp * 0.45
    return r * m + (o.lean ? o.lean(x, y) : 0)
  }
  const surf = (x: number, y: number) => o.z + sgn * relief(x, y)
  const pos: number[] = []
  const uvs: number[] = []
  const idx: number[] = []
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const x = o.x0 + ((o.x1 - o.x0) * i) / nx
      const top = o.top(x)
      const y = o.y0 + ((top - o.y0) * j) / ny
      pos.push(x, y, surf(x, y))
      uvs.push(x / 4, y / 4)
    }
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i
      const b = a + 1
      const c = a + nx + 1
      const d = c + 1
      // лицом к зрителю (+Z) — обход против часовой при взгляде из +Z
      if (o.flip) idx.push(a, c, b, b, c, d)
      else idx.push(a, b, c, b, d, c)
    }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const mesh = new THREE.Mesh(geo, o.mat)
  mesh.castShadow = o.cast ?? true
  mesh.receiveShadow = true
  ;(o.parent ?? k.root).add(mesh)
  return { mesh, surf }
}

/** Скальный массив вдоль X: «лента» из сетки, поднятая по профилю (для дальних стен ущелья и отрогов). */
export function rockMass(k: Kit, m: THREE.Material, pts: V3[], h: (t: number) => number, o: { seed?: number; amp?: number; parent?: THREE.Object3D; cast?: boolean } = {}): THREE.Mesh {
  // pts — линия подножья (x, y, z) слева направо; стена поднимается вверх и чуть назад (от зрителя)
  const n = pts.length - 1
  const rows = 10
  const pos: number[] = []
  const uvs: number[] = []
  const idx: number[] = []
  const amp = o.amp ?? 2
  const seed = o.seed ?? 4
  let run = 0
  for (let i = 0; i <= n; i++) {
    const p = pts[i]
    if (i) run += Math.hypot(p[0] - pts[i - 1][0], p[2] - pts[i - 1][2])
    const H = h(i / n)
    for (let j = 0; j <= rows; j++) {
      const t = j / rows
      const y = p[1] + H * t
      const back = -t * t * H * 0.25 + (fbm(run / 9, y / 9, seed) - 0.5) * amp * 2
      pos.push(p[0], y, p[2] + back)
      uvs.push(run / 4, y / 4)
    }
  }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < rows; j++) {
      const a = i * (rows + 1) + j
      const b = a + 1
      const c = a + rows + 1
      const d = c + 1
      idx.push(a, c, b, b, c, d)
    }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const mesh = new THREE.Mesh(geo, m)
  mesh.castShadow = o.cast ?? false
  mesh.receiveShadow = true
  ;(o.parent ?? k.root).add(mesh)
  return mesh
}

// ───────────── Терек ─────────────

export interface Torrent {
  mesh: THREE.Mesh
  /** Прокрутить течение (вызывать каждый кадр). */
  run: (dt: number) => void
}

/**
 * Бурная река: полоса воды с пеной длиной len и шириной wid с серединой в (x, z). Течёт вдоль X (alongZ — вдоль Z)
 * в сторону dir: +1 — к +X (или к зрителю, +Z), −1 — обратно.
 */
export function torrent(k: Kit, o: { x: number; z: number; len: number; wid: number; y: number; alongZ?: boolean; dir?: number; speed?: number; parent?: THREE.Object3D }): Torrent {
  const map = torrentTex().clone()
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.repeat.set(o.len / 14, Math.max(1, o.wid / 7))
  map.needsUpdate = true
  const m = k.mat('#ffffff', { map, rough: 0.35, metal: 0.1 })
  const mesh = k.plane(o.len, o.wid, m, o.x, o.y, o.z, { rx: -90, rz: o.alongZ ? 90 : 0, receive: true, parent: o.parent })
  // вдоль X: рисунок едет к +X, если смещение убывает; вдоль Z плоскость повёрнута — её «x» смотрит в −Z
  const v = (o.speed ?? 2.4) * (o.dir ?? -1) * (o.alongZ ? -1 : 1)
  return {
    mesh,
    run: (dt) => {
      map.offset.x -= (dt * v) / 14
    },
  }
}

// ───────────── облака ─────────────

export interface Cloud {
  g: THREE.Group
  sprites: THREE.Sprite[]
}

/** Облако из мягких пятен: w — ширина, h — высота, n — сколько пятен. Не пишет глубину. */
export function cloud(k: Kit, x: number, y: number, z: number, w: number, h: number, o: { n?: number; opacity?: number; color?: string; seed?: number; parent?: THREE.Object3D } = {}): Cloud {
  const g = k.group(x, y, z, { parent: o.parent })
  const n = o.n ?? 7
  let s = (o.seed ?? 1) * 9301 + 49297
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  const sprites: THREE.Sprite[] = []
  const map = softDisc(o.color ?? '#f4f2ee', 'cloud')
  for (let i = 0; i < n; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, opacity: (o.opacity ?? 0.7) * (0.6 + rnd() * 0.4), depthWrite: false, fog: true }))
    const sz = h * (0.9 + rnd() * 0.9)
    sp.scale.set(sz * (1.2 + rnd() * 0.8), sz, 1)
    sp.position.set((rnd() - 0.5) * (w - sz), (rnd() - 0.5) * h * 0.35, (rnd() - 0.5) * h * 0.6)
    g.add(sp)
    sprites.push(sp)
  }
  return { g, sprites }
}

// ───────────── орёл ─────────────

export interface Eagle {
  root: THREE.Group
  body: THREE.Group
  wings: THREE.Group[]
  tips: THREE.Group[]
  head: THREE.Group
  /** Что орёл держит в когтях (колбаса). */
  claws: THREE.Group
}

/** Орёл: тёмно-бурое тело, светлая голова, крючковатый клюв, широкие крылья «пальцами». Смотрит в +Z. s — размах/2. */
export function eagle(k: Kit, o: { s?: number; parent?: THREE.Object3D } = {}): Eagle {
  const s = o.s ?? 1
  const root = k.group(0, 0, 0, { parent: o.parent })
  const brown = k.mat('#3a2c20', { rough: 0.95 })
  const dark = k.mat('#241a12', { rough: 0.95 })
  const light = k.mat('#9a7a52', { rough: 0.95 })
  const yellow = k.mat('#d8a840', { rough: 0.5 })
  const body = k.group(0, 0, 0, { parent: root })
  k.ball(0.16 * s, brown, 0, 0, 0, { parent: body, scale: [0.8, 0.75, 1.9], seg: 12 })
  // хвост веером
  k.box(0.26 * s, 0.02 * s, 0.24 * s, dark, 0, -0.01 * s, -0.36 * s, { parent: body })
  const head = k.group(0, 0.05 * s, 0.3 * s, { parent: body })
  k.ball(0.075 * s, light, 0, 0, 0, { parent: head, scale: [0.9, 0.95, 1.15], seg: 10 })
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.025 * s, 0.09 * s, 6), yellow)
  beak.rotation.x = Math.PI / 2 + 0.5
  beak.position.set(0, -0.015 * s, 0.09 * s)
  head.add(beak)
  // крылья: плечо и кисть с «пальцами» маховых перьев
  const wings: THREE.Group[] = []
  const tips: THREE.Group[] = []
  const wingShape = (len: number, w0: number, w1: number): THREE.Shape => {
    const sh = new THREE.Shape()
    sh.moveTo(0, -w0 / 2)
    sh.lineTo(len, -w1 / 2)
    sh.lineTo(len, w1 / 2)
    sh.lineTo(0, w0 / 2)
    sh.closePath()
    return sh
  }
  const inner = new THREE.ExtrudeGeometry(wingShape(0.5 * s, 0.34 * s, 0.3 * s), { depth: 0.02 * s, bevelEnabled: false })
  inner.rotateX(Math.PI / 2)
  const outerSh = new THREE.Shape()
  outerSh.moveTo(0, -0.15 * s)
  outerSh.lineTo(0.3 * s, -0.12 * s)
  for (let f = 0; f < 5; f++) {
    // «пальцы» на конце крыла
    const zz = -0.12 * s + f * 0.06 * s
    outerSh.lineTo(0.5 * s, zz + 0.02 * s)
    outerSh.lineTo(0.3 * s, zz + 0.05 * s)
  }
  outerSh.lineTo(0, 0.15 * s)
  outerSh.closePath()
  const outer = new THREE.ExtrudeGeometry(outerSh, { depth: 0.015 * s, bevelEnabled: false })
  outer.rotateX(Math.PI / 2)
  for (const side of [-1, 1]) {
    const w = k.group(side * 0.08 * s, 0.03 * s, 0.02 * s, { parent: body })
    if (side < 0) w.scale.x = -1
    const m1 = new THREE.Mesh(inner, brown)
    m1.castShadow = true
    w.add(m1)
    const tip = k.group(0.5 * s, 0, 0, { parent: w })
    const m2 = new THREE.Mesh(outer, dark)
    m2.castShadow = true
    tip.add(m2)
    wings.push(w)
    tips.push(tip)
  }
  const claws = k.group(0, -0.12 * s, 0.08 * s, { parent: body })
  for (const side of [-1, 1]) k.cyl(0.012 * s, 0.016 * s, 0.1 * s, yellow, side * 0.05 * s, -0.02 * s, 0, { parent: claws, seg: 5, cast: false })
  return { root, body, wings, tips, head, claws }
}

/** Взмахи крыльев: flap 0…1 (0 — парит, 1 — машет), t — время. */
export function eagleFlap(e: Eagle, t: number, flap: number, seed = 0): void {
  const a = flap > 0 ? Math.sin(t * 6 + seed) * 38 * flap : 0
  const glide = 6 + Math.sin(t * 0.7 + seed) * 3
  e.wings.forEach((w, i) => {
    w.rotation.z = ((i === 0 ? -1 : 1) * (glide + a)) * D2R
  })
  e.tips.forEach((tp, i) => {
    tp.rotation.z = ((i === 0 ? -1 : 1) * (a * 0.5 - 4)) * D2R
  })
  e.head.rotation.y = Math.sin(t * 0.9 + seed) * 0.4
}

// ───────────── припасы и клюка ─────────────

/** «Пятифунтовый хлеб, завернутый во владикавказскую газету». Начало — середина буханки, длина — по X. */
export function loaf(k: Kit, parent: THREE.Object3D, s = 1): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const crust = k.mat('#8a5a2e', { rough: 0.85 })
  k.ball(0.11 * s, crust, 0, 0, 0, { parent: g, scale: [1.6, 0.85, 1], seg: 14 })
  const paper = k.mat('#ffffff', { map: newsTex(), rough: 1, side: THREE.DoubleSide })
  const sheet = new THREE.Mesh(new THREE.CylinderGeometry(0.105 * s, 0.105 * s, 0.24 * s, 14, 1, true, Math.PI * 0.55, Math.PI * 1.3), paper)
  sheet.rotation.z = Math.PI / 2
  sheet.scale.set(1, 1, 1.02)
  sheet.position.set(-0.04 * s, 0, 0)
  sheet.castShadow = true
  g.add(sheet)
  return g
}

/** «Запасы любительской колбасы»: n палок в оболочке (красное уцелевает в сепии), перевязанных бечёвкой. */
export function sausages(k: Kit, parent: THREE.Object3D, n = 2, s = 1): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const skin = k.mat('#b0463a', { rough: 0.45 })
  const twine = k.mat('#d8cfb0', { rough: 0.9 })
  for (let i = 0; i < n; i++) {
    const z = (i - (n - 1) / 2) * 0.07 * s
    const len = (0.32 - i * 0.04) * s
    const c = k.cyl(0.032 * s, 0.032 * s, len, skin, 0, 0, z, { parent: g, rz: 90, seg: 10 })
    c.position.x = len / 2
    for (const e of [-1, 1]) k.ball(0.032 * s, skin, e * len / 2, 0, z, { parent: g, seg: 8 })
    k.cyl(0.004 * s, 0.004 * s, 0.03 * s, twine, len / 2 + 0.02 * s, 0, z, { parent: g, rz: 90, seg: 4, cast: false })
  }
  return g
}

/** «Высокая клюка с загнутым концом»: посох в рост (len), сверху — крюк. Начало — у кисти, посох — вниз по −Y. */
export function crook(k: Kit, parent: THREE.Object3D, len = 1.7, s = 1): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const wood = k.mat('#5a4430', { rough: 0.8 })
  rod(k, [0, 0.32 * s, 0], [0, -(len - 0.32) * s, 0.02 * s], 0.017 * s, wood, g, 6)
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.07 * s, 0.017 * s, 6, 12, Math.PI * 1.15), wood)
  hook.position.set(0.07 * s, 0.32 * s, 0)
  hook.rotation.z = -0.15
  hook.castShadow = true
  g.add(hook)
  return g
}
