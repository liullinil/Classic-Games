// Селение Сиони у Крестового перевала — в объёме (глава XXXIX «Землетрясение»).
// «— Как вы думаете, предводитель, — спросил Остап, когда концессионеры подходили к селению Сиони, — чем можно
// заработать в этой чахлой местности, находящейся на двухверстной высоте?»; «здесь, на горных спиралях и карнизах,
// просить было не у кого»; «к каждому проходившему мимо селения автобусу или легковому автомобилю подбегали дети
// и исполняли перед движущейся аудиторией несколько па наурской лезгинки; после этого дети бежали за машиной, крича:
// — Давай денги! Денги давай!»; «Пассажиры швыряли пятаки и возносились к Крестовому перевалу»; «Остап собрал
// в дорожной пыли тридцать копеек. Но тут сионские дети осыпали конкурентов каменным градом»; «направились в ближний
// аул, где истратили заработанные деньги на сыр и чуреки»; «Ночевали они в горских саклях».
//
// Зритель смотрит из +Z в −Z. Два участка вдоль X:
//   A. Сиони (x ≈ 0): шоссе вдоль X; за ним, на голом склоне, — каменные сакли с плоскими земляными крышами, древняя
//      церковь из серого камня, сторожевая башня; спереди — белые столбики над обрывом к Тереку. Правее шоссе уходит
//      петлями-«спиралями» вверх, к Крестовому перевалу. Позади — снежный Казбек. Машины: легковой автомобиль
//      (едет к перевалу, слева направо) и открытый автобус «из Тифлиса во Владикавказ» (под гору, справа налево).
//   B. Ближний аул (x ≈ 120): площадка между саклями, лавочка горянки — сыр кругами и чуреки; одна сакля в разрезе:
//      очаг с огнём, войлоки, старик-хозяин — там ночуют концессионеры.
//
// Время: day (селение, аул) · night (сакля) · evening.
// Флаги:
//   pair = walk (подходят к селению) | watch (смотрят на детей) | ippdance (Киса пляшет перед автомобилем, Остап
//          наблюдает) | ostapdance (Остап скачет перед автобусом) | collect (Остап собирает пятаки) | flee (бегут от
//          камней) | aul (B: у лавочки с сыром) | saklya (B, ночь: спят в сакле)
//   kids = wait (у дороги) | dance (лезгинка перед машиной) | run (бегут за машиной) | stones (бросают камни)
//   car  = pass — легковой автомобиль проезжает и уходит петлями к перевалу; bus = pass — автобус проезжает под гору
//   coins = 1 — пятаки в дорожной пыли
// Эффекты: stones — «каменный град».
// Виды: A — wide, road, peaks, kids, dance, chase, pass, ippdance, ostapdance, bus, coins, stones, flee ·
//   B — aul, cheese, saklya, inside; говорящие ostap, ipp, sionkids — за куклой (liveViews).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, speckle, stains } from '../../../src/stage3d/textures'
import { AUL_OLD, AUL_WOMAN, DRIVER, EXCURS, IPP_BEGGAR_HAT, KURORT_M, KURORT_W, OSTAP_DUSTY, SIONI_KIDS, TOURISTS } from './cast/ch39'
import { CHAR_SEAT, charabanc, rollCharabanc, shakeCharabanc } from './parts/charabanc'
import { cloud, fbm, ridge, ridgeGlow, ridgeTex, rockTex, terrain, torrent, type Torrent } from './parts/caucasus'
import { CAR_SEAT, motorcar, rollMotorcar } from './parts/motorcar'
import { rod } from './parts/shapes'
import { boulder, lieGroup, slopeTex, wrapStains } from './parts/summer'
import { Cue, clamp, smooth } from './parts/town'

const D2R = Math.PI / 180

// ───────────── участки ─────────────

const XA = 0
const XB = 120
/** Шоссе A: вдоль X, ширина 5,2; ближний край — обрыв (белые столбики). */
const ROAD_HALF = 2.6
const POSTS_Z = 2.85
/** Полосы: автомобиль идёт к перевалу по дальней, автобус под гору — по ближней. */
const CAR_Z = -1.1
const BUS_Z = 1.0
/** Где пляшут дети и концессионеры (у ближнего края шоссе). */
const STAGE_X = -1
/** Петли шоссе к перевалу — уступы, поднимающиеся наискось по склону справа: [xa, za, xb, zb] (y — по склону). */
const LOOPS: [number, number, number, number][] = [
  [36, -6.0, 74, -11.0],
  [76, -13.0, 38, -18.0],
  [36, -20.0, 74, -25.0],
  [76, -27.0, 38, -32.0],
]
/** Склон под петлями: ровно поднимается от шоссе (без шума — уступы лежат на нём). */
const passY = (z: number) => Math.max(0, (-z - 3) * 0.56)
/** Склон за селением: от шоссе вверх и полого — чтобы из-за него были видны горы. */
const slopeA = (x: number, z: number) => {
  if (z > -3.2) return 0
  const d = -z - 3.2
  return 9 * (1 - Math.exp(-d / 22)) + (fbm(x / 11, z / 11, 3) - 0.5) * 1.6 * Math.min(1, d / 6)
}
/** Склон под петлями к перевалу (справа), плавно сходящий на нет к селению. */
const slopeP = (x: number, z: number) => (z > -3 ? 0 : passY(z) + (fbm(x / 9, z / 9, 7) - 0.5) * 0.5 * Math.min(1, (-z - 3) / 3))
/** Земля участка A за шоссе и под ним. */
const groundA = (x: number, z: number) => (z > -ROAD_HALF ? -0.03 : Math.max(slopeA(x, z), slopeP(x, z) * smooth(24, 34, x)))
/** Аул B: ровная площадка, позади — склон. */
const slopeB = (x: number, z: number) => (z < -9 ? Math.pow((-z - 9) * 0.3, 1.15) + (fbm(x / 9, z / 9, 5) - 0.5) * 1.2 : 0)
/** Лавочка с сыром и сакля в разрезе (B). */
const STALL: [number, number] = [XB - 3, -4.6]
const SAK = { x0: XB + 3.5, x1: XB + 10.5, z0: -8.2, z1: -2.6, h: 2.6 }
const HEARTH: [number, number] = [SAK.x0 + 1.4, SAK.z0 + 1.6]

/** Казбек — снежный задник: высокая вершина посредине. */
const KAZBEK = { x: 30, z: -470, w: 1400, d: 240, h: 120, y: 6, peaks: 8, seed: 39, tile: 110, tops: [[-0.02, 0.62, 0.04], [0.12, 0.25, 0.05], [-0.18, 0.2, 0.05]] as [number, number, number][] }

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
/** Лезгинка: рука в сторону на уровне плеча, другая — согнута перед грудью. */
const SIDE: Arm = [12, 84, 8, 0]
const CHEST: Arm = [70, -24, 96, -40]
const THROW: Arm = [150, 10, 20, 0]

// ───────────── фактуры ─────────────

/** Сухое шоссе высокогорья: пыль, щебень, колеи. */
function dustTex(): THREE.CanvasTexture {
  return canvasTex('sioni-dust', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a89c84'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 26, 0.2, 0.4)
    for (const y of [0.28, 0.72]) {
      ctx.fillStyle = 'rgba(90,80,64,0.18)'
      ctx.fillRect(0, h * y - 16, w, 32)
    }
    for (let i = 0; i < 5000; i++) {
      const v = 0.8 + rnd() * 0.35
      ctx.fillStyle = `rgba(${Math.round(170 * v)},${Math.round(160 * v)},${Math.round(140 * v)},0.6)`
      ctx.fillRect(rnd() * w, rnd() * h, 1.5 + rnd() * 2.5, 1.5 + rnd() * 2.5)
    }
    speckle(ctx, w, h, rnd, 2400, 0.1)
  })
}

/** Чахлая высокогорная трава: выгоревшие клочья, щебень, серые осыпи — бесшовно. */
function poorTex(key: string): THREE.CanvasTexture {
  return canvasTex(`sioni-poor:${key}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a7656'
    ctx.fillRect(0, 0, w, h)
    wrapStains(ctx, w, h, rnd, 36, 0.2, 0.32, '58,54,36', '170,160,128')
    // мелкий щебень — точками
    for (let i = 0; i < 2600; i++) {
      const v = 120 + rnd() * 70
      ctx.fillStyle = `rgba(${v},${v - 6},${v - 20},${0.35 + rnd() * 0.3})`
      ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2.2, 1 + rnd() * 1.6)
    }
    // клочья травы — три тона
    for (let i = 0; i < 5200; i++) {
      const tone = rnd()
      ctx.strokeStyle = tone < 0.4 ? 'rgba(86,92,52,0.55)' : tone < 0.8 ? 'rgba(120,116,72,0.5)' : 'rgba(64,66,40,0.6)'
      const x = rnd() * w
      const y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 3, y - 2 - rnd() * 5)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 3000, 0.09)
  })
}

// ───────────── сакля ─────────────

interface SakOpt {
  /** Второй ярус с деревянной галерейкой. */
  gallery?: boolean
  ry?: number
  /** Освещённое окошко ночью. */
  lit?: THREE.Mesh[]
}

/**
 * Горская сакля: стены из плитняка, плоская земляная крыша на балках (концы балок торчат), низкая тёмная дверь,
 * маленькие окошки. x, z — середина фасада; фасад смотрит в +Z.
 */
function saklya(k: Kit, M: { stone: THREE.Material; roof: THREE.Material; beam: THREE.Material; dark: THREE.Material; wood: THREE.Material }, parent: THREE.Object3D, x: number, y: number, z: number, w: number, d: number, h: number, o: SakOpt = {}): void {
  const g = k.group(x, y, z, { parent, ry: o.ry ?? 0 })
  k.box(w, h + 0.6, d, M.stone, 0, -0.6, -d / 2, { parent: g })
  k.box(w + 0.5, 0.32, d + 0.5, M.roof, 0, h, -d / 2, { parent: g })
  for (let bx = -w / 2 + 0.3; bx < w / 2; bx += 0.7) k.cyl(0.07, 0.07, 0.4, M.beam, bx, h - 0.12, -0.1, { parent: g, rx: 90, seg: 6, cast: false })
  k.box(0.8, 1.6, 0.06, M.dark, -w * 0.18, 0, 0.02, { parent: g, cast: false })
  k.box(0.42, 0.36, 0.06, M.dark, w * 0.24, 1.0, 0.02, { parent: g, cast: false })
  if (o.lit) o.lit.push(k.plane(0.36, 0.3, M.dark, x + Math.cos((o.ry ?? 0) * D2R) * w * 0.24, y + 1.18, z + 0.06 - Math.sin((o.ry ?? 0) * D2R) * w * 0.24))
  if (o.gallery) {
    // второй ярус, отступивший назад, и деревянная галерейка на столбиках
    k.box(w * 0.7, 2.2, d * 0.6, M.stone, -w * 0.12, h + 0.32, -d * 0.6, { parent: g })
    k.box(w * 0.7 + 0.5, 0.28, d * 0.6 + 0.4, M.roof, -w * 0.12, h + 2.52, -d * 0.6, { parent: g })
    k.box(w * 0.7, 0.08, 1.2, M.wood, -w * 0.12, h + 0.32, -d * 0.3 + 0.5, { parent: g })
    for (let i = 0; i < 4; i++) k.box(0.08, 0.9, 0.08, M.wood, -w * 0.12 - w * 0.33 + i * w * 0.22, h + 0.4, -d * 0.3 + 1.05, { parent: g, cast: false })
    k.box(w * 0.7, 0.06, 0.06, M.wood, -w * 0.12, h + 1.26, -d * 0.3 + 1.05, { parent: g, cast: false })
  }
}

// ───────────── A. селение ─────────────

interface Village {
  terek: Torrent
  coins: THREE.Group
  stones: THREE.Mesh[]
  lit: THREE.Mesh[]
}

function village(k: Kit): Village {
  const g = k.group()
  const poor = k.texN(poorTex('a'), 1, 1, { rough: 1 })
  const slope = k.texN(slopeTex('sioni', '#74724e'), 1, 1, { rough: 1 })
  // склон за шоссе (селение) и склон под петлями к перевалу — одной сеткой; под шоссе — чуть ниже его
  terrain(k, { x0: XA - 80, x1: XA + 110, z0: -95, z1: ROAD_HALF, step: 3, tile: 14, h: groundA, mat: poor, parent: g })
  // обрыв к Тереку перед шоссе и луг на дне долины
  terrain(k, {
    x0: XA - 80,
    x1: XA + 110,
    z0: ROAD_HALF,
    z1: 70,
    step: 3,
    tile: 10,
    h: (x, z) => {
      const t = clamp((z - 3.4) / 16, 0, 1)
      return -0.03 - Math.pow(t, 0.8) * 16 + (z > 40 ? (z - 40) * 0.5 : 0) + (fbm(x / 10, z / 10, 9) - 0.5) * 1.4 * t
    },
    mat: slope,
    parent: g,
  })
  // шоссе: пыльное, со щебнем — до поворота к петлям
  const dust = k.texN(dustTex(), 114 / 5, 1, { rough: 0.95 })
  k.plane(114, ROAD_HALF * 2, dust, XA - 23, 0.012, 0, { rx: -90, receive: true, parent: g })
  // белые столбики над обрывом
  const post = k.mat('#e8e2d2', { rough: 0.8 })
  for (let x = XA - 78; x <= XA + 32; x += 3.2) k.box(0.24, 0.62, 0.24, post, x, 0, POSTS_Z, { parent: g, cast: false })
  // петли шоссе к перевалу: уступы, врезанные в склон, с белыми столбиками по краю
  const shelf = k.texN(dustTex(), 7, 1, { rough: 0.95 })
  const leg = (xa: number, ya: number, za: number, xb: number, yb: number, zb: number, wid: number, posts: boolean) => {
    const dx = xb - xa
    const dz = zb - za
    const flat = Math.hypot(dx, dz)
    const len = Math.hypot(flat, yb - ya)
    const yaw = Math.atan2(-dz, dx)
    const sh = k.box(len, 1.4, wid, shelf, (xa + xb) / 2, (ya + yb) / 2 + 0.04 - 1.4, (za + zb) / 2, { parent: g, cast: false })
    sh.rotation.set(0, yaw, Math.atan2(yb - ya, flat))
    if (!posts) return
    // столбики — по внешнему (ближнему к зрителю) краю
    const nx = Math.sin(yaw) * (wid / 2 - 0.1)
    const nz = Math.cos(yaw) * (wid / 2 - 0.1)
    for (let t = 0.04; t < 1; t += 0.08) k.box(0.2, 0.5, 0.2, post, xa + dx * t + nx, ya + (yb - ya) * t + 0.04, za + dz * t + nz, { parent: g, cast: false })
  }
  LOOPS.forEach(([xa, za, xb, zb]) => leg(xa, passY(za) + 0.15, za, xb, passY(zb) + 0.15, zb, 3.6, true))
  // повороты: с шоссе на первую петлю и шпильки между петлями
  leg(27, 0, -1.4, LOOPS[0][0] + 0.5, passY(LOOPS[0][1]) + 0.15, LOOPS[0][1], 4.2, false)
  for (let i = 0; i < LOOPS.length - 1; i++) {
    const [, , xb, zb] = LOOPS[i]
    const [xa2, za2] = LOOPS[i + 1]
    leg(xb, passY(zb) + 0.15, zb, xa2, passY(za2) + 0.15, za2, 4.2, false)
  }
  k.bake(g)

  // селение: сакли, церковь, башня
  const M = {
    stone: k.tex(rockTex('sioni-wall', '#8a8274'), [1.6, 1.6], { rough: 0.95 }),
    roof: k.mat('#6a604c', { rough: 1 }),
    beam: k.mat('#3a2c20', { rough: 0.9 }),
    dark: k.mat('#1e1a16', { rough: 0.9 }),
    wood: k.mat('#5a4430', { rough: 0.85 }),
  }
  const vg = k.group()
  const lit: THREE.Mesh[] = []
  for (const [x, z, w, d, h, gal, ry] of [
    [-22, -9, 7, 5, 2.8, 1, 4],
    [-12, -10.5, 6, 5, 2.6, 0, -3],
    [-3.5, -12, 6.5, 5, 2.9, 1, 2],
    [6, -10, 5.5, 4.5, 2.6, 0, -6],
    [15, -12.5, 7, 5, 2.8, 1, 3],
    [-30, -15, 6, 5, 2.6, 0, 8],
    [-17, -19, 6, 5, 2.7, 0, -4],
    [3, -20, 6, 5, 2.6, 0, 5],
    [22, -21, 6, 5, 2.7, 1, -2],
  ] as const)
    saklya(k, M, vg, x, slopeA(x, z) - 0.1, z, w, d, h, { gallery: !!gal, ry, lit })
  k.bake(vg)
  // древняя сионская церковь из серого камня: длинный неф под каменной двускатной кровлей, апсида, звонница
  {
    const cx = XA - 34
    const cz = -26
    const cy = slopeA(cx, cz) - 0.3
    const c = k.group(cx, cy, cz, { ry: 12 })
    const tuff = k.tex(rockTex('sioni-church', '#a8a090'), [1.4, 1.4], { rough: 0.9 })
    const slab = k.mat('#6e6a62', { rough: 0.9 })
    k.box(6.2, 6.4, 14, tuff, 0, -1, 0, { parent: c })
    // двускатная каменная кровля: конёк на 7 м, свесы над стенами; щипцы — треугольниками
    for (const s of [-1, 1]) {
      const r = k.box(3.95, 0.25, 14.6, slab, s * 1.7, 6.0, 0, { parent: c })
      r.rotation.z = -s * 26.6 * D2R
    }
    for (const zf of [7.0, -6.7]) k.extrude([[-3.1, 0], [3.1, 0], [0, 1.6]], 0.3, tuff, 0, 5.4, zf, { parent: c })
    k.cyl(2.6, 2.6, 5.2, tuff, 0, -1, -7, { parent: c, seg: 14 })
    k.cyl(0.1, 2.8, 1.2, slab, 0, 4.2, -7, { parent: c, seg: 14 })
    // звонница над западным фасадом
    k.box(1.8, 2.0, 1.2, tuff, 0, 6.2, 6.4, { parent: c })
    k.box(0.7, 1.0, 1.3, M.dark, 0, 6.6, 6.4, { parent: c, cast: false })
    k.box(2.2, 0.2, 1.6, slab, 0, 8.2, 6.4, { parent: c })
    k.box(1.2, 2.4, 0.06, M.dark, 0, -0.6, 7.02, { parent: c, cast: false })
    for (const dz of [-3.6, 0, 3.6]) k.box(0.06, 1.1, 0.3, M.dark, 3.11, 2.6, dz, { parent: c, cast: false })
    k.bake(c)
  }
  // сторожевая башня
  {
    const tx = XA + 9
    const tz = -32
    const t = k.group(tx, slopeA(tx, tz) - 0.5, tz)
    const st = k.tex(rockTex('sioni-tower', '#7e766a'), [1.5, 1.5], { rough: 0.95 })
    k.box(4.2, 14, 4.2, st, 0, 0, 0, { parent: t })
    const cap = new THREE.Mesh(new THREE.ConeGeometry(3.4, 3.4, 4), k.mat('#5a564e', { rough: 0.9 }))
    cap.position.y = 15.7
    cap.rotation.y = Math.PI / 4
    cap.castShadow = true
    t.add(cap)
    for (const y of [6, 9, 11.6]) k.box(0.3, 0.6, 0.06, M.dark, 0, y, 2.12, { parent: t, cast: false })
    k.bake(t)
  }
  // камни и валуны по склону
  const rock = k.mat('#7a7468', { rough: 0.95 })
  for (const [x, z, r, s] of [[-8, -5.4, 0.7, 1], [11, -6, 0.9, 2], [26, -7, 0.6, 3], [-26, -6, 0.8, 4], [-40, -8, 1.2, 5], [30, -14, 1.0, 6]] as const)
    boulder(k, rock, x, slopeA(x, z) + 0.15, z, r, { seed: s, scale: [1.4, 0.7, 1] })
  // Терек на дне долины
  const terek = torrent(k, { x: XA + 10, z: 30, len: 190, wid: 9, y: -15.6, dir: -1, speed: 3.4 })
  // пятаки в дорожной пыли
  const coins = k.group(STAGE_X + 0.6, 0.02, 0.9)
  const copper = k.mat('#b87a48', { rough: 0.35, metal: 0.8 })
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4
    const r = 0.12 + (i % 4) * 0.14
    k.cyl(0.016, 0.016, 0.005, copper, Math.cos(a) * r, 0, Math.sin(a) * r * 0.8, { parent: coins, seg: 10, cast: false, rz: (i % 3) * 3 })
  }
  // камни «каменного града»
  const stoneM = k.mat('#8a8478', { rough: 0.9 })
  const stones: THREE.Mesh[] = []
  for (let i = 0; i < 14; i++) {
    const s = k.ball(0.05 + (i % 3) * 0.02, stoneM, 0, -20, 0, { seg: 6, scale: [1.2, 0.9, 1] })
    stones.push(s)
  }
  return { terek, coins, stones, lit }
}

// ───────────── B. ближний аул ─────────────

interface Aul {
  fire: THREE.PointLight
  flame: THREE.Mesh
  smoke: THREE.Sprite[]
}

function aul(k: Kit, lit: THREE.Mesh[]): Aul {
  const g = k.group()
  terrain(k, { x0: XB - 40, x1: XB + 40, z0: -60, z1: 20, step: 3, tile: 12, h: slopeB, mat: k.texN(poorTex('b'), 1, 1, { rough: 1 }), parent: g })
  k.plane(30, 12, k.texN(dustTex(), 6, 2.4, { rough: 0.95 }), XB, 0.01, -2.5, { rx: -90, receive: true, parent: g })
  k.bake(g)
  const M = {
    stone: k.tex(rockTex('aul-wall', '#86806e'), [1.6, 1.6], { rough: 0.95 }),
    roof: k.mat('#66604a', { rough: 1 }),
    beam: k.mat('#3a2c20', { rough: 0.9 }),
    dark: k.mat('#1e1a16', { rough: 0.9 }),
    wood: k.mat('#5a4430', { rough: 0.85 }),
  }
  const vg = k.group()
  for (const [x, z, w, d, h, gal, ry] of [
    [XB - 12, -9.5, 7, 5, 2.7, 1, 6],
    [XB - 3, -11, 6, 5, 2.6, 0, -2],
    [XB - 20, -14, 6, 5, 2.6, 0, 10],
    [XB + 6, -16, 6.5, 5, 2.7, 1, -4],
    [XB + 16, -12, 6, 5, 2.6, 0, -10],
  ] as const)
    saklya(k, M, vg, x, slopeB(x, z) - 0.1, z, w, d, h, { gallery: !!gal, ry, lit })
  k.bake(vg)
  // лавочка горянки: низкий дощатый стол, круги сыра, чуреки — лодочкой и кругами, кувшин
  const st = k.group(STALL[0], 0, STALL[1])
  const wood = k.tex(planks('#7a6048', { dir: 'h', n: 5, worn: 0.6, key: 'aul-stall' }), [1, 1], { rough: 0.85 })
  k.box(1.8, 0.06, 0.8, wood, 0, 0.74, 0, { parent: st })
  for (const [dx, dz] of [[-0.8, -0.32], [0.8, -0.32], [-0.8, 0.32], [0.8, 0.32]]) k.box(0.07, 0.74, 0.07, wood, dx, 0, dz, { parent: st })
  const cheese = k.mat('#ece4c8', { rough: 0.7 })
  for (const [dx, dz, r] of [[-0.55, -0.1, 0.17], [-0.2, 0.05, 0.15], [-0.4, 0.2, 0.12]] as const) k.cyl(r, r, 0.09, cheese, dx, 0.8, dz, { parent: st, seg: 16 })
  const bread = k.mat('#c08a4e', { rough: 0.8 })
  // чуреки-лодочки и круглые лепёшки
  for (const [dx, dz, rot] of [[0.25, -0.12, 20], [0.55, 0.02, -10], [0.38, 0.22, 40]] as const) k.ball(0.14, bread, dx, 0.82, dz, { parent: st, scale: [1.8, 0.35, 0.7], seg: 12, ry: rot })
  k.cyl(0.18, 0.18, 0.04, bread, 0.7, 0.8, -0.24, { parent: st, seg: 16 })
  k.lathe([[0.02, 0], [0.12, 0.03], [0.14, 0.18], [0.06, 0.32], [0.07, 0.38]], k.mat('#9a5a3a', { rough: 0.8 }), -0.78, 0.8, 0.22, { parent: st })
  k.bake(st)
  // сакля в разрезе: задняя и боковые стены, плоская крыша на балках, очаг, войлоки
  const { x0, x1, z0, z1, h } = SAK
  const sk = k.group()
  const floor = k.mat('#5a4e3e', { rough: 1 })
  k.box(x1 - x0, 0.1, z1 - z0, floor, (x0 + x1) / 2, -0.06, (z0 + z1) / 2, { parent: sk })
  k.box(x1 - x0 + 0.6, h + 0.3, 0.4, M.stone, (x0 + x1) / 2, -0.1, z0 - 0.2, { parent: sk })
  for (const x of [x0 - 0.2, x1 + 0.2]) k.box(0.4, h + 0.3, z1 - z0, M.stone, x, -0.1, (z0 + z1) / 2, { parent: sk })
  // крыша — в разрезе: над задней половиной, балки торчат вперёд
  k.box(x1 - x0 + 1.0, 0.3, (z1 - z0) * 0.55, M.roof, (x0 + x1) / 2, h + 0.2, z0 + (z1 - z0) * 0.27 - 0.2, { parent: sk })
  for (let x = x0 + 0.6; x < x1; x += 1.1) k.box(0.16, 0.18, z1 - z0 + 0.2, M.beam, x, h + 0.02, (z0 + z1) / 2, { parent: sk })
  // столб посредине — на нём держится балка
  k.cyl(0.12, 0.14, h, M.wood, x0 + 3.0, 0, z0 + 0.9, { parent: sk, seg: 8 })
  // очаг: каменное кольцо на полу, котёл на цепи
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    k.ball(0.13, M.stone, HEARTH[0] + Math.cos(a) * 0.42, 0.06, HEARTH[1] + Math.sin(a) * 0.42, { parent: sk, scale: [1, 0.7, 1], seg: 6 })
  }
  k.cyl(0.26, 0.2, 0.3, k.mat('#1e1a18', { rough: 0.5, metal: 0.4 }), HEARTH[0], 0.42, HEARTH[1], { parent: sk, seg: 12 })
  rod(k, [HEARTH[0], h, HEARTH[1]], [HEARTH[0], 0.72, HEARTH[1]], 0.012, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), sk, 4)
  // войлоки на полу, бурка на стене, кувшины на полке
  const felt = k.mat('#8a6a4a', { rough: 1 })
  const felt2 = k.mat('#6a4a3a', { rough: 1 })
  k.box(2.2, 0.06, 1.1, felt, x1 - 2.0, 0, z0 + 1.0, { parent: sk })
  k.box(2.2, 0.06, 1.1, felt2, x1 - 2.0, 0, z0 + 2.3, { parent: sk })
  k.box(1.2, 1.3, 0.08, k.mat('#1e1a18', { rough: 1 }), x1 - 1.0, 1.0, z0 + 0.05, { parent: sk })
  k.box(1.8, 0.06, 0.3, M.wood, x0 + 3.2, 1.5, z0 + 0.18, { parent: sk })
  for (const dx of [-0.6, -0.2, 0.3]) k.lathe([[0.02, 0], [0.1, 0.03], [0.11, 0.15], [0.05, 0.26], [0.06, 0.3]], k.mat('#9a5a3a', { rough: 0.8 }), x0 + 3.2 + dx, 1.56, z0 + 0.18, { parent: sk })
  k.bake(sk)
  const flame = k.ball(0.16, k.glow('#ffb24a', 0.9), HEARTH[0], 0.2, HEARTH[1], { scale: [1.2, 1.5, 0.9], seg: 10, cast: false })
  const fire = new THREE.PointLight(new THREE.Color('#ff9a40'), 0, 9, 1.5)
  fire.position.set(HEARTH[0] + 0.2, 0.8, HEARTH[1] + 0.6)
  k.root.add(fire)
  // дым из дыры в крыше
  const smoke: THREE.Sprite[] = []
  for (let i = 0; i < 5; i++) smoke.push(k.puff('#b8b0a4', 1.2, HEARTH[0], h + 0.8 + i * 0.8, HEARTH[1], 0.3))
  return { fire, flame, smoke }
}

// ───────────── машины и люди ─────────────

interface Vehicles {
  car: ReturnType<typeof motorcar>
  bus: ReturnType<typeof charabanc>
}

/** Путь автомобиля: по шоссе вправо, поворот, петлями вверх к перевалу. */
function carPath(): V3[] {
  const p: V3[] = [
    [-60, 0, CAR_Z],
    [26, 0, CAR_Z],
    [30, 0.25, -2.6],
  ]
  for (const [xa, za, xb, zb] of LOOPS) p.push([xa, passY(za) + 0.19, za], [xb, passY(zb) + 0.19, zb])
  return p
}

function people(k: Kit, views: Record<string, View3D>, V: Village, A: Aul): Vehicles {
  let clock = 0
  k.anim((t) => (clock = t))
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const ostap = doll(k, OSTAP_DUSTY, XA, 0, STAND)
  const ipp = doll(k, IPP_BEGGAR_HAT, XA, 0, STAND)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  const kids = SIONI_KIDS.map((L, i) => doll(k, L, STAGE_X - 2 + i, 2, STAND))
  for (const d of kids) k.talker('sionkids', d)
  const woman = doll(k, AUL_WOMAN, STALL[0], STALL[1] - 0.8, STAND)
  const old = doll(k, AUL_OLD, HEARTH[0] + 0.9, HEARTH[1] + 0.7, STAND)

  // легковой автомобиль: шофёр и двое пассажиров
  const car = motorcar(k, { x: -60, z: CAR_Z, color: '#3a3a34' })
  const seatIn = (d: Doll, parent: THREE.Object3D, p: V3, seat: number, more: Pose = {}) => {
    parent.add(d.root)
    at(d, p[0], p[2], 90, SITP(seat, more))
  }
  const carFolk: Doll[] = []
  {
    const looks: DollLook[] = [DRIVER, EXCURS[2], EXCURS[3]]
    looks.forEach((L, i) => {
      const d = doll(k, L, 0, 0, STAND)
      seatIn(d, car.body, car.seats[i === 0 ? 0 : i + 1], CAR_SEAT, i === 0 ? { armL: [60, -6, 50, -20], armR: [60, 6, 50, 20] } : { head: [i === 1 ? -50 : 50, 0, 0] })
      carFolk.push(d)
    })
  }
  // автобус из Тифлиса во Владикавказ: шофёр и пассажиры
  const bus = charabanc(k, { x: 60, z: BUS_Z, ry: 180, board: 'ТИФЛИС — ВЛАДИКАВКАЗ' })
  const busFolk: Doll[] = []
  {
    const looks: [DollLook, number, number][] = [
      [DRIVER, 4, 0],
      [KURORT_M[1], 3, 2],
      [KURORT_W[0], 2, 2],
      [TOURISTS[2], 2, 0],
      [KURORT_W[2], 1, 2],
      [EXCURS[0], 0, 1],
    ]
    for (const [L, row, place] of looks) {
      const d = doll(k, L, 0, 0, STAND)
      const [sx, , sz] = bus.seats[row][place]
      seatIn(d, bus.body, [sx, 0, sz], CHAR_SEAT, row === 4 ? { armL: [60, -6, 50, -20], armR: [60, 6, 50, 20] } : { head: [place === 2 ? 60 : 20, -4, 0] })
      busFolk.push(d)
    }
  }
  // летящие пятаки (из машины — на дорогу)
  const copper = k.mat('#b87a48', { rough: 0.35, metal: 0.8 })
  const flying: THREE.Mesh[] = []
  for (let i = 0; i < 4; i++) flying.push(k.cyl(0.02, 0.02, 0.006, copper, 0, -20, 0, { seg: 10, cast: false }))
  const beds = [lieGroup(k, SAK.x1 - 2.0, 0.1, SAK.z0 + 1.0, -90), lieGroup(k, SAK.x1 - 2.0, 0.1, SAK.z0 + 2.3, -90)]

  // ── состояние ──
  const cueP = new Cue()
  const cueK = new Cue()
  let pairSt = '-'
  let kidsSt = '-'
  let carOn = false
  let carS = 0
  let busOn = false
  let busS = 0
  let flyT = -1
  let flyFrom: V3 = [0, 0, 0]
  const path = carPath()
  const segLen: number[] = []
  for (let i = 1; i < path.length; i++) segLen.push(Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1], path[i][2] - path[i - 1][2]))
  const pathTotal = segLen.reduce((a, b) => a + b, 0)
  /** Точка и направление на пути автомобиля по пройденному расстоянию. */
  const pathAt = (s: number): { p: V3; dir: V3 } => {
    let left = clamp(s, 0, pathTotal - 0.001)
    for (let i = 0; i < segLen.length; i++) {
      if (left <= segLen[i]) {
        const a = path[i]
        const b = path[i + 1]
        const t = left / segLen[i]
        return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], dir: [(b[0] - a[0]) / segLen[i], (b[1] - a[1]) / segLen[i], (b[2] - a[2]) / segLen[i]] }
      }
      left -= segLen[i]
    }
    return { p: path[path.length - 1], dir: [1, 0, 0] }
  }
  const carStart = 0

  const setKids = (s: string) => {
    if (s === kidsSt) return
    kidsSt = s
    const id = cueK.next()
    const home: [number, number][] = [
      [STAGE_X - 3.4, 1.8],
      [STAGE_X - 2.4, 2.2],
      [STAGE_X - 1.4, 1.7],
      [STAGE_X - 4.4, 2.3],
      [STAGE_X - 0.5, 2.25],
    ]
    kids.forEach((d, i) => {
      d.root.visible = s !== ''
      d.root.rotation.z = 0
      const [hx, hz] = home[i]
      if (s === 'wait') at(d, hx, hz, -150 + i * 30, { armL: i % 2 ? ARMS.back : ARMS.down, armR: i % 2 ? ARMS.back : ARMS.down, head: [-30, -4, 0] })
      else if (s === 'dance') at(d, hx + 0.6, hz - 0.6, 180, { armL: SIDE, armR: CHEST })
      else if (s === 'run') {
        at(d, hx + 1, hz - 1.4, 90, { armL: [40, 10, 60, 0], armR: [150, 12, 30, 0], bow: 8 })
        void (async () => {
          await d.wait(i * 0.12)
          if (!cueK.live(id)) return
          await d.walkTo(hx + 22 + i * 0.6, hz - 1.6 - (i % 2) * 0.8, 2.6 + (i % 3) * 0.25)
          if (!cueK.live(id)) return
          at(d, d.root.position.x, d.root.position.z, 90, { armL: ARMS.down, armR: [150, 12, 30, 0] })
        })()
      } else if (s === 'stones') at(d, STAGE_X - 9 - i * 0.9, 0.4 + (i % 3) * 0.7, 90, { armR: THROW, armL: [30, 10, 40, 0] })
    })
  }

  const setPair = (s: string) => {
    if (s === pairSt) return
    pairSt = s
    const id = cueP.next()
    for (const d of [ostap, ipp]) if (d.root.parent !== k.root) k.root.add(d.root)
    ostap.root.visible = ipp.root.visible = s !== ''
    ostap.life = ipp.life = 1
    ostap.root.rotation.z = ipp.root.rotation.z = 0
    V.coins.visible = s === 'collect'
    switch (s) {
      case 'walk':
        // «когда концессионеры подходили к селению Сиони»: снизу, слева, по шоссе
        at(ostap, XA - 26, -0.2, 90, { armL: HIP, head: [0, -6, 0] })
        at(ipp, XA - 28, 0.6, 90, { bow: 14, lean: 6, head: [0, 14, 0] })
        void ostap.walkTo(XA - 12, -0.2, 0.75)
        void ipp.walkTo(XA - 13.6, 0.6, 0.6)
        break
      case 'watch':
        at(ostap, XA - 9, 0.2, 60, { armL: HIP, armR: HIP, head: [10, -4, 0] })
        at(ipp, XA - 10.4, 0.8, 70, { bow: 10, head: [0, 8, 0] })
        break
      case 'ippdance':
        // «исполнил перед летучими пассажирами свой первый танец. Танец этот был похож на мазурку»
        at(ipp, STAGE_X, 1.4, 180, { armL: HIP, armR: [130, 40, 40, 0] })
        at(ostap, STAGE_X - 4.2, 2.0, 120, { armL: HIP, armR: [60, -20, 80, -20], head: [0, -6, 0] })
        break
      case 'ostapdance':
        // «плясал и скакал сам технический директор»
        at(ostap, STAGE_X, 0.2, 180, { armL: [150, 30, 20, 0], armR: [150, 30, 20, 0] })
        at(ipp, STAGE_X - 4.0, 2.1, 140, { bow: 6, armL: ARMS.back, armR: ARMS.back, head: [0, -4, 0] })
        break
      case 'collect':
        // «Остап собрал в дорожной пыли тридцать копеек»
        // сбоку от рассыпанных пятаков, лицом к ним — не заслоняет их и не стоит на них
        at(ostap, STAGE_X + 1.55, 0.85, -90, { bow: 62, armR: [80, -6, 20, 0], armL: [40, 10, 40, 0], head: [0, 20, 0] })
        at(ipp, STAGE_X - 1.6, 1.4, 120, { bow: 10, head: [0, 14, 0] })
        break
      case 'flee':
        // «Спасаясь от обстрела, путники скорым шагом направились в ближний аул»
        at(ostap, STAGE_X + 1.4, 0.4, 90, { armL: [80, 10, 120, 0], armR: [20, -6, 40, 0], head: [-50, 0, 0] })
        at(ipp, STAGE_X + 0.2, 1.2, 90, { bow: 18, armL: [150, 20, 120, 0], armR: [150, 20, 120, 0] })
        void (async () => {
          await ostap.walkTo(STAGE_X + 22, 0.0, 2.4)
          if (cueP.live(id)) ostap.root.visible = false
        })()
        void (async () => {
          await ipp.walkTo(STAGE_X + 20, 0.9, 2.0)
          if (cueP.live(id)) ipp.root.visible = false
        })()
        break
      case 'aul':
        at(ostap, STALL[0] - 0.4, STALL[1] + 1.2, 170, { armR: [60, -10, 40, -20], armL: HIP, head: [0, 10, 0] })
        at(ipp, STALL[0] + 1.3, STALL[1] + 1.4, -150, { bow: 12, armR: [50, -10, 70, -30], head: [0, 16, 0] })
        break
      case 'saklya':
        // «Ночевали они в горских саклях»: на войлоках у стены
        beds[0].add(ostap.root)
        beds[1].add(ipp.root)
        at(ostap, 0, 0, 0, { head: [-20, 0, 0], armL: [20, 30, 120, -60], armR: [10, -10, 20, 0] })
        at(ipp, 0, 0, 0, { head: [20, 0, 0], armL: [30, 10, 60, -40], armR: [30, -10, 60, -40] })
        ostap.life = ipp.life = 0.25
        break
    }
    woman.root.visible = s === 'aul'
    old.root.visible = s === 'saklya'
    if (s === 'aul') at(woman, STALL[0], STALL[1] - 0.8, 0, { armR: [50, -10, 60, -20], head: [0, 8, 0] })
    if (s === 'saklya') at(old, HEARTH[0] + 0.9, HEARTH[1] + 0.5, -120, SITP(0.22, { bow: 14, head: [0, 12, 0], armR: [50, -10, 60, -30] }))
    void id
  }

  const startCar = () => {
    carOn = true
    carS = carStart
    flyT = -1
    car.root.visible = true
  }
  const startBus = () => {
    busOn = true
    busS = 0
    flyT = -1
    bus.root.visible = true
  }
  k.flagHooks.push((f: Flags) => {
    setPair(f.pair ?? '')
    setKids(f.kids ?? '')
    const c = f.car === 'pass'
    if (c && !carOn) startCar()
    if (!c) {
      carOn = false
      car.root.visible = false
    }
    const b = f.bus === 'pass'
    if (b && !busOn) startBus()
    if (!b) {
      busOn = false
      bus.root.visible = false
    }
    if (f.coins === '1') V.coins.visible = true
  })

  const hp = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.5, h = 1.15) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-45, Math.min(45, a * 0.6))
    view.pitch = 6
  }
  let stoneT = 0
  k.anim((t, dt) => {
    // ── автомобиль: медленнее у пляшущих детей, потом петлями вверх ──
    if (carOn) {
      const near = Math.abs(car.root.position.x - STAGE_X) < 6 && car.root.position.z < 0
      carS += dt * (near ? 2.4 : 9)
      const { p, dir } = pathAt(carS)
      car.root.position.set(p[0], p[1], p[2])
      car.root.rotation.set(0, Math.atan2(-dir[2], dir[0]), Math.atan2(dir[1], Math.hypot(dir[0], dir[2])))
      rollMotorcar(car, carS)
      // пассажиры швыряют пятаки, когда машина — против детей
      if (flyT < 0 && p[0] > STAGE_X - 2 && p[0] < STAGE_X + 4 && p[1] < 0.2) {
        flyT = 0
        flyFrom = [p[0] - 1, 1.5, p[2] + 0.4]
      }
      if (kidsSt !== 'run') views.chase.at = [p[0] - 4, p[1] + 1.4, p[2] + 1.2]
      // кадр «pass» — за машиной: у пляшущих детей (пятаки летят) и дальше вверх по петлям к перевалу
      views.pass.at = [p[0] + 6, p[1] + 2, p[2] - 3]
      if (carS >= pathTotal) {
        carOn = false
        car.root.visible = false
      }
    }
    // ── автобус: под гору, справа налево; у Остапа — тише ──
    if (busOn) {
      const x = 60 - busS
      const near = Math.abs(x - STAGE_X) < 8
      busS += dt * (near ? 1.4 : 5.5)
      bus.root.position.set(60 - busS, 0, BUS_Z)
      rollCharabanc(bus, busS)
      shakeCharabanc(bus, t, 1)
      if (flyT < 0 && x < STAGE_X + 3 && x > STAGE_X - 2) {
        flyT = 0
        flyFrom = [x, 2.0, BUS_Z - 0.4]
      }
      views.bus.at = [bus.root.position.x - 0.5, 1.7, BUS_Z]
      // смеются: головы запрокидываются
      busFolk.forEach((d, i) => {
        if (i) d.v.headX = -14 + Math.sin(t * 9 + i) * 8
      })
      if (busS > 130) {
        busOn = false
        bus.root.visible = false
      }
    }
    // ── летят пятаки ──
    if (flyT >= 0 && flyT < 1.4) {
      flyT += dt
      flying.forEach((c, i) => {
        const q = clamp((flyT - i * 0.12) / 0.9, 0, 1)
        const tx = STAGE_X + 0.4 + (i - 1.5) * 0.35
        const tz = 0.8 + (i % 2) * 0.3
        c.position.set(flyFrom[0] + (tx - flyFrom[0]) * q, flyFrom[1] * (1 - q) + Math.sin(q * Math.PI) * 1.2 + 0.02, flyFrom[2] + (tz - flyFrom[2]) * q)
        c.rotation.set(q * 18, q * 7, 0)
        c.visible = q > 0
      })
    } else if (flyT >= 1.4) flying.forEach((c) => (c.visible = false))
    // дети бегут за машиной — кадр «chase» бежит с ними
    if (kidsSt === 'run') {
      let sx = 0
      let sz = 0
      for (const d of kids) {
        sx += d.root.position.x
        sz += d.root.position.z
      }
      views.chase.at = [sx / kids.length + 3.5, 1.3, sz / kids.length + 0.6]
    }
    // ── пляски ──
    if (kidsSt === 'dance') {
      kids.forEach((d, i) => {
        const ph = t * 6.2 + i * 1.3
        d.root.position.y = Math.abs(Math.sin(ph)) * 0.12
        d.v.turn = 180 + Math.sin(t * 1.6 + i) * 70
        const flip = Math.sin(t * 1.6 + i) > 0
        d.v.armL0 = flip ? 12 : 70
        d.v.armL1 = flip ? 84 : -24
        d.v.armL2 = flip ? 8 : 96
        d.v.armR0 = flip ? 70 : 12
        d.v.armR1 = flip ? -24 : 84
        d.v.armR2 = flip ? 96 : 8
      })
    } else if (kidsSt === 'stones') {
      kids.forEach((d, i) => {
        const ph = (t * 1.3 + i * 0.37) % 1
        d.v.armR0 = ph < 0.6 ? 160 - ph * 40 : 40 + (1 - ph) * 200
        d.v.bow = ph < 0.6 ? -6 : 16
      })
    }
    if (pairSt === 'ippdance') {
      // мазурка: притопы, рука вверх — рука в бок, повороты
      const ph = t * 4.2
      ipp.root.position.y = Math.max(0, Math.sin(ph)) * 0.1
      ipp.v.turn = 180 + Math.sin(t * 1.4) * 50
      ipp.v.lean = Math.sin(ph) * 6
      ipp.v.armR0 = 120 + Math.sin(ph) * 20
    } else if (pairSt === 'ostapdance') {
      // «плясал и скакал»: высокие прыжки, руки вверх
      const ph = t * 5.4
      ostap.root.position.y = Math.abs(Math.sin(ph)) * 0.32
      ostap.v.turn = 180 + Math.sin(t * 2.1) * 60
      ostap.v.armL0 = 120 + Math.sin(ph) * 40
      ostap.v.armR0 = 120 - Math.sin(ph) * 40
    } else if (pairSt === 'collect') {
      ostap.v.armR0 = 70 + Math.sin(t * 3) * 12
    }
    // «каменный град» — камни летят от детей к концессионерам
    if (kidsSt === 'stones') {
      stoneT += dt
      V.stones.forEach((s, i) => {
        const q = ((stoneT * 0.8 + i * 0.137) % 1)
        const x0 = STAGE_X - 9 - (i % 5) * 0.9
        const z0 = 0.4 + (i % 3) * 0.7
        const x1 = STAGE_X + 1 + (i % 4) * 0.9 + q * 2
        const z1 = 0.2 + (i % 3) * 0.6
        s.position.set(x0 + (x1 - x0) * q, 1.4 + Math.sin(q * Math.PI) * 2.6 - q * 1.4, z0 + (z1 - z0) * q)
        s.visible = true
      })
    } else if (V.stones[0].visible) V.stones.forEach((s) => (s.visible = false))
    // огонь в очаге, дым
    A.fire.intensity = pairSt === 'saklya' ? 7 + Math.sin(t * 11) * 1.2 + Math.sin(t * 17 + 1) * 0.8 : 0
    A.flame.visible = pairSt === 'saklya'
    A.flame.scale.set(1.2, 1.4 + Math.sin(t * 9) * 0.18, 0.9)
    A.smoke.forEach((s, i) => {
      const q = (t * 0.12 + i / A.smoke.length) % 1
      s.position.set(HEARTH[0] + Math.sin(t * 0.4 + i) * 0.4 + q * 1.5, SAK.h + 0.6 + q * 5, HEARTH[1] - q * 0.6)
      s.material.opacity = 0.3 * (1 - q)
      s.scale.setScalar(1 + q * 2.5)
    })
    // виды говорящих
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp)
    if (kids[2].root.visible) follow(views.sionkids, kids[2], 2.6, 1.8)
    if (pairSt === 'flee') {
      ostap.head.getWorldPosition(hp)
      views.flee.at = [hp.x - 2, 1.3, 0.6]
    }
  })
  car.root.visible = false
  bus.root.visible = false
  V.stones.forEach((s) => (s.visible = false))
  flying.forEach((c) => (c.visible = false))
  void carFolk
  return { car, bus }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // высокогорье: резкое солнце, синее небо, тени густые
  day: {
    sky: ['#5c7ea4', '#b8c4cc', '#e4e2d4'],
    sun: { dir: [0.45, 0.72, 0.52], color: '#fff6e6', power: 3.3 },
    hemi: { sky: '#d8dee2', ground: '#5c5644', power: 1.15 },
    fog: { color: '#d4d8d4', density: 0.0008 },
    exposure: 1.16,
    sat: 0.46,
    clouds: { color: '#ffffff', opacity: 0.4 },
    vignette: 0.4,
  },
  evening: {
    sky: ['#46587a', '#b2a496', '#e8bc88'],
    sun: { dir: [-0.6, 0.3, 0.7], color: '#ffc896', power: 2.2 },
    hemi: { sky: '#a8aab4', ground: '#3a3430', power: 1.15 },
    fog: { color: '#a8a096', density: 0.0016 },
    exposure: 1.34,
    sat: 0.5,
    vignette: 0.5,
  },
  // «Ночевали они в горских саклях»
  night: {
    sky: ['#03060c', '#0a1220', '#16202c'],
    sun: { dir: [-0.3, 0.6, 0.7], color: '#9ab0d0', power: 0.7 },
    hemi: { sky: '#2e3a50', ground: '#141210', power: 0.75 },
    fog: { color: '#0a0e14', density: 0.003 },
    exposure: 1.85,
    sat: 0.4,
    stars: 1,
    disc: { pos: [-120, 120, -300], r: 7, color: '#e6eef4', glow: 0.45 },
    lit: true,
    ink: '#060506',
    paper: '#e2d6c6',
    vignette: 0.6,
  },
}

/** Вид из точки cam на точку target (кадр — по расстоянию). */
function lookFrom(cam: V3, target: V3, aspect = 1.12): View3D {
  const dx = cam[0] - target[0]
  const dy = cam[1] - target[1]
  const dz = cam[2] - target[2]
  const d = Math.hypot(dx, dy, dz)
  const h = 2 * d * Math.tan((15 * Math.PI) / 180)
  return { at: target, w: h * aspect, h, yaw: (Math.atan2(dx, dz) * 180) / Math.PI, pitch: (Math.asin(dy / d) * 180) / Math.PI, near: 20 }
}

const views: Record<string, View3D> = {
  // A. селение
  wide: { at: [XA - 4, 4.2, -9], w: 30, h: 18, pitch: 5 },
  road: { at: [58, 9.5, -19], w: 40, h: 26, yaw: -18, pitch: 5, near: 8 },
  peaks: lookFrom([-6, 6, 30], [6, 112, -470], 1.3),
  kids: { at: [STAGE_X - 2.2, 0.85, 2.0], w: 6.4, h: 3.8, pitch: 8 },
  dance: { at: [STAGE_X - 1.4, 1.1, 0.8], w: 9.5, h: 5.6, pitch: 7 },
  chase: { at: [STAGE_X + 4, 1.4, 0.2], w: 13, h: 7.5, pitch: 6 },
  pass: { at: [56, 8, -17], w: 30, h: 20, yaw: -14, pitch: 5, near: 6 },
  ippdance: { at: [STAGE_X - 1.2, 1.1, 1.4], w: 7.5, h: 4.6, pitch: 7 },
  ostapdance: { at: [STAGE_X - 0.8, 1.2, 0.8], w: 8, h: 4.8, pitch: 7 },
  bus: { at: [STAGE_X, 1.7, BUS_Z], w: 10, h: 6, pitch: 7 },
  coins: { at: [STAGE_X + 0.6, 0.3, 0.9], w: 2.0, h: 1.4, yaw: 12, pitch: 38 },
  stones: { at: [STAGE_X - 3.6, 1.4, 0.8], w: 15, h: 8.4, pitch: 6 },
  flee: { at: [STAGE_X + 6, 1.3, 0.6], w: 12, h: 7, pitch: 6 },
  // B. аул
  aul: { at: [XB - 1, 2.2, -5], w: 20, h: 12, pitch: 6 },
  cheese: { at: [STALL[0], 0.95, STALL[1]], w: 2.2, h: 1.6, yaw: 8, pitch: 30 },
  saklya: { at: [(SAK.x0 + SAK.x1) / 2, 1.6, (SAK.z0 + SAK.z1) / 2], w: 10, h: 6.2, pitch: 8 },
  inside: { at: [SAK.x1 - 2.6, 0.8, SAK.z0 + 1.9], w: 5.2, h: 3.4, yaw: -10, pitch: 9 },
  // говорящие — за куклой
  ostap: { at: [XA, 1.8, 0], w: 1.5, h: 1.15 },
  ipp: { at: [XA, 1.7, 0], w: 1.5, h: 1.15 },
  sionkids: { at: [STAGE_X, 1.0, 2], w: 2.6, h: 1.8 },
}

export const sioni3d: Scene3D = {
  id: 'sioni',
  title: 'Селение Сиони',
  fov: 30,
  shadow: { center: [XA, 1, -2], size: 26 },
  shadowFollow: true,
  cast: [OSTAP_DUSTY, IPP_BEGGAR_HAT, ...SIONI_KIDS, AUL_WOMAN, AUL_OLD, DRIVER, EXCURS[2], EXCURS[3], KURORT_M[1], KURORT_W[0], TOURISTS[2], KURORT_W[2], EXCURS[0]],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const snow = ridge(k, { ...KAZBEK, tex: ridgeTex('sioni-kazbek', { rock: '#4a4a52', snow: 0.4 }) })
    // ближние голые хребты по обе стороны долины
    ridge(k, { x: 0, z: -260, w: 1000, d: 120, h: 50, y: 6, peaks: 10, seed: 43, tile: 70, tex: ridgeTex('sioni-near', { rock: '#5e5a4e', snow: 0.92, grass: 0.35, tongues: 8 }) })
    // высокогорное плато между селением и хребтами
    k.plane(1600, 330, k.mat('#6e6a52', { rough: 1 }), 0, 6.2, -260, { rx: -90, receive: true })
    for (const [x, y, z, w, h, s] of [[-160, 70, -330, 140, 22, 1], [150, 92, -360, 160, 20, 2], [40, 60, -300, 90, 16, 3]] as const) cloud(k, x, y, z, w, h, { seed: s, opacity: 0.55 })
    const V = village(k)
    const A = aul(k, V.lit)
    people(k, sioni3d.views, V, A)
    k.anim((_t, dt) => V.terek.run(dt))
    k.timed.push((time, lit) => {
      ridgeGlow(snow, time === 'evening' ? '#ffb07e' : time === 'day' ? '#ffffff' : '#000000', time === 'evening' ? 0.4 : time === 'day' ? 0.12 : 0)
      const on = k.glow('#f2b860', 0.95)
      const off = k.mat('#1e1a16', { rough: 0.9 })
      for (const m of V.lit) m.material = lit ? on : off
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(sioni3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    void smooth
  },
  views,
  hotspots: {
    coins: [STAGE_X + 0.6, 0.06, 0.9],
    cheese: [STALL[0] - 0.4, 0.92, STALL[1]],
  },
}
