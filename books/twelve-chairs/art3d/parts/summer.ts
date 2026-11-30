// Летний юг третьей части (Пятигорск, гл. XXXVI; пригодится Кавказу и Крыму гл. XXXVII–XXXIX): деревья в листве —
// белая акация, пирамидальный тополь, круглые кроны, кусты; гора, «поросшая кустами и рощицами»; гравий; садовые
// скамьи и чугунные фонари; стаканы нарзана; касторовая шляпа отдельной вещью; лунный жилет накладкой на рубашку.
//
// Кроны — комья из сплюснутых икосаэдров с неровной поверхностью, в фактуре листвы; всё неподвижное сливается
// в одну сетку на материал (k.bake), так что даже рощица рисуется в два-три вызова.

import * as THREE from 'three'
import type { Doll } from '../../../../src/stage3d/doll'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, prng, shade, speckle } from '../../../../src/stage3d/textures'
import { rod, taper } from './shapes'

const D2R = Math.PI / 180

// ───────────── фактуры ─────────────

/** Мягкие пятна, как stains, но бесшовно: пятно у края рисуется и с другой стороны холста. */
export function wrapStains(ctx: CanvasRenderingContext2D, w: number, h: number, rnd: () => number, n: number, alpha = 0.18, light = 0.3, rgbDark = '24,16,8', rgbLight = '255,244,214'): void {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w
    const y = rnd() * h
    const r = (0.06 + rnd() * 0.22) * Math.max(w, h)
    const dark = rnd() > light
    const a = rnd() * alpha
    for (const dx of [-w, 0, w])
      for (const dy of [-h, 0, h]) {
        const cx = x + dx
        const cy = y + dy
        if (cx + r < 0 || cx - r > w || cy + r < 0 || cy - r > h) continue
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
        g.addColorStop(0, `rgba(${dark ? rgbDark : rgbLight},${a})`)
        g.addColorStop(1, `rgba(${dark ? rgbDark : rgbLight},0)`)
        ctx.fillStyle = g
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2)
      }
  }
}

/** Листва: мелкие листья разных оттенков на тёмной глубине кроны. */
export function leafTex(key: string, base: string): THREE.CanvasTexture {
  return canvasTex(`summer-leaf:${key}`, 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = shade(base, 0.72)
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 1400; i++) {
      const k = 0.85 + rnd() * 0.6
      ctx.fillStyle = shade(base, k)
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2.5 + rnd() * 4, 1.2 + rnd() * 2.2, rnd() * Math.PI, 0, Math.PI * 2)
      ctx.fill()
    }
    // просветы — тёмные дыры в кроне
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(10,14,6,${0.15 + rnd() * 0.25})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 5, 1.5 + rnd() * 3, rnd() * Math.PI, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Кора: продольные борозды. */
export function barkTex(key = 'bark', base = '#5a4a3a'): THREE.CanvasTexture {
  return canvasTex(`summer-bark:${key}`, 128, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 70; i++) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '20,14,8' : '200,186,160'},${0.15 + rnd() * 0.3})`
      ctx.lineWidth = 1 + rnd() * 3
      ctx.beginPath()
      let x = rnd() * w
      ctx.moveTo(x, 0)
      for (let y = 0; y < h; y += 16) {
        x += (rnd() - 0.5) * 6
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 600, 0.12)
  })
}

/** Гравий аллей и площадок: светлый, мелкий. Повтор — около 2 м. */
export function gravelTex(key = 'gravel', base = '#b8ac94'): THREE.CanvasTexture {
  return canvasTex(`summer-gravel:${key}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    wrapStains(ctx, w, h, rnd, 12, 0.1, 0.45)
    for (let i = 0; i < 5000; i++) {
      const v = 0.86 + rnd() * 0.26
      ctx.fillStyle = shade(base, v)
      const s = 2 + rnd() * 3.5
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, s, s * (0.6 + rnd() * 0.4), rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 1500, 0.06)
  })
}

/** Трава с проплешинами — газоны, склоны. */
export function grassTex(key = 'grass', base = '#6a7a44'): THREE.CanvasTexture {
  return canvasTex(`summer-grass:${key}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    wrapStains(ctx, w, h, rnd, 22, 0.22, 0.4)
    for (let i = 0; i < 6000; i++) {
      ctx.strokeStyle = shade(base, 0.8 + rnd() * 0.45)
      ctx.lineWidth = 1
      const x = rnd() * w
      const y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 4, y - 3 - rnd() * 6)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 2000, 0.1)
  })
}

/** Склон горы, «поросший кустами и рощицами»: купы зелени на выгоревшей траве — бесшовно. */
export function slopeTex(key = 'slope', base = '#6c7244'): THREE.CanvasTexture {
  return canvasTex(`summer-slope:${key}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    wrapStains(ctx, w, h, rnd, 40, 0.2, 0.35, '46,66,32', '150,146,100')
    // рощицы — скопления тёмных крон; кусты — поодиночке (у края холста — и с другой стороны)
    const blob = (x: number, y: number, r: number, a: number) => {
      for (const dx of [-w, 0, w])
        for (const dy of [-h, 0, h]) {
          const cx = x + dx
          const cy = y + dy
          if (cx + r < 0 || cx - r > w || cy + r < 0 || cy - r > h) continue
          const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, 0, cx, cy, r)
          g.addColorStop(0, `rgba(96,116,62,${a})`)
          g.addColorStop(0.55, `rgba(52,72,34,${a})`)
          g.addColorStop(1, 'rgba(46,62,30,0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(cx, cy, r, 0, Math.PI * 2)
          ctx.fill()
        }
    }
    for (let c = 0; c < 56; c++) {
      const cx = rnd() * w
      const cy = rnd() * h
      const R = 14 + rnd() * 34
      for (let i = 0; i < 26; i++) {
        const a = rnd() * 6.28
        const d = Math.sqrt(rnd()) * R
        blob(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.7, 4 + rnd() * 6, 0.42)
      }
    }
    for (let i = 0; i < 900; i++) blob(rnd() * w, rnd() * h, 2 + rnd() * 3.5, 0.34)
    for (let i = 0; i < 2000; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.6 ? '58,78,40' : '170,164,116'},${0.06 + rnd() * 0.1})`
      ctx.fillRect(rnd() * w, rnd() * h, 2, 2)
    }
  })
}

// ───────────── кроны и деревья ─────────────

/** Ком листвы: сплюснутый икосаэдр с неровной поверхностью (r — радиус, flat — сплюснутость по высоте). */
function lump(r: number, rnd: () => number, flat = 0.78): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(r, 2)
  const pos = g.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  // одинаковые вершины — одинаковый сдвиг (иначе шов рвётся): ключ по координатам
  const jit = new Map<number, number>()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const key = Math.round(v.x * 997) * 1e6 + Math.round(v.y * 997) * 1e3 + Math.round(v.z * 997)
    let j = jit.get(key)
    if (j === undefined) {
      j = 0.82 + rnd() * 0.32
      jit.set(key, j)
    }
    v.multiplyScalar(j)
    v.y *= flat
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  g.computeVertexNormals()
  return g
}

/** Заготовки комьев единичного размера — лепятся однажды, дальше масштабируются сеткой (и запекаются). */
const LUMPS: THREE.BufferGeometry[] = []
function lumpVariant(i: number): THREE.BufferGeometry {
  if (!LUMPS.length) {
    const rnd = prng(424242)
    for (let n = 0; n < 8; n++) LUMPS.push(lump(1, rnd, 1))
  }
  return LUMPS[i % LUMPS.length]
}

export interface CrownOpt {
  parent?: THREE.Object3D
  seed?: number
  /** Сколько комьев. */
  n?: number
  /** Сплюснутость комьев. */
  flat?: number
  /** Растянуть всю крону: [x, y, z]. */
  stretch?: V3
  cast?: boolean
}

/** Крона из комьев вокруг (x, y, z) радиусом r. */
export function crown(k: Kit, m: THREE.Material, x: number, y: number, z: number, r: number, o: CrownOpt = {}): THREE.Group {
  const rnd = prng((o.seed ?? 1) * 7919 + 13)
  const g = k.group(x, y, z, { parent: o.parent })
  const n = o.n ?? 7
  const st = o.stretch ?? [1, 1, 1]
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996 + rnd() * 0.6
    const t = i / Math.max(1, n - 1)
    const rr = r * (0.42 + rnd() * 0.3) * (i === 0 ? 1.25 : 1)
    const d = i === 0 ? 0 : r * (0.45 + rnd() * 0.35)
    const mesh = new THREE.Mesh(lumpVariant(Math.floor(rnd() * 8)), m)
    mesh.position.set(Math.cos(a) * d * st[0], (t - 0.45) * r * 0.9 * st[1], Math.sin(a) * d * st[2])
    mesh.rotation.set(0, rnd() * 6.28, 0)
    mesh.scale.set(rr, rr * (o.flat ?? 0.78), rr)
    mesh.castShadow = o.cast ?? true
    mesh.receiveShadow = true
    g.add(mesh)
  }
  return g
}

export interface TreeOpt {
  parent?: THREE.Object3D
  seed?: number
  /** Цвет листвы. */
  leaf?: string
  bark?: string
  /** Не сливать (если дерево будет запечено вместе с группой-родителем). */
  noBake?: boolean
}

const matCache = new WeakMap<Kit, Map<string, THREE.Material>>()
function cached(k: Kit, key: string, make: () => THREE.Material): THREE.Material {
  let m = matCache.get(k)
  if (!m) matCache.set(k, (m = new Map()))
  let hit = m.get(key)
  if (!hit) m.set(key, (hit = make()))
  return hit
}
export function leafMat(k: Kit, color: string): THREE.Material {
  return cached(k, 'leaf' + color, () => k.texN(leafTex(color, color), 2, 1.5, { rough: 0.95 }))
}
export function barkMat(k: Kit, color: string): THREE.Material {
  return cached(k, 'bark' + color, () => k.texN(barkTex(color, color), 1, 3, { rough: 1 }))
}

/**
 * Белая акация: невысокий раздвоенный ствол, раскидистая неровная крона с просветами — под ней тень.
 * h — высота дерева.
 */
export function acacia(k: Kit, x: number, z: number, h: number, o: TreeOpt = {}): THREE.Group {
  const rnd = prng((o.seed ?? 3) * 104729 + 7)
  const g = k.group(x, 0, z, { parent: o.parent })
  const bark = barkMat(k, o.bark ?? '#4e4236')
  const leaf = leafMat(k, o.leaf ?? '#8aa65a')
  const fork = h * 0.36
  taper(k, [[0, 0, 0], [0.04, fork * 0.5, 0.02], [0.02, fork, 0]], (t) => h * 0.032 * (1.15 - t * 0.35), bark, { parent: g, sides: 8 })
  const tops: V3[] = []
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + rnd()
    const top: V3 = [Math.cos(a) * h * 0.22, h * (0.68 + rnd() * 0.12), Math.sin(a) * h * 0.16]
    taper(k, [[0.02, fork - 0.05, 0], [top[0] * 0.5, (fork + top[1]) * 0.5, top[2] * 0.5], top], (t) => h * 0.022 * (1 - t * 0.6), bark, { parent: g, sides: 7 })
    tops.push(top)
  }
  for (const [i, t] of tops.entries()) crown(k, leaf, t[0], t[1] + h * 0.05, t[2], h * 0.24, { parent: g, seed: (o.seed ?? 3) * 5 + i, n: 6, flat: 0.62 })
  crown(k, leaf, 0, h * 0.86, 0, h * 0.2, { parent: g, seed: (o.seed ?? 3) * 5 + 9, n: 5, flat: 0.6 })
  if (!o.noBake) k.bake(g)
  return g
}

/** Пирамидальный тополь: стройная колонна листвы. */
export function poplar(k: Kit, x: number, z: number, h: number, o: TreeOpt = {}): THREE.Group {
  const g = k.group(x, 0, z, { parent: o.parent })
  const bark = barkMat(k, o.bark ?? '#5a5044')
  const leaf = leafMat(k, o.leaf ?? '#74904e')
  k.cyl(h * 0.012, h * 0.022, h * 0.5, bark, 0, 0, 0, { parent: g, seg: 7 })
  crown(k, leaf, 0, h * 0.6, 0, h * 0.13, { parent: g, seed: o.seed ?? 5, n: 9, flat: 1.6, stretch: [0.8, 3.0, 0.8] })
  if (!o.noBake) k.bake(g)
  return g
}

/** Дерево с круглой кроной (липа, каштан, платан). */
export function roundTree(k: Kit, x: number, z: number, h: number, o: TreeOpt = {}): THREE.Group {
  const g = k.group(x, 0, z, { parent: o.parent })
  const bark = barkMat(k, o.bark ?? '#4a4036')
  const leaf = leafMat(k, o.leaf ?? '#7c9852')
  taper(k, [[0, 0, 0], [0.05, h * 0.3, 0], [0, h * 0.55, 0.04]], (t) => h * 0.03 * (1.1 - t * 0.5), bark, { parent: g, sides: 8 })
  crown(k, leaf, 0, h * 0.68, 0, h * 0.3, { parent: g, seed: o.seed ?? 7, n: 9, flat: 0.8 })
  if (!o.noBake) k.bake(g)
  return g
}

/** Валун или скальный выступ: неровный ком камня (m — каменный материал). */
export function boulder(k: Kit, m: THREE.Material, x: number, y: number, z: number, r: number, o: { parent?: THREE.Object3D; seed?: number; scale?: V3 } = {}): THREE.Mesh {
  const rnd = prng((o.seed ?? 1) * 6151 + 29)
  const mesh = new THREE.Mesh(lumpVariant(Math.floor(rnd() * 8)), m)
  mesh.position.set(x, y, z)
  const sc = o.scale ?? [1, 1, 1]
  mesh.scale.set(sc[0] * r, sc[1] * r, sc[2] * r)
  mesh.rotation.set(rnd() * 0.6, rnd() * 6.28, rnd() * 0.6)
  mesh.castShadow = true
  mesh.receiveShadow = true
  ;(o.parent ?? k.root).add(mesh)
  return mesh
}

/** Куст: два-три кома у земли. */
export function bush(k: Kit, x: number, z: number, r: number, o: TreeOpt = {}): THREE.Group {
  const leaf = leafMat(k, o.leaf ?? '#72904a')
  const g = crown(k, leaf, x, r * 0.55, z, r, { parent: o.parent, seed: o.seed ?? 11, n: 4, flat: 0.7 })
  if (!o.noBake) k.bake(g)
  return g
}

/**
 * Гора-купол: сплюснутая полусфера, поросшая кустами и рощицами, с бугорками крон по гребню.
 * x, z — середина основания, r — радиус основания, h — высота.
 */
export function mountain(k: Kit, x: number, z: number, r: number, h: number, o: { parent?: THREE.Object3D; seed?: number; tex?: THREE.Texture; color?: string; groves?: number } = {}): THREE.Group {
  const g = k.group(x, 0, z, { parent: o.parent })
  const geo = new THREE.SphereGeometry(1, 48, 18, 0, Math.PI * 2, 0, Math.PI / 2)
  const rnd = prng((o.seed ?? 1) * 31 + 3)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    // неровный купол: отроги и седловины
    const a = Math.atan2(v.z, v.x)
    const fade = 1 - Math.max(0, v.y)
    const bump = 1 + (0.08 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7 + 2) + (rnd() - 0.5) * 0.02) * fade
    pos.setXYZ(i, v.x * r * bump, Math.pow(Math.max(0, v.y), 0.85) * h * (1 + 0.06 * Math.sin(a * 5) * fade), v.z * r * bump)
  }
  geo.computeVertexNormals()
  const m = o.tex ? k.texN(o.tex, 8, 2.5, { rough: 1 }) : k.mat(o.color ?? '#6a7448', { rough: 1 })
  const mesh = new THREE.Mesh(geo, m)
  mesh.receiveShadow = true
  mesh.castShadow = false
  g.add(mesh)
  // рощицы и кусты — комья на склоне (гуще к вершине), одной сеткой
  const n = o.groves ?? 0
  if (n) {
    const grove = new THREE.Group()
    g.add(grove)
    const leaf = k.mat('#4e6434', { rough: 1 })
    const low = new THREE.IcosahedronGeometry(1, 1)
    for (let i = 0; i < n; i++) {
      // точка на куполе: азимут — перед зрителем (передняя полусфера), высота — по всей горе
      const a = Math.PI * (0.05 + rnd() * 0.9)
      const t = Math.sqrt(rnd())
      const yN = t * 0.97
      const rr = Math.sqrt(Math.max(0, 1 - yN * yN))
      const x = -Math.cos(a) * rr
      const z = Math.sin(a) * rr
      const fade = 1 - yN
      const bump = 1 + (0.08 * Math.sin(Math.atan2(z, x) * 3 + 1) + 0.05 * Math.sin(Math.atan2(z, x) * 7 + 2)) * fade
      const px = x * r * bump
      const pz = z * r * bump
      const py = Math.pow(yN, 0.85) * h
      const size = r * (0.012 + rnd() * 0.02) * (rnd() < 0.15 ? 2.2 : 1)
      const c = new THREE.Mesh(low, leaf)
      c.position.set(px, py + size * 0.3, pz)
      c.scale.set(size * (1 + rnd()), size * 0.7, size * (1 + rnd()))
      c.rotation.y = rnd() * 6
      grove.add(c)
    }
    k.bake(grove)
  }
  return g
}

// ───────────── садовая мебель и фонари ─────────────

/** Дальняя земля до горизонта: поля и луга под горой (на 0,3 м ниже ближних планов — без мерцания). */
export function farGround(k: Kit, x: number, z: number, w: number, d: number, color = '#6c7244'): THREE.Mesh {
  // ровная краска: вдали повтор фактуры лёг бы клеткой
  return k.plane(w, d, k.mat(color, { rough: 1 }), x, -0.3, z, { rx: -90, receive: true })
}

/** Садовая скамья: рейки на чугунных лапах; сиденье — на высоте 0,45. Стоит лицом к +Z (повернуть — ry). */
export function bench(k: Kit, x: number, z: number, ry = 0, o: { parent?: THREE.Object3D; len?: number; wood?: string } = {}): THREE.Group {
  const g = k.group(x, 0, z, { parent: o.parent, ry })
  const len = o.len ?? 1.8
  const wood = k.mat(o.wood ?? '#8a6a46', { rough: 0.8 })
  const iron = k.mat('#24211e', { rough: 0.55, metal: 0.45 })
  for (let i = 0; i < 4; i++) k.box(len, 0.035, 0.09, wood, 0, 0.43, -0.2 + i * 0.12, { parent: g })
  for (let i = 0; i < 3; i++) k.box(len, 0.09, 0.03, wood, 0, 0.6 + i * 0.13, -0.3 - i * 0.025, { parent: g, rx: -12 })
  for (const s of [-1, 1]) {
    const lx = s * (len / 2 - 0.12)
    k.box(0.05, 0.45, 0.06, iron, lx, 0, 0.12, { parent: g })
    k.box(0.05, 0.9, 0.06, iron, lx, 0, -0.26, { parent: g, rx: -8 })
    k.box(0.05, 0.05, 0.5, iron, lx, 0.38, -0.06, { parent: g })
    k.box(0.05, 0.04, 0.34, iron, lx, 0.62, 0.0, { parent: g })
  }
  return g
}

export interface Lamp {
  g: THREE.Group
  globe: THREE.Mesh
  halo: THREE.Sprite
  light: THREE.PointLight | null
}

/** Чугунный фонарный столб с матовым шаром; вечером шар светится (light — если нужен настоящий свет). */
export function lampPost(k: Kit, x: number, z: number, o: { parent?: THREE.Object3D; h?: number; light?: boolean; power?: number } = {}): Lamp {
  const h = o.h ?? 3.4
  const g = k.group(x, 0, z, { parent: o.parent })
  const iron = k.mat('#22201d', { rough: 0.5, metal: 0.5 })
  k.cyl(0.16, 0.22, 0.45, iron, 0, 0, 0, { parent: g, seg: 10 })
  k.cyl(0.05, 0.08, h - 0.45, iron, 0, 0.45, 0, { parent: g, seg: 8 })
  for (const y of [0.9, h - 0.3]) k.cyl(0.09, 0.09, 0.06, iron, 0, y, 0, { parent: g, seg: 10 })
  const globeOff = k.mat('#e8e2d2', { rough: 0.25 })
  const globeOn = k.glow('#ffe6b0')
  const globe = k.ball(0.2, globeOff, 0, h + 0.17, 0, { parent: g, seg: 14, cast: false })
  k.cyl(0.04, 0.07, 0.12, iron, 0, h + 0.36, 0, { parent: g, seg: 8 })
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasHalo(), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  halo.scale.set(1.6, 1.6, 1)
  halo.position.set(0, h + 0.17, 0)
  g.add(halo)
  let light: THREE.PointLight | null = null
  if (o.light) {
    light = new THREE.PointLight(new THREE.Color('#ffd49a'), o.power ?? 6, 14, 1.5)
    light.position.set(0, h + 0.1, 0)
    g.add(light)
  }
  const power = o.power ?? 6
  k.timed.push((_t, lit) => {
    globe.material = lit ? globeOn : globeOff
    halo.visible = lit
    // яркостью, а не видимостью: число источников света неизменно — шейдеры не пересобираются
    if (light) light.intensity = lit ? power : 0
  })
  return { g, globe, halo, light }
}

function canvasHalo(): THREE.CanvasTexture {
  return canvasTex('summer-halo', 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(255,226,170,0.9)')
    g.addColorStop(0.25, 'rgba(255,210,150,0.35)')
    g.addColorStop(1, 'rgba(255,200,140,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

// ───────────── мелочи ─────────────

/** Стакан нарзана: стекло, вода с пузырьками. y — низ. */
export function glass(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, s = 1): THREE.Group {
  const g = k.group(x, y, z, { parent })
  const glassM = cached(k, 'glass', () => k.mat('#d8e4e4', { rough: 0.08, metal: 0.1, transparent: true, opacity: 0.45 }))
  const water = cached(k, 'water', () => k.mat('#c8dcd8', { rough: 0.05, transparent: true, opacity: 0.7 }))
  k.cyl(0.036 * s, 0.03 * s, 0.11 * s, glassM, 0, 0, 0, { parent: g, seg: 10, cast: false })
  k.cyl(0.032 * s, 0.028 * s, 0.085 * s, water, 0, 0.006 * s, 0, { parent: g, seg: 10, cast: false })
  return g
}

/**
 * Касторовая шляпа (гл. I: «запятнанная касторовая шляпа») отдельной вещью — в руке, на земле, на голове.
 * crumpled — смятая. Тульей вверх; начало — середина полей.
 */
export function feltHat(k: Kit, parent: THREE.Object3D, o: { crumpled?: boolean; color?: string; s?: number } = {}): THREE.Group {
  const s = o.s ?? 1
  const g = k.group(0, 0, 0, { parent })
  const m = cached(k, 'felt' + (o.color ?? ''), () => k.mat(o.color ?? '#5b4c3e', { rough: 0.95 }))
  const band = cached(k, 'feltband', () => k.mat('#2c241e', { rough: 0.8 }))
  const brim = k.cyl(0.19 * s, 0.19 * s, 0.012 * s, m, 0, 0, 0, { parent: g, seg: 18 })
  const crownM = k.cyl(0.095 * s, 0.11 * s, 0.11 * s, m, 0, 0.01 * s, 0, { parent: g, seg: 14 })
  k.cyl(0.112 * s, 0.114 * s, 0.03 * s, band, 0, 0.012 * s, 0, { parent: g, seg: 14, cast: false })
  if (o.crumpled) {
    brim.scale.set(1, 1, 0.82)
    brim.rotation.z = 0.12
    crownM.scale.set(1.05, 0.7, 0.9)
    crownM.rotation.x = 0.15
  }
  return g
}

/** Лунный жилет, «усыпанный мелкой серебряной звездой», — накладкой на корпус куклы в рубашке. */
export function vestOn(k: Kit, d: Doll, s: number, color = '#a8b2ba'): THREE.Mesh {
  const tex = canvasTex(`summer-vest:${color}`, 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(240,244,248,0.85)'
    for (let i = 0; i < 120; i++) {
      const x = rnd() * w
      const y = rnd() * h
      ctx.fillRect(x, y, 1.6, 1.6)
    }
    speckle(ctx, w, h, rnd, 300, 0.1)
  })
  const R = 0.162 * s
  const gap = 0.75
  const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 1.03, 0.4 * s, 22, 1, true, gap / 2, Math.PI * 2 - gap), k.tex(tex, [0.25, 0.25], { rough: 0.6, side: THREE.DoubleSide }))
  m.scale.set(1, 1, 0.82)
  m.position.set(0, 0.17 * s, 0)
  m.castShadow = true
  d.torso.add(m)
  return m
}

/** Повернуть куклу (её корень — в группе-«постели») навзничь: голова к −Z группы. */
export function lieGroup(k: Kit, x: number, y: number, z: number, ry: number, parent?: THREE.Object3D): THREE.Group {
  const outer = k.group(x, y, z, { parent, ry })
  return k.group(0, 0, 0, { parent: outer, rx: -90 })
}

/** Повесить сетку дыма/пара: спрайты, которые поднимаются и тают (вызывать run(p) каждый кадр с фазой). */
export function puffs(k: Kit, n: number, color: string, size: number, parent?: THREE.Object3D, opacity = 0.5): THREE.Sprite[] {
  const out: THREE.Sprite[] = []
  for (let i = 0; i < n; i++) {
    const s = k.puff(color, size, 0, -100, 0, opacity, parent)
    s.material.depthWrite = false
    s.visible = false
    out.push(s)
  }
  return out
}

/** Прут-кнут, трость и т. п. — короткий наклонный пруток в руке. */
export function stickIn(k: Kit, hand: THREE.Object3D, len: number, color = '#2a2018', r = 0.008): THREE.Mesh {
  return rod(k, [0, -0.04, 0.02], [0, -0.04 - len * 0.2, 0.02 + len], r, k.mat(color, { rough: 0.6 }), hand, 5)
}

/** Угол поворота куклы, чтобы смотреть из (fx, fz) на (tx, tz). */
export const faceTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R
