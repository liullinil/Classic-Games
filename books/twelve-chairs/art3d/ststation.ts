// Старгородский вокзал — в объёме (глава XIV «Союз меча и орала»): «выехали на вокзал к московскому поезду»;
// «До отхода поезда сидели в уборной, опасаясь встречи с любимой женщиной». Обстановку роман не описывает —
// она по быту губернского вокзала 1927 года. Зритель всюду смотрит из +Z в −Z. Два места:
//
//  A. Перрон (x ≈ −16…30): низкий перрон из плит с бордюром, за ним путь и московский поезд — паровоз и два
//     зелёных вагона с доской «СТАРГОРОД — МОСКВА»; станционная доска «СТАРГОРОД» на столбах, колокол на
//     кронштейне, часы на столбе, фонари; на левом конце перрона — торец вокзала (кирпич, окна, дверь «Выход
//     в город») и кирпичная уборная под железной крышей с дощечкой «УБОРНАЯ»; пассажиры с узлами, носильщик.
//  B. Уборная изнутри (x ≈ 60, кукольный разрез): белёные стены с тёмной панелью, оконце под потолком, дверь
//     с полосой света в щели, рукомойник, лавка у стены — на ней концессионеры «до отхода поезда».
//
// Время: morning (по умолчанию: утро 3 мая), day.
// Флаги:
//   train = stand — состав у перрона (без флага путь пуст);  crowd=1 — пассажиры и носильщик на перроне
//   pair  = hide  — Остап и Ипполит Матвеевич сидят в уборной на лавке (Остап поглядывает в щель двери)
// Виды: wide, perron, train, sign, outhouse (уборная снаружи), ubornaya (изнутри), pair, ostap, ipp.
// Предметы: sign, outhouse.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { wall, windowUnit, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, roofTin, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_COAT, OSTAP_DANDY, TOWNSMAN, TOWNSWOMAN } from './cast'
import { PASS_BABA, PASS_MUZHIK, PORTER } from './cast/ch04'
import { bundle, seatLegs, suitcase } from './parts/luggage'
import { CAR_PITCH, carriage, locomotive, rollCar, rollLoco, routeBoard, track } from './parts/rail'
import { board, brickTex, cameraRig, fitText, SERIF, slabTex } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'

// ───────────── A. перрон ─────────────

/** Перрон: передний край (к зрителю), бордюр у пути, высота, протяжённость. */
const PZ0 = -3.6
const PZ1 = 2.2
const PY = 0.32
const PX0 = -16
const PX1 = 31
/** Путь и состав: паровоз головой вправо, два вагона. */
const TZ = -5.6
const LOCO_X = 25.5
const CARS_X = [LOCO_X - 12.4, LOCO_X - 12.4 - CAR_PITCH]
/** Уборная на левом конце перрона и торец вокзала левее. */
const OUT = { x0: -9.6, x1: -6.4, z0: -2.9, z1: -0.4, h: 2.6 }
const VOK = { x0: -16.5, x1: -11.0 }
/** Станционная доска, колокол, часы, фонари. */
const SIGN: V3 = [1.6, 2.65, -3.2]
const BELL: V3 = [-4.6, 2.3, -0.9]
const LAMPS = [-3.0, 9.0, 21.0]

// ───────────── B. уборная изнутри ─────────────

const UX = 60
const UZ = -20
const U = { x0: UX - 1.7, x1: UX + 1.7, zb: UZ - 1.6, zf: UZ + 1.2, h: 2.7 }

// ───────────── фактуры ─────────────

/** Станционная доска: чёрное поле, белые буквы «СТАРГОРОД». */
function signTex14(): THREE.CanvasTexture {
  return canvasTex('ss-sign', 1024, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#16181c'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#e8e2d2'
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fitText(ctx, 'СТАРГОРОД', w / 2, h / 2 + 4, 104, w * 0.84, { font: SERIF, color: '#efe9dc', weight: 700, ls: 0.22 })
    stains(ctx, w, h, rnd, 6, 0.2, 0.2)
  })
}

/** Дощечка «УБОРНАЯ». */
function wcTex(): THREE.CanvasTexture {
  return canvasTex('ss-wc', 384, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e0cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    fitText(ctx, 'УБОРНАЯ', w / 2, h / 2 + 3, 58, w * 0.86, { font: SERIF, color: INK, weight: 700, ls: 0.16 })
    stains(ctx, w, h, rnd, 5, 0.25, 0.2)
  })
}

/** Вывеска на двери вокзала: «Выход в город». */
function exitTex(): THREE.CanvasTexture {
  return canvasTex('ss-exit', 384, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1f3048'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ВЫХОД В ГОРОД', w / 2, h / 2 + 3, 44, w * 0.86, { color: '#efe9dc', weight: 600, ls: 0.1 })
    stains(ctx, w, h, rnd, 4, 0.2, 0.2)
  })
}

/** Циферблат станционных часов: без двенадцати минут восемь. */
function clockTex(): THREE.CanvasTexture {
  return canvasTex('ss-clock', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe9dc'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w * 0.48, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = INK
    ctx.lineWidth = 6
    ctx.stroke()
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      ctx.lineWidth = i % 3 ? 3 : 7
      ctx.beginPath()
      ctx.moveTo(w / 2 + Math.sin(a) * w * 0.38, h / 2 - Math.cos(a) * h * 0.38)
      ctx.lineTo(w / 2 + Math.sin(a) * w * 0.44, h / 2 - Math.cos(a) * h * 0.44)
      ctx.stroke()
    }
    const hand = (a: number, len: number, lw: number) => {
      ctx.lineWidth = lw
      ctx.beginPath()
      ctx.moveTo(w / 2, h / 2)
      ctx.lineTo(w / 2 + Math.sin(a) * len, h / 2 - Math.cos(a) * len)
      ctx.stroke()
    }
    hand(((7 + 48 / 60) / 12) * Math.PI * 2, w * 0.24, 9)
    hand((48 / 60) * Math.PI * 2, w * 0.36, 5)
    speckle(ctx, w, h, rnd, 300, 0.08)
  })
}

/** Белёные стены уборной с тёмной масляной панелью и надписями. */
function wcWallTex(): THREE.CanvasTexture {
  return canvasTex('ss-wcwall', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d6d0be'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 18, 0.22, 0.25)
    // панель снизу
    ctx.fillStyle = '#3e4a42'
    ctx.fillRect(0, h * 0.58, w, h * 0.42)
    ctx.fillStyle = '#2a332e'
    ctx.fillRect(0, h * 0.58 - 4, w, 5)
    for (let i = 0; i < 30; i++) {
      ctx.strokeStyle = `rgba(30,26,22,${0.1 + rnd() * 0.25})`
      ctx.lineWidth = 1
      ctx.beginPath()
      const x = rnd() * w
      const y = rnd() * h * 0.55
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 30, y + rnd() * 18)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 2400, 0.1)
  })
}

// ───────────── A. перрон ─────────────

interface Perron {
  loco: ReturnType<typeof locomotive>
  cars: ReturnType<typeof carriage>[]
  train: THREE.Group
  smoke: THREE.Sprite[]
}

function perron(k: Kit): Perron {
  const g = k.group()
  // земля, путь, перрон из плит с бордюром
  k.box(70, 0.05, 30, k.mat('#5a5446', { rough: 1 }), 8, -0.06, -6, { parent: g, cast: false })
  track(k, -24, 46, TZ, 0)
  track(k, -24, 46, TZ - 4.2, 0)
  const slabs = k.texN(slabTex(), (PX1 - PX0) / 2, (PZ1 - PZ0) / 2, { rough: 0.95 })
  k.box(PX1 - PX0, PY, PZ1 - PZ0, slabs, (PX0 + PX1) / 2, 0, (PZ0 + PZ1) / 2, { parent: g })
  k.box(PX1 - PX0, 0.06, 0.32, k.mat('#c8c0aa', { rough: 0.9 }), (PX0 + PX1) / 2, PY - 0.03, PZ0 + 0.16, { parent: g })
  // торец вокзала: кирпич, два окна, дверь «Выход в город», карниз
  const brick = k.tex(brickTex('ss-brick', '#8e4a32'), [1.0, 1.2], { rough: 0.95 })
  const vw = VOK.x1 - VOK.x0
  wall(k, vw, 5.2, brick, VOK.x0, PY, -1.2, [[0.6, 1.3, 1.1, 1.8], [3.9, 1.3, 1.1, 1.8], [2.2, 0, 1.3, 2.4]], { parent: g, thick: 0.45 })
  k.box(0.45, 5.2, 9, brick, VOK.x1 - 0.22, PY, -5.9, { parent: g })
  k.box(vw + 0.6, 0.3, 0.7, k.mat('#cfc4ac', { rough: 0.9 }), VOK.x0 + vw / 2, PY + 5.2, -1.3, { parent: g })
  k.box(vw + 0.8, 0.12, 10, k.texN(roofTin('#4e5a52'), 3, 2, { rough: 0.7, metal: 0.3 }), VOK.x0 + vw / 2, PY + 5.5, -5.6, { parent: g })
  for (const wx of [0.6, 3.9]) windowUnit(k, 1.1, 1.8, VOK.x0 + wx + 0.55, PY + 1.3, -1.25, { parent: g, frame: k.mat('#e2d8c2', { rough: 0.9 }), glass: k.mat('#2a343a', { rough: 0.2, metal: 0.3 }), cols: 2, rows: 3 })
  k.box(1.2, 2.3, 0.06, k.tex(planks('#4a3a2a', { dir: 'v', n: 6, worn: 0.8, key: 'ss-vdoor' }), [1, 2], { rough: 0.8 }), VOK.x0 + 2.85, PY, -1.32, { parent: g })
  board(k, exitTex(), 1.3, 0.32, VOK.x0 + 2.85, PY + 2.75, -1.12, { parent: g, frame: '#1a1612' })
  // уборная: кирпич, железная крыша, дверь, дощечка «УБОРНАЯ», оконце под крышей
  const ow = OUT.x1 - OUT.x0
  const od = OUT.z1 - OUT.z0
  wall(k, ow, OUT.h, brick, OUT.x0, PY, OUT.z1, [[1.0, 0, 0.9, 2.05], [ow - 0.55, 1.95, 0.35, 0.3]], { parent: g, thick: 0.3 })
  k.box(0.3, OUT.h, od, brick, OUT.x0 + 0.15, PY, (OUT.z0 + OUT.z1) / 2 - 0.15, { parent: g })
  k.box(0.3, OUT.h, od, brick, OUT.x1 - 0.15, PY, (OUT.z0 + OUT.z1) / 2 - 0.15, { parent: g })
  k.box(ow, OUT.h, 0.3, brick, (OUT.x0 + OUT.x1) / 2, PY, OUT.z0, { parent: g })
  const rf = k.box(ow + 0.5, 0.08, od + 0.6, k.texN(roofTin('#4a4844'), 2, 1, { rough: 0.7, metal: 0.3 }), (OUT.x0 + OUT.x1) / 2, PY + OUT.h + 0.1, (OUT.z0 + OUT.z1) / 2 - 0.15, { parent: g })
  rf.rotation.x = 0.12
  k.box(0.9, 2.04, 0.05, k.tex(planks('#5a4632', { dir: 'v', n: 5, worn: 1, key: 'ss-wcdoor' }), [1, 2], { rough: 0.9 }), OUT.x0 + 1.45, PY, OUT.z1 + 0.04, { parent: g })
  k.box(0.04, 0.12, 0.04, k.mat('#2a2622', { rough: 0.5, metal: 0.6 }), OUT.x0 + 1.12, PY + 1.0, OUT.z1 + 0.09, { parent: g })
  board(k, wcTex(), 0.9, 0.22, OUT.x0 + 1.45, PY + 2.38, OUT.z1 + 0.04, { parent: g, frame: '#2a2018' })
  // станционная доска на двух столбах, колокол на кронштейне, часы на столбе
  const post = k.mat('#2a2826', { rough: 0.6, metal: 0.3 })
  for (const dx of [-2.4, 2.4]) k.box(0.12, SIGN[1] + 0.3, 0.12, post, SIGN[0] + dx, PY, SIGN[2] - 0.08, { parent: g })
  board(k, signTex14(), 5.0, 0.78, SIGN[0], SIGN[1] + 0.4, SIGN[2], { parent: g, frame: '#0e0c0a' })
  k.box(0.14, 3.0, 0.14, post, BELL[0], PY, BELL[2], { parent: g })
  k.box(0.7, 0.08, 0.08, post, BELL[0] + 0.3, PY + 2.95, BELL[2], { parent: g })
  k.lathe([[0.001, 0.3], [0.06, 0.3], [0.1, 0.24], [0.13, 0.08], [0.17, 0], [0.001, 0.0]], k.mat('#b8963a', { rough: 0.3, metal: 0.85 }), BELL[0] + 0.55, PY + 2.6, BELL[2], { parent: g })
  k.box(0.14, 3.4, 0.14, post, 12.5, PY, -0.6, { parent: g })
  k.cyl(0.32, 0.32, 0.1, k.mat('#2a2826', { rough: 0.5, metal: 0.5 }), 12.5, PY + 3.35, -0.6, { parent: g, rx: 90, seg: 24 })
  k.plane(0.56, 0.56, k.mat('#ffffff', { map: clockTex(), rough: 0.6 }), 12.5, PY + 3.4, -0.54, { parent: g })
  // фонари
  for (const x of LAMPS) {
    k.box(0.1, 3.6, 0.1, post, x, PY, 1.6, { parent: g })
    k.box(0.06, 0.06, 0.5, post, x, PY + 3.55, 1.38, { parent: g })
    k.box(0.24, 0.32, 0.24, k.mat('#d8d0b0', { rough: 0.3, transparent: true, opacity: 0.6 }), x, PY + 3.2, 1.15, { parent: g, cast: false })
  }
  // скамья на перроне
  const wood = k.mat('#6a5038', { rough: 0.9 })
  k.box(2.2, 0.06, 0.42, wood, 6.0, PY + 0.44, 0.9, { parent: g })
  k.box(2.2, 0.36, 0.05, wood, 6.0, PY + 0.5, 0.7, { parent: g })
  for (const dx of [-0.95, 0.95]) k.box(0.08, 0.44, 0.38, post, 6.0 + dx, PY, 0.9, { parent: g })
  // за путём — пакгауз и забор, дальше дымка
  k.box(26, 4.2, 6, k.tex(planks('#6a5440', { dir: 'v', n: 30, worn: 1, key: 'ss-pakgauz' }), [3, 3], { rough: 1 }), 4, 0, -16, { parent: g })
  k.box(26.6, 0.14, 6.6, k.texN(roofTin('#4e4a44'), 4, 1, { rough: 0.7, metal: 0.3 }), 4, 4.2, -16, { parent: g })
  k.bake(g)

  // состав: паровоз и вагоны
  const train = k.group(0, 0, TZ)
  const loco = locomotive(k, train)
  loco.root.position.x = LOCO_X
  const cars = CARS_X.map((x, i) => {
    const c = carriage(k, { parent: train })
    c.root.position.x = x
    routeBoard(k, c.root, `star-msk-${i}`, 'СТАРГОРОД — МОСКВА')
    return c
  })
  rollLoco(loco, 0)
  for (const c of cars) rollCar(c, 0)
  // дым и пар над паровозом
  const smoke = Array.from({ length: 8 }, () => k.puff('#d8d4cc', 1.2, LOCO_X + 4, 5, TZ, 0.3))
  return { loco, cars, train, smoke }
}

// ───────────── B. уборная изнутри ─────────────

function closet(k: Kit): { slit: THREE.Mesh } {
  const g = k.group()
  const { x0, x1, zb, zf, h } = U
  const W = x1 - x0
  const D = zf - zb
  // развёртка выдавленных стен — в метрах: один лист фактуры на всю высоту стены
  const walls = k.tex(wcWallTex(), [1.8, h + 0.2], { rough: 0.95 })
  // задняя стена с оконцем под потолком, боковые; левая — с дверью
  wall(k, W + 0.4, h + 0.2, walls, x0 - 0.2, 0, zb, [[W / 2 - 0.3, 2.0, 0.6, 0.42]], { parent: g, thick: 0.2 })
  wall(k, D + 0.2, h + 0.2, walls, x0, 0, zf, [[1.0, 0, 0.84, 2.0]], { parent: g, thick: 0.2, ry: 90 })
  wall(k, D + 0.2, h + 0.2, walls, x1 + 0.2, 0, zf, [], { parent: g, thick: 0.2, ry: 90 })
  k.box(W, 0.06, D, k.tex(planks('#5a5044', { dir: 'h', n: 8, worn: 1, key: 'ss-wcfloor' }), [1.5, 1.5], { rough: 1 }), UX, -0.06, (zb + zf) / 2, { parent: g })
  k.box(W + 0.4, 0.1, D + 0.2, k.mat('#c8c2b0', { rough: 1 }), UX, h + 0.02, (zb + zf) / 2 - 0.1, { parent: g })
  // над ней — тёмный чердак (чтобы на узком экране не открывалось небо)
  k.box(W + 0.4, 3.0, D + 0.2, k.mat('#2a2622', { rough: 1 }), UX, h + 0.12, (zb + zf) / 2 - 0.1, { parent: g })
  const sec = k.mat('#2a221b', { rough: 1 })
  k.box(0.2, h + 0.2, 0.012, sec, x0 - 0.1, 0, zf + 0.006, { parent: g })
  k.box(0.2, h + 0.2, 0.012, sec, x1 + 0.1, 0, zf + 0.006, { parent: g })
  // оконце: мутное стекло, свет утра
  k.plane(0.56, 0.38, k.glow('#efe6cc', 0.9), UX - 0.0, 2.21, zb - 0.16)
  k.box(0.64, 0.05, 0.16, k.mat('#cfc4ac', { rough: 1 }), UX, 1.97, zb + 0.08, { parent: g })
  // дверь (закрыта) — свет из щели
  const door = k.box(0.05, 2.0, 0.84, k.tex(planks('#5a4632', { dir: 'v', n: 5, worn: 1, key: 'ss-wcdoor-in' }), [0.84, 2], { rough: 0.9 }), x0 + 0.02, 0, zf - 1.42, { parent: g })
  void door
  const slit = k.plane(0.02, 1.9, k.glow('#fff2d0', 0.95), x0 + 0.06, 1.0, zf - 0.99, { ry: 90 })
  // рукомойник с краном и ведро
  const enamel = k.mat('#e8e4da', { rough: 0.3 })
  k.box(0.5, 0.06, 0.34, enamel, x1 - 0.45, 0.82, zb + 0.24, { parent: g })
  k.box(0.08, 0.82, 0.08, k.mat('#3a3a38', { rough: 0.5, metal: 0.5 }), x1 - 0.45, 0, zb + 0.16, { parent: g })
  k.cyl(0.02, 0.02, 0.2, k.mat('#9a968c', { rough: 0.3, metal: 0.8 }), x1 - 0.45, 0.9, zb + 0.12, { parent: g })
  k.cyl(0.13, 0.11, 0.3, k.mat('#6a6a62', { rough: 0.5, metal: 0.5 }), x1 - 0.3, 0, zb + 0.75, { parent: g, seg: 14 })
  // лавка вдоль задней стены
  const wood = k.mat('#6a5038', { rough: 0.9 })
  k.box(2.1, 0.05, 0.36, wood, UX - 0.35, 0.44, zb + 0.26, { parent: g })
  for (const dx of [-0.9, 0.9]) k.box(0.06, 0.44, 0.3, wood, UX - 0.35 + dx, 0, zb + 0.26, { parent: g })
  // гвоздь с обрывками газеты
  k.box(0.18, 0.24, 0.01, k.mat('#d8ccb0', { rough: 1 }), x1 - 0.06, 1.3, zb + 0.9, { parent: g, ry: -90 })
  k.bake(g)
  return { slit }
}

// ───────────── люди ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }

function people(k: Kit, P: Perron, views: Record<string, View3D>): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const ost = doll(k, OSTAP_DANDY, UX - 0.9, U.zb + 0.36, { sit: true, seat: 0.47, turn: 0, bow: 6, armL: ARMS.lap, armR: [30, -10, 70, -40], head: [-30, 0, 0] })
  const ipp = doll(k, IPPOLIT_BALD_COAT, UX + 0.05, U.zb + 0.36, { sit: true, seat: 0.47, turn: 0, bow: 12, armL: ARMS.lap, armR: ARMS.lap, head: [-10, 14, 0] })
  for (const d of [ost, ipp]) seatLegs(d, 70)
  k.talker('ostap', ost)
  k.talker('ipp', ipp)
  const pack = bundle(k, k.root, UX + 0.55, 0.47, U.zb + 0.3, '#6a5a4a', 0.16)
  // пассажиры с узлами и чемоданом, носильщик с бляхой
  const folk: Doll[] = [
    doll(k, PASS_MUZHIK, 2.0, -1.2, { ...STAND, turn: -60, armL: ARMS.down, armR: [20, -10, 30, 0] }),
    doll(k, PASS_BABA, 2.8, -0.7, { ...STAND, turn: -120, armL: ARMS.front, armR: ARMS.front }),
    doll(k, PORTER, 15.6, -1.6, { ...STAND, turn: -30, armL: [40, -10, 60, -20], armR: ARMS.down }),
    doll(k, TOWNSMAN, 10.2, 0.4, { ...STAND, turn: 160, armL: ARMS.back, armR: ARMS.back }),
    doll(k, TOWNSWOMAN, 9.6, 0.2, { ...STAND, turn: 120, armL: ARMS.front, armR: ARMS.front }),
  ]
  for (const d of folk) d.root.position.y = PY
  bundle(k, k.root, 2.35, PY, -1.55, '#7a5a3a', 0.24)
  suitcase(k, k.root, 15.3, PY, -1.1, '#5a3e2a')
  let pair = ''
  k.flagHooks.push((f) => {
    pair = f.pair === 'hide' ? 'hide' : ''
    ost.root.visible = ipp.root.visible = pack.visible = !!pair
    const crowd = f.crowd === '1'
    for (const d of folk) d.root.visible = crowd
    P.train.visible = f.train === 'stand'
    for (const d of [ost, ipp]) {
      d.update(clock, 0)
      d.root.updateMatrixWorld(true)
    }
    const p = new THREE.Vector3()
    ost.head.getWorldPosition(p)
    views.ostap = { at: [p.x, p.y - 0.1, p.z], w: 1.4, h: 1.05, yaw: -18, pitch: 6 }
    ipp.head.getWorldPosition(p)
    views.ipp = { at: [p.x, p.y - 0.1, p.z], w: 1.4, h: 1.05, yaw: 12, pitch: 6 }
  })
  k.anim((t) => {
    if (!pair) return
    // Остап косится на щель в двери; Ипполит Матвеевич ёрзает и вздыхает
    ost.v.headY = -40 + Math.sin(t * 0.5) * 14
    ost.v.armR0 = 30 + Math.max(0, Math.sin(t * 0.7)) * 20
    ipp.v.bow = 12 + Math.sin(t * 1.1) * 3
    ipp.v.headY = Math.sin(t * 0.3) * 20
  })
  // дым паровоза поднимается
  k.anim((t) => {
    if (!P.train.visible) {
      for (const s of P.smoke) s.material.opacity = 0
      return
    }
    P.smoke.forEach((s, i) => {
      const q = (t * 0.12 + i / P.smoke.length) % 1
      s.position.set(LOCO_X + 4.0 - q * 3, 5.0 + q * 3.5, TZ + Math.sin(i + t * 0.3) * 0.3)
      s.scale.setScalar(0.8 + q * 2.6)
      s.material.opacity = 0.35 * (1 - q) * Math.min(1, q * 8)
    })
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // утро 3 мая: солнце низко справа, дымка над путями
  morning: {
    sky: ['#a8b8c0', '#d8d6c4', '#f0e4c8'],
    sun: { dir: [0.6, 0.42, 0.6], color: '#fff0d2', power: 2.8 },
    hemi: { sky: '#d5e0e4', ground: '#7a6a56', power: 1.15 },
    fog: { color: '#e0d8c4', density: 0.009 },
    exposure: 1.26,
    sat: 0.42,
    disc: { pos: [160, 50, -220], r: 8, color: '#fff7de', glow: 0.6 },
    clouds: { color: '#fffaf0', opacity: 0.45 },
    vignette: 0.36,
  },
  day: {
    sky: ['#9aaab2', '#cdd0c4', '#ebe3cc'],
    sun: { dir: [-0.4, 0.66, 0.6], color: '#fff2d8', power: 3.0 },
    hemi: { sky: '#dfe4e2', ground: '#7d6c56', power: 1.3 },
    fog: { color: '#d9d3c1', density: 0.006 },
    exposure: 1.22,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.5 },
    vignette: 0.34,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [1.0, 2.3, -2.6], w: 22, h: 9.5, pitch: 6 },
  perron: { at: [4.0, 1.6, -0.8], w: 14, h: 6.4, pitch: 5 },
  train: { at: [CARS_X[0] + 2, 2.6, TZ], w: 15, h: 6.6, pitch: 4 },
  sign: { at: [SIGN[0], SIGN[1] + 0.1, SIGN[2] + 0.2], w: 6.2, h: 2.6, pitch: 3 },
  outhouse: { at: [(OUT.x0 + OUT.x1) / 2 - 1.0, 1.8, OUT.z1 + 0.5], w: 7.5, h: 4.2, yaw: 8, pitch: 4 },
  ubornaya: { at: [UX - 0.1, 1.2, U.zb + 0.9], w: 3.6, h: 2.5, pitch: 5 },
  pair: { at: [UX - 0.4, 1.05, U.zb + 0.4], w: 2.0, h: 1.4, pitch: 6 },
  ostap: { at: [UX - 0.9, 1.25, U.zb + 0.4], w: 1.4, h: 1.05 },
  ipp: { at: [UX + 0.05, 1.25, U.zb + 0.4], w: 1.4, h: 1.05 },
}

export const ststation3d: Scene3D = {
  id: 'ststation',
  title: 'Старгородский вокзал',
  fov: 30,
  shadow: { center: [4, 1.5, -3], size: 26 },
  cast: [OSTAP_DANDY, IPPOLIT_BALD_COAT, PASS_MUZHIK, PASS_BABA, PORTER, TOWNSMAN, TOWNSWOMAN],
  defaultTime: 'morning',
  times,
  build(k) {
    const P = perron(k)
    const C = closet(k)
    people(k, P, views)
    // свет в уборной: из оконца и из щели двери; мягкий отсвет
    const win = new THREE.PointLight('#fff0d8', 2.2, 5, 1.4)
    win.position.set(UX, 2.0, U.zb + 0.5)
    k.root.add(win)
    const fill = new THREE.PointLight('#f4ead8', 1.2, 7, 1.2)
    fill.position.set(UX, 1.8, U.zf + 1.2)
    k.root.add(fill)
    void C
    cameraRig(k, times, { refDist: 30, refZ: 2, shadowCenter: [4, 1.5, -3], follow: true, followZ: -3 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(ststation3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    sign: [SIGN[0], SIGN[1], SIGN[2] + 0.05],
    outhouse: [OUT.x0 + 1.45, PY + 2.3, OUT.z1 + 0.1],
  },
}

void RED
