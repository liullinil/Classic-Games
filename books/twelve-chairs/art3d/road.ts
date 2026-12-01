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
//   Глава XXXIX — южный склон, после Крестового перевала:
//   D. Кайшаурская долина (x ≈ 520): «спустились по зигзагам шоссе в Кайшаурскую долину»; дорога над Арагвой,
//      сверху — петли шоссе, внизу — село с плоскими крышами, стога, стадо, овцы, Арагва.
//   E. Ананур и Мцхет (x ≈ 680–770): «скучные и пыльные места»; крепость Ананур с церковью; Мцхет — собор в стенах,
//      Джвари на горе, «Здесь Кура поворачивала к Тифлису».
//   F. ЗАГЭС (x ≈ 920), вечер: плотина на Куре, станция с высокими окнами, памятник, фонари и их отражения в воде;
//      крестьянин на арбе с парой буйволов.
//
// Время: morning (спозаранку, после дождя) · day · evening (ущелье, к Ларсу) · dusk (ЗАГЭС, огни).
// Флаги:
//   pair = bridge | barracks | valley (A) · walk | trudge (B: идут в гору, Остап впереди) | rest (Киса остановился с хлебом)
//        · cornice (C: идут по карнизу)
//        · zigzag (D: сошли с петель шоссе) | warm (греются на солнце) | aragvi (идут над Арагвой) | faster (повеселели)
//        · dusty (E: пыльная дорога у Ананура) | mtskhet (подходят к Мцхету) · zages (F: у плотины) | arba (едут на арбе)
//   arba = go — арба с крестьянином едет к Тифлису
// Эффекты: glint — ледяные вершины вспыхивают «блеском брильянтов».
// Виды: A — wide, bridge, barracks, valley · B — walk, climb, loaf, trudge, pair, terek, peaks · C — gorge, spiral;
//   D — kaishaur, zigzag, warm, aragvi, herd, faster · E — ananur, dusty, mtskhet, jvari, kura · F — zages, lights,
//   reflect, arba, peasant;
//   говорящие ostap, ipp — за куклой (liveViews).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import { beast, type Beast, type BeastLook } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, speckle, stains } from '../../../src/stage3d/textures'
import { IPP_BEGGAR_HAT, OSTAP_DUSTY } from './cast/ch36'
import { SENTRY } from './cast/ch38'
import { ARBA_MAN } from './cast/ch39'
import { cliffFace, fbm, loaf, ridge, ridgeGlow, ridgeTex, ridgeTop, rockTex, terrain, torrent, type RidgeOpt, type Torrent } from './parts/caucasus'
import { glintSprite, rod } from './parts/shapes'
import { boulder, bush, grassTex, mountain, poplar, roundTree, slopeTex } from './parts/summer'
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

// ═══════════════ глава XXXIX: южный склон ═══════════════

const XD = 520
const XE = 680
const XM = 770
const XF = 920
/** D: дорога над Арагвой — y = 0, z = 0; ниже (+Z) — дно Кайшаурской долины; выше (−Z) — склон с зигзагами. */
const VAL_Y = -11
const slopeD = (x: number, z: number) => (z < -3 ? Math.min(26, Math.pow((-z - 3) * 0.34, 1.12)) + (fbm(x / 12, z / 12, 41) - 0.5) * 2 * Math.min(1, (-z - 3) / 6) : 0)
const valleyD = (x: number, z: number) => {
  const t = Math.min(1, Math.max(0, (z - 3.2) / 9))
  return t * t * (3 - 2 * t) * VAL_Y + (fbm(x / 9, z / 9, 43) - 0.5) * 0.8 * t
}
/** Зигзаги шоссе вниз с перевала — на склоне за дорогой: [xa, za, xb, zb]. */
const ZIGS: [number, number, number, number][] = [
  [XD - 62, -40, XD - 22, -33],
  [XD - 20, -31, XD - 58, -24],
  [XD - 60, -22, XD - 20, -15],
  [XD - 18, -13, XD - 56, -7],
]
/** F: Кура течёт вдоль X за дорогой; плотина поперёк — у DAM_X; станция — на том берегу. */
const KURA = { z0: -4, z1: -30, y: -2.2 }
const DAM_X = XF + 12
const BUFFALO: BeastLook = { kind: 'calf', coat: '#2a2420', muzzle: '#4a3e34' }
const COW_A: BeastLook = { kind: 'calf', coat: '#7a5a3e', muzzle: '#d8c8b0' }
const COW_B: BeastLook = { kind: 'calf', coat: '#d8ccb4', muzzle: '#8a6a50' }

/** Пыльная дорога равнины: светлая, сухая. */
function dustRoadTex(): THREE.CanvasTexture {
  return canvasTex('road-dust', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b4a688'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 26, 0.2, 0.45)
    for (let i = 0; i < 5000; i++) {
      const v = 0.82 + rnd() * 0.32
      ctx.fillStyle = `rgba(${Math.round(186 * v)},${Math.round(172 * v)},${Math.round(142 * v)},0.6)`
      ctx.fillRect(rnd() * w, rnd() * h, 1.5 + rnd() * 2, 1.5 + rnd() * 2)
    }
    speckle(ctx, w, h, rnd, 2000, 0.08)
  })
}

/** Наклонный отрезок шоссе (уступ в склоне). */
function legBox(k: Kit, m: THREE.Material, a: V3, b: V3, wid: number, parent: THREE.Object3D): void {
  const dx = b[0] - a[0]
  const dz = b[2] - a[2]
  const flat = Math.hypot(dx, dz)
  const len = Math.hypot(flat, b[1] - a[1])
  const sh = k.box(len, 1.2, wid, m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.04 - 1.2, (a[2] + b[2]) / 2, { parent, cast: false })
  sh.rotation.set(0, Math.atan2(-dz, dx), Math.atan2(b[1] - a[1], flat))
}

/** Плоскокрыший каменный дом долины. */
function flatHouse(k: Kit, M: { stone: THREE.Material; roof: THREE.Material; dark: THREE.Material }, parent: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, ry = 0): void {
  const g = k.group(x, y, z, { parent, ry })
  k.box(w, h + 0.8, 4.5, M.stone, 0, -0.8, -2.25, { parent: g })
  k.box(w + 0.4, 0.3, 4.9, M.roof, 0, h, -2.25, { parent: g })
  k.box(0.8, 1.6, 0.05, M.dark, -w * 0.2, 0, 0.02, { parent: g, cast: false })
  k.box(0.5, 0.5, 0.05, M.dark, w * 0.25, 1.1, 0.02, { parent: g, cast: false })
}

/** Кайшаурская долина: дорога над Арагвой, зигзаги шоссе сверху, внизу — село, стада, Арагва. */
function partD(k: Kit): { aragvi: Torrent; herd: Beast[] } {
  const g = k.group()
  const slope = k.texN(slopeTex('road-d', '#6a7a42'), 1, 1, { rough: 1 })
  const grass = k.texN(grassTex('road-d', '#6e7e44'), 1, 1, { rough: 1 })
  terrain(k, { x0: XD - 80, x1: XD + 80, z0: -110, z1: -2.6, step: 3, tile: 14, h: slopeD, mat: slope, parent: g })
  terrain(k, { x0: XD - 80, x1: XD + 80, z0: 2.6, z1: 70, step: 3, tile: 10, h: valleyD, mat: grass, parent: g })
  const rm = k.texN(wetRoadTex(), 160 / 5, 1, { rough: 0.8 })
  k.plane(160, 5.2, rm, XD, 0.012, 0, { rx: -90, receive: true, parent: g })
  const post = k.mat('#e6e0d0', { rough: 0.8 })
  for (let x = XD - 78; x <= XD + 78; x += 4) k.box(0.22, 0.6, 0.22, post, x, 0, 2.7, { parent: g, cast: false })
  // зигзаги шоссе вниз — к дороге
  const sh = k.texN(wetRoadTex(), 8, 1, { rough: 0.8 })
  const yAt = (x: number, z: number) => slopeD(x, z) + 0.15
  for (const [xa, za, xb, zb] of ZIGS) legBox(k, sh, [xa, yAt(xa, za), za], [xb, yAt(xb, zb), zb], 3.6, g)
  legBox(k, sh, [ZIGS[3][2], yAt(ZIGS[3][2], ZIGS[3][3]), ZIGS[3][3]], [XD - 64, 0.02, -1.6], 4, g)
  k.bake(g)
  // село на дне долины, стога, тополя
  const M = { stone: k.tex(rockTex('road-d-house', '#8a8070'), [1.6, 1.6], { rough: 0.95 }), roof: k.mat('#6a604c', { rough: 1 }), dark: k.mat('#1e1a16', { rough: 0.9 }) }
  const vg = k.group()
  for (const [x, z, w, hh, ry] of [[XD - 16, 22, 6, 2.6, 8], [XD - 6, 24, 5, 2.6, -6], [XD + 6, 21.5, 6, 2.8, 4], [XD + 18, 23, 6, 2.6, -10], [XD - 28, 24, 5, 2.5, 12]] as const)
    flatHouse(k, M, vg, x, valleyD(x, z) - 0.1, z, w, hh, ry)
  const hay = k.mat('#b8a060', { rough: 1 })
  for (const [x, z] of [[XD - 22, 26.5], [XD - 2, 27], [XD + 12, 26], [XD + 26, 27.5]] as const) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.4, 9), hay)
    c.position.set(x, valleyD(x, z) + 1.1, z)
    c.castShadow = true
    vg.add(c)
  }
  k.bake(vg)
  for (const [x, z, hh, s] of [[XD - 34, 24, 13, 61], [XD - 31, 27, 12, 62], [XD + 30, 24, 14, 63], [XD + 34, 28, 12, 64]] as const) {
    const t = poplar(k, x, z, hh, { seed: s, noBake: true })
    t.position.y = valleyD(x, z) - 0.2
    k.bake(t)
  }
  // стадо: коровы и овцы на лугу
  const herd: Beast[] = []
  for (const [x, z, ry, L] of [[XD - 10, 30, 0.4, COW_A], [XD - 6, 31.5, 2.6, COW_B], [XD + 4, 29.5, 1.2, COW_A], [XD + 9, 31, -0.6, COW_B]] as const) {
    const b = beast(k, L, x, z)
    b.root.position.y = valleyD(x, z)
    b.root.rotation.y = ry
    herd.push(b)
  }
  const wool = k.mat('#e8e2d2', { rough: 1 })
  const sheep = k.group()
  for (let i = 0; i < 9; i++) {
    const x = XD + 14 + (i % 3) * 1.3 + Math.sin(i) * 0.4
    const z = 29 + Math.floor(i / 3) * 1.1
    k.ball(0.32, wool, x, valleyD(x, z) + 0.36, z, { parent: sheep, scale: [1.3, 0.8, 0.85], seg: 8 })
    k.ball(0.12, k.mat('#3a3028', { rough: 0.9 }), x + 0.42, valleyD(x, z) + 0.44, z, { parent: sheep, seg: 6 })
  }
  k.bake(sheep)
  const aragvi = torrent(k, { x: XD, z: 16, len: 160, wid: 6, y: VAL_Y + 0.25, dir: 1, speed: 2.6 })
  // сады у домов, позади — снежный хребет, с которого спустились
  for (const [x, z, hh, sd] of [[XD - 22, 20, 7, 92], [XD - 10, 19.5, 6, 93], [XD + 12, 19, 7, 94], [XD + 24, 20.5, 6, 95], [XD - 34, 21, 7, 96]] as const) {
    const t = roundTree(k, x, z, hh, { seed: sd, leaf: '#6a8a4a', noBake: true })
    t.position.y = valleyD(x, z) - 0.2
    k.bake(t)
  }
  ridge(k, { x: XD, z: -300, w: 600, d: 150, h: 130, y: 20, peaks: 7, seed: 97, tile: 100, tex: ridgeTex('road-kaishaur', { rock: '#5a5a54', snow: 0.5, grass: 0.3 }) })
  // скальные выходы и кусты на склоне над дорогой
  const rock = k.mat('#7a7468', { rough: 0.95 })
  for (const [x, z, r, sd] of [[XD - 30, -18, 2.2, 81], [XD + 4, -26, 3, 82], [XD + 30, -14, 1.8, 83], [XD - 8, -46, 4, 84], [XD + 40, -40, 3.4, 85], [XD - 50, -50, 3, 86]] as const) boulder(k, rock, x, slopeD(x, z), z, r, { seed: sd, scale: [1.4, 0.8, 1] })
  for (const [x, z, r, sd] of [[XD - 20, -9, 1.2, 87], [XD + 12, -10, 1.4, 88], [XD + 24, -22, 1.6, 89], [XD - 40, -30, 1.5, 90], [XD + 52, -24, 1.4, 91]] as const) {
    const b = bush(k, x, z, r, { seed: sd, noBake: true })
    b.position.y = slopeD(x, z) - 0.2
    k.bake(b)
  }
  return { aragvi, herd }
}

/** Ананур и Мцхет: пыльная дорога, крепость с церковью; древняя столица — собор в стенах, Джвари на горе, Кура. */
function partE(k: Kit): Torrent {
  const g = k.group()
  const dry = k.texN(grassTex('road-e', '#8a8458'), 1, 1, { rough: 1 })
  terrain(k, { x0: XE - 70, x1: XM + 70, z0: -150, z1: -2.6, step: 4, tile: 12, h: (x, z) => (z < -6 ? Math.pow((-z - 6) * 0.16, 1.2) + (fbm(x / 16, z / 16, 47) - 0.5) * 2.4 * Math.min(1, (-z - 6) / 10) : 0), mat: dry, parent: g })
  terrain(k, { x0: XE - 70, x1: XM + 70, z0: 2.6, z1: 60, step: 4, tile: 12, h: (x, z) => -Math.min(1, (z - 2.6) / 10) * 3 + (fbm(x / 12, z / 12, 49) - 0.5) * 0.6, mat: dry, parent: g })
  k.plane(XM - XE + 140, 5.2, k.texN(dustRoadTex(), (XM - XE + 140) / 5, 1, { rough: 0.95 }), (XE + XM) / 2, 0.012, 0, { rx: -90, receive: true, parent: g })
  k.bake(g)
  // Ананур: крепостные стены с зубцами, две башни, церковь с конической главой
  const stone = k.tex(rockTex('road-ananur', '#a89a80'), [1.6, 1.6], { rough: 0.95 })
  const roofM = k.mat('#6a6458', { rough: 0.9 })
  const an = k.group(XE - 14, 0, -26)
  k.box(22, 7, 0.9, stone, 0, 0, 0, { parent: an })
  for (let x = -10.5; x <= 10.5; x += 1.4) k.box(0.7, 0.8, 0.9, stone, x, 7, 0, { parent: an })
  for (const x of [-11.5, 11.5]) {
    k.box(3.2, 11, 3.2, stone, x, 0, 0.2, { parent: an })
    const c = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.8, 4), roofM)
    c.position.set(x, 12.4, 0.2)
    c.rotation.y = Math.PI / 4
    an.add(c)
  }
  k.box(7, 7.5, 9, stone, 1, 0, -6, { parent: an })
  k.cyl(1.4, 1.4, 3.2, stone, 1, 7.5, -6, { parent: an, seg: 12 })
  const dome = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.6, 12), roofM)
  dome.position.set(1, 12.0, -6)
  an.add(dome)
  k.bake(an)
  // Мцхет: Светицховели в стенах — крестовокупольный собор с высоким барабаном
  const sv = k.group(XM + 4, 0, -38)
  const tuff = k.tex(rockTex('road-mtskhet', '#c8bc9c'), [1.8, 1.8], { rough: 0.9 })
  k.box(16, 13, 26, tuff, 0, 0, 0, { parent: sv })
  k.box(26, 10, 12, tuff, 0, 0, 0, { parent: sv })
  for (const s of [-1, 1]) {
    const r = k.box(9.4, 0.4, 27, roofM, s * 4.0, 15.2, 0, { parent: sv })
    r.rotation.z = -s * 30 * (Math.PI / 180)
  }
  k.cyl(2.8, 3.0, 9, tuff, 0, 13, 0, { parent: sv, seg: 14 })
  const cone = new THREE.Mesh(new THREE.ConeGeometry(3.3, 4.6, 14), roofM)
  cone.position.set(0, 24.3, 0)
  sv.add(cone)
  for (const [x, z, w, d] of [[0, 20, 44, 1.2], [0, -20, 44, 1.2], [-22, 0, 1.2, 40], [22, 0, 1.2, 40]] as const) k.box(w, 6, d, stone, x, 0, z, { parent: sv })
  k.bake(sv)
  // Джвари на горе слева, над слиянием рек
  mountain(k, XM - 40, -130, 62, 48, { seed: 13, color: '#6e6c4c', groves: 40 })
  const jv = k.group(XM - 40, 47, -130)
  k.box(8, 6, 8, tuff, 0, 0, 0, { parent: jv })
  k.box(12, 4.5, 4, tuff, 0, 0, 0, { parent: jv })
  k.cyl(2, 2, 3, tuff, 0, 6, 0, { parent: jv, seg: 10 })
  const jc = new THREE.Mesh(new THREE.ConeGeometry(2.3, 3, 10), roofM)
  jc.position.set(0, 10.5, 0)
  jv.add(jc)
  k.bake(jv)
  // холмы за Ананурам — склоны в лесу
  mountain(k, XE - 30, -110, 70, 36, { seed: 15, color: '#6a6e48', groves: 50 })
  mountain(k, XE + 40, -150, 80, 42, { seed: 17, color: '#706e4a', groves: 40 })
  // Кура перед городом — поворачивает к Тифлису
  const kura = torrent(k, { x: XM + 10, z: 18, len: 180, wid: 14, y: -2.6, dir: 1, speed: 1.8 })
  // снежный хребет позади — уходящий Кавказ
  ridge(k, { x: (XE + XM) / 2 + 40, z: -480, w: 700, d: 170, h: 120, y: 0, peaks: 6, seed: 81, tile: 100, tex: ridgeTex('road-south', { rock: '#6a6a60', snow: 0.62, grass: 0.35 }) })
  for (const [x, z, hh, s] of [[XE + 8, -8, 13, 71], [XE + 30, -9, 12, 72], [XM - 18, -8, 14, 73], [XM + 26, -9, 13, 74]] as const) poplar(k, x, z, hh, { seed: s })
  return kura
}

interface Zages {
  windows: THREE.Mesh[]
  refl: THREE.Group
  kura: Torrent
  tail: Torrent
  arba: THREE.Group
  wheels: THREE.Group[]
  oxen: Beast[]
}

/** ЗАГЭС на Куре: плотина с быками, здание станции с высокими окнами, памятник, огни и их дрожащие отражения; арба. */
function partF(k: Kit): Zages {
  const g = k.group()
  const grass = k.texN(grassTex('road-f', '#5e6a44'), 1, 1, { rough: 1 })
  terrain(k, { x0: XF - 70, x1: XF + 70, z0: 2.6, z1: 40, step: 4, tile: 10, h: (x, z) => (fbm(x / 10, z / 10, 51) - 0.5) * 0.6 + (z > 20 ? (z - 20) * 0.2 : 0), mat: grass, parent: g })
  terrain(k, { x0: XF - 70, x1: XF + 70, z0: -90, z1: KURA.z1 - 2, step: 4, tile: 10, h: (x, z) => (z < -40 ? (-z - 40) * 0.5 : 0) + (fbm(x / 10, z / 10, 53) - 0.5) * 0.8, mat: grass, parent: g })
  k.plane(140, 5.2, k.texN(dustRoadTex(), 140 / 5, 1, { rough: 0.95 }), XF, 0.012, 0, { rx: -90, receive: true, parent: g })
  // береговые стенки
  const conc = k.mat('#a8a49a', { rough: 0.85 })
  k.box(140, 2.4, 0.6, conc, XF, KURA.y - 0.2, KURA.z0 + 0.3, { parent: g })
  k.box(140, 2.4, 0.6, conc, XF, KURA.y - 0.2, KURA.z1 - 0.3, { parent: g })
  k.bake(g)
  // плотина: гребень с быками и затворами, мостик с фонарями
  const dam = k.group(DAM_X, 0, (KURA.z0 + KURA.z1) / 2)
  k.box(3.2, 2.6, KURA.z0 - KURA.z1, conc, 0, KURA.y - 0.4, 0, { parent: dam })
  for (let z = -12; z <= 12; z += 4) {
    k.box(3.6, 5.6, 1.0, conc, 0, KURA.y - 0.4, z, { parent: dam })
    k.box(1.2, 2.2, 3.0, k.mat('#3a3a3a', { rough: 0.5, metal: 0.5 }), -0.6, KURA.y + 2.2, z + 2, { parent: dam })
  }
  k.box(3.8, 0.3, KURA.z0 - KURA.z1 + 1, conc, 0, 3.0, 0, { parent: dam })
  k.bake(dam)
  // здание станции: высокие окна в переплётах — «Стекло, вода и электричество»
  const st = k.group(DAM_X + 8, 0, KURA.z1 - 12)
  const wall = k.tex(plaster('#d8d0bc', { worn: 0.4, key: 'road-zages' }), [3, 3], { rough: 0.9 })
  k.box(26, 12, 10, wall, 0, 0, 0, { parent: st })
  k.box(27, 0.6, 11, k.mat('#8a8478', { rough: 0.8 }), 0, 12, 0, { parent: st })
  k.bake(st)
  const windows: THREE.Mesh[] = []
  for (let i = 0; i < 7; i++) windows.push(k.plane(2.2, 7.4, k.mat('#2a3236', { rough: 0.2, metal: 0.3 }), DAM_X + 8 - 10.5 + i * 3.5, 5.2, KURA.z1 - 6.96))
  // памятник у плотины: фигура с протянутой рукой на высоком постаменте
  const mon = k.group(DAM_X - 2.6, 0, KURA.z0 + 1.8)
  const granite = k.mat('#6a6862', { rough: 0.6 })
  const bronze = k.mat('#4a4a44', { rough: 0.5, metal: 0.5 })
  k.box(1.6, 4.2, 1.6, granite, 0, 0, 0, { parent: mon })
  k.cyl(0.32, 0.42, 1.8, bronze, 0, 4.2, 0, { parent: mon, seg: 10 })
  k.ball(0.22, bronze, 0, 6.2, 0, { parent: mon, seg: 10 })
  rod(k, [0.1, 5.7, 0], [0.9, 6.1, 0.5], 0.08, bronze, mon, 6)
  k.bake(mon)
  // фонари по гребню плотины
  const lampM = k.glow('#ffe2a8')
  for (let z = KURA.z1 + 2; z <= KURA.z0 - 1; z += 5) {
    k.cyl(0.05, 0.07, 2.2, k.mat('#24211e', { rough: 0.5, metal: 0.4 }), DAM_X + 1.6, 3.3, z, { seg: 6 })
    k.ball(0.18, lampM, DAM_X + 1.6, 5.6, z, { seg: 8, cast: false })
  }
  // Кура: выше плотины — гладь, ниже — бурлит
  const kura = torrent(k, { x: XF - 30, z: (KURA.z0 + KURA.z1) / 2, len: 80, wid: KURA.z0 - KURA.z1, y: KURA.y + 0.9, dir: 1, speed: 1.2 })
  const tail = torrent(k, { x: XF + 52, z: (KURA.z0 + KURA.z1) / 2, len: 80, wid: KURA.z0 - KURA.z1, y: KURA.y, dir: 1, speed: 4.2 })
  // отражения огней — дрожащие полосы по воде: от окон станции и от фонарей
  const refl = k.group()
  const rm = k.glow('#f2c870', 0.5)
  for (let i = 0; i < 7; i++) k.plane(1.2, 9, rm, DAM_X + 8 - 10.5 + i * 3.5, KURA.y + 0.05, KURA.z1 + 5, { parent: refl, rx: -90 })
  for (let z = KURA.z1 + 2; z <= KURA.z0 - 1; z += 5) k.plane(0.5, 4, rm, DAM_X + 4.2, KURA.y + 0.06, z, { parent: refl, rx: -90, rz: 90 })
  refl.visible = false
  // дальние горы у Тифлиса
  ridge(k, { x: XF + 60, z: -420, w: 700, d: 160, h: 70, y: 0, peaks: 6, seed: 83, tile: 90, tex: ridgeTex('road-tbilisi-hills', { rock: '#5a5a50', snow: 0.99, grass: 0.6, tongues: 0 }) })
  // арба: два огромных колеса, длинный кузов с плетёными бортами, дышло с ярмом, пара буйволов
  const arba = k.group(XF - 40, 0, 0.6)
  const ag = k.group(0, 0, 0, { parent: arba })
  const wood = k.mat('#6a5038', { rough: 0.85 })
  k.box(3.6, 0.12, 1.2, wood, -0.2, 1.0, 0, { parent: ag })
  for (const s of [-1, 1]) {
    k.box(3.6, 0.5, 0.06, k.mat('#8a7048', { rough: 0.95 }), -0.2, 1.12, s * 0.6, { parent: ag })
    for (let x = -1.9; x <= 1.5; x += 0.3) k.box(0.04, 0.6, 0.04, wood, x, 1.1, s * 0.6, { parent: ag, cast: false })
  }
  rod(k, [1.6, 1.0, 0], [4.2, 0.9, 0], 0.06, wood, ag, 6)
  k.box(0.14, 0.14, 1.6, wood, 4.0, 1.2, 0, { parent: ag })
  k.bake(ag)
  const wheels: THREE.Group[] = []
  for (const s of [-1, 1]) {
    const w = k.group(-0.4, 0.85, s * 0.78, { parent: arba })
    w.add(new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.07, 6, 24), wood))
    for (let i = 0; i < 4; i++) {
      const spk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.7, 0.06), wood)
      spk.rotation.z = (i / 4) * Math.PI
      w.add(spk)
    }
    wheels.push(w)
  }
  const oxen = [-1, 1].map((s) => {
    const b = beast(k, BUFFALO, 3.4, s * 0.42, { parent: arba })
    b.root.rotation.y = Math.PI
    return b
  })
  // фонарь на арбе — ночь, едут к Тифлису
  rod(k, [1.9, 1.1, -0.5], [1.9, 2.2, -0.5], 0.02, wood, arba, 4)
  k.ball(0.09, k.glow('#ffd08a'), 1.9, 2.1, -0.5, { parent: arba, seg: 8, cast: false })
  const lantern = new THREE.PointLight(new THREE.Color('#ffc070'), 7, 9, 1.4)
  lantern.position.set(1.9, 2.1, -0.3)
  arba.add(lantern)
  // фонари у станции
  for (const [x, z] of [[DAM_X - 8, -2.4], [DAM_X + 6, -2.4]] as const) {
    const l = new THREE.PointLight(new THREE.Color('#ffd49a'), 8, 18, 1.3)
    l.position.set(x, 5, z)
    k.root.add(l)
    k.timed.push((_t, lit) => (l.intensity = lit ? 8 : 0))
    k.cyl(0.06, 0.08, 4.8, k.mat('#24211e', { rough: 0.5, metal: 0.4 }), x, 0, z + 0.3, { seg: 6 })
    k.ball(0.2, k.glow('#ffe2a8'), x, 5, z + 0.3, { seg: 8, cast: false })
  }
  arba.visible = false
  return { windows, refl, kura, tail, arba, wheels, oxen }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, Z: Zages): void {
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

  // гл. XXXIX: крестьянин на арбе
  const peasant = doll(k, ARBA_MAN, 0, 0, STAND)
  Z.arba.add(peasant.root)
  peasant.place(1.5, 0, 90).set({ ...STAND, sit: true, seat: 1.12, armL: [60, -6, 50, -20], armR: [60, 6, 50, 20], head: [0, -4, 0] })
  peasant.root.position.y = 0

  const cue = new Cue()
  let st = '-'
  let walking = false
  let onArba = false
  const toWorld = () => {
    for (const d of [ostap, ipp]) if (d.root.parent !== k.root) k.root.add(d.root)
  }
  const setPair = (s: string) => {
    if (s === st) return
    st = s
    const id = cue.next()
    walking = false
    onArba = false
    toWorld()
    ostap.root.visible = ipp.root.visible = s !== ''
    // хлеб с колбасой унёс отец Федор (гл. XXXVIII) — в главе XXXIX хлеба нет
    const ch39 = ['zigzag', 'warm', 'aragvi', 'faster', 'dusty', 'mtskhet', 'zages', 'arba'].includes(s)
    bread.visible = s !== 'bridge' && !ch39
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
    } else if (s === 'zigzag') {
      // «спустились по зигзагам шоссе в Кайшаурскую долину»: сошли с последней петли на дорогу
      at(ostap, XD - 62, -0.6, 90, { armL: HIP, head: [-30, -6, 0] })
      at(ipp, XD - 64.5, 0.3, 90, { bow: 10, head: [0, 10, 0] })
      void ostap.walkTo(XD - 36, -0.6, 0.9)
      void ipp.walkTo(XD - 38.6, 0.3, 0.8)
    } else if (s === 'warm') {
      // «Тут было жаркое солнце, и кости компаньонов… быстро отогрелись»
      at(ostap, XD - 30, -0.4, 160, { armL: [170, 30, 20, 0], armR: [170, -30, 20, 0], head: [0, -30, 0] })
      at(ipp, XD - 31.6, 0.4, 150, { bow: -8, armL: ARMS.back, armR: ARMS.back, head: [0, -24, 0] })
    } else if (s === 'aragvi' || s === 'faster') {
      // «Путники шли над Арагвой»; «Повеселевшие концессионеры пошли быстрее»
      walking = s === 'aragvi'
      const fast = s === 'faster'
      const loop = async (): Promise<void> => {
        at(ostap, XD - 14, -0.4, 90, { armL: fast ? [40, 10, 30, 0] : HIP, armR: fast ? [20, -10, 30, 0] : [30, -20, 40, 0], head: [0, -6, 0] })
        at(ipp, XD - 16.4, 0.5, 90, { bow: fast ? 2 : 8, armL: [10, 6, 30, 0], head: [0, fast ? -4 : 8, 0] })
        void ostap.walkTo(XD + 18, -0.4, fast ? 1.15 : 0.8)
        await ipp.walkTo(XD + 15.6, 0.5, fast ? 1.1 : 0.72)
        if (cue.live(id)) return loop()
      }
      void loop()
    } else if (s === 'dusty') {
      // «миновав скучные и пыльные места: Ананур, Душет и Цилканы»
      at(ostap, XE - 16, -0.5, 90, { armL: HIP, armR: [20, -10, 30, 0], bow: 6, head: [0, 6, 0] })
      at(ipp, XE - 18.4, 0.4, 90, { bow: 16, lean: 6, head: [0, 16, 0] })
      void ostap.walkTo(XE + 12, -0.5, 0.7)
      void ipp.walkTo(XE + 9.6, 0.4, 0.62)
    } else if (s === 'mtskhet') {
      // «путники подошли к Мцхету — древней столице Грузии»
      at(ostap, XM - 26, -0.5, 90, { armL: HIP, head: [-20, -12, 0] })
      at(ipp, XM - 28.4, 0.4, 90, { bow: 8, head: [-10, -6, 0] })
      void ostap.walkTo(XM - 8, -0.5, 0.7)
      void ipp.walkTo(XM - 10.4, 0.4, 0.62)
    } else if (s === 'zages') {
      // «Вечером путники миновали ЗАГЭС»: остановились у плотины, смотрят на огни
      at(ostap, DAM_X - 6, -0.6, -170, { armL: HIP, armR: [60, -20, 30, 0], head: [0, -10, 0] })
      at(ipp, DAM_X - 7.6, 0.2, -160, { bow: 4, armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] })
    } else if (s === 'arba') {
      // «привез их на арбе в Тифлис»: сидят на арбе позади крестьянина, свесив ноги
      onArba = true
      Z.arba.add(ostap.root, ipp.root)
      ostap.place(-1.2, 0.3, 0).set({ ...STAND, sit: true, seat: 1.1, armL: HIP, armR: ARMS.lap, head: [-20, -4, 0] })
      ipp.place(-0.4, -0.3, 0).set({ ...STAND, sit: true, seat: 1.1, armL: ARMS.lap, armR: ARMS.lap, head: [20, 10, 0], bow: 10 })
      ostap.root.position.y = ipp.root.position.y = 0
    }
  }
  let arbaOn = false
  let arbaS = 0
  k.flagHooks.push((f: Flags) => {
    setPair(f.pair ?? '')
    sentry.root.visible = f.pair === 'bridge' || f.pair === 'barracks'
    const go = f.arba === 'go'
    if (go && !arbaOn) arbaS = 0
    arbaOn = go
    Z.arba.visible = go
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
  k.anim((t, dt) => {
    // арба с крестьянином катит к Тифлису; буйволы шагают
    if (arbaOn) {
      arbaS += dt * 1.3
      const x = XF - 40 + arbaS
      Z.arba.position.set(x, 0, 0.6)
      for (const w of Z.wheels) w.rotation.z = -arbaS / 0.85
      for (const b of Z.oxen) b.walk = 1
      views.arba.at = [x + 0.6, 1.6, 0.6]
      views.peasant.at = [x + 1.5, 1.9, 0.6]
    }
    // по дороге в гору — ноги на дороге; на мостике — на настиле
    for (const d of onArba ? [] : [ostap, ipp]) {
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
      if (st === 'aragvi' || st === 'faster') views.faster.at = [(ox + hp.x) / 2, 1.3, 0.2]
      if (st === 'dusty') views.dusty.at = [(ox + hp.x) / 2 + 1, 1.6, 0]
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
  // гл. XXXIX: «Вечером путники миновали ЗАГЭС… Стекло, вода и электричество сверкали различными огнями»
  dusk: {
    sky: ['#141c2c', '#3a3e4c', '#7a6654'],
    sun: { dir: [0.6, 0.2, -0.7], color: '#c8a890', power: 0.9 },
    hemi: { sky: '#5a6478', ground: '#1c1a16', power: 1.25 },
    fog: { color: '#2a2c34', density: 0.0024 },
    exposure: 1.85,
    sat: 0.44,
    stars: 0.5,
    lit: true,
    ink: '#08080a',
    paper: '#e4d8c6',
    vignette: 0.6,
  },
}

const GLOW: Record<string, [string, number]> = {
  morning: ['#fff0dc', 0.12],
  day: ['#ffffff', 0.2],
  evening: ['#ffb27e', 0.4],
  dusk: ['#000000', 0],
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
  // D. Кайшаурская долина
  kaishaur: { at: [XD - 10, 10, -20], w: 64, h: 40, yaw: 6, pitch: 0, near: 10 },
  zigzag: { at: [XD - 50, 5, -16], w: 44, h: 28, yaw: 12, pitch: 3, near: 6 },
  warm: { at: [XD - 30.8, 1.2, 0], w: 3.6, h: 2.6, yaw: 10, pitch: 6 },
  aragvi: { at: [XD, -4, 8], w: 34, h: 22, yaw: -6, pitch: 3, near: 6 },
  herd: { at: [XD + 2, VAL_Y + 1.2, 30.5], w: 15, h: 8.5, yaw: 4, pitch: 12, near: 3 },
  faster: { at: [XD, 1.3, 0.2], w: 6, h: 4, yaw: 10, pitch: 6 },
  // E. Ананур, Мцхет
  ananur: { at: [XE - 14, 6, -24], w: 34, h: 20, yaw: 6, pitch: 5, near: 6 },
  dusty: { at: [XE, 1.6, 0], w: 9, h: 6, yaw: 8, pitch: 6 },
  mtskhet: { at: [XM - 4, 10, -34], w: 52, h: 32, yaw: -4, pitch: 4, near: 8 },
  jvari: { at: [XM - 40, 40, -130], w: 90, h: 56, yaw: 6, pitch: 2, near: 20 },
  kura: { at: [XM + 10, -1.6, 16], w: 40, h: 22, yaw: -10, pitch: 14, near: 6 },
  // F. ЗАГЭС
  zages: { at: [DAM_X + 2, 3.2, -16], w: 32, h: 20, yaw: -14, pitch: 6, near: 6 },
  lights: { at: [DAM_X + 8, 5, KURA.z1 - 7], w: 20, h: 12, yaw: -6, pitch: 4, near: 6 },
  reflect: { at: [DAM_X + 6, KURA.y + 1, KURA.z1 + 8], w: 18, h: 11, yaw: -10, pitch: 20, near: 4 },
  arba: { at: [XF - 39, 1.6, 0.6], w: 8, h: 5, yaw: 10, pitch: 8 },
  peasant: { at: [XF - 38.5, 1.9, 0.6], w: 2.4, h: 1.8, yaw: 30, pitch: 6 },
  // говорящие — за куклой
  ostap: { at: [XA, 1.8, 0], w: 1.5, h: 1.15 },
  ipp: { at: [XA, 1.7, 0], w: 1.5, h: 1.15 },
}

export const road3d: Scene3D = {
  id: 'road',
  title: 'Военно-Грузинская дорога',
  fov: 30,
  shadow: { center: [XB, 2, -2], size: 30 },
  shadowFollow: true,
  cast: [OSTAP_DUSTY, IPP_BEGGAR_HAT, SENTRY, ARBA_MAN],
  beasts: [BUFFALO, COW_A, COW_B],
  defaultTime: 'morning',
  times,
  liveViews: true,
  build(k) {
    const P = backdrop(k)
    const ta = partA(k)
    const tb = partB(k)
    partC(k)
    // гл. XXXIX: южный склон
    const D = partD(k)
    const kura = partE(k)
    const Z = partF(k)
    people(k, road3d.views, Z)
    k.anim((t, dt) => {
      ta.run(dt)
      tb.run(dt)
      D.aragvi.run(dt)
      kura.run(dt)
      Z.kura.run(dt)
      Z.tail.run(dt)
      // отражения огней дрожат в быстро бегущей Куре
      if (Z.refl.visible) Z.refl.children.forEach((m, i) => (m.scale.x = 0.7 + Math.sin(t * 7 + i * 1.7) * 0.3))
    })
    k.timed.push((_time, lit) => {
      const on = k.glow('#f2c261', 0.95)
      const off = k.mat('#2a3236', { rough: 0.2, metal: 0.3 })
      for (const w of Z.windows) w.material = lit ? on : off
      Z.refl.visible = lit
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
