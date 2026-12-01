// Новый клуб железнодорожников (глава XL «Сокровище») — обстановка комнат и вещи последней главы.
// «Брильянты превратились в сплошные фасадные стекла и железобетонные перекрытия, прохладные гимнастические залы
// были сделаны из жемчуга. Алмазная диадема превратилась в театральный зал с вертящейся сценой, рубиновые подвески
// разрослись в целые люстры, золотые змеиные браслеты с изумрудами обернулись прекрасной библиотекой, а фермуар
// перевоплотился в детские ясли, планерную мастерскую, шахматный кабинет и бильярдную»;
// «Паровое отопление, шашки с часами, буфет, театр, в галошах не пускают!..»
//
// Каждая комната — своя функция: неподвижное сливается (k.bake), повторяющееся (кресла зала, стулья, батареи,
// кроватки, шары, бутылки, гвозди) — копиями одной сетки (InstancedMesh). Последний стул — finalChair:
// целый → «Английский ситец и рогожка свободно лежали на обивке стула» → «пружины, прекрасные английские пружины,
// и набивка»; шестьдесят два медных гвоздя, плоскогубцы, «фуражка с золотым клеймом несуществующего яхт-клуба».

import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, speckle, stains } from '../../../../src/stage3d/textures'
import { ChessSet, boardTex, chessMats } from './chess'
import { picture, wallX } from './cutaway'
import { chairMats, gambsChair } from './gambs'
import { drape, rod, soft, taper, type P2 } from './shapes'

const D2R = Math.PI / 180
const RED = '#c8321f'
const INK = '#1c1915'

/** Комната: внутренние грани стен, пол, потолок, задняя стена, срез. */
export interface Box {
  x0: number
  x1: number
  y0: number
  y1: number
  zb: number
  zf: number
}

// ───────────── копии и слитые сетки ─────────────

const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _p = new THREE.Vector3()
const _s = new THREE.Vector3()

/** Положение копии: точка, поворот вокруг вертикали (градусы), масштаб, наклоны. */
export function at4(x: number, y: number, z: number, ry = 0, s: number | V3 = 1, rx = 0, rz = 0): THREE.Matrix4 {
  _e.set(rx * D2R, ry * D2R, rz * D2R, 'YXZ')
  _q.setFromEuler(_e)
  if (typeof s === 'number') _s.setScalar(s)
  else _s.set(...s)
  return new THREE.Matrix4().compose(_p.set(x, y, z), _q, _s)
}

/** Копии одной сетки (k.bake их не трогает). */
export function inst(geo: THREE.BufferGeometry, mat: THREE.Material, list: THREE.Matrix4[], parent: THREE.Object3D, cast = true): THREE.InstancedMesh {
  const im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length))
  list.forEach((m, i) => im.setMatrixAt(i, m))
  im.count = list.length
  im.instanceMatrix.needsUpdate = true
  im.castShadow = cast
  im.receiveShadow = true
  im.computeBoundingSphere()
  parent.add(im)
  return im
}

/** Брусья одной сеткой: [ширина, высота, глубина, x, низ, z, поворот вокруг вертикали?, наклон вокруг X?]. */
export function boxes(list: number[][]): THREE.BufferGeometry {
  const gs = list.map(([w, h, d, x, y, z, ry = 0, rx = 0]) => {
    const g = new THREE.BoxGeometry(w, h, d)
    if (rx) g.rotateX(rx * D2R)
    if (ry) g.rotateY(ry * D2R)
    g.translate(x, y + h / 2, z)
    return g
  })
  const out = mergeGeometries(gs, false)!
  for (const g of gs) g.dispose()
  return out
}

function merged(gs: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const list = gs.map((g) => {
    const n = g.index ? g.toNonIndexed() : g
    for (const name of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(name)) n.deleteAttribute(name)
    return n
  })
  return mergeGeometries(list, false)!
}

// ───────────── материалы и фактуры ─────────────

export interface KlubMats {
  wood: THREE.Material
  woodD: THREE.Material
  oak: THREE.Material
  brass: THREE.Material
  iron: THREE.Material
  white: THREE.Material
  enamel: THREE.Material
  linen: THREE.Material
  green: THREE.Material
  red: THREE.Material
  leather: THREE.Material
  glassG: THREE.Material
  paper: THREE.Material
  black: THREE.Material
  ivory: THREE.Material
  crystal: THREE.Material
  ruby: THREE.Material
}

export function klubMats(k: Kit): KlubMats {
  return {
    wood: k.mat('#8a6238', { rough: 0.5 }),
    woodD: k.mat('#4a3020', { rough: 0.55 }),
    oak: k.mat('#a8834e', { rough: 0.5 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.82 }),
    iron: k.mat('#2e2c2a', { rough: 0.45, metal: 0.55 }),
    white: k.mat('#ece6d6', { rough: 0.7 }),
    enamel: k.mat('#f2efe6', { rough: 0.32 }),
    linen: k.mat('#efe8d8', { rough: 1, side: THREE.DoubleSide }),
    green: k.mat('#2f6a48', { rough: 0.95 }),
    red: k.mat(RED, { rough: 0.85, side: THREE.DoubleSide }),
    leather: k.mat('#6a4028', { rough: 0.55 }),
    glassG: k.mat('#2f8a5a', { rough: 0.2, emissive: '#0c3a22', emissiveIntensity: 0.5 }),
    paper: k.mat('#ece4cc', { rough: 0.95 }),
    black: k.mat('#17140f', { rough: 0.3 }),
    ivory: k.mat('#efe6cc', { rough: 0.25 }),
    crystal: k.mat('#eef4fa', { rough: 0.05, metal: 0.5, emissive: '#b8c8de', emissiveIntensity: 0.3 }),
    ruby: k.mat('#c8241a', { rough: 0.1, metal: 0.3, emissive: '#6a0c06', emissiveIntensity: 0.7 }),
  }
}

/** Корешки книг рядами (без названий — роман их не называет). */
function booksTex(): THREE.CanvasTexture {
  return canvasTex('zk-books', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a1e14'
    ctx.fillRect(0, 0, w, h)
    const rows = 6
    const rh = h / rows
    const cols = ['#2f5a3e', '#3a6a48', '#6a4a2a', '#7a2a1e', '#274a36', '#8a6a3a', '#4a3a2a', '#1f4a34', '#5a4a3a']
    for (let r = 0; r < rows; r++) {
      let x = 2
      while (x < w - 4) {
        const bw = 9 + rnd() * 14
        const bh = rh * (0.72 + rnd() * 0.2)
        ctx.fillStyle = cols[Math.floor(rnd() * cols.length)]
        ctx.fillRect(x, (r + 1) * rh - bh - 6, bw - 1.5, bh)
        // золотое тиснение
        ctx.fillStyle = 'rgba(216,176,74,0.75)'
        ctx.fillRect(x + 1.5, (r + 1) * rh - bh - 6 + bh * 0.18, bw - 4.5, 2)
        ctx.fillRect(x + 1.5, (r + 1) * rh - bh - 6 + bh * 0.76, bw - 4.5, 2)
        x += bw
      }
      ctx.fillStyle = '#6a4a2a'
      ctx.fillRect(0, (r + 1) * rh - 6, w, 6)
    }
    stains(ctx, w, h, rnd, 6, 0.14, 0.3)
  })
}

/** Доска для шашек с шашками в начальной расстановке. */
function shashkiTex(): THREE.CanvasTexture {
  return canvasTex('zk-shashki', 256, 256, (ctx, w) => {
    ctx.fillStyle = '#3e2818'
    ctx.fillRect(0, 0, w, w)
    const m = 12
    const q = (w - 2 * m) / 8
    for (let f = 0; f < 8; f++)
      for (let r = 0; r < 8; r++) {
        const dark = (f + r) % 2 === 1
        ctx.fillStyle = dark ? '#6e4a2c' : '#d8bf92'
        ctx.fillRect(m + f * q, m + r * q, q + 0.5, q + 0.5)
      }
  })
}

/** Циферблаты шахматных часов: два круга со стрелками. */
function dialTex(): THREE.CanvasTexture {
  return canvasTex('zk-dial', 128, 64, (ctx, w, h) => {
    ctx.fillStyle = '#3a2618'
    ctx.fillRect(0, 0, w, h)
    for (const [cx, a1, a2] of [
      [32, -0.9, 1.6],
      [96, 0.4, 2.7],
    ] as const) {
      ctx.fillStyle = '#f2ecda'
      ctx.beginPath()
      ctx.arc(cx, 32, 25, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#c9a24a'
      ctx.lineWidth = 3
      ctx.stroke()
      ctx.strokeStyle = INK
      ctx.lineWidth = 1.5
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2
        ctx.beginPath()
        ctx.moveTo(cx + Math.cos(a) * 20, 32 + Math.sin(a) * 20)
        ctx.lineTo(cx + Math.cos(a) * 23, 32 + Math.sin(a) * 23)
        ctx.stroke()
      }
      ctx.lineWidth = 2.4
      ctx.beginPath()
      ctx.moveTo(cx, 32)
      ctx.lineTo(cx + Math.cos(a1) * 13, 32 + Math.sin(a1) * 13)
      ctx.moveTo(cx, 32)
      ctx.lineTo(cx + Math.cos(a2) * 19, 32 + Math.sin(a2) * 19)
      ctx.stroke()
    }
  })
}

/** «Портрет Эммануила Ласкера»: овал, густые волосы, усы, пенсне — тонированная фотография под стеклом. */
function laskerTex(): THREE.CanvasTexture {
  return canvasTex('zk-lasker', 256, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6dcc2'
    ctx.fillRect(0, 0, w, h)
    ctx.save()
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w * 0.4, h * 0.42, 0, 0, Math.PI * 2)
    ctx.clip()
    const g = ctx.createRadialGradient(w / 2, h * 0.4, 10, w / 2, h / 2, w * 0.6)
    g.addColorStop(0, '#b8a888')
    g.addColorStop(1, '#5a4a36')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // плечи, воротничок, галстук
    ctx.fillStyle = '#231c16'
    ctx.beginPath()
    ctx.moveTo(20, h)
    ctx.quadraticCurveTo(40, 208, 106, 196)
    ctx.lineTo(150, 196)
    ctx.quadraticCurveTo(216, 208, 236, h)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#efe8d8'
    ctx.beginPath()
    ctx.moveTo(108, 196)
    ctx.lineTo(128, 222)
    ctx.lineTo(148, 196)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#2a211a'
    ctx.fillRect(123, 204, 10, 34)
    // лицо
    ctx.fillStyle = '#d2b594'
    ctx.beginPath()
    ctx.ellipse(128, 136, 44, 56, 0, 0, Math.PI * 2)
    ctx.fill()
    // волосы — густой шапкой
    ctx.fillStyle = '#2a211a'
    ctx.beginPath()
    ctx.ellipse(128, 96, 52, 34, 0, Math.PI, 0)
    ctx.fill()
    for (let i = 0; i < 9; i++) {
      ctx.beginPath()
      ctx.arc(80 + i * 12, 88 - Math.sin((i / 8) * Math.PI) * 14, 12, 0, Math.PI * 2)
      ctx.fill()
    }
    // брови, пенсне, нос, усы
    ctx.fillRect(98, 122, 22, 4)
    ctx.fillRect(136, 122, 22, 4)
    ctx.strokeStyle = '#2a211a'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(109, 136, 11, 0, Math.PI * 2)
    ctx.moveTo(158, 136)
    ctx.arc(147, 136, 11, 0, Math.PI * 2)
    ctx.moveTo(120, 134)
    ctx.quadraticCurveTo(128, 128, 136, 134)
    ctx.stroke()
    ctx.fillStyle = '#b89878'
    ctx.beginPath()
    ctx.moveTo(124, 138)
    ctx.lineTo(132, 138)
    ctx.lineTo(137, 160)
    ctx.lineTo(119, 160)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#2a211a'
    ctx.beginPath()
    ctx.moveTo(128, 164)
    ctx.quadraticCurveTo(100, 160, 90, 178)
    ctx.quadraticCurveTo(110, 176, 128, 174)
    ctx.quadraticCurveTo(146, 176, 166, 178)
    ctx.quadraticCurveTo(156, 160, 128, 164)
    ctx.fill()
    ctx.restore()
    ctx.strokeStyle = '#8a7a5a'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w * 0.4, h * 0.42, 0, 0, Math.PI * 2)
    ctx.stroke()
    stains(ctx, w, h, rnd, 5, 0.12, 0.4)
    speckle(ctx, w, h, rnd, 700, 0.08)
  })
}

/** Чертёж планера: синька, три проекции — без надписей. */
function sinkaTex(): THREE.CanvasTexture {
  return canvasTex('zk-sinka', 384, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a4a7a'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(236,240,248,0.9)'
    ctx.lineWidth = 2
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.lineWidth = 1.6
    // вид сверху: крыло и фюзеляж
    ctx.strokeRect(40, 56, 300, 26)
    for (let i = 0; i < 15; i++) {
      ctx.beginPath()
      ctx.moveTo(40 + i * 21.4, 56)
      ctx.lineTo(40 + i * 21.4, 82)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(190, 40)
    ctx.lineTo(196, 150)
    ctx.lineTo(184, 150)
    ctx.closePath()
    ctx.stroke()
    ctx.strokeRect(160, 140, 60, 12)
    // вид сбоку
    ctx.beginPath()
    ctx.moveTo(60, 200)
    ctx.quadraticCurveTo(110, 176, 170, 190)
    ctx.lineTo(320, 204)
    ctx.lineTo(330, 180)
    ctx.lineTo(304, 204)
    ctx.lineTo(170, 214)
    ctx.quadraticCurveTo(100, 222, 60, 200)
    ctx.stroke()
    stains(ctx, w, h, rnd, 4, 0.1, 0.5)
  })
}

/** Ящички каталога. */
function drawersTex(): THREE.CanvasTexture {
  return canvasTex('zk-drawers', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a5630'
    ctx.fillRect(0, 0, w, h)
    for (let r = 0; r < 6; r++)
      for (let c = 0; c < 4; c++) {
        const x = 6 + c * 62
        const y = 6 + r * 41.5
        ctx.fillStyle = `rgb(${138 + rnd() * 20},${98 + rnd() * 14},${54 + rnd() * 10})`
        ctx.fillRect(x, y, 56, 36)
        ctx.fillStyle = '#ece4cc'
        ctx.fillRect(x + 16, y + 8, 24, 9)
        ctx.fillStyle = '#c9a24a'
        ctx.fillRect(x + 22, y + 22, 12, 6)
      }
  })
}

// ───────────── общие копии: стулья, батареи ─────────────

/** Места простых стульев и батарей парового отопления — сцена ставит их копиями разом. */
export interface Shared {
  chairs: THREE.Matrix4[]
  radiators: THREE.Matrix4[]
}

/** Простой клубный стул (лицом к +Z). */
export function plainChairGeo(): THREE.BufferGeometry {
  return boxes([
    [0.42, 0.04, 0.42, 0, 0.44, 0],
    [0.04, 0.44, 0.04, -0.18, 0, 0.18],
    [0.04, 0.44, 0.04, 0.18, 0, 0.18],
    [0.04, 0.92, 0.04, -0.18, 0, -0.18],
    [0.04, 0.92, 0.04, 0.18, 0, -0.18],
    [0.4, 0.16, 0.03, 0, 0.74, -0.18],
    [0.4, 0.05, 0.03, 0, 0.58, -0.18],
  ])
}

/** «Паровое отопление»: чугунная батарея в восемь секций (к стене — задней стороной, лицом к +Z). */
export function radiatorGeo(): THREE.BufferGeometry {
  const list: number[][] = []
  for (let i = 0; i < 9; i++) list.push([0.07, 0.62, 0.13, -0.4 + i * 0.1, 0.1, 0])
  list.push([0.92, 0.04, 0.05, 0, 0.14, 0], [0.92, 0.04, 0.05, 0, 0.64, 0], [0.04, 0.12, 0.04, 0.5, 0, 0])
  return boxes(list)
}

// ───────────── театральный зал с вертящейся сценой ─────────────

export interface Theatre {
  /** Круг сцены — вертится. */
  disc: THREE.Group
  /** Огни люстр и рампы — светятся, когда зал «оживает». */
  lights: THREE.Object3D[]
  /** Середина круга и люстры — для видов. */
  stage: V3
  lustre: V3
}

/** Люстра: латунные обручи, огни по кругу, хрустальные и рубиновые подвески копиями. */
function chandelier(k: Kit, parent: THREE.Object3D, M: KlubMats, x: number, yTop: number, z: number, r: number, drop: number, lights: THREE.Object3D[]): void {
  const g = k.group(x, yTop, z, { parent })
  rod(k, [0, 0, 0], [0, -drop, 0], 0.02, M.brass, g, 6)
  for (const [rr, y] of [
    [r, -drop],
    [r * 0.55, -drop - 0.34],
  ] as const) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.03, 6, 28), M.brass)
    ring.rotation.x = Math.PI / 2
    ring.position.y = y
    ring.castShadow = true
    g.add(ring)
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4
    rod(k, [0, -drop + 0.5, 0], [Math.cos(a) * r, -drop, Math.sin(a) * r], 0.008, M.brass, g, 4)
    rod(k, [Math.cos(a) * r, -drop, Math.sin(a) * r], [Math.cos(a) * r * 0.55, -drop - 0.34, Math.sin(a) * r * 0.55], 0.008, M.brass, g, 4)
  }
  const bulbs: THREE.Matrix4[] = []
  const cry: THREE.Matrix4[] = []
  const rub: THREE.Matrix4[] = []
  const n = 12
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    bulbs.push(at4(Math.cos(a) * r, -drop + 0.09, Math.sin(a) * r))
    cry.push(at4(Math.cos(a + 0.26) * r, -drop - 0.16, Math.sin(a + 0.26) * r, 0, [1, 2.2, 1]))
    rub.push(at4(Math.cos(a) * r, -drop - 0.12, Math.sin(a) * r, 0, [1.2, 2.6, 1.2]))
    if (i % 2 === 0) {
      cry.push(at4(Math.cos(a) * r * 0.55, -drop - 0.5, Math.sin(a) * r * 0.55, 0, [1, 2.2, 1]))
      rub.push(at4(Math.cos(a + 0.5) * r * 0.55, -drop - 0.46, Math.sin(a + 0.5) * r * 0.55, 0, [1.2, 2.4, 1.2]))
    }
  }
  rub.push(at4(0, -drop - 0.74, 0, 0, [2.4, 3.4, 2.4]))
  const bm = inst(new THREE.SphereGeometry(0.045, 8, 6), k.glow('#fff0c8'), bulbs, g, false)
  lights.push(bm)
  inst(new THREE.OctahedronGeometry(0.035, 0), M.crystal, cry, g, false)
  inst(new THREE.OctahedronGeometry(0.035, 0), M.ruby, rub, g, false)
}

export function theatre(k: Kit, B: Box, M: KlubMats, wall: THREE.Material): Theatre {
  const g = k.group()
  const cx = (B.x0 + B.x1) / 2
  const zs = B.zb + 4.0
  const ys = B.y0 + 1.0
  const lights: THREE.Object3D[] = []
  // подмостки и портал
  k.box(B.x1 - B.x0 - 0.02, 1.0, 3.98, M.woodD, cx, B.y0, B.zb + 2.0, { parent: g })
  k.box(B.x1 - B.x0 - 0.04, 0.03, 3.94, M.oak, cx, ys - 0.012, B.zb + 2.0, { parent: g, cast: false })
  const open: P2[] = [
    [cx - 3.3, ys],
    [cx + 3.3, ys],
    [cx + 3.3, ys + 5.1],
    [cx - 3.3, ys + 5.1],
  ]
  wallX(k, B.x0 + 0.03, B.x1 - 0.03, zs, 0.3, ys, B.y1 - 0.04, wall, [open], g)
  // рама портала, ламбрекен и раздвинутый занавес — красный бархат с золотой бахромой
  for (const s of [-1, 1]) k.box(0.22, 5.1, 0.12, M.brass, cx + s * 3.41, ys, zs + 0.06, { parent: g })
  k.box(7.1, 0.24, 0.12, M.brass, cx, ys + 5.1, zs + 0.06, { parent: g })
  k.box(6.6, 0.72, 0.1, k.mat(RED, { rough: 0.85 }), cx, ys + 4.4, zs - 0.07, { parent: g })
  k.box(6.6, 0.06, 0.11, M.brass, cx, ys + 4.37, zs - 0.065, { parent: g, cast: false })
  for (const s of [-1, 1]) drape(k, 1.5, 4.5, 4, 0.09, M.red, cx + s * 2.62, ys + 4.44, zs - 0.16, { parent: g, gather: 0.28 })
  // рампа
  inst(new THREE.SphereGeometry(0.07, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), M.brass, Array.from({ length: 11 }, (_, i) => at4(cx - 2.75 + i * 0.55, ys + 0.002, zs + 0.2)), g, false)
  // задник сцены: небо и кулисы
  k.box(B.x1 - B.x0 - 0.3, 5.6, 0.05, k.mat('#8a9aa6', { rough: 1 }), cx, ys, B.zb + 0.1, { parent: g, cast: false })
  for (const s of [-1, 1]) for (const dz of [0.9, 2.1]) k.box(0.05, 5.2, 1.0, k.mat('#3a3a44', { rough: 1 }), cx + s * 3.7, ys, B.zb + dz, { parent: g, ry: s * 18 })
  // пианино у сцены
  const pn = k.group(B.x1 - 1.3, B.y0, zs + 0.5, { parent: g })
  k.box(1.45, 1.22, 0.56, M.black, 0, 0, 0, { parent: pn })
  k.box(1.4, 0.05, 0.3, M.black, 0, 0.68, 0.36, { parent: pn })
  k.box(1.24, 0.02, 0.16, M.ivory, 0, 0.732, 0.4, { parent: pn, cast: false })
  // люстры: большая посреди зала, две малые у портала
  chandelier(k, g, M, cx, B.y1 - 0.04, B.zb + 6.9, 0.95, 1.5, lights)
  for (const s of [-1, 1]) chandelier(k, g, M, cx + s * 3.3, B.y1 - 0.04, B.zb + 5.0, 0.42, 1.0, lights)
  k.bake(g)
  // кресла зала: пять рядов, проход посередине — спинками к зрителю
  const seat = boxes([
    [0.48, 0.07, 0.42, 0, 0.4, 0.04],
    [0.48, 0.5, 0.06, 0, 0.45, -0.2],
    [0.04, 0.62, 0.44, -0.26, 0, 0.02],
    [0.04, 0.62, 0.44, 0.26, 0, 0.02],
  ])
  const seats: THREE.Matrix4[] = []
  for (let r = 0; r < 5; r++) for (let j = 0; j < 4; j++) for (const s of [-1, 1]) seats.push(at4(cx + s * (0.72 + j * 0.56), B.y0, zs + 1.75 + r * 0.82, 180))
  inst(seat, M.woodD, seats, k.root)
  // круг: вертится вместе с декорацией — с одной стороны комната, с другой сад
  const disc = k.group(cx, ys + 0.004, B.zb + 2.0)
  k.cyl(1.85, 1.85, 0.05, M.wood, 0, 0, 0, { parent: disc, seg: 40 })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.02, 5, 48), M.brass)
  ring.rotation.x = Math.PI / 2
  ring.position.y = 0.05
  disc.add(ring)
  k.box(3.3, 2.7, 0.07, k.mat('#c9b88a', { rough: 0.95 }), 0, 0.05, 0, { parent: disc })
  // «комната»: окно, столик, стул
  k.box(0.9, 1.1, 0.03, k.mat('#8aa0b0', { rough: 0.4 }), -0.8, 1.2, 0.05, { parent: disc, cast: false })
  k.box(1.0, 0.07, 0.05, M.white, -0.8, 1.14, 0.06, { parent: disc, cast: false })
  k.box(0.6, 0.04, 0.5, M.wood, 0.7, 0.75, 0.6, { parent: disc })
  k.cyl(0.04, 0.06, 0.7, M.woodD, 0.7, 0.05, 0.6, { parent: disc, seg: 8 })
  // «сад»: дерево и скамья
  k.cyl(0.06, 0.09, 1.3, M.woodD, 0.7, 0.05, -0.7, { parent: disc, seg: 7 })
  k.ball(0.62, k.mat('#4a6a3a', { rough: 1 }), 0.7, 1.75, -0.7, { parent: disc, seg: 10, scale: [1, 0.9, 0.8] })
  k.box(1.1, 0.06, 0.34, M.white, -0.6, 0.47, -0.6, { parent: disc })
  for (const s of [-1, 1]) k.box(0.06, 0.42, 0.3, M.white, -0.6 + s * 0.45, 0.05, -0.6, { parent: disc })
  return { disc, lights, stage: [cx, ys + 1.6, B.zb + 2.0], lustre: [cx, B.y1 - 1.9, B.zb + 6.9] }
}

// ───────────── вестибюль: вешалка, галоши, лестница ─────────────

export function vestibule(k: Kit, B: Box, M: KlubMats, S: Shared, rise: number): void {
  const g = k.group()
  const zc = B.zb + 2.4
  const xr = B.x1 - 1.5
  // гардероб: барьер, вешалки с пальто, номерки
  k.box(xr - B.x0 - 0.1, 1.02, 0.5, M.oak, (B.x0 + xr) / 2, B.y0, zc, { parent: g })
  k.box(xr - B.x0 - 0.04, 0.05, 0.6, M.woodD, (B.x0 + xr) / 2, B.y0 + 1.02, zc, { parent: g })
  for (const z of [B.zb + 0.5, B.zb + 1.3]) {
    rod(k, [B.x0 + 0.2, B.y0 + 1.75, z], [xr - 0.3, B.y0 + 1.75, z], 0.02, M.iron, g, 6)
    for (const x of [B.x0 + 0.2, xr - 0.3]) k.cyl(0.03, 0.04, 1.75, M.iron, x, B.y0, z, { parent: g, seg: 6 })
    const coats = ['#3a3a40', '#4a4034', '#2a2a30', '#5a5046', '#3e3a32', '#2e3238']
    coats.forEach((c, i) => drape(k, 0.4, 1.05, 2, 0.05, k.mat(c, { rough: 1, side: THREE.DoubleSide }), B.x0 + 0.55 + i * 0.44, B.y0 + 1.72, z + (i % 2) * 0.04, { parent: g }))
  }
  // «в галошах не пускают»: полка с галошами у барьера — чёрные, на красной байке
  const gx = B.x0 + 1.05
  const gz = zc + 0.62
  k.box(1.7, 0.03, 0.36, M.wood, gx, B.y0 + 0.02, gz, { parent: g })
  k.box(1.7, 0.03, 0.36, M.wood, gx, B.y0 + 0.3, gz, { parent: g })
  for (const s of [-1, 1]) k.box(0.03, 0.34, 0.36, M.woodD, gx + s * 0.84, B.y0, gz, { parent: g })
  const gal: THREE.Matrix4[] = []
  const lin: THREE.Matrix4[] = []
  for (let r = 0; r < 2; r++)
    for (let i = 0; i < 10; i++) {
      const x = gx - 0.72 + i * 0.16
      const y = B.y0 + 0.05 + r * 0.28
      gal.push(at4(x, y + 0.035, gz, (i % 2) * 6 - 3, [0.5, 0.42, 1.25]))
      lin.push(at4(x, y + 0.066, gz - 0.035, (i % 2) * 6 - 3, [0.36, 0.1, 0.62]))
    }
  // лестница вверх вдоль правой стены
  const n = Math.round(rise / 0.2)
  const z0 = B.zf - 2.6
  const run = 5.4 / n
  for (let i = 0; i < n; i++) k.box(1.3, (rise / n) * (i + 1), run + 0.01, M.oak, B.x1 - 0.7, B.y0, z0 - run * (i + 0.5), { parent: g })
  rod(k, [B.x1 - 1.36, B.y0 + 0.95, z0], [B.x1 - 1.36, B.y0 + rise + 0.95, z0 - 5.4], 0.03, M.woodD, g, 6)
  for (let i = 0; i <= n; i += 3) k.box(0.04, 0.95, 0.04, M.woodD, B.x1 - 1.36, B.y0 + (rise / n) * i, z0 - run * i, { parent: g })
  // зеркало-трюмо у левой стены, пальма в кадке, шар-плафон
  const mir = k.group(B.x0 + 0.05, B.y0, B.zf - 2.2, { parent: g, ry: 90 })
  k.box(1.0, 2.3, 0.06, M.woodD, 0, 0.1, 0, { parent: mir })
  k.box(0.84, 2.0, 0.02, k.mat('#b8c4c8', { rough: 0.08, metal: 0.7 }), 0, 0.26, 0.035, { parent: mir, cast: false })
  palm(k, g, M, B.x0 + 0.7, B.y0, B.zf - 0.9)
  rod(k, [(B.x0 + xr) / 2, B.y1, B.zf - 3.2], [(B.x0 + xr) / 2, B.y1 - 0.7, B.zf - 3.2], 0.012, M.brass, g, 4)
  k.ball(0.2, k.mat('#f2ead2', { rough: 0.3, emissive: '#3a3020' }), (B.x0 + xr) / 2, B.y1 - 0.86, B.zf - 3.2, { parent: g, cast: false })
  S.radiators.push(at4(B.x0 + 0.09, B.y0, B.zf - 4.4, 90))
  k.bake(g)
  inst(new THREE.SphereGeometry(0.1, 10, 8), k.mat('#0e0e10', { rough: 0.18, metal: 0.2 }), gal, k.root, false)
  inst(new THREE.SphereGeometry(0.1, 8, 6), k.mat(RED, { rough: 0.9 }), lin, k.root, false)
}

/** Пальма в кадке. */
function palm(k: Kit, parent: THREE.Object3D, M: KlubMats, x: number, y: number, z: number): void {
  const g = k.group(x, y, z, { parent })
  k.cyl(0.26, 0.2, 0.42, M.wood, 0, 0, 0, { parent: g, seg: 10 })
  for (const yy of [0.08, 0.34]) k.cyl(0.265, 0.265, 0.03, M.iron, 0, yy, 0, { parent: g, seg: 10, cast: false })
  k.cyl(0.05, 0.07, 1.1, k.mat('#5a4630', { rough: 1 }), 0, 0.4, 0, { parent: g, seg: 7 })
  const leaf = k.mat('#3e5a34', { rough: 1, side: THREE.DoubleSide })
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.0, 1, 4), leaf)
    const pos = f.geometry.attributes.position
    for (let j = 0; j < pos.count; j++) {
      const py = pos.getY(j) + 0.5
      pos.setZ(j, -py * py * 0.5)
      pos.setX(j, pos.getX(j) * (1 - py * 0.75))
    }
    f.geometry.computeVertexNormals()
    f.geometry.translate(0, 0.5, 0)
    f.position.set(0, 1.45, 0)
    f.rotation.set(0.75 + (i % 2) * 0.3, a, 0, 'YXZ')
    f.castShadow = true
    g.add(f)
  }
}

// ───────────── шахматный кабинет ─────────────

/** Последний стул романа: целый, с выдернутыми гвоздями, вскрытый. */
export interface FinalChair {
  group: THREE.Group
  /** whole | nails | open */
  set(state: string): void
  /** Сколько гвоздей уже выдернуто (0…62). */
  nails(n: number): void
  /** Плоскогубцы и фуражка — брошены у стула. */
  tools: THREE.Group
  pos: V3
}

/** Плоскогубцы. */
export function pliers(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const steel = k.mat('#6a6a6e', { rough: 0.35, metal: 0.8 })
  for (const s of [-1, 1]) {
    rod(k, [0, 0.012, -0.02], [s * 0.035, 0.012, -0.15], 0.008, steel, g, 6)
    rod(k, [0, 0.012, -0.02], [s * -0.012, 0.012, 0.06], 0.009, steel, g, 6)
  }
  k.cyl(0.012, 0.012, 0.012, k.mat('#3a3a3e', { rough: 0.4, metal: 0.7 }), 0, 0.008, -0.02, { parent: g, seg: 8 })
  return g
}

/** «Фуражка с золотым клеймом несуществующего яхт-клуба» — морская, тёмная, с золотым кантом (как в гл. XXXIX). */
export function yachtCap(k: Kit, parent: THREE.Object3D, s = 1): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const navy = k.mat('#1d2230', { rough: 0.85 })
  const gold = k.mat('#d7a03a', { rough: 0.3, metal: 0.8 })
  k.cyl(0.118 * s, 0.098 * s, 0.05 * s, navy, 0, 0.034 * s, 0, { parent: g, seg: 18 })
  k.cyl(0.098 * s, 0.098 * s, 0.04 * s, navy, 0, 0, 0, { parent: g, seg: 18 })
  k.cyl(0.1 * s, 0.1 * s, 0.014 * s, gold, 0, 0.012 * s, 0, { parent: g, seg: 18, cast: false })
  const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * s, 0.1 * s, 0.008 * s, 14, 1, false, -Math.PI / 2.6, Math.PI / 1.3), k.mat('#0e0e10', { rough: 0.25 }))
  visor.position.set(0, 0.004 * s, 0.07 * s)
  visor.scale.set(1, 1, 0.85)
  visor.rotation.x = 0.16
  g.add(visor)
  k.ball(0.018 * s, gold, 0, 0.05 * s, 0.104 * s, { parent: g, scale: [1, 1.2, 0.4], seg: 8, cast: false })
  return g
}

export function finalChair(k: Kit, x: number, y: number, z: number, turn: number): FinalChair {
  const CM = chairMats(k)
  const c = gambsChair(k, x, z, turn, { mats: CM, y })
  const g = c.group
  // медные гвоздики стула: шляпки по краю обивки (прячутся, когда выдернуты)
  const heads = g.children.filter((o): o is THREE.Mesh => o instanceof THREE.Mesh && o.material === CM.brass && (o.geometry as THREE.SphereGeometry).parameters?.radius < 0.01)
  const burlap = k.mat('#b9a27a', { rough: 1, side: THREE.DoubleSide })
  const chintz = (CM.cloth as THREE.MeshStandardMaterial).clone()
  chintz.side = THREE.DoubleSide
  const sheet = (w: number, d: number, m: THREE.Material, amp: number, seed: number) => {
    const geo = new THREE.PlaneGeometry(w, d, 8, 8)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 14 + seed) * Math.cos(pos.getY(i) * 11 + seed * 2) * amp)
    geo.computeVertexNormals()
    const m3 = new THREE.Mesh(geo, m)
    m3.rotation.x = -Math.PI / 2
    m3.castShadow = true
    m3.receiveShadow = true
    return m3
  }
  // «Английский ситец и рогожка свободно лежали на обивке стула»
  const loose = k.group(0, 0, 0, { parent: g })
  const s1 = sheet(0.52, 0.5, burlap, 0.006, 1)
  s1.position.set(-0.01, 0.502, 0.015)
  s1.rotation.z = -0.1
  const s2 = sheet(0.5, 0.47, chintz, 0.008, 2)
  s2.position.set(0.02, 0.512, 0.02)
  s2.rotation.z = 0.13
  loose.add(s1, s2)
  // «пружины, прекрасные английские пружины, и набивка, замечательная набивка, довоенного качества»
  const open = k.group(0, 0, 0, { parent: g })
  k.box(0.42, 0.02, 0.38, k.mat('#2a2018', { rough: 1 }), 0, 0.432, 0.01, { parent: open, cast: false })
  const spring = k.mat('#8a8a8e', { rough: 0.3, metal: 0.85 })
  for (let ix = -1; ix <= 1; ix++)
    for (let iz = -1; iz <= 1; iz++) {
      const pts: V3[] = []
      const turns = 4
      for (let j = 0; j <= turns * 9; j++) {
        const t = j / (turns * 9)
        const a = t * turns * Math.PI * 2 + ix + iz
        const rr = 0.05 - 0.022 * Math.sin(t * Math.PI)
        pts.push([ix * 0.125 + Math.cos(a) * rr, 0.452 + t * 0.12, 0.01 + iz * 0.115 + Math.sin(a) * rr])
      }
      taper(k, pts, 0.0038, spring, { parent: open, seg: turns * 14, sides: 5 })
    }
  const stuff = k.mat('#8a6a44', { rough: 1 })
  // набивка — разворошена: клочья по краям сиденья и на полу
  for (let i = 0; i < 12; i++) {
    const a = i * 2.39996
    const on = i < 7
    const rr = on ? 0.19 + (i % 3) * 0.02 : 0.42 + (i % 4) * 0.09
    k.ball(0.05 + (i % 3) * 0.014, stuff, Math.cos(a) * rr, on ? 0.47 + (i % 2) * 0.02 : 0.03, Math.sin(a) * rr * 0.9 + 0.02, { parent: open, scale: [1.3, on ? 0.6 : 0.45, 1], seg: 7 })
  }
  // сдёрнутые ситец и рогожка — на полу, слева от стула
  const f1 = sheet(0.56, 0.5, burlap, 0.025, 3)
  f1.position.set(-0.62, 0.03, 0.2)
  f1.rotation.z = 0.5
  const f2 = sheet(0.54, 0.48, chintz, 0.03, 5)
  f2.position.set(-0.52, 0.05, 0.36)
  f2.rotation.z = -0.3
  open.add(f1, f2)
  // шестьдесят два медных гвоздя — горкой на полу справа
  const nailG = merged([new THREE.CylinderGeometry(0.0022, 0.0012, 0.03, 5).translate(0, 0.015, 0), new THREE.SphereGeometry(0.0062, 6, 4).translate(0, 0.031, 0)])
  const list: THREE.Matrix4[] = []
  for (let i = 0; i < 62; i++) {
    const a = i * 2.39996
    const rr = 0.02 + Math.sqrt(i) * 0.02
    list.push(at4(0.5 + Math.cos(a) * rr, 0.006, 0.34 + Math.sin(a) * rr * 0.8, i * 47, 1, 84 + (i % 5) * 3, (i * 31) % 360))
  }
  const nailsIm = inst(nailG, CM.brass, list, g, false)
  nailsIm.count = 0
  // плоскогубцы и фуражка
  const tools = k.group(0, 0, 0, { parent: g })
  const pl = pliers(k, tools)
  pl.position.set(0.62, 0.004, 0.16)
  pl.rotation.y = 0.7
  const cap = yachtCap(k, tools, 1.25)
  cap.position.set(-0.3, 0.004, 0.72)
  cap.rotation.set(0.05, 0.6, 0)
  tools.visible = false
  const api: FinalChair = {
    group: g,
    tools,
    pos: [x, y, z],
    set(state) {
      const pulled = state === 'nails' || state === 'open'
      for (const h of heads) h.visible = !pulled
      loose.visible = state === 'nails'
      open.visible = state === 'open'
      c.cushion.visible = state !== 'open'
      if (state !== 'nails' && state !== 'open') nailsIm.count = 0
      else if (state === 'open') nailsIm.count = 62
    },
    nails(n) {
      nailsIm.count = Math.max(0, Math.min(62, Math.round(n)))
    },
  }
  api.set('whole')
  return api
}

export interface ChessRoom {
  chair: FinalChair
  /** Портрет Эммануила Ласкера — качается на гвозде, если задеть головой. */
  portrait: THREE.Group
  portraitAt: V3
  /** Стол с шашками и часами — для вида. */
  clockAt: V3
}

export function chessRoom(k: Kit, B: Box, M: KlubMats, S: Shared): ChessRoom {
  const g = k.group()
  const tables: [number, number][] = [
    [B.x0 + 1.5, B.zb + 2.2],
    [B.x0 + 4.3, B.zb + 2.2],
    [B.x0 + 4.6, B.zb + 4.6],
    [B.x0 + 1.6, B.zb + 4.9],
  ]
  const tg = boxes([
    [0.84, 0.04, 0.84, 0, 0.72, 0],
    [0.76, 0.08, 0.76, 0, 0.64, 0],
    [0.05, 0.64, 0.05, -0.34, 0, -0.34],
    [0.05, 0.64, 0.05, 0.34, 0, -0.34],
    [0.05, 0.64, 0.05, -0.34, 0, 0.34],
    [0.05, 0.64, 0.05, 0.34, 0, 0.34],
  ])
  inst(tg, M.oak, tables.map(([x, z]) => at4(x, B.y0, z)), k.root)
  const top = B.y0 + 0.761
  // три доски с фигурами и одна — с шашками; у каждой — часы
  new ChessSet(k, [0, 1, 3].map((i) => ({ x: tables[i][0] - 0.08, y: top, z: tables[i][1], turn: 90 })), chessMats(k), { sq: 0.05 })
  const [sx, sz] = tables[2]
  k.box(0.44, 0.018, 0.44, M.woodD, sx - 0.08, top, sz, { parent: g })
  k.plane(0.42, 0.42, k.mat('#ffffff', { map: shashkiTex(), rough: 0.55 }), sx - 0.08, top + 0.02, sz, { parent: g, rx: -90 })
  const sh: THREE.Matrix4[][] = [[], []]
  for (let r = 0; r < 8; r++)
    for (let f = 0; f < 8; f++) {
      if ((f + r) % 2 !== 1 || (r > 2 && r < 5)) continue
      sh[r < 3 ? 0 : 1].push(at4(sx - 0.08 + (f - 3.5) * 0.0495, top + 0.021, sz + (r - 3.5) * 0.0495))
    }
  const disc = new THREE.CylinderGeometry(0.019, 0.019, 0.01, 12).translate(0, 0.005, 0)
  inst(disc, M.ivory, sh[0], k.root, false)
  inst(disc, M.black, sh[1], k.root, false)
  // «шашки с часами»: шахматные часы — два циферблата в деревянном корпусе
  const dial = k.mat('#ffffff', { map: dialTex(), rough: 0.5 })
  for (const [x, z] of tables) {
    const c = k.group(x + 0.27, top, z - 0.27, { parent: g, ry: -16 })
    k.box(0.22, 0.115, 0.07, M.woodD, 0, 0, 0, { parent: c })
    k.plane(0.2, 0.1, dial, 0, 0.058, 0.0362, { parent: c })
    for (const s of [-1, 1]) k.cyl(0.011, 0.011, 0.02, M.brass, s * 0.055, 0.115, 0, { parent: c, seg: 8, cast: false })
  }
  for (const [x, z] of tables) {
    S.chairs.push(at4(x - 0.08, B.y0, z - 0.72, 0), at4(x - 0.08, B.y0, z + 0.72, 180))
  }
  // на задней стене — демонстрационная доска, шкаф с досками и коробками, батарея под окном
  k.box(1.5, 1.5, 0.05, M.woodD, B.x0 + 1.3, B.y0 + 1.25, B.zb + 0.06, { parent: g })
  k.plane(1.38, 1.38, k.mat('#ffffff', { map: boardTex(), rough: 0.6 }), B.x0 + 1.3, B.y0 + 2.0, B.zb + 0.09, { parent: g })
  const cab = k.group(B.x0 + 0.26, B.y0, B.zb + 3.4, { parent: g, ry: 90 })
  k.box(1.3, 2.05, 0.42, M.oak, 0, 0, 0, { parent: cab })
  for (let i = 0; i < 4; i++) {
    k.box(1.18, 0.03, 0.02, M.woodD, 0, 0.5 + i * 0.42, 0.212, { parent: cab, cast: false })
    for (let j = 0; j < 3; j++) k.box(0.3, 0.06 + ((i + j) % 2) * 0.05, 0.016, k.mat(['#4a3020', '#d8bf92', '#6e4a2c'][(i + j) % 3], { rough: 0.6 }), -0.4 + j * 0.4, 0.535 + i * 0.42, 0.214, { parent: cab, cast: false })
  }
  S.radiators.push(at4(B.x0 + 3.2, B.y0, B.zb + 0.1, 0))
  // лампы под белыми колпаками
  for (const x of [B.x0 + 1.6, B.x0 + 4.4]) {
    rod(k, [x, B.y1, B.zb + 3.5], [x, B.y1 - 0.9, B.zb + 3.5], 0.01, M.iron, g, 4)
    k.cyl(0.05, 0.3, 0.2, M.enamel, x, B.y1 - 1.1, B.zb + 3.5, { parent: g, seg: 14, cast: false })
  }
  k.bake(g)
  // портрет Ласкера — на правой стене у двери, невысоко: высокий человек заденет головой
  const pAt: V3 = [B.x1 - 0.03, B.y0 + 2.34, B.zf - 1.15]
  const portrait = k.group(pAt[0], pAt[1], pAt[2], { ry: -90 })
  const frame = k.group(0, -0.44, 0, { parent: portrait })
  picture(k, laskerTex(), 0.56, 0.7, 0, 0, 0, k.mat('#3a2618', { rough: 0.5 }), frame)
  k.box(0.02, 0.02, 0.03, M.iron, 0, 0.0, 0.01, { parent: portrait, cast: false })
  for (const s of [-1, 1]) rod(k, [0, 0, 0.012], [s * 0.2, -0.06, 0.03], 0.003, M.iron, portrait, 3)
  // последний стул — посреди кабинета
  const chair = finalChair(k, B.x0 + 3.05, B.y0, B.zf - 1.5, -62)
  return { chair, portrait: frame, portraitAt: [pAt[0], pAt[1] - 0.44, pAt[2]], clockAt: [sx + 0.1, top + 0.08, sz] }
}

// ───────────── бильярдная ─────────────

export function billiard(k: Kit, B: Box, M: KlubMats, S: Shared): V3 {
  const g = k.group()
  const cx = (B.x0 + B.x1) / 2
  const cz = B.zb + 3.7
  const y = B.y0
  k.box(3.0, 0.3, 1.56, M.woodD, cx, y + 0.5, cz, { parent: g })
  k.box(2.86, 0.02, 1.42, M.green, cx, y + 0.8, cz, { parent: g, cast: false })
  for (const s of [-1, 1]) {
    k.box(3.06, 0.07, 0.11, M.wood, cx, y + 0.8, cz + s * 0.765, { parent: g })
    k.box(0.11, 0.07, 1.64, M.wood, cx + s * 1.53, y + 0.8, cz, { parent: g })
    k.box(2.8, 0.045, 0.05, M.green, cx, y + 0.815, cz + s * 0.69, { parent: g, cast: false })
    k.box(0.05, 0.045, 1.34, M.green, cx + s * 1.41, y + 0.815, cz, { parent: g, cast: false })
  }
  for (const sx of [-1, 0, 1]) for (const sz of [-1, 1]) {
    k.cyl(0.055, 0.055, 0.012, M.black, cx + sx * 1.44, y + 0.866, cz + sz * 0.7, { parent: g, seg: 10, cast: false })
    k.lathe([[0.001, 0], [0.07, 0], [0.09, 0.12], [0.06, 0.3], [0.09, 0.42], [0.11, 0.5], [0.001, 0.5]], M.woodD, cx + sx * 1.3, y, cz + sz * 0.6, { parent: g })
  }
  // кии: два на сукне, пять в стойке на стене; лампа над столом под зелёным колпаком
  rod(k, [cx - 1.0, y + 0.835, cz + 0.3], [cx + 0.4, y + 0.835, cz - 0.2], 0.011, M.oak, g, 6)
  rod(k, [cx + 0.2, y + 0.835, cz + 0.45], [cx + 1.25, y + 0.84, cz + 0.1], 0.011, M.oak, g, 6)
  const rk = k.group(B.x1 - 0.06, y, B.zb + 2.0, { parent: g, ry: -90 })
  k.box(1.0, 0.07, 0.08, M.woodD, 0, 0.3, 0, { parent: rk })
  k.box(1.0, 0.07, 0.08, M.woodD, 0, 1.5, 0, { parent: rk })
  for (let i = 0; i < 5; i++) rod(k, [-0.36 + i * 0.18, 0.37, 0.05], [-0.36 + i * 0.18, 1.8, 0.03], 0.011, M.oak, rk, 6)
  for (const s of [-1, 1]) rod(k, [cx + s * 0.7, B.y1, cz], [cx + s * 0.7, y + 1.95, cz], 0.01, M.brass, g, 4)
  k.extrude([[-1.0, 0], [1.0, 0], [0.8, 0.26], [-0.8, 0.26]], 0.6, M.glassG, cx, y + 1.72, cz + 0.3, { parent: g, cast: false })
  // счёты на задней стене — костяшки на проволоках
  const sc = k.group(cx + 1.2, y + 1.9, B.zb + 0.08, { parent: g })
  k.box(1.1, 0.5, 0.03, M.woodD, 0, -0.25, 0, { parent: sc })
  for (let r = 0; r < 2; r++) {
    rod(k, [-0.5, -0.1 + r * 0.22 - 0.03, 0.05], [0.5, -0.1 + r * 0.22 - 0.03, 0.05], 0.004, M.iron, sc, 3)
    for (let i = 0; i < 10; i++) k.ball(0.028, i < 5 === (r === 0) ? M.ivory : M.woodD, (i < 4 + r * 2 ? -0.46 + i * 0.058 : 0.46 - (9 - i) * 0.058), -0.13 + r * 0.22, 0.05, { parent: sc, seg: 8, scale: [1, 1, 0.7], cast: false })
  }
  // скамья у левой стены
  k.box(0.4, 0.05, 2.2, M.oak, B.x0 + 0.3, y + 0.45, cz, { parent: g })
  for (const s of [-1, 1]) k.box(0.36, 0.45, 0.06, M.woodD, B.x0 + 0.3, y, cz + s * 0.95, { parent: g })
  S.radiators.push(at4(B.x0 + 3.0, y, B.zb + 0.1, 0))
  k.bake(g)
  // шары: пирамида и биток
  const balls: THREE.Matrix4[] = []
  for (let r = 0; r < 5; r++) for (let i = 0; i <= r; i++) balls.push(at4(cx + 0.55 + r * 0.063, y + 0.856, cz + (i - r / 2) * 0.072))
  inst(new THREE.SphereGeometry(0.035, 12, 9), M.ivory, balls, k.root, false)
  k.ball(0.035, k.mat(RED, { rough: 0.25 }), cx - 0.75, y + 0.856, cz + 0.05, { cast: false, seg: 12 })
  return [cx, y + 0.9, cz]
}

// ───────────── библиотека ─────────────

export function library(k: Kit, B: Box, M: KlubMats, S: Shared): void {
  const g = k.group()
  const books = booksTex()
  const y = B.y0
  const H = 3.25
  const shelf = (len: number, x: number, z: number, ry: number, rep: number) => {
    const s = k.group(x, y, z, { parent: g, ry })
    k.box(len, H, 0.3, M.woodD, 0, 0, 0, { parent: s })
    const t = books.clone()
    t.wrapS = THREE.RepeatWrapping
    t.repeat.set(rep, 1)
    t.needsUpdate = true
    k.plane(len - 0.12, H - 0.16, k.mat('#ffffff', { map: t, rough: 0.8 }), 0, H / 2 + 0.02, 0.154, { parent: s })
    for (let i = 0; i <= Math.round(len / 1.05); i++) k.box(0.05, H, 0.04, M.woodD, -len / 2 + 0.025 + (i * (len - 0.05)) / Math.round(len / 1.05), 0, 0.16, { parent: s, cast: false })
    k.box(len + 0.08, 0.1, 0.38, M.oak, 0, H, 0, { parent: s })
  }
  const wBack = B.x1 - 1.6 - B.x0 - 0.1
  shelf(wBack, B.x0 + 0.05 + wBack / 2, B.zb + 0.17, 0, 2.2)
  shelf(5.6, B.x0 + 0.17, B.zb + 3.3, 90, 4)
  // лесенка у полок
  const ld = k.group(B.x0 + 1.9, y, B.zb + 0.42, { parent: g })
  for (const s of [-1, 1]) rod(k, [s * 0.2, 0, 0.55], [s * 0.2, 2.5, 0], 0.02, M.oak, ld, 6)
  for (let i = 1; i < 8; i++) rod(k, [-0.2, i * 0.3, 0.55 - i * 0.066], [0.2, i * 0.3, 0.55 - i * 0.066], 0.014, M.oak, ld, 5)
  // читальный стол под зелёными лампами
  const tx = (B.x0 + B.x1) / 2 - 0.5
  const tz = B.zf - 2.4
  k.box(2.3, 0.05, 0.95, M.oak, tx, y + 0.72, tz, { parent: g })
  k.box(2.2, 0.02, 0.86, M.green, tx, y + 0.762, tz, { parent: g, cast: false })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.07, 0.72, 0.07, M.woodD, tx + sx * 1.05, y, tz + sz * 0.38, { parent: g })
  for (const sx of [-0.6, 0.6]) {
    k.cyl(0.07, 0.09, 0.03, M.brass, tx + sx, y + 0.78, tz, { parent: g, seg: 10 })
    k.cyl(0.012, 0.012, 0.32, M.brass, tx + sx, y + 0.8, tz, { parent: g, seg: 6 })
    k.lathe([[0.001, 0.16], [0.1, 0.1], [0.19, 0], [0.2, 0.02], [0.11, 0.13], [0.03, 0.19], [0.001, 0.19]], M.glassG, tx + sx, y + 1.1, tz, { parent: g })
    k.plane(0.3, 0.22, M.paper, tx + sx + 0.32, y + 0.777, tz + 0.2, { parent: g, rx: -90, rz: 12 })
  }
  for (const sx of [-0.6, 0.6]) S.chairs.push(at4(tx + sx, y, tz + 0.75, 180), at4(tx + sx, y, tz - 0.75, 0))
  // каталог, глобус
  const cat = k.group(B.x1 - 0.32, y, B.zf - 0.9, { parent: g, ry: -90 })
  k.box(0.95, 1.25, 0.5, M.oak, 0, 0, 0, { parent: cat })
  k.plane(0.9, 1.2, k.mat('#ffffff', { map: drawersTex(), rough: 0.6 }), 0, 0.625, 0.252, { parent: cat })
  k.cyl(0.14, 0.18, 0.05, M.woodD, 0, 1.25, 0, { parent: cat, seg: 12 })
  k.cyl(0.012, 0.012, 0.3, M.brass, 0, 1.3, 0, { parent: cat, seg: 6 })
  k.ball(0.2, k.mat('#6a8a9a', { rough: 0.5 }), 0, 1.72, 0, { parent: cat, seg: 14 })
  const mer = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.01, 5, 24), M.brass)
  mer.position.set(0, 1.72, 0)
  mer.rotation.z = 0.4
  cat.add(mer)
  // перила у лестничного проёма
  for (const [a, b] of [
    [[B.x1 - 1.45, B.zb + 1.4], [B.x1 - 1.45, B.zf - 3.8]],
    [[B.x1 - 1.45, B.zf - 3.8], [B.x1 - 0.05, B.zf - 3.8]],
  ] as [P2, P2][]) {
    rod(k, [a[0], y + 0.95, a[1]], [b[0], y + 0.95, b[1]], 0.025, M.woodD, g, 6)
    for (let t = 0; t <= 1.001; t += 0.2) k.box(0.04, 0.95, 0.04, M.woodD, a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t, { parent: g })
  }
  k.bake(g)
}

// ───────────── детские ясли ─────────────

export function nursery(k: Kit, B: Box, M: KlubMats, S: Shared): void {
  const g = k.group()
  const y = B.y0
  // кроватки: белое железо, решётчатые бока
  const bars: number[][] = [
    [0.6, 0.1, 1.08, 0, 0.42, 0],
    [0.62, 0.03, 0.03, 0, 0.9, -0.54],
    [0.62, 0.03, 0.03, 0, 0.9, 0.54],
    [0.03, 0.03, 1.1, -0.3, 0.9, 0],
    [0.03, 0.03, 1.1, 0.3, 0.9, 0],
  ]
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) bars.push([0.035, 0.95, 0.035, sx * 0.3, 0, sz * 0.54])
  for (const sx of [-1, 1]) for (let i = 1; i < 8; i++) bars.push([0.014, 0.4, 0.014, sx * 0.3, 0.5, -0.54 + i * 0.135])
  for (const sz of [-1, 1]) for (let i = 1; i < 4; i++) bars.push([0.014, 0.4, 0.014, -0.3 + i * 0.15, 0.5, sz * 0.54])
  const cots: THREE.Matrix4[] = []
  const blank: THREE.Matrix4[] = []
  const heads: THREE.Matrix4[] = []
  for (let r = 0; r < 2; r++)
    for (let i = 0; i < 4; i++) {
      const x = B.x0 + 1.0 + i * 1.3
      const z = B.zb + 1.0 + r * 2.0
      cots.push(at4(x, y, z))
      blank.push(at4(x, y + 0.52, z + 0.14, 0, [0.52, 0.12, 0.7]))
      heads.push(at4(x + ((i + r) % 2 ? 0.05 : -0.04), y + 0.6, z - 0.34))
    }
  inst(boxes(bars), M.enamel, cots, k.root)
  inst(new THREE.SphereGeometry(0.5, 10, 8), k.mat('#d8dce6', { rough: 1 }), blank, k.root, false)
  inst(new THREE.SphereGeometry(0.085, 10, 8), k.mat('#e2bf9c', { rough: 0.6 }), heads, k.root, false)
  // игрушки: конь-качалка, мяч, пирамидка, кубики
  const h = k.group(B.x0 + 4.9, y, B.zf - 1.5, { parent: g, ry: -24 })
  for (const s of [-1, 1]) {
    const rk = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.02, 5, 16, 1.1), M.wood)
    rk.position.set(0, 0.62, s * 0.14)
    rk.rotation.z = -Math.PI / 2 - 0.55
    rk.castShadow = true
    h.add(rk)
  }
  k.ball(0.2, M.ivory, 0, 0.44, 0, { parent: h, scale: [1.5, 0.8, 0.7], seg: 10 })
  k.ball(0.1, M.ivory, 0.34, 0.66, 0, { parent: h, scale: [1.3, 1, 0.7], seg: 8 })
  rod(k, [0.24, 0.5, 0], [0.32, 0.64, 0], 0.06, M.ivory, h, 6)
  for (const [lx, lz] of [[-0.2, -0.1], [-0.2, 0.1], [0.2, -0.1], [0.2, 0.1]]) rod(k, [lx, 0.4, lz], [lx * 1.25, 0.06, lz * 1.3], 0.022, M.ivory, h, 5)
  k.box(0.2, 0.03, 0.2, k.mat(RED, { rough: 0.8 }), -0.02, 0.56, 0, { parent: h, cast: false })
  k.ball(0.14, k.mat(RED, { rough: 0.5 }), B.x0 + 3.6, y + 0.14, B.zf - 0.9, { parent: g, seg: 12 })
  const pyr = k.group(B.x0 + 2.9, y, B.zf - 1.3, { parent: g })
  ;['#c8a040', RED, '#3e6a8a', '#4a7a4a'].forEach((c, i) => {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.1 - i * 0.02, 0.03, 6, 14), k.mat(c, { rough: 0.6 }))
    t.rotation.x = Math.PI / 2
    t.position.y = 0.03 + i * 0.06
    t.castShadow = true
    pyr.add(t)
  })
  for (let i = 0; i < 5; i++) k.box(0.09, 0.09, 0.09, k.mat(['#c8a040', '#3e6a8a', RED, '#ece6d6', '#4a7a4a'][i], { rough: 0.7 }), B.x0 + 2.2 + (i % 3) * 0.11, y + Math.floor(i / 3) * 0.09, B.zf - 0.8 - (i % 2) * 0.05, { parent: g, ry: i * 17 })
  // низкий столик со стульчиками, весы для младенцев, горшки под окном
  k.cyl(0.42, 0.42, 0.03, M.enamel, B.x0 + 1.1, y + 0.42, B.zf - 1.6, { parent: g, seg: 18 })
  k.cyl(0.04, 0.2, 0.42, M.enamel, B.x0 + 1.1, y, B.zf - 1.6, { parent: g, seg: 8 })
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + 0.6
    k.cyl(0.12, 0.1, 0.24, M.wood, B.x0 + 1.1 + Math.cos(a) * 0.62, y, B.zf - 1.6 + Math.sin(a) * 0.5, { parent: g, seg: 10 })
  }
  const sc = k.group(B.x1 - 0.5, y, B.zb + 4.6, { parent: g })
  k.box(0.6, 0.78, 0.5, M.enamel, 0, 0, 0, { parent: sc })
  k.box(0.5, 0.08, 0.3, M.iron, 0, 0.78, 0, { parent: sc })
  k.box(0.6, 0.03, 0.34, M.enamel, 0, 0.9, 0, { parent: sc })
  for (const s of [-1, 1]) k.box(0.6, 0.06, 0.02, M.enamel, 0, 0.92, s * 0.17, { parent: sc })
  for (let i = 0; i < 4; i++) k.lathe([[0.001, 0], [0.08, 0], [0.11, 0.13], [0.12, 0.14], [0.001, 0.14]], M.enamel, B.x1 - 0.5, y, B.zb + 0.5 + i * 0.3, { parent: g })
  S.radiators.push(at4(B.x0 + 2.2, y, B.zb + 0.1, 0), at4(B.x0 + 4.9, y, B.zb + 0.1, 0))
  k.bake(g)
}

// ───────────── планерная мастерская ─────────────

export function gliderShop(k: Kit, B: Box, M: KlubMats, S: Shared): V3 {
  const g = k.group()
  const y = B.y0
  const cx = (B.x0 + B.x1) / 2
  const wz = B.zf - 2.3
  // крыло планера на козлах: два лонжерона и нервюры копиями
  const pine = k.mat('#d8c090', { rough: 0.75 })
  for (const z of [wz - 0.22, wz + 0.2]) rod(k, [cx - 2.6, y + 1.05, z], [cx + 2.6, y + 1.05, z], 0.022, pine, g, 6)
  rod(k, [cx - 2.6, y + 1.035, wz - 0.5], [cx + 2.6, y + 1.035, wz - 0.5], 0.008, pine, g, 4)
  const rib = new THREE.Shape()
  rib.moveTo(0.45, 0)
  rib.quadraticCurveTo(0.2, 0.1, -0.2, 0.085)
  rib.quadraticCurveTo(-0.5, 0.06, -0.5, 0)
  rib.quadraticCurveTo(-0.3, -0.03, 0.45, 0)
  const holeP = new THREE.Path()
  holeP.absellipse(-0.1, 0.03, 0.14, 0.03, 0, Math.PI * 2, true)
  rib.holes.push(holeP)
  const ribG = new THREE.ExtrudeGeometry(rib, { depth: 0.012, bevelEnabled: false, curveSegments: 6 }).rotateY(-Math.PI / 2).translate(0.006, 0, 0)
  inst(ribG, pine, Array.from({ length: 16 }, (_, i) => at4(cx - 2.55 + i * 0.34, y + 1.03, wz - 0.03)), k.root)
  for (const s of [-1, 1]) {
    const tr = k.group(cx + s * 1.5, y, wz, { parent: g })
    k.box(0.07, 0.06, 1.0, M.wood, 0, 0.94, 0, { parent: tr })
    for (const sz of [-1, 1]) {
      rod(k, [0, 0.94, sz * 0.4], [-0.25, 0, sz * 0.48], 0.025, M.wood, tr, 5)
      rod(k, [0, 0.94, sz * 0.4], [0.25, 0, sz * 0.48], 0.025, M.wood, tr, 5)
    }
  }
  // ферма фюзеляжа у задней стены, киль
  const fz = B.zb + 1.3
  const P = (t: number, top: boolean, side: number): V3 => [cx - 2.4 + t * 4.6, y + 0.9 + (top ? 0.34 : -0.3) * (1 - t * 0.85) + t * 0.2, fz + side * 0.22 * (1 - t * 0.9)]
  for (const top of [true, false]) for (const side of [-1, 1]) rod(k, P(0, top, side), P(1, top, side), 0.014, pine, g, 5)
  for (let i = 0; i <= 8; i++) {
    const t = i / 8
    rod(k, P(t, true, 1), P(t, false, 1), 0.009, pine, g, 4)
    rod(k, P(t, true, -1), P(t, false, -1), 0.009, pine, g, 4)
    rod(k, P(t, true, -1), P(t, true, 1), 0.009, pine, g, 4)
    if (i < 8) rod(k, P(t, true, 1), P((i + 1) / 8, false, 1), 0.006, pine, g, 4)
  }
  k.extrude([[0, 0], [0.7, 0], [0.62, 0.7], [0.3, 0.85]], 0.015, pine, cx + 1.7, y + 1.18, fz, { parent: g })
  for (const s of [-1, 1]) k.box(0.9, 0.5, 0.06, M.wood, cx + s * 1.7, y, fz, { parent: g })
  // верстак с тисками и рубанком, листы фанеры, синька на стене, винт
  const wb = k.group(B.x1 - 0.5, y, B.zb + 4.4, { parent: g })
  k.box(0.8, 0.09, 2.4, M.oak, 0, 0.82, 0, { parent: wb })
  for (const sz of [-1, 1]) for (const sx of [-1, 1]) k.box(0.09, 0.82, 0.09, M.woodD, sx * 0.3, 0, sz * 1.05, { parent: wb })
  k.box(0.16, 0.2, 0.2, M.iron, -0.3, 0.91, 0.8, { parent: wb })
  k.box(0.09, 0.09, 0.3, M.wood, 0.05, 0.91, -0.3, { parent: wb })
  k.cyl(0.08, 0.07, 0.14, M.iron, 0.15, 0.91, 0.3, { parent: wb, seg: 10 })
  for (let i = 0; i < 3; i++) k.box(1.5, 1.2, 0.012, k.mat('#c9a874', { rough: 0.8 }), B.x0 + 0.2 + i * 0.03, y, B.zb + 2.4 + i * 0.1, { parent: g, ry: 82, rx: 0 })
  k.box(1.6, 1.1, 0.03, M.woodD, cx - 0.9, y + 1.9, B.zb + 0.05, { parent: g })
  k.plane(1.5, 1.0, k.mat('#ffffff', { map: sinkaTex(), rough: 0.85 }), cx - 0.9, y + 2.45, B.zb + 0.07, { parent: g })
  const prop = k.group(cx + 1.6, y + 2.6, B.zb + 0.07, { parent: g, rz: 24 })
  for (const s of [-1, 1]) k.ball(0.5, M.wood, s * 0.5, 0, 0, { parent: prop, scale: [1, 0.16, 0.05], seg: 10 })
  k.cyl(0.06, 0.06, 0.06, M.brass, 0, 0, 0.03, { parent: prop, rx: 90, seg: 10 })
  S.radiators.push(at4(B.x0 + 3.0, y, B.zb + 0.1, 0))
  k.bake(g)
  // стружка на полу
  const curl = new THREE.TorusGeometry(0.035, 0.008, 4, 10, Math.PI * 1.6)
  inst(curl, k.mat('#e6d2a0', { rough: 0.9 }), Array.from({ length: 26 }, (_, i) => at4(cx - 2.2 + ((i * 0.618) % 1) * 4.6, y + 0.03, wz - 0.7 + ((i * 0.37) % 1) * 1.5, i * 53, 0.7 + (i % 3) * 0.25, (i * 71) % 180)), k.root, false)
  return [cx, y + 1.05, wz]
}

// ───────────── гимнастический зал ─────────────

export function gym(k: Kit, B: Box, M: KlubMats): void {
  const g = k.group()
  const y = B.y0
  // шведская стенка вдоль задней стены
  const rods: THREE.Matrix4[] = []
  for (let s = 0; s < 5; s++) {
    const x = B.x0 + 1.0 + s * 1.0
    for (const dx of [-0.48, 0.48]) k.box(0.05, 2.7, 0.1, M.oak, x + dx, y, B.zb + 0.1, { parent: g })
    for (let i = 0; i < 12; i++) rods.push(at4(x, y + 0.2 + i * 0.21, B.zb + 0.13))
  }
  // кольца, канат, шест
  const rx = B.x0 + 7.4
  for (const s of [-1, 1]) {
    rod(k, [rx + s * 0.28, B.y1, B.zb + 4.2], [rx + s * 0.28, y + 2.3, B.zb + 4.2], 0.012, M.linen, g, 4)
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.016, 6, 18), M.oak)
    r.position.set(rx + s * 0.28, y + 2.18, B.zb + 4.2)
    r.castShadow = true
    g.add(r)
  }
  rod(k, [B.x0 + 6.2, B.y1, B.zb + 2.2], [B.x0 + 6.2, y + 0.3, B.zb + 2.2], 0.03, k.mat('#b8a47a', { rough: 1 }), g, 6)
  rod(k, [B.x0 + 8.8, B.y1, B.zb + 2.2], [B.x0 + 8.8, y, B.zb + 2.2], 0.03, M.oak, g, 6)
  // брусья
  const pb = k.group(B.x0 + 4.2, y, B.zf - 2.6, { parent: g })
  for (const sz of [-1, 1]) {
    rod(k, [-1.3, 1.55, sz * 0.24], [1.3, 1.55, sz * 0.24], 0.025, M.oak, pb, 8)
    for (const sx of [-1, 1]) k.cyl(0.03, 0.035, 1.55, M.iron, sx * 0.85, 0, sz * 0.24, { parent: pb, seg: 6 })
  }
  k.box(2.2, 0.06, 0.8, M.iron, 0, 0, 0, { parent: pb })
  // конь с ручками, козёл, мостик
  const horse = (x: number, z: number, len: number, pommels: boolean) => {
    const hg = k.group(x, y, z, { parent: g })
    soft(k, len, 0.34, 0.36, 0.12, M.leather, 0, 0.95, 0, hg)
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) rod(k, [sx * len * 0.3, 0.98, sz * 0.1], [sx * (len * 0.3 + 0.16), 0, sz * 0.3], 0.03, M.oak, hg, 6)
    if (pommels)
      for (const sx of [-1, 1]) {
        const t = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.016, 5, 12, Math.PI), M.oak)
        t.position.set(sx * 0.2, 1.29, 0)
        t.rotation.y = Math.PI / 2
        t.castShadow = true
        hg.add(t)
      }
  }
  horse(B.x0 + 9.6, B.zf - 2.4, 1.6, true)
  horse(B.x0 + 11.4, B.zf - 4.6, 0.7, false)
  k.extrude([[0, 0], [1.1, 0], [1.1, 0.22]], 0.6, M.oak, B.x0 + 7.4, y, B.zf - 2.1, { parent: g })
  // маты стопкой, гири, набивные мячи, скамья
  for (let i = 0; i < 4; i++) soft(k, 1.9, 0.12, 1.1, 0.04, k.mat(i % 2 ? '#7a8490' : '#8a94a0', { rough: 1 }), B.x1 - 1.3, y + i * 0.12, B.zb + 1.0, g)
  for (let i = 0; i < 3; i++) {
    const wx = B.x0 + 0.6 + i * 0.34
    k.ball(0.11 + i * 0.012, M.iron, wx, y + 0.11 + i * 0.012, B.zf - 0.9, { parent: g, seg: 10 })
    const hd = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.016, 5, 10, Math.PI), M.iron)
    hd.position.set(wx, y + 0.2 + i * 0.024, B.zf - 0.9)
    hd.castShadow = true
    g.add(hd)
  }
  for (let i = 0; i < 3; i++) k.ball(0.16, M.leather, B.x0 + 12.0 + (i % 2) * 0.3, y + 0.16 + Math.floor(i / 2) * 0.27, B.zf - 1.0 - (i % 2) * 0.12, { parent: g, seg: 10 })
  k.box(3.2, 0.05, 0.26, M.oak, B.x0 + 2.2, y + 0.32, B.zf - 0.7, { parent: g })
  for (const s of [-1, 1]) k.box(0.05, 0.32, 0.24, M.woodD, B.x0 + 2.2 + s * 1.4, y, B.zf - 0.7, { parent: g })
  k.bake(g)
  inst(new THREE.CylinderGeometry(0.017, 0.017, 0.92, 6).rotateZ(Math.PI / 2), M.oak, rods, k.root, false)
}

// ───────────── буфет ─────────────

export function buffet(k: Kit, B: Box, M: KlubMats, S: Shared): void {
  const g = k.group()
  const y = B.y0
  const cz = B.zb + 1.5
  const cx = B.x0 + 1.85
  k.box(3.3, 1.05, 0.6, M.oak, cx, y, cz, { parent: g })
  k.box(3.4, 0.05, 0.7, k.mat('#d8d0c0', { rough: 0.3 }), cx, y + 1.05, cz, { parent: g })
  // стеклянная витрина с бутербродами, самовар с чайником, касса
  k.box(1.2, 0.34, 0.5, k.mat('#c8d6d2', { rough: 0.08, metal: 0.2, transparent: true, opacity: 0.35 }), cx - 0.8, y + 1.1, cz, { parent: g, cast: false })
  for (let i = 0; i < 6; i++) k.cyl(0.07, 0.07, 0.03, i % 2 ? M.ivory : k.mat('#c89a5a', { rough: 0.8 }), cx - 1.25 + (i % 3) * 0.36, y + 1.11 + Math.floor(i / 3) * 0.0, cz - 0.1 + Math.floor(i / 3) * 0.22, { parent: g, seg: 10, cast: false })
  k.lathe([[0.001, 0], [0.13, 0], [0.1, 0.05], [0.17, 0.12], [0.19, 0.36], [0.13, 0.5], [0.07, 0.54], [0.05, 0.66], [0.001, 0.66]], M.brass, cx + 0.5, y + 1.1, cz, { parent: g })
  k.ball(0.08, M.enamel, cx + 0.5, y + 1.84, cz, { parent: g, seg: 10 })
  for (const s of [-1, 1]) k.box(0.05, 0.03, 0.03, M.woodD, cx + 0.5 + s * 0.22, y + 1.42, cz, { parent: g, cast: false })
  k.box(0.34, 0.26, 0.32, M.iron, cx + 1.25, y + 1.1, cz, { parent: g })
  k.box(0.3, 0.12, 0.02, M.brass, cx + 1.25, y + 1.36, cz - 0.14, { parent: g, cast: false })
  // полки с бутылками
  const bx = k.group(cx, y, B.zb + 0.2, { parent: g })
  k.box(3.3, 2.5, 0.3, M.woodD, 0, 0, 0, { parent: bx })
  for (let r = 0; r < 3; r++) k.box(3.2, 0.04, 0.24, M.oak, 0, 1.25 + r * 0.42, 0.06, { parent: bx })
  const bot: THREE.Matrix4[] = []
  for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) bot.push(at4(cx - 1.45 + i * 0.26, y + 1.29 + r * 0.42, B.zb + 0.32, 0, [1, 0.85 + ((i + r) % 3) * 0.12, 1]))
  // столики под белыми скатертями
  for (const [x, z] of [[B.x0 + 1.2, B.zf - 1.7], [B.x0 + 3.4, B.zf - 2.6]]) {
    k.cyl(0.05, 0.08, 0.7, M.woodD, x, y, z, { parent: g, seg: 8 })
    k.cyl(0.46, 0.46, 0.03, M.wood, x, y + 0.7, z, { parent: g, seg: 18 })
    k.cyl(0.5, 0.56, 0.24, M.white, x, y + 0.5, z, { parent: g, seg: 18, cast: false })
    k.cyl(0.5, 0.5, 0.012, M.white, x, y + 0.735, z, { parent: g, seg: 18, cast: false })
    k.cyl(0.04, 0.03, 0.1, M.crystal, x + 0.1, y + 0.75, z - 0.05, { parent: g, seg: 8, cast: false })
    S.chairs.push(at4(x - 0.72, y, z, 90), at4(x + 0.72, y, z, -90))
  }
  palm(k, g, M, B.x1 - 0.7, y, B.zf - 0.8)
  S.radiators.push(at4(B.x0 + 0.09, y, B.zf - 3.6, 90))
  k.bake(g)
  inst(new THREE.LatheGeometry([[0.001, 0], [0.04, 0], [0.04, 0.17], [0.015, 0.24], [0.015, 0.3], [0.001, 0.3]].map(([r, h]) => new THREE.Vector2(r, h)), 8), k.mat('#3a4a2e', { rough: 0.2 }), bot, k.root, false)
}

// ───────────── коридор ─────────────

export function corridor(k: Kit, B: Box, M: KlubMats): void {
  const g = k.group()
  const y = B.y0
  // красная дорожка, скамья, огнетушитель в торце
  k.box(B.x1 - B.x0 - 0.5, 0.012, 0.95, k.mat('#a8281c', { rough: 0.95 }), (B.x0 + B.x1) / 2, y + 0.002, (B.zb + B.zf) / 2, { parent: g, cast: false })
  for (const s of [-1, 1]) k.box(B.x1 - B.x0 - 0.5, 0.013, 0.05, k.mat('#c9a24a', { rough: 0.8 }), (B.x0 + B.x1) / 2, y + 0.002, (B.zb + B.zf) / 2 + s * 0.4, { parent: g, cast: false })
  k.cyl(0.07, 0.07, 0.42, k.mat(RED, { rough: 0.4 }), B.x1 - 0.12, y + 1.0, B.zb + 0.7, { parent: g, seg: 10 })
  k.cyl(0.0, 0.07, 0.1, k.mat(RED, { rough: 0.4 }), B.x1 - 0.12, y + 1.42, B.zb + 0.7, { parent: g, seg: 10 })
  for (const x of [B.x0 + 3.2, B.x0 + 9.2]) {
    rod(k, [x, B.y1, (B.zb + B.zf) / 2], [x, B.y1 - 0.5, (B.zb + B.zf) / 2], 0.01, M.brass, g, 4)
    k.ball(0.16, k.mat('#f2ead2', { rough: 0.3, emissive: '#3a3020' }), x, B.y1 - 0.64, (B.zb + B.zf) / 2, { parent: g, cast: false })
  }
  k.bake(g)
}
