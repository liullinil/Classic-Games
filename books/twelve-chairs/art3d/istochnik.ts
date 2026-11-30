// Нарзанный источник в Пятигорске — в объёме (глава XXXVI «Вид на малахитовую лужу»): место ночлегов и встреч
// концессионеров. Роман описывает его скупо: «Первую ночь на курорте концессионеры провели у нарзанного источника»;
// «Окончательная договоренность была достигнута на утреннем возлиянии у источника»; «счастливо оставаться
// у источника»; «Свидание у источника в полночь»; «когда согбенная фигура предводителя появилась у источника».
// Поэтому источник — какой бывал на курортах Кавминвод: белая ротонда о восьми колоннах под зелёным куполом,
// в ней — каменная чаша с медным краном, кружка на цепочке, эмалированная табличка «НАРЗАН». Вокруг — гравий,
// садовые скамьи, чугунный фонарь, белая акация и пирамидальные тополя, низкий каменный парапет; за деревьями —
// склон Машука, «поросший кустами и рощицами». Зритель смотрит из +Z в −Z; ротонда — посередине, в глубине.
//
// Время: night (первая ночь, полночное свидание: фонарь горит, луна) · morning (шестой день: «утреннее возлияние»,
//   «Мечников, великолепно освещенный солнцем, удалился»; седьмой день — монтёр получает деньги) ·
//   evening (седьмой день: «вечером притащил два стула»).
// Флаги:
//   ostap = sleep | look | talk | hug | whisper | stern | circle | stomp | hat | teach | shout | go | wait | money | chairs
//   ipp   = sleep | stand (в пиджаке и шляпе) · shirt | dust (без пиджака) · dirty | count | proud | beg | go
//           (грязный, шляпа в руке) · back | money | watch | chairs (нищий в мятой шляпе, ночь и седьмой день)
//   mech  = drink | talk | hug | go | money | chairs   — монтёр Мечников (мешок с реквизитом — при drink, talk, hug)
//   jacket = ground — растоптанный пиджак на гравии
// Эффекты: smoke — «из ноздрей… повалил густой дым»; dust — пыль, которой Киса посыпает брюки.
// Виды: wide, source, sleep, deal, hug, pair, props, sun, circle, jacket, trousers, smoke, money, chairs;
//   говорящие ostap, ipp, mechnikov — следуют за куклой (liveViews).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { IPP_BEGGAR, IPP_BEGGAR_HAT, IPP_RAGGED_HAT, IPP_SHIRT36, MECH_SHABBY, OSTAP_DUSTY } from './cast/ch36'
import { gambsChair } from './parts/gambs'
import { rod, taper } from './parts/shapes'
import { acacia, bench, bush, faceTo, farGround, feltHat, grassTex, gravelTex, lampPost, mountain, poplar, puffs, roundTree, slopeTex, vestOn } from './parts/summer'
import { Cue, inHand } from './parts/town'

const D2R = Math.PI / 180
const SERIF = "'Old Standard TT', Georgia, serif"

// ───────────── размеры ─────────────

/** Ротонда: середина, радиус кольца колонн, верх стилобата, низ антаблемента. */
const RZ = -4.6
const RR = 2.55
const SY = 0.37
const CY = 3.5
/** Чаша источника и столбик с краном (за чашей). */
const BASIN = { z: RZ + 0.1, r: 0.6, top: SY + 0.52 }
const PIL = { z: RZ - 0.5 }
/** Место сделки — перед ступенями: Киса слева, Остап посередине, монтёр справа. */
const IPP_AT: [number, number] = [-1.35, -0.95]
const OSTAP_AT: [number, number] = [-0.2, -0.55]
const MECH_AT: [number, number] = [1.05, -0.85]
/** Растоптанный пиджак. */
const JACKET: [number, number] = [-0.3, -0.3]
/** Скамьи: левая (ночлег) и правая. */
const BENCH_L = { x: -4.7, z: -1.7, ry: 18 }
const BENCH_R = { x: 4.9, z: -2.1, ry: -18 }
/** Два стула, принесённые монтёром. */
const CHAIRS: [number, number, number][] = [
  [1.25, 0.35, -18],
  [2.05, 0.15, -32],
]

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const HIP: Arm = [-15, 45, 100, -90]
const CROSS_L: Arm = ARMS.crossed
const CROSS_R: Arm = ARMS.crossedB
/** Кружка у губ. */
const DRINK: Arm = [128, -14, 128, -30]
const HUG: Arm = [80, 12, 62, -70]
const POINT: Arm = [84, 8, 10, 0]
const FINGER: Arm = [150, -6, 40, 0]
const UP: Arm = [150, 26, 34, 0]
const REACH: Arm = [62, -4, 30, -10]

// ───────────── фактуры ─────────────

function stoneTex(): THREE.CanvasTexture {
  return canvasTex('ist-stone', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c9c0ae'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 14, 0.18, 0.4)
    ctx.strokeStyle = 'rgba(70,60,50,0.35)'
    ctx.lineWidth = 2
    for (let y = 0; y < h; y += 64) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
      const off = (y / 64) % 2 ? 64 : 0
      for (let x = off; x < w; x += 128) {
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x, y + 64)
        ctx.stroke()
      }
    }
    speckle(ctx, w, h, rnd, 1500, 0.1)
  })
}

/** Пиджак, растоптанный «пыльными штиблетами»: люстрин в серых следах подошв. */
function jacketTex(): THREE.CanvasTexture {
  return canvasTex('ist-jacket', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4f4a62'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = `rgba(150,140,170,${0.08 + rnd() * 0.1})`
      ctx.lineWidth = 2 + rnd() * 4
      ctx.beginPath()
      ctx.moveTo(rnd() * w, 0)
      ctx.lineTo(rnd() * w, h)
      ctx.stroke()
    }
    // следы подошв
    for (let i = 0; i < 9; i++) {
      const x = 30 + rnd() * (w - 60)
      const y = 30 + rnd() * (h - 60)
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rnd() * 6.28)
      ctx.fillStyle = `rgba(196,182,150,${0.45 + rnd() * 0.25})`
      ctx.beginPath()
      ctx.ellipse(0, -12, 11, 16, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(0, 18, 9, 10, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
    stains(ctx, w, h, rnd, 10, 0.3, 0.8)
    speckle(ctx, w, h, rnd, 1600, 0.2)
  })
}

/** Барсова шкура из реквизита «Женитьбы» (гл. XXX). */
function leopardTex(): THREE.CanvasTexture {
  return canvasTex('ist-leopard', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c89a52'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = '#2a1e12'
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 3 + rnd() * 4, 2 + rnd() * 3, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

// ───────────── ротонда и источник ─────────────

interface Rotunda {
  stream: THREE.Mesh
  water: THREE.Mesh
}

function rotunda(k: Kit): Rotunda {
  const g = k.group(0, 0, RZ)
  const stone = k.texN(stoneTex(), 6, 1, { rough: 0.9 })
  const white = k.tex(plaster('#ece6d6', { worn: 0.35, key: 'ist-white' }), [1.5, 1.5], { rough: 0.85 })
  const whiteM = k.mat('#e8e2d2', { rough: 0.8 })
  // стилобат в две ступени
  k.cyl(3.05, 3.1, 0.2, stone, 0, 0, 0, { parent: g, seg: 40 })
  k.cyl(2.86, 2.9, 0.17, stone, 0, 0.2, 0, { parent: g, seg: 40 })
  // колонны: проём — прямо на зрителя
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * 45 * D2R
    const x = Math.sin(a) * RR
    const z = Math.cos(a) * RR
    k.cyl(0.24, 0.26, 0.12, whiteM, x, SY, z, { parent: g, seg: 14 })
    k.cyl(0.155, 0.18, CY - SY - 0.24, white, x, SY + 0.12, z, { parent: g, seg: 14 })
    k.cyl(0.24, 0.17, 0.08, whiteM, x, CY - 0.12, z, { parent: g, seg: 14 })
    k.box(0.46, 0.06, 0.46, whiteM, x, CY - 0.05, z, { parent: g, ry: (i + 0.5) * 45 })
  }
  // антаблемент — сплошной диск (снизу — потолок), карниз, купол с фонариком
  k.cyl(2.92, 2.92, 0.44, white, 0, CY, 0, { parent: g, seg: 40 })
  k.cyl(3.12, 3.0, 0.1, whiteM, 0, CY + 0.44, 0, { parent: g, seg: 40 })
  const domeM = k.texN(roofTin('#6f8574'), 8, 3, { rough: 0.55, metal: 0.25 })
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.72, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), domeM)
  dome.position.set(0, CY + 0.54, 0)
  dome.scale.y = 0.62
  dome.castShadow = true
  dome.receiveShadow = true
  g.add(dome)
  k.cyl(0.22, 0.28, 0.42, whiteM, 0, CY + 0.54 + 1.66, 0, { parent: g, seg: 12 })
  k.cyl(0.32, 0.32, 0.06, domeM, 0, CY + 0.54 + 2.08, 0, { parent: g, seg: 12 })
  k.ball(0.09, k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }), 0, CY + 0.54 + 2.26, 0, { parent: g, seg: 10 })
  // столбик с краном: табличка «НАРЗАН», медный кран, струя в чашу
  const pz = PIL.z - RZ
  k.box(0.56, 1.62, 0.34, stone, 0, SY, pz, { parent: g })
  k.box(0.68, 0.1, 0.42, whiteM, 0, SY + 1.62, pz, { parent: g })
  k.box(0.6, 0.18, 0.38, whiteM, 0, SY + 1.72, pz, { parent: g })
  const plate = signTex('ist-narzan', 0.5, 0.2, [{ text: 'НАРЗАН', size: 0.1, color: '#efe6d0', ls: 0.16 }], { bg: '#24325a', border: '#efe6d0', worn: 0.15, pad: 0.22 })
  k.plane(0.5, 0.2, k.mat('#ffffff', { map: plate, rough: 0.35 }), 0, SY + 1.36, pz + 0.176, { parent: g })
  const brass = k.mat('#c49a42', { rough: 0.28, metal: 0.9 })
  taper(k, [[0, SY + 1.02, pz + 0.17], [0, SY + 1.05, pz + 0.3], [0, SY + 0.98, pz + 0.42]], 0.024, brass, { parent: g, sides: 8 })
  k.cyl(0.035, 0.035, 0.05, brass, 0, SY + 1.0, pz + 0.24, { parent: g, seg: 8 })
  // каменная чаша о восьми гранях; вода
  const bz = BASIN.z - RZ
  k.cyl(BASIN.r, BASIN.r * 0.82, 0.5, stone, 0, SY, bz, { parent: g, seg: 8 })
  k.cyl(BASIN.r + 0.04, BASIN.r + 0.02, 0.06, whiteM, 0, SY + 0.48, bz, { parent: g, seg: 8 })
  const waterM = k.mat('#9fb8b4', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.82 })
  const water = k.cyl(BASIN.r - 0.05, BASIN.r - 0.05, 0.01, waterM, 0, SY + 0.44, bz, { parent: g, seg: 8, cast: false })
  const streamM = k.mat('#e4eeec', { rough: 0.05, transparent: true, opacity: 0.6 })
  const stream = k.cyl(0.012, 0.018, 0.53, streamM, 0, SY + 0.45, pz + 0.43, { parent: g, seg: 6, cast: false })
  // жестяная кружка на цепочке
  const tin = k.mat('#9a9a94', { rough: 0.35, metal: 0.7 })
  k.cyl(0.045, 0.04, 0.09, tin, 0.36, SY + 0.53, bz - 0.38, { parent: g, seg: 10 })
  rod(k, [0.28, SY + 1.2, pz + 0.17], [0.36, SY + 0.62, bz - 0.38], 0.004, tin, g, 4)
  k.bake(g)
  return { stream, water }
}

/** Окрестность: гравий, газоны, парапет, скамьи, фонарь, деревья, склон Машука. */
function grounds(k: Kit): { lamp: ReturnType<typeof lampPost> } {
  const gravel = k.texN(gravelTex('ist', '#bcb09a'), 60 / 2.4, 46 / 2.4, { rough: 1 })
  k.plane(60, 46, gravel, 0, 0, -8, { rx: -90, receive: true })
  const grass = k.texN(grassTex('ist', '#6e7a46'), 60 / 4, 30 / 4, { rough: 1 })
  k.plane(60, 30, grass, 0, 0.012, -24.6, { rx: -90, receive: true })
  for (const side of [-1, 1]) k.plane(14, 12, grass, side * 17, 0.008, -3, { rx: -90, receive: true })
  // низкий каменный парапет позади
  const g = k.group()
  const stone = k.texN(stoneTex(), 10, 1, { rough: 0.9 })
  k.box(24, 0.5, 0.42, stone, 0, 0, -9.6, { parent: g })
  k.box(24.2, 0.08, 0.52, k.mat('#d8d0c0', { rough: 0.9 }), 0, 0.5, -9.6, { parent: g })
  // скамьи
  bench(k, BENCH_L.x, BENCH_L.z, BENCH_L.ry, { parent: g })
  bench(k, BENCH_R.x, BENCH_R.z, BENCH_R.ry, { parent: g })
  k.bake(g)
  const lamp = lampPost(k, -2.95, -0.35, { light: true, power: 9 })
  // деревья и кусты
  poplar(k, -7.5, -12.5, 17, { seed: 2 })
  poplar(k, 7.2, -13.2, 16, { seed: 4 })
  poplar(k, -11.5, -10.5, 14, { seed: 6 })
  poplar(k, 11.8, -11.2, 15, { seed: 8 })
  acacia(k, -7.2, -3.6, 6.4, { seed: 3 })
  roundTree(k, 8.8, -6.2, 8.5, { seed: 9 })
  for (const [x, z, r, s] of [[-4.6, -9.0, 1.1, 1], [-2.6, -9.2, 0.9, 2], [2.8, -9.1, 1.0, 3], [4.8, -8.9, 1.2, 4], [-9.5, -6.5, 1.3, 5], [9.6, -3.2, 1.1, 6], [-10.5, -1.0, 1.2, 7]] as const) bush(k, x, z, r, { seed: s })
  // склон Машука за деревьями
  mountain(k, -90, -420, 270, 95, { tex: slopeTex('ist'), seed: 2 })
  farGround(k, 0, -200, 800, 420)
  return { lamp }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, R: Rotunda): void {
  const sO = OSTAP_DUSTY.h / 1.75
  const ostap = doll(k, OSTAP_DUSTY, OSTAP_AT[0], OSTAP_AT[1], STAND)
  const ippA = doll(k, IPP_RAGGED_HAT, IPP_AT[0], IPP_AT[1], STAND)
  const ippB = doll(k, IPP_SHIRT36, IPP_AT[0], IPP_AT[1], STAND)
  const ippC = doll(k, IPP_BEGGAR, IPP_AT[0], IPP_AT[1], STAND)
  const ippD = doll(k, IPP_BEGGAR_HAT, IPP_AT[0], IPP_AT[1], STAND)
  const mech = doll(k, MECH_SHABBY, MECH_AT[0], MECH_AT[1], STAND)
  const ipps = [ippA, ippB, ippC, ippD]
  k.talker('ostap', ostap)
  for (const d of ipps) k.talker('ipp', d)
  k.talker('mechnikov', mech)
  const sI = IPP_RAGGED_HAT.h / 1.75
  const sM = MECH_SHABBY.h / 1.75

  // лунный жилет на рубашке; касторовая шляпа — на голове (в рубашке) и в руке у Остапа, у Кисы
  vestOn(k, ippB, sI)
  const hatB = k.group(0, 0.09 * sI, -0.004 * sI, { parent: ippB.head, rx: -4 })
  feltHat(k, hatB, { s: sI * 1.1 })
  const hatO = inHand(k, ostap, 'R', 0.01, -0.08, 0.05, [80, 0, 0])
  feltHat(k, hatO, { s: sO, crumpled: true })
  const hatC = inHand(k, ippC, 'L', 0.0, -0.09, 0.05, [70, 0, 10])
  feltHat(k, hatC, { s: sI, crumpled: true, color: '#6a5c4e' })
  // кружка в руке монтёра, мешок с реквизитом у ног
  const mug = inHand(k, mech, 'R', 0, -0.07, 0.04)
  const tin = k.mat('#9a9a94', { rough: 0.35, metal: 0.7 })
  k.cyl(0.042, 0.038, 0.09, tin, 0, -0.03, 0, { parent: mug, seg: 10 })
  const sack = k.group(MECH_AT[0] + 0.55, 0, MECH_AT[1] - 0.15)
  {
    const burlap = k.mat('#8a7a5a', { rough: 1 })
    const bag = k.ball(0.26, burlap, 0, 0.26, 0, { parent: sack, scale: [1, 1.15, 0.85], seg: 12 })
    void bag
    k.cyl(0.12, 0.2, 0.12, burlap, 0, 0.52, 0, { parent: sack, seg: 10 })
    // зелёный зонтик Агафьи Тихоновны, мужской котелок, свёрнутая барсова шкура
    const green = k.mat('#3e6a3a', { rough: 0.7 })
    k.cyl(0.035, 0.06, 0.7, green, 0.06, 0.4, -0.02, { parent: sack, rz: -14, seg: 8 })
    taper(k, [[0.24, 1.02, -0.02], [0.28, 1.12, -0.02], [0.36, 1.1, -0.02], [0.36, 1.03, -0.02]], 0.012, k.mat('#2a2018', { rough: 0.5 }), { parent: sack, sides: 6 })
    const black = k.mat('#161414', { rough: 0.5 })
    k.ball(0.09, black, -0.12, 0.6, 0.05, { parent: sack, scale: [1, 0.75, 1], seg: 12 })
    k.cyl(0.14, 0.14, 0.012, black, -0.12, 0.555, 0.05, { parent: sack, seg: 14 })
    k.cyl(0.07, 0.07, 0.5, k.mat('#ffffff', { map: leopardTex(), rough: 0.9 }), -0.05, 0.5, -0.12, { parent: sack, rz: 70, rx: 10, seg: 10 })
  }
  // выручка: «Три рубля бумажкой. Остальные — медь и немного серебра» — в горсти у Кисы; деньги монтёру — у Остапа
  const note3 = k.mat('#7a8a5a', { rough: 0.9, side: THREE.DoubleSide })
  const copper = k.mat('#a8683a', { rough: 0.4, metal: 0.7 })
  const silver = k.mat('#c8c8c0', { rough: 0.3, metal: 0.8 })
  const cash = inHand(k, ippD, 'R', 0, -0.06, 0.05, [0, 0, 0])
  k.plane(0.13, 0.07, note3, 0, -0.01, 0.03, { parent: cash, rx: -70, rz: 20 })
  for (let i = 0; i < 7; i++) k.cyl(0.012, 0.012, 0.004, i % 3 ? copper : silver, Math.sin(i * 2.1) * 0.03, 0.005 + i * 0.002, 0.03 + Math.cos(i * 1.7) * 0.02, { parent: cash, seg: 10, cast: false })
  const pay = inHand(k, ostap, 'R', 0, -0.07, 0.05, [0, 0, 0])
  for (let i = 0; i < 3; i++) k.plane(0.13, 0.07, note3, 0.005 * i, -0.01 - 0.004 * i, 0.03, { parent: pay, rx: -75 + i * 8, rz: 10 + i * 12 })
  // растоптанный пиджак
  const jacket = k.group(JACKET[0], 0.015, JACKET[1], { ry: 24 })
  {
    const m = k.tex(jacketTex(), [0.7, 0.7], { rough: 0.95 })
    const body: [number, number][] = [[-0.27, -0.36], [0.27, -0.36], [0.3, 0.2], [0.62, 0.34], [0.66, 0.24], [0.33, 0.06], [0.33, 0.33], [0.12, 0.38], [0, 0.3], [-0.12, 0.38], [-0.33, 0.33], [-0.34, 0.08], [-0.6, 0.0], [-0.64, 0.1], [-0.3, 0.24]]
    k.extrude(body, 0.025, m, 0, 0, 0, { parent: jacket, rx: -90, cast: false })
  }
  // монтёр приносит два стула (седьмой день, вечер)
  const chairs = k.group()
  for (const [x, z, r] of CHAIRS) gambsChair(k, x, z, r, { parent: chairs })

  // ── позы ──
  const cueO = new Cue()
  const cueI = new Cue()
  const cueM = new Cue()
  let ipp: Doll = ippA
  const show = (d: Doll) => {
    for (const x of ipps) x.root.visible = x === d
    ipp = d
  }
  let clock = 0
  k.anim((t) => (clock = t))
  /** Поставить куклу и сразу принять позу (кадр может сняться раньше, чем пройдёт первый такт сцены). */
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const toIpp = (x: number, z: number) => faceTo(x, z, IPP_AT[0], IPP_AT[1])
  /** Ходить по точкам, пока жива затея. */
  const walkLoop = (d: Doll, cue: Cue, id: number, pts: [number, number][], speed: number) => {
    const step = async (j: number): Promise<void> => {
      if (!cue.live(id)) return
      const [x, z] = pts[j % pts.length]
      await d.walkTo(x, z, speed)
      return step(j + 1)
    }
    void step(0)
  }

  let oState = '-'
  let iState = '-'
  let mState = '-'
  let stomp = false
  let smokeT = -1
  let dustT = -1
  const setOstap = (s: string) => {
    if (s === oState) return
    oState = s
    const id = cueO.next()
    ostap.root.visible = s !== ''
    hatO.visible = s === 'hat'
    pay.visible = s === 'money'
    stomp = s === 'stomp'
    const [ox, oz] = OSTAP_AT
    switch (s) {
      case 'sleep':
        // на левой скамье, привалившись к спинке: голова на груди
        at(ostap, BENCH_L.x - 0.45, BENCH_L.z - 0.05, BENCH_L.ry, { sit: true, seat: 0.45, bow: 10, lean: 8, head: [14, 44, 14], armL: ARMS.crossed, armR: ARMS.crossedB })
        ostap.life = 0.35
        break
      case 'look':
        at(ostap, ox, oz, faceTo(ox, oz, MECH_AT[0], MECH_AT[1]), { armL: HIP, armR: HIP, head: [0, 4, 0] })
        ostap.life = 1
        break
      case 'talk':
      case 'money':
        at(ostap, ox + 0.15, oz - 0.05, faceTo(ox, oz, MECH_AT[0], MECH_AT[1]), { armL: HIP, armR: s === 'money' ? REACH : [40, -12, 60, -20], head: [0, 2, 0] })
        break
      case 'hug':
        at(ostap, MECH_AT[0] - 0.62, MECH_AT[1] + 0.12, faceTo(MECH_AT[0] - 0.62, MECH_AT[1] + 0.12, MECH_AT[0], MECH_AT[1]), { armL: HUG, armR: HUG, bow: 6, head: [0, -4, 0] })
        break
      case 'whisper':
        at(ostap, IPP_AT[0] + 0.55, IPP_AT[1] + 0.12, toIpp(IPP_AT[0] + 0.55, IPP_AT[1] + 0.12), { bow: 12, lean: -6, head: [0, 6, -10], armL: ARMS.back, armR: [40, -20, 120, -60] })
        break
      case 'stern':
      case 'teach':
      case 'shout':
      case 'go': {
        const x = IPP_AT[0] + 1.15
        const z = IPP_AT[1] + 0.3
        if (s === 'go') {
          at(ostap, x, z, 100, { armL: ARMS.down, armR: ARMS.down })
          void ostap.walkTo(9.5, 1.2, 1.25)
          break
        }
        const pose: Pose =
          s === 'stern' ? { armL: CROSS_L, armR: CROSS_R, head: [0, -4, 0] } : s === 'teach' ? { armL: HIP, armR: FINGER, head: [0, -2, 0] } : { armL: UP, armR: UP, bow: 10, head: [0, -6, 0] }
        at(ostap, x, z, toIpp(x, z), pose)
        break
      }
      case 'circle': {
        // «задумчиво обошел кругом Воробьянинова»
        at(ostap, IPP_AT[0] + 0.95, IPP_AT[1], 0, { armL: ARMS.back, armR: ARMS.back, head: [0, 12, 0] })
        const pts: [number, number][] = []
        for (let i = 1; i <= 10; i++) {
          const a = (i / 10) * Math.PI * 2
          pts.push([IPP_AT[0] + Math.cos(a) * 0.95, IPP_AT[1] - Math.sin(a) * 0.8])
        }
        walkLoop(ostap, cueO, id, pts, 0.6)
        break
      }
      case 'stomp':
        at(ostap, JACKET[0] + 0.05, JACKET[1] - 0.05, -38, { bow: 16, armL: [30, 24, 40, 0], armR: [30, -24, 40, 0], head: [0, 30, 0] })
        break
      case 'hat':
        at(ostap, JACKET[0] + 0.45, JACKET[1] - 0.15, toIpp(JACKET[0] + 0.45, JACKET[1] - 0.15), { armR: [50, -10, 40, 0], armL: POINT, head: [0, 8, 0] })
        break
      case 'wait':
        // полночь: сидит на ступени ротонды, ждёт
        at(ostap, 0.75, RZ + 3.0, -8, { sit: true, seat: 0.36, bow: 4, head: [-26, 0, 0], armL: ARMS.lap, armR: [36, -6, 70, -30] })
        break
      case 'chairs':
        at(ostap, CHAIRS[0][0] - 0.75, CHAIRS[0][1] - 0.2, faceTo(CHAIRS[0][0] - 0.75, CHAIRS[0][1] - 0.2, CHAIRS[0][0], CHAIRS[0][1]), { bow: 24, armL: [50, 10, 30, 0], armR: [50, -10, 30, 0], head: [0, 20, 0] })
        break
      default:
        ostap.root.visible = false
    }
    if (s !== 'sleep') ostap.life = 1
  }
  const setIpp = (s: string) => {
    if (s === iState) return
    iState = s
    const id = cueI.next()
    const [ix, iz] = IPP_AT
    const toO = faceTo(ix, iz, ix + 1.15, iz + 0.3)
    hatB.visible = s === 'shirt'
    hatC.visible = ['dirty', 'count', 'proud', 'beg', 'go'].includes(s)
    cash.visible = s === 'money'
    switch (s) {
      case 'sleep':
        show(ippA)
        at(ippA, BENCH_L.x + 0.45, BENCH_L.z + 0.15, BENCH_L.ry, { sit: true, seat: 0.45, bow: 8, lean: -10, head: [-22, 30, -16], armL: ARMS.lap, armR: ARMS.lap })
        ippA.life = 0.3
        break
      case 'stand':
        show(ippA)
        at(ippA, ix, iz, faceTo(ix, iz, MECH_AT[0], MECH_AT[1]), { armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] })
        ippA.life = 1
        break
      case 'shirt':
        // «— Что вы делаете? — завопил Воробьянинов»
        show(ippB)
        at(ippB, ix, iz, toO + 10, { armL: [100, 30, 60, 0], armR: [100, -30, 60, 0], lean: -6, bow: -4, head: [0, 14, 0] })
        break
      case 'dust':
        // посыпает брюки пылью, оросив их нарзаном
        show(ippB)
        at(ippB, ix, iz, toO - 20, { bow: 40, armL: [44, 10, 20, 0], armR: [60, -10, 30, 0], head: [0, 20, 0] })
        break
      case 'dirty':
        show(ippC)
        at(ippC, ix, iz, toO, { bow: 10, armL: [16, 8, 40, -10], armR: ARMS.down, head: [0, 16, 0] })
        break
      case 'count':
        // «ен, де, труа, катр, сенк… сис… сис… жур» — считает на пальцах
        show(ippC)
        at(ippC, ix, iz, toO, { bow: 6, armL: [16, 8, 40, -10], armR: [70, -18, 120, -40], head: [-10, -10, 8] })
        break
      case 'proud':
        // «Грудь его выгнулась, как Дворцовый мост в Ленинграде»
        show(ippC)
        at(ippC, ix, iz, toO, { bow: -16, lean: 0, armL: [-24, 16, 20, 0], armR: [-24, -16, 20, 0], head: [0, -18, 0] })
        smokeT = 0
        break
      case 'beg':
        // «Еще раз. Жалостнее!» — с протянутой рукой
        show(ippC)
        at(ippC, ix, iz, toO, { bow: 18, armL: [16, 8, 40, -10], armR: REACH, head: [0, 10, 10] })
        break
      case 'go':
        show(ippC)
        at(ippC, ix, iz, -110, { bow: 14, armL: [16, 8, 40, -10], armR: ARMS.down, head: [0, 14, 0] })
        void ippC.walkTo(-10, 1.0, 0.7)
        break
      case 'back': {
        // полночь: «согбенная фигура предводителя появилась у источника»
        show(ippD)
        at(ippD, -5.2, 0.8, 70, { bow: 26, armL: ARMS.down, armR: ARMS.down, head: [0, 14, 0] })
        void (async () => {
          await ippD.walkTo(-0.3, RZ + 3.65, 0.55)
          if (cueI.live(id)) ippD.pose({ turn: faceTo(-0.3, RZ + 3.65, 0.75, RZ + 3.0) }, 0.5)
        })()
        break
      }
      case 'money':
        show(ippD)
        at(ippD, -0.25, RZ + 3.6, faceTo(-0.25, RZ + 3.6, 0.75, RZ + 3.0), { bow: 18, armL: ARMS.down, armR: [70, -6, 30, -20], head: [0, 16, 0] })
        break
      case 'watch':
        show(ippD)
        at(ippD, ix - 0.2, iz + 0.1, faceTo(ix, iz, MECH_AT[0], MECH_AT[1]), { bow: 8, armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] })
        break
      case 'chairs':
        show(ippD)
        at(ippD, CHAIRS[1][0] + 0.7, CHAIRS[1][1] - 0.35, faceTo(CHAIRS[1][0] + 0.7, CHAIRS[1][1] - 0.35, CHAIRS[1][0], CHAIRS[1][1]), { bow: 20, armL: [40, 10, 60, -20], armR: [40, -10, 60, -20], head: [0, 18, 0] })
        break
      default:
        for (const d of ipps) d.root.visible = false
    }
    void id
  }
  const setMech = (s: string) => {
    if (s === mState) return
    mState = s
    cueM.next()
    mech.root.visible = s !== ''
    mug.visible = s === 'drink' || s === 'talk' || s === 'hug'
    sack.visible = s === 'drink' || s === 'talk' || s === 'hug'
    const [mx, mz] = MECH_AT
    const toO = faceTo(mx, mz, OSTAP_AT[0], OSTAP_AT[1])
    mech.sway = s === 'go' ? 0 : 1.2
    switch (s) {
      case 'drink':
        at(mech, mx, mz, -35, { armR: DRINK, armL: ARMS.down, head: [0, -24, 0], bow: -6 })
        break
      case 'talk':
        at(mech, mx, mz, toO, { armR: [36, -8, 60, -20], armL: [40, 20, 70, 0], head: [0, 4, 6] })
        break
      case 'hug':
        at(mech, mx, mz, toO, { armR: HUG, armL: HUG, bow: 6, head: [0, -6, 8] })
        break
      case 'go':
        at(mech, mx, mz, 100, { armL: ARMS.down, armR: ARMS.down, head: [0, -10, 0] })
        void mech.walkTo(12, 2.2, 0.75)
        break
      case 'money':
        at(mech, mx - 0.1, mz, toO, { armR: REACH, armL: ARMS.down, bow: 10, head: [0, 10, 0] })
        break
      case 'chairs':
        at(mech, CHAIRS[1][0] + 0.15, CHAIRS[1][1] - 0.75, faceTo(CHAIRS[1][0] + 0.15, CHAIRS[1][1] - 0.75, -0.2, -0.3), { armR: [40, -10, 50, -20], armL: [20, 10, 20, 0], head: [0, 0, 6] })
        break
    }
  }
  k.flagHooks.push((f: Flags) => {
    setOstap(f.ostap ?? '')
    setIpp(f.ipp ?? '')
    setMech(f.mech ?? '')
  })
  k.when((f) => f.jacket === 'ground', jacket)
  k.when((f) => f.mech === 'chairs' || f.ostap === 'chairs', chairs)

  // ── эффекты: дым из ноздрей, пыль ──
  const smoke = puffs(k, 10, '#d8d4cc', 0.16, undefined, 0.6)
  const dust = puffs(k, 10, '#c8b896', 0.3, undefined, 0.55)
  k.fx('smoke', 2.8, () => {
    smokeT = 0
  })
  k.fx('dust', 2.2, () => {
    dustT = 0
  })
  const hp = new THREE.Vector3()
  const fwd = new THREE.Vector3()
  const q = new THREE.Quaternion()

  // ── виды на говорящих: за куклой ──
  const follow = (view: View3D, d: Doll, w: number, h: number) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-50, Math.min(50, a * 0.6))
    view.pitch = 6
  }
  k.anim((t, dt) => {
    if (ostap.root.visible) follow(views.ostap, ostap, 1.5, 1.15)
    if (ipp.root.visible) follow(views.ipp, ipp, 1.5, 1.15)
    if (mech.root.visible) {
      follow(views.mechnikov, mech, 1.5, 1.15)
      // «Мечников, великолепно освещенный солнцем, удалился»: кадр идёт за ним
      if (mState === 'go') {
        mech.head.getWorldPosition(hp)
        views.sun.at = [hp.x + 1.2, hp.y - 0.5, hp.z]
        views.sun.w = 6
        views.sun.h = 4
        views.sun.yaw = -14
      }
    }
    // пара: Остап и Киса — середина между ними
    if (ostap.root.visible && ipp.root.visible) {
      ostap.head.getWorldPosition(hp)
      ipp.head.getWorldPosition(fwd)
      const dx = Math.abs(hp.x - fwd.x)
      views.pair.at = [(hp.x + fwd.x) / 2, Math.min(hp.y, fwd.y) - 0.35, (hp.z + fwd.z) / 2]
      views.pair.w = Math.max(2.6, dx + 1.6)
      views.pair.h = Math.max(2.0, views.pair.w * 0.72)
    }
    // говорящий в кадре вида smoke и money — Киса
    if (ipp.root.visible) {
      ipp.head.getWorldPosition(hp)
      views.smoke.at = [hp.x, hp.y - 0.05, hp.z]
      ipp.armR.c.getWorldPosition(fwd)
      views.money.at = [fwd.x, fwd.y, fwd.z]
    }
    // «принялся топтать пыльными штиблетами»
    if (stomp) {
      ostap.root.position.y = Math.abs(Math.sin(t * 7)) * 0.07
      ostap.v.lean = Math.sin(t * 7) * 5
    }
    // струя из крана играет
    R.stream.scale.x = R.stream.scale.z = 1 + Math.sin(t * 23) * 0.15
    ;(R.stream.material as THREE.MeshStandardMaterial).opacity = 0.5 + Math.sin(t * 17) * 0.1
    // дым из ноздрей: две струйки, клубы растут и тают
    if (smokeT >= 0) {
      smokeT += dt
      ippC.head.getWorldPosition(hp)
      ippC.head.getWorldQuaternion(q)
      fwd.set(0, 0, 1).applyQuaternion(q)
      smoke.forEach((s, i) => {
        const ph = (smokeT * 1.4 + i / smoke.length) % 1
        const side = i % 2 ? 1 : -1
        s.visible = smokeT < 3.2 && ippC.root.visible
        s.position.set(hp.x + fwd.x * (0.13 + ph * 0.25) + side * 0.02, hp.y + 0.0 + ph * 0.35, hp.z + fwd.z * (0.13 + ph * 0.25))
        const sc = 0.06 + ph * 0.3
        s.scale.set(sc, sc, 1)
        s.material.opacity = 0.7 * (1 - ph)
      })
      if (smokeT > 3.2) smokeT = -1
    }
    // пыль у сапог
    if (dustT >= 0) {
      dustT += dt
      dust.forEach((s, i) => {
        const ph = (dustT * 0.9 + i / dust.length) % 1
        s.visible = dustT < 2.6
        s.position.set(IPP_AT[0] + Math.sin(i * 2.3) * 0.3, 0.1 + ph * 0.6, IPP_AT[1] + 0.15 + Math.cos(i * 1.7) * 0.2)
        const sc = 0.15 + ph * 0.5
        s.scale.set(sc, sc, 1)
        s.material.opacity = 0.5 * (1 - ph)
      })
      if (dustT > 2.6) dustT = -1
    }
    // монтёр нетвёрдо стоит на ногах
    if (mech.root.visible && mState !== 'go') mech.v.lean = Math.sin(t * 0.9) * 3
  })
  void sM
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // первая ночь и полночное свидание: луна, фонарь у источника
  night: {
    sky: ['#04070d', '#0b1420', '#1a2632'],
    sun: { dir: [-0.5, 0.62, 0.6], color: '#a8bcd4', power: 1.4 },
    hemi: { sky: '#4a6078', ground: '#1c1e22', power: 1.5 },
    fog: { color: '#0c141c', density: 0.005 },
    exposure: 1.9,
    sat: 0.34,
    disc: { pos: [-90, 80, -260], r: 6, color: '#e6eef4', glow: 0.45 },
    stars: 0.85,
    lit: true,
    ink: '#04070a',
    paper: '#d6dce0',
    vignette: 0.66,
  },
  // утро: низкое солнце справа — «Мечников, великолепно освещенный солнцем, удалился»
  morning: {
    sky: ['#8fa6b8', '#cfd6cf', '#efe2c4'],
    sun: { dir: [0.72, 0.42, 0.55], color: '#ffe8c4', power: 3.0 },
    hemi: { sky: '#d8dcd8', ground: '#6a5e48', power: 1.15 },
    fog: { color: '#dcd8c8', density: 0.0018 },
    exposure: 1.22,
    sat: 0.46,
    disc: { pos: [220, 70, -160], r: 9, color: '#fff2d8', glow: 0.6 },
    vignette: 0.4,
  },
  // седьмой день, вечер: «вечером притащил два стула»
  evening: {
    sky: ['#3a4a62', '#a08a7a', '#f0b478'],
    sun: { dir: [-0.7, 0.24, 0.62], color: '#ffc08a', power: 2.2 },
    hemi: { sky: '#a8a4a0', ground: '#4a3a2c', power: 1.05 },
    fog: { color: '#b8a088', density: 0.004 },
    exposure: 1.35,
    sat: 0.5,
    disc: { pos: [-220, 40, -140], r: 9, color: '#ffd8a0', glow: 0.7 },
    vignette: 0.5,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 2.3, -2.6], w: 15, h: 9.5, pitch: 8 },
  source: { at: [0, SY + 0.95, BASIN.z - 0.2], w: 2.3, h: 1.9, pitch: 8 },
  sleep: { at: [BENCH_L.x, 0.85, BENCH_L.z - 0.1], w: 3.0, h: 2.1, yaw: 14, pitch: 10 },
  deal: { at: [-0.1, 1.25, -0.8], w: 4.6, h: 2.9, pitch: 6 },
  hug: { at: [MECH_AT[0] - 0.3, 1.35, MECH_AT[1]], w: 2.4, h: 1.9, pitch: 5 },
  pair: { at: [IPP_AT[0] + 0.55, 1.3, IPP_AT[1] + 0.1], w: 3.0, h: 2.2, pitch: 5 },
  props: { at: [MECH_AT[0] + 0.45, 0.75, MECH_AT[1] - 0.1], w: 2.0, h: 1.7, yaw: -10, pitch: 12 },
  sun: { at: [6.5, 1.6, 0.6], w: 13, h: 7.5, yaw: -8, pitch: 5 },
  circle: { at: [IPP_AT[0], 1.15, IPP_AT[1]], w: 3.2, h: 2.4, pitch: 9 },
  jacket: { at: [JACKET[0] - 0.2, 0.75, JACKET[1]], w: 2.6, h: 2.0, yaw: -6, pitch: 18 },
  trousers: { at: [IPP_AT[0] + 0.4, 0.85, IPP_AT[1]], w: 2.8, h: 2.1, pitch: 9 },
  smoke: { at: [IPP_AT[0], 1.7, IPP_AT[1]], w: 1.5, h: 1.25, pitch: 4 },
  money: { at: [-0.1, 1.1, RZ + 3.5], w: 1.6, h: 1.3, pitch: 10 },
  chairs: { at: [1.2, 0.95, 0.0], w: 4.2, h: 2.7, pitch: 8 },
  // говорящие — пересчитываются каждый кадр
  ostap: { at: [OSTAP_AT[0], 1.6, OSTAP_AT[1]], w: 1.5, h: 1.15 },
  ipp: { at: [IPP_AT[0], 1.6, IPP_AT[1]], w: 1.5, h: 1.15 },
  mechnikov: { at: [MECH_AT[0], 1.55, MECH_AT[1]], w: 1.5, h: 1.15 },
}

export const istochnik3d: Scene3D = {
  id: 'istochnik',
  title: 'Нарзанный источник',
  fov: 30,
  shadow: { center: [0, 1, -3], size: 13 },
  cast: [OSTAP_DUSTY, IPP_RAGGED_HAT, IPP_SHIRT36, IPP_BEGGAR, IPP_BEGGAR_HAT, MECH_SHABBY],
  defaultTime: 'morning',
  times,
  liveViews: true,
  build(k) {
    const R = rotunda(k)
    const G = grounds(k)
    people(k, istochnik3d.views, R)
    // ночью от фонаря и луны — мягкая подсветка спереди; утром — отражённый свет от гравия
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 1.6, 26, 1.2)
    fill.position.set(0, 4, 7)
    k.root.add(fill)
    k.timed.push((time, lit) => {
      fill.intensity = lit ? 0.9 : time === 'evening' ? 1.4 : 1.8
      fill.color.set(lit ? '#b8c8e0' : '#fff0dc')
    })
    // ночью внутри ротонды теплится отсвет фонаря на воде
    const glowWater = k.puff('#ffe0a8', 1.4, 0, SY + 0.7, BASIN.z, 0.0)
    k.timed.push((_t, lit) => {
      glowWater.material.opacity = lit ? 0.18 : 0
    })
    void G
    void softDisc
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(istochnik3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    source: [0, SY + 1.02, PIL.z + 0.42],
    props: [MECH_AT[0] + 0.55, 0.55, MECH_AT[1] - 0.1],
    jacket: [JACKET[0], 0.05, JACKET[1]],
    money: [-0.1, 1.1, RZ + 3.5],
    chairs: [CHAIRS[0][0], 0.9, CHAIRS[0][1]],
  },
}

void SERIF
void ([0, 0, 0] as V3)
