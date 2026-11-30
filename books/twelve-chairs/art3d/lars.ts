// Станция Ларс и бедный духан — в объёме (глава XXXVIII «Под облаками»).
// «Спираль дороги завивалась кверху, и вечером концессионеры очутились на станции Ларс, в тысяче метров над уровнем
// моря. Переночевали в бедном духане бесплатно и даже получили по стакану молока, прельстив хозяина и его гостей
// карточными фокусами. Утро было так прелестно, что даже Ипполит Матвеевич, спрыснутый горным воздухом, зашагал
// бодрее вчерашнего».
//
// Зритель смотрит из +Z в −Z.
//   A. Ларс (x ≈ 0): дорога вдоль X; за ней — каменный дом почтовой станции с доской «СТАНЦИЯ ЛАРС» и низкий духан
//      с плоской земляной крышей, деревянной галерейкой и вывеской «ДУХАН»; позади — отвесная стена ущелья, впереди,
//      внизу, — Терек. Вечером в окошке духана огонь.
//   B. Духан изнутри (x ≈ 110, в стороне от земли участка A — пол не совпадает с землёй), в разрезе: каменные стены, закопчённые балки, очаг с огнём, стойка с бочонком и
//      кувшинами, бурдюк на стене, лампа; низкий стол со скамьями. За столом — гости-горцы, хозяин; Остап показывает
//      карточные фокусы, Киса сидит у стены над стаканом молока.
//
// Время: evening (приход) · night (духан) · morning («Утро было так прелестно»).
// Флаги:
//   pair = arrive (A: подходят по дороге к духану) | morning (A: выходят утром, Киса шагает бодро)
//   dukhan = tricks (B: фокусы — карта взлетает, гости смотрят) | milk (хозяин ставит молоко) | sleep (спят на скамьях)
// Виды: A — wide, station, dukhan, morning · B — inside, tricks, cards, milk, guests, host; говорящие ostap, ipp.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit } from '../../../src/stage3d/kit'
import { planks, plaster, signTex } from '../../../src/stage3d/textures'
import { IPP_BEGGAR_HAT, OSTAP_DUSTY } from './cast/ch36'
import { DUKHANSHIK, GUESTS } from './cast/ch38'
import { cliffFace, fbm, ridge, ridgeGlow, ridgeTex, rockTex, terrain, torrent, type Torrent } from './parts/caucasus'
import { rod } from './parts/shapes'
import { bush, faceTo, glass, grassTex, gravelTex, lieGroup, poplar } from './parts/summer'
import { Cue, inHand } from './parts/town'

const PAPER = '#efe6d0'
const INK = '#1c1915'

const XA = 0
const XB = 110
/** Духан снаружи (A). */
const DUK = { x: XA + 7, z: -7, w: 8, d: 5, h: 3.0 }
/** Станция (A). */
const ST = { x0: XA - 16, w: 14, z: -8 }
/** Духан изнутри (B): пол y = 0; стены — задняя z0, боковые x0/x1. */
const IN = { x0: XB - 5, x1: XB + 5, z0: -4.2, z1: 1.6, h: 2.7 }
const TABLE: [number, number] = [XB - 0.6, -1.4]

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const FAN: Arm = [64, -6, 70, -30]
const TRICK: Arm = [96, 14, 40, 0]

// ───────────── A. станция и духан снаружи ─────────────

function outside(k: Kit): { terek: Torrent; window: THREE.Mesh } {
  const g = k.group()
  const rock = k.tex(rockTex('lars', '#5a5650'), [10, 10], { rough: 0.95 })
  // земля у дороги, дорога, обрыв к Тереку
  terrain(k, { x0: XA - 70, x1: XA + 70, z0: -48, z1: 3.2, step: 3, tile: 10, h: (x, z) => (z < -16 ? Math.pow(-z - 16, 1.2) * 0.32 : 0) + (z < -16 ? (fbm(x / 8, z / 8, 2) - 0.5) * 2 : 0), mat: k.texN(grassTex('lars-ground', '#6e7246'), 1, 1, { rough: 1 }), parent: g })
  k.plane(140, 5, k.texN(gravelTex('lars-road', '#a09684'), 140 / 2.4, 5 / 2.4, { rough: 0.95 }), XA, 0.015, 0.6, { rx: -90, receive: true, parent: g })
  k.plane(22, 7, k.texN(gravelTex('lars-yard', '#968c78'), 22 / 2.4, 7 / 2.4, { rough: 0.95 }), XA - 2, 0.012, -4.6, { rx: -90, receive: true, parent: g })
  k.bake(g)
  // стена ущелья за станцией
  cliffFace(k, { x0: XA - 90, x1: XA + 90, y0: 8, top: (x) => 30 + Math.sin(x * 0.07) * 6 + Math.sin(x * 0.19) * 3, z: -46, step: 2, amp: 3.2, scale: 2.4, seed: 41, mat: rock, cast: false, lean: (_x, y) => -(y - 8) * 0.25 })
  // обрыв к реке и Терек внизу
  cliffFace(k, { x0: XA - 80, x1: XA + 80, y0: -8, top: () => 0, z: 3.3, step: 2, amp: 0.8, seed: 43, mat: rock, cast: false, mask: (_x, y) => Math.min(1, -y / 2) })
  const terek = torrent(k, { x: XA, z: 9, len: 160, wid: 11, y: -7.8, dir: -1, speed: 3.6 })
  // почтовая станция: каменный дом, крыльцо, доска
  const st = k.group(ST.x0 + ST.w / 2, 0, ST.z)
  const wallM = k.tex(plaster('#d6ccb6', { worn: 0.6, key: 'lars-st' }), [3, 3], { rough: 0.9 })
  const dark = k.mat('#2a2622', { rough: 0.8 })
  k.box(ST.w, 3.6, 7, wallM, 0, 0, -3.5, { parent: st })
  k.box(ST.w + 0.6, 0.16, 7.6, k.mat('#5e5a52', { rough: 0.6, metal: 0.2 }), 0, 3.6, -3.5, { parent: st })
  for (const x of [-5.4, -3.0, 1.6, 4.0]) {
    k.box(0.9, 1.4, 0.05, k.mat('#2a3236', { rough: 0.3, metal: 0.3 }), x, 1.1, 0.02, { parent: st })
    k.box(1.1, 0.08, 0.12, k.mat('#e6decc', { rough: 0.8 }), x, 2.52, 0.06, { parent: st })
  }
  k.box(1.1, 2.3, 0.06, dark, -0.7, 0, 0.03, { parent: st })
  k.box(3.2, 0.12, 1.8, k.mat('#6a5a46', { rough: 0.8 }), -0.7, 2.6, 0.9, { parent: st })
  for (const x of [-2.1, 0.7]) k.box(0.1, 2.6, 0.1, k.mat('#4a3a2a', { rough: 0.8 }), x, 0, 1.7, { parent: st })
  const name = signTex('lars-name', 3.6, 0.6, [{ text: 'СТАНЦИЯ ЛАРС', size: 0.3, color: PAPER, ls: 0.12 }], { bg: '#24325a', border: PAPER, worn: 0.3, pad: 0.06 })
  k.plane(3.2, 0.52, k.mat('#ffffff', { map: name, rough: 0.5 }), 3.0, 2.95, 0.04, { parent: st })
  k.bake(st)
  // бедный духан: низкий, плоская земляная крыша, галерейка на столбиках, вывеска
  const dk = k.group(DUK.x, 0, DUK.z)
  const stone = k.tex(rockTex('lars-dk', '#8a7e6a'), [1.5, 1.5], { rough: 0.95 })
  k.box(DUK.w, DUK.h, DUK.d, stone, 0, 0, -DUK.d / 2, { parent: dk })
  k.box(DUK.w + 1.4, 0.3, DUK.d + 2.2, k.mat('#6a5c48', { rough: 1 }), 0, DUK.h, -DUK.d / 2 + 0.6, { parent: dk })
  k.box(DUK.w + 1.2, 0.14, 1.8, k.tex(planks('#6a5440', { dir: 'h', n: 6, worn: 0.6, key: 'lars-gal' }), [1, 1], { rough: 0.85 }), 0, 0.3, 0.9, { parent: dk })
  for (const x of [-4.2, -1.4, 1.4, 4.2]) k.box(0.14, DUK.h - 0.3, 0.14, k.mat('#4a3a2a', { rough: 0.8 }), x, 0.44, 1.7, { parent: dk })
  k.box(1.0, 2.0, 0.06, dark, -1.8, 0.3, 0.03, { parent: dk })
  k.bake(dk)
  const window = k.plane(0.9, 0.7, k.mat('#2a2622', { rough: 0.6 }), DUK.x + 1.6, 1.4, DUK.z + 0.04)
  const sign = signTex('lars-dukhan', 2.2, 0.5, [{ text: 'ДУХАН', size: 0.3, color: INK, serif: true, ls: 0.3 }], { bg: '#e8dcc0', border: INK, worn: 0.5, pad: 0.06 })
  k.plane(1.8, 0.42, k.mat('#ffffff', { map: sign, rough: 0.7 }), DUK.x + 0.8, 2.55, DUK.z + 0.05)
  // привязанная лошадь у столба? — нет: телега у духана
  for (const [x, z, h, s] of [[XA - 26, -12, 13, 1], [XA + 20, -14, 12, 2]] as const) poplar(k, x, z, h, { seed: s })
  for (const [x, z, r, s] of [[XA + 14, -6, 1.0, 3], [XA - 20, -6, 1.1, 4]] as const) bush(k, x, z, r, { seed: s, leaf: '#5e7444' })
  return { terek, window }
}

// ───────────── B. духан изнутри ─────────────

interface Inside {
  fire: THREE.PointLight
  flame: THREE.Mesh
  lamp: THREE.PointLight
  card: THREE.Mesh
  milk: THREE.Group
}

function inside(k: Kit): Inside {
  const g = k.group()
  const { x0, x1, z0, z1, h } = IN
  const stone = k.tex(rockTex('lars-in', '#7a6e5c'), [1.6, 1.6], { rough: 0.95 })
  const floor = k.tex(rockTex('lars-floor', '#5a5044'), [1.6, 1.6], { rough: 1 })
  const beam = k.mat('#2e241c', { rough: 0.9 })
  k.box(x1 - x0, 0.1, z1 - z0, floor, XB, -0.1, (z0 + z1) / 2, { parent: g })
  // помост под разрезом и земля вокруг — тёмная, чтобы духан не висел в пустоте
  k.box(x1 - x0 + 0.6, 1.4, z1 - z0 + 0.3, k.mat('#2a2622', { rough: 1 }), XB, -1.52, (z0 + z1) / 2 - 0.15, { parent: g })
  k.plane(24, 14, k.mat('#2e2a24', { rough: 1 }), XB, -0.004, (z0 + z1) / 2 - 2, { rx: -90, receive: true, parent: g })
  k.box(x1 - x0 + 0.6, h + 0.2, 0.3, stone, XB, -0.1, z0 - 0.15, { parent: g })
  for (const x of [x0 - 0.15, x1 + 0.15]) k.box(0.3, h + 0.2, z1 - z0, stone, x, -0.1, (z0 + z1) / 2, { parent: g })
  // закопчённый потолок с балками
  k.box(x1 - x0 + 0.6, 0.12, z1 - z0 + 0.3, k.mat('#3a2e24', { rough: 1 }), XB, h, (z0 + z1) / 2 - 0.15, { parent: g })
  for (let x = x0 + 0.8; x < x1; x += 1.4) k.box(0.18, 0.2, z1 - z0, beam, x, h - 0.2, (z0 + z1) / 2, { parent: g })
  // очаг у левой стены: каменный выступ, котёл на цепи
  k.box(1.6, 0.5, 1.2, stone, x0 + 1.0, 0, z0 + 1.2, { parent: g })
  k.box(1.6, 1.6, 0.4, stone, x0 + 1.0, 0.5, z0 + 0.4, { parent: g })
  k.cyl(0.3, 0.22, 0.32, k.mat('#1e1a18', { rough: 0.5, metal: 0.4 }), x0 + 1.0, 0.95, z0 + 1.2, { parent: g, seg: 12 })
  rod(k, [x0 + 1.0, h - 0.1, z0 + 1.2], [x0 + 1.0, 1.28, z0 + 1.2], 0.012, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), g, 4)
  // стойка с бочонком и кувшинами, бурдюк на стене
  k.box(2.4, 1.0, 0.6, k.tex(planks('#5a4430', { dir: 'v', n: 8, worn: 0.6, key: 'lars-counter' }), [1, 1], { rough: 0.85 }), x1 - 1.6, 0, z0 + 0.6, { parent: g })
  k.cyl(0.32, 0.32, 0.7, k.mat('#6a4a2e', { rough: 0.7 }), x1 - 0.8, 1.0, z0 + 0.55, { parent: g, rz: 90, seg: 12 })
  const clay = k.mat('#9a5a3a', { rough: 0.8 })
  for (const [x, s] of [[x1 - 2.4, 1], [x1 - 2.0, 0.8], [x1 - 1.7, 0.9]] as const) k.lathe([[0.02, 0], [0.12 * s, 0.03], [0.14 * s, 0.18 * s], [0.06 * s, 0.32 * s], [0.07 * s, 0.38 * s]], clay, x, 1.0, z0 + 0.6, { parent: g })
  k.ball(0.32, k.mat('#3a2a1e', { rough: 0.8 }), x1 - 1.2, 1.9, z0 + 0.22, { parent: g, scale: [1.3, 0.8, 0.5], seg: 10 })
  // низкий стол и скамьи
  const wood = k.mat('#5e4632', { rough: 0.8 })
  k.box(2.4, 0.06, 0.9, wood, TABLE[0], 0.66, TABLE[1], { parent: g })
  for (const [dx, dz] of [[-1.05, -0.35], [1.05, -0.35], [-1.05, 0.35], [1.05, 0.35]]) k.box(0.08, 0.66, 0.08, wood, TABLE[0] + dx, 0, TABLE[1] + dz, { parent: g })
  for (const dz of [-0.85, 0.85]) {
    k.box(2.6, 0.06, 0.34, wood, TABLE[0], 0.42, TABLE[1] + dz, { parent: g })
    for (const dx of [-1.1, 1.1]) k.box(0.08, 0.42, 0.26, wood, TABLE[0] + dx, 0, TABLE[1] + dz, { parent: g })
  }
  // скамья вдоль задней стены
  k.box(3.2, 0.06, 0.42, wood, XB - 0.1, 0.42, z0 + 0.3, { parent: g })
  for (const dx of [-1.4, 1.4]) k.box(0.08, 0.42, 0.34, wood, XB - 0.1 + dx, 0, z0 + 0.3, { parent: g })
  // на столе: хлеб, сыр, кувшин; карты
  k.ball(0.1, k.mat('#a07040', { rough: 0.8 }), TABLE[0] + 0.7, 0.74, TABLE[1] - 0.1, { parent: g, scale: [1.4, 0.6, 1], seg: 10 })
  k.cyl(0.1, 0.1, 0.07, k.mat('#e8e0c8', { rough: 0.7 }), TABLE[0] + 0.4, 0.69, TABLE[1] + 0.2, { parent: g, seg: 10 })
  k.lathe([[0.02, 0], [0.1, 0.03], [0.12, 0.16], [0.05, 0.28], [0.06, 0.33]], clay, TABLE[0] - 0.8, 0.69, TABLE[1] - 0.15, { parent: g })
  k.bake(g)
  const cardM = k.mat('#f4efe2', { rough: 0.6, side: THREE.DoubleSide })
  const red = k.mat('#c8321f', { rough: 0.6 })
  for (let i = 0; i < 6; i++) k.box(0.06, 0.004, 0.09, i % 3 ? cardM : red, TABLE[0] - 0.1 + i * 0.07, 0.69, TABLE[1] + 0.05 + Math.sin(i) * 0.04, { ry: i * 17, cast: false })
  // карта, которая взлетает (фокус)
  const card = k.plane(0.07, 0.1, cardM, 0, -10, 0)
  // два стакана молока
  const milk = k.group(TABLE[0] + 0.95, 0.69, TABLE[1] + 0.05)
  for (const dx of [0, 0.16]) {
    glass(k, milk, dx, 0, Math.sin(dx * 20) * 0.04, 1.2)
    k.cyl(0.033, 0.03, 0.085, k.mat('#f4f2ea', { rough: 0.4 }), dx, 0.008, Math.sin(dx * 20) * 0.04, { parent: milk, seg: 10, cast: false })
  }
  // огонь в очаге, лампа под потолком
  const flame = k.ball(0.18, k.glow('#ffb24a', 0.9), x0 + 1.0, 0.62, z0 + 1.2, { scale: [1.2, 1.4, 0.8], seg: 10, cast: false })
  const fire = new THREE.PointLight(new THREE.Color('#ff9a40'), 8, 9, 1.5)
  fire.position.set(x0 + 1.1, 0.9, z0 + 1.6)
  k.root.add(fire)
  rod(k, [TABLE[0], h - 0.1, TABLE[1]], [TABLE[0], 2.0, TABLE[1]], 0.006, k.mat('#1c1a18', { rough: 0.6 }))
  k.cyl(0.08, 0.12, 0.2, k.mat('#5a4a30', { rough: 0.5, metal: 0.4 }), TABLE[0], 1.82, TABLE[1], { seg: 10 })
  k.ball(0.06, k.glow('#ffe2a8'), TABLE[0], 1.8, TABLE[1], { seg: 8, cast: false })
  const lamp = new THREE.PointLight(new THREE.Color('#ffd49a'), 6, 8, 1.4)
  lamp.position.set(TABLE[0], 1.7, TABLE[1] + 0.3)
  k.root.add(lamp)
  return { fire, flame, lamp, card, milk }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, I: Inside): void {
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
  const host = doll(k, DUKHANSHIK, XB + 2, IN.z0 + 1.1, STAND)
  const guests = GUESTS.map((L) => doll(k, L, XB, 0, STAND))
  const sO = OSTAP_DUSTY.h / 1.75
  // веер карт в руке Остапа
  const fan = inHand(k, ostap, 'R', 0, -0.06, 0.05, [70, 0, 0])
  const cardM = k.mat('#f4efe2', { rough: 0.6, side: THREE.DoubleSide })
  for (let i = 0; i < 5; i++) k.box(0.06 * sO, 0.004, 0.09 * sO, i === 2 ? k.mat('#c8321f', { rough: 0.6 }) : cardM, 0, i * 0.003, 0.03 * sO, { parent: fan, ry: (i - 2) * 14, cast: false })
  const beds = [lieGroup(k, TABLE[0] - 0.6, 0.48, TABLE[1] + 0.85, 90), lieGroup(k, XB - 0.4, 0.48, IN.z0 + 0.3, 90)]

  const cue = new Cue()
  let pairSt = '-'
  let dukSt = '-'
  let tricking = false
  const setState = (pair: string, duk: string) => {
    if (pair === pairSt && duk === dukSt) return
    pairSt = pair
    dukSt = duk
    const id = cue.next()
    tricking = false
    for (const d of [ostap, ipp]) if (d.root.parent !== k.root) k.root.add(d.root)
    const inDuk = duk !== ''
    ostap.root.visible = ipp.root.visible = pair !== '' || inDuk
    host.root.visible = inDuk
    for (const d of guests) d.root.visible = inDuk && duk !== 'sleep'
    fan.visible = duk === 'tricks'
    I.card.visible = duk === 'tricks'
    I.milk.visible = duk === 'milk' || duk === 'sleep'
    if (pair === 'arrive') {
      at(ostap, XA - 14, -0.4, 90, { armL: HIP })
      at(ipp, XA - 16, 0.6, 90, { bow: 18, lean: 8 })
      void ostap.walkTo(DUK.x - 2.6, -1.2, 0.8)
      void ipp.walkTo(DUK.x - 4.0, -0.6, 0.6)
    } else if (pair === 'morning') {
      // «зашагал бодрее вчерашнего»
      at(ostap, DUK.x + 0.5, -0.8, 90, { armL: HIP, head: [0, -10, 0] })
      at(ipp, DUK.x - 1.2, -0.2, 90, { bow: 2, head: [0, -6, 0], armL: [20, 10, 30, 0] })
      void ostap.walkTo(XA + 34, -0.6, 1.0)
      void ipp.walkTo(XA + 32, 0.2, 0.95)
    }
    if (inDuk) {
      // гости и хозяин вокруг стола; Остап — во главе, Киса — на скамье у стены
      const seats: [number, number, number][] = [
        [TABLE[0] - 0.6, TABLE[1] - 0.85, 0],
        [TABLE[0] + 0.5, TABLE[1] - 0.85, 0],
        [TABLE[0] - 0.3, TABLE[1] + 0.85, 180],
      ]
      guests.forEach((d, i) => {
        const [x, z, turn] = seats[i]
        at(d, x, z, turn, SITP(0.46, { bow: 10, head: [0, 10, 0], armL: [40, 10, 70, -30], armR: i === 1 ? [30, -10, 80, -40] : ARMS.lap }))
      })
      at(host, TABLE[0] + 1.6, TABLE[1] - 0.2, -90, { armL: HIP, armR: [30, -10, 60, -20], head: [0, 12, 0] })
      if (duk === 'sleep') {
        // спят: Остап — на скамье у стола, Киса — у стены; хозяин гасит лампу
        beds[0].add(ostap.root)
        beds[1].add(ipp.root)
        at(ostap, 0, 0, 0, { head: [-20, 0, 0], armL: [20, 30, 120, -60], armR: [10, -10, 20, 0] })
        at(ipp, 0, 0, 0, { head: [20, 0, 0], armL: [30, 10, 60, -40], armR: [30, -10, 60, -40] })
        ostap.life = ipp.life = 0.25
        at(host, IN.x1 - 1.0, IN.z0 + 1.2, 200, { armR: [80, -10, 40, 0], head: [0, -10, 0] })
      } else {
        ostap.life = ipp.life = 1
        at(ostap, TABLE[0] - 1.55, TABLE[1] + 0.05, 90, { armR: FAN, armL: duk === 'tricks' ? TRICK : HIP, head: [0, 6, 0] })
        at(ipp, XB + 0.4, IN.z0 + 0.3, 0, SITP(0.46, { bow: 8, head: [0, 14, 0], armL: ARMS.lap, armR: [36, -10, 70, -30] }))
        if (duk === 'tricks') tricking = true
        // хозяин ставит на стол молоко — из-за стола, лицом к гостям
        if (duk === 'milk') at(host, TABLE[0] + 1.0, TABLE[1] - 0.75, 10, { armR: [62, -6, 40, -20], armL: HIP, bow: 14, head: [0, 18, 0] })
      }
    }
    void id
  }
  k.flagHooks.push((f: Flags) => setState(f.pair ?? '', f.dukhan ?? ''))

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
  k.anim((t) => {
    // фокус: карта взлетает из колоды и падает перед гостями
    if (tricking) {
      const c = (t * 0.45) % 1
      const x0 = TABLE[0] - 1.1
      const x1 = TABLE[0] + 0.3
      I.card.position.set(x0 + (x1 - x0) * c, 0.95 + Math.sin(c * Math.PI) * 0.9, TABLE[1] + Math.sin(c * 6) * 0.05)
      I.card.rotation.set(c * 9, c * 5, 0)
      ostap.v.armL0 = 96 + Math.sin(t * 2.8) * 12
      for (const [i, d] of guests.entries()) d.v.headY = (i === 2 ? 180 : 0) * 0 + Math.sin(t * 2.8 + i) * 12
    }
    // огонь пляшет
    I.fire.intensity = 7 + Math.sin(t * 11) * 1.2 + Math.sin(t * 17 + 1) * 0.8
    I.flame.scale.set(1.2, 1.3 + Math.sin(t * 9) * 0.15, 0.8)
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp)
    // утром: камера идёт за концессионерами по дороге
    if (pairSt === 'morning') {
      ostap.head.getWorldPosition(hp)
      const ox = hp.x
      ipp.head.getWorldPosition(hp)
      views.morning.at = [(ox + hp.x) / 2 + 1.5, 2.2, -1.5]
    }
  })
  void faceTo
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  evening: {
    sky: ['#46587a', '#ac9e90', '#e2b888'],
    sun: { dir: [-0.5, 0.34, 0.7], color: '#ffc896', power: 2.0 },
    hemi: { sky: '#a0a6b0', ground: '#3a3430', power: 1.15 },
    fog: { color: '#a49c94', density: 0.002 },
    exposure: 1.36,
    sat: 0.5,
    lit: true,
    vignette: 0.5,
  },
  night: {
    sky: ['#04060c', '#0a1018', '#141c26'],
    sun: { dir: [0.4, 0.6, 0.7], color: '#9ab0d0', power: 0.6 },
    hemi: { sky: '#2e3a50', ground: '#141210', power: 0.7 },
    fog: { color: '#0a0e14', density: 0.004 },
    exposure: 1.9,
    sat: 0.4,
    stars: 0.8,
    lit: true,
    ink: '#060506',
    paper: '#e2d6c6',
    vignette: 0.6,
  },
  // «Утро было так прелестно»
  morning: {
    sky: ['#7c9ab8', '#d0d4cc', '#f0e2c4'],
    sun: { dir: [0.7, 0.5, 0.55], color: '#fff0d4', power: 2.9 },
    hemi: { sky: '#d6dcdc', ground: '#5e5646', power: 1.2 },
    fog: { color: '#dcdad0', density: 0.0012 },
    exposure: 1.22,
    sat: 0.5,
    vignette: 0.4,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [XA - 2, 4, -8], w: 30, h: 18, pitch: 4 },
  station: { at: [ST.x0 + ST.w / 2, 2.2, ST.z + 1], w: 16, h: 9, pitch: 5 },
  dukhan: { at: [DUK.x, 1.8, DUK.z + 2], w: 12, h: 7, yaw: -8, pitch: 5 },
  morning: { at: [XA + 10, 2.2, -1.5], w: 13, h: 8, pitch: 5 },
  inside: { at: [XB, 1.25, -1.3], w: 10, h: 5.6, pitch: 5 },
  tricks: { at: [TABLE[0] - 0.4, 1.0, TABLE[1]], w: 3.6, h: 2.6, yaw: 10, pitch: 14 },
  cards: { at: [TABLE[0] - 0.6, 1.15, TABLE[1]], w: 1.6, h: 1.2, yaw: 18, pitch: 12 },
  milk: { at: [TABLE[0] + 1.02, 0.8, TABLE[1] + 0.05], w: 1.1, h: 0.85, yaw: 24, pitch: 26 },
  guests: { at: [TABLE[0] + 0.2, 1.0, TABLE[1] - 0.5], w: 3.4, h: 2.4, yaw: 8, pitch: 10 },
  host: { at: [TABLE[0] + 1.6, 1.4, TABLE[1] - 0.2], w: 2.2, h: 1.8, yaw: -20, pitch: 6 },
  sleep: { at: [XB - 0.2, 0.8, -1.6], w: 6, h: 3.6, pitch: 22 },
  ostap: { at: [XA, 1.8, 0], w: 1.5, h: 1.15 },
  ipp: { at: [XA, 1.7, 0], w: 1.5, h: 1.15 },
}

export const lars3d: Scene3D = {
  id: 'lars',
  title: 'Станция Ларс',
  fov: 30,
  shadow: { center: [XB, 1, -1.5], size: 9 },
  cast: [OSTAP_DUSTY, IPP_BEGGAR_HAT, DUKHANSHIK, ...GUESTS],
  defaultTime: 'evening',
  times,
  liveViews: true,
  build(k) {
    const O = outside(k)
    const I = inside(k)
    // Боковой хребет за ущельем — снега над стеной
    const snow = ridge(k, { x: 0, z: -300, w: 700, d: 120, h: 90, peaks: 8, seed: 51, tile: 80, tex: ridgeTex('lars-ridge', { rock: '#4a4a50', snow: 0.45 }) })
    people(k, lars3d.views, I)
    k.anim((_t, dt) => O.terek.run(dt))
    k.timed.push((time, lit) => {
      O.window.material = lit ? k.glow('#f2b860', 0.95) : k.mat('#2a2622', { rough: 0.6 })
      ridgeGlow(snow, time === 'evening' ? '#ffb07e' : time === 'morning' ? '#fff0dc' : '#000000', time === 'evening' ? 0.45 : time === 'morning' ? 0.15 : 0)
      I.lamp.intensity = time === 'night' ? 6 : 2
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(lars3d.hotspots)) k.ball(0.04, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    milk: [TABLE[0] + 1.03, 0.84, TABLE[1] + 0.05],
  },
}
