// Военно-Грузинская дорога — в объёме (глава XXXVIII «Под облаками»; дальше по ней едут в главе XXXIX).
// «Спозаранку концессионеры перешли мостик через Терек, обошли казармы и углубились в зеленую долину, по которой шла
// Военно-Грузинская дорога»; «ночью шел дождь, и нам не придется глотать пыль»; «Дорога шла на подъем»; «Он шел,
// склонившись набок, держа в руке пятифунтовый хлеб, завернутый во владикавказскую газету, и чуть волоча левую
// ногу»; «Он решительно не замечал Терека, который начинал уже погромыхивать на дне долины. И только сияющие под
// солнцем ледяные вершины что-то смутно ему напоминали»; «После Балты дорога вошла в ущелье и двинулась узким
// карнизом, высеченным в темных отвесных скалах. Спираль дороги завивалась кверху».
//
// Три участка вдоль X, зритель смотрит из +Z в −Z; впереди, за зелёными горами, — снежный хребет.
//   A. Окраина Владикавказа (x ≈ 0): Терек течёт с гор к зрителю (вдоль Z), через него — деревянный мостик на каменных
//      быках; на правом берегу — кирпичные казармы с красной звездой, флаг, будка часового; лужи после дождя.
//   B. Зелёная долина (x ≈ 150): дорога вдоль X идёт на подъём; выше — травянистый склон с кустами и деревьями,
//      ниже — обрыв к Тереку на дне долины; белые придорожные столбики; впереди сияют ледяные вершины.
//   C. Ущелье за Балтой (x ≈ 300): дорога — узкий карниз, вырубленный в тёмной отвесной скале (скала нависает над
//      дорогой); внизу, в глубине, — Терек; правее — склон, по которому дорога «спиралью» уходит вверх.
//
// Время: morning (спозаранку, после дождя) · day · evening (ущелье, к Ларсу).
// Флаги:
//   pair = bridge | barracks | valley (A) · walk | trudge (B: идут в гору, Остап впереди) | rest (Киса остановился с хлебом)
//        · cornice (C: идут по карнизу)
// Эффекты: glint — ледяные вершины вспыхивают «блеском брильянтов».
// Виды: A — wide, bridge, barracks, valley · B — walk, climb, loaf, trudge, pair, terek, peaks · C — gorge, spiral;
//   говорящие ostap, ipp — за куклой (liveViews).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, speckle, stains } from '../../../src/stage3d/textures'
import { IPP_BEGGAR_HAT, OSTAP_DUSTY } from './cast/ch36'
import { SENTRY } from './cast/ch38'
import { cliffFace, fbm, loaf, ridge, ridgeGlow, ridgeTex, ridgeTop, rockTex, terrain, torrent, type RidgeOpt, type Torrent } from './parts/caucasus'
import { glintSprite, rod } from './parts/shapes'
import { boulder, bush, grassTex, poplar, roundTree, slopeTex } from './parts/summer'
import { Cue, inHand, stoneHouse } from './parts/town'

const RED = '#c8321f'
const D2R = Math.PI / 180

// ───────────── участки ─────────────

const XA = 0
const XB = 150
const XC = 300
/** A: Терек течёт вдоль Z; мостик поперёк; казармы на правом берегу. */
const RIV_A = { x: XA + 10, w: 11, y: -2.4 }
const BRIDGE_Z = -6
const BAR = { x0: XA + 21, w: 32, z: -13 }
/** B: дорога вдоль X идёт в гору. */
const roadB = (x: number) => (x - XB) * 0.06
/** Склон над дорогой B: круто поднимается от дороги и выполаживается — из-за него видны горы. */
const slopeY = (x: number, z: number) => roadB(x) + 13 * (1 - Math.exp(-Math.max(0, -z - 2.6) / 12))
/** C: карниз — дорога на y = 0, скала с z = −2.6, обрыв к Тереку. */
const RIV_C_Y = -26

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const HIP: Arm = [-15, 45, 100, -90]
const BREATHE: Arm = [40, 60, 30, 0]
const LOAF: Arm = [8, 8, 30, 0]

/** Хребет за долиной (виден со всех участков). */
const RIDGE: RidgeOpt = { x: 120, z: -400, w: 1200, d: 170, h: 120, peaks: 9, seed: 21, tile: 100, tops: [[0.02, 0.45, 0.04], [0.12, 0.35, 0.05], [-0.18, 0.3, 0.05]] }

// ───────────── фактуры ─────────────

/** Мокрая после ночного дождя дорога: тёмные колеи, лужицы, щебень. */
function wetRoadTex(): THREE.CanvasTexture {
  return canvasTex('road-wet', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#857a66'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.25, 0.3)
    for (const y of [0.3, 0.7]) {
      ctx.fillStyle = 'rgba(50,44,36,0.22)'
      ctx.fillRect(0, h * y - 18, w, 36)
    }
    for (let i = 0; i < 6000; i++) {
      const v = 0.75 + rnd() * 0.4
      ctx.fillStyle = `rgba(${Math.round(150 * v)},${Math.round(140 * v)},${Math.round(120 * v)},0.6)`
      ctx.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 2.5, 2 + rnd() * 2.5)
    }
    speckle(ctx, w, h, rnd, 2000, 0.1)
  })
}

// ───────────── задник ─────────────

interface Peaks {
  glints: THREE.Sprite[]
  snow: ReturnType<typeof ridge>
}

function backdrop(k: Kit): Peaks {
  const snow = ridge(k, { ...RIDGE, tex: ridgeTex('road-main', { rock: '#4a4a50', snow: 0.42 }) })
  // зелёные горы ближе — по обе стороны долины
  ridge(k, { x: 140, z: -235, w: 900, d: 110, h: 26, peaks: 12, seed: 23, tile: 60, tex: ridgeTex('road-green', { rock: '#5c604a', snow: 0.999, grass: 0.7, tongues: 0 }) })
  // дальняя земля
  k.plane(1400, 500, k.mat('#5e6444', { rough: 1 }), 120, -30, -180, { rx: -90, receive: true })
  // блики на снегах — «не то блеск брильянтов»
  const glints: THREE.Sprite[] = []
  for (const x of [80, 104, 126, 150, 168, 196, 214]) {
    const p = ridgeTop(RIDGE, x)
    glints.push(glintSprite(k.root, p[0], p[1] - 6, p[2] + 30, 22))
  }
  return { glints, snow }
}

// ───────────── A. мостик и казармы ─────────────

function partA(k: Kit): Torrent {
  const g = k.group()
  const grass = k.texN(grassTex('road-a', '#6a7644'), 1, 1, { rough: 1 })
  const slope = k.texN(slopeTex('road-a'), 1, 1, { rough: 1 })
  // берега: левый и правый; за казармами — вход в зелёную долину между склонами
  const left = RIV_A.x - RIV_A.w / 2
  const right = RIV_A.x + RIV_A.w / 2
  const VX = right + 46
  terrain(k, { x0: XA - 60, x1: left, z0: -165, z1: 40, step: 6, tile: 16, h: () => 0, mat: grass, parent: g })
  terrain(k, { x0: right, x1: XA + 100, z0: -40, z1: 40, step: 6, tile: 16, h: () => 0, mat: grass, parent: g })
  terrain(k, {
    x0: right,
    x1: XA + 100,
    z0: -168,
    z1: -40,
    step: 3,
    tile: 30,
    h: (x, z) => {
      const side = Math.max(0, Math.abs(x - VX) - 5)
      const deep = Math.min(1, (-z - 40) / 30)
      return Math.min(30, Math.pow(side, 1.25) * 0.42) * deep + (fbm(x / 12, z / 12, 5) - 0.5) * 2 * deep
    },
    mat: slope,
    parent: g,
  })
  // дорога: с левого берега на мостик, вдоль казарм, поворот в долину (к −Z)
  const rm = (len: number, n: number) => k.texN(wetRoadTex(), len / 5, n, { rough: 0.7 })
  k.plane(5, 46, rm(5, 46 / 5), left - 2.6, 0.012, BRIDGE_Z + 23, { rx: -90, rz: 0, receive: true, parent: g })
  k.plane(right + 2 - left - 2, 5, rm(10, 1), (left + right) / 2, 0.012, BRIDGE_Z, { rx: -90, receive: true, parent: g })
  k.plane(48, 5, rm(48, 1), right + 24, 0.013, BRIDGE_Z, { rx: -90, receive: true, parent: g })
  k.plane(5, 156, rm(5, 156 / 5), right + 46, 0.014, BRIDGE_Z - 78, { rx: -90, receive: true, parent: g })
  // каменные стенки берегов
  const stone = k.tex(rockTex('road-wall', '#86806e'), [2, 2], { rough: 0.95 })
  for (const x of [left - 0.2, right + 0.2]) k.box(0.4, 2.6, 205, stone, x, RIV_A.y - 0.2, -62.5, { parent: g })
  k.bake(g)
  const terek = torrent(k, { x: RIV_A.x, z: -62.5, len: 205, wid: RIV_A.w, y: RIV_A.y + 0.1, alongZ: true, dir: 1, speed: 3.4 })
  // мостик: два каменных быка, дощатый настил, перила с подкосами
  const br = k.group(0, 0, BRIDGE_Z)
  const wood = k.tex(planks('#6e5a42', { dir: 'h', n: 6, worn: 0.6, key: 'road-bridge' }), [1.2, 1.2], { rough: 0.85 })
  const beam = k.mat('#4a3a2a', { rough: 0.8 })
  for (const x of [RIV_A.x - 1.8, RIV_A.x + 1.8]) k.box(1.0, 2.9, 2.6, stone, x, RIV_A.y - 0.3, 0, { parent: br })
  k.box(right - left + 1.6, 0.16, 2.6, wood, RIV_A.x, 0.38, 0, { parent: br })
  for (const s of [-1, 1]) {
    k.box(right - left + 1.6, 0.22, 0.18, beam, RIV_A.x, 0.18, s * 1.2, { parent: br })
    k.box(right - left + 1.4, 0.08, 0.08, beam, RIV_A.x, 1.42, s * 1.24, { parent: br })
    for (let x = left - 0.6; x <= right + 0.6; x += 1.4) {
      k.box(0.1, 1.05, 0.1, beam, x, 0.5, s * 1.24, { parent: br })
      rod(k, [x, 0.6, s * 1.24], [x + 0.7, 1.4, s * 1.24], 0.035, beam, br, 5)
    }
  }
  k.bake(br)
  // казармы: длинное кирпичное здание, красная звезда над дверью, флагшток с красным флагом, будка часового
  stoneHouse(k, { x0: BAR.x0, w: BAR.w, z: BAR.z, floors: 1, fh: 4.2, plinth: 0.5, color: '#8a4a34', brick: true, wins: [1.2, 3.9, 6.6, 9.3, 12.0, 17.6, 20.3, 23.0, 25.7, 28.4], door: { x: 14.6, w: 2.6, h: 3.0, color: '#3a3226' }, key: 'road-barracks', depth: 12, rise: 1.6 })
  const star = new THREE.Shape()
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 5
    const r = i % 2 ? 0.26 : 0.62
    if (i === 0) star.moveTo(Math.cos(a) * r, Math.sin(a) * r)
    else star.lineTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  const starM = new THREE.Mesh(new THREE.ExtrudeGeometry(star, { depth: 0.06, bevelEnabled: false }), k.mat(RED, { rough: 0.5 }))
  starM.position.set(BAR.x0 + 15.9, 4.05, BAR.z + 0.08)
  k.root.add(starM)
  const pole = k.group(BAR.x0 - 2.2, 0, BAR.z + 3)
  k.cyl(0.06, 0.08, 9, k.mat('#d8d2c2', { rough: 0.6 }), 0, 0, 0, { parent: pole, seg: 8 })
  const flag = k.plane(1.8, 1.1, k.mat(RED, { rough: 0.8, side: THREE.DoubleSide }), 0.95, 8.3, 0, { parent: pole, cast: true })
  const booth = k.group(BAR.x0 - 0.8, 0, BRIDGE_Z - 3.4)
  const stripe = canvasTex('road-booth', 64, 256, (ctx, w, h) => {
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? '#e8e2d2' : '#2a2a26'
      ctx.fillRect(0, (i * h) / 8, w, h / 8)
    }
  })
  k.box(1.1, 2.3, 1.1, k.mat('#ffffff', { map: stripe, rough: 0.7 }), 0, 0, 0, { parent: booth })
  k.box(1.4, 0.12, 1.4, k.mat('#2a2a26', { rough: 0.7 }), 0, 2.3, 0, { parent: booth })
  // лужи после ночного дождя
  for (const [x, z, rx, rz] of [[left - 2.2, BRIDGE_Z + 8, 0.8, 0.5], [right + 6, BRIDGE_Z + 0.6, 1.1, 0.6], [right + 17, BRIDGE_Z - 0.8, 0.9, 0.5], [right + 45.4, BRIDGE_Z - 9, 0.8, 1.2]] as const) k.puddle(x, z, rx, rz, 0.02)
  // тополя вдоль дороги, кусты у реки
  for (const [x, z, h, s] of [[left - 7, 12, 15, 1], [left - 8, -10, 16, 2], [right + 58, -16, 15, 3], [right + 60, -32, 14, 4]] as const) poplar(k, x, z, h, { seed: s })
  for (const [x, z, r, s] of [[left - 1.6, -24, 1.1, 5], [right + 1.8, 10, 1.2, 6], [right + 2.2, -30, 1.0, 7]] as const) bush(k, x, z, r, { seed: s })
  k.anim((t) => {
    flag.rotation.y = Math.sin(t * 1.3) * 0.25
    flag.scale.x = 0.94 + Math.sin(t * 2.6) * 0.06
  })
  return terek
}

// ───────────── B. зелёная долина ─────────────

function partB(k: Kit): Torrent {
  const g = k.group()
  const slope = k.texN(grassTex('road-bs', '#68763f'), 1, 1, { rough: 1 })
  const grass = k.texN(grassTex('road-b', '#6c7a46'), 1, 1, { rough: 1 })
  // склон над дорогой — травянистый, «поросший кустами»
  terrain(k, {
    x0: XB - 70,
    x1: XB + 70,
    z0: -172,
    z1: -2.6,
    step: 2.5,
    tile: 12,
    h: (x, z) => slopeY(x, z) + (fbm(x / 14, z / 14, 3) - 0.5) * 3 * Math.min(1, (-z - 2.6) / 8),
    mat: slope,
    parent: g,
  })
  // обрыв под дорогой — к Тереку на дне долины, и низкий противоположный берег
  terrain(k, {
    x0: XB - 70,
    x1: XB + 70,
    z0: 2.6,
    z1: 50,
    step: 2.5,
    tile: 8,
    h: (x, z) => {
      const drop = roadB(x) - Math.min(1, (z - 2.6) / 12) ** 0.8 * (9.5 + roadB(x))
      const far = z > 22 ? (z - 22) * 0.18 : 0
      return drop + far + (fbm(x / 9, z / 9, 7) - 0.5) * 1.2
    },
    mat: grass,
    parent: g,
  })
  // дорога — мокрая, с лужами
  const road = new THREE.PlaneGeometry(140, 5.2, 70, 1)
  road.rotateX(-Math.PI / 2)
  const rp = road.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < rp.count; i++) rp.setY(i, roadB(rp.getX(i) + XB) + 0.02)
  road.computeVertexNormals()
  const rm = new THREE.Mesh(road, k.texN(wetRoadTex(), 140 / 5, 1, { rough: 0.7 }))
  rm.position.set(XB, 0, 0)
  rm.receiveShadow = true
  g.add(rm)
  // белые придорожные столбики по краю обрыва
  const post = k.mat('#e6e0d0', { rough: 0.8 })
  for (let x = XB - 66; x <= XB + 66; x += 4) k.box(0.22, 0.6, 0.22, post, x, roadB(x), 2.7, { parent: g, cast: false })
  k.bake(g)
  for (const [x, z, rx, rz] of [[XB - 8, 0.6, 0.9, 0.5], [XB + 6, -1.0, 1.2, 0.6], [XB + 19, 0.8, 0.8, 0.5]] as const) k.puddle(x, z, rx, rz, roadB(x) + 0.035)
  // Терек на дне долины
  const terek = torrent(k, { x: XB, z: 17, len: 140, wid: 8, y: -9.6, dir: -1, speed: 3.6 })
  const rock = k.mat('#7a7468', { rough: 0.95 })
  for (const [x, z, r, s] of [[XB - 20, 16, 0.9, 1], [XB + 4, 18.5, 1.2, 2], [XB + 26, 15.5, 0.8, 3]] as const) boulder(k, rock, x, -9.6, z, r, { seed: s, scale: [1.4, 0.6, 1] })
  // деревья и кусты на склоне
  const yAt = slopeY
  for (const [x, z, h, s] of [[XB - 22, -9, 8, 11], [XB + 14, -12, 9, 12], [XB + 34, -8, 7, 13], [XB - 40, -14, 9, 14]] as const) {
    const t = roundTree(k, x, z, h, { seed: s, noBake: true })
    t.position.y = yAt(x, z) - 0.3
    k.bake(t)
  }
  for (const [x, z, r, s] of [[XB - 12, -4.5, 1.2, 15], [XB + 2, -5.5, 1.0, 16], [XB + 24, -4.8, 1.3, 17], [XB - 30, -5, 1.1, 18], [XB + 44, -6, 1.2, 19]] as const) {
    const b = bush(k, x, z, r, { seed: s, noBake: true })
    b.position.y = yAt(x, z) - 0.2
    k.bake(b)
  }
  for (const [x, z, r, s] of [[XB - 6, -3.6, 0.6, 21], [XB + 30, -3.4, 0.5, 22]] as const) boulder(k, rock, x, yAt(x, z) + 0.1, z, r, { seed: s, scale: [1.3, 0.7, 1] })
  return terek
}

// ───────────── C. карниз в ущелье ─────────────

function partC(k: Kit): void {
  const dark = k.tex(rockTex('road-c', '#3e3a36'), [4, 4], { rough: 0.95 })
  // скала над дорогой: внизу вырублена, выше — нависает карнизом над дорогой
  cliffFace(k, {
    x0: XC - 60,
    x1: XC + 34,
    y0: -0.05,
    top: (x) => 30 + Math.sin(x * 0.11) * 4 + Math.sin(x * 0.037) * 6,
    z: -2.8,
    step: 1.1,
    amp: 1.0,
    seed: 31,
    mat: dark,
    mask: (_x, y) => Math.min(1, Math.max(0.15, (y - 4.6) / 3)),
    lean: (_x, y) => (y < 3.0 ? 0 : y < 4.4 ? ((y - 3.0) / 1.4) * 1.5 : 1.5 + (y - 4.4) * 0.02),
  })
  // обрыв под дорогой — к Тереку в глубине
  cliffFace(k, { x0: XC - 60, x1: XC + 34, y0: RIV_C_Y, top: () => 0, z: 2.75, step: 1.4, amp: 0.8, seed: 33, mat: dark, mask: (_x, y) => Math.min(1, (-y) / 3), cast: false })
  const g = k.group()
  // дорога-карниз и парапет из белёных столбиков с низкой стенкой
  k.plane(94, 5.6, k.texN(wetRoadTex(), 94 / 5, 1, { rough: 0.8 }), XC - 13, 0.01, -0.05, { rx: -90, receive: true, parent: g })
  const stone = k.mat('#c8c0ae', { rough: 0.85 })
  for (let x = XC - 58; x <= XC + 32; x += 2.2) k.box(0.3, 0.7, 0.3, stone, x, 0, 2.45, { parent: g })
  k.box(92, 0.32, 0.36, k.mat('#8a8274', { rough: 0.9 }), XC - 13, 0, 2.45, { parent: g })
  k.bake(g)
  torrent(k, { x: XC - 13, z: 9, len: 100, wid: 12, y: RIV_C_Y + 0.2, dir: -1, speed: 4 })
  // склон правее, по которому дорога «спиралью» уходит вверх: уступы-петли с белыми столбиками
  const hill = k.texN(rockTex('road-hill', '#5a564c'), 1, 1, { rough: 0.95 })
  const hillTile = 16
  terrain(k, {
    x0: XC + 30,
    x1: XC + 120,
    z0: -90,
    z1: 2.6,
    step: 3,
    tile: hillTile,
    h: (x, z) => Math.max(0, (-z - 2) * 0.9 + (x - XC - 30) * 0.12) + (fbm(x / 10, z / 10, 9) - 0.5) * 3,
    mat: hill,
  })
  const shelf = k.mat('#8a8070', { rough: 0.9 })
  const loops: [number, number, number][] = [
    [XC + 52, -8, 7],
    [XC + 60, -15, 13.5],
    [XC + 54, -22, 20],
    [XC + 64, -29, 26.5],
  ]
  loops.forEach(([x, z, y], i) => {
    const sh = k.box(30, 0.5, 3.4, shelf, x, y - 0.4, z, { cast: false })
    sh.rotation.z = (i % 2 ? -1 : 1) * 6 * D2R
    for (let dx = -14; dx <= 14; dx += 2.5) k.box(0.22, 0.5, 0.22, stone, x + dx, y + Math.sin((i % 2 ? -1 : 1) * 6 * D2R) * dx + 0.05, z + 1.6, { cast: false })
  })
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const groundY = (x: number, z: number): number => {
    if (Math.abs(x - XB) < 75) return roadB(x)
    void z
    return 0
  }
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = groundY(x, z) + (Math.abs(x - XA - RIV_A.x) < 7 && Math.abs(z - BRIDGE_Z) < 1.4 ? 0.54 : 0)
    d.update(clock, 0)
  }
  const ostap = doll(k, OSTAP_DUSTY, XA, 0, STAND)
  const ipp = doll(k, IPP_BEGGAR_HAT, XA, 0, STAND)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  const sI = IPP_BEGGAR_HAT.h / 1.75
  // «пятифунтовый хлеб, завернутый во владикавказскую газету» — в правой руке
  const bread = inHand(k, ipp, 'R', 0, -0.08, 0.06, [0, 0, 80])
  loaf(k, bread, sI)
  // часовой у казарм с винтовкой
  const sentry = doll(k, SENTRY, BAR.x0 - 0.8, BRIDGE_Z - 1.9, { ...STAND, turn: 20, armR: [20, -6, 50, -20] })
  {
    const s = SENTRY.h / 1.75
    const gun = inHand(k, sentry, 'R', 0, -0.05, 0.04)
    rod(k, [0, -0.5 * s, 0], [0, 0.85 * s, 0.05 * s], 0.016 * s, k.mat('#3a2e24', { rough: 0.6 }), gun, 5)
    rod(k, [0, 0.85 * s, 0.05 * s], [0, 1.05 * s, 0.05 * s], 0.005 * s, k.mat('#8a8a88', { rough: 0.3, metal: 0.8 }), gun, 4)
  }

  const cue = new Cue()
  let st = '-'
  let walking = false
  const setPair = (s: string) => {
    if (s === st) return
    st = s
    const id = cue.next()
    walking = false
    ostap.root.visible = ipp.root.visible = s !== ''
    bread.visible = s !== 'bridge'
    if (s === 'bridge') {
      // идут по мостику через Терек (с левого берега на правый)
      at(ostap, RIV_A.x - 4.6, BRIDGE_Z + 0.3, 90, { armL: HIP })
      at(ipp, RIV_A.x - 6.0, BRIDGE_Z - 0.3, 90, { bow: 10 })
      void ostap.walkTo(RIV_A.x + 4.5, BRIDGE_Z + 0.3, 0.9)
      void ipp.walkTo(RIV_A.x + 3.0, BRIDGE_Z - 0.3, 0.7)
    } else if (s === 'barracks') {
      at(ostap, BAR.x0 + 2, BRIDGE_Z + 0.4, 90, { armL: HIP, head: [-30, 0, 0] })
      at(ipp, BAR.x0 + 0.5, BRIDGE_Z - 0.2, 90, { bow: 12, armR: LOAF })
      void ostap.walkTo(BAR.x0 + 24, BRIDGE_Z + 0.4, 1.0)
      void ipp.walkTo(BAR.x0 + 22, BRIDGE_Z - 0.2, 0.8)
    } else if (s === 'valley') {
      // свернули в долину — уходят по дороге к горам
      const rx = RIV_A.x + RIV_A.w / 2 + 46
      at(ostap, rx + 0.5, BRIDGE_Z - 4, 180, { armL: HIP })
      at(ipp, rx - 0.6, BRIDGE_Z - 2.6, 180, { bow: 12, armR: LOAF, lean: 6 })
      void ostap.walkTo(rx + 0.5, BRIDGE_Z - 40, 1.0)
      void ipp.walkTo(rx - 0.6, BRIDGE_Z - 38, 0.8)
    } else if (s === 'rest') {
      // Киса остановился перевести дух, перехватывает хлеб; Остап поджидает, обернувшись
      at(ostap, XB + 2.4, -0.4, -100, { armL: HIP, armR: HIP, head: [0, -4, 0] })
      at(ipp, XB - 3.2, 0.6, 70, { bow: 20, lean: 10, armR: [30, 10, 50, -10], armL: [20, -4, 40, 0], head: [0, 22, 0] })
    } else if (s === 'walk' || s === 'trudge') {
      // в гору: Остап впереди дышит полной грудью, Киса плетётся, склонившись набок, с хлебом
      walking = true
      const loop = async (): Promise<void> => {
        at(ostap, XB - 12, -0.4, 90, { armL: s === 'walk' ? BREATHE : HIP, armR: s === 'walk' ? [40, -60, 30, 0] : HIP, head: [0, -8, 0] })
        at(ipp, XB - 16, 0.6, 90, { bow: 14, lean: 8, armR: LOAF, armL: [10, 6, 30, 0], head: [0, 16, 0] })
        void ostap.walkTo(XB + 16, -0.4, 0.62)
        await ipp.walkTo(XB + 12, 0.6, 0.5)
        if (cue.live(id)) return loop()
      }
      void loop()
    } else if (s === 'cornice') {
      at(ostap, XC - 12, -0.6, 90, { armL: HIP, head: [-20, -12, 0] })
      at(ipp, XC - 15, 0.4, 90, { bow: 16, lean: 8, armR: LOAF, head: [0, 18, 0] })
      void ostap.walkTo(XC + 14, -0.6, 0.7)
      void ipp.walkTo(XC + 10, 0.4, 0.55)
    }
  }
  k.flagHooks.push((f: Flags) => {
    setPair(f.pair ?? '')
    sentry.root.visible = f.pair === 'bridge' || f.pair === 'barracks'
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
  const bw = new THREE.Vector3()
  k.anim((t) => {
    // по дороге в гору — ноги на дороге; на мостике — на настиле
    for (const d of [ostap, ipp]) {
      const x = d.root.position.x
      const z = d.root.position.z
      d.root.position.y = groundY(x, z) + (Math.abs(x - XA - RIV_A.x) < 7 && Math.abs(z - BRIDGE_Z) < 1.4 ? 0.54 : 0)
    }
    // Киса чуть волочит левую ногу
    if (walking) ipp.v.legL1 = 4 + Math.sin(t * 3) * 2
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp)
    if (ostap.root.visible && ipp.root.visible) {
      ostap.head.getWorldPosition(hp)
      const ox = hp.x
      const oy = hp.y
      const oz = hp.z
      ipp.head.getWorldPosition(hp)
      views.pair.at = [(ox + hp.x) / 2, Math.min(oy, hp.y) - 0.4, (oz + hp.z) / 2]
      views.pair.w = Math.max(3.6, Math.abs(ox - hp.x) + 2.6)
      views.pair.h = views.pair.w * 0.72
      if (st === 'walk' || st === 'trudge') {
        views.walk.at = [(ox + hp.x) / 2, (oy + hp.y) / 2 - 0.2, 0]
        views.trudge.at = [hp.x + 0.6, hp.y - 0.45, hp.z]
        views.climb.at = [ox + 9, roadB(ox + 9) + 2.2, -0.5]
      }
      if (st === 'cornice') views.gorge.at = [(ox + hp.x) / 2 + 1, 3.2, -0.6]
    }
    ipp.head.getWorldPosition(hp)
    bread.getWorldPosition(bw)
    views.loaf.at = [bw.x, bw.y + 0.05, bw.z]
    // метка хлеба — на самом хлебе (движок читает её точку каждый кадр)
    const hot = road3d.hotspots.loaf
    hot[0] = bw.x
    hot[1] = bw.y + 0.06
    hot[2] = bw.z
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Спозаранку… ночью шел дождь»: свежее, влажное утро
  morning: {
    sky: ['#7e98b2', '#c8d0cc', '#eae0c8'],
    sun: { dir: [0.75, 0.38, 0.55], color: '#ffeccc', power: 2.6 },
    hemi: { sky: '#d0d8dc', ground: '#5a5444', power: 1.2 },
    fog: { color: '#d4d6cc', density: 0.001 },
    exposure: 1.22,
    sat: 0.48,
    vignette: 0.42,
  },
  // «сияющие под солнцем ледяные вершины»
  day: {
    sky: ['#6e8eb0', '#c0cacc', '#e4e0cc'],
    sun: { dir: [0.3, 0.75, 0.6], color: '#fff6e4', power: 3.2 },
    hemi: { sky: '#dadedc', ground: '#5a5440', power: 1.2 },
    fog: { color: '#d6d6c8', density: 0.0009 },
    exposure: 1.18,
    sat: 0.46,
    vignette: 0.4,
  },
  // ущелье к вечеру: солнце ушло за скалы, светятся только вершины
  evening: {
    sky: ['#4a5e7a', '#b2a896', '#e8c08a'],
    sun: { dir: [-0.5, 0.32, 0.7], color: '#ffcc98', power: 2.2 },
    hemi: { sky: '#a8acb4', ground: '#3a3430', power: 1.15 },
    fog: { color: '#a8a096', density: 0.0018 },
    exposure: 1.34,
    sat: 0.5,
    disc: { pos: [-360, 60, -260], r: 8, color: '#ffe0b0', glow: 0.5 },
    vignette: 0.5,
  },
}

const GLOW: Record<string, [string, number]> = {
  morning: ['#fff0dc', 0.12],
  day: ['#ffffff', 0.2],
  evening: ['#ffb27e', 0.4],
}

function lookFrom(cam: V3, target: V3, aspect = 1.12): View3D {
  const dx = cam[0] - target[0]
  const dy = cam[1] - target[1]
  const dz = cam[2] - target[2]
  const d = Math.hypot(dx, dy, dz)
  const h = 2 * d * Math.tan((15 * Math.PI) / 180)
  return { at: target, w: h * aspect, h, yaw: (Math.atan2(dx, dz) * 180) / Math.PI, pitch: (Math.asin(dy / d) * 180) / Math.PI }
}

const views: Record<string, View3D> = {
  // A. мостик и казармы
  wide: { at: [XA + 28, 5, -22], w: 40, h: 22, pitch: 4 },
  bridge: { at: [RIV_A.x, 1.4, BRIDGE_Z], w: 13, h: 7.5, yaw: 8, pitch: 8 },
  barracks: { at: [BAR.x0 + 14, 2.6, BAR.z + 4], w: 22, h: 12, pitch: 6 },
  valley: { at: [RIV_A.x + RIV_A.w / 2 + 46, 5, -52], w: 30, h: 20, yaw: 2, pitch: 2 },
  // B. зелёная долина
  walk: { at: [XB - 10, 1.4, 0], w: 9, h: 6, yaw: 6, pitch: 7 },
  climb: { at: [XB, 2.2, -0.5], w: 14, h: 9, yaw: -62, pitch: 8 },
  loaf: { at: [XB, 0.9, 0.6], w: 0.9, h: 0.7, yaw: 20, pitch: 12 },
  trudge: { at: [XB, 1.2, 0.6], w: 3.2, h: 2.6, yaw: 12, pitch: 6 },
  pair: { at: [XB, 1.3, 0], w: 4.2, h: 3, pitch: 5 },
  terek: { at: [XB + 4, -8.2, 15], w: 18, h: 12, yaw: -8, pitch: 30 },
  peaks: lookFrom([XB - 4, 4, 30], ((p) => [p[0], p[1] - 18, p[2]] as V3)(ridgeTop(RIDGE, 150)), 1.3),
  // C. ущелье
  gorge: { at: [XC - 12, 3.2, -0.6], w: 16, h: 13, yaw: -10, pitch: 4 },
  spiral: { at: [XC + 58, 15, -18], w: 34, h: 28, yaw: -22, pitch: 4 },
  // говорящие — за куклой
  ostap: { at: [XA, 1.8, 0], w: 1.5, h: 1.15 },
  ipp: { at: [XA, 1.7, 0], w: 1.5, h: 1.15 },
}

export const road3d: Scene3D = {
  id: 'road',
  title: 'Военно-Грузинская дорога',
  fov: 30,
  shadow: { center: [XB, 2, -2], size: 30 },
  cast: [OSTAP_DUSTY, IPP_BEGGAR_HAT, SENTRY],
  defaultTime: 'morning',
  times,
  liveViews: true,
  build(k) {
    const P = backdrop(k)
    const ta = partA(k)
    const tb = partB(k)
    partC(k)
    people(k, road3d.views)
    k.anim((_t, dt) => {
      ta.run(dt)
      tb.run(dt)
    })
    k.timed.push((time) => {
      const [c, p] = GLOW[time] ?? ['#000000', 0]
      ridgeGlow(P.snow, c, p)
    })
    // «не то блеск брильянтов»: вершины вспыхивают
    k.fx('glint', 4.5, (p) => {
      P.glints.forEach((s, i) => {
        const ph = Math.max(0, Math.sin((p * 3 - i * 0.18) * Math.PI))
        s.material.opacity = ph * (1 - p * 0.3)
        s.material.rotation = p * 1.5 + i
      })
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(road3d.hotspots)) k.ball(0.08, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    loaf: [XB - 16, 1.0, 0.8],
  },
}
