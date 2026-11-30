// Провал под Машуком — в объёме (глава XXXVI «Вид на малахитовую лужу»).
// «Великий комбинатор двинулся стрелковым шагом по горной дороге, ведущей вокруг Машука к месту дуэли Лермонтова
// с Мартыновым, мимо санаториев и домов отдыха. Обгоняемый автобусами и пароконными экипажами, Остап вышел к Провалу.
// Небольшая, высеченная в скале галерея вела в конусообразный провал. Галерея кончалась балкончиком, стоя на котором
// можно было увидеть на дне Провала лужицу малахитовой зловонной жидкости»; «Он остановился у входа в Провал и, трепля
// в руках квитанционную книжку, время от времени вскрикивал»; «Перед вечером к Провалу подъехала на двух линейках
// экскурсия харьковских милиционеров».
//
// Три участка вдоль X, зритель всюду смотрит из +Z в −Z:
//   A. Горная дорога (x ≈ −70): шоссе по склону Машука, внизу — каменный парапет; выше по склону — белые санатории
//      и дома отдыха с колоннадами; по дороге идёт автобус «ПРОВАЛ» и пароконный экипаж.
//   B. Вход в Провал (x ≈ 0): скала, поросшая кустами, в ней — арка входа в галерею с надписью «ПРОВАЛ»;
//      перед ней площадка с парапетом и скамьями; у входа Остап с квитанционной книжкой, очередь туристов;
//      справа подъезжают две линейки с милиционерами.
//   C. Провал в разрезе (x ≈ 70): галерея, высеченная в скале, кончается балкончиком с перилами; конусообразная
//      пещера, сверху — круглое окно неба, из него падает свет; на дне — лужица малахитовой воды, над ней пар.
//
// Время: day (шестой день, «часам к пяти») · evening («перед вечером»: экскурсия милиционеров).
// Флаги:
//   ostap = walk (A: идёт по дороге) · look | shout | sell | scared | firm | bold (B: у входа)
//   bus = go — автобус и экипаж обгоняют Остапа;   tour = queue | pay — туристы у входа (в очереди / платят)
//   tanya = 1 — румяный турист с женой;   inside = 1 — туристы на балкончике (C)
//   mil = arrive | crowd | pay — линейки подъезжают / милиционеры робко столпились / платят пятаки
// Виды: wide, road, sanat, bus, entrance, tickets, book, tanya, lineiki, mil, tunnel, balcony, puddle;
//   говорящие ostap и tourist — следуют за куклой (liveViews).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import { beast, type Beast, type BeastLook } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { MILITIA, OSTAP_DUSTY, TANYUSHA, TOURIST, TOURISTS, VOZNICA, KURORT_W } from './cast/ch36'
import { rod } from './parts/shapes'
import { bench, boulder, bush, faceTo, farGround, grassTex, gravelTex, mountain, poplar, puffs, roundTree, slopeTex } from './parts/summer'
import { Cue, inHand } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'

// ───────────── размеры ─────────────

const XA = -70
const XB = 0
const XC = 70
/** Дорога участка A: ось и полуширина. */
const ROAD = { z: 0, half: 3.2 }
/** Скала у входа: передняя грань, проём галереи. */
const ROCK_Z = -5
const PORTAL = { w: 2.6, h: 3.4 }
/** Где стоит Остап у входа; где очередь. */
const OSTAP_AT: [number, number] = [XB + 1.9, ROCK_Z + 1.5]
const QUEUE: [number, number][] = [[XB + 3.4, ROCK_Z + 2.6], [XB + 4.4, ROCK_Z + 3.2], [XB + 5.4, ROCK_Z + 3.5]]
/** Румяный турист с Танюшей. */
const TOUR_AT: [number, number] = [XB + 2.95, ROCK_Z + 2.35]
const TANYA_AT: [number, number] = [XB + 3.75, ROCK_Z + 2.7]
/** Линейки: где останавливаются. */
const LIN: [number, number][] = [[XB + 9.5, ROCK_Z + 5.4], [XB + 15.5, ROCK_Z + 6.2]]
/** Разрез Провала: конус, озерцо, балкончик. */
const CAVE = { z: -6, rTop: 2.6, rBot: 8.2, h: 21, lake: 0.25 }
const BAL = { x: XC - 6.0, y: 2.6, z: CAVE.z + 0.2 }

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const HIP: Arm = [-15, 45, 100, -90]
const BOOK: Arm = [56, -8, 78, -40]
const SHOUT: Arm = [140, -20, 40, 0]
const COIN: Arm = [62, -4, 30, -10]
const HORSE: BeastLook = { kind: 'horse', coat: '#6a4a32', mane: '#1e1610' }
const HORSE2: BeastLook = { kind: 'horse', coat: '#8e877c', mane: '#3a3632' }

// ───────────── фактуры ─────────────

function rockTex(key: string, base: string): THREE.CanvasTexture {
  return canvasTex(`pv-rock:${key}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 18, 0.14, 0.45)
    // пласты и трещины травертина
    for (let i = 0; i < 26; i++) {
      ctx.strokeStyle = `rgba(30,24,16,${0.15 + rnd() * 0.3})`
      ctx.lineWidth = 1 + rnd() * 3
      ctx.beginPath()
      let x = 0
      let y = rnd() * h
      ctx.moveTo(x, y)
      while (x < w) {
        x += 10 + rnd() * 30
        y += (rnd() - 0.5) * 18
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    for (let i = 0; i < 60; i++) {
      ctx.strokeStyle = `rgba(20,16,10,${0.2 + rnd() * 0.3})`
      ctx.lineWidth = 1
      ctx.beginPath()
      const x = rnd() * w
      const y = rnd() * h
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 20, y + 10 + rnd() * 30)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 6000, 0.14, 2.5)
  })
}

function roadTex(): THREE.CanvasTexture {
  return canvasTex('pv-road', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a8e78'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 20, 0.2, 0.4)
    // колеи
    for (const y of [0.3, 0.7]) {
      ctx.fillStyle = 'rgba(60,50,40,0.16)'
      ctx.fillRect(0, h * y - 14, w, 28)
    }
    for (let i = 0; i < 4000; i++) {
      const v = 0.85 + rnd() * 0.3
      ctx.fillStyle = `rgba(${Math.round(150 * v)},${Math.round(138 * v)},${Math.round(116 * v)},0.6)`
      ctx.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 2, 2 + rnd() * 2)
    }
  })
}

/** Малахитовая вода: глубокая зелень с бирюзовыми разводами и белёсой плёнкой серы. */
function malachiteTex(): THREE.CanvasTexture {
  return canvasTex('pv-malachite', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1f6a5a'
    ctx.fillRect(0, 0, w, h)
    // малахитовые разводы: волнистые полосы светлой и тёмной зелени
    for (let i = 0; i < 46; i++) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '70,176,146' : '12,56,44'},${0.18 + rnd() * 0.25})`
      ctx.lineWidth = 2 + rnd() * 7
      ctx.beginPath()
      let x = -10
      const y0 = rnd() * h
      ctx.moveTo(x, y0)
      const ph = rnd() * 6
      const amp = 6 + rnd() * 16
      while (x < w + 10) {
        x += 6
        ctx.lineTo(x, y0 + Math.sin(x / 26 + ph) * amp + Math.sin(x / 9 + ph * 2) * 2)
      }
      ctx.stroke()
    }
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = `rgba(220,226,200,${0.08 + rnd() * 0.12})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 30, 4 + rnd() * 10, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Фасад санатория: белые колонны лоджий, окна, балконы. */
function sanatTex(key: string, floors: number, cols: number): THREE.CanvasTexture {
  return canvasTex(`pv-sanat:${key}`, 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4d2'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 8, 0.12, 0.5)
    const fh = h / floors
    const cw = w / cols
    for (let f = 0; f < floors; f++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw
        const y = f * fh
        ctx.fillStyle = '#3a3e40'
        ctx.fillRect(x + cw * 0.2, y + fh * 0.18, cw * 0.6, fh * 0.6)
        ctx.fillStyle = 'rgba(236,228,210,0.9)'
        ctx.fillRect(x + cw * 0.48, y + fh * 0.18, cw * 0.04, fh * 0.6)
        ctx.fillRect(x + cw * 0.04, y, cw * 0.1, fh)
      }
      ctx.fillStyle = 'rgba(40,34,26,0.25)'
      ctx.fillRect(0, f * fh + fh - 6, w, 6)
    }
  })
}

// ───────────── повозки ─────────────

interface Rig {
  root: THREE.Group
  horses: Beast[]
  wheels: { g: THREE.Object3D; r: number }[]
}

function wheelPair(k: Kit, parent: THREE.Object3D, x: number, r: number, half: number, m: THREE.Material, wheels: Rig['wheels']): void {
  for (const s of [-1, 1]) {
    const w = k.group(x, r, s * half, { parent })
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 6, 22), m)
    rim.castShadow = true
    w.add(rim)
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.025, r * 2 - 0.04, 0.025), m)
      sp.rotation.z = (i / 6) * Math.PI
      w.add(sp)
    }
    wheels.push({ g: w, r })
  }
}

/**
 * Линейка — длинные дроги со скамьёй вдоль, седоки сидят по обе стороны боком к ходу; пара лошадей в дышле.
 * Едет в +X; начало — середина под скамьёй.
 */
function lineika(k: Kit, x: number, z: number, ry = 0): Rig {
  const root = k.group(x, 0, z, { ry })
  const g = k.group(0, 0, 0, { parent: root })
  const wood = k.mat('#5a4030', { rough: 0.7 })
  const dark = k.mat('#2a2018', { rough: 0.6 })
  const wheels: Rig['wheels'] = []
  wheelPair(k, root, -1.3, 0.5, 0.75, dark, wheels)
  wheelPair(k, root, 1.3, 0.42, 0.75, dark, wheels)
  k.box(3.6, 0.1, 0.5, wood, 0, 0.62, 0, { parent: g })
  k.box(3.4, 0.08, 0.7, wood, 0, 0.92, 0, { parent: g })
  k.box(3.4, 0.36, 0.12, wood, 0, 0.98, 0, { parent: g })
  for (const s of [-1, 1]) k.box(3.4, 0.04, 0.3, wood, 0, 0.5, s * 0.62, { parent: g })
  rod(k, [1.6, 0.6, 0], [4.6, 0.9, 0], 0.04, wood, g, 6)
  k.bake(g)
  const horses = [-1, 1].map((s, i) => {
    const h = beast(k, i ? HORSE2 : HORSE, 3.6, s * 0.45, { parent: root })
    h.root.rotation.y = Math.PI
    return h
  })
  return { root, horses, wheels }
}

/** Пароконный экипаж: открытая коляска на рессорах, пара лошадей. */
function phaeton(k: Kit, x: number, z: number): Rig {
  const root = k.group(x, 0, z)
  const g = k.group(0, 0, 0, { parent: root })
  const body = k.mat('#1c1a1a', { rough: 0.35 })
  const leather = k.mat('#3a2a22', { rough: 0.7 })
  const wheels: Rig['wheels'] = []
  wheelPair(k, root, -0.9, 0.52, 0.65, body, wheels)
  wheelPair(k, root, 0.8, 0.4, 0.65, body, wheels)
  k.box(1.6, 0.4, 1.1, body, -0.3, 0.62, 0, { parent: g })
  k.box(0.5, 0.5, 1.0, leather, -0.85, 0.95, 0, { parent: g })
  k.box(0.4, 0.14, 1.0, leather, -0.55, 1.02, 0, { parent: g })
  k.box(0.3, 0.5, 0.8, body, 0.5, 0.95, 0, { parent: g })
  rod(k, [0.8, 0.55, 0], [3.4, 0.9, 0], 0.035, body, g, 6)
  k.bake(g)
  const horses = [-1, 1].map((s, i) => {
    const h = beast(k, i ? HORSE : HORSE2, 2.6, s * 0.42, { parent: root })
    h.root.rotation.y = Math.PI
    return h
  })
  return { root, horses, wheels }
}

/** Автобус двадцатых годов: кузов на грузовом шасси, капот, окна, маршрутная доска «ПРОВАЛ». Едет в +X. */
function bus(k: Kit, x: number, z: number): Rig {
  const root = k.group(x, 0, z)
  const g = k.group(0, 0, 0, { parent: root })
  const cream = k.mat('#e6dcc2', { rough: 0.5 })
  const green = k.mat('#4e6a56', { rough: 0.45, metal: 0.15 })
  const black = k.mat('#161514', { rough: 0.6 })
  const glassM = k.mat('#2e3a40', { rough: 0.15, metal: 0.3 })
  const wheels: Rig['wheels'] = []
  wheelPair(k, root, -2.2, 0.48, 0.95, black, wheels)
  wheelPair(k, root, 2.3, 0.48, 0.95, black, wheels)
  for (const w of wheels) {
    const tyre = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.2, 18), black)
    tyre.rotation.x = Math.PI / 2
    w.g.add(tyre)
  }
  k.box(6.6, 0.25, 1.6, black, -0.3, 0.55, 0, { parent: g })
  // кузов: низ зелёный, верх кремовый, окна по борту
  k.box(5.4, 0.9, 2.2, green, -0.9, 0.8, 0, { parent: g })
  k.box(5.4, 1.0, 2.2, cream, -0.9, 1.7, 0, { parent: g })
  k.box(5.5, 0.12, 2.3, green, -0.9, 2.7, 0, { parent: g })
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) k.box(0.62, 0.6, 0.02, glassM, -3.2 + i * 0.86, 1.9, s * 1.1, { parent: g })
  // капот и радиатор
  k.box(1.3, 0.85, 1.4, green, 2.5, 0.8, 0, { parent: g })
  k.box(0.08, 0.8, 1.2, k.mat('#a8a49a', { metal: 0.7, rough: 0.3 }), 3.15, 0.82, 0, { parent: g })
  k.box(0.04, 1.0, 2.0, glassM, 1.85, 1.65, 0, { parent: g })
  for (const s of [-1, 1]) k.ball(0.12, k.mat('#e8e0c0', { rough: 0.2, metal: 0.5 }), 3.2, 1.35, s * 0.55, { parent: g, seg: 10 })
  const board = signTex('pv-busboard', 2, 0.4, [{ text: 'ПРОВАЛ', size: 0.26, color: INK, ls: 0.24 }], { bg: '#efe6d0', border: INK, worn: 0.2, pad: 0.08 })
  k.plane(1.4, 0.28, k.mat('#ffffff', { map: board, rough: 0.6 }), -0.9, 2.45, 1.115, { parent: g })
  k.bake(g)
  return { root, horses: [], wheels }
}

// ───────────── A. дорога ─────────────

function partA(k: Kit): void {
  const g = k.group(XA, 0, 0)
  const road = k.texN(roadTex(), 90 / 4, (ROAD.half * 2) / 4, { rough: 1 })
  k.plane(90, ROAD.half * 2, road, 0, 0.01, ROAD.z, { parent: g, rx: -90, receive: true })
  const stone = k.texN(rockTex('wall', '#b0a48c'), 30, 1, { rough: 0.95 })
  // парапет над обрывом — ближе к зрителю
  k.box(90, 0.75, 0.45, stone, 0, 0, ROAD.z + ROAD.half + 0.4, { parent: g })
  k.box(90.2, 0.08, 0.55, k.mat('#d0c8b4', { rough: 0.9 }), 0, 0.75, ROAD.z + ROAD.half + 0.4, { parent: g })
  // низ склона — перед парапетом
  k.plane(90, 40, k.texN(grassTex('pv-low', '#6e7642'), 90 / 4, 40 / 4, { rough: 1 }), 0, -0.4, ROAD.z + ROAD.half + 20.6, { parent: g, rx: -90, receive: true })
  // склон в гору — позади дороги
  const slope = k.texN(grassTex('pv', '#768048'), 90 / 4, 40 / 4, { rough: 1 })
  const s = k.plane(90, 40, slope, 0, 4.5, -ROAD.half - 19.5, { parent: g, rx: -76, receive: true })
  void s
  k.bake(g)
  // санатории и дома отдыха — белые, с колоннадами лоджий, по склону
  const roofM = k.tex(roofTin('#7a8070'), [2, 2], { rough: 0.6, metal: 0.2 })
  const sanat = (x: number, z: number, y: number, w: number, floors: number, key: string) => {
    const hg = k.group(XA + x, y, z)
    const fac = k.mat('#ffffff', { map: sanatTex(key, floors, Math.round(w / 2.2)), rough: 0.85 })
    k.box(w, floors * 3.2, 9, k.mat('#e6decc', { rough: 0.85 }), 0, -2, 0, { parent: hg })
    k.plane(w - 0.02, floors * 3.2, fac, 0, floors * 1.6 - 2 + 2, 4.51, { parent: hg })
    // колоннада первого этажа
    const col = k.mat('#f2ece0', { rough: 0.7 })
    for (let i = 0; i <= Math.round(w / 2.2); i++) k.cyl(0.16, 0.18, 3.0, col, -w / 2 + 0.3 + i * ((w - 0.6) / Math.round(w / 2.2)), 0, 5.5, { parent: hg, seg: 10 })
    k.box(w + 0.2, 0.3, 2.2, col, 0, 3.0, 5.0, { parent: hg })
    k.box(w + 0.6, 0.4, 9.6, roofM, 0, floors * 3.2 - 2, 0, { parent: hg })
    k.bake(hg)
  }
  sanat(-22, -18, 2.6, 16, 3, 'a')
  sanat(4, -21, 3.8, 20, 3, 'b')
  sanat(30, -17, 2.2, 12, 2, 'c')
  for (const [x, z, h, sd] of [[-34, -9, 14, 1], [-12, -10, 15, 2], [16, -11, 13, 3], [38, -9, 15, 4]] as const) poplar(k, XA + x, z, h, { seed: sd })
  for (const [x, z, h, sd] of [[-28, -7.5, 7, 5], [-4, -8, 8, 6], [22, -7.8, 7.5, 7]] as const) roundTree(k, XA + x, z, h, { seed: sd })
  for (let i = 0; i < 9; i++) bush(k, XA - 40 + i * 10 + (i % 3), -5.4 - (i % 2), 1.0 + (i % 3) * 0.2, { seed: 20 + i })
}

// ───────────── B. вход ─────────────

function partB(k: Kit): void {
  const g = k.group(XB, 0, 0)
  const gravel = k.texN(gravelTex('pv', '#b4a88e'), 50 / 2.4, 24 / 2.4, { rough: 1 })
  k.plane(50, 24, gravel, 0, 0.005, 6, { parent: g, rx: -90, receive: true })
  const rockM = k.tex(rockTex('face', '#b0a080'), [9, 9], { rough: 0.95 })
  // скала: несколько глыб, середина — с проёмом галереи
  const W = 30
  const H = 13
  const outline: [number, number][] = [[-W / 2, 0], [W / 2, 0], [W / 2, H * 0.55], [W * 0.42, H * 0.72], [W * 0.3, H * 0.7], [W / 4, H * 0.88], [W * 0.12, H * 0.84], [0, H], [-W * 0.14, H * 0.9], [-W / 3, H * 0.82], [-W * 0.42, H * 0.66], [-W / 2, H * 0.5]]
  const hole: [number, number][] = [[-PORTAL.w / 2, 0], [PORTAL.w / 2, 0]]
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI
    hole.push([Math.cos(a) * PORTAL.w / 2, PORTAL.h - PORTAL.w / 2 + Math.sin(a) * PORTAL.w / 2])
  }
  k.extrude(outline, 3, rockM, 0, 0, ROCK_Z, { parent: g, holes: [hole] })
  // глыбы по краям, выступы скалы
  const rockB = k.texN(rockTex('boulder', '#a49478'), 2, 2, { rough: 0.95 })
  const bl: [number, number, number, number][] = [[-11, 0.6, ROCK_Z + 0.6, 1.8], [9.5, 0.8, ROCK_Z + 0.7, 2.0], [-4.6, 0.2, ROCK_Z + 0.8, 0.9], [5.2, 0.3, ROCK_Z + 0.7, 1.1], [13, 2.4, ROCK_Z + 0.2, 2.6], [-14, 2.6, ROCK_Z + 0.1, 2.8], [-8, 5.5, ROCK_Z + 0.2, 1.6], [7, 6.4, ROCK_Z + 0.1, 1.7], [2.5, 9.5, ROCK_Z - 0.4, 1.5], [-3, 8.6, ROCK_Z - 0.2, 1.3]]
  bl.forEach(([x, y, z, r], i) => boulder(k, rockB, x, y, z, r, { parent: g, seed: i + 1, scale: [1.3, 0.85, 0.75] }))
  // травяной бугор над скалой
  const hill = k.ball(17, k.texN(grassTex('pv-hill', '#7a8048'), 6, 3, { rough: 1 }), 0, 0, ROCK_Z - 21, { parent: g, scale: [1.3, 0.8, 0.8], seg: 24 })
  hill.castShadow = false
  // тёмная галерея за проёмом
  k.box(PORTAL.w + 0.4, PORTAL.h + 0.4, 0.2, k.mat('#0c0a08', { rough: 1 }), 0, 0, ROCK_Z - 3.2, { parent: g })
  const tunnel = k.mat('#2a241e', { rough: 1, side: THREE.BackSide })
  k.box(PORTAL.w, PORTAL.h, 3.1, tunnel, 0, 0, ROCK_Z - 1.55, { parent: g, cast: false })
  // портал: белое обрамление арки, ступени, надпись
  const white = k.tex(plaster('#e8e0cc', { worn: 0.5, key: 'pv-portal' }), [1.5, 1.5], { rough: 0.85 })
  const frame: [number, number][] = [[-PORTAL.w / 2 - 0.5, 0], [PORTAL.w / 2 + 0.5, 0], [PORTAL.w / 2 + 0.5, PORTAL.h + 0.9], [-PORTAL.w / 2 - 0.5, PORTAL.h + 0.9]]
  k.extrude(frame, 0.3, white, 0, 0, ROCK_Z + 0.25, { parent: g, holes: [hole] })
  k.box(PORTAL.w + 1.6, 0.18, 1.2, k.mat('#cfc6b2', { rough: 0.9 }), 0, 0, ROCK_Z + 0.85, { parent: g })
  const sign = signTex('pv-sign', 2.8, 0.6, [{ text: 'ПРОВАЛ', size: 0.4, color: INK, serif: true, ls: 0.3 }], { bg: '#efe6d0', border: INK, worn: 0.3, pad: 0.08 })
  k.plane(2.6, 0.56, k.mat('#ffffff', { map: sign, rough: 0.6 }), 0, PORTAL.h + 0.45, ROCK_Z + 0.26, { parent: g })
  // парапет площадки, скамьи
  const stone = k.texN(rockTex('wall', '#b0a48c'), 12, 1, { rough: 0.95 })
  k.box(34, 0.7, 0.45, stone, 0, 0, 9.5, { parent: g })
  bench(k, -5.5, ROCK_Z + 1.6, 0, { parent: g })
  bench(k, -8.5, ROCK_Z + 1.6, 0, { parent: g })
  k.bake(g)
  // кусты на скале, деревья по краям
  for (const [x, y, z, r, sd] of [[-6, 9.6, ROCK_Z - 1.6, 1.6, 1], [-1, 12, ROCK_Z - 2, 1.4, 2], [4, 11.2, ROCK_Z - 1.5, 1.7, 3], [10, 8.6, ROCK_Z - 1.2, 1.5, 4], [-12, 7.6, ROCK_Z - 1, 1.6, 5], [7, 6, ROCK_Z + 0.2, 1.0, 6]] as const) {
    const b = bush(k, XB + x, z, r, { seed: sd, noBake: true })
    b.position.y = y
    k.bake(b)
  }
  roundTree(k, XB - 14, 0.5, 8, { seed: 8 })
  poplar(k, XB + 18, -2, 15, { seed: 9 })
  // Машук над скалой
  mountain(k, XB - 40, -380, 250, 80, { tex: slopeTex('pv'), seed: 5 })
  farGround(k, XB, -180, 900, 380)
}

// ───────────── C. Провал в разрезе ─────────────

interface Cave {
  vapor: THREE.Sprite[]
}

function partC(k: Kit): Cave {
  const g = k.group(XC, 0, 0)
  const rock = k.texN(rockTex('cave', '#9a8a70'), 8, 4, { rough: 0.95, side: THREE.DoubleSide })
  // задняя половина конуса — видна изнутри
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(CAVE.rTop, CAVE.rBot, CAVE.h, 40, 6, true, Math.PI / 2, Math.PI), rock)
  cone.position.set(0, CAVE.h / 2, CAVE.z)
  cone.receiveShadow = true
  g.add(cone)
  // срез скалы — передняя грань с конусообразным проёмом и галереей
  const W = 34
  const H = CAVE.h + 4
  const outline: [number, number][] = [[-W / 2, -1], [W / 2, -1], [W / 2, H], [-W / 2, H]]
  // проём среза: конус и галерея слева, высеченная в скале и доведённая до балкончика
  const edge = (y: number) => -(CAVE.rBot - ((CAVE.rBot - CAVE.rTop) * y) / CAVE.h)
  const gTop = BAL.y + 2.9
  const coneHole: [number, number][] = [
    [-CAVE.rBot, 0],
    [CAVE.rBot, 0],
    [CAVE.rTop, CAVE.h],
    [-CAVE.rTop, CAVE.h],
    [edge(gTop), gTop],
    [-W / 2 + 0.7, gTop],
    [-W / 2 + 0.7, BAL.y],
    [edge(BAL.y), BAL.y],
  ]
  const front = k.tex(rockTex('cut', '#5e5242'), [5, 5], { rough: 0.95 })
  k.extrude(outline, 1.2, front, 0, 0, CAVE.z + 0.6, { parent: g, holes: [coneHole] })
  // галерея в разрезе: полутруба вдоль X слева — от края среза до балкончика
  const gx0 = -W / 2
  const gx1 = BAL.x - XC + 0.4
  const glen = gx1 - gx0
  const vault = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, glen, 16, 1, true, Math.PI / 2, Math.PI), k.texN(rockTex('vault', '#6e6250'), 4, 1, { rough: 0.95, side: THREE.DoubleSide }))
  vault.rotation.z = Math.PI / 2
  vault.position.set((gx0 + gx1) / 2, BAL.y + 1.5, CAVE.z + 0.4)
  g.add(vault)
  k.box(glen, BAL.y, 3.0, k.mat('#5e5446', { rough: 1 }), (gx0 + gx1) / 2, 0, CAVE.z - 0.9, { parent: g })
  k.box(glen, 0.06, 2.8, k.mat('#8a7e6a', { rough: 0.9 }), (gx0 + gx1) / 2, BAL.y, CAVE.z - 0.9, { parent: g })
  // балкончик над водой: площадка и чугунные перила
  const iron = k.mat('#22201d', { rough: 0.5, metal: 0.5 })
  k.box(2.4, 0.15, 2.6, k.mat('#9a8e78', { rough: 0.9 }), BAL.x - XC + 1.2, BAL.y - 0.15, CAVE.z - 0.6, { parent: g })
  const rx = BAL.x - XC + 2.35
  k.box(0.05, 0.05, 2.6, iron, rx, BAL.y + 1.0, CAVE.z - 0.6, { parent: g })
  k.box(0.05, 0.05, 2.6, iron, rx, BAL.y + 0.5, CAVE.z - 0.6, { parent: g })
  for (let z = -1.8; z <= 0.65; z += 0.25) k.box(0.025, 1.0, 0.025, iron, rx, BAL.y, CAVE.z + z, { parent: g, cast: false })
  // дно: каменная чаша и малахитовая лужица
  const bowl = k.texN(rockTex('bowl', '#6a5e4a'), 4, 2, { rough: 0.95 })
  k.cyl(CAVE.rBot, CAVE.rBot - 0.5, 0.25, bowl, 0, 0, CAVE.z, { parent: g, seg: 32 })
  const waterM = new THREE.MeshStandardMaterial({ map: malachiteTex(), color: new THREE.Color('#ffffff'), roughness: 0.08, metalness: 0.2, emissive: new THREE.Color('#103a30'), emissiveIntensity: 0.6 })
  const water = new THREE.Mesh(new THREE.CircleGeometry(CAVE.rBot - 1.1, 40), waterM)
  water.rotation.x = -Math.PI / 2
  water.position.set(0.6, CAVE.lake + 0.02, CAVE.z - 0.6)
  water.receiveShadow = true
  g.add(water)
  // свод: каменная плита с круглым окном неба
  const lid: [number, number][] = [[-W / 2, 0], [W / 2, 0], [W / 2, 1.4], [-W / 2, 1.4]]
  k.extrude(lid, 14, front, 0, CAVE.h, CAVE.z + 0.6, { parent: g })
  // столб света из окна — мягкий конус
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(CAVE.rTop * 0.85, CAVE.rBot * 0.7, CAVE.h, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2d0, transparent: true, opacity: 0.03, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }))
  shaft.position.set(0, CAVE.h / 2, CAVE.z - 0.5)
  g.add(shaft)
  const spot = new THREE.SpotLight(new THREE.Color('#fff0d0'), 60, 40, 0.42, 0.6, 1.2)
  spot.position.set(XC, CAVE.h + 6, CAVE.z - 0.5)
  spot.target.position.set(XC, 0, CAVE.z - 0.5)
  k.root.add(spot)
  k.root.add(spot.target)
  const fill = new THREE.PointLight(new THREE.Color('#bcd8c8'), 6, 22, 1.2)
  fill.position.set(XC, 3, CAVE.z + 5)
  k.root.add(fill)
  k.bake(g)
  // испарения над водой
  const vapor = puffs(k, 8, '#d8e0d0', 1.6, undefined, 0.22)
  return { vapor }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, cave: Cave, rigs: { bus: Rig; ph: Rig; lin: Rig[] }): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const ostap = doll(k, OSTAP_DUSTY, OSTAP_AT[0], OSTAP_AT[1], STAND)
  k.talker('ostap', ostap)
  const sO = OSTAP_DUSTY.h / 1.75
  // квитанционная книжка: корешок, листки
  const book = inHand(k, ostap, 'L', 0, -0.06, 0.05, [70, 0, 0])
  {
    k.box(0.1 * sO, 0.015 * sO, 0.15 * sO, k.mat('#8a7a5a', { rough: 0.9 }), 0, 0, 0, { parent: book })
    k.box(0.095 * sO, 0.018 * sO, 0.145 * sO, k.mat('#efe8d6', { rough: 0.95 }), 0.002, 0.01, 0, { parent: book })
  }
  // туристы у входа
  const queue = TOURISTS.map((L, i) => doll(k, L, QUEUE[i][0], QUEUE[i][1], { ...STAND, turn: faceTo(QUEUE[i][0], QUEUE[i][1], OSTAP_AT[0], OSTAP_AT[1]) }))
  const tourist = doll(k, TOURIST, TOUR_AT[0], TOUR_AT[1], STAND)
  const tanya = doll(k, TANYUSHA, TANYA_AT[0], TANYA_AT[1], STAND)
  k.talker('tourist', tourist)
  {
    // заплечный мешок туриста
    const s = TOURIST.h / 1.75
    k.ball(0.15 * s, k.mat('#6a5a3e', { rough: 0.9 }), 0, 0.24 * s, -0.2 * s, { parent: tourist.torso, scale: [1, 1.2, 0.6], seg: 10 })
  }
  // туристы на балкончике (C)
  const viewers = [doll(k, TOURISTS[2], BAL.x + 1.3, BAL.z - 0.2, STAND), doll(k, KURORT_W[0], BAL.x + 1.4, BAL.z - 1.2, STAND)]
  for (const d of viewers) d.root.position.y = BAL.y
  // милиционеры: шестеро, по три на линейке; возницы
  const mils = Array.from({ length: 6 }, (_, i) => doll(k, MILITIA[i % 2], 0, 0, STAND))
  const drivers = rigs.lin.map((r) => doll(k, VOZNICA, 1.4, 0, { ...STAND, sit: true, seat: 1.0, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10] }, { parent: r.root }))
  // седоки в экипаже
  const rider = doll(k, KURORT_W[2], -0.7, 0, { ...STAND, sit: true, seat: 1.0, turn: 90, armL: ARMS.lap, armR: ARMS.lap }, { parent: rigs.ph.root })
  const coachman = doll(k, VOZNICA, 0.5, 0, { ...STAND, sit: true, seat: 1.2, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10] }, { parent: rigs.ph.root })
  void rider
  void coachman

  // ── флаги ──
  const cueO = new Cue()
  const cueM = new Cue()
  let oSt = '-'
  let tourSt = '-'
  let milSt = '-'
  let busOn = false
  let busT = 0
  let linT = 0
  let tanyaOn: boolean | null = null
  let shoutOn = false
  const [ox, oz] = OSTAP_AT
  const setOstap = (s: string) => {
    if (s === oSt) return
    oSt = s
    const id = cueO.next()
    ostap.root.visible = s !== ''
    book.visible = ['shout', 'sell', 'scared', 'firm', 'bold'].includes(s)
    shoutOn = s === 'shout' || s === 'firm'
    switch (s) {
      case 'walk': {
        // «стрелковым шагом по горной дороге»
        at(ostap, XA - 30, ROAD.z + 0.8, 90, { armL: ARMS.down, armR: ARMS.down, head: [0, -4, 0] })
        const loop = async () => {
          while (cueO.live(id)) {
            await ostap.walkTo(XA + 30, ROAD.z + 0.8, 1.6)
            if (!cueO.live(id)) return
            ostap.place(XA - 30, ROAD.z + 0.8, 90)
          }
        }
        void loop()
        break
      }
      case 'look':
        at(ostap, ox - 0.6, oz + 1.2, faceTo(ox - 0.6, oz + 1.2, XB, ROCK_Z), { armL: HIP, armR: HIP, head: [0, -14, 0] })
        break
      case 'shout':
        at(ostap, ox, oz, 40, { armL: BOOK, armR: SHOUT, head: [20, -8, 0] })
        break
      case 'sell':
        at(ostap, ox, oz, 55, { armL: BOOK, armR: [60, -10, 50, -20], head: [0, 6, 0] })
        break
      case 'scared':
        // «Остап испугался и хотел было притвориться невинным туристом»
        at(ostap, ox - 0.3, oz - 0.1, -150, { armL: BOOK, armR: ARMS.down, bow: -4, head: [30, -6, 0] })
        break
      case 'firm':
        at(ostap, ox, oz + 0.4, 15, { armL: BOOK, armR: SHOUT, head: [0, -6, 0] })
        break
      case 'bold':
        at(ostap, ox, oz + 0.4, 25, { armL: BOOK, armR: HIP, bow: -4, head: [-20, -10, 0] })
        break
      default:
        ostap.root.visible = false
    }
  }
  const setTour = (s: string) => {
    if (s === tourSt) return
    tourSt = s
    queue.forEach((d, i) => {
      d.root.visible = s !== ''
      const [qx, qz] = QUEUE[i]
      const turn = faceTo(qx, qz, ox, oz)
      if (s === 'pay' && i === 0) at(d, qx - 0.4, qz - 0.3, turn, { armR: COIN, head: [0, 4, 0] })
      else at(d, qx, qz, turn, { armL: i === 1 ? [30, -20, 80, -40] : ARMS.down, head: [((i * 23) % 30) - 15, 0, 0] })
    })
  }
  const setTanya = (on: boolean) => {
    if (on === tanyaOn) return
    tanyaOn = on
    tourist.root.visible = tanya.root.visible = on
    if (!on) return
    // «сказал жене торжествующе»: оборотился к ней, рука с гривенником — к Остапу
    at(tourist, TOUR_AT[0], TOUR_AT[1], faceTo(TOUR_AT[0], TOUR_AT[1], TANYA_AT[0], TANYA_AT[1]) - 40, { armR: COIN, armL: [40, 20, 70, 0], bow: -4, head: [30, -4, 0] })
    at(tanya, TANYA_AT[0], TANYA_AT[1], faceTo(TANYA_AT[0], TANYA_AT[1], TOUR_AT[0], TOUR_AT[1]), { armL: [20, 10, 80, -40], armR: [20, -10, 80, -40], head: [0, 6, 6] })
  }
  /** Места милиционеров: на линейках (боком к ходу) и вокруг Остапа. */
  const milSeat = (i: number): [Rig, number, number] => [rigs.lin[i < 3 ? 0 : 1], -1.1 + (i % 3) * 1.0, i % 2 ? 0.55 : -0.55]
  /** Кольцом вокруг Остапа — по бокам и сзади (к зрителю — разрыв). */
  const crowdSpot = (i: number): [number, number] => {
    const a = (70 + (i / 5) * 220) * (Math.PI / 180)
    return [ox + Math.sin(a) * 1.3, oz + 0.4 + Math.cos(a) * 1.1]
  }
  const setMil = (s: string) => {
    if (s === milSt) return
    milSt = s
    const id = cueM.next()
    for (const r of rigs.lin) r.root.visible = s !== ''
    for (const d of drivers) d.root.visible = s !== ''
    mils.forEach((d, i) => {
      d.root.visible = s !== ''
      if (s === 'arrive') {
        const [rig, sx, sz] = milSeat(i)
        rig.root.add(d.root)
        at(d, sx, sz, sz > 0 ? 0 : 180, { sit: true, seat: 0.95, armL: ARMS.lap, armR: ARMS.lap, head: [sz > 0 ? -30 : 30, 0, 0] })
      } else if (s === 'crowd' || s === 'pay') {
        k.root.add(d.root)
        const [cx, cz] = crowdSpot(i)
        // «так робко столпились вокруг великого комбинатора»
        at(d, cx, cz, faceTo(cx, cz, ox, oz), { bow: 8, armL: ARMS.back, armR: s === 'pay' && i < 3 ? COIN : ARMS.back, head: [0, 10, 0] })
      }
    })
    if (s === 'arrive') linT = 0
    void id
  }
  k.flagHooks.push((f: Flags) => {
    setOstap(f.ostap ?? '')
    setTour(f.tour ?? '')
    setTanya(f.tanya === '1')
    setMil(f.mil ?? '')
    if ((f.bus === 'go') !== busOn) {
      busOn = f.bus === 'go'
      busT = 0
    }
    rigs.bus.root.visible = rigs.ph.root.visible = busOn && f.ostap === 'walk'
    for (const d of viewers) d.root.visible = f.inside === '1'
  })

  // ── покадрово ──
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
  k.anim((t, dt) => {
    if (ostap.root.visible) {
      follow(views.ostap, ostap)
      if (oSt === 'walk') {
        ostap.head.getWorldPosition(hp)
        views.road.at = [hp.x + 1.5, 2.0, 0]
        views.bus.at = [hp.x + 1.0, 1.6, 0.4]
      }
      book.getWorldPosition(hp)
      views.book.at = [hp.x, hp.y, hp.z]
    }
    if (tourist.root.visible) follow(views.tourist, tourist, 2.4, 1.8)
    // кричит, потрясая книжкой
    if (shoutOn) ostap.v.armR0 = 130 + Math.sin(t * 5) * 14
    // автобус и экипаж обгоняют Остапа
    if (busOn && oSt === 'walk') {
      busT += dt
      ostap.head.getWorldPosition(hp)
      // автобус обгоняет первым, следом — коляска
      const bx = hp.x - 13 + busT * 4.5
      rigs.bus.root.position.set(bx, 0, ROAD.z - 1.4)
      for (const w of rigs.bus.wheels) w.g.rotation.z = -((busT * (4.5 + 1.6)) / w.r)
      const px = hp.x - 9 + busT * 1.4
      rigs.ph.root.position.set(px, 0, ROAD.z - 0.2)
      for (const w of rigs.ph.wheels) w.g.rotation.z = -((busT * (1.4 + 1.6)) / w.r)
      for (const h of rigs.ph.horses) h.walk = 1
    }
    // линейки подъезжают и встают
    if (milSt === 'arrive') {
      linT += dt
      rigs.lin.forEach((r, i) => {
        const [lx, lz] = LIN[i]
        const d = Math.max(0, 14 - linT * 3.2)
        r.root.position.set(lx + d, 0, lz)
        for (const w of r.wheels) w.g.rotation.z = (d - 14) / w.r
        for (const h of r.horses) h.walk = d > 0 ? 1 : 0
      })
    } else if (milSt !== '-') {
      rigs.lin.forEach((r, i) => {
        r.root.position.set(LIN[i][0], 0, LIN[i][1])
        for (const h of r.horses) h.walk = 0
      })
    }
    // испарения над малахитовой лужей
    cave.vapor.forEach((s, i) => {
      const q = (t * 0.06 + i / cave.vapor.length) % 1
      s.visible = true
      s.position.set(XC + Math.sin(i * 2.1) * 3 + q * 0.6, CAVE.lake + 0.4 + q * 5, CAVE.z - 0.6 + Math.cos(i * 1.3) * 2)
      const sc = 1.2 + q * 3
      s.scale.set(sc, sc * 0.6, 1)
      s.material.opacity = 0.16 * Math.sin(q * Math.PI)
    })
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // шестой день, после полудня: «Часам к пяти набралось уже рублей шесть»
  day: {
    sky: ['#90a6b4', '#cfd4cc', '#ece2c8'],
    sun: { dir: [0.45, 0.62, 0.62], color: '#fff0d8', power: 3.0 },
    hemi: { sky: '#dadcd6', ground: '#6a5c46', power: 1.2 },
    fog: { color: '#d8d4c4', density: 0.0018 },
    exposure: 1.22,
    sat: 0.48,
    disc: { pos: [200, 140, -120], r: 9, color: '#fff4dc', glow: 0.5 },
    vignette: 0.42,
  },
  // «Перед вечером»: косое тёплое солнце, длинные тени
  evening: {
    sky: ['#4a6480', '#b4aea0', '#f0c890'],
    sun: { dir: [-0.62, 0.32, 0.7], color: '#ffcf98', power: 2.5 },
    hemi: { sky: '#c8c4bc', ground: '#4a3c2c', power: 1.1 },
    fog: { color: '#d0b898', density: 0.0022 },
    exposure: 1.3,
    sat: 0.5,
    disc: { pos: [-230, 60, -120], r: 9, color: '#ffdcaa', glow: 0.7 },
    vignette: 0.48,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [XB + 2, 3.4, -1], w: 24, h: 14, pitch: 6 },
  road: { at: [XA, 2.0, 0], w: 9, h: 6, pitch: 6 },
  sanat: { at: [XA + 2, 6, -18], w: 34, h: 18, pitch: 3 },
  bus: { at: [XA, 1.6, 0.4], w: 14, h: 8, pitch: 5 },
  entrance: { at: [XB, 3.0, ROCK_Z + 1], w: 12, h: 8, pitch: 5 },
  tickets: { at: [XB + 3.0, 1.4, ROCK_Z + 2.4], w: 6.4, h: 4.2, yaw: -8, pitch: 6 },
  book: { at: [OSTAP_AT[0], 1.2, OSTAP_AT[1]], w: 0.7, h: 0.55, pitch: 18 },
  tanya: { at: [(TOUR_AT[0] + TANYA_AT[0]) / 2 - 0.4, 1.35, TOUR_AT[1] + 0.2], w: 3.6, h: 2.5, yaw: -10, pitch: 5 },
  lineiki: { at: [XB + 11, 1.5, ROCK_Z + 5.8], w: 14, h: 8, yaw: -8, pitch: 6 },
  mil: { at: [OSTAP_AT[0], 1.3, OSTAP_AT[1] + 0.8], w: 5.6, h: 3.8, pitch: 10 },
  tunnel: { at: [BAL.x - 1.5, 4.6, CAVE.z], w: 19, h: 12, pitch: 4 },
  balcony: { at: [BAL.x + 1.4, BAL.y + 1.0, BAL.z - 0.6], w: 5, h: 3.6, yaw: -20, pitch: 8 },
  puddle: { at: [XC + 0.6, 1.2, CAVE.z - 0.6], w: 15, h: 10, yaw: -15, pitch: 32 },
  ostap: { at: [OSTAP_AT[0], 1.6, OSTAP_AT[1]], w: 1.5, h: 1.15 },
  tourist: { at: [TOUR_AT[0], 1.5, TOUR_AT[1]], w: 2.4, h: 1.8 },
}

export const proval3d: Scene3D = {
  id: 'proval',
  title: 'Провал',
  fov: 30,
  shadow: { center: [XB + 3, 1, 0], size: 24 },
  cast: [OSTAP_DUSTY, TOURIST, TANYUSHA, ...TOURISTS, ...MILITIA, VOZNICA, KURORT_W[0], KURORT_W[2]],
  beasts: [HORSE, HORSE2],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    partA(k)
    partB(k)
    const cave = partC(k)
    const rigs = { bus: bus(k, XA - 30, ROAD.z - 1.4), ph: phaeton(k, XA - 20, ROAD.z - 0.2), lin: LIN.map(([x, z]) => lineika(k, x, z)) }
    for (const r of rigs.lin) r.root.visible = false
    people(k, proval3d.views, cave, rigs)
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 1.4, 40, 1.1)
    fill.position.set(XB + 2, 5, 12)
    k.root.add(fill)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(proval3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    tunnel: [XB, 1.8, ROCK_Z + 0.3],
    puddle: [XC + 0.6, CAVE.lake + 0.1, CAVE.z - 0.6],
    book: [OSTAP_AT[0], 1.15, OSTAP_AT[1] + 0.2],
  },
}

void RED
void ([0, 0, 0] as V3)
