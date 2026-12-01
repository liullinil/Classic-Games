// Пассанаур, гостиница «Франция» — в объёме (глава XXXIX «Землетрясение»).
// «В Пассанауре, в жарком богатом селении с двумя гостиницами и несколькими духанами, друзья выпросили чурек
// и залегли в кустах напротив гостиницы «Франция» с садом и двумя медвежатами на цепи»; «скоро отдых был нарушен
// визгом автомобильных сирен, шорохом новых покрышек по кремневому шоссе и радостными возгласами»; «К «Франции»
// подкатили цугом три однотипных новеньких автомобиля»; «Из первой машины выпрыгнул Персицкий. За ним вышел «Суд
// и быт», расправляя запыленные волосы»; «Во «Франции» заходили сонные фигуры и раздались крики барана, которого
// волокли за ноги на кухню»; «Персицкий, сидя у руля, сделал ручкой. Но Персицкий уехал в прекрасном автомобиле
// к сияющим далям… а великий комбинатор остался на пыльной дороге с дураком-компаньоном».
//
// Зритель смотрит из +Z в −Z. Шоссе (кремнистое, белёсое) идёт вдоль X; машины едут с гор (−X) к Тифлису (+X).
//   За шоссе: гостиница «Франция» — двухэтажный дом с деревянной резной галереей и вывеской, перед ним — сад
//   за низкой оградой: столы под деревьями, у калитки на цепях — два медвежонка; сбоку — дверь кухни. Левее —
//   вторая гостиница, правее — духаны. Позади — лесистые склоны долины Арагвы, тополя.
//   Перед шоссе (ближе к зрителю) — кусты, в которых лежат концессионеры.
//
// Время: day (жаркий полдень) · evening.
// Флаги:
//   pair = walk (входят в селение) | bushes (лежат в кустах, едят чурек) | peek (выглянули) | bow (Остап у
//          автомобилей раскланивается, Киса — в кустах) | talk (разговор с Персицким) | pay (Авдотьин выдаёт три
//          рубля) | road (оба на пыльной дороге смотрят вслед) | leave (уходят из Пассанаура, мечтая)
//   cars = arrive (подкатывают цугом и встают) | stop (стоят у «Франции») | go (уезжают к сияющим далям)
//   club = out (высыпали из машин) | eat (за столами в саду — пожиратели шашлыка) | board (по машинам)
//   persick = out (выпрыгнул) | talk | bow | wheel (сидит у руля, делает ручкой)
//   sheep = drag — повар волочёт барана за ноги на кухню
// Виды: wide, hotel, sign, bears, bushes, churek, road, peek, cars, persick, sudbyt, club, kitchen, bow, avd, wheel,
//   away, dust, leave; говорящие ostap, ipp, persick — за куклой (liveViews).
// Предметы: bears (медвежата на цепи), cars (три автомобиля автоклуба), churek (чурек).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, roofTin, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { REKLAMA } from './cast/ch24'
import { ARNO, AVDOTYEV, FRANCE_COOK, FRANCE_HOST, IPP_BEGGAR_HAT, KHUDOZHNIK, MASHINISTKA, OSTAP_DUSTY, PERSICK_HAT, SUDIBYT } from './cast/ch39'
import { fbm, ridge, ridgeTex, terrain } from './parts/caucasus'
import { CAR_SEAT, motorcar, rollMotorcar, type Motorcar } from './parts/motorcar'
import { rod } from './parts/shapes'
import { bush, grassTex, poplar, roundTree, slopeTex } from './parts/summer'
import { Cue, clamp, inHand, smooth } from './parts/town'

const INK = '#1c1915'
const PAPER = '#efe6d0'
const RED = '#c8321f'

// ───────────── размеры ─────────────

/** Шоссе вдоль X, ширина 6. */
const ROAD_HALF = 3
/** Гостиница: фасад в плоскости z = HOTEL.z, от x0 до x1. */
const HOTEL = { x0: -7, x1: 9, z: -13, h1: 3.6, h2: 3.2 }
/** Сад перед гостиницей: ограда по z = GARDEN_Z, калитка у GATE_X. */
const GARDEN_Z = -4.4
const GATE_X = -1.2
/** Столы в саду. */
const TABLES: [number, number][] = [
  [1.6, -8.0],
  [5.6, -8.4],
]
/** Медвежата у ограды сада, на обочине — столб, к которому прикованы. */
const BEAR_POST: [number, number] = [8.6, -3.7]
/** Дверь кухни — в торце справа. */
const KITCHEN: [number, number] = [HOTEL.x1 + 0.1, HOTEL.z + 2.6]
/** Где лежат в кустах (перед ними — шоссе): Остап и Киса. */
const LIE_O: [number, number] = [-0.4, 4.7]
const LIE_I: [number, number] = [-3.3, 4.8]
/** Где Остап раскланивается с Персицким — в саду, у калитки. */
const BOW_AT: [number, number] = [GATE_X + 0.4, -5.6]
/** Где встают машины: первая — у калитки, остальные — цугом за ней. */
const CAR_Z = -1.2
const CAR_STOP = [3.0, -4.4, -11.8]

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const EAT: Arm = [60, -16, 120, -40]
const WAVE: Arm = [150, 22, 30, 0]

// ───────────── фактуры ─────────────

/** «Кремневое шоссе»: белёсый щебень, пыль. */
function flintTex(): THREE.CanvasTexture {
  return canvasTex('pas-flint', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c4baa4'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 22, 0.16, 0.5)
    for (let i = 0; i < 7000; i++) {
      const v = 0.78 + rnd() * 0.4
      ctx.fillStyle = `rgba(${Math.round(200 * v)},${Math.round(192 * v)},${Math.round(172 * v)},0.6)`
      ctx.fillRect(rnd() * w, rnd() * h, 1.5 + rnd() * 2.5, 1.5 + rnd() * 2.5)
    }
    for (const y of [0.3, 0.7]) {
      ctx.fillStyle = 'rgba(120,110,90,0.12)'
      ctx.fillRect(0, h * y - 14, w, 28)
    }
    speckle(ctx, w, h, rnd, 2000, 0.08)
  })
}

/** Резной край галереи: зубчики, просечки. */
function carvedTex(): THREE.CanvasTexture {
  return canvasTex('pas-carved', 512, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#6a4a30'
    ctx.fillRect(0, 0, w, h * 0.45)
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath()
      ctx.moveTo(x, h * 0.45)
      ctx.lineTo(x + 16, h * 0.95)
      ctx.lineTo(x + 32, h * 0.45)
      ctx.fill()
    }
    ctx.fillStyle = 'rgba(0,0,0,0)'
    ctx.globalCompositeOperation = 'destination-out'
    for (let x = 16; x < w; x += 32) {
      ctx.beginPath()
      ctx.arc(x, h * 0.25, 6, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'source-over'
  })
}

// ───────────── гостиница и сад ─────────────

interface Hotel {
  bears: { root: THREE.Group; head: THREE.Group; body: THREE.Mesh }[]
  ram: THREE.Group
  kitchenDoor: THREE.Mesh
  shashlyk: THREE.Group
}

/** Медвежонок: бурое пушистое тело, голова с круглыми ушами и светлой мордочкой, ошейник с цепью. Смотрит в +Z. */
function bearCub(k: Kit, x: number, z: number, ry: number): { root: THREE.Group; head: THREE.Group; body: THREE.Mesh } {
  const root = k.group(x, 0, z, { ry })
  const fur = k.mat('#4a3424', { rough: 1 })
  const furL = k.mat('#6a4a30', { rough: 1 })
  const snout = k.mat('#a08060', { rough: 0.9 })
  const body = k.ball(0.26, fur, 0, 0.3, 0, { parent: root, scale: [0.85, 0.8, 1.2], seg: 12 })
  for (const [dx, dz] of [[-0.13, 0.17], [0.13, 0.17], [-0.13, -0.17], [0.13, -0.17]]) k.cyl(0.07, 0.08, 0.22, furL, dx, 0, dz, { parent: root, seg: 8 })
  const head = k.group(0, 0.42, 0.28, { parent: root })
  k.ball(0.15, fur, 0, 0, 0, { parent: head, seg: 12 })
  k.ball(0.07, snout, 0, -0.03, 0.12, { parent: head, scale: [1, 0.8, 1.1], seg: 10 })
  k.ball(0.022, k.mat('#141010', { rough: 0.4 }), 0, -0.01, 0.2, { parent: head, seg: 6, cast: false })
  for (const s of [-1, 1]) k.ball(0.05, fur, s * 0.1, 0.11, -0.02, { parent: head, scale: [1, 1, 0.6], seg: 8 })
  // ошейник
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.015, 5, 14), k.mat('#3a3430', { rough: 0.5, metal: 0.6 }))
  collar.position.set(0, 0.38, 0.2)
  collar.rotation.x = 0.4
  root.add(collar)
  return { root, head, body }
}

function hotel(k: Kit): Hotel {
  const g = k.group()
  // земля: лужайка, сад, шоссе; позади — склон долины
  const grass = k.texN(grassTex('pas', '#6c7846'), 1, 1, { rough: 1 })
  // дно долины: ровные луга и сады; к горам — чуть в подъём
  terrain(k, {
    x0: -90,
    x1: 90,
    z0: -150,
    z1: 30,
    step: 4,
    tile: 10,
    h: (x, z) => (z < -24 ? Math.min(1, (-z - 24) / 30) * ((fbm(x / 18, z / 18, 4) - 0.5) * 2.4 + (-z - 24) * 0.04) : z > 14 ? -(z - 14) * 0.2 : -0.04),
    mat: grass,
    parent: g,
  })
  k.plane(140, ROAD_HALF * 2, k.texN(flintTex(), 140 / 5, 1, { rough: 0.95 }), 0, 0.01, 0, { rx: -90, receive: true, parent: g })
  // сад: утоптанная земля под столами, дорожка к дверям
  k.plane(18, 8.2, k.texN(grassTex('pas-garden', '#7a7a4a'), 4, 2, { rough: 1 }), 1, 0.006, (GARDEN_Z + HOTEL.z) / 2 + 0.2, { rx: -90, receive: true, parent: g })
  k.plane(2.2, HOTEL.z - GARDEN_Z - 0.2, k.mat('#b8ac92', { rough: 1 }), GATE_X, 0.01, (GARDEN_Z + HOTEL.z) / 2, { rx: -90, receive: true, parent: g })
  k.bake(g)

  // гостиница: штукатурка, два этажа, деревянная галерея во всю ширину второго этажа, железная крыша
  const h = k.group()
  const wall = k.tex(plaster('#e2d6bc', { worn: 0.6, key: 'pas-hotel' }), [3, 3], { rough: 0.9 })
  const wood = k.mat('#6a4a30', { rough: 0.8 })
  const dark = k.mat('#2a2622', { rough: 0.8 })
  const glass = k.mat('#2a3236', { rough: 0.25, metal: 0.3 })
  const W = HOTEL.x1 - HOTEL.x0
  const H = HOTEL.h1 + HOTEL.h2
  const cx = (HOTEL.x0 + HOTEL.x1) / 2
  k.box(W, H, 9, wall, cx, 0, HOTEL.z - 4.5, { parent: h })
  // окна и двери первого этажа
  for (const x of [HOTEL.x0 + 1.6, HOTEL.x0 + 4.0, HOTEL.x1 - 4.2, HOTEL.x1 - 1.6]) {
    k.box(1.1, 1.7, 0.06, glass, x, 0.9, HOTEL.z + 0.02, { parent: h })
    k.box(1.3, 0.1, 0.14, k.mat('#efe8d6', { rough: 0.8 }), x, 2.62, HOTEL.z + 0.06, { parent: h })
  }
  k.box(1.6, 2.6, 0.08, dark, GATE_X, 0, HOTEL.z + 0.03, { parent: h })
  // галерея второго этажа: настил на консолях, резные перила и столбы, навес
  k.box(W + 0.6, 0.14, 1.8, wood, cx, HOTEL.h1, HOTEL.z + 0.9, { parent: h })
  for (let x = HOTEL.x0; x <= HOTEL.x1 + 0.01; x += 2) {
    k.box(0.14, HOTEL.h2, 0.14, wood, x, HOTEL.h1 + 0.14, HOTEL.z + 1.7, { parent: h })
    rod(k, [x, HOTEL.h1 - 0.9, HOTEL.z + 0.05], [x, HOTEL.h1, HOTEL.z + 1.6], 0.05, wood, h, 5)
  }
  k.box(W + 0.4, 0.08, 0.1, wood, cx, HOTEL.h1 + 0.95, HOTEL.z + 1.72, { parent: h })
  for (let x = HOTEL.x0 + 0.25; x < HOTEL.x1; x += 0.28) k.box(0.05, 0.8, 0.05, wood, x, HOTEL.h1 + 0.14, HOTEL.z + 1.72, { parent: h, cast: false })
  // окна-двери второго этажа на галерею
  for (const x of [HOTEL.x0 + 2, HOTEL.x0 + 5.5, HOTEL.x1 - 5.5, HOTEL.x1 - 2]) k.box(1.0, 2.2, 0.06, glass, x, HOTEL.h1 + 0.3, HOTEL.z + 0.02, { parent: h })
  // крыша: железо, свесы над галереей
  const roofM = k.tex(roofTin('#7a6a5a'), [2, 2], { rough: 0.7 })
  const rf = k.box(W + 1.4, 0.12, 11.6, roofM, cx, H + 0.15, HOTEL.z - 3.6, { parent: h })
  rf.rotation.x = -0.12
  k.bake(h)
  // резной подзор галереи
  const carved = k.mat('#ffffff', { map: carvedTex(), transparent: true, side: THREE.DoubleSide, rough: 0.8 })
  carved.map!.wrapS = THREE.RepeatWrapping
  carved.map!.repeat.set(8, 1)
  k.plane(W + 0.4, 0.34, carved, cx, H - 0.02, HOTEL.z + 1.78)
  // вывеска «ФРАНЦИЯ»
  const sign = signTex('pas-france', 5, 0.8, [{ text: 'ГОСТИНИЦА «ФРАНЦИЯ»', size: 0.42, color: PAPER, serif: true, ls: 0.1 }], { bg: '#24325a', border: '#c9a24a', worn: 0.35, pad: 0.06 })
  k.plane(5, 0.8, k.mat('#ffffff', { map: sign, rough: 0.6 }), GATE_X + 2.6, HOTEL.h1 - 0.62, HOTEL.z + 0.05)
  // дверь кухни — в правом торце, к ней — тропка
  const kitchenDoor = k.box(0.06, 2.2, 1.1, dark, HOTEL.x1 + 0.03, 0, KITCHEN[1], { cast: false })
  const kt = signTex('pas-kitchen', 1.2, 0.3, [{ text: 'КУХНЯ', size: 0.16, color: INK, ls: 0.12 }], { bg: PAPER, border: INK, worn: 0.4, pad: 0.06 })
  k.plane(1.0, 0.25, k.mat('#ffffff', { map: kt, rough: 0.7 }), HOTEL.x1 + 0.07, 2.45, KITCHEN[1], { ry: 90 })
  k.plane(1.4, 8, k.mat('#a89c84', { rough: 1 }), HOTEL.x1 + 0.8, 0.008, KITCHEN[1] + 3.4, { rx: -90, receive: true })

  // ограда сада: низкий штакетник с калиткой
  const f = k.group()
  const fenceM = k.mat('#e8e0cc', { rough: 0.8 })
  for (let x = HOTEL.x0 - 1; x <= HOTEL.x1 + 1; x += 0.22) {
    if (Math.abs(x - GATE_X) < 1.0) continue
    k.box(0.07, 0.95, 0.03, fenceM, x, 0, GARDEN_Z, { parent: f, cast: false })
  }
  for (const y of [0.3, 0.75]) {
    k.box(GATE_X - 1 - (HOTEL.x0 - 1), 0.06, 0.04, fenceM, (HOTEL.x0 - 1 + GATE_X - 1) / 2, y, GARDEN_Z - 0.03, { parent: f, cast: false })
    k.box(HOTEL.x1 + 1 - (GATE_X + 1), 0.06, 0.04, fenceM, (GATE_X + 1 + HOTEL.x1 + 1) / 2, y, GARDEN_Z - 0.03, { parent: f, cast: false })
  }
  for (const x of [GATE_X - 1, GATE_X + 1]) k.box(0.16, 1.3, 0.16, fenceM, x, 0, GARDEN_Z, { parent: f })
  k.bake(f)
  // столы и скамьи в саду, на столах — бутылки и тарелки; шашлык на шампурах (когда едят)
  const tab = k.group()
  const tw = k.tex(planks('#8a6a46', { dir: 'h', n: 5, worn: 0.5, key: 'pas-table' }), [1, 1], { rough: 0.85 })
  for (const [x, z] of TABLES) {
    k.box(2.6, 0.06, 1.0, tw, x, 0.74, z, { parent: tab })
    for (const [dx, dz] of [[-1.15, -0.4], [1.15, -0.4], [-1.15, 0.4], [1.15, 0.4]]) k.box(0.07, 0.74, 0.07, tw, x + dx, 0, z + dz, { parent: tab })
    for (const dz of [-0.85, 0.85]) {
      k.box(2.6, 0.06, 0.32, tw, x, 0.44, z + dz, { parent: tab })
      for (const dx of [-1.1, 1.1]) k.box(0.07, 0.44, 0.24, tw, x + dx, 0, z + dz, { parent: tab })
    }
    for (const dx of [-0.8, 0, 0.8]) k.cyl(0.13, 0.11, 0.02, k.mat('#f0ece2', { rough: 0.5 }), x + dx, 0.8, z, { parent: tab, seg: 14 })
    k.cyl(0.04, 0.04, 0.26, k.mat('#2e4a2a', { rough: 0.2, metal: 0.2 }), x - 0.3, 0.8, z + 0.2, { parent: tab, seg: 8 })
  }
  k.bake(tab)
  const shashlyk = k.group()
  const meat = k.mat('#6a3a22', { rough: 0.8 })
  const steel = k.mat('#a8a8a4', { rough: 0.3, metal: 0.8 })
  for (const [x, z] of TABLES)
    for (const dx of [-0.8, 0, 0.8]) {
      rod(k, [x + dx - 0.2, 0.84, z - 0.05], [x + dx + 0.24, 0.84, z + 0.08], 0.004, steel, shashlyk, 4)
      for (let i = 0; i < 4; i++) k.ball(0.03, meat, x + dx - 0.12 + i * 0.08, 0.845, z - 0.02 + i * 0.025, { parent: shashlyk, seg: 6, cast: false })
    }
  shashlyk.visible = false
  // деревья сада и вдоль шоссе
  for (const [x, z, hh, s] of [[-5.4, -9.6, 7, 1], [6.6, -11.2, 7.5, 2], [-3.0, -6.4, 6, 3]] as const) roundTree(k, x, z, hh, { seed: s, leaf: '#6e8a4a' })
  for (const [x, z, hh, s] of [[-16, -6, 16, 4], [-19, -10, 15, 5], [16, -6, 16, 6], [20, -9, 15, 7], [-30, 9, 14, 8]] as const) poplar(k, x, z, hh, { seed: s })
  // кусты перед шоссе: в них лежат концессионеры
  for (const [x, z, r, s] of [[-6.2, 5.9, 1.1, 11], [-1.9, 5.8, 1.0, 12], [1.4, 6.0, 1.2, 13], [4.4, 5.7, 1.0, 14], [-9.0, 6.2, 0.9, 15], [7.4, 6.1, 1.1, 16]] as const)
    bush(k, x, z, r, { seed: s, leaf: '#5e7a40' })
  // столб с медвежатами на цепях
  const iron = k.mat('#3a3430', { rough: 0.5, metal: 0.6 })
  k.cyl(0.08, 0.1, 1.4, k.mat('#5a4430', { rough: 0.9 }), BEAR_POST[0], 0, BEAR_POST[1], { seg: 8 })
  const bears = [bearCub(k, BEAR_POST[0] - 0.9, BEAR_POST[1] + 0.5, 30), bearCub(k, BEAR_POST[0] + 0.8, BEAR_POST[1] + 0.7, -40)]
  for (const b of bears) {
    const p = b.root.position
    rod(k, [BEAR_POST[0], 0.9, BEAR_POST[1]], [p.x + Math.sin(b.root.rotation.y) * 0.2, 0.36, p.z + Math.cos(b.root.rotation.y) * 0.2], 0.012, iron, undefined, 4)
  }
  // баран: белая кудлатая шерсть, тёмная морда, рога завитком
  const ram = k.group(0, 0, 0)
  const wool = k.mat('#e8e2d2', { rough: 1 })
  const face = k.mat('#3a3028', { rough: 0.9 })
  k.ball(0.32, wool, 0, 0.42, 0, { parent: ram, scale: [1.3, 0.8, 0.8], seg: 12 })
  for (let i = 0; i < 10; i++) k.ball(0.11, wool, -0.32 + (i % 5) * 0.16, 0.56 + (i > 4 ? 0.04 : -0.06), (i > 4 ? 0.1 : -0.1), { parent: ram, seg: 6, cast: false })
  const rh = k.group(0.44, 0.52, 0, { parent: ram })
  k.ball(0.11, face, 0.06, 0, 0, { parent: rh, scale: [1.4, 0.9, 0.8], seg: 10 })
  for (const s of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.022, 6, 12, Math.PI * 1.5), k.mat('#8a7a5a', { rough: 0.7 }))
    horn.position.set(-0.02, 0.06, s * 0.08)
    horn.rotation.set(0, s * 0.3, 0)
    rh.add(horn)
  }
  for (const [dx, dz] of [[-0.3, -0.12], [-0.3, 0.12], [0.28, -0.12], [0.28, 0.12]]) k.cyl(0.03, 0.025, 0.3, face, dx, 0.02, dz, { parent: ram, seg: 6 })
  ram.visible = false
  return { bears, ram, kitchenDoor, shashlyk }
}

/** Улица селения: вторая гостиница, духаны, склоны долины. */
function village(k: Kit): void {
  const g = k.group()
  const tin = k.tex(roofTin('#8a6a52'), [2, 2], { rough: 0.7 })
  const dark = k.mat('#2a2622', { rough: 0.8 })
  const glass = k.mat('#2a3236', { rough: 0.25, metal: 0.3 })
  const houses: [number, number, number, number, string, string][] = [
    // вторая гостиница — левее, двухэтажная
    [-28, -12, 12, 6.4, '#d6ccb4', 'ГОСТИНИЦА'],
    // духаны — правее
    [17, -11, 7, 3.4, '#cfc4a8', 'ДУХАН'],
    [27, -10.4, 6.5, 3.2, '#d8ceb6', 'ДУХАН «АРАГВИ»'],
    [-42, -10, 7, 3.4, '#c8bea6', 'ДУХАН'],
  ]
  houses.forEach(([x, z, w, hh, col, name], i) => {
    const wall = k.tex(plaster(col, { worn: 0.6, key: `pas-house-${i}` }), [3, 3], { rough: 0.9 })
    k.box(w, hh, 7, wall, x, 0, z - 3.5, { parent: g })
    const r = k.box(w + 0.8, 0.12, 8.2, tin, x, hh + 0.2, z - 3.3, { parent: g })
    r.rotation.x = -0.1
    k.box(1.0, 2.2, 0.06, dark, x - w * 0.2, 0, z + 0.02, { parent: g, cast: false })
    for (const dx of [w * 0.12, w * 0.32]) k.box(0.9, 1.3, 0.06, glass, x + dx, 1.0, z + 0.02, { parent: g, cast: false })
    if (hh > 5) for (const dx of [-w * 0.32, -w * 0.08, w * 0.16, w * 0.36]) k.box(0.9, 1.5, 0.06, glass, x + dx, 4.0, z + 0.02, { parent: g, cast: false })
    const tex = signTex(`pas-sign-${i}`, Math.min(w - 1, 5), 0.6, [{ text: name, size: 0.32, color: INK, serif: true, ls: 0.12 }], { bg: '#e8dcc0', border: INK, worn: 0.5, pad: 0.06 })
    k.plane(Math.min(w - 1, 5), 0.6, k.mat('#ffffff', { map: tex, rough: 0.7 }), x, hh - 0.55, z + 0.05, { parent: g })
  })
  k.bake(g)
  // склоны долины Арагвы: лесистые, за ними — горы
  // лесистые склоны долины Арагвы и снежные вершины за ними
  ridge(k, { x: 0, z: -235, w: 1200, d: 170, h: 95, y: 4, peaks: 7, seed: 61, tile: 80, tex: ridgeTex('pas-green', { rock: '#56603e', snow: 0.97, grass: 0.8, tongues: 3 }) })
  ridge(k, { x: 60, z: -470, w: 1400, d: 200, h: 190, y: 4, peaks: 8, seed: 63, tile: 100, tex: ridgeTex('pas-far', { rock: '#585852', snow: 0.62 }) })
  k.plane(1600, 400, k.mat('#5e6a42', { rough: 1 }), 0, 3.6, -350, { rx: -90, receive: true })
  // сады и тополя на дне долины
  for (const [x, z, hh, sd] of [[-48, -40, 9, 21], [-34, -52, 8, 22], [-22, -44, 9, 23], [24, -46, 9, 24], [38, -40, 10, 25], [54, -56, 8, 26], [-60, -62, 9, 27], [6, -60, 8, 28], [-8, -84, 9, 29], [30, -90, 9, 30]] as const) {
    const t = roundTree(k, x, z, hh, { seed: sd, leaf: '#5e7a46', noBake: true })
    t.position.y = Math.min(1, (-z - 24) / 30) * (-z - 24) * 0.04 - 0.3
    k.bake(t)
  }
  for (const [x, z, hh, sd] of [[-40, -70, 16, 31], [-37, -73, 15, 32], [44, -76, 17, 33], [47, -72, 15, 34], [-12, -110, 16, 35], [18, -118, 16, 36]] as const) {
    const t = poplar(k, x, z, hh, { seed: sd, noBake: true })
    t.position.y = Math.min(1, (-z - 24) / 30) * (-z - 24) * 0.04 - 0.3
    k.bake(t)
  }
  void slopeTex
}

// ───────────── люди и машины ─────────────

interface Cars {
  list: Motorcar[]
}

function people(k: Kit, views: Record<string, View3D>, Ht: Hotel): Cars {
  let clock = 0
  k.anim((t) => (clock = t))
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const ostap = doll(k, OSTAP_DUSTY, 0, 0, STAND)
  const ipp = doll(k, IPP_BEGGAR_HAT, 0, 0, STAND)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  const persick = doll(k, PERSICK_HAT, 0, 0, STAND)
  k.talker('persick', persick)
  const sudbyt = doll(k, SUDIBYT, 0, 0, STAND)
  const avd = doll(k, AVDOTYEV, 0, 0, STAND)
  const club = [ARNO, KHUDOZHNIK, MASHINISTKA, REKLAMA].map((L) => doll(k, L, 0, 0, STAND))
  const host = doll(k, FRANCE_HOST, 0, 0, STAND)
  const cook = doll(k, FRANCE_COOK, 0, 0, STAND)
  const sO = OSTAP_DUSTY.h / 1.75
  // чурек в руке у Остапа и у Кисы
  const bread = k.mat('#c08a4e', { rough: 0.8 })
  const churO = inHand(k, ostap, 'R', 0, -0.06, 0.05)
  k.ball(0.1 * sO, bread, 0, 0, 0.04, { parent: churO, scale: [1.8, 0.35, 0.8], seg: 10 })
  const churI = inHand(k, ipp, 'R', 0, -0.06, 0.05)
  k.ball(0.1 * sO, bread, 0, 0, 0.04, { parent: churI, scale: [1.8, 0.35, 0.8], seg: 10 })
  // три рубля: в руке Авдотьина, потом у Остапа
  const notes = k.mat('#c8b890', { rough: 0.9, side: THREE.DoubleSide })
  const moneyA = inHand(k, avd, 'R', 0, -0.07, 0.05)
  for (let i = 0; i < 3; i++) k.box(0.1, 0.002, 0.05, notes, 0, i * 0.004, 0.02, { parent: moneyA, ry: i * 12, cast: false })

  // три однотипных новеньких автомобиля
  const cars: Motorcar[] = [0, 1, 2].map((i) => motorcar(k, { x: CAR_STOP[i], z: CAR_Z, color: '#1e2a3a' }))
  // табличка «МОСКВА — ТИФЛИС» на радиаторе — «Прямое сообщение Москва — Тифлис»
  const plateTex = signTex('pas-plate', 1.6, 0.36, [{ text: 'МОСКВА — ТИФЛИС', size: 0.15, color: PAPER, ls: 0.06 }], { bg: '#1c1915', border: '#c9a24a', worn: 0.2, pad: 0.05 })
  const plateM = k.mat('#ffffff', { map: plateTex, rough: 0.6 })
  const pennant = k.mat(RED, { rough: 0.7, side: THREE.DoubleSide })
  for (const c of cars) {
    k.plane(0.62, 0.15, plateM, 2.06, 0.32, 0, { parent: c.body, ry: 90 })
    rod(k, [1.9, 0.9, 0.42], [1.9, 1.5, 0.42], 0.008, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), c.body, 4)
    const pn = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.36, -0.08, 0), new THREE.Vector3(0, -0.18, 0)]), pennant)
    pn.geometry.setIndex([0, 1, 2])
    pn.geometry.computeVertexNormals()
    pn.position.set(1.9, 1.5, 0.42)
    c.body.add(pn)
  }
  // кто где сидит: [машина, место]
  const seating: [Doll, number, number][] = [
    [persick, 0, 0],
    [sudbyt, 0, 1],
    [club[2], 0, 2],
    [avd, 1, 0],
    [club[1], 1, 2],
    [club[0], 2, 0],
    [club[3], 2, 3],
  ]
  // баран — повару в руку (за задние ноги), сам — на земле позади
  const cookHand = inHand(k, cook, 'R', 0, -0.06, 0.03)

  const cueP = new Cue()
  const cueC = new Cue()
  let pairSt = '-'
  let carsSt = '-'
  let clubSt = '-'
  let perSt = '-'
  let sheepOn: boolean | null = null
  let carT = 0
  const seatAll = (on: boolean) => {
    for (const [d, ci, si] of seating) {
      if (on) {
        cars[ci].body.add(d.root)
        const p = cars[ci].seats[si]
        at(d, p[0], p[2], 90, SITP(CAR_SEAT, si === 0 ? { armL: [60, -6, 50, -20], armR: [60, 6, 50, 20] } : { head: [si % 2 ? 30 : -30, -4, 0] }))
      } else if (d.root.parent !== k.root) k.root.add(d.root)
      d.root.visible = true
    }
  }
  // за столами: места вокруг двух столов
  const tableSeats: [number, number, number][] = [
    [TABLES[0][0] - 0.8, TABLES[0][1] - 0.85, 0],
    [TABLES[0][0] + 0.4, TABLES[0][1] - 0.85, 0],
    [TABLES[0][0] - 0.2, TABLES[0][1] + 0.85, 180],
    [TABLES[1][0] - 0.6, TABLES[1][1] - 0.85, 0],
    [TABLES[1][0] + 0.6, TABLES[1][1] - 0.85, 0],
    [TABLES[1][0], TABLES[1][1] + 0.85, 180],
  ]

  const setCars = (s: string) => {
    if (s === carsSt) return
    carsSt = s
    cueC.next()
    carT = 0
    cars.forEach((c, i) => {
      c.root.visible = s !== ''
      c.root.position.set(CAR_STOP[i], 0, CAR_Z)
    })
  }

  const setClub = (s: string, per: string) => {
    if (s === clubSt && per === perSt) return
    clubSt = s
    perSt = per
    Ht.shashlyk.visible = s === 'eat'
    if (s === '' || s === 'board' || carsSt === 'arrive' || carsSt === 'go') {
      seatAll(true)
      // «Персицкий, сидя у руля, сделал ручкой»
      if (per === 'wheel') persick.set({ armR: WAVE, head: [-40, -6, 0] })
      for (const d of [persick, sudbyt, avd, ...club]) d.root.visible = carsSt !== ''
      return
    }
    seatAll(false)
    if (s === 'out') {
      // «Из первой машины выпрыгнул Персицкий. За ним вышел «Суд и быт», расправляя запыленные волосы»
      at(persick, CAR_STOP[0] + 0.2, CAR_Z - 1.6, 150, { armL: [60, 40, 40, 0], armR: [130, 30, 40, 0], head: [0, -10, 0] })
      at(sudbyt, CAR_STOP[0] - 1.3, CAR_Z - 1.5, 160, { armL: [150, 10, 140, 0], armR: [150, -10, 140, 0], head: [0, 10, 0] })
      at(avd, CAR_STOP[1] + 0.4, CAR_Z - 1.6, -170, { armL: HIP, head: [10, 0, 0] })
      at(club[0], CAR_STOP[2] + 0.6, CAR_Z - 1.6, 160, { armL: [40, 20, 30, 0], armR: WAVE })
      at(club[1], CAR_STOP[1] - 1.0, CAR_Z - 1.7, -150, { armR: [60, -10, 40, 0] })
      at(club[2], CAR_STOP[0] - 2.6, CAR_Z - 1.9, 170, { head: [0, -6, 0] })
      at(club[3], CAR_STOP[2] - 0.8, CAR_Z - 1.8, -160, { armL: HIP, armR: HIP })
    } else if (s === 'eat') {
      // «пожиратели шашлыка» за столами в саду; Персицкий — у калитки
      const eaters = [sudbyt, avd, ...club]
      eaters.forEach((d, i) => {
        const [x, z, turn] = tableSeats[i]
        at(d, x, z, turn, SITP(0.46, { armR: EAT, armL: [40, 10, 60, -20], bow: 10, head: [0, 14, 0] }))
      })
      if (per === 'bow' || per === 'talk') at(persick, BOW_AT[0] + 1.3, BOW_AT[1] - 0.15, -85, { armL: HIP, head: [0, -4, 0] })
      else at(persick, TABLES[0][0] + 1.4, TABLES[0][1] - 0.5, -60, { armR: EAT, head: [0, 10, 0] })
    }
  }

  const setPair = (s: string) => {
    if (s === pairSt) return
    pairSt = s
    const id = cueP.next()
    ostap.root.visible = ipp.root.visible = s !== ''
    ostap.root.rotation.x = ipp.root.rotation.x = 0
    churO.visible = churI.visible = s === 'bushes'
    switch (s) {
      case 'walk':
        at(ostap, -30, 0.6, 90, { armL: HIP })
        at(ipp, -32, 1.2, 90, { bow: 12, lean: 6 })
        void ostap.walkTo(-8, 0.6, 1.0)
        void ipp.walkTo(-10, 1.2, 0.85)
        break
      case 'bushes':
      case 'peek': {
        // «залегли в кустах»: сидят на земле за кустами, жуют чурек; выглянули — привстали, смотрят на шоссе
        const up = s === 'peek'
        for (const [d, p] of [[ostap, LIE_O], [ipp, LIE_I]] as const) {
          if (up) at(d, p[0], p[1] + 0.3, 180, { bow: 26, armL: [60, 20, 60, -20], armR: [60, -20, 60, -20], head: [0, -14, 0] })
          else at(d, p[0], p[1] + 0.3, 200, SITP(0.12, { bow: -8, armL: [-30, 20, 20, 0], armR: [40, -10, 120, -40], head: [0, 6, 0] }))
        }
        break
      }
      case 'bow':
      case 'talk':
      case 'pay':
        // Киса остаётся в кустах; Остап — в саду, перед Персицким
        at(ipp, LIE_I[0], LIE_I[1] + 0.3, 180, { bow: 26, armL: [60, 20, 60, -20], armR: [60, -20, 60, -20], head: [0, -14, 0] })
        // Остап и Персицкий — друг против друга, в профиль к зрителю
        at(ostap, BOW_AT[0], BOW_AT[1], 95, s === 'bow' ? { bow: 35, armR: [30, -40, 110, -60], armL: [10, 30, 10, 0] } : { armL: HIP, armR: [50, -10, 60, -20] })
        if (s === 'pay') {
          ostap.set({ armR: [60, -10, 30, 0], armL: HIP })
          at(avd, BOW_AT[0] + 0.7, BOW_AT[1] - 0.9, -150, { armR: [60, -10, 30, 0], head: [0, 6, 0] })
        }
        break
      case 'road':
        ostap.root.rotation.x = ipp.root.rotation.x = 0
        // «остался на пыльной дороге с дураком-компаньоном»: стоят на шоссе, смотрят вслед
        at(ostap, -6, 1.0, 90, { armL: HIP, armR: [150, 22, 30, 0], head: [0, -6, 0] })
        at(ipp, -7.6, 1.6, 90, { bow: 6, armL: ARMS.back, armR: ARMS.back, head: [0, -4, 0] })
        break
      case 'leave':
        ostap.root.rotation.x = ipp.root.rotation.x = 0
        // «И друзья, мечтая о том, что они купят, когда станут богачами, вышли из Пассанаура»
        at(ostap, 10, 0.4, 90, { armL: HIP, armR: [40, -30, 80, -20], head: [-20, -14, 0] })
        at(ipp, 8.6, 1.1, 90, { bow: 4, head: [10, -16, 0] })
        void ostap.walkTo(40, 0.4, 0.8)
        void ipp.walkTo(38.6, 1.1, 0.8)
        break
    }
    if (s === 'walk' || s === 'leave' || s === 'road') ostap.root.rotation.x = ipp.root.rotation.x = 0
    void id
  }

  const setSheep = (on: boolean) => {
    if (on === sheepOn) return
    sheepOn = on
    cook.root.visible = on
    host.root.visible = on || clubSt === 'out' || clubSt === 'eat'
    Ht.ram.visible = on
    if (on) {
      // повар пятится к кухне, волоча барана за задние ноги
      at(cook, KITCHEN[0] + 1.4, KITCHEN[1] + 5.5, 0, { bow: 24, armR: [40, -10, 10, 0], armL: [40, 10, 10, 0], head: [0, 20, 0] })
      void (async () => {
        await cook.walkTo(KITCHEN[0] + 1.0, KITCHEN[1] + 0.4, 0.55)
        if (sheepOn) cook.set({ turn: 0 })
      })()
    }
  }

  k.flagHooks.push((f: Flags) => {
    setCars(f.cars ?? '')
    setClub(f.club ?? '', f.persick ?? '')
    setPair(f.pair ?? '')
    setSheep(f.sheep === 'drag')
    host.root.visible = f.sheep === 'drag' || f.club === 'out' || f.club === 'eat'
    if (host.root.visible) at(host, GATE_X - 0.4, GARDEN_Z - 1.2, 10, { armL: HIP, armR: [40, -20, 60, -20], head: [0, -4, 0] })
    // Авдотьин выдаёт три рубля — стоит у калитки
    moneyA.visible = f.pair === 'pay'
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
    // в кустах — со стороны шоссе (лицом к лицу); иначе — вполоборота
    const hidden = (d === ostap || d === ipp) && (pairSt === 'bushes' || pairSt === 'peek' || (d === ipp && (pairSt === 'bow' || pairSt === 'talk' || pairSt === 'pay')))
    view.yaw = hidden ? 168 : Math.max(-65, Math.min(65, a * 0.55))
    view.pitch = 6
  }
  const rp = new THREE.Vector3()
  let roll = 0
  k.anim((t, dt) => {
    // машины: подкатывают цугом и встают; уезжают «к сияющим далям»
    if (carsSt === 'arrive') {
      carT += dt
      const q = smooth(0, 7, carT)
      cars.forEach((c, i) => {
        const x = CAR_STOP[i] - (1 - q) * 46
        c.root.position.set(x, 0, CAR_Z)
        rollMotorcar(c, x)
      })
      views.road.at = [cars[1].root.position.x + 2, 1.4, CAR_Z]
    } else if (carsSt === 'go') {
      carT += dt
      const q = Math.max(0, carT - 0.8)
      cars.forEach((c, i) => {
        const x = CAR_STOP[i] + q * q * 1.6 + q * 2
        c.root.position.set(x, 0, CAR_Z)
        rollMotorcar(c, x)
      })
      roll += dt
      views.away.at = [clamp(cars[0].root.position.x - 2, 6, 60), 1.6, CAR_Z]
    }
    // медвежата возятся на цепи
    Ht.bears.forEach((b, i) => {
      b.head.rotation.y = Math.sin(t * 0.9 + i * 2) * 0.6
      b.head.rotation.x = Math.sin(t * 0.6 + i) * 0.15
      b.root.rotation.y = (i ? -40 : 30) * (Math.PI / 180) + Math.sin(t * 0.3 + i) * 0.5
    })
    // баран волочится за поваром
    if (sheepOn) {
      cookHand.getWorldPosition(rp)
      const cp = cook.root.position
      Ht.ram.position.set(cp.x, 0, cp.z + 1.0)
      Ht.ram.rotation.set(0, Math.PI / 2, Math.sin(t * 7) * 0.08)
      void rp
    }
    // едят шашлык
    if (clubSt === 'eat') {
      ;[sudbyt, avd, ...club].forEach((d, i) => {
        d.v.armR0 = 60 + Math.max(0, Math.sin(t * 2.4 + i * 1.3)) * 50
      })
    }
    // Остап и Персицкий раскланиваются — поклоны качаются
    if (pairSt === 'bow' && perSt === 'bow') {
      const ph = Math.sin(t * 2.2)
      ostap.v.bow = 20 + Math.max(0, ph) * 30
      persick.v.bow = 20 + Math.max(0, -ph) * 30
    }
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp)
    if (persick.root.visible) follow(views.persick, persick)
    if (sudbyt.root.visible) follow(views.sudbyt, sudbyt, 1.8, 1.4)
    if (pairSt === 'leave') {
      ostap.head.getWorldPosition(hp)
      views.leave.at = [hp.x - 1.4, 1.5, 0.8]
    }
  })
  void sO
  return { list: cars }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «в жарком богатом селении»: зной, белёсое небо
  day: {
    sky: ['#7c98b4', '#cfd2c8', '#efe4c6'],
    sun: { dir: [0.35, 0.78, 0.5], color: '#fff2d6', power: 3.3 },
    hemi: { sky: '#dedcd2', ground: '#6a5a40', power: 1.2 },
    fog: { color: '#e0dac6', density: 0.0016 },
    exposure: 1.16,
    sat: 0.46,
    clouds: { color: '#ffffff', opacity: 0.25 },
    vignette: 0.4,
  },
  evening: {
    sky: ['#4e6482', '#c0b4a0', '#f0c690'],
    sun: { dir: [0.7, 0.3, 0.5], color: '#ffcc96', power: 2.4 },
    hemi: { sky: '#b8b6b0', ground: '#4a3e30', power: 1.15 },
    fog: { color: '#c8b8a0', density: 0.0018 },
    exposure: 1.3,
    sat: 0.5,
    vignette: 0.48,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 3.4, -5], w: 26, h: 16, pitch: 6 },
  hotel: { at: [1, 3.6, HOTEL.z + 1], w: 18, h: 10.5, pitch: 4 },
  sign: { at: [GATE_X + 2.6, HOTEL.h1 - 0.62, HOTEL.z + 0.4], w: 5.6, h: 3.2, pitch: 3 },
  bears: { at: [BEAR_POST[0], 0.45, BEAR_POST[1] + 0.5], w: 3.4, h: 2.4, yaw: -12, pitch: 12 },
  bushes: { at: [(LIE_O[0] + LIE_I[0]) / 2, 0.6, LIE_O[1]], w: 5.6, h: 3.6, yaw: 165, pitch: 12 },
  churek: { at: [LIE_O[0] + 0.1, 0.62, LIE_O[1] + 0.1], w: 1.4, h: 1.0, yaw: 170, pitch: 16 },
  road: { at: [-10, 1.4, CAR_Z], w: 18, h: 10, pitch: 6 },
  peek: { at: [(LIE_O[0] + LIE_I[0]) / 2, 1.1, LIE_O[1] + 0.3], w: 6.4, h: 4, yaw: 172, pitch: 8 },
  cars: { at: [CAR_STOP[1], 1.2, CAR_Z], w: 18, h: 9, yaw: 6, pitch: 9 },
  persick: { at: [CAR_STOP[0], 1.6, CAR_Z - 1.6], w: 1.5, h: 1.15 },
  sudbyt: { at: [CAR_STOP[0] - 1.3, 1.7, CAR_Z - 1.5], w: 2.4, h: 1.8, yaw: -10 },
  club: { at: [CAR_STOP[1], 1.4, CAR_Z - 1.4], w: 14, h: 7.5, pitch: 8 },
  kitchen: { at: [KITCHEN[0] + 1.2, 1.2, KITCHEN[1] + 2.4], w: 7, h: 4.4, yaw: -30, pitch: 8 },
  bow: { at: [BOW_AT[0] - 0.2, 1.3, BOW_AT[1] - 0.6], w: 5.2, h: 3.4, yaw: 8, pitch: 10 },
  avd: { at: [BOW_AT[0] + 0.4, 1.3, BOW_AT[1] - 0.4], w: 3.2, h: 2.2, yaw: 12, pitch: 10 },
  wheel: { at: [CAR_STOP[0] + 0.4, 1.4, CAR_Z], w: 4.2, h: 2.8, yaw: 20, pitch: 8 },
  away: { at: [12, 1.6, CAR_Z], w: 22, h: 12, pitch: 5 },
  dust: { at: [-6.6, 1.2, 1.2], w: 6, h: 4, yaw: -24, pitch: 6 },
  leave: { at: [12, 1.5, 0.8], w: 10, h: 6, yaw: -10, pitch: 5 },
  ostap: { at: [0, 1.8, 0], w: 1.5, h: 1.15 },
  ipp: { at: [0, 1.7, 0], w: 1.5, h: 1.15 },
}

export const passanaur3d: Scene3D = {
  id: 'passanaur',
  title: 'Пассанаур',
  fov: 30,
  shadow: { center: [0, 1, -4], size: 20 },
  cast: [OSTAP_DUSTY, IPP_BEGGAR_HAT, PERSICK_HAT, SUDIBYT, AVDOTYEV, ARNO, KHUDOZHNIK, MASHINISTKA, REKLAMA, FRANCE_HOST, FRANCE_COOK],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const Ht = hotel(k)
    village(k)
    people(k, passanaur3d.views, Ht)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(passanaur3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    bears: [BEAR_POST[0] - 0.9, 0.6, BEAR_POST[1] + 0.6],
    cars: [CAR_STOP[1] + 1.4, 1.1, CAR_Z + 0.5],
    churek: [LIE_O[0] + 0.1, 0.62, LIE_O[1] + 0.2],
  },
}

void clamp
